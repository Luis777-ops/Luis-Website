import type { Product } from '../types'

export const products: Product[] = [
  {
    id: 'linen-wrap',
    name: 'Linen wrap dress',
    price: 148,
    category: 'women',
    fabric: 'Washed European linen',
    description:
      'A wrap that sits close at the waist and falls clean at the hem. Cut for warm evenings and slow mornings alike.',
    image:
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=80',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'merino-knit',
    name: 'Merino crew knit',
    price: 128,
    category: 'women',
    fabric: 'Extra-fine merino wool',
    description:
      'A crew with a quiet drape. Fine enough for under a coat, warm enough on its own.',
    image:
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1200&q=80',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'silk-blouse',
    name: 'Ivory silk blouse',
    price: 118,
    category: 'women',
    fabric: 'Silk crepe de chine',
    description:
      'A blouse with a soft collar and a hidden placket. Meant to be worn open, tucked, or just as it is.',
    image:
      'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1200&q=80',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'wool-coat-w',
    name: 'Camel wool coat',
    price: 320,
    category: 'women',
    fabric: 'Italian wool blend',
    description:
      'A long coat with a single-breasted close and deep pockets. Built for winters that last.',
    image:
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=1200&q=80',
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'oxford-shirt',
    name: 'Stone oxford shirt',
    price: 98,
    category: 'men',
    fabric: 'Organic cotton oxford',
    description:
      'A shirt with a proper collar and a relaxed body. Washed once so it already feels like yours.',
    image:
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1200&q=80',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'wool-overcoat',
    name: 'Charcoal overcoat',
    price: 340,
    category: 'men',
    fabric: 'Heavy wool cashmere mix',
    description:
      'An overcoat with a wide lapel and a clean back. Cut to sit over a knit without feeling tight.',
    image:
      'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1200&q=80',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'relaxed-trousers',
    name: 'Relaxed wool trousers',
    price: 156,
    category: 'men',
    fabric: 'Tropical wool',
    description:
      'A straight leg with a soft crease. Tailored enough for a table, easy enough for a train.',
    image:
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1200&q=80',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'heavy-tee',
    name: 'Heavyweight tee',
    price: 48,
    category: 'men',
    fabric: 'Organic cotton jersey',
    description:
      'A thick tee that holds its shape. No print, no trick — just the right weight.',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'leather-belt',
    name: 'Vegetable-tanned belt',
    price: 72,
    category: 'accessories',
    fabric: 'Full-grain leather',
    description:
      'A belt that will darken where you wear it. Brass buckle, stitched by hand at the tip.',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80',
    sizes: ['85', '90', '95', '100'],
  },
  {
    id: 'canvas-tote',
    name: 'Canvas market tote',
    price: 54,
    category: 'accessories',
    fabric: 'Waxed canvas',
    description:
      'A tote with a wide mouth and a reinforced base. For markets, libraries, and everything in between.',
    image:
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1200&q=80',
    sizes: ['One size'],
  },
  {
    id: 'wool-scarf',
    name: 'Undyed wool scarf',
    price: 64,
    category: 'accessories',
    fabric: 'Undyed lambswool',
    description:
      'A long scarf in the color the sheep already chose. Soft at the neck, heavy at the ends.',
    image:
      'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=1200&q=80',
    sizes: ['One size'],
  },
  {
    id: 'court-sneakers',
    name: 'Court sneakers',
    price: 138,
    category: 'accessories',
    fabric: 'Leather upper, rubber sole',
    description:
      'A court shoe with a quiet profile. White that is not too white, gum that is not too loud.',
    image:
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=80',
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
  },
]

export function getProduct(id: string) {
  return products.find((product) => product.id === id)
}

export function getByCategory(category?: string) {
  if (!category || category === 'all') return products
  return products.filter((product) => product.category === category)
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'EUR',
  }).format(value)
}
