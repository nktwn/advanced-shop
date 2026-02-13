import { describe, expect, it } from 'vitest'
import { checkoutApi } from '../api'

describe('checkoutApi', () => {
  it('returns false for taken email and true for free email', async () => {
    await expect(checkoutApi.validateEmailAvailability('existing@shop.dev')).resolves.toBe(false)
    await expect(checkoutApi.validateEmailAvailability('new@shop.dev')).resolves.toBe(true)
  })

  it('validates promo code and accepts empty code', async () => {
    await expect(checkoutApi.validatePromoCode('AF10')).resolves.toBe(true)
    await expect(checkoutApi.validatePromoCode('')).resolves.toBe(true)
    await expect(checkoutApi.validatePromoCode('BAD')).resolves.toBe(false)
  })
})
