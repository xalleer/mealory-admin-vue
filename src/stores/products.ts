import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import productsApi from '@/api/products'
import type { Product, CreateProductDto, UpdateProductDto, ProductsQuery } from '@/types/product.model'

export const useProductsStore = defineStore('products', () => {
  const products = ref<Product[]>([])
  const currentProduct = ref<Product | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const pagination = ref({
    page: 1,
    limit: 10,
    total: 0
  })

  const filters = ref<ProductsQuery>({
    search: '',
    category: undefined,
    isActive: undefined,
    sortBy: 'name',
    sortOrder: 'asc'
  })

  const activeCount = computed(() => 
    products.value?.filter(p => p.isActive).length || 0
  )

  const inactiveCount = computed(() => 
    products.value?.filter(p => !p.isActive).length || 0
  )

  const fetchProducts = async (params?: ProductsQuery) => {
    try {
      loading.value = true
      error.value = null

      const queryParams = {
        page: pagination.value.page,
        limit: pagination.value.limit,
        ...filters.value,
        ...params
      }

      const response = await productsApi.getProducts(queryParams)
      
      products.value = response.items
      pagination.value = {
        page: response.page,
        limit: response.limit,
        total: response.total
      }
    } catch (err: any) {
      error.value = err.message || 'Помилка завантаження продуктів'
      throw err
    } finally {
      loading.value = false
    }
  }

  const fetchProduct = async (id: string) => {
    try {
      loading.value = true
      error.value = null
      
      currentProduct.value = await productsApi.getProduct(id)
    } catch (err: any) {
      error.value = err.message || 'Помилка завантаження продукту'
      throw err
    } finally {
      loading.value = false
    }
  }

  const createProduct = async (data: CreateProductDto) => {
    try {
      loading.value = true
      error.value = null
      
      await productsApi.createProduct(data)
      await fetchProducts()
    } catch (err: any) {
      error.value = err.message || 'Помилка створення продукту'
      throw err
    } finally {
      loading.value = false
    }
  }

  const updateProduct = async (id: string, data: UpdateProductDto) => {
    try {
      loading.value = true
      error.value = null
      
      await productsApi.updateProduct(id, data)
      await fetchProducts()
    } catch (err: any) {
      error.value = err.message || 'Помилка оновлення продукту'
      throw err
    } finally {
      loading.value = false
    }
  }

  const deleteProduct = async (id: string) => {
    try {
      loading.value = true
      error.value = null
      
      await productsApi.deleteProduct(id)
      await fetchProducts()
    } catch (err: any) {
      error.value = err.message || 'Помилка видалення продукту'
      throw err
    } finally {
      loading.value = false
    }
  }

  const setFilters = (newFilters: Partial<ProductsQuery>) => {
    filters.value = { ...filters.value, ...newFilters }
  }

  const setPage = (page: number) => {
    pagination.value.page = page
  }

  const resetFilters = () => {
    filters.value = {
      search: '',
      category: undefined,
      isActive: undefined,
      sortBy: 'name',
      sortOrder: 'asc'
    }
    pagination.value.page = 1
  }

  return {
    products,
    currentProduct,
    loading,
    error,
    pagination,
    filters,
    activeCount,
    inactiveCount,
    fetchProducts,
    fetchProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    setFilters,
    setPage,
    resetFilters
  }
})
