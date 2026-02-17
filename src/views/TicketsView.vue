<template>
    <div class="tickets-view">
        <page-header title="Саппорт тікети" subtitle="Керуйте запитами та проблемами користувачів">
            <template #actions>
                <button class="btn-secondary">
                    <i class="pi pi-filter"></i>
                    Фільтри
                </button>
                <button class="btn-primary">
                    <i class="pi pi-plus"></i>
                    Новий тікет
                </button>
            </template>
        </page-header>

        <div class="stats-grid">
            <stat-card
                label="Всього тікетів"
                :value="pagination.total"
                icon="pi pi-ticket"
                gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
            />
            <stat-card
                label="Відкриті"
                :value="pendingCount"
                icon="pi pi-clock"
                gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
                change="8% з минулого тижня"
                change-type="negative"
            />
            <stat-card
                label="В роботі"
                :value="inProgressCount"
                icon="pi pi-spin pi-spinner"
                gradient="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"
            />
            <stat-card
                label="Закриті"
                :value="closedCount"
                icon="pi pi-check-circle"
                gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
                change="15% з минулого тижня"
                change-type="positive"
            />
        </div>

        <div class="tickets-grid">
            <div class="card tickets-list">
                <div class="card-header">
                    <h3>Активні тікети</h3>
                    <div class="tabs">
                        <button 
                            v-for="tab in tabs" 
                            :key="tab.value"
                            :class="['tab', { active: activeTab === tab.value }]"
                            @click="handleTabChange(tab.value as any)"
                        >
                            {{ tab.label }}
                        </button>
                    </div>
                </div>

                <div class="tickets-container">
                    <div 
                        v-for="ticket in filteredTickets" 
                        :key="ticket.id" 
                        class="ticket-item"
                        @click="selectedTicket = ticket"
                    >
                        <div class="ticket-header">
                            <span :class="['priority-badge', ticket.priority]">
                                {{ getPriorityLabel(ticket.priority) }}
                            </span>
                            <span :class="['status-badge', ticket.status]">
                                {{ getStatusLabel(ticket.status) }}
                            </span>
                        </div>
                        <h4 class="ticket-title">{{ ticket.subject }}</h4>
                        <p class="ticket-description">{{ ticket.message }}</p>
                        <div class="ticket-footer">
                            <div class="ticket-user">
                                <div class="user-avatar" style="background: #667eea">
                                    U
                                </div>
                                <span>{{ ticket.userId }}</span>
                            </div>
                            <span class="ticket-time">{{ new Date(ticket.createdAt).toLocaleString('uk-UA') }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div v-if="selectedTicket" class="card ticket-details">
                <div class="details-header">
                    <h3>Деталі тікету #{{ selectedTicket.id }}</h3>
                    <button class="btn-icon" @click="selectedTicket = null">
                        <i class="pi pi-times"></i>
                    </button>
                </div>

                <div class="details-content">
                    <div class="detail-section">
                        <label>Статус</label>
                        <select class="detail-select" :value="selectedTicket.status" @change="(e) => handleStatusChange(selectedTicket.id, (e.target as HTMLSelectElement).value as any)">
                            <option value="open">Відкритий</option>
                            <option value="in-progress">В роботі</option>
                            <option value="closed">Закритий</option>
                        </select>
                    </div>

                    <div class="detail-section">
                        <label>Пріоритет</label>
                        <select class="detail-select" v-model="selectedTicket.priority">
                            <option value="low">Низький</option>
                            <option value="medium">Середній</option>
                            <option value="high">Високий</option>
                        </select>
                    </div>

                    <div class="detail-section">
                        <label>Опис проблеми</label>
                        <p class="detail-text">{{ selectedTicket.message }}</p>
                    </div>

                    <div class="detail-section">
                        <label>Коментарі</label>
                        <div class="comments">
                            <div class="comment">
                                <div class="comment-header">
                                    <div class="user-avatar" style="background: #667eea">
                                        U
                                    </div>
                                    <div>
                                        <div class="comment-author">{{ selectedTicket.userId }}</div>
                                        <div class="comment-time">{{ new Date(selectedTicket.createdAt).toLocaleString('uk-UA') }}</div>
                                    </div>
                                </div>
                                <p class="comment-text">{{ selectedTicket.message }}</p>
                            </div>
                        </div>
                        <div class="comment-input">
                            <textarea placeholder="Додати коментар..." rows="3"></textarea>
                            <button class="btn-primary btn-sm">Відправити</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import PageHeader from '@/components/common/page-header.vue'
import StatCard from '@/components/common/stat-card.vue'
import { useTicketsStore } from '@/stores/tickets'
import type { SupportTicketStatusType } from '@/types/admin.model'

const ticketsStore = useTicketsStore()
const { tickets, pagination, pendingCount, inProgressCount, closedCount } = storeToRefs(ticketsStore)

const activeTab = ref<SupportTicketStatusType | 'all'>('all')
const selectedTicket = ref<any>(null)

const hasToken = () => {
    return localStorage.getItem('auth_token') !== null
}

const tabs = [
    { label: 'Всі', value: 'all' },
    { label: 'Відкриті', value: 'pending' },
    { label: 'В роботі', value: 'in_progress' },
    { label: 'Закриті', value: 'closed' }
]

const filteredTickets = computed(() => {
    if (activeTab.value === 'all') return tickets.value
    return tickets.value.filter(t => t.status === activeTab.value)
})

const handleTabChange = (value: SupportTicketStatusType | 'all') => {
    activeTab.value = value
    if (value === 'all') {
        ticketsStore.setFilters({ status: undefined })
    } else {
        ticketsStore.setFilters({ status: value as SupportTicketStatusType })
    }
    ticketsStore.fetchTickets()
}

const handleStatusChange = async (ticketId: string, status: SupportTicketStatusType) => {
    await ticketsStore.updateTicketStatus(ticketId, status)
}

onMounted(() => {
    if (hasToken()) {
        ticketsStore.fetchTickets()
    }
})

const getPriorityLabel = (priority: string) => {
    const labels: Record<string, string> = {
        low: 'Низький',
        medium: 'Середній',
        high: 'Високий'
    }
    return labels[priority]
}

const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
        open: 'Відкритий',
        'in-progress': 'В роботі',
        closed: 'Закритий'
    }
    return labels[status]
}
</script>

