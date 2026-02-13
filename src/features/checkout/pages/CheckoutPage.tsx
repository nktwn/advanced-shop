import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { mockProducts } from '../../../data/mockDb'
import { clearCart } from '../../cart/cartSlice'
import { addStoredOrder } from '../../../shared/storage/localStorage'
import { checkoutApi } from '../api'
import { useAsyncValidation } from '../hooks/useAsyncValidation'

interface FieldErrors {
  fullName?: string
  phone?: string
  address?: string
  city?: string
  zipCode?: string
}

const zipCodeRegex = /^\d{5}$/
const phoneRegex = /^\+?[0-9]{10,15}$/

export default function CheckoutPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const user = useAppSelector((state) => state.auth.user)
  const cartItems = useAppSelector((state) => state.cart.items)

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    promoCode: '',
  })
  const [submitMessage, setSubmitMessage] = useState('')

  const promoValidation = useAsyncValidation(form.promoCode, checkoutApi.validatePromoCode, {
    enabled: form.promoCode.length > 0,
    invalidMessage: 'Unknown promo code',
  })

  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      const product = mockProducts.find((entry) => entry.id === item.productId)
      return sum + (product ? product.price * item.quantity : 0)
    }, 0)
  }, [cartItems])

  const promoDiscount = promoValidation.status === 'valid' ? subtotal * 0.1 : 0
  const finalTotal = subtotal - promoDiscount

  const validateSyncFields = (): FieldErrors => {
    const errors: FieldErrors = {}

    if (!form.fullName.trim()) errors.fullName = 'Full name is required'
    if (!phoneRegex.test(form.phone.trim())) errors.phone = 'Phone must contain 10-15 digits'
    if (!form.address.trim()) errors.address = 'Address is required'
    if (!form.city.trim()) errors.city = 'City is required'
    if (!zipCodeRegex.test(form.zipCode)) errors.zipCode = 'ZIP code must be 5 digits'

    return errors
  }

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const syncErrors = validateSyncFields()
    setFieldErrors(syncErrors)

    if (
      Object.keys(syncErrors).length > 0 ||
      promoValidation.status === 'invalid'
    ) {
      return
    }

    if (!user) {
      setSubmitMessage('User session not found. Please login again.')
      return
    }

    addStoredOrder({
      id: `${Date.now()}`,
      userId: user.id,
      createdAt: new Date().toISOString(),
      total: finalTotal,
      items: cartItems,
      shipping: {
        fullName: form.fullName,
        phone: form.phone,
        address: form.address,
        city: form.city,
        zipCode: form.zipCode,
      },
    })

    dispatch(clearCart())
    setSubmitMessage(`Order placed successfully. Total charged: $${finalTotal.toFixed(2)}`)
    setTimeout(() => navigate('/orders'), 1000)
  }

  return (
    <section className="checkout">
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit} className="checkout-form">
        <label>
          Full name
          <input
            value={form.fullName}
            placeholder="Nurkhat Brat"
            onChange={(event) => handleChange('fullName', event.target.value)}
          />
          {fieldErrors.fullName ? <small>{fieldErrors.fullName}</small> : null}
        </label>

        <label>
          Phone number
          <input
            type="tel"
            value={form.phone}
            onChange={(event) => handleChange('phone', event.target.value)}
            placeholder="+77011234567"
          />
          {fieldErrors.phone ? <small>{fieldErrors.phone}</small> : null}
        </label>

        <label>
          Address
          <input
            value={form.address}
            placeholder="Mangilik El 46"
            onChange={(event) => handleChange('address', event.target.value)}
          />
          {fieldErrors.address ? <small>{fieldErrors.address}</small> : null}
        </label>

        <label>
          City
          <input
            value={form.city}
            placeholder="Astana"
            onChange={(event) => handleChange('city', event.target.value)}
          />
          {fieldErrors.city ? <small>{fieldErrors.city}</small> : null}
        </label>

        <label>
          ZIP code
          <input
            value={form.zipCode}
            placeholder="010000"
            onChange={(event) => handleChange('zipCode', event.target.value)}
          />
          {fieldErrors.zipCode ? <small>{fieldErrors.zipCode}</small> : null}
        </label>

        <label>
          Promo code
          <input
            value={form.promoCode}
            placeholder="AF10"
            onChange={(event) => handleChange('promoCode', event.target.value)}
          />
          {promoValidation.status === 'validating' ? <small>Validating promo...</small> : null}
          {promoValidation.error ? <small>{promoValidation.error}</small> : null}
        </label>

        <div className="checkout-summary">
          <p>Subtotal: ${subtotal.toFixed(2)}</p>
          <p>Promo discount: -${promoDiscount.toFixed(2)}</p>
          <strong>Total: ${finalTotal.toFixed(2)}</strong>
        </div>

        <button type="submit">Place order</button>
        {submitMessage ? <p>{submitMessage}</p> : null}
      </form>
    </section>
  )
}
