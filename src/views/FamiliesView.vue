<template>
    <div class="families-view">
        <page-header title="Сім'ї" subtitle="Керуйте сімейними обліковими записами">
            <template #actions>
                <button class="btn-secondary">
                    <i class="pi pi-download"></i>
                    Експорт
                </button>
                <button class="btn-primary">
                    <i class="pi pi-plus"></i>
                    Створити сім'ю
                </button>
            </template>
        </page-header>

        <div class="stats-grid">
            <stat-card
                label="Всього сімей"
                :value="familiesStore.pagination.total"
                icon="pi pi-home"
                gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                change="8% з минулого місяця"
                change-type="positive"
            />
            <stat-card
                label="Завантаження"
                :value="familiesStore.loading ? '...' : familiesStore.families.length"
                icon="pi pi-check-circle"
                gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
            />
            <stat-card
                label="Сторінка"
                :value="`${familiesStore.pagination.page}/${Math.ceil(familiesStore.pagination.total / familiesStore.pagination.limit)}`"
                icon="pi pi-file"
                gradient="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"
            />
            <stat-card
                label="Середній розмір"
                :value="averageFamilySize"
                icon="pi pi-users"
                gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
            />
        </div>

        <div class="card">
            <div class="card-header">
                <div class="search-box">
                    <i class="pi pi-search"></i>
                    <input 
                        type="text" 
                        placeholder="Пошук сімей..." 
                        v-model="searchQuery"
                        @input="handleSearch"
                    >
                </div>
                <div class="filters">
                    <select class="filter-select" v-model="sortBy" @change="handleFilterChange">
                        <option value="createdAt">Дата створення</option>
                        <option value="updatedAt">Дата оновлення</option>
                    </select>
                    <select class="filter-select" v-model="sortOrder" @change="handleFilterChange">
                        <option value="desc">Спочатку нові</option>
                        <option value="asc">Спочатку старі</option>
                    </select>
                </div>
            </div>

            <div v-if="familiesStore.loading" class="loading">
                <i class="pi pi-spin pi-spinner"></i>
                Завантаження...
            </div>

            <div v-else-if="familiesStore.error" class="error">
                <i class="pi pi-exclamation-triangle"></i>
                {{ familiesStore.error }}
                <button @click="fetchFamilies" class="retry-btn">Повторити</button>
            </div>

            <div v-else-if="familiesStore.families.length === 0" class="empty">
                <i class="pi pi-home"></i>
                <p>Сімей не знайдено</p>
            </div>

            <div v-else class="families-grid">
                <div v-for="family in familiesStore.families" :key="family.id" class="family-card">
                    <div class="family-header">
                        <div class="family-avatar" :style="{ background: getFamilyColor(family) }">
                            <i class="pi pi-home"></i>
                        </div>
                        <div class="family-info">
                            <h4 class="family-id">Сім'я #{{ family.id.slice(-8) }}</h4>
                            <p class="family-created">Створено {{ formatDate(family.createdAt) }}</p>
                        </div>
                        <div class="family-actions">
                            <button class="action-btn" title="Редагувати">
                                <i class="pi pi-pencil"></i>
                            </button>
                            <button class="action-btn" title="Налаштування">
                                <i class="pi pi-cog"></i>
                            </button>
                        </div>
                    </div>

                    <div class="family-stats">
                        <div class="stat-row">
                            <div class="stat-item">
                                <i class="pi pi-users"></i>
                                <span>{{ family._count.users }} користувачів</span>
                            </div>
                            <div class="stat-item">
                                <i class="pi pi-user-plus"></i>
                                <span>{{ family._count.members }} членів</span>
                            </div>
                        </div>
                        <div class="stat-row">
                            <div class="stat-item">
                                <i class="pi pi-calendar"></i>
                                <span>{{ family._count.menus }} меню</span>
                            </div>
                            <div class="stat-item">
                                <i class="pi pi-list"></i>
                                <span>{{ family._count.shoppingLists }} списків</span>
                            </div>
                        </div>
                        <div class="stat-row">
                            <div class="stat-item">
                                <i class="pi pi-box"></i>
                                <span>{{ family._count.inventory }} товарів</span>
                            </div>
                            <div class="stat-item">
                                <i class="pi pi-wallet"></i>
                                <span>{{ formatBudget(family) }}</span>
                            </div>
                        </div>
                    </div>

                    <div class="family-budget" v-if="family.weeklyBudget">
                        <div class="budget-header">
                            <span>Тижневий бюджет</span>
                            <span :class="['budget-status', getBudgetStatus(family)]">
                                {{ getBudgetStatusText(family) }}
                            </span>
                        </div>
                        <div class="budget-bar">
                            <div 
                                class="budget-progress" 
                                :style="{ width: `${(family.budgetUsed / family.weeklyBudget) * 100}%` }"
                            ></div>
                        </div>
                        <div class="budget-info">
                            <span>Використано: {{ formatCurrency(family.budgetUsed) }}</span>
                            <span>Залишилось: {{ formatCurrency(family.weeklyBudget - family.budgetUsed) }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div v-if="familiesStore.pagination.total > familiesStore.pagination.limit" class="pagination">
                <button 
                    @click="prevPage" 
                    :disabled="familiesStore.pagination.page === 1"
                    class="pagination-btn"
                >
                    <i class="pi pi-chevron-left"></i>
                </button>
                
                <span class="pagination-info">
                    Сторінка {{ familiesStore.pagination.page }} з {{ totalPages }}
                </span>
                
                <button 
                    @click="nextPage" 
                    :disabled="familiesStore.pagination.page === totalPages"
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
import { useFamiliesStore } from '@/stores/families'
import type { Family } from '@/types/admin.model'

const familiesStore = useFamiliesStore()

const searchQuery = ref('')
const sortBy = ref<'createdAt' | 'updatedAt'>('createdAt')
const sortOrder = ref<'asc' | 'desc'>('desc')

const totalPages = computed(() => 
  Math.ceil(familiesStore.pagination.total / familiesStore.pagination.limit)
)

const averageFamilySize = computed(() => {
  if (familiesStore.families.length === 0) return '0'
  const totalMembers = familiesStore.families.reduce((sum, family) => sum + family._count.members, 0)
  return (totalMembers / familiesStore.families.length).toFixed(1)
})

const fetchFamilies = () => {
  familiesStore.fetchFamilies()
}

const handleSearch = () => {
  // Search functionality would need to be implemented on the backend
  fetchFamilies()
}

const handleFilterChange = () => {
  familiesStore.setFilters({
    sortBy: sortBy.value,
    sortOrder: sortOrder.value
  })
  fetchFamilies()
}

const prevPage = () => {
  if (familiesStore.pagination.page > 1) {
    familiesStore.setPage(familiesStore.pagination.page - 1)
    fetchFamilies()
  }
}

const nextPage = () => {
  if (familiesStore.pagination.page < totalPages.value) {
    familiesStore.setPage(familiesStore.pagination.page + 1)
    fetchFamilies()
  }
}

const getFamilyColor = (family: Family) => {
  const colors = ['#667eea', '#10b981', '#f59e0b', '#ec4899', '#3b82f6', '#8b5cf6', '#14b8a6', '#f97316']
  const index = family.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length
  return colors[index]
}

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('uk-UA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'UAH',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

const formatBudget = (family: Family) => {
  if (!family.weeklyBudget) return 'Без бюджету'
  return formatCurrency(family.weeklyBudget)
}

const getBudgetStatus = (family: Family) => {
  if (!family.weeklyBudget) return 'no-budget'
  const percentage = (family.budgetUsed / family.weeklyBudget) * 100
  if (percentage >= 90) return 'danger'
  if (percentage >= 70) return 'warning'
  return 'good'
}

const getBudgetStatusText = (family: Family) => {
  if (!family.weeklyBudget) return 'Не встановлено'
  const percentage = (family.budgetUsed / family.weeklyBudget) * 100
  if (percentage >= 90) return 'Критично'
  if (percentage >= 70) return 'Увага'
  return 'Нормально'
}

onMounted(() => {
  fetchFamilies()
})
</script>

<style scoped>
.families-view {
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

.families-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
    gap: 1.5rem;
}

.family-card {
    padding: 1.5rem;
    border: 1px solid var(--border-color);
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    transition: all 0.2s ease;
}

.family-card:hover {
    border-color: var(--primary-500);
    box-shadow: var(--shadow-md);
}

.family-header {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.family-avatar {
    width: 48px;
    height: 48px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.25rem;
}

.family-info {
    flex: 1;
}

.family-id {
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0 0 0.25rem 0;
}

.family-created {
    font-size: 0.875rem;
    color: var(--text-secondary);
    margin: 0;
}

.family-actions {
    display: flex;
    gap: 0.5rem;
}

.action-btn {
    padding: 0.5rem;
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

.family-stats {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.stat-row {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
}

.stat-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    color: var(--text-secondary);
    flex: 1;
}

.stat-item i {
    color: var(--primary-600);
}

.family-budget {
    padding: 1rem;
    background: var(--bg-secondary);
    border-radius: 8px;
    border: 1px solid var(--border-color);
}

.budget-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;
    font-size: 0.875rem;
    font-weight: 600;
}

.budget-status {
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 600;
}

.budget-status.good {
    background: rgba(16, 185, 129, 0.1);
    color: #10b981;
}

.budget-status.warning {
    background: rgba(245, 158, 11, 0.1);
    color: #f59e0b;
}

.budget-status.danger {
    background: rgba(239, 68, 68, 0.1);
    color: #ef4444;
}

.budget-status.no-budget {
    background: rgba(107, 114, 128, 0.1);
    color: #6b7280;
}

.budget-bar {
    height: 6px;
    background: var(--border-color);
    border-radius: 3px;
    overflow: hidden;
    margin-bottom: 0.5rem;
}

.budget-progress {
    height: 100%;
    background: linear-gradient(90deg, #10b981, #3b82f6);
    transition: width 0.3s ease;
}

.budget-info {
    display: flex;
    justify-content: space-between;
    font-size: 0.75rem;
    color: var(--text-secondary);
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

    .families-grid {
        grid-template-columns: 1fr;
    }

    .pagination {
        flex-wrap: wrap;
        gap: 0.5rem;
    }

    .stat-row {
        flex-direction: column;
        gap: 0.5rem;
    }
}
</style>
