// Public Vue composable for shell-side components to control the Plate
// Assistant panel. Backed by a tiny reactive controller installed by
// MainLayout — so the same API works whether you're in MainLayout, a
// dashboard tile, or a future widget.
//
// MFEs running in iframes can't import this directly; they should use the
// equivalent postMessage protocol (see assistant/protocol.js).

import { reactive, readonly } from 'vue'

const state = reactive({ open: false })

let askHandler = null   // installed by MainLayout

export function _registerAskHandler(fn) { askHandler = fn }

export function usePlateAssistant() {
  return {
    isOpen: readonly(state),
    open: () => { state.open = true },
    close: () => { state.open = false },
    toggle: () => { state.open = !state.open },
    /**
     * Open the panel and seed a prompt in the chat input.
     * @param {string} prompt
     * @param {{ autoSubmit?: boolean }} [opts]
     */
    ask: (prompt, opts = {}) => {
      state.open = true
      askHandler?.({ prompt, autoSubmit: !!opts.autoSubmit })
    },
  }
}

// Internal: bind the controller to MainLayout's chatPanelOpen ref so
// state stays in sync no matter who toggled it.
export function _bindPanelState(getOpen, setOpen) {
  state.open = !!getOpen()
  return {
    syncFromLayout: (open) => { state.open = !!open },
    syncToLayout:   () => setOpen(state.open),
  }
}
