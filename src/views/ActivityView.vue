<template>
    <div class="activity-view">
        <page-header title="Остання активність" subtitle="Моніторинг активності в системі">
            <template #actions>
                <button class="btn-secondary" @click="refreshActivity">
                    <i class="pi pi-refresh" :class="{ 'pi-spin': activityStore.loading }"></i>
                    Оновити
                </button>
                <select class="limit-select" v-model="limit" @change="handleLimitChange">
                    <option value="10">10 останніх</option>
                    <option value="20">20 останніх</option>
                    <option value="50">50 останніх</option>
                    <option value="100">100 останніх</option>
                </select>
            </template>
        </page-header>

        <div v-if="activityStore.loading && !activityStore.recentActivity" class="loading">
            <i class="pi pi-spin pi-spinner"></i>
            Завантаження активності...
        </div>

        <div v-else-if="activityStore.error" class="error">
            <i class="pi pi-exclamation-triangle"></i>
            {{ activityStore.error }}
            <button @click="refreshActivity" class="retry-btn">Повторити</button>
        </div>

        <div v-else-if="!activityStore.recentActivity" class="empty">
            <i class="pi pi-chart-line"></i>
            <p>Немає даних про активність</p>
        </div>

        <div v-else class="activity-grid">
            <!-- New Users -->
            <div class="activity-section">
                <div class="section-header">
                    <h3>
                        <i class="pi pi-user-plus"></i>
                        Нові користувачі
                    </h3>
                    <span class="count">{{ activityStore.recentActivity.users.length }}</span>
                </div>
                <div class="activity-list">
                    <div v-if="activityStore.recentActivity.users.length === 0" class="empty-section">
                        <i class="pi pi-users"></i>
                        <p>Немає нових користувачів</p>
                    </div>
                    <div 
                        v-for="user in activityStore.recentActivity.users" 
                        :key="user.id" 
                        class="activity-item user-item"
                    >
                        <div class="item-avatar" :style="{ background: getUserColor(user) }">
                            {{ user.name.charAt(0).toUpperCase() }}
                        </div>
                        <div class="item-info">
                            <h4>{{ user.name }}</h4>
                            <p>{{ user.email }}</p>
                            <div class="item-meta">
                                <span :class="['role-badge', user.role]">
                                    {{ getRoleLabel(user.role) }}
                                </span>
                                <span :class="['subscription-badge', user.subscriptionTier]">
                                    {{ getSubscriptionLabel(user.subscriptionTier) }}
                                </span>
                            </div>
                        </div>
                        <div class="item-time">
                            <i class="pi pi-clock"></i>
                            <span>{{ formatRelativeTime(user.createdAt) }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- New Families -->
            <div class="activity-section">
                <div class="section-header">
                    <h3>
                        <i class="pi pi-home"></i>
                        Нові сім'ї
                    </h3>
                    <span class="count">{{ activityStore.recentActivity.families.length }}</span>
                </div>
                <div class="activity-list">
                    <div v-if="activityStore.recentActivity.families.length === 0" class="empty-section">
                        <i class="pi pi-home"></i>
                        <p>Немає нових сімей</p>
                    </div>
                    <div 
                        v-for="family in activityStore.recentActivity.families" 
                        :key="family.id" 
                        class="activity-item family-item"
                    >
                        <div class="item-avatar" :style="{ background: getFamilyColor(family) }">
                            <i class="pi pi-home"></i>
                        </div>
                        <div class="item-info">
                            <h4>Сім'я #{{ family.id.slice(-8) }}</h4>
                            <p>Створена користувачем {{ family.createdById.slice(-8) }}</p>
                        </div>
                        <div class="item-time">
                            <i class="pi pi-clock"></i>
                            <span>{{ formatRelativeTime(family.createdAt) }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- New Menus -->
            <div class="activity-section">
                <div class="section-header">
                    <h3>
                        <i class="pi pi-calendar"></i>
                        Нові меню
                    </h3>
                    <span class="count">{{ activityStore.recentActivity.menus.length }}</span>
                </div>
                <div class="activity-list">
                    <div v-if="activityStore.recentActivity.menus.length === 0" class="empty-section">
                        <i class="pi pi-calendar"></i>
                        <p>Немає нових меню</p>
                    </div>
                    <div 
                        v-for="menu in activityStore.recentActivity.menus" 
                        :key="menu.id" 
                        class="activity-item menu-item"
                    >
                        <div class="item-avatar" :style="{ background: getMenuColor(menu) }">
                            <i class="pi pi-calendar"></i>
                        </div>
                        <div class="item-info">
                            <h4>Меню для сім'ї {{ menu.familyId.slice(-8) }}</h4>
                            <p>{{ formatDateRange(menu.weekStart, menu.weekEnd) }}</p>
                            <div class="item-meta">
                                <span :class="['status-badge', menu.isActive ? 'active' : 'inactive']">
                                    {{ menu.isActive ? 'Активне' : 'Неактивне' }}
                                </span>
                            </div>
                        </div>
                        <div class="item-time">
                            <i class="pi pi-clock"></i>
                            <span>{{ formatRelativeTime(menu.createdAt) }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Support Tickets -->
            <div class="activity-section">
                <div class="section-header">
                    <h3>
                        <i class="pi pi-ticket"></i>
                        Тікети підтримки
                    </h3>
                    <span class="count">{{ activityStore.recentActivity.supportTickets.length }}</span>
                </div>
                <div class="activity-list">
                    <div v-if="activityStore.recentActivity.supportTickets.length === 0" class="empty-section">
                        <i class="pi pi-ticket"></i>
                        <p>Немає нових тікетів</p>
                    </div>
                    <div 
                        v-for="ticket in activityStore.recentActivity.supportTickets" 
                        :key="ticket.id" 
                        class="activity-item ticket-item"
                    >
                        <div class="item-avatar" :style="{ background: getTicketColor(ticket) }">
                            <i class="pi pi-ticket"></i>
                        </div>
                        <div class="item-info">
                            <h4>{{ ticket.subject }}</h4>
                            <p>Користувач {{ ticket.userId.slice(-8) }}</p>
                            <div class="item-meta">
                                <span :class="['status-badge', ticket.status]">
                                    {{ getTicketStatusLabel(ticket.status) }}
                                </span>
                                <span :class="['priority-badge', ticket.priority]">
                                    {{ getPriorityLabel(ticket.priority) }}
                                </span>
                            </div>
                        </div>
                        <div class="item-time">
                            <i class="pi pi-clock"></i>
                            <span>{{ formatRelativeTime(ticket.createdAt) }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import PageHeader from '@/components/common/page-header.vue'
import { useActivityStore } from '@/stores/activity'
import type { UserRole, SubscriptionTier, SupportTicketStatusType, SupportTicketPriorityType } from '@/types/admin.model'

const activityStore = useActivityStore()
const limit = ref('20')

const refreshActivity = () => {
  activityStore.fetchRecentActivity(parseInt(limit.value))
}

const handleLimitChange = () => {
  refreshActivity()
}

const getUserColor = (user: any) => {
  const colors = ['#667eea', '#10b981', '#f59e0b', '#ec4899', '#3b82f6', '#8b5cf6', '#14b8a6', '#f97316']
  const index = user.id.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0) % colors.length
  return colors[index]
}

const getFamilyColor = (family: any) => {
  const colors = ['#667eea', '#10b981', '#f59e0b', '#ec4899', '#3b82f6', '#8b5cf6', '#14b8a6', '#f97316']
  const index = family.id.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0) % colors.length
  return colors[index]
}

const getMenuColor = (menu: any) => {
  const colors = ['#667eea', '#10b981', '#f59e0b', '#ec4899', '#3b82f6', '#8b5cf6', '#14b8a6', '#f97316']
  const index = menu.id.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0) % colors.length
  return colors[index]
}

const getTicketColor = (ticket: any) => {
  const colors = ['#667eea', '#10b981', '#f59e0b', '#ec4899', '#3b82f6', '#8b5cf6', '#14b8a6', '#f97316']
  const index = ticket.id.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0) % colors.length
  return colors[index]
}

