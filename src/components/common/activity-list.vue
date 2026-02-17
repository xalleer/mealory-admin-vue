<template>
    <div class="card">
        <div class="card-header">
            <h3>{{ title }}</h3>
            <button v-if="showViewAll" class="btn-secondary btn-sm" @click="$emit('view-all')">
                Переглянути все
            </button>
        </div>
        <div class="activity-list">
            <div v-for="activity in activities" :key="activity.id" class="activity-item">
                <div class="activity-icon" :style="{ background: activity.color }">
                    <i :class="activity.icon"></i>
                </div>
                <div class="activity-content">
                    <div class="activity-title">{{ activity.title }}</div>
                    <div class="activity-time">{{ activity.time }}</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
interface Activity {
    id: number | string
    title: string
    time: string
    icon: string
    color: string
}

defineProps<{
    title: string
    activities: Activity[]
    showViewAll?: boolean
}>()

defineEmits<{
    'view-all': []
}>()
</script>

<style scoped>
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
}

.card-header h3 {
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0;
}

.btn-secondary {
    padding: 0.5rem 1rem;
    background: var(--bg-secondary);
    color: var(--text-primary);
    border: none;
    border-radius: 6px;
    font-size: 0.8125rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
}

.btn-secondary:hover {
    background: var(--border-color);
}

.activity-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.activity-item {
    display: flex;
    gap: 1rem;
    padding: 1rem;
    border-radius: 8px;
    transition: all 0.2s ease;
}

.activity-item:hover {
    background: var(--bg-secondary);
}

.activity-icon {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    flex-shrink: 0;
}

.activity-content {
    flex: 1;
}

.activity-title {
    font-size: 0.9375rem;
    font-weight: 500;
    color: var(--text-primary);
    margin-bottom: 0.25rem;
}

.activity-time {
    font-size: 0.8125rem;
    color: var(--text-muted);
}
</style>
