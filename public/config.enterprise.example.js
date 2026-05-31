// Plate Platform — Enterprise runtime config template.
//
// To use: copy this file to public/config.js (overwriting the live config),
// then fill in the AUTH_* placeholders with values from your Authentik
// instance.
//   cp public/config.enterprise.example.js public/config.js
//
// In production, the enterprise overlay mounts a Kubernetes ConfigMap that
// replaces public/config.js with values shaped like this template.
//
// Enterprise mode REQUIRES Authentik with a configured OAuth2/OIDC
// application (default slug: plate-local). See ../../AUTHENTICATION.md for
// the Authentik admin UI walkthrough.

window.__PLATE_CONFIG__ = {
  APP_TITLE: 'Plate Platform',
  APP_DESCRIPTION: 'Platform Engineering Solution',

  // Authentication — enabled for enterprise. Replace the placeholders below
  // with values from your Authentik admin UI (Applications → Providers).
  AUTH_ENABLED: true,
  AUTH_AUTHORITY:                'https://authentik.konsolit.org/application/o/plate-local/',
  AUTH_CLIENT_ID:                'LL5SrnhX42gRML23o1DWpn9d09IWUIMKcPZXhtmt',
  AUTH_REDIRECT_URI:             'http://localhost:3000/auth/callback',
  AUTH_POST_LOGOUT_REDIRECT_URI: 'http://localhost:3000/',
  AUTH_SCOPE:                    'openid profile email',
  AUTH_END_SESSION_ENDPOINT:     'https://authentik.konsolit.org/application/o/plate-local/end-session/',

  // API endpoints. The assure binary on :8085 is the enterprise overlay
  // (assure-enterprise) which replaces the OSS assure binary on the same
  // port and adds enterprise AI handlers.
  INFRASTRUCTURE_API_URL: 'http://localhost:8081/api/v1',
  FLOWS_API_URL:          'http://localhost:8086/api/v1',
  ASSURE_API_URL:         'http://localhost:8085/api/v1',
  WORKLOADS_API_URL:      'http://localhost:8088/api/v1',
  AI_CHAT_API_URL:        'http://localhost:3010',
  COST_API_URL:           'http://localhost:8090',

  INFRASTRUCTURE_MFE_URL: 'http://localhost:3001',
  WORKLOADS_MFE_URL:      'http://localhost:3002',
  ASSURE_MFE_URL:         'http://localhost:3003',
  FLOWS_MFE_URL:          'http://localhost:3004',
  COST_MFE_URL:           'http://localhost:3008',

  ENABLE_DARK_MODE: true,
  ENABLE_ANALYTICS: false,

  // Module Federation remotes — OSS hosts + enterprise overlays.
  // Enterprise MFEs are additive: they register extensions into named
  // <ExtensionSlot> components in the OSS UIs at runtime.
  MFE_REMOTES: {
    originMfe:    { url: 'http://localhost:3001/remoteEntry.js', required: true },
    workloadsMfe: { url: 'http://localhost:3002/remoteEntry.js', required: true },
    assureMfe:    { url: 'http://localhost:3003/remoteEntry.js', required: true },
    flowsMfe:     { url: 'http://localhost:3004/remoteEntry.js', required: true },
    plateaiMfe:   { url: 'http://localhost:3005/remoteEntry.js', required: false },
    chatMfe:      { url: 'http://localhost:3006/remoteEntry.js', required: false },
    agentsMfe:    { url: 'http://localhost:3007/remoteEntry.js', required: false },
    costMfe:      { url: 'http://localhost:3008/remoteEntry.js', required: false },
    // Enterprise overlays.
    shellOverlay:               { url: 'http://localhost:3100/remoteEntry.js', required: false },
    assureEnterpriseMfe:        { url: 'http://localhost:3103/remoteEntry.js', required: false },
    agentsFactoryEnterpriseMfe: { url: 'http://localhost:3107/remoteEntry.js', required: false },
  },

  FEATURE_ENDPOINTS: [
    'http://localhost:8081/api/v1',
    'http://localhost:8085/api/v1',
    'http://localhost:8086/api/v1',
    'http://localhost:8088/api/v1',
    'http://localhost:8089/api/v1',
  ],
}
