import { useMemo, useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { getByCategory } from '../data/products'

const filters = [
  { key: 'all', label: 'All', to: '/shop' },
  { key: 'women', label: 'Women', to: '/shop/women' },
  { key: 'men', label: 'Men', to: '/shop/men' },
  { key: 'accessories', label: 'Accessories', to: '/shop/accessories' },
]

export function Shop() {
  const { category = 'all' } = useParams()
  const [query, setQuery] = useState('')
  const items = useMemo(() => {
    const list = getByCategory(category)
    const needle = query.trim().toLowerCase()
    if (!needle) return list
    return list.filter(
      (product) =>
        product.name.toLowerCase().includes(needle) ||
        product.fabric.toLowerCase().includes(needle),
    )
  }, [category, query])

  return (
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <h2>Shop</h2>
          <p className="lede" style={{ margin: 0 }}>
            {items.length === 1 ? '1 piece' : `${items.length} pieces`}
          </p>
        </div>
        <div className="toolbar">
          <div className="chips">
            {filters.map((filter) => (
              <NavLink
                key={filter.key}
                className={({ isActive }) => (isActive ? 'chip active' : 'chip')}
                to={filter.to}
                end={filter.key === 'all'}
              >
                {filter.label}
              </NavLink>
            ))}
          </div>
          <input
            className="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search cloth, knit, leather…"
          />
        </div>
        {items.length ? (
          <div className="grid">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <h2>Nothing matches that search.</h2>
            <p>Try another word, or clear the box.</p>
          </div>
        )}
      </div>
    </section>
  )
}
