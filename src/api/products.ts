import { apiService } from '@/services/api'
import type { 
  Product, 
  CreateProductDto, 
  UpdateProductDto, 
  UpdatePriceDto,
  ProductsQuery,
  ProductsResponse 
} from '@/types/product.model'

const productsApi = {
  getProducts: async (params?: ProductsQuery) => {
    const response = await apiService.get<ProductsResponse>('/products', { params })
    return response.data
  },

  getProduct: async (id: string) => {
    const response = await apiService.get<Product>(`/products/${id}`)
    return response.data
  },

  createProduct: async (data: CreateProductDto) => {
    const response = await apiService.post<Product>('/products', data)
    return response.data
  },

  updateProduct: async (id: string, data: UpdateProductDto) => {
    const response = await apiService.patch<Product>(`/products/${id}`, data)
    return response.data
  },

  updatePrice: async (id: string, data: UpdatePriceDto) => {
    const response = await apiService.patch<Product>(`/products/${id}/price`, data)
    return response.data
  },

  deleteProduct: async (id: string) => {
    const response = await apiService.delete(`/products/${id}`)
    return response.data
  }
}

export default productsApi
