import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useToast } from '../hooks/useToast.jsx'
import QuantitySelector from '../components/QuantitySelector.jsx'
import './Cart.css'

export default function Cart() {
  const { items, updateQuantity, removeFromCart, subtotal } = useCart()
  const { showToast } = useToast()

  if (items.length === 0) {
    return (
      <div className="container cart-empty">
        <div className="cart-empty-illustration" aria-hidden="true">
          <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <circle cx="9" cy="20" r="1.4" />
            <circle cx="18" cy="20" r="1.4" />
            <path d="M2.5 3h2l2.6 12.4a2 2 0 0 0 2 1.6h8a2 2 0 0 0 2-1.6L21 7H6" />
          </svg>
        </div>
        <h2>Your cart is empty</h2>
        <p>Nothing here yet — go find something worth carrying.</p>
        <Link to="/" className="btn btn-primary">
          Continue shopping
        </Link>
      </div>
    )
  }

  function handleRemove(item) {
    removeFromCart(item.id)
    showToast(`Removed “${item.title}” from cart`, 'error')
  }

  return (
    <div className="container cart">
      <h1>Your cart</h1>

      <div className="cart-layout">
        <ul className="cart-list">
          {items.map((item) => {
            const discounted = item.price * (1 - (item.discountPercentage || 0) / 100)
            return (
              <li key={item.id} className="cart-row">
                <img src={item.thumbnail} alt={item.title} className="cart-row-img" />
                <div className="cart-row-info">
                  <p className="cart-row-title">{item.title}</p>
                  <p className="mono cart-row-price">${discounted.toFixed(2)} each</p>
                </div>
                <QuantitySelector
                  quantity={item.quantity}
                  onChange={(q) => updateQuantity(item.id, q)}
                />
                <p className="mono cart-row-total">${(discounted * item.quantity).toFixed(2)}</p>
                <button
                  type="button"
                  className="cart-row-remove"
                  onClick={() => handleRemove(item)}
                  aria-label={`Remove ${item.title}`}
                >
                  Remove
                </button>
              </li>
            )
          })}
        </ul>

        <aside className="cart-summary">
          <h3>Order summary</h3>
          <div className="cart-summary-row">
            <span>Subtotal</span>
            <span className="mono">${subtotal.toFixed(2)}</span>
          </div>
          <div className="cart-summary-row">
            <span>Shipping</span>
            <span className="mono">Free</span>
          </div>
          <div className="cart-summary-row cart-summary-total">
            <span>Grand total</span>
            <span className="mono">${subtotal.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="btn btn-primary btn-block">
            Proceed to checkout
          </Link>
          <Link to="/" className="btn btn-ghost btn-block">
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  )
}
