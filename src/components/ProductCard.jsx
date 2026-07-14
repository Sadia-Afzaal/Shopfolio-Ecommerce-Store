import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useToast } from '../hooks/useToast.jsx'
import './ProductCard.css'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { showToast } = useToast()

  const discount = Math.round(product.discountPercentage || 0)
  const discountedPrice = product.price * (1 - discount / 100)
  const inStock = product.stock > 0

  function handleAddToCart(e) {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1)
    showToast(`Added “${product.title}” to cart`)
  }

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-card-media">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        {discount > 0 && (
          <span className="product-card-tag mono">-{discount}%</span>
        )}
        {!inStock && <span className="product-card-oos">Out of stock</span>}
      </div>

      <div className="product-card-body">
        <span className="product-card-category">{product.category}</span>
        <h3 className="product-card-title">{product.title}</h3>
        <p className="product-card-desc">{product.description}</p>

        <div className="product-card-meta">
          <span className="product-card-rating mono">
            ★ {product.rating?.toFixed(1)}
          </span>
          <span className={`product-card-stock ${inStock ? 'in' : 'out'}`}>
            {inStock ? `${product.stock} in stock` : 'Unavailable'}
          </span>
        </div>

        <div className="product-card-footer">
          <div className="product-card-price">
            <span className="mono price-now">${discountedPrice.toFixed(2)}</span>
            {discount > 0 && (
              <span className="mono price-was">${product.price.toFixed(2)}</span>
            )}
          </div>
          <button
            type="button"
            className="btn btn-primary product-card-add"
            onClick={handleAddToCart}
            disabled={!inStock}
          >
            Add to cart
          </button>
        </div>
      </div>
    </Link>
  )
}
