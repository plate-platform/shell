// Plate Platform — OSS runtime config template.
//
// To use: copy this file to public/config.js (overwriting the live config).
//   cp public/config.oss.example.js public/config.js
//
// In production, public/config.js is replaced by a Kubernetes ConfigMap
// mount — but the values it provides should match this template.
//
// OSS mode does NOT require Authentik. Sign-in is bypassed; /login redirects
// to /dashboard. See ../../AUTHENTICATION.md for the OSS vs Enterprise split.

window.__PLATE_CONFIG__ = {
  APP_TITLE: 'Plate Platform',
  APP_DESCRIPTION: 'Platform Engineering Solution',

  // Authentication — disabled for OSS.
  AUTH_ENABLED: false,

  // API endpoints (OSS Go services on canonical ports).
  INFRASTRUCTURE_API_URL: 'http://localhost:8081/api/v1',
  FLOWS_API_URL:          'http://localhost:8086/api/v1',
  ASSURE_API_URL:         'http://localhost:8085/api/v1',
  WORKLOADS_API_URL:      'http://localhost:8088/api/v1',
  AI_CHAT_API_URL:        'http://localhost:3010',
  COST_API_URL:           'http://localhost:8090',

  // Legacy per-MFE URLs (MFE_REMOTES below is the authoritative federation map).
  INFRASTRUCTURE_MFE_URL: 'http://localhost:3001',
  WORKLOADS_MFE_URL:      'http://localhost:3002',
  ASSURE_MFE_URL:         'http://localhost:3003',
  FLOWS_MFE_URL:          'http://localhost:3004',
  COST_MFE_URL:           'http://localhost:3008',

  ENABLE_DARK_MODE: true,
  ENABLE_ANALYTICS: false,

  // Module Federation remotes — OSS only. No enterprise overlays.
  MFE_REMOTES: {
    originMfe:    { url: 'http://localhost:3001/remoteEntry.js', required: true },
    workloadsMfe: { url: 'http://localhost:3002/remoteEntry.js', required: true },
    assureMfe:    { url: 'http://localhost:3003/remoteEntry.js', required: true },
    flowsMfe:     { url: 'http://localhost:3004/remoteEntry.js', required: true },
    plateaiMfe:   { url: 'http://localhost:3005/remoteEntry.js', required: false },
    chatMfe:      { url: 'http://localhost:3006/remoteEntry.js', required: false },
    agentsMfe:    { url: 'http://localhost:3007/remoteEntry.js', required: false },
    costMfe:      { url: 'http://localhost:3008/remoteEntry.js', required: false },
  },

  FEATURE_ENDPOINTS: [
    'http://localhost:8081/api/v1',
    'http://localhost:8085/api/v1',
    'http://localhost:8086/api/v1',
    'http://localhost:8088/api/v1',
    'http://localhost:8089/api/v1',
  ],
}
