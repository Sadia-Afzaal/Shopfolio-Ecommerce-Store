import './QuantitySelector.css'

export default function QuantitySelector({ quantity, onChange, min = 1, max = 99 }) {
  function decrement() {
    if (quantity > min) onChange(quantity - 1)
  }

  function increment() {
    if (quantity < max) onChange(quantity + 1)
  }

  return (
    <div className="qty-selector">
      <button
        type="button"
        onClick={decrement}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="qty-value mono">{quantity}</span>
      <button
        type="button"
        onClick={increment}
        disabled={quantity >= max}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  )
}