const getRoleLabel = (role: UserRole) => {
  const labels: Record<UserRole, string> = {
    user: 'Користувач',
    admin: 'Адміністратор',
    super_admin: 'Супер-адмін'
  }
  return labels[role]
}

const getSubscriptionLabel = (tier: SubscriptionTier) => {
  const labels: Record<SubscriptionTier, string> = {
    free: 'Безкоштовна',
    pro: 'Pro',
    family_pro: 'Family Pro'
  }
  return labels[tier]
}

const getTicketStatusLabel = (status: SupportTicketStatusType) => {
  const labels: Record<SupportTicketStatusType, string> = {
    pending: 'Очікує',
    in_progress: 'В процесі',
    resolved: 'Вирішено',
    closed: 'Закрито'
  }
  return labels[status]
}

const getPriorityLabel = (priority: SupportTicketPriorityType) => {
  const labels: Record<SupportTicketPriorityType, string> = {
    low: 'Низький',
    normal: 'Звичайний',
    high: 'Високий',
    urgent: 'Терміновий'
  }
  return labels[priority]
}

const formatRelativeTime = (date: Date) => {
  const now = new Date()
  const diff = now.getTime() - new Date(date).getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return 'Щойно'
  if (minutes < 60) return `${minutes} хв тому`
  if (hours < 24) return `${hours} год тому`
  if (days < 7) return `${days} дн тому`
  
  return new Date(date).toLocaleDateString('uk-UA', {
    day: 'numeric',
    month: 'short'
  })
}

const formatDateRange = (start: Date, end: Date) => {
  const startDate = new Date(start)
  const endDate = new Date(end)
  
  if (startDate.toDateString() === endDate.toDateString()) {
    return startDate.toLocaleDateString('uk-UA', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }
  
  return `${startDate.toLocaleDateString('uk-UA', { day: 'numeric', month: 'short' })} - ${endDate.toLocaleDateString('uk-UA', { day: 'numeric', month: 'short' })}`
}

onMounted(() => {
  refreshActivity()
})
</script>

<style scoped>
.activity-view {
    padding: 0;
}

.btn-secondary, .limit-select {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: var(--bg-card);
    color: var(--text-primary);
    font-size: 0.9375rem;
    cursor: pointer;
    transition: all 0.2s ease;
}

.btn-secondary:hover, .limit-select:hover {
    border-color: var(--primary-500);
}

.limit-select {
    padding: 0.75rem;
}

.activity-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 1.5rem;
}

