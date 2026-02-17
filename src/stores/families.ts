import { defineStore } from 'pinia'
import { ref } from 'vue'
import adminApi from '@/api/admin'
import type { FamiliesQuery, Family } from '@/types/admin.model'

export const useFamiliesStore = defineStore('families', () => {
  const families = ref<Family[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const pagination = ref({
    page: 1,
    limit: 20,
    total: 0
  })

  const filters = ref<FamiliesQuery>({
    sortBy: 'createdAt',
    sortOrder: 'desc'
  })

  const fetchFamilies = async (params?: FamiliesQuery) => {
    try {
      loading.value = true
      error.value = null

      const queryParams = {
        page: pagination.value.page,
        limit: pagination.value.limit,
        ...filters.value,
        ...params
      }

      const response = await adminApi.getFamilies(queryParams)
      
      families.value = response.items
      pagination.value = {
        page: response.page,
        limit: response.limit,
        total: response.total
      }
    } catch (err: any) {
      error.value = err.message || 'Помилка завантаження сімей'
      throw err
    } finally {
      loading.value = false
    }
  }

  const setFilters = (newFilters: Partial<FamiliesQuery>) => {
    filters.value = { ...filters.value, ...newFilters }
    pagination.value.page = 1
  }

  const setPage = (page: number) => {
    pagination.value.page = page
  }

  const setLimit = (limit: number) => {
    pagination.value.limit = limit
    pagination.value.page = 1
  }

  const resetFilters = () => {
    filters.value = {
      sortBy: 'createdAt',
      sortOrder: 'desc'
    }
    pagination.value.page = 1
  }

  return {
    families,
    loading,
    error,
    pagination,
    filters,
    fetchFamilies,
    setFilters,
    setPage,
    setLimit,
    resetFilters
  }
})
