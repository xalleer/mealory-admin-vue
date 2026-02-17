<template>
    <div class="users-view">
        <page-header title="Користувачі" subtitle="Керуйте обліковими записами користувачів">
            <template #actions>
                <button class="btn-secondary">
                    <i class="pi pi-download"></i>
                    Експорт
                </button>
                <button class="btn-primary">
                    <i class="pi pi-user-plus"></i>
                    Додати користувача
                </button>
            </template>
        </page-header>

        <div class="stats-grid">
            <stat-card
                label="Всього користувачів"
                :value="usersStore.pagination.total"
                icon="pi pi-users"
                gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                change="15% з минулого місяця"
                change-type="positive"
            />
            <stat-card
                label="Завантаження"
                :value="usersStore.loading ? '...' : usersStore.users.length"
                icon="pi pi-check-circle"
                gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
            />
            <stat-card
                label="Сторінка"
                :value="`${usersStore.pagination.page}/${Math.ceil(usersStore.pagination.total / usersStore.pagination.limit)}`"
                icon="pi pi-file"
                gradient="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"
            />
            <stat-card
                label="Фільтри"
                :value="activeFiltersCount"
                icon="pi pi-filter"
                gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
            />
        </div>

        <div class="card">
            <div class="card-header">
                <div class="search-box">
                    <i class="pi pi-search"></i>
                    <input 
                        type="text" 
                        placeholder="Пошук користувачів..." 
                        v-model="searchQuery"
                        @input="handleSearch"
                    >
                </div>
                <div class="filters">
                    <select class="filter-select" v-model="roleFilter" @change="handleFilterChange">
                        <option value="">Всі ролі</option>
                        <option value="user">Користувач</option>
                        <option value="admin">Адміністратор</option>
                        <option value="super_admin">Супер-адмін</option>
                    </select>
                    <select class="filter-select" v-model="subscriptionFilter" @change="handleFilterChange">
                        <option value="">Всі підписки</option>
                        <option value="free">Безкоштовна</option>
                        <option value="pro">Pro</option>
                        <option value="family_pro">Family Pro</option>
                    </select>
                    <select class="filter-select" v-model="sortBy" @change="handleFilterChange">
                        <option value="createdAt">Дата створення</option>
                        <option value="updatedAt">Дата оновлення</option>
                        <option value="email">Email</option>
                        <option value="name">Ім'я</option>
                    </select>
                    <select class="filter-select" v-model="sortOrder" @change="handleFilterChange">
                        <option value="desc">Спочатку нові</option>
                        <option value="asc">Спочатку старі</option>
                    </select>
                </div>
            </div>

            <div v-if="usersStore.loading" class="loading">
                <i class="pi pi-spin pi-spinner"></i>
                Завантаження...
            </div>

            <div v-else-if="usersStore.error" class="error">
                <i class="pi pi-exclamation-triangle"></i>
                {{ usersStore.error }}
                <button @click="fetchUsers" class="retry-btn">Повторити</button>
            </div>

            <div v-else-if="usersStore.users.length === 0" class="empty">
                <i class="pi pi-users"></i>
                <p>Користувачів не знайдено</p>
            </div>

            <div v-else class="users-grid">
                <div v-for="user in usersStore.users" :key="user.id" class="user-card">
                    <div class="user-avatar-large" :style="{ background: getUserColor(user) }">
                        {{ user.name.charAt(0).toUpperCase() }}
                    </div>
                    <div class="user-info">
                        <h4 class="user-name">{{ user.name }}</h4>
                        <p class="user-email">{{ user.email }}</p>
                        <div class="user-meta">
                            <span :class="['role-badge', user.role]">
                                {{ getRoleLabel(user.role) }}
                            </span>
                            <span :class="['subscription-badge', user.subscriptionTier]">
                                {{ getSubscriptionLabel(user.subscriptionTier) }}
                            </span>
                            <span v-if="user.isFamilyHead" class="family-head-badge">
                                Голова сім'ї
                            </span>
                        </div>
                    </div>
                    <div class="user-stats">
                        <div class="stat-item">
                            <i class="pi pi-key"></i>
                            <span>{{ getAuthProviderLabel(user.authProvider) }}</span>
                        </div>
                        <div class="stat-item">
                            <i class="pi pi-calendar"></i>
                            <span>{{ formatDate(user.createdAt) }}</span>
                        </div>
                        <div v-if="user.familyId" class="stat-item">
                            <i class="pi pi-home"></i>
                            <span>У сім'ї</span>
                        </div>
                    </div>
                    <div class="user-actions">
                        <button class="action-btn" title="Редагувати">
                            <i class="pi pi-pencil"></i>
                        </button>
                        <button class="action-btn" title="Повідомлення">
                            <i class="pi pi-envelope"></i>
                        </button>
                        <button class="action-btn" title="Більше">
                            <i class="pi pi-ellipsis-v"></i>
                        </button>
                    </div>
                </div>
            </div>

            <div v-if="usersStore.pagination.total > usersStore.pagination.limit" class="pagination">
                <button 
                    @click="prevPage" 
                    :disabled="usersStore.pagination.page === 1"
                    class="pagination-btn"
                >
                    <i class="pi pi-chevron-left"></i>
                </button>
                
                <span class="pagination-info">
                    Сторінка {{ usersStore.pagination.page }} з {{ totalPages }}
                </span>
                
                <button 
                    @click="nextPage" 
                    :disabled="usersStore.pagination.page === totalPages"
                    class="pagination-btn"
                >
                    <i class="pi pi-chevron-right"></i>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import PageHeader from '@/components/common/page-header.vue'