.activity-section {
    background: var(--bg-card);
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: var(--shadow-sm);
    border: 1px solid var(--border-color);
}

.section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--border-color);
}

.section-header h3 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin: 0;
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--text-primary);
}

.section-header i {
    color: var(--primary-600);
}

.count {
    background: var(--primary-600);
    color: white;
    padding: 0.25rem 0.625rem;
    border-radius: 12px;
    font-size: 0.875rem;
    font-weight: 600;
    min-width: 24px;
    text-align: center;
}

.activity-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.empty-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    text-align: center;
    color: var(--text-muted);
}

.empty-section i {
    font-size: 2rem;
    margin-bottom: 0.5rem;
}

.empty-section p {
    margin: 0;
    font-size: 0.875rem;
}

.activity-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    background: var(--bg-secondary);
    border-radius: 8px;
    border: 1px solid var(--border-color);
    transition: all 0.2s ease;
}

.activity-item:hover {
    border-color: var(--primary-500);
    box-shadow: var(--shadow-sm);
}

.item-avatar {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1rem;
    font-weight: 600;
    flex-shrink: 0;
}

.item-info {
    flex: 1;
    min-width: 0;
}

.item-info h4 {
    margin: 0 0 0.25rem 0;
    font-size: 0.9375rem;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.item-info p {
    margin: 0 0 0.5rem 0;
    font-size: 0.8125rem;
    color: var(--text-secondary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.item-meta {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
}

.item-time {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.25rem;
    color: var(--text-muted);
    font-size: 0.75rem;
    white-space: nowrap;
}

.item-time i {
    color: var(--primary-600);
}

.role-badge, .subscription-badge, .status-badge, .priority-badge {
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 600;
}

.role-badge.user {
    background: rgba(59, 130, 246, 0.1);
    color: #3b82f6;
}

.role-badge.admin {
    background: rgba(245, 158, 11, 0.1);
    color: #f59e0b;
}

.role-badge.super_admin {
    background: rgba(239, 68, 68, 0.1);
    color: #ef4444;
}

.subscription-badge.free {
    background: rgba(107, 114, 128, 0.1);
    color: #6b7280;
}

.subscription-badge.pro {
    background: rgba(59, 130, 246, 0.1);
    color: #3b82f6;
}

.subscription-badge.family_pro {
    background: rgba(16, 185, 129, 0.1);
    color: #10b981;
}

.status-badge.active {
    background: rgba(16, 185, 129, 0.1);
    color: #10b981;
}

.status-badge.inactive {
    background: rgba(107, 114, 128, 0.1);
    color: #6b7280;
}

.status-badge.pending {
    background: rgba(245, 158, 11, 0.1);
    color: #f59e0b;
}

.status-badge.in_progress {
    background: rgba(59, 130, 246, 0.1);
    color: #3b82f6;
}

.status-badge.resolved {
    background: rgba(16, 185, 129, 0.1);
    color: #10b981;
}

.status-badge.closed {
    background: rgba(107, 114, 128, 0.1);
    color: #6b7280;
}

.priority-badge.low {
    background: rgba(16, 185, 129, 0.1);
    color: #10b981;
}

.priority-badge.normal {
    background: rgba(59, 130, 246, 0.1);
    color: #3b82f6;
}

.priority-badge.high {
    background: rgba(245, 158, 11, 0.1);
    color: #f59e0b;
}

.priority-badge.urgent {
    background: rgba(239, 68, 68, 0.1);
    color: #ef4444;
}

.loading, .error, .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 4rem;
    text-align: center;
    color: var(--text-secondary);
}

.loading i {
    font-size: 3rem;
    margin-bottom: 1rem;
    color: var(--primary-600);
}

.error i {
    font-size: 3rem;
    margin-bottom: 1rem;
    color: var(--error-color);
}

.empty i {
    font-size: 3rem;
    margin-bottom: 1rem;
    color: var(--text-muted);
}

.retry-btn {
    margin-top: 1rem;
    padding: 0.75rem 1.5rem;
    background: var(--primary-600);
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 0.9375rem;
    font-weight: 600;
}

.retry-btn:hover {
    background: var(--primary-700);
}

@media (max-width: 768px) {
    .activity-grid {
        grid-template-columns: 1fr;
    }

    .activity-item {
        flex-direction: column;
        align-items: stretch;
        gap: 0.75rem;
    }

    .item-time {
        align-items: flex-start;
        border-top: 1px solid var(--border-color);
        padding-top: 0.75rem;
    }

    .section-header {
        flex-direction: column;
        align-items: stretch;
        gap: 0.5rem;
        text-align: center;
    }
}
</style>