<style scoped>
.tickets-view {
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
}

.btn-secondary {
    background: var(--bg-secondary);
    color: var(--text-primary);
}

.btn-sm {
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
}

.tickets-grid {
    display: grid;
    grid-template-columns: 1fr 400px;
    gap: 1.5rem;
}

.card {
    background: var(--bg-card);
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: var(--shadow-sm);
    border: 1px solid var(--border-color);
}

.card-header {
    margin-bottom: 1.5rem;
}

.card-header h3 {
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0 0 1rem 0;
}

.tabs {
    display: flex;
    gap: 0.5rem;
    padding: 0.25rem;
    background: var(--bg-secondary);
    border-radius: 8px;
}

.tab {
    flex: 1;
    padding: 0.5rem 1rem;
    background: transparent;
    border: none;
    border-radius: 6px;
    color: var(--text-secondary);
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
}

.tab.active {
    background: var(--bg-card);
    color: var(--primary-600);
}

.tickets-container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    max-height: 600px;
    overflow-y: auto;
}

.ticket-item {
    padding: 1rem;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
}

.ticket-item:hover {
    border-color: var(--primary-500);
    background: var(--bg-secondary);
}

.ticket-header {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
}

.priority-badge, .status-badge {
    padding: 0.25rem 0.625rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 600;
}

.priority-badge.high {
    background: rgba(239, 68, 68, 0.1);
    color: #ef4444;
}

.priority-badge.medium {
    background: rgba(245, 158, 11, 0.1);
    color: #f59e0b;
}

.priority-badge.low {
    background: rgba(59, 130, 246, 0.1);
    color: #3b82f6;
}

.status-badge.open {
    background: rgba(245, 158, 11, 0.1);
    color: #f59e0b;
}

.status-badge.in-progress {
    background: rgba(59, 130, 246, 0.1);
    color: #3b82f6;
}

.status-badge.closed {
    background: rgba(16, 185, 129, 0.1);
    color: #10b981;
}

.ticket-title {
    font-size: 0.9375rem;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0 0 0.5rem 0;
}

.ticket-description {
    font-size: 0.875rem;
    color: var(--text-secondary);
    margin: 0 0 0.75rem 0;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.ticket-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.ticket-user {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.8125rem;
    color: var(--text-secondary);
}

.user-avatar {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: 600;
    font-size: 0.75rem;
}

.ticket-time {
    font-size: 0.8125rem;
    color: var(--text-muted);
}

.details-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
}

.details-header h3 {
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0;
}

.btn-icon {
    padding: 0.5rem;
    background: transparent;
    border: none;
    color: var(--text-secondary);
    cursor: pointer;
    border-radius: 6px;
    transition: all 0.2s ease;
}

.btn-icon:hover {
    background: var(--bg-secondary);
}

.details-content {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.detail-section label {
    display: block;
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--text-secondary);
    margin-bottom: 0.5rem;
}

.detail-select {
    width: 100%;
    padding: 0.75rem;
    background: var(--bg-secondary);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    color: var(--text-primary);
    font-size: 0.9375rem;
}

.detail-text {
    color: var(--text-primary);
    line-height: 1.6;
    margin: 0;
}

.comments {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 1rem;
}

.comment {
    padding: 1rem;
    background: var(--bg-secondary);
    border-radius: 8px;
}

.comment-header {
    display: flex;
    gap: 0.75rem;
    margin-bottom: 0.75rem;
}

.comment-header .user-avatar {
    width: 32px;
    height: 32px;
}

.comment-author {
    font-weight: 600;
    color: var(--text-primary);
    font-size: 0.875rem;
}

.comment-time {
    font-size: 0.75rem;
    color: var(--text-muted);
}

.comment-text {
    color: var(--text-primary);
    line-height: 1.6;
    margin: 0;
    font-size: 0.875rem;
}

.comment-input {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.comment-input textarea {
    width: 100%;
    padding: 0.75rem;
    background: var(--bg-secondary);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    color: var(--text-primary);
    font-family: inherit;
    resize: vertical;
}

@media (max-width: 1024px) {
    .tickets-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) {
    .stats-grid {
        grid-template-columns: 1fr;
    }
}
</style>