import StatCard from '@/components/common/stat-card.vue'
import { useUsersStore } from '@/stores/users'
import type { UserRole, SubscriptionTier, AuthProvider } from '@/types/admin.model'

const usersStore = useUsersStore()

const searchQuery = ref('')
const roleFilter = ref<string>('')
const subscriptionFilter = ref<string>('')
const sortBy = ref<'createdAt' | 'updatedAt' | 'email' | 'name'>('createdAt')
const sortOrder = ref<'asc' | 'desc'>('desc')

const totalPages = computed(() => 
  Math.ceil(usersStore.pagination.total / usersStore.pagination.limit)
)

const activeFiltersCount = computed(() => {
  let count = 0
  if (searchQuery.value) count++
  if (roleFilter.value) count++
  if (subscriptionFilter.value) count++
  return count
})

const fetchUsers = () => {
  usersStore.fetchUsers()
}

const handleSearch = () => {
  usersStore.setFilters({ search: searchQuery.value })
  fetchUsers()
}

const handleFilterChange = () => {
  const filters: any = {}
  if (roleFilter.value) filters.role = roleFilter.value as UserRole
  if (subscriptionFilter.value) filters.subscriptionTier = subscriptionFilter.value as SubscriptionTier
  filters.sortBy = sortBy.value
  filters.sortOrder = sortOrder.value
  
  usersStore.setFilters(filters)
  fetchUsers()
}

const prevPage = () => {
  if (usersStore.pagination.page > 1) {
    usersStore.setPage(usersStore.pagination.page - 1)
    fetchUsers()
  }
}

const nextPage = () => {
  if (usersStore.pagination.page < totalPages.value) {
    usersStore.setPage(usersStore.pagination.page + 1)
    fetchUsers()
  }
}

const getUserColor = (user: any) => {
  const colors = ['#667eea', '#10b981', '#f59e0b', '#ec4899', '#3b82f6', '#8b5cf6', '#14b8a6', '#f97316']
  const index = user.id.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0) % colors.length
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

const getAuthProviderLabel = (provider: AuthProvider) => {
  const labels: Record<AuthProvider, string> = {
    local: 'Email',
    google: 'Google',
    apple: 'Apple'
  }
  return labels[provider]
}

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('uk-UA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

onMounted(() => {
  fetchUsers()
})
</script>

<style scoped>
.users-view {
    padding: 0;
}

.btn-primary, .btn-secondary {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
}

.btn-primary {
    background: var(--primary-600);
    color: white;
}

.btn-primary:hover {
    background: var(--primary-700);
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}

.btn-secondary {
    background: var(--bg-secondary);
    color: var(--text-primary);
}

.btn-secondary:hover {
    background: var(--border-color);
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
}

.card {
    background: var(--bg-card);
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: var(--shadow-sm);
    border: 1px solid var(--border-color);
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    gap: 1rem;
    flex-wrap: wrap;
}

.search-box {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    background: var(--bg-secondary);
    border-radius: 8px;
    flex: 1;
    min-width: 250px;
}

.search-box i {
    color: var(--text-muted);
}

.search-box input {
    border: none;
    background: transparent;
    outline: none;
    color: var(--text-primary);
    flex: 1;
    font-size: 0.9375rem;
}

.filters {
    display: flex;
    gap: 0.75rem;
}

.filter-select {
    padding: 0.75rem 1rem;
    background: var(--bg-secondary);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    color: var(--text-primary);
    font-size: 0.9375rem;
    cursor: pointer;
    transition: all 0.2s ease;
}

.filter-select:hover {
    border-color: var(--primary-500);
}

.users-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 1.5rem;
}

