import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../cart'
import { formatPrice } from '../data/products'

export function Checkout() {
  const { items, total, clear } = useCart()
  const navigate = useNavigate()
  const [placed, setPlaced] = useState(false)
  const [name, setName] = useState('')

  useEffect(() => {
    if (!placed && items.length === 0) {
      navigate('/cart')
    }
  }, [items.length, placed, navigate])

  if (placed) {
    return (
      <div className="shell success">
        <p className="eyebrow">Order received</p>
        <h1>Thank you, {name.split(' ')[0] || 'friend'}.</h1>
        <p className="lede">
          A confirmation is on its way. We’ll pack the pieces in Lisbon and send tracking
          when they leave.
        </p>
        <Link className="btn btn-primary" to="/shop">
          Keep browsing
        </Link>
      </div>
    )
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setName(String(form.get('name') || ''))
    setPlaced(true)
    clear()
  }

  return (
    <section className="shell checkout-layout">
      <form className="form" onSubmit={onSubmit}>
        <h1>Checkout</h1>
        <label>
          Full name
          <input name="name" required placeholder="Luis Costa" />
        </label>
        <label>
          Email
          <input name="email" type="email" required placeholder="you@email.com" />
        </label>
        <label>
          Address
          <textarea name="address" required rows={3} placeholder="Street, city, postcode" />
        </label>
        <button className="btn btn-primary" type="submit">
          Place order · {formatPrice(total)}
        </button>
      </form>
      <aside className="summary">
        <h2>
          {items.length} piece{items.length === 1 ? '' : 's'}
        </h2>
        <p>Free shipping over €150. Returns within 30 days.</p>
        <p>
          <strong>To pay {formatPrice(total)}</strong>
        </p>
      </aside>
    </section>
  )
}
