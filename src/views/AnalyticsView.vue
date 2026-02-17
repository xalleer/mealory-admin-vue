<template>
    <div class="analytics-view">
        <page-header title="Аналітика" subtitle="Огляд ключових метрик та статистики">
            <template #actions>
                <select class="period-select">
                    <option value="7d">Останні 7 днів</option>
                    <option value="30d">Останні 30 днів</option>
                    <option value="90d">Останні 90 днів</option>
                    <option value="1y">Останній рік</option>
                </select>
                <button class="btn-primary">
                    <i class="pi pi-download"></i>
                    Експорт звіту
                </button>
            </template>
        </page-header>

        <div class="stats-grid">
            <stat-card
                label="Загальний дохід"
                value="₴ 284,500"
                icon="pi pi-dollar"
                gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                change="23% з минулого місяця"
                change-type="positive"
            />
            <stat-card
                label="Замовлення"
                :value="stats.orders"
                icon="pi pi-shopping-cart"
                gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
                change="12% з минулого місяця"
                change-type="positive"
            />
            <stat-card
                label="Конверсія"
                value="3.24%"
                icon="pi pi-percentage"
                gradient="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"
                change="0.8% з минулого місяця"
                change-type="positive"
            />
            <stat-card
                label="Середній чек"
                value="₴ 1,245"
                icon="pi pi-chart-line"
                gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
                change="5% з минулого місяця"
                change-type="negative"
            />
        </div>

        <div class="charts-grid">
            <div class="card chart-card">
                <div class="card-header">
                    <h3>Продажі за період</h3>
                    <div class="chart-legend">
                        <span class="legend-item">
                            <span class="legend-dot" style="background: #667eea;"></span>
                            Продажі
                        </span>
                        <span class="legend-item">
                            <span class="legend-dot" style="background: #10b981;"></span>
                            Замовлення
                        </span>
                    </div>
                </div>
                <div class="chart-placeholder">
                    <i class="pi pi-chart-line"></i>
                    <p>Графік продажів</p>
                </div>
            </div>

            <div class="card chart-card">
                <div class="card-header">
                    <h3>Топ категорії</h3>
                </div>
                <div class="categories-list">
                    <div v-for="category in topCategories" :key="category.name" class="category-item">
                        <div class="category-info">
                            <div class="category-icon" :style="{ background: category.color }">
                                <i :class="category.icon"></i>
                            </div>
                            <div>
                                <div class="category-name">{{ category.name }}</div>
                                <div class="category-sales">{{ category.sales }} продажів</div>
                            </div>
                        </div>
                        <div class="category-revenue">₴ {{ category.revenue.toLocaleString() }}</div>
                    </div>
                </div>
            </div>
        </div>

        <div class="charts-grid">
            <div class="card chart-card">
                <div class="card-header">
                    <h3>Розподіл за регіонами</h3>
                </div>
                <div class="chart-placeholder small">
                    <i class="pi pi-map-marker"></i>
                    <p>Карта регіонів</p>
                </div>
            </div>

            <div class="card chart-card">
                <div class="card-header">
                    <h3>Джерела трафіку</h3>
                </div>
                <div class="traffic-list">
                    <div v-for="source in trafficSources" :key="source.name" class="traffic-item">
                        <div class="traffic-info">
                            <span class="traffic-name">{{ source.name }}</span>
                            <span class="traffic-percentage">{{ source.percentage }}%</span>
                        </div>
                        <div class="traffic-bar">
                            <div 
                                class="traffic-fill" 
                                :style="{ width: source.percentage + '%', background: source.color }"
                            ></div>
                        </div>
                        <div class="traffic-visitors">{{ source.visitors.toLocaleString() }} відвідувачів</div>
                    </div>
                </div>
            </div>

            <div class="card chart-card">
                <div class="card-header">
                    <h3>Популярні продукти</h3>
                </div>
                <div class="products-list">
                    <div v-for="(product, index) in topProducts" :key="product.name" class="product-item">
                        <div class="product-rank">{{ index + 1 }}</div>
                        <div class="product-details">
                            <div class="product-name">{{ product.name }}</div>
                            <div class="product-sales">{{ product.sales }} продажів</div>
                        </div>
                        <div class="product-revenue">₴ {{ product.revenue.toLocaleString() }}</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import PageHeader from '@/components/common/page-header.vue'
