import { defineStore } from 'pinia'
import { ref } from 'vue'
import adminApi from '@/api/admin'
import type { AnalyticsOverview, UserAnalyticsQuery } from '@/types/admin.model'

export const useAnalyticsStore = defineStore('analytics', () => {
  const overview = ref<AnalyticsOverview | null>(null)
  const userAnalytics = ref<any[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const pagination = ref({
    page: 1,
    limit: 10,
    total: 0
  })

  const fetchOverview = async () => {
    try {
      loading.value = true
      error.value = null
      
      overview.value = await adminApi.getAnalyticsOverview()
    } catch (err: any) {
      error.value = err.message || 'Помилка завантаження аналітики'
      throw err
    } finally {
      loading.value = false
    }
  }

  const fetchUserAnalytics = async (params?: UserAnalyticsQuery) => {
    try {
      loading.value = true
      error.value = null

      const queryParams = {
        page: pagination.value.page,
        limit: pagination.value.limit,
        ...params
      }

      const response = await adminApi.getUserAnalytics(queryParams)
      
      userAnalytics.value = response.items
      pagination.value = {
        page: response.page,
        limit: response.limit,
        total: response.total
      }
    } catch (err: any) {
      error.value = err.message || 'Помилка завантаження аналітики користувачів'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    overview,
    userAnalytics,
    loading,
    error,
    pagination,
    fetchOverview,
    fetchUserAnalytics
  }
})
