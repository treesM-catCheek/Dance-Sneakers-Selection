// Catalog — single source of truth until a real backend exists.
// Shape must match the data model documented in CLAUDE.md.
export const shoes = [
  {
    id: 'bloch-s0831',
    brand: 'Bloch',
    model: 'Heritage S0831',
    color: 'Tan',
    design: 'closed-toe',
    priceUSD: 89,
    rating: 4.5,
    material: 'leather',
    shipping: {
      eligibleLocations: ['US', 'CA', 'UK'],
      priceRange: { minUSD: 5, maxUSD: 18 },
    },
  },
  {
    id: 'capezio-bk4',
    brand: 'Capezio',
    model: 'BK4 Ballroom',
    color: 'Black',
    design: 'open-toe',
    priceUSD: 72,
    rating: 4,
    material: 'satin',
    shipping: {
      eligibleLocations: ['US', 'AU'],
      priceRange: { minUSD: 6, maxUSD: 22 },
    },
  },
  {
    id: 'sansha-pro1c',
    brand: 'Sansha',
    model: 'Pro 1C',
    color: 'Nude',
    design: 'sneaker',
    priceUSD: 58,
    rating: 3.5,
    material: 'synthetic',
    shipping: {
      eligibleLocations: ['US', 'CA', 'UK', 'EU'],
      priceRange: { minUSD: 4, maxUSD: 15 },
    },
  },
]
