export type SupportTicketStatusType = 'pending' | 'in_progress' | 'resolved' | 'closed'
export type SupportTicketPriorityType = 'low' | 'normal' | 'high' | 'urgent'

export interface SupportTicket {
  id: string
  userId: string
  subject: string
  message: string
  status: SupportTicketStatusType
  priority: SupportTicketPriorityType
  createdAt: Date
  updatedAt: Date
  resolvedAt?: Date
}

export interface SupportTicketsQuery {
  page?: number
  limit?: number
  status?: SupportTicketStatusType
  priority?: SupportTicketPriorityType
}

export interface SupportTicketsResponse {
  items: SupportTicket[]
  total: number
  page: number
  limit: number
}

export interface UpdateTicketStatusDto {
  status: SupportTicketStatusType
}

export interface AnalyticsOverview {
  users: {
    total: number
    active: number
    newThisWeek: number
    withFamilies: number
  }
  families: {
    total: number
    active: number
    avgSize: number
  }
  subscriptions: {
    free: number
    pro: number
    familyPro: number
  }
  menus: {
    generatedLast30Days: number
    avgPerFamily: number
  }
  products: {
    total: number
    active: number
    byCategory: Record<string, number>
  }
}

export interface UserAnalytics {
  userId: string
  email: string
  name: string
  registeredAt: Date
  lastActive: Date
  menusGenerated: number
  familySize: number
}

export interface UserAnalyticsQuery {
  page?: number
  limit?: number
  period?: string
}

export interface UserAnalyticsResponse {
  items: UserAnalytics[]
  total: number
  page: number
  limit: number
}

export interface SystemHealth {
  database: boolean
  openai: boolean
  uptime: number
  memory: {
    used: number
    total: number
    percentage: number
  }
  version: string
}

export type UserRole = 'user' | 'admin' | 'super_admin'
export type SubscriptionTier = 'free' | 'pro' | 'family_pro'
export type AuthProvider = 'local' | 'google' | 'apple'
export type UserSortBy = 'createdAt' | 'updatedAt' | 'email' | 'name'
export type SortOrder = 'asc' | 'desc'
export type FamilySortBy = 'createdAt' | 'updatedAt'

export interface UsersQuery {
  page?: number
  limit?: number
  search?: string
  role?: UserRole
  subscriptionTier?: SubscriptionTier
  sortBy?: UserSortBy
  sortOrder?: SortOrder
}

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  subscriptionTier: SubscriptionTier
  authProvider: AuthProvider
  familyId?: string
  isFamilyHead: boolean
  createdAt: Date
  updatedAt: Date
}

export interface UsersResponse {
  items: User[]
  total: number
  page: number
  limit: number
}

export interface FamiliesQuery {
  page?: number
  limit?: number
  sortBy?: FamilySortBy
  sortOrder?: SortOrder
}

export interface Family {
  id: string
  weeklyBudget?: number
  budgetUsed: number
  budgetPeriodStart?: Date
  budgetPeriodEnd?: Date
  createdById: string
  createdAt: Date
  updatedAt: Date
  _count: {
    users: number
    members: number
    menus: number
    shoppingLists: number
    inventory: number
  }
}

export interface FamiliesResponse {
  items: Family[]
  total: number
  page: number
  limit: number
}

export interface RecentActivityResponse {
  users: Array<{
    id: string
    email: string
    name: string
    role: UserRole
    subscriptionTier: SubscriptionTier
    createdAt: Date
    updatedAt: Date
  }>
  families: Array<{
    id: string
    createdById: string
    createdAt: Date
    updatedAt: Date
  }>
  menus: Array<{
    id: string
    familyId: string
    weekStart: Date
    weekEnd: Date
    isActive: boolean
    createdAt: Date
    updatedAt: Date
  }>
  supportTickets: Array<{
    id: string
    userId: string
    subject: string
    status: SupportTicketStatusType
    priority: SupportTicketPriorityType
    createdAt: Date
    updatedAt: Date
  }>
}
