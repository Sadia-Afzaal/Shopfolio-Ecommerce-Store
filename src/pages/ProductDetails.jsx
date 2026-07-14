import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { fetchProductById } from '../services/api.js'
import { useCart } from '../context/CartContext.jsx'
import { useToast } from '../hooks/useToast.jsx'
import QuantitySelector from '../components/QuantitySelector.jsx'
import Loader from '../components/Loader.jsx'
import './ProductDetails.css'

export default function ProductDetails() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const { showToast } = useToast()

  const [product, setProduct] = useState(null)
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setStatus('loading')
    setQuantity(1)
    setActiveImage(0)

    fetchProductById(id)
      .then((data) => {
        if (!cancelled) {
          setProduct(data)
          setStatus('ready')
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || 'Could not load this product.')
          setStatus('error')
        }
      })

    return () => {
      cancelled = true
    }
  }, [id])

  if (status === 'loading') return <Loader label="Loading product…" />

  if (status === 'error') {
    return (
      <div className="container details-error">
        <h3>Product not found</h3>
        <p>{error}</p>
        <Link to="/" className="btn btn-outline">
          Back to catalog
        </Link>
      </div>
    )
  }

  const discount = Math.round(product.discountPercentage || 0)
  const discountedPrice = product.price * (1 - discount / 100)
  const inStock = product.stock > 0
  const images = product.images?.length ? product.images : [product.thumbnail]

  function handleAddToCart() {
    addToCart(product, quantity)
    showToast(`Added ${quantity} × “${product.title}” to cart`)
  }

  return (
    <div className="container details">
      <Link to="/" className="details-back">
        ← Back to catalog
      </Link>

      <div className="details-grid">
        <div className="details-gallery">
          <div className="details-main-image">
            <img src={images[activeImage]} alt={product.title} />
            {discount > 0 && <span className="details-tag mono">-{discount}%</span>}
          </div>
          {images.length > 1 && (
            <div className="details-thumbs">
              {images.map((img, index) => (
                <button
                  key={img + index}
                  type="button"
                  className={`details-thumb ${index === activeImage ? 'active' : ''}`}
                  onClick={() => setActiveImage(index)}
                >
                  <img src={img} alt={`${product.title} view ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="details-info">
          <span className="details-category">{product.category}</span>
          <h1>{product.title}</h1>
          <p className="details-brand">by {product.brand || 'Unbranded'}</p>

          <div className="details-rating">
            <span className="mono">★ {product.rating?.toFixed(1)}</span>
            <span className={`details-stock ${inStock ? 'in' : 'out'}`}>
              {inStock ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>

          <div className="details-price">
            <span className="mono price-now">${discountedPrice.toFixed(2)}</span>
            {discount > 0 && <span className="mono price-was">${product.price.toFixed(2)}</span>}
          </div>

          <p className="details-desc">{product.description}</p>

          <div className="details-actions">
            <QuantitySelector quantity={quantity} onChange={setQuantity} max={product.stock || 99} />
            <button
              type="button"
              className="btn btn-primary details-add"
              onClick={handleAddToCart}
              disabled={!inStock}
            >
              {inStock ? 'Add to cart' : 'Out of stock'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
