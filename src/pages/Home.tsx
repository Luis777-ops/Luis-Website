import { Link } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { products } from '../data/products'

const collections = [
  {
    to: '/shop/women',
    label: 'Women',
    image:
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=80',
  },
  {
    to: '/shop/men',
    label: 'Men',
    image:
      'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?auto=format&fit=crop&w=900&q=80',
  },
  {
    to: '/shop/accessories',
    label: 'Accessories',
    image:
      'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=900&q=80',
  },
]

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell hero-copy">
          <p className="eyebrow">A clothes shop, not a catalogue</p>
          <h1>Luis's Website</h1>
          <p className="lede">
            A small edit of coats, knits, shirts, and the things that hold them together.
            Cut well, dyed quietly, sold without the noise.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/shop">
              Shop the edit
            </Link>
            <Link className="btn btn-ghost" to="/about">
              The story
            </Link>
          </div>
        </div>
        <div className="hero-image" role="img" aria-label="Editorial fashion photograph" />
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <h2>Collections</h2>
            <Link to="/shop">See everything</Link>
          </div>
          <div className="collections">
            {collections.map((collection) => (
              <Link
                key={collection.to}
                to={collection.to}
                className="collection-card"
                style={{ backgroundImage: `url(${collection.image})` }}
              >
                <div>
                  <span className="eyebrow">Shop</span>
                  <strong>{collection.label}</strong>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="section-head">
            <h2>On the rail this week</h2>
          </div>
          <div className="grid">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="quote-strip">
        <p>Buy fewer pieces. Wear them until they look like you.</p>
      </section>
    </>
  )
}
