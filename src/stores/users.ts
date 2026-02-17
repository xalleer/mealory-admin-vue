import { defineStore } from 'pinia'
import { ref } from 'vue'
import adminApi from '@/api/admin'
import type { UsersQuery, User } from '@/types/admin.model'

export const useUsersStore = defineStore('users', () => {
  const users = ref<User[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const pagination = ref({
    page: 1,
    limit: 20,
    total: 0
  })

  const filters = ref<UsersQuery>({
    search: '',
    role: undefined,
    subscriptionTier: undefined,
    sortBy: 'createdAt',
    sortOrder: 'desc'
  })

  const fetchUsers = async (params?: UsersQuery) => {
    try {
      loading.value = true
      error.value = null

      const queryParams = {
        page: pagination.value.page,
        limit: pagination.value.limit,
        ...filters.value,
        ...params
      }

      const response = await adminApi.getUsers(queryParams)
      
      users.value = response.items
      pagination.value = {
        page: response.page,
        limit: response.limit,
        total: response.total
      }
    } catch (err: any) {
      error.value = err.message || 'Помилка завантаження користувачів'
      throw err
    } finally {
      loading.value = false
    }
  }

  const setFilters = (newFilters: Partial<UsersQuery>) => {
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
      search: '',
      role: undefined,
      subscriptionTier: undefined,
      sortBy: 'createdAt',
      sortOrder: 'desc'
    }
    pagination.value.page = 1
  }

  return {
    users,
    loading,
    error,
    pagination,
    filters,
    fetchUsers,
    setFilters,
    setPage,
    setLimit,
    resetFilters
  }
})
