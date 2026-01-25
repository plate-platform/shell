// Plate Platform - Frontend Permissions Configuration
// This file is loaded before the app starts and can be replaced via ConfigMap in Kubernetes
//
// Permission format: {service}:{resource}:{action}
// Actions: create, read, update, delete, * (all)
// Wildcards: origin:* (all origin resources), *:read (read-only everywhere)

window.__PLATE_PERMISSIONS_CONFIG__ = {
  // Group to Role Mappings
  // Maps Authentik group names to internal Plate roles
  groupMappings: {
    // Authentik built-in admin group
    'authentik Admins': 'plate:admin',
    
    // Plate-wide roles (access to all services)
    'plate-admins': 'plate:admin',
    'plate-editors': 'plate:editor',
    'plate-viewers': 'plate:viewer',
    
    // Origin service roles
    'origin-admins': 'origin:admin',
    'origin-editors': 'origin:editor',
    'origin-viewers': 'origin:viewer',
    
    // Workloads service roles
    'workloads-admins': 'workloads:admin',
    'workloads-editors': 'workloads:editor',
    'workloads-viewers': 'workloads:viewer',
    
    // Flows service roles
    'flows-admins': 'flows:admin',
    'flows-editors': 'flows:editor',
    'flows-viewers': 'flows:viewer',
    
    // Assure service roles
    'assure-admins': 'assure:admin',
    'assure-editors': 'assure:editor',
    'assure-viewers': 'assure:viewer',
  },

  // Role Definitions
  // Each role has a list of permissions
  roles: {
    // Plate-wide Roles
    'plate:admin': {
      description: 'Full access to all Plate services',
      permissions: ['*:*:*']
    },
    'plate:editor': {
      description: 'Create, read, update access to all services (no delete)',
      permissions: ['*:*:create', '*:*:read', '*:*:update']
    },
    'plate:viewer': {
      description: 'Read-only access to all services',
      permissions: ['*:*:read']
    },

    // Origin Service Roles
    'origin:admin': {
      description: 'Full access to Origin service',
      permissions: ['origin:*:*']
    },
    'origin:editor': {
      description: 'Create, read, update access to Origin (no delete)',
      permissions: [
        'origin:platforms:create',
        'origin:platforms:read',
        'origin:platforms:update',
        'origin:templates:create',
        'origin:templates:read',
        'origin:templates:update',
        'origin:deployments:create',
        'origin:deployments:read',
        'origin:deployments:update'
      ]
    },
    'origin:viewer': {
      description: 'Read-only access to Origin',
      permissions: [
        'origin:platforms:read',
        'origin:templates:read',
        'origin:deployments:read'
      ]
    },

    // Workloads Service Roles
    'workloads:admin': {
      description: 'Full access to Workloads service',
      permissions: ['workloads:*:*']
    },
    'workloads:editor': {
      description: 'Create, read, update access to Workloads',
      permissions: [
        'workloads:applications:create',
        'workloads:applications:read',
        'workloads:applications:update',
        'workloads:deployments:create',
        'workloads:deployments:read',
        'workloads:deployments:update',
        'workloads:environments:create',
        'workloads:environments:read',
        'workloads:environments:update'
      ]
    },
    'workloads:viewer': {
      description: 'Read-only access to Workloads',
      permissions: [
        'workloads:applications:read',
        'workloads:deployments:read',
        'workloads:environments:read'
      ]
    },

    // Flows Service Roles
    'flows:admin': {
      description: 'Full access to Flows service',
      permissions: ['flows:*:*']
    },
    'flows:editor': {
      description: 'Create, read, update access to Flows',
      permissions: [
        'flows:pipelines:create',
        'flows:pipelines:read',
        'flows:pipelines:update',
        'flows:workflows:create',
        'flows:workflows:read',
        'flows:workflows:update',
        'flows:runs:create',
        'flows:runs:read'
      ]
    },
    'flows:viewer': {
      description: 'Read-only access to Flows',
      permissions: [
        'flows:pipelines:read',
        'flows:workflows:read',
        'flows:runs:read'
      ]
    },

    // Assure Service Roles
    'assure:admin': {
      description: 'Full access to Assure service',
      permissions: ['assure:*:*']
    },
    'assure:editor': {
      description: 'Create, read, update access to Assure',
      permissions: [
        'assure:projects:create',
        'assure:projects:read',
        'assure:projects:update',
        'assure:tests:create',
        'assure:tests:read',
        'assure:tests:update',
        'assure:runs:create',
        'assure:runs:read'
      ]
    },
    'assure:viewer': {
      description: 'Read-only access to Assure',
      permissions: [
        'assure:projects:read',
        'assure:tests:read',
        'assure:runs:read'
      ]
    }
  }
}
