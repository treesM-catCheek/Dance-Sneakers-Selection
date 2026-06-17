import { shoes } from './data/shoes.js'

// Starter shell: renders the catalog. Drag-and-drop, sorting, and search
// come next (see CLAUDE.md → Core features).
export default function App() {
  return (
    <div className="app">
      <h1>Dance Shoe Finder</h1>
      <div className="grid">
        {shoes.map((shoe) => (
          <article className="card" key={shoe.id}>
            <h2>{shoe.brand} {shoe.model}</h2>
            <p className="muted">{shoe.color} · {shoe.design} · {shoe.material}</p>
            <p>${shoe.priceUSD} · {shoe.rating}/5</p>
            <p className="muted">
              Ships to {shoe.shipping.eligibleLocations.join(', ')} · $
              {shoe.shipping.priceRange.minUSD}–{shoe.shipping.priceRange.maxUSD}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}
