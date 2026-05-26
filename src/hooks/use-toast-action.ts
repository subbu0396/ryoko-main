"use client"

import { useState, useCallback } from "react"
import { toast } from "sonner"

interface ToastActionOptions {
  success?: string | ((result: unknown) => string)
  error?: string | ((err: unknown) => string)
  loading?: string
}

export function useToastAction() {
  const [isPending, setIsPending] = useState(false)

  const run = useCallback(
    async <T>(
      fn: () => Promise<T>,
      options: ToastActionOptions = {}
    ): Promise<{ ok: true; result: T } | { ok: false; error: unknown }> => {
      setIsPending(true)
      const toastId = options.loading ? toast.loading(options.loading) : undefined
      try {
        const result = await fn()
        if (toastId !== undefined) toast.dismiss(toastId)
        if (options.success) {
          const msg =
            typeof options.success === "function"
              ? options.success(result)
              : options.success
          toast.success(msg)
        }
        return { ok: true, result }
      } catch (error) {
        if (toastId !== undefined) toast.dismiss(toastId)
        const msg =
          typeof options.error === "function"
            ? options.error(error)
            : options.error ??
              (error instanceof Error ? error.message : "Something went wrong.")
        toast.error(msg)
        return { ok: false, error }
      } finally {
        setIsPending(false)
      }
    },
    []
  )

  return { run, isPending }
}
