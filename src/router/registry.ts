import type { RouteRecordRaw } from 'vue-router'
import type { MfeManifest, NavItem } from '@plate/shell-sdk'

const manifests: MfeManifest[] = []

export function registerMfe(manifest: MfeManifest): void {
  manifests.push(manifest)
}

export function getRegisteredRoutes(): RouteRecordRaw[] {
  return manifests.flatMap(m => m.routes)
}

export function getRegisteredNavItems(): NavItem[] {
  return manifests.flatMap(m => m.navItems ?? [])
}
