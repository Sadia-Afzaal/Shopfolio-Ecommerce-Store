import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import './Navbar.css'

export default function Navbar() {
  const { totalQuantity } = useCart()

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-mark">S</span>
          <span className="navbar-logo-text">Shopfolio</span>
        </Link>

        <nav className="navbar-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
          <NavLink to="/cart" className={({ isActive }) => (isActive ? 'active' : '')}>
            <span className="navbar-cart">
              Cart
              {totalQuantity > 0 && <span className="navbar-cart-badge mono">{totalQuantity}</span>}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
