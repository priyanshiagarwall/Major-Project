import * as React from "react"

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000000

let count = 0
function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString()
}

// Logic simplified for JS
export function useToast() {
  const [toasts, setToasts] = React.useState([])

  const toast = (props) => {
    const id = genId()
    const newToast = { ...props, id, open: true }
    setToasts((prev) => [newToast, ...prev].slice(0, TOAST_LIMIT))
    return id
  }

  const dismiss = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  return { toasts, toast, dismiss }
}