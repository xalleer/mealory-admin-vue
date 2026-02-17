<template>
    <div class="products-view">
        <page-header title="Продукти" subtitle="Керуйте вашим каталогом продуктів">
            <template #actions>
                <button class="btn-secondary" @click="handleExport">
                    <i class="pi pi-download"></i>
                    Експорт
                </button>
                <button class="btn-primary" @click="showCreateModal = true">
                    <i class="pi pi-plus"></i>
                    Додати продукт
                </button>
            </template>
        </page-header>

        <div v-if="loading && !products.length" class="loading-state">
            <i class="pi pi-spin pi-spinner"></i>
            <p>Завантаження продуктів...</p>
        </div>

        <div v-else-if="productsStore.error" class="error-state">
            <i class="pi pi-exclamation-circle"></i>
            <p>{{ productsStore.error }}</p>
            <button class="btn-primary" @click="productsStore.fetchProducts()">
                <i class="pi pi-refresh"></i>
                Спробувати знову
            </button>
        </div>

        <template v-else>
            <div class="stats-grid">
                <stat-card
                    label="Всього продуктів"
                    :value="pagination.total"
                    icon="pi pi-box"
                    gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                />
                <stat-card
                    label="Активні"
                    :value="activeCount"
                    icon="pi pi-check-circle"
                    gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
                />
                <stat-card
                    label="Неактивні"
                    :value="inactiveCount"
                    icon="pi pi-times-circle"
                    gradient="linear-gradient(135deg, #ef4444 0%, #dc2626 100%)"
                />
                <stat-card
                    label="Сторінка"
                    :value="`${pagination.page} / ${Math.ceil(pagination.total / pagination.limit)}`"
                    icon="pi pi-file"
                    gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
                />
            </div>

            <div class="card">
                <div class="card-header">
                    <div class="search-box">
                        <i class="pi pi-search"></i>
                        <input 
                            type="text" 
                            placeholder="Пошук продуктів..." 
                            :value="filters.search"
                            @input="(e) => { productsStore.setFilters({ search: (e.target as HTMLInputElement).value }); debouncedSearch() }"
                        >
                    </div>
                    <div class="filters">
                        <select class="filter-select" :value="filters.category" @change="(e) => { productsStore.setFilters({ category: (e.target as HTMLSelectElement).value as any }); handleFilterChange() }">
                            <option value="">Всі категорії</option>
                            <option value="vegetables">Овочі</option>
                            <option value="fruits">Фрукти</option>
                            <option value="dairy">Молочні продукти</option>
                            <option value="meat">М'ясо</option>
                            <option value="fish">Риба</option>
                            <option value="bakery">Випічка</option>
                            <option value="grains">Зернові</option>
                            <option value="spices">Спеції</option>
                            <option value="oils">Олії</option>
                            <option value="other">Інше</option>
                        </select>
                        <select class="filter-select" :value="filters.isActive" @change="(e) => { productsStore.setFilters({ isActive: (e.target as HTMLSelectElement).value ? (e.target as HTMLSelectElement).value === 'true' : undefined }); handleFilterChange() }">
                            <option value="">Всі статуси</option>
                            <option value="true">Активні</option>
                            <option value="false">Неактивні</option>
                        </select>
                        <select class="filter-select" :value="filters.sortBy" @change="(e) => { productsStore.setFilters({ sortBy: (e.target as HTMLSelectElement).value as any }); handleFilterChange() }">
                            <option value="name">За назвою</option>
                            <option value="category">За категорією</option>
                            <option value="price">За ціною</option>
                            <option value="createdAt">За датою</option>
                        </select>
                        <select class="filter-select" :value="filters.sortOrder" @change="(e) => { productsStore.setFilters({ sortOrder: (e.target as HTMLSelectElement).value as any }); handleFilterChange() }">
                            <option value="asc">За зростанням</option>
                            <option value="desc">За спаданням</option>
                        </select>
                    </div>
                </div>

                <div class="table-container">
                    <div v-if="loading" class="table-loading">
                        <i class="pi pi-spin pi-spinner"></i>
                    </div>
                    <table v-else class="data-table">
                        <thead>
                            <tr>
                                <th>Назва</th>
                                <th>Категорія</th>
                                <th>Ціна</th>
                                <th>Одиниця</th>
                                <th>Статус</th>
                                <th>Дії</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-if="!products?.length">
                                <td colspan="6" class="empty-state">
                                    <i class="pi pi-inbox"></i>
                                    <p>Продукти не знайдено</p>
                                </td>
                            </tr>
                            <tr v-for="product in products || []" :key="product.id">
                                <td>
                                    <div class="product-cell">
                                        <div class="product-image" :style="{ backgroundImage: product.imageUrl ? `url(${product.imageUrl})` : 'none' }">
                                            <i v-if="!product.imageUrl" class="pi pi-box"></i>
                                        </div>
                                        <div>
                                            <div class="product-name">{{ product.name }}</div>
                                            <div v-if="product.nameEn" class="product-name-en">{{ product.nameEn }}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>{{ getCategoryLabel(product.category) }}</td>
                                <td class="price">{{ formatPrice(product.averagePrice) }} грн</td>
                                <td>{{ product.baseUnit }}</td>
                                <td>
                                    <span :class="['badge', product.isActive ? 'active' : 'inactive']">
                                        {{ product.isActive ? 'Активний' : 'Неактивний' }}
                                    </span>
                                </td>
                                <td>
                                    <div class="actions">
                                        <button class="action-btn" title="Редагувати" @click="handleEdit(product)">
                                            <i class="pi pi-pencil"></i>
                                        </button>
                                        <button class="action-btn" title="Видалити" @click="handleDelete(product)">
                                            <i class="pi pi-trash"></i>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div v-if="totalPages > 1" class="pagination">
                    <button 
                        class="pagination-btn" 
                        :disabled="pagination.page === 1"
                        @click="changePage(pagination.page - 1)"
                    >
                        <i class="pi pi-chevron-left"></i>
                    </button>
                    <span class="pagination-info">
                        Сторінка {{ pagination.page }} з {{ totalPages }}
                    </span>
                    <button 
                        class="pagination-btn" 
                        :disabled="pagination.page === totalPages"
                        @click="changePage(pagination.page + 1)"
                    >
                        <i class="pi pi-chevron-right"></i>
                    </button>
                </div>
            </div>
        </template>
    </div>

    <product-modal
        :show="showCreateModal"
        :loading="loading"
        @close="showCreateModal = false"
        @submit="handleCreateProduct"
    />

    <product-modal
        :show="showEditModal"
        :product="editingProduct"
        :loading="loading"
        @close="showEditModal = false"
        @submit="handleUpdateProduct"
    />

    <!-- Delete Confirmation Modal -->
    <div v-if="showDeleteModal" class="modal-overlay" @click="closeDeleteModal">
        <div class="modal-content" @click.stop>
            <div class="modal-header">
                <h2>Підтвердження видалення</h2>
                <button class="close-btn" @click="closeDeleteModal">
                    <i class="pi pi-times"></i>
                </button>
            </div>

            <div class="modal-body">
                <div class="delete-warning">
                    <i class="pi pi-exclamation-triangle"></i>
                    <p>Ви впевнені, що хочете видалити продукт "<strong>{{ deletingProduct?.name }}</strong>"?</p>
                    <p>Цю дію неможливо скасувати.</p>
                </div>
            </div>

            <div class="modal-footer">
                <button type="button" class="btn-secondary" @click="closeDeleteModal">
                    Скасувати
                </button>
                <button type="button" class="btn-danger" @click="confirmDelete" :disabled="deleteLoading">
                    <i v-if="deleteLoading" class="pi pi-spin pi-spinner"></i>
                    Видалити
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import PageHeader from '@/components/common/page-header.vue'
import StatCard from '@/components/common/stat-card.vue'
import ProductModal from '@/components/common/product-modal.vue'
import { useProductsStore } from '@/stores/products'
import { hasToken, debounce } from '@/utils/common'
import type { Product, ProductCategoryType, CreateProductDto, UpdateProductDto } from '@/types/product.model'

