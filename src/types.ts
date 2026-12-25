export type Category = 'women' | 'men' | 'accessories'

export type Product = {
  id: string
  name: string
  price: number
  category: Category
  description: string
  fabric: string
  image: string
  sizes: string[]
}

export type CartItem = {
  productId: string
  size: string
  quantity: number
}
