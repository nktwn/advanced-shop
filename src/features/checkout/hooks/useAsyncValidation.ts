import { useEffect, useState } from 'react'

type ValidationStatus = 'idle' | 'validating' | 'valid' | 'invalid'

export function useAsyncValidation(
  value: string,
  validator: (value: string) => Promise<boolean>,
  options: { delay?: number; enabled?: boolean; invalidMessage: string },
) {
  const [status, setStatus] = useState<ValidationStatus>('idle')
  const [error, setError] = useState<string | null>(null)
  const isValidationEnabled = Boolean(options.enabled && value.trim())

  useEffect(() => {
    if (!isValidationEnabled) {
      return
    }

    let isCancelled = false
    const timeoutId = setTimeout(async () => {
      setStatus('validating')
      const isValid = await validator(value)
      if (isCancelled) return
      setStatus(isValid ? 'valid' : 'invalid')
      setError(isValid ? null : options.invalidMessage)
    }, options.delay ?? 300)

    return () => {
      isCancelled = true
      clearTimeout(timeoutId)
    }
  }, [isValidationEnabled, options.delay, options.invalidMessage, validator, value])

  if (!isValidationEnabled) {
    return { status: 'idle' as const, error: null }
  }

  return { status, error }
}
