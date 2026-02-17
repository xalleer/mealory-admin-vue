import { defineStore } from 'pinia'
import { ref } from 'vue'
import adminApi from '@/api/admin'
import type { RecentActivityResponse } from '@/types/admin.model'

export const useActivityStore = defineStore('activity', () => {
  const recentActivity = ref<RecentActivityResponse | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchRecentActivity = async (limit?: number) => {
    try {
      loading.value = true
      error.value = null
      
      recentActivity.value = await adminApi.getRecentActivity(limit)
    } catch (err: any) {
      error.value = err.message || 'Помилка завантаження останньої активності'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    recentActivity,
    loading,
    error,
    fetchRecentActivity
  }
})
