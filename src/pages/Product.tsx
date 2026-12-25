import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../cart'
import { formatPrice, getProduct } from '../data/products'

export function Product() {
  const { id = '' } = useParams()
  const product = getProduct(id)
  const { add } = useCart()
  const [size, setSize] = useState(product?.sizes[0] ?? '')
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <div className="shell empty">
        <h1>That piece is gone.</h1>
        <Link className="btn btn-primary" to="/shop">
          Back to the shop
        </Link>
      </div>
    )
  }

  return (
    <article className="shell product-page">
      <img
        src={product.image}
        alt={product.name}
        onError={(event) => {
          event.currentTarget.src =
            'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80'
        }}
      />
      <div>
        <p className="eyebrow">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="price">{formatPrice(product.price)}</p>
        <p className="lede">{product.description}</p>
        <p>
          <strong>Cloth:</strong> {product.fabric}
        </p>
        <p>
          <strong>Size</strong>
        </p>
        <div className="sizes">
          {product.sizes.map((option) => (
            <button
              key={option}
              type="button"
              className={option === size ? 'size active' : 'size'}
              onClick={() => setSize(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <button
          className="btn btn-primary"
          type="button"
          onClick={() => {
            add(product.id, size)
            setAdded(true)
          }}
        >
          Add to bag
        </button>
        {added ? (
          <span className="added">
            In the bag · <Link to="/cart">View bag</Link>
          </span>
        ) : null}
      </div>
    </article>
  )
}
