import './Loader.css'

export default function Loader({ label = 'Loading products…' }) {
  return (
    <div className="loader">
      <span className="loader-spinner" aria-hidden="true" />
      <p className="loader-label mono">{label}</p>
    </div>
  )
}
