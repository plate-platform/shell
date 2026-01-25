import { ref, computed } from 'vue'
import { useAuth } from './useAuth'

// Singleton state
const userPermissions = ref([])
const userRoles = ref([])
const initialized = ref(false)

/**
 * Permission matching logic
 * Supports wildcards: "*:*:*" matches everything, "origin:*:*" matches all origin permissions
 */
function matchesPermission(permission, required) {
  const permParts = permission.split(':')
  const reqParts = required.split(':')
  
  if (permParts.length !== 3 || reqParts.length !== 3) {
    return false
  }
  
  // Check each part: service, resource, action
  for (let i = 0; i < 3; i++) {
    if (permParts[i] !== '*' && permParts[i] !== reqParts[i]) {
      return false
    }
  }
  
  return true
}

/**
 * Check if user has the required permission
 */
function hasPermission(permissions, required) {
  return permissions.some(perm => matchesPermission(perm, required))
}

/**
 * usePermissions composable
 * Provides permission checking for Vue components
 */
export function usePermissions() {
  const { userProfile } = useAuth()
  const config = window.__PLATE_PERMISSIONS_CONFIG__ || { groupMappings: {}, roles: {} }
  
  /**
   * Initialize permissions from user's groups
   */
  function initializeFromGroups(groups) {
    if (!groups || !Array.isArray(groups)) {
      userRoles.value = []
      userPermissions.value = []
      initialized.value = true
      return
    }
    
    // Map groups to roles
    const roles = []
    for (const group of groups) {
      const role = config.groupMappings[group]
      if (role && !roles.includes(role)) {
        roles.push(role)
      }
    }
    userRoles.value = roles
    
    // Map roles to permissions
    const permSet = new Set()
    for (const role of roles) {
      const roleConfig = config.roles[role]
      if (roleConfig && roleConfig.permissions) {
        for (const perm of roleConfig.permissions) {
          permSet.add(perm)
        }
      }
    }
    userPermissions.value = Array.from(permSet)
    initialized.value = true
    
    // Store in window for MFEs
    window.__PLATE_USER_PERMISSIONS__ = {
      groups,
      roles: userRoles.value,
      permissions: userPermissions.value
    }
    
    console.log('[Permissions] Initialized:', {
      groups,
      roles: userRoles.value,
      permissions: userPermissions.value
    })
  }
  
  /**
   * Initialize from user profile (called after auth)
   */
  function initializeFromUserProfile() {
    if (!userProfile.value) {
      return
    }
    
    // Extract groups from user profile claims
    const groups = userProfile.value.groups || 
                   userProfile.value.roles ||
                   []
    
    initializeFromGroups(groups)
  }
  
  /**
   * Check if user can perform an action
   * @param permission - Permission string like "origin:platforms:create"
   */
  function can(permission) {
    if (!initialized.value) {
      initializeFromUserProfile()
    }
    return hasPermission(userPermissions.value, permission)
  }
  
  /**
   * Check if user has any of the specified permissions
   */
  function canAny(...permissions) {
    return permissions.some(p => can(p))
  }
  
  /**
   * Check if user has all of the specified permissions
   */
  function canAll(...permissions) {
    return permissions.every(p => can(p))
  }
  
  /**
   * Check if user has a specific role
   */
  function hasRole(role) {
    if (!initialized.value) {
      initializeFromUserProfile()
    }
    return userRoles.value.includes(role)
  }
  
  /**
   * Check if user is a plate admin
   */
  const isAdmin = computed(() => hasRole('plate:admin'))
  
  /**
   * Check if user is a plate editor (or admin)
   */
  const isEditor = computed(() => hasRole('plate:admin') || hasRole('plate:editor'))
  
  /**
   * Check if user has any role for a specific service
   */
  function hasServiceAccess(service) {
    const serviceRoles = [`${service}:admin`, `${service}:editor`, `${service}:viewer`]
    const plateRoles = ['plate:admin', 'plate:editor', 'plate:viewer']
    
    return userRoles.value.some(role => 
      serviceRoles.includes(role) || plateRoles.includes(role)
    )
  }
  
  /**
   * Get user's role level for a service
   * Returns: 'admin', 'editor', 'viewer', or null
   */
  function getServiceRoleLevel(service) {
    // Check plate-wide roles first
    if (hasRole('plate:admin') || hasRole(`${service}:admin`)) {
      return 'admin'
    }
    if (hasRole('plate:editor') || hasRole(`${service}:editor`)) {
      return 'editor'
    }
    if (hasRole('plate:viewer') || hasRole(`${service}:viewer`)) {
      return 'viewer'
    }
    return null
  }
  
  return {
    // State
    userPermissions: computed(() => userPermissions.value),
    userRoles: computed(() => userRoles.value),
    initialized: computed(() => initialized.value),
    
    // Methods
    can,
    canAny,
    canAll,
    hasRole,
    hasServiceAccess,
    getServiceRoleLevel,
    initializeFromGroups,
    initializeFromUserProfile,
    
    // Computed
    isAdmin,
    isEditor,
  }
}

/**
 * v-permission directive
 * Usage: <button v-permission="'origin:platforms:create'">Create</button>
 * Hides element if user doesn't have permission
 */
export const vPermission = {
  mounted(el, binding) {
    const { can } = usePermissions()
    const permission = binding.value
    
    if (!can(permission)) {
      el.style.display = 'none'
    }
  },
  updated(el, binding) {
    const { can } = usePermissions()
    const permission = binding.value
    
    el.style.display = can(permission) ? '' : 'none'
  }
}

/**
 * v-role directive
 * Usage: <div v-role="'origin:admin'">Admin only content</div>
 */
export const vRole = {
  mounted(el, binding) {
    const { hasRole } = usePermissions()
    const role = binding.value
    
    if (!hasRole(role)) {
      el.style.display = 'none'
    }
  },
  updated(el, binding) {
    const { hasRole } = usePermissions()
    const role = binding.value
    
    el.style.display = hasRole(role) ? '' : 'none'
  }
}

export default usePermissions
