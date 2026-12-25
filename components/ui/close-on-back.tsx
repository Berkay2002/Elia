"use client"

import { useEffect, useRef } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

declare const CloseWatcher: new () => { onclose: (() => void) | null; destroy(): void }

/** Back on an Android phone closes the open dialog or menu instead of leaving the page. Not every browser has it. */
export function CloseOnBack() {
  const close = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!("CloseWatcher" in window)) return
    const watcher = new CloseWatcher()
    watcher.onclose = () => close.current?.click()
    return () => watcher.destroy()
  }, [])
  return <DialogPrimitive.Close ref={close} hidden />
}
