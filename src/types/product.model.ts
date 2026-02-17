export type ProductCategoryType = 
  | 'vegetables'
  | 'fruits'
  | 'meat'
  | 'fish'
  | 'dairy'
  | 'bakery'
  | 'grains'
  | 'spices'
  | 'oils'
  | 'other'

export type MeasurementUnit = 
  | 'kg'
  | 'g'
  | 'l'
  | 'ml'
  | 'pcs'

export type AllergenType = 
  | 'dairy'
  | 'eggs'
  | 'fish'
  | 'shellfish'
  | 'tree_nuts'
  | 'peanuts'
  | 'wheat'
  | 'soy'
  | 'sesame'
  | 'mustard'
  | 'celery'
  | 'lupin'
  | 'sulfites'
  | 'meat'
  | 'poultry'
  | 'honey'

export interface PriceHistoryItem {
  date: string
  price: number
  userId: string
}

export interface Product {
  id: string
  name: string
  nameEn?: string
  category: ProductCategoryType
  averagePrice: string | number
  priceHistory: PriceHistoryItem[]
  baseUnit: MeasurementUnit
  standardPackaging?: string | number
  calories?: string | number
  protein?: string | number
  fats?: string | number
  carbs?: string | number
  allergens: AllergenType[]
  imageUrl?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface CreateProductDto {
  name: string
  nameEn?: string
  category: ProductCategoryType
  averagePrice: number
  baseUnit: MeasurementUnit
  standardPackaging?: number
  calories?: number
  protein?: number
  fats?: number
  carbs?: number
  allergens: AllergenType[]
  imageUrl?: string
}

export interface UpdateProductDto {
  name?: string
  nameEn?: string
  category?: ProductCategoryType
  averagePrice?: number
  baseUnit?: MeasurementUnit
  standardPackaging?: number
  calories?: number
  protein?: number
  fats?: number
  carbs?: number
  allergens?: AllergenType[]
  imageUrl?: string
}

export interface UpdatePriceDto {
  averagePrice: number
}

export interface ProductsQuery {
  page?: number
  limit?: number
  category?: ProductCategoryType
  isActive?: boolean
  search?: string
  sortBy?: 'name' | 'category' | 'price' | 'createdAt'
  sortOrder?: 'asc' | 'desc'
}

export interface ProductsResponse {
  items: Product[]
  total: number
  page: number
  limit: number
}
