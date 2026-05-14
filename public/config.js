window.__PLATE_CONFIG__ = {
  // Application
  APP_TITLE: 'Plate Platform',
  APP_DESCRIPTION: 'Platform Engineering Solution',
  
  // Authentication MiniKube
  // AUTH_ENABLED: true,
  // AUTH_AUTHORITY: 'http://localhost:9000/application/o/plate-local/',
  // AUTH_CLIENT_ID: 't0RJ9rFMpcSIij8FXjz9GaRa4SujhBkzl7X5A5eY',
  // AUTH_REDIRECT_URI: 'http://localhost:3000/auth/callback',
  // AUTH_POST_LOGOUT_REDIRECT_URI: 'http://localhost:3000/',
  // AUTH_SCOPE: 'openid profile email',
  // AUTH_END_SESSION_ENDPOINT: 'http://localhost:9000/application/o/plate-local/end-session/',
  

  // Authentication Remote Authentik
  AUTH_ENABLED: true,
  AUTH_AUTHORITY: 'https://authentik.konsolit.org/application/o/plate-local/',
  AUTH_CLIENT_ID: 'LL5SrnhX42gRML23o1DWpn9d09IWUIMKcPZXhtmt',
  AUTH_REDIRECT_URI: 'http://localhost:3000/auth/callback',
  AUTH_POST_LOGOUT_REDIRECT_URI: 'http://localhost:3000/',
  AUTH_SCOPE: 'openid profile email',
  AUTH_END_SESSION_ENDPOINT: 'https://authentik.konsolit.org/application/o/plate-local/end-session/',


  // API Endpoints
  INFRASTRUCTURE_API_URL: 'http://localhost:8081/api/v1',
  FLOWS_API_URL: 'http://localhost:8086/api/v1',
  ASSURE_API_URL: 'http://localhost:8085/api/v1',
  WORKLOADS_API_URL: 'http://localhost:8088/api/v1',
  AI_CHAT_API_URL: 'http://localhost:3010',
  
  // Micro Frontend URLs
  INFRASTRUCTURE_MFE_URL: 'http://localhost:3001',
  WORKLOADS_MFE_URL: 'http://localhost:3002',
  ASSURE_MFE_URL: 'http://localhost:3003',
  FLOWS_MFE_URL: 'http://localhost:3004',
  
  // Features
  ENABLE_DARK_MODE: true,
  ENABLE_ANALYTICS: false,

  MFE_REMOTES: {
    originMfe:    { url: 'http://localhost:3001/remoteEntry.js', required: true },
    workloadsMfe: { url: 'http://localhost:3002/remoteEntry.js', required: true },
    assureMfe:    { url: 'http://localhost:3003/remoteEntry.js', required: true },
    flowsMfe:     { url: 'http://localhost:3004/remoteEntry.js', required: true },
    plateaiMfe:   { url: 'http://localhost:3005/remoteEntry.js', required: false },
    chatMfe:      { url: 'http://localhost:3006/remoteEntry.js', required: false },
    agentsMfe:    { url: 'http://localhost:3007/remoteEntry.js', required: false },
  },
  FEATURE_ENDPOINTS: [
    'http://localhost:8081/api/v1',
    'http://localhost:8085/api/v1',
    'http://localhost:8086/api/v1',
    'http://localhost:8088/api/v1',
    'http://localhost:8089/api/v1',
  ],
}
