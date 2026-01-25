import { ref, computed } from 'vue'
import { UserManager, WebStorageStateStore, Log } from 'oidc-client-ts'

// Enable OIDC client logging in development
if (import.meta.env.DEV) {
  Log.setLogger(console)
  Log.setLevel(Log.DEBUG)
}

const isAuthenticated = ref(false)
const userProfile = ref(null)
const userManager = ref(null)
const isLoading = ref(true)
const error = ref(null)

export function useAuth() {
  const config = window.__PLATE_CONFIG__ || {}
  const isAuthEnabled = computed(() => config.AUTH_ENABLED !== false)

  async function init() {
    if (!isAuthEnabled.value) {
      isAuthenticated.value = false
      isLoading.value = false
      return
    }

    try {
      isLoading.value = true
      
      userManager.value = new UserManager({
        authority: config.AUTH_AUTHORITY,
        client_id: config.AUTH_CLIENT_ID,
        redirect_uri: config.AUTH_REDIRECT_URI,
        post_logout_redirect_uri: config.AUTH_POST_LOGOUT_REDIRECT_URI || config.AUTH_REDIRECT_URI?.replace('/auth/callback', ''),
        response_type: 'code',
        scope: config.AUTH_SCOPE || 'openid profile email',
        automaticSilentRenew: true,
        loadUserInfo: true,
        // Use localStorage to share session across tabs
        userStore: new WebStorageStateStore({ store: window.localStorage }),
        // PKCE for browser-based flows
        response_mode: 'query',
        filterProtocolClaims: true,
      })

      // Event handlers
      userManager.value.events.addUserLoaded((loadedUser) => {
        console.log('User loaded:', loadedUser.profile)
        isAuthenticated.value = true
        userProfile.value = loadedUser.profile
        broadcastToken(loadedUser.access_token)
        broadcastPermissions(loadedUser.profile)
      })

      userManager.value.events.addUserUnloaded(() => {
        console.log('User unloaded')
        isAuthenticated.value = false
        userProfile.value = null
      })

      userManager.value.events.addAccessTokenExpired(async () => {
        console.log('Access token expired - cleaning up and redirecting to login')
        isAuthenticated.value = false
        userProfile.value = null
        
        // Clean up expired token
        await userManager.value.removeUser()
        delete window.__PLATE_AUTH_TOKEN__
        localStorage.removeItem('plate_auth_token')
        
        // Redirect to login with message
        if (window.location.pathname !== '/login') {
          window.location.href = '/login?expired=true'
        }
      })

      userManager.value.events.addSilentRenewError((err) => {
        console.error('Silent renew error:', err)
        error.value = 'Session expired. Please sign in again.'
      })

      const user = await userManager.value.getUser()
      if (user && !user.expired) {
        isAuthenticated.value = true
        userProfile.value = user.profile
        broadcastToken(user.access_token)
        broadcastPermissions(user.profile)
      } else if (user && user.expired) {
        // Token expired, clean up immediately
        console.log('Existing token is expired, cleaning up')
        await userManager.value.removeUser()
        isAuthenticated.value = false
        userProfile.value = null
        delete window.__PLATE_AUTH_TOKEN__
        localStorage.removeItem('plate_auth_token')
      }
    } catch (err) {
      console.error('Auth initialization error:', err)
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }

  function broadcastToken(token) {
    // Broadcast token to all MFEs
    window.__PLATE_AUTH_TOKEN__ = token
    window.dispatchEvent(new CustomEvent('plate:auth:token-changed', {
      detail: { token }
    }))
    // Store in localStorage as fallback
    localStorage.setItem('plate_auth_token', token)
  }

  function broadcastPermissions(profile) {
    // Extract groups from profile - Authentik sends them in 'groups' claim
    const groups = profile?.groups || profile?.roles || []
    const config = window.__PLATE_PERMISSIONS_CONFIG__ || { groupMappings: {}, roles: {} }
    
    console.log('[Auth] Profile received:', profile)
    console.log('[Auth] Groups from profile:', groups)
    console.log('[Auth] Available group mappings:', Object.keys(config.groupMappings || {}))
    
    // Map groups to roles
    const roles = []
    for (const group of groups) {
      const role = config.groupMappings?.[group]
      console.log(`[Auth] Mapping group "${group}" -> role "${role || 'NOT FOUND'}"`)
      if (role && !roles.includes(role)) {
        roles.push(role)
      }
    }
    
    // Map roles to permissions
    const permSet = new Set()
    for (const role of roles) {
      const roleConfig = config.roles?.[role]
      if (roleConfig?.permissions) {
        for (const perm of roleConfig.permissions) {
          permSet.add(perm)
        }
      }
    }
    const permissions = Array.from(permSet)
    
    // Store permissions globally for MFEs
    window.__PLATE_USER_PERMISSIONS__ = {
      groups,
      roles,
      permissions
    }
    
    // Broadcast to MFEs
    window.dispatchEvent(new CustomEvent('plate:permissions:changed', {
      detail: { groups, roles, permissions }
    }))
    
    console.log('[Auth] Permissions computed:', { groups, roles, permissions })
  }

  async function login(redirectPath = '/') {
    if (!userManager.value) return
    try {
      error.value = null
      // Store the intended destination
      sessionStorage.setItem('auth_redirect', redirectPath)
      await userManager.value.signinRedirect()
    } catch (err) {
      console.error('Login failed:', err)
      error.value = err.message
      throw err
    }
  }

  async function logout() {
    if (!userManager.value) return
    try {
      error.value = null
      
      // Get current user for id_token_hint
      const user = await userManager.value.getUser()
      
      // Use Authentik's end-session endpoint if configured
      if (config.AUTH_END_SESSION_ENDPOINT && user?.id_token) {
        const endSessionUrl = new URL(config.AUTH_END_SESSION_ENDPOINT)
        endSessionUrl.searchParams.append('id_token_hint', user.id_token)
        endSessionUrl.searchParams.append('post_logout_redirect_uri', 
          config.AUTH_POST_LOGOUT_REDIRECT_URI || window.location.origin)
        
        // Clean up local state first
        await userManager.value.removeUser()
        isAuthenticated.value = false
        userProfile.value = null
        delete window.__PLATE_AUTH_TOKEN__
        localStorage.removeItem('plate_auth_token')
        sessionStorage.clear()
        
        // Redirect to Authentik logout
        window.location.href = endSessionUrl.toString()
      } else {
        // Fallback to standard OIDC logout
        await userManager.value.signoutRedirect()
      }
    } catch (err) {
      console.error('Logout failed:', err)
      error.value = err.message
      // Force local logout even if server logout fails
      await userManager.value.removeUser()
      isAuthenticated.value = false
      userProfile.value = null
      delete window.__PLATE_AUTH_TOKEN__
      localStorage.removeItem('plate_auth_token')
      sessionStorage.clear()
    }
  }

  async function handleCallback() {
    if (!userManager.value) return '/dashboard'
    try {
      error.value = null
      const user = await userManager.value.signinRedirectCallback()
      isAuthenticated.value = true
      userProfile.value = user.profile
      
      broadcastToken(user.access_token)
      broadcastPermissions(user.profile)
      
      // Get the intended destination
      const redirectPath = sessionStorage.getItem('auth_redirect') || '/dashboard'
      sessionStorage.removeItem('auth_redirect')
      
      return redirectPath
    } catch (err) {
      console.error('Auth callback error:', err)
      error.value = err.message
      throw err
    }
  }

  return {
    isAuthenticated,
    userProfile,
    isAuthEnabled,
    isLoading,
    error,
    init,
    login,
    logout,
    handleCallback
  }
}