const productsStore = useProductsStore()
const { products, loading, pagination, filters, activeCount, inactiveCount } = storeToRefs(productsStore)

const showCreateModal = ref(false)
const showEditModal = ref(false)
const showDeleteModal = ref(false)
const editingProduct = ref<Product | null>(null)
const deletingProduct = ref<Product | null>(null)
const deleteLoading = ref(false)

const totalPages = computed(() => Math.ceil(pagination.value.total / pagination.value.limit))

const debouncedSearch = debounce(() => {
    productsStore.setPage(1)
    productsStore.fetchProducts()
}, 500)

const handleFilterChange = () => {
    productsStore.setPage(1)
    productsStore.fetchProducts()
}

const changePage = (page: number) => {
    productsStore.setPage(page)
    productsStore.fetchProducts()
}

const handleCreateProduct = async (data: CreateProductDto) => {
    try {
        await productsStore.createProduct(data)
        showCreateModal.value = false
    } catch (error) {
        console.error('Error creating product:', error)
    }
}

const handleEdit = (product: Product) => {
    editingProduct.value = product
    showEditModal.value = true
}

const handleUpdateProduct = async (data: UpdateProductDto) => {
    if (!editingProduct.value) return
    
    try {
        await productsStore.updateProduct(editingProduct.value.id, data)
        showEditModal.value = false
        editingProduct.value = null
    } catch (error) {
        console.error('Error updating product:', error)
    }
}

const handleDelete = (product: Product) => {
    deletingProduct.value = product
    showDeleteModal.value = true
}

const closeDeleteModal = () => {
    showDeleteModal.value = false
    deletingProduct.value = null
}

const confirmDelete = async () => {
    if (!deletingProduct.value) return
    
    try {
        deleteLoading.value = true
        await productsStore.deleteProduct(deletingProduct.value.id)
        closeDeleteModal()
    } catch (error) {
        console.error('Error deleting product:', error)
    } finally {
        deleteLoading.value = false
    }
}

const handleExport = () => {
    console.log('Export products')
}

