<template>
    <div class="default-layout">
        <app-header />
        <div class="layout-content">
            <aside class="sidebar">
                <div class="sidebar-header">
                    <div class="logo">
                        <i class="pi pi-bolt"></i>
                        <span>Mealory</span>
                    </div>
                </div>
                
                <nav class="sidebar-nav">
                    <div class="nav-section">
                        <div class="nav-section-title">Основне</div>
                        <a 
                            v-for="item in mainItems" 
                            :key="item.label"
                            :class="['nav-item', { active: isActive(item.route) }]"
                            @click="navigateTo(item.route)"
                        >
                            <i :class="item.icon"></i>
                            <span>{{ item.label }}</span>
                        </a>
                    </div>

                    <div class="nav-section">
                        <div class="nav-section-title">Робота</div>
                        <a 
                            v-for="item in managementItems" 
                            :key="item.label"
                            :class="['nav-item', { active: isActive(item.route) }]"
                            @click="navigateTo(item.route)"
                        >
                            <i :class="item.icon"></i>
                            <span>{{ item.label }}</span>
                        </a>
                    </div>

                    <div class="nav-section">
                        <div class="nav-section-title">Обліковий запис</div>
                        <a 
                            v-for="item in accountItems" 
                            :key="item.label"
                            :class="['nav-item', { active: isActive(item.route) }]"
                            @click="navigateTo(item.route)"
                        >
                            <i :class="item.icon"></i>
                            <span>{{ item.label }}</span>
                        </a>
                    </div>
                </nav>
            </aside>
            <main class="main-content">
                <slot />
            </main>
        </div>
        <app-footer />
    </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/common/app-header.vue'
import AppFooter from '@/components/common/app-footer.vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const mainItems = [
    { label: 'Головна', icon: 'pi pi-home', route: '/dashboard' },
    { label: 'Аналітика', icon: 'pi pi-chart-bar', route: '/analytics' }
]

const managementItems = [
    { label: 'Продукти', icon: 'pi pi-box', route: '/products' },
    { label: 'Саппорт тікети', icon: 'pi pi-ticket', route: '/tickets' },
    { label: 'Користувачі', icon: 'pi pi-users', route: '/users' },
    { label: 'Сім\'ї', icon: 'pi pi-home', route: '/families' },
    { label: 'Активність', icon: 'pi pi-chart-line', route: '/activity' }
]

const accountItems = [
    { label: 'Профіль', icon: 'pi pi-user', route: '/profile' },
    { label: 'Налаштування', icon: 'pi pi-cog', route: '/settings' }
]

const navigateTo = (path: string) => {
    router.push(path)
}

const isActive = (path: string) => {
    return route.path === path
}
</script>

<style scoped>
.default-layout {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

.layout-content {
    display: flex;
    flex: 1;
}

.sidebar {
    width: 280px;
    background: var(--bg-sidebar);
    height: calc(100vh - 73px);
    position: sticky;
    top: 0;
    overflow-y: auto;
}

.sidebar-header {
    padding: 1.5rem 1.25rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    color: var(--text-sidebar);
    font-size: 1.25rem;
    font-weight: 700;
}

.logo i {
    font-size: 1.5rem;
    color: var(--primary-400);
}

.sidebar-nav {
    padding: 1rem 0;
}

.nav-section {
    margin-bottom: 1.5rem;
}

.nav-section-title {
    padding: 0.5rem 1.25rem;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--text-sidebar-muted);
    margin-bottom: 0.25rem;
}

.nav-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1.25rem;
    color: var(--text-sidebar);
    text-decoration: none;
    cursor: pointer;
    transition: all 0.2s ease;
    position: relative;
    font-size: 0.9375rem;
    font-weight: 500;
}

.nav-item i {
    font-size: 1.125rem;
    width: 1.25rem;
    text-align: center;
}

.nav-item:hover {
    background: var(--bg-hover);
    color: #ffffff;
}

.nav-item.active {
    background: var(--bg-active);
    color: #ffffff;
}

.nav-item.active::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: var(--primary-500);
}

.main-content {
    flex: 1;
    padding: 2rem;
    background: var(--bg-primary);
    overflow-y: auto;
}

.sidebar::-webkit-scrollbar {
    width: 6px;
}

.sidebar::-webkit-scrollbar-track {
    background: transparent;
}

.sidebar::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 3px;
}

.sidebar::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.3);
}
</style>