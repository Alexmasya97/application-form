export interface Application {
  id: number
  number: string
  status: 'active' | 'completed'
  result: string
  date: string
  products: number[] 
}

export interface Product {
  id: number
  name: string
  price: number
  quantity: number
  availableColors: string[]
}

export interface ValidationErrors {
  [key: number]: {
    quantity?: string
    price?: string
    color?: string
  }
}