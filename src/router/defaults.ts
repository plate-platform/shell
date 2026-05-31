import type { MfeManifest } from '@plate/shell-sdk'

const mfeView = () => import('@/views/MicroFrontendView.vue')

export const defaultManifests: MfeManifest[] = [
  {
    name: 'origin',
    routes: [{
      path: 'origin/:pathMatch(.*)*',
      name: 'origin',
      component: mfeView,
      props: { mfeName: 'origin' },
      meta: { title: 'Origin' },
    }],
    navItems: [{ label: 'Origin', path: '/origin', icon: 'ServerIcon' }],
  },
  {
    name: 'workloads',
    routes: [{
      path: 'workloads/:pathMatch(.*)*',
      name: 'workloads',
      component: mfeView,
      props: { mfeName: 'workloads' },
      meta: { title: 'Workloads' },
    }],
    navItems: [{ label: 'Workloads', path: '/workloads', icon: 'CubeIcon' }],
  },
  {
    name: 'flows',
    routes: [{
      path: 'flows/:pathMatch(.*)*',
      name: 'flows',
      component: mfeView,
      props: { mfeName: 'flows' },
      meta: { title: 'Flows' },
    }],
    navItems: [{ label: 'Flows', path: '/flows', icon: 'RocketLaunchIcon' }],
  },
  {
    name: 'assure',
    routes: [{
      path: 'assure/:pathMatch(.*)*',
      name: 'assure',
      component: mfeView,
      props: { mfeName: 'assure' },
      meta: { title: 'Assure' },
    }],
    navItems: [{ label: 'Assure', path: '/assure/test-projects', icon: 'BeakerIcon' }],
  },
  {
    name: 'agents',
    routes: [{
      path: 'agents/:pathMatch(.*)*',
      name: 'agents',
      component: mfeView,
      props: { mfeName: 'agents' },
      meta: { title: 'Agent Factory' },
    }],
    navItems: [{ label: 'Agent Factory', path: '/agents', icon: 'CpuChipIcon' }],
  },
  {
    name: 'plateai',
    routes: [{
      path: 'plateai/:pathMatch(.*)*',
      name: 'plateai',
      component: mfeView,
      props: { mfeName: 'plateai' },
      meta: { title: 'Plate AI' },
    }],
  },
  {
    name: 'cost',
    routes: [{
      path: 'cost/:pathMatch(.*)*',
      name: 'cost',
      component: mfeView,
      props: { mfeName: 'cost' },
      meta: { title: 'AI Cost' },
    }],
    navItems: [{ label: 'AI Cost', path: '/cost', icon: 'CurrencyDollarIcon' }],
  },
]