const getCategoryLabel = (category: ProductCategoryType): string => {
    const labels: Record<ProductCategoryType, string> = {
        vegetables: 'Овочі',
        fruits: 'Фрукти',
        meat: "М'ясо",
        fish: 'Риба',
        dairy: 'Молочні',
        bakery: 'Випічка',
        grains: 'Зернові',
        spices: 'Спеції',
        oils: 'Олії',
        other: 'Інше'
    }
    return labels[category] || category
}

const formatPrice = (price: string | number): string => {
    const numPrice = typeof price === 'string' ? parseFloat(price) : price
    return isNaN(numPrice) ? '0' : numPrice.toFixed(2)
}

onMounted(() => {
    if (hasToken()) {
        productsStore.fetchProducts()
    }
})
</script>

<style scoped>
.products-view {
    padding: 0;
}

.btn-primary, .btn-secondary, .btn-danger {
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

.btn-danger {
    background: #dc2626;
    color: white;
}

.btn-danger:hover:not(:disabled) {
    background: #b91c1c;
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}

.btn-danger:disabled {
    opacity: 0.7;
    cursor: not-allowed;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
    align-items: stretch;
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

.table-container {
    overflow-x: auto;
}

.data-table {
    width: 100%;
    border-collapse: collapse;
}

.data-table thead {
    background: var(--bg-secondary);
}

.data-table th {
    padding: 1rem;
    text-align: left;
    font-weight: 600;
    font-size: 0.875rem;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.data-table td {
    padding: 1rem;
    border-top: 1px solid var(--border-color);
    color: var(--text-primary);
}

.product-cell {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.product-image {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    background: var(--bg-secondary);
    background-size: cover;
    background-position: center;
    flex-shrink: 0;
}

.product-name {
    font-weight: 500;
    color: var(--text-primary);
}

.product-name-en {
    font-size: 0.8125rem;
    color: var(--text-muted);
    margin-top: 0.125rem;
}

.price {
    font-weight: 600;
}

.badge {
    padding: 0.375rem 0.75rem;
    border-radius: 6px;
    font-size: 0.8125rem;
    font-weight: 500;
}

.badge.active {
    background: rgba(16, 185, 129, 0.1);
    color: var(--success-color);
}

.badge.inactive {
    background: rgba(239, 68, 68, 0.1);
    color: var(--error-color);
}

.actions {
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

.loading-state, .error-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 4rem 2rem;
    text-align: center;
}

.loading-state i, .error-state i {
    font-size: 3rem;
    color: var(--text-muted);
    margin-bottom: 1rem;
}

.loading-state p, .error-state p {
    color: var(--text-secondary);
    font-size: 1.125rem;
    margin: 0 0 1.5rem 0;
}

.table-loading {
    display: flex;
    justify-content: center;
    padding: 3rem;
}

.table-loading i {
    font-size: 2rem;
    color: var(--primary-600);
}

/* Delete Modal Styles */
.delete-warning {
    text-align: center;
    padding: 2rem 0;
}

.delete-warning i {
    font-size: 3rem;
    color: #f59e0b;
    margin-bottom: 1rem;
}

.delete-warning p {
    color: var(--text-primary);
    font-size: 1rem;
    margin: 0.5rem 0;
    line-height: 1.5;
}

.delete-warning p:last-child {
    color: var(--text-secondary);
    font-size: 0.875rem;
}

.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 1rem;
}

.modal-content {
    background: var(--bg-card);
    border-radius: 12px;
    max-width: 500px;
    width: 100%;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem;
    border-bottom: 1px solid var(--border-color);
}

.modal-header h2 {
    margin: 0;
    color: var(--text-primary);
    font-size: 1.5rem;
    font-weight: 600;
}

.close-btn {
    background: transparent;
    border: none;
    font-size: 1.25rem;
    color: var(--text-secondary);
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 6px;
    transition: all 0.2s ease;
}

.close-btn:hover {
    background: var(--bg-secondary);
    color: var(--text-primary);
}

.modal-body {
    padding: 1.5rem;
}

.modal-footer {
    display: flex;
    justify-content: flex-end;
    gap: 1rem;
    padding: 1.5rem;
    border-top: 1px solid var(--border-color);
}

.empty-state {
    text-align: center;
    padding: 3rem 2rem;
}

.empty-state i {
    font-size: 3rem;
    color: var(--text-muted);
    display: block;
    margin-bottom: 1rem;
}

.empty-state p {
    color: var(--text-secondary);
    margin: 0;
}

.pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    margin-top: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--border-color);
}

.pagination-btn {
    padding: 0.5rem 0.75rem;
    background: var(--bg-secondary);
    border: 1px solid var(--border-color);
    border-radius: 6px;
    color: var(--text-primary);
    cursor: pointer;
    transition: all 0.2s ease;
}

.pagination-btn:hover:not(:disabled) {
    background: var(--border-color);
    border-color: var(--primary-500);
}

.pagination-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.pagination-info {
    font-size: 0.9375rem;
    color: var(--text-secondary);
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
        flex-direction: column;
    }
}
</style>
