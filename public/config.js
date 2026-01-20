window.__PLATE_CONFIG__ = {
  // Application
  APP_TITLE: 'Plate Platform',
  APP_DESCRIPTION: 'Platform Engineering Solution',
  
  // Authentication
  AUTH_ENABLED: false,
  AUTH_AUTHORITY: 'http://localhost:9000/application/o/plate-local/',
  AUTH_CLIENT_ID: 't0RJ9rFMpcSIij8FXjz9GaRa4SujhBkzl7X5A5eY',
  AUTH_REDIRECT_URI: 'http://localhost:3000/auth/callback',
  AUTH_POST_LOGOUT_REDIRECT_URI: 'http://localhost:3000/',
  AUTH_SCOPE: 'openid profile email',
  AUTH_END_SESSION_ENDPOINT: 'http://localhost:9000/application/o/plate-local/end-session/',
  
  // API Endpoints
  INFRASTRUCTURE_API_URL: 'http://localhost:8080/api/v1',
  FLOWS_API_URL: 'http://localhost:8086/api/v1',
  ASSURE_API_URL: 'http://localhost:8087/api/v1',
  WORKLOADS_API_URL: 'http://localhost:8088/api/v1',
  
  // Micro Frontend URLs
  INFRASTRUCTURE_MFE_URL: 'http://localhost:3001',
  FLOWS_MFE_URL: 'http://localhost:3002',
  ASSURE_MFE_URL: 'http://localhost:3003',
  WORKLOADS_MFE_URL: 'http://localhost:3004',
  
  // Features
  ENABLE_DARK_MODE: true,
  ENABLE_ANALYTICS: false,
}
