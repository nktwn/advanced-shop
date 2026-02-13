import { takenEmails, validPromoCodes } from '../../data/mockDb'
import { isEmailTaken } from '../../shared/storage/localStorage'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const checkoutApi = {
  async validateEmailAvailability(email: string): Promise<boolean> {
    await wait(450)
    const normalizedEmail = email.toLowerCase()
    return !takenEmails.has(normalizedEmail) && !isEmailTaken(normalizedEmail)
  },
  async validatePromoCode(code: string): Promise<boolean> {
    await wait(350)
    if (!code) return true
    return validPromoCodes.has(code.toUpperCase())
  },
}
