import { apiService } from '@/services/api'
import type {
  AnalyticsOverview,
  UserAnalyticsQuery,
  UserAnalyticsResponse,
  SupportTicketsQuery,
  SupportTicketsResponse,
  SupportTicket,
  UpdateTicketStatusDto,
  SystemHealth,
  UsersQuery,
  UsersResponse,
  FamiliesQuery,
  FamiliesResponse,
  RecentActivityResponse
} from '@/types/admin.model'

const adminApi = {
  getAnalyticsOverview: async () => {
    const response = await apiService.get<AnalyticsOverview>('/admin/analytics/overview')
    return response.data
  },

  getUserAnalytics: async (params?: UserAnalyticsQuery) => {
    const response = await apiService.get<UserAnalyticsResponse>('/admin/analytics/users', { params })
    return response.data
  },

  getSupportTickets: async (params?: SupportTicketsQuery) => {
    const response = await apiService.get<SupportTicketsResponse>('/admin/support/tickets', { params })
    return response.data
  },

  getSupportTicket: async (id: string) => {
    const response = await apiService.get<SupportTicket>(`/admin/support/tickets/${id}`)
    return response.data
  },

  updateTicketStatus: async (id: string, data: UpdateTicketStatusDto) => {
    const response = await apiService.patch<SupportTicket>(`/admin/support/tickets/${id}/status`, data)
    return response.data
  },

  getSystemHealth: async () => {
    const response = await apiService.get<SystemHealth>('/admin/system/health')
    return response.data
  },

  getUsers: async (params?: UsersQuery) => {
    const response = await apiService.get<UsersResponse>('/admin/users', { params })
    return response.data
  },

  getFamilies: async (params?: FamiliesQuery) => {
    const response = await apiService.get<FamiliesResponse>('/admin/families', { params })
    return response.data
  },

  getRecentActivity: async (limit?: number) => {
    const params = limit ? { limit } : undefined
    const response = await apiService.get<RecentActivityResponse>('/admin/activity/recent', { params })
    return response.data
  }
}

export default adminApi
