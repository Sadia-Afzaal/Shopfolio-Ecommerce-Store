import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import './Checkout.css'

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  country: '',
}

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()

  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [placed, setPlaced] = useState(false)

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function validate() {
    const next = {}
    if (!form.fullName.trim()) next.fullName = 'Full name is required'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email'
    if (!form.phone.trim()) next.phone = 'Phone number is required'
    if (!form.address.trim()) next.address = 'Address is required'
    if (!form.city.trim()) next.city = 'City is required'
    if (!form.postalCode.trim()) next.postalCode = 'Postal code is required'
    if (!form.country.trim()) next.country = 'Country is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (items.length === 0) return
    if (!validate()) return
    setPlaced(true)
    clearCart()
    setTimeout(() => {
      navigate('/')
    }, 2200)
  }

  if (items.length === 0 && !placed) {
    return (
      <div className="container checkout-empty">
        <h2>Nothing to check out</h2>
        <p>Your cart is empty, so there’s nothing to place an order for.</p>
        <Link to="/" className="btn btn-primary">
          Back to catalog
        </Link>
      </div>
    )
  }

  return (
    <div className="container checkout">
      <h1>Checkout</h1>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <h3>Shipping details</h3>

          <div className="checkout-field">
            <label htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              value={form.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
            />
            {errors.fullName && <span className="checkout-error">{errors.fullName}</span>}
          </div>

          <div className="checkout-row">
            <div className="checkout-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
              />
              {errors.email && <span className="checkout-error">{errors.email}</span>}
            </div>
            <div className="checkout-field">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
              />
              {errors.phone && <span className="checkout-error">{errors.phone}</span>}
            </div>
          </div>

          <div className="checkout-field">
            <label htmlFor="address">Address</label>
            <input
              id="address"
              value={form.address}
              onChange={(e) => handleChange('address', e.target.value)}
            />
            {errors.address && <span className="checkout-error">{errors.address}</span>}
          </div>

          <div className="checkout-row">
            <div className="checkout-field">
              <label htmlFor="city">City</label>
              <input
                id="city"
                value={form.city}
                onChange={(e) => handleChange('city', e.target.value)}
              />
              {errors.city && <span className="checkout-error">{errors.city}</span>}
            </div>
            <div className="checkout-field">
              <label htmlFor="postalCode">Postal code</label>
              <input
                id="postalCode"
                value={form.postalCode}
                onChange={(e) => handleChange('postalCode', e.target.value)}
              />
              {errors.postalCode && <span className="checkout-error">{errors.postalCode}</span>}
            </div>
          </div>

          <div className="checkout-field">
            <label htmlFor="country">Country</label>
            <input
              id="country"
              value={form.country}
              onChange={(e) => handleChange('country', e.target.value)}
            />
            {errors.country && <span className="checkout-error">{errors.country}</span>}
          </div>

          <button type="submit" className="btn btn-primary btn-block checkout-submit">
            Place order
          </button>
        </form>

        <aside className="checkout-summary">
          <h3>Order summary</h3>
          <ul className="checkout-summary-list">
            {items.map((item) => {
              const discounted = item.price * (1 - (item.discountPercentage || 0) / 100)
              return (
                <li key={item.id}>
                  <span className="checkout-summary-name">
                    {item.title} <span className="mono">× {item.quantity}</span>
                  </span>
                  <span className="mono">${(discounted * item.quantity).toFixed(2)}</span>
                </li>
              )
            })}
          </ul>
          <div className="checkout-summary-total">
            <span>Total</span>
            <span className="mono">${subtotal.toFixed(2)}</span>
          </div>
        </aside>
      </div>

      {placed && (
        <div className="checkout-overlay">
          <div className="checkout-success">
            <div className="checkout-success-icon">✓</div>
            <h2>Order placed</h2>
            <p>Thanks — a confirmation would normally land in your inbox. Redirecting home…</p>
          </div>
        </div>
      )}
    </div>
  )
}
