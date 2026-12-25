import { Link } from 'react-router-dom'
import { useCart } from '../cart'
import { formatPrice, getProduct } from '../data/products'

export function Cart() {
  const { items, setQuantity, remove, total } = useCart()

  if (!items.length) {
    return (
      <div className="shell empty">
        <h1>Your bag is empty.</h1>
        <p className="lede">The rail is still full.</p>
        <Link className="btn btn-primary" to="/shop">
          Continue shopping
        </Link>
      </div>
    )
  }

  return (
    <section className="shell cart-layout">
      <div>
        <h1>Bag</h1>
        {items.map((item) => {
          const product = getProduct(item.productId)
          if (!product) return null
          return (
            <div className="line" key={`${item.productId}-${item.size}`}>
              <img src={product.image} alt={product.name} />
              <div>
                <h3>{product.name}</h3>
                <p>Size {item.size}</p>
                <div className="qty">
                  <button
                    type="button"
                    onClick={() => setQuantity(item.productId, item.size, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(item.productId, item.size, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  className="text-btn"
                  type="button"
                  onClick={() => remove(item.productId, item.size)}
                >
                  Remove
                </button>
              </div>
              <strong>{formatPrice(product.price * item.quantity)}</strong>
            </div>
          )
        })}
      </div>
      <aside className="summary">
        <h2>Summary</h2>
        <p>Shipping is calculated at checkout.</p>
        <p>
          <strong>Total {formatPrice(total)}</strong>
        </p>
        <Link className="btn btn-primary" to="/checkout">
          Checkout
        </Link>
      </aside>
    </section>
  )
}
