// Shell-side registry for assistant context published by MFE iframes.
//
// MFEs publish via window.parent.postMessage({ type: MSG.CONTEXT_PUBLISH, ... }).
// The shell stores entries keyed by a stable id (mfe + scope), tracks which
// MFE is currently focused (= the route the user is on), and exposes a
// reactive `activeContext` that the chat iframe consumes.

import { reactive, computed } from 'vue'
import { MSG, trimContextPayload } from './protocol'

const entries = reactive({})        // id → { mfe, scope, entity, data, updatedAt }
const focus   = reactive({ mfe: null })

let chatFrames = new Set()          // chat iframes registered for relay

function entryId(payload) {
  // mfe is required; scope/entity disambiguate multiple contexts per MFE.
  return [payload.mfe, payload.scope || '_', payload.entity || '_'].join(':')
}

function relayActive() {
  const ctx = activeContext.value
  for (const win of chatFrames) {
    try { win.postMessage({ type: MSG.CONTEXT_ACTIVE, context: ctx }, '*') }
    catch { /* iframe closed */ }
  }
}

function handleMessage(ev) {
  const msg = ev.data
  if (!msg || typeof msg !== 'object') return

  // Auto-register any chat iframe that announces itself, so both the panel
  // and the /ai-chat full page receive context relay without per-mount wiring.
  if (msg.type === 'plate:assistant:chat-frame:ready') {
    if (ev.source && !chatFrames.has(ev.source)) chatFrames.add(ev.source)
    try { ev.source?.postMessage({ type: MSG.CONTEXT_ACTIVE, context: activeContext.value }, '*') }
    catch { /* noop */ }
    return
  }

  if (msg.type === MSG.CONTEXT_PUBLISH) {
    const payload = trimContextPayload({
      mfe:    msg.mfe,
      scope:  msg.scope,
      entity: msg.entity,
      data:   msg.data,
      route:  msg.route,
    })
    if (!payload.mfe) return
    entries[entryId(payload)] = { ...payload, updatedAt: Date.now() }
    relayActive()
    return
  }

  if (msg.type === MSG.CONTEXT_CLEAR) {
    const id = entryId({ mfe: msg.mfe, scope: msg.scope, entity: msg.entity })
    delete entries[id]
    relayActive()
    return
  }
}

export const activeContext = computed(() => {
  if (!focus.mfe) return null
  // Prefer an entity-specific entry, fall back to the most recent for the MFE.
  const matching = Object.values(entries)
    .filter(e => e.mfe === focus.mfe)
    .sort((a, b) => b.updatedAt - a.updatedAt)
  return matching[0] ?? null
})

export function setFocusFromRoute(routePath) {
  // Map shell path prefix → MFE name (matches router config + iframe map).
  const map = [
    ['/origin',    'origin'],
    ['/workloads', 'workloads'],
    ['/flows',     'flows'],
    ['/assure',    'assure'],
    ['/plateai',   'plateai'],
    ['/dashboard', 'shell'],
  ]
  const hit = map.find(([prefix]) => routePath?.startsWith(prefix))
  focus.mfe = hit ? hit[1] : null
  relayActive()
}

export function registerChatFrame(win) {
  if (!win) return () => {}
  chatFrames.add(win)
  // Send current snapshot so a freshly mounted chat iframe gets context.
  try { win.postMessage({ type: MSG.CONTEXT_ACTIVE, context: activeContext.value }, '*') }
  catch { /* noop */ }
  return () => chatFrames.delete(win)
}

let installed = false
export function installRegistry() {
  if (installed) return
  installed = true
  window.addEventListener('message', handleMessage)
}

export function _debug() {
  return { entries: { ...entries }, focus: { ...focus }, frameCount: chatFrames.size }
}
