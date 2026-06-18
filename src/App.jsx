import { shoes } from './data/shoes.js'

// Starter shell: renders the brand catalog. Drag-and-drop, sorting, and search
// come next (see CLAUDE.md → Core features).
export default function App() {
  return (
    <div className="app">
      <h1>Dance Shoe Finder</h1>
      <div className="grid">
        {shoes.map((shoe) => (
          <article className="card" key={shoe.id}>
            <h2>{shoe.brand}</h2>
            {shoe.style && <p className="muted">{shoe.style}</p>}

            {shoe.shipping.worldwide === null ? (
              <p className="muted">ℹ️ Shipping info coming soon</p>
            ) : (
              <>
                <p>
                  {shoe.shipping.worldwide
                    ? '🌍 Ships worldwide'
                    : `📍 Ships to ${shoe.shipping.location}`}
                </p>
                <p className="muted">
                  {shoe.shipping.freeShipping
                    ? `✅ Free shipping: ${shoe.shipping.freeShipping}`
                    : '❌ No free shipping'}
                </p>
              </>
            )}

            <p className="source">
              {shoe.source.url ? (
                <a href={shoe.source.url} target="_blank" rel="noopener noreferrer">
                  {shoe.source.name}
                </a>
              ) : (
                shoe.source.name
              )}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}
