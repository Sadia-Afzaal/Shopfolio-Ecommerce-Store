import { useEffect, useMemo, useState } from 'react'
import { fetchProducts, fetchCategories } from '../services/api.js'
import ProductCard from '../components/ProductCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import Loader from '../components/Loader.jsx'
import Pagination from '../components/Pagination.jsx'
import './Home.css'

const PAGE_SIZE = 12

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'title-asc', label: 'Name: A to Z' },
]

export default function Home() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const [page, setPage] = useState(1)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setStatus('loading')
      setError(null)
      try {
        const [productList, categoryList] = await Promise.all([
          fetchProducts({ limit: 100 }),
          fetchCategories(),
        ])
        if (!cancelled) {
          setProducts(productList)

          const productCategories = new Set(productList.map((p) => p.category))
          const availableCategories = categoryList.filter((cat) => productCategories.has(cat))

          setCategories(availableCategories)
          setStatus('ready')
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Something went wrong while loading products.')
          setStatus('error')
        }
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const matchesQuery = product.title.toLowerCase().includes(query.toLowerCase())
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
      return matchesQuery && matchesCategory
    })
    return result
  }, [products, query, selectedCategory])

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts]

    function discountedPrice(product) {
      return product.price * (1 - (product.discountPercentage || 0) / 100)
    }

    switch (sortBy) {
      case 'price-asc':
        return list.sort((a, b) => discountedPrice(a) - discountedPrice(b))
      case 'price-desc':
        return list.sort((a, b) => discountedPrice(b) - discountedPrice(a))
      case 'rating':
        return list.sort((a, b) => (b.rating || 0) - (a.rating || 0))
      case 'title-asc':
        return list.sort((a, b) => a.title.localeCompare(b.title))
      default:
        return list
    }
  }, [filteredProducts, sortBy])

  useEffect(() => {
    setPage(1)
  }, [query, selectedCategory, sortBy])

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / PAGE_SIZE))

  const pagedProducts = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE
    return sortedProducts.slice(start, start + PAGE_SIZE)
  }, [sortedProducts, page])

  function handlePageChange(nextPage) {
    if (nextPage < 1 || nextPage > totalPages) return
    setPage(nextPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Calculate display range
  const start = (page - 1) * PAGE_SIZE + 1
  const end = Math.min(page * PAGE_SIZE, sortedProducts.length)

  return (
    <div className="home">
      {/* ===== HERO ===== */}
      <section className="home-hero">
        <div className="container home-hero-inner">
          <div className="home-hero-eyebrow">
            <span>✦</span> Curated Collection
          </div>
          <h1>
            Considered goods, <br />
            <span className="highlight">priced plainly.</span>
          </h1>
          <p className="home-hero-sub">
            Every price is shown exactly as it is — no surprises at checkout.
          </p>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-number mono">{products.length}</div>
              <div className="hero-stat-label">Products</div>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <div className="hero-stat-number mono">{categories.length}</div>
              <div className="hero-stat-label">Categories</div>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <div className="hero-stat-number mono">★ 4.2</div>
              <div className="hero-stat-label">Avg. Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTROLS ===== */}
      <section className="home-controls">
        <div className="container home-controls-inner">
          <SearchBar value={query} onChange={setQuery} />
          <CategoryFilter
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </div>
      </section>

      {/* ===== RESULTS ===== */}
      <section className="container home-results">
        {status === 'loading' && <Loader label="Loading products…" />}

        {status === 'error' && (
          <div className="home-empty">
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <button type="button" className="btn btn-outline" onClick={() => window.location.reload()}>
              Try again
            </button>
          </div>
        )}

        {status === 'ready' && filteredProducts.length === 0 && (
          <div className="home-empty">
            <h3>No products found</h3>
            <p>Try adjusting your search or category filter.</p>
            <div className="btn-group">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setQuery('')
                  setSelectedCategory('all')
                }}
              >
                Clear filters
              </button>
            </div>
          </div>
        )}

        {status === 'ready' && filteredProducts.length > 0 && (
          <>
            {/* ===== IMPROVED RESULTS HEADER ===== */}
            <div className="home-results-header">
              <p className="home-results-count">
                Showing <strong>{start}</strong>–<strong>{end}</strong> of{' '}
                <strong className="highlight-count">{sortedProducts.length}</strong> products
              </p>

              <div className="home-sort-wrap">
                <span className="home-sort-label">Sort by</span>
                <select
                  className="home-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="product-grid">
              {pagedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <Pagination page={page} totalPages={totalPages} onChange={handlePageChange} />
          </>
        )}
      </section>
    </div>
  )
}