<template>
    <header class="app-header">
        <div class="header-left">
            <div class="breadcrumb">
                <i class="pi pi-home"></i>
                <span class="breadcrumb-separator">/</span>
                <span class="breadcrumb-current">{{ currentPage }}</span>
            </div>
        </div>
        
        <div class="header-right">
            <button class="icon-button" title="Сповіщення">
                <i class="pi pi-bell"></i>
                <span class="badge">3</span>
            </button>
            
            <button class="icon-button" title="Повідомлення">
                <i class="pi pi-envelope"></i>
            </button>
            
            <div class="user-menu">
                <div class="user-avatar">
                    <i class="pi pi-user"></i>
                </div>
                <div class="user-info">
                    <div class="user-name">Адміністратор</div>
                    <div class="user-role">Адмін</div>
                </div>
                <i class="pi pi-chevron-down"></i>
            </div>
        </div>
    </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const currentPage = computed(() => {
    const path = route.path.split('/').filter(Boolean)
    const pageMap: Record<string, string> = {
        dashboard: 'Головна',
        analytics: 'Аналітика',
        products: 'Продукти',
        tickets: 'Саппорт тікети',
        users: 'Користувачі',
        profile: 'Профіль',
        settings: 'Налаштування'
    }
    
    const page = path[0] || 'dashboard'
    return pageMap[page] || page.charAt(0).toUpperCase() + page.slice(1)
})
</script>

<style scoped>
.app-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 2rem;
    background: var(--bg-card);
    border-bottom: 1px solid var(--border-color);
    box-shadow: var(--shadow-sm);
    height: 73px;
    position: sticky;
    top: 0;
    z-index: 100;
}

.header-left {
    flex: 1;
}

.breadcrumb {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--text-secondary);
    font-size: 0.9375rem;
}

.breadcrumb i {
    color: var(--text-muted);
}

.breadcrumb-separator {
    color: var(--text-muted);
}

.breadcrumb-current {
    color: var(--text-primary);
    font-weight: 600;
}

.header-right {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.search-box {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: var(--bg-secondary);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    padding: 0.5rem 1rem;
    transition: all 0.2s ease;
}

.search-box:focus-within {
    border-color: var(--primary-500);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.search-box i {
    color: var(--text-muted);
    font-size: 0.875rem;
}

.search-box input {
    border: none;
    background: transparent;
    outline: none;
    color: var(--text-primary);
    font-size: 0.875rem;
    width: 200px;
}

.search-box input::placeholder {
    color: var(--text-muted);
}

.icon-button {
    position: relative;
    width: 40px;
    height: 40px;
    border-radius: 8px;
    border: none;
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
}

.icon-button:hover {
    background: var(--bg-secondary);
    color: var(--text-primary);
}

.icon-button i {
    font-size: 1.125rem;
}

.badge {
    position: absolute;
    top: 6px;
    right: 6px;
    background: var(--error-color);
    color: white;
    font-size: 0.625rem;
    font-weight: 600;
    padding: 0.125rem 0.375rem;
    border-radius: 10px;
    min-width: 18px;
    text-align: center;
}

.user-menu {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.5rem 1rem;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
}

.user-menu:hover {
    background: var(--bg-secondary);
}

.user-avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: var(--gradient-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1rem;
}

.user-info {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
}

.user-name {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--text-primary);
    line-height: 1.2;
}

.user-role {
    font-size: 0.75rem;
    color: var(--text-muted);
    line-height: 1.2;
}

.user-menu > .pi-chevron-down {
    color: var(--text-muted);
    font-size: 0.75rem;
}
</style>