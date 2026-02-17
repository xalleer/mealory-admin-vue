<template>
    <div class="dashboard">
        <page-header 
            title="Головна панель" 
            subtitle="Ласкаво просимо! Ось що відбувається з вашими стравами сьогодні."
        >
            <template #actions>
                <button class="btn-primary">
                    <i class="pi pi-plus"></i>
                    Додати страву
                </button>
            </template>
        </page-header>

        <div v-if="loading && !overview" class="loading-state">
            <i class="pi pi-spin pi-spinner"></i>
            <p>Завантаження аналітики...</p>
        </div>
        
        <template v-else-if="overview">
            <div class="stats-grid">
                <stat-card
                    label="Всього продуктів"
                    :value="overview.products.total"
                    icon="pi pi-box"
                    gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                />
                <stat-card
                    label="Активні продукти"
                    :value="overview.products.active"
                    icon="pi pi-check-circle"
                    gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
                />
                <stat-card
                    label="Користувачі"
                    :value="overview.users.total"
                    icon="pi pi-users"
                    gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
                />
                <stat-card
                    label="Активні користувачі"
                    :value="overview.users.active"
                    icon="pi pi-user-check"
                    gradient="linear-gradient(135deg, #ec4899 0%, #be185d 100%)"
                />
            </div>

            <div class="stats-grid">
                <stat-card
                    label="Сім'ї"
                    :value="overview.families.total"
                    icon="pi pi-users"
                    gradient="linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)"
                />
                <stat-card
                    label="Меню за 30 днів"
                    :value="overview.menus.generatedLast30Days"
                    icon="pi pi-book"
                    gradient="linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)"
                />
                <stat-card
                    label="Free підписки"
                    :value="overview.subscriptions.free"
                    icon="pi pi-tag"
                    gradient="linear-gradient(135deg, #84cc16 0%, #65a30d 100%)"
                />
                <stat-card
                    label="Pro підписки"
                    :value="overview.subscriptions.pro + overview.subscriptions.familyPro"
                    icon="pi pi-star"
                    gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
                />
            </div>
        </template>

        <div class="content-grid">
            <activity-list
                title="Остання активність"
                :activities="recentActivities"
                :show-view-all="true"
                view-all-route="/activity"
            />
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import PageHeader from '@/components/common/page-header.vue'
import StatCard from '@/components/common/stat-card.vue'
import ActivityList from '@/components/common/activity-list.vue'
import { useAnalyticsStore } from '@/stores/analytics'
import { useActivityStore } from '@/stores/activity'
import { hasToken } from '@/utils/common'

interface ActivityItem {
    id: string
    title: string
    time: string
    timestamp: number
    icon: string
    color: string
    route: string
}

const analyticsStore = useAnalyticsStore()
const activityStore = useActivityStore()
const { overview, loading } = storeToRefs(analyticsStore)

const recentActivities = computed((): ActivityItem[] => {
    if (!activityStore.recentActivity) return []
    
    const activities: ActivityItem[] = []
    
    // Add recent users
    activityStore.recentActivity.users.slice(0, 3).forEach(user => {
        activities.push({
            id: `user-${user.id}`,
            title: `Новий користувач "${user.name}" зареєстровано`,
            time: formatRelativeTime(user.createdAt),
            timestamp: new Date(user.createdAt).getTime(),
            icon: 'pi pi-user-plus',
            color: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            route: '/users'
        })
    })
    
    // Add recent families
    activityStore.recentActivity.families.slice(0, 2).forEach(family => {
        activities.push({
            id: `family-${family.id}`,
            title: `Створено нову сім'ю #${family.id.slice(-8)}`,
            time: formatRelativeTime(family.createdAt),
            timestamp: new Date(family.createdAt).getTime(),
            icon: 'pi pi-home',
            color: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
            route: '/families'
        })
    })
    
    // Add recent menus
    activityStore.recentActivity.menus.slice(0, 2).forEach(menu => {
        activities.push({
            id: `menu-${menu.id}`,
            title: `Створено меню для сім'ї ${menu.familyId.slice(-8)}`,
            time: formatRelativeTime(menu.createdAt),
            timestamp: new Date(menu.createdAt).getTime(),
            icon: 'pi pi-calendar',
            color: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
            route: '/analytics'
        })
    })
    
    // Add recent support tickets
    activityStore.recentActivity.supportTickets.slice(0, 3).forEach(ticket => {
        activities.push({
            id: `ticket-${ticket.id}`,
            title: `Новий тікет "${ticket.subject}"`,
            time: formatRelativeTime(ticket.createdAt),
            timestamp: new Date(ticket.createdAt).getTime(),
            icon: 'pi pi-ticket',
            color: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            route: '/tickets'
        })
    })
    
    // Sort by timestamp and return latest 10
    return activities
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 10)
})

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

onMounted(async () => {
    // Only fetch if user is authenticated
    if (hasToken()) {
        await Promise.all([
            analyticsStore.fetchOverview(),
            activityStore.fetchRecentActivity(10)
        ])
    }
})
</script>

<style scoped>
.dashboard {
    padding: 0;
}

.btn-primary {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    background: var(--primary-600);
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
}

.btn-primary:hover {
    background: var(--primary-700);
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
    align-items: stretch;
}

.content-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
}

.loading-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 4rem 2rem;
    text-align: center;
}

.loading-state i {
    font-size: 3rem;
    color: var(--primary-600);
    margin-bottom: 1rem;
}

.loading-state p {
    color: var(--text-secondary);
    font-size: 1.125rem;
    margin: 0;
}

@media (max-width: 768px) {
    .stats-grid {
        grid-template-columns: 1fr;
    }
}
</style>