import { renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useAsyncValidation } from '../hooks/useAsyncValidation'

describe('useAsyncValidation', () => {
  it('stays idle when validation is disabled', () => {
    const validator = vi.fn()
    const { result } = renderHook(() =>
      useAsyncValidation('', validator, {
        enabled: false,
        invalidMessage: 'err',
      }),
    )

    expect(result.current.status).toBe('idle')
    expect(result.current.error).toBeNull()
    expect(validator).not.toHaveBeenCalled()
  })

  it('returns invalid for rejected validation', async () => {
    const validator = vi.fn().mockResolvedValue(false)
    const { result } = renderHook(() =>
      useAsyncValidation('taken@shop.dev', validator, {
        enabled: true,
        delay: 1,
        invalidMessage: 'Taken email',
      }),
    )

    await waitFor(() => {
      expect(result.current.status).toBe('invalid')
    })

    expect(result.current.status).toBe('invalid')
    expect(result.current.error).toBe('Taken email')
  })

  it('returns valid when validator resolves true', async () => {
    const validator = vi.fn().mockResolvedValue(true)
    const { result } = renderHook(() =>
      useAsyncValidation('ok-value', validator, {
        enabled: true,
        delay: 1,
        invalidMessage: 'err',
      }),
    )

    await waitFor(() => {
      expect(result.current.status).toBe('valid')
    })

    expect(result.current.error).toBeNull()
  })
})
