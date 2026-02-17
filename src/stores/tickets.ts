import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import adminApi from '@/api/admin'
import type { SupportTicket, SupportTicketsQuery, SupportTicketStatusType } from '@/types/admin.model'

export const useTicketsStore = defineStore('tickets', () => {
  const tickets = ref<SupportTicket[]>([])
  const currentTicket = ref<SupportTicket | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const pagination = ref({
    page: 1,
    limit: 10,
    total: 0
  })

  const filters = ref<SupportTicketsQuery>({
    status: undefined,
    priority: undefined
  })

  const pendingCount = computed(() => 
    tickets.value.filter(t => t.status === 'pending').length
  )

  const inProgressCount = computed(() => 
    tickets.value.filter(t => t.status === 'in_progress').length
  )

  const resolvedCount = computed(() => 
    tickets.value.filter(t => t.status === 'resolved').length
  )

  const closedCount = computed(() => 
    tickets.value.filter(t => t.status === 'closed').length
  )

  const fetchTickets = async (params?: SupportTicketsQuery) => {
    try {
      loading.value = true
      error.value = null

      const queryParams = {
        page: pagination.value.page,
        limit: pagination.value.limit,
        ...filters.value,
        ...params
      }

      const response = await adminApi.getSupportTickets(queryParams)
      
      tickets.value = response.items
      pagination.value = {
        page: response.page,
        limit: response.limit,
        total: response.total
      }
    } catch (err: any) {
      error.value = err.message || 'Помилка завантаження тікетів'
      throw err
    } finally {
      loading.value = false
    }
  }

  const fetchTicket = async (id: string) => {
    try {
      loading.value = true
      error.value = null
      
      currentTicket.value = await adminApi.getSupportTicket(id)
    } catch (err: any) {
      error.value = err.message || 'Помилка завантаження тікету'
      throw err
    } finally {
      loading.value = false
    }
  }

  const updateTicketStatus = async (id: string, status: SupportTicketStatusType) => {
    try {
      loading.value = true
      error.value = null
      
      const updatedTicket = await adminApi.updateTicketStatus(id, { status })
      
      const index = tickets.value.findIndex(t => t.id === id)
      if (index !== -1) {
        tickets.value[index] = updatedTicket
      }
      
      if (currentTicket.value?.id === id) {
        currentTicket.value = updatedTicket
      }
    } catch (err: any) {
      error.value = err.message || 'Помилка оновлення статусу тікету'
      throw err
    } finally {
      loading.value = false
    }
  }

  const setFilters = (newFilters: Partial<SupportTicketsQuery>) => {
    filters.value = { ...filters.value, ...newFilters }
  }

  const setPage = (page: number) => {
    pagination.value.page = page
  }

  return {
    tickets,
    currentTicket,
    loading,
    error,
    pagination,
    filters,
    pendingCount,
    inProgressCount,
    resolvedCount,
    closedCount,
    fetchTickets,
    fetchTicket,
    updateTicketStatus,
    setFilters,
    setPage
  }
})
