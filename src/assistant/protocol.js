// Plate Assistant cross-frame protocol.
//
// The Plate UI runs each MFE in its own iframe (different origin) and the
// chat assistant in its own iframe (chat-mfe at :3006). All cross-frame
// coordination flows through the constants and helpers in this file.
//
// Channels:
//   1. postMessage  — MFE iframes ↔ shell (parent) for context + actions.
//   2. BroadcastChannel — same-origin sync between sibling chat iframes
//      (panel + /ai-chat full page) so they show the same conversation
//      live without a round-trip to the server.
//   3. localStorage — durable hydration of chat history across reloads
//      and panel-close → panel-reopen.

export const STORAGE_KEY = 'plate:assistant:state'
export const BROADCAST_CHANNEL = 'plate:assistant'

// Message types — keep these stable, MFEs depend on them.
export const MSG = Object.freeze({
  // MFE iframe → shell: register/refresh visible context.
  CONTEXT_PUBLISH: 'plate:assistant:context:publish',
  // MFE iframe → shell: clear context (e.g. on unmount).
  CONTEXT_CLEAR:   'plate:assistant:context:clear',
  // shell → chat iframe: relay the active context for the next user turn.
  CONTEXT_ACTIVE:  'plate:assistant:context:active',

  // ── Panel control (MFE iframe → shell) ──
  // Open the assistant side panel. Optional payload: { prompt, autoSubmit }.
  PANEL_OPEN:   'plate:assistant:panel:open',
  // Close the panel.
  PANEL_CLOSE:  'plate:assistant:panel:close',
  // Toggle open/closed.
  PANEL_TOGGLE: 'plate:assistant:panel:toggle',

  // ── Seed a prompt into the chat input ──
  // shell → chat iframe (also: MFE → shell, which forwards). Payload:
  //   { prompt: string, autoSubmit?: boolean }
  ASK: 'plate:assistant:ask',

  // ── UI action protocol (Layer 3 scaffold) ──
  // chat iframe → shell: propose a UI action.
  ACTION_PROPOSE:  'plate:assistant:action:propose',
  // shell → MFE iframe: dispatch an approved action.
  ACTION_DISPATCH: 'plate:assistant:action:dispatch',
})

// BroadcastChannel event types — used between sibling chat iframes.
export const BC = Object.freeze({
  STATE_CHANGED: 'state:changed', // { messages, model, sessionId }
  CLEAR:         'clear',
})

// Default redactor — strips obvious-looking secrets from a context payload
// before it leaves the MFE. MFEs can override by passing their own.
const SECRET_RE = /(token|secret|password|api[_-]?key|authorization|bearer)/i
export function defaultRedact(value) {
  if (value == null) return value
  if (Array.isArray(value)) return value.map(defaultRedact)
  if (typeof value === 'object') {
    const out = {}
    for (const [k, v] of Object.entries(value)) {
      if (SECRET_RE.test(k)) { out[k] = '[redacted]'; continue }
      out[k] = defaultRedact(v)
    }
    return out
  }
  return value
}

// Cap the raw size of a published context to keep prompt bloat contained.
const MAX_CONTEXT_BYTES = 8 * 1024
export function trimContextPayload(payload) {
  try {
    const json = JSON.stringify(payload)
    if (json.length <= MAX_CONTEXT_BYTES) return payload
    return { ...payload, data: { _truncated: true, _originalBytes: json.length } }
  } catch {
    return { ...payload, data: { _unserializable: true } }
  }
}
