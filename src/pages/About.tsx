import { Link } from 'react-router-dom'

export function About() {
  return (
    <section className="section">
      <div className="shell" style={{ maxWidth: 720 }}>
        <p className="eyebrow">About</p>
        <h1>Luis's Website</h1>
        <p className="lede">
          This is a clothes shop with a short rail. The idea is simple: a few well-made
          pieces, photographed without fuss, sold the way you’d sell them over a counter.
        </p>
        <p>
          Coats, knits, shirts, trousers, and the small things that finish an outfit. We
          buy fabric we would wear ourselves, cut it in small batches, and keep sizes
          honest. If it isn’t on the site, we don’t have it.
        </p>
        <p>
          Orders leave Lisbon a few times a week. If something doesn’t sit right, send it
          back within thirty days.
        </p>
        <p>
          Questions: <a href="mailto:hello@luiss.website">hello@luiss.website</a>
        </p>
        <Link className="btn btn-primary" to="/shop">
          Open the shop
        </Link>
      </div>
    </section>
  )
}