.user-card {
    padding: 1.5rem;
    border: 1px solid var(--border-color);
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    transition: all 0.2s ease;
}

.user-card:hover {
    border-color: var(--primary-500);
    box-shadow: var(--shadow-md);
}

.user-avatar-large {
    width: 64px;
    height: 64px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.5rem;
    font-weight: 700;
    margin: 0 auto;
}

.user-info {
    text-align: center;
}

.user-name {
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0 0 0.25rem 0;
}

.user-email {
    font-size: 0.875rem;
    color: var(--text-secondary);
    margin: 0 0 0.75rem 0;
}

.user-meta {
    display: flex;
    gap: 0.5rem;
    justify-content: center;
}

.role-badge, .status-badge {
    padding: 0.25rem 0.625rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 600;
}

.role-badge.admin {
    background: rgba(245, 158, 11, 0.1);
    color: #f59e0b;
}

.role-badge.user {
    background: rgba(59, 130, 246, 0.1);
    color: #3b82f6;
}

.role-badge.moderator {
    background: rgba(139, 92, 246, 0.1);
    color: #8b5cf6;
}

.status-badge.active {
    background: rgba(16, 185, 129, 0.1);
    color: var(--success-color);
}

.status-badge.inactive {
    background: rgba(239, 68, 68, 0.1);
    color: var(--error-color);
}

.user-stats {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 1rem;
    background: var(--bg-secondary);
    border-radius: 8px;
}

.stat-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    color: var(--text-secondary);
}

.stat-item i {
    color: var(--primary-600);
}

.user-actions {
    display: flex;
    gap: 0.5rem;
    justify-content: center;
    padding-top: 0.5rem;
    border-top: 1px solid var(--border-color);
}

.action-btn {
    padding: 0.5rem 0.75rem;
    background: transparent;
    border: none;
    color: var(--text-secondary);
    cursor: pointer;
    border-radius: 6px;
    transition: all 0.2s ease;
}

.action-btn:hover {
    background: var(--bg-secondary);
    color: var(--primary-600);
}

.loading, .error, .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 3rem;
    text-align: center;
    color: var(--text-secondary);
}

.loading i {
    font-size: 2rem;
    margin-bottom: 1rem;
    color: var(--primary-600);
}

.error i {
    font-size: 2rem;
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
    padding: 0.5rem 1rem;
    background: var(--primary-600);
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.875rem;
}

.retry-btn:hover {
    background: var(--primary-700);
}

.pagination {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    margin-top: 2rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--border-color);
}

.pagination-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border: 1px solid var(--border-color);
    background: var(--bg-card);
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s ease;
}

.pagination-btn:hover:not(:disabled) {
    background: var(--bg-secondary);
    border-color: var(--primary-500);
}

.pagination-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.pagination-info {
    font-size: 0.875rem;
    color: var(--text-secondary);
    min-width: 100px;
    text-align: center;
}

.subscription-badge {
    padding: 0.25rem 0.625rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 600;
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

.family-head-badge {
    padding: 0.25rem 0.625rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 600;
    background: rgba(139, 92, 246, 0.1);
    color: #8b5cf6;
}

.role-badge.super_admin {
    background: rgba(239, 68, 68, 0.1);
    color: #ef4444;
}

@media (max-width: 768px) {
    .stats-grid {
        grid-template-columns: 1fr;
    }

    .card-header {
        flex-direction: column;
        align-items: stretch;
    }

    .search-box {
        min-width: 100%;
    }

    .filters {
        flex-wrap: wrap;
        gap: 0.5rem;
    }

    .filter-select {
        flex: 1;
        min-width: 120px;
    }

    .users-grid {
        grid-template-columns: 1fr;
    }

    .pagination {
        flex-wrap: wrap;
        gap: 0.5rem;
    }
}
</style>
