import './CategoryFilter.css'

export default function CategoryFilter({ categories, selected, onSelect }) {
  // Debug: log categories prop
  console.log('CategoryFilter - categories:', categories)
  console.log('CategoryFilter - selected:', selected)

  return (
    <div className="category-filter">
      <button
        type="button"
        className={`category-pill ${selected === 'all' ? 'active' : ''}`}
        onClick={() => {
          console.log('Clicked "All"')
          onSelect('all')
        }}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`category-pill ${selected === category ? 'active' : ''}`}
          onClick={() => {
            console.log(`Clicked category: "${category}"`)
            onSelect(category)
          }}
        >
          {category}
        </button>
      ))}
    </div>
  )
}