import StatCard from '@/components/common/stat-card.vue'

const stats = {
    orders: 1847
}

const topCategories = [
    { name: 'Фрукти', sales: 1245, revenue: 56780, icon: 'pi pi-apple', color: '#ef4444' },
    { name: 'Овочі', sales: 1089, revenue: 45230, icon: 'pi pi-circle-fill', color: '#10b981' },
    { name: 'Молочні продукти', sales: 892, revenue: 38950, icon: 'pi pi-box', color: '#3b82f6' },
    { name: "М'ясо", sales: 756, revenue: 67840, icon: 'pi pi-box', color: '#f59e0b' }
]

const trafficSources = [
    { name: 'Органічний пошук', percentage: 42, visitors: 12450, color: '#667eea' },
    { name: 'Прямий трафік', percentage: 28, visitors: 8320, color: '#10b981' },
    { name: 'Соціальні мережі', percentage: 18, visitors: 5340, color: '#3b82f6' },
    { name: 'Реферали', percentage: 12, visitors: 3560, color: '#f59e0b' }
]

const topProducts = [
    { name: 'Органічні яблука', sales: 456, revenue: 20520 },
    { name: 'Свіжі помідори', sales: 389, revenue: 13615 },
    { name: 'Молоко 2.5%', sales: 367, revenue: 10276 },
    { name: 'Куряче філе', sales: 298, revenue: 35760 },
    { name: 'Банани', sales: 276, revenue: 10488 }
]
</script>

<style scoped>
.analytics-view {
    padding: 0;
}

.period-select {
    padding: 0.75rem 1rem;
    background: var(--bg-secondary);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    color: var(--text-primary);
    font-size: 0.9375rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
}

.period-select:hover {
    border-color: var(--primary-500);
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
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
}

.charts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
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
}

.card-header h3 {
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0;
}

.chart-legend {
    display: flex;
    gap: 1rem;
}

.legend-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    color: var(--text-secondary);
}

.legend-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
}

.chart-placeholder {
    height: 300px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: var(--bg-secondary);
    border-radius: 8px;
    color: var(--text-muted);
}

.chart-placeholder.small {
    height: 250px;
}

.chart-placeholder i {
    font-size: 3rem;
    margin-bottom: 1rem;
}

.chart-placeholder p {
    margin: 0;
    font-size: 0.9375rem;
}

.categories-list, .products-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.category-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    background: var(--bg-secondary);
    border-radius: 8px;
    transition: all 0.2s ease;
}

.category-item:hover {
    background: var(--border-color);
}

.category-info {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.category-icon {
    width: 48px;
    height: 48px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.25rem;
}

.category-name {
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 0.25rem;
}

.category-sales {
    font-size: 0.875rem;
    color: var(--text-secondary);
}

.category-revenue {
    font-size: 1.125rem;
    font-weight: 700;
    color: var(--text-primary);
}

.traffic-list {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
}

.traffic-item {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.traffic-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.traffic-name {
    font-weight: 500;
    color: var(--text-primary);
}

.traffic-percentage {
    font-weight: 600;
    color: var(--text-secondary);
}

.traffic-bar {
    height: 8px;
    background: var(--bg-secondary);
    border-radius: 4px;
    overflow: hidden;
}

.traffic-fill {
    height: 100%;
    border-radius: 4px;
    transition: width 0.3s ease;
}

.traffic-visitors {
    font-size: 0.875rem;
    color: var(--text-muted);
}

.product-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    background: var(--bg-secondary);
    border-radius: 8px;
    transition: all 0.2s ease;
}

.product-item:hover {
    background: var(--border-color);
}

.product-rank {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: var(--primary-600);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    flex-shrink: 0;
}

.product-details {
    flex: 1;
}

.product-name {
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 0.25rem;
}

.product-sales {
    font-size: 0.875rem;
    color: var(--text-secondary);
}

.product-revenue {
    font-weight: 700;
    color: var(--text-primary);
}

@media (max-width: 1024px) {
    .charts-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) {
    .stats-grid {
        grid-template-columns: 1fr;
    }
}
</style>
