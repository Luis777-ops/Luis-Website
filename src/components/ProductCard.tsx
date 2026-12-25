import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { formatPrice } from '../data/products'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="product-card" to={`/product/${product.id}`}>
      <img
        src={product.image}
        alt={product.name}
        onError={(event) => {
          event.currentTarget.src =
            'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80'
        }}
      />
      <div className="product-meta">
        <h3>{product.name}</h3>
        <div className="price">{formatPrice(product.price)}</div>
      </div>
    </Link>
  )
}
