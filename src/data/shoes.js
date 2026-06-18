// Catalog — single source of truth until a real backend exists.
// Shape must match the data model documented in CLAUDE.md.
//
// `shipping.worldwide: null` means shipping info isn't known yet (renders as TBD).
export const shoes = [
  {
    id: 'fuego',
    brand: 'Fuego',
    style: null,
    shipping: { worldwide: null, location: null, freeShipping: null },
    source: { name: 'Fuego Official', url: 'https://www.fuegodance.com' },
  },
  {
    id: 'bailaz',
    brand: 'Bailaz',
    style: null,
    shipping: { worldwide: true, location: 'Global', freeShipping: 'AUD150+ worldwide' },
    source: { name: 'Bailaz Official', url: 'https://www.dancesneakersaustralia.com.au' },
  },
  {
    id: 'pulse',
    brand: 'Pulse',
    style: null,
    shipping: { worldwide: true, location: 'Global', freeShipping: null },
    source: { name: 'Pulse Official', url: 'https://www.pulsedanceshoes.com' },
  },
  {
    id: 'dance-fever',
    brand: 'Dance Fever',
    style: null,
    shipping: { worldwide: true, location: 'Global', freeShipping: null },
    source: { name: 'Dance Fever Official', url: 'https://www.dancefevers.com' },
  },
  {
    id: 'smove',
    brand: 'Smove',
    style: null,
    shipping: { worldwide: true, location: 'Global', freeShipping: null },
    source: { name: 'Smove Dance Official', url: 'https://www.dancing-queens.com' },
  },
  {
    id: 'rumpf',
    brand: 'Rumpf',
    style: 'Low-Top Canvas',
    shipping: { worldwide: false, location: 'Austria', freeShipping: 'Within Germany only' },
    source: { name: 'Rumpf Official', url: 'https://rumpf.net' },
  },
  {
    id: 'lidmag-suprema',
    brand: 'Lidmag Suprema',
    style: 'Low-Top Canvas',
    shipping: { worldwide: false, location: 'Austria', freeShipping: null },
    source: {
      name: 'shoes4dancers',
      url: 'https://www.shoes4dancers.net/en/product?info=102428&country_preselect_country=AT',
    },
  },
  {
    id: 'diamant',
    brand: 'Diamant',
    style: 'Low-Top Canvas',
    shipping: { worldwide: false, location: 'Austria', freeShipping: null },
    source: { name: 'Diamant Official', url: 'https://www.tanzschuhe-diamant.de' },
  },
  {
    id: 'panamio',
    brand: 'Panamio',
    style: 'Low-Top Canvas',
    shipping: { worldwide: true, location: 'Global', freeShipping: null },
    source: { name: 'Panamio Official', url: 'https://www.panamiodance.com' },
  },
  {
    id: 'yami',
    brand: 'Yami',
    style: 'Low-Top Canvas',
    shipping: { worldwide: false, location: 'Argentina', freeShipping: 'All orders in U.S. only' },
    source: { name: 'Move Dance Wear Official', url: 'https://yamishoes.com/collections/sneakers' },
  },
  {
    id: 'werner-kern',
    brand: 'Werner Kern',
    style: 'Low-Top Canvas',
    shipping: { worldwide: false, location: 'United Arab Emirates', freeShipping: null },
    source: { name: 'Move Dance Wear Official', url: 'https://www.movedancewear.com' },
  },
  {
    id: 'groovies',
    brand: 'Groovies',
    style: 'Low-Top Canvas',
    shipping: { worldwide: true, location: 'Global', freeShipping: null },
    source: { name: 'Port Dance Official', url: 'https://portdance.pt/products/groovies/' },
  },
]
