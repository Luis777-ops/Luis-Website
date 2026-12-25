import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { useCart } from '../cart'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/shop/women', label: 'Women' },
  { to: '/shop/men', label: 'Men' },
  { to: '/about', label: 'About' },
]

export function Layout() {
  const { count } = useCart()
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <NavLink className="brand" to="/" onClick={() => setOpen(false)}>
            Luis's Website
          </NavLink>
          <button className="menu-btn" type="button" onClick={() => setOpen((value) => !value)}>
            Menu
          </button>
          <nav className={open ? 'nav open' : 'nav'}>
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <NavLink className="cart-link" to="/cart" onClick={() => setOpen(false)}>
            Bag
            {count > 0 ? <span className="cart-count">{count}</span> : null}
          </NavLink>
        </div>
      </header>
      <Outlet />
      <footer className="site-footer">
        <div className="shell footer-inner">
          <span>Luis's Website · clothes, chosen slowly</span>
          <span>Ships from Lisbon · Returns within 30 days</span>
        </div>
      </footer>
    </>
  )
}
