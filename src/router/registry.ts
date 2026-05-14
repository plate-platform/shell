import { shallowRef } from 'vue'
import type { Router, RouteRecordRaw } from 'vue-router'
import type { MfeManifest, NavItem } from '@plate/shell-sdk'

const LAYOUT_ROUTE_NAME = 'layout'

let _router: Router | null = null

export const manifests = shallowRef<MfeManifest[]>([])

export function initRegistry(router: Router): void {
  _router = router
}

export function registerMfe(manifest: MfeManifest): void {
  manifests.value = [...manifests.value, manifest]
  if (_router) {
    for (const route of manifest.routes) {
      _router.addRoute(LAYOUT_ROUTE_NAME, route)
    }
  }
}

export function getRegisteredRoutes(): RouteRecordRaw[] {
  return manifests.value.flatMap(m => m.routes)
}

export function getRegisteredNavItems(): NavItem[] {
  return manifests.value.flatMap(m => m.navItems ?? [])
}
