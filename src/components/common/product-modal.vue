<template>
    <div v-if="show" class="modal-overlay" @click="handleClose">
        <div class="modal-content" @click.stop>
            <div class="modal-header">
                <h2>{{ isEdit ? 'Редагувати продукт' : 'Новий продукт' }}</h2>
                <button class="close-btn" @click="handleClose">
                    <i class="pi pi-times"></i>
                </button>
            </div>

            <form @submit.prevent="handleSubmit" class="modal-body">
                <div class="form-grid">
                    <div class="form-group">
                        <label for="name">Назва продукту *</label>
                        <input 
                            id="name"
                            v-model="formData.name" 
                            type="text" 
                            required
                            placeholder="Введіть назву продукту"
                        >
                    </div>

                    <div class="form-group">
                        <label for="nameEn">Назва англійською</label>
                        <input 
                            id="nameEn"
                            v-model="formData.nameEn" 
                            type="text" 
                            placeholder="Product name in English"
                        >
                    </div>

                    <div class="form-group">
                        <label for="category">Категорія *</label>
                        <select id="category" v-model="formData.category" required>
                            <option value="">Оберіть категорію</option>
                            <option value="vegetables">Овочі</option>
                            <option value="fruits">Фрукти</option>
                            <option value="meat">М'ясо</option>
                            <option value="fish">Риба</option>
                            <option value="dairy">Молочні продукти</option>
                            <option value="bakery">Випічка</option>
                            <option value="grains">Зернові</option>
                            <option value="spices">Спеції</option>
                            <option value="oils">Олії</option>
                            <option value="other">Інше</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="averagePrice">Середня ціна (грн) *</label>
                        <input 
                            id="averagePrice"
                            v-model.number="formData.averagePrice" 
                            type="number" 
                            step="0.01"
                            min="0"
                            required
                            placeholder="0.00"
                        >
                    </div>

                    <div class="form-group">
                        <label for="baseUnit">Базова одиниця *</label>
                        <select id="baseUnit" v-model="formData.baseUnit" required>
                            <option value="">Оберіть одиницю</option>
                            <option value="kg">Кілограм (кг)</option>
                            <option value="g">Грам (г)</option>
                            <option value="l">Літр (л)</option>
                            <option value="ml">Мілілітр (мл)</option>
                            <option value="pcs">Штуки (шт)</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="standardPackaging">Стандартна упаковка</label>
                        <input 
                            id="standardPackaging"
                            v-model.number="formData.standardPackaging" 
                            type="number" 
                            step="0.01"
                            min="0"
                            placeholder="Наприклад: 1, 0.5, 100"
                        >
                    </div>

                    <div class="form-group">
                        <label for="imageUrl">URL зображення</label>
                        <div class="image-upload-section">
                            <div class="image-upload-area" @click="triggerFileInput" @drop="handleDrop" @dragover.prevent @dragenter.prevent>
                                <div v-if="uploadLoading" class="upload-loading">
                                    <i class="pi pi-spin pi-spinner"></i>
                                    <p>Завантаження...</p>
                                </div>
                                <div v-else-if="!imagePreview && !formData.imageUrl" class="upload-placeholder">
                                    <i class="pi pi-upload"></i>
                                    <p>Клікніть або перетягніть зображення сюди</p>
                                    <span>Підтримуються формати: JPG, PNG, GIF (макс. 5MB)</span>
                                </div>
                                <div v-else class="image-preview-container">
                                    <img :src="imagePreview || formData.imageUrl" alt="Preview" class="image-preview" />
                                    <button type="button" class="remove-image-btn" @click.stop="removeImage">
                                        <i class="pi pi-times"></i>
                                    </button>
                                </div>
                            </div>
                            <input 
                                ref="fileInput"
                                type="file" 
                                accept="image/*" 
                                @change="handleFileSelect"
                                style="display: none"
                            >
                            <div class="image-url-input">
                                <input 
                                    id="imageUrl"
                                    v-model="formData.imageUrl" 
                                    type="url" 
                                    placeholder="Або введіть URL зображення"
                                >
                            </div>
                        </div>
                    </div>
                </div>

                <div class="form-section">
                    <h3>Харчова цінність (на 100г)</h3>
                    <div class="form-grid">
                        <div class="form-group">
                            <label for="calories">Калорії (ккал)</label>
                            <input 
                                id="calories"
                                v-model.number="formData.calories" 
                                type="number" 
                                min="0"
                                placeholder="0"
                            >
                        </div>

                        <div class="form-group">
                            <label for="protein">Білки (г)</label>
                            <input 
                                id="protein"
                                v-model.number="formData.protein" 
                                type="number" 
                                step="0.1"
                                min="0"
                                placeholder="0.0"
                            >
                        </div>

                        <div class="form-group">
                            <label for="fats">Жири (г)</label>
                            <input 
                                id="fats"
                                v-model.number="formData.fats" 
                                type="number" 
                                step="0.1"
                                min="0"
                                placeholder="0.0"
                            >
                        </div>

                        <div class="form-group">
                            <label for="carbs">Вуглеводи (г)</label>
                            <input 
                                id="carbs"
                                v-model.number="formData.carbs" 
                                type="number" 
                                step="0.1"
                                min="0"
                                placeholder="0.0"
                            >
                        </div>
                    </div>
                </div>

                <div class="form-section">
                    <h3>Алергени</h3>
                    <div class="allergens-grid">
                        <label class="checkbox-label">
                            <input type="checkbox" :checked="formData.allergens.includes('wheat')" @change="toggleAllergen('wheat')">
                            <span>Пшениця (глютен)</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" :checked="formData.allergens.includes('dairy')" @change="toggleAllergen('dairy')">
                            <span>Молочні продукти</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" :checked="formData.allergens.includes('eggs')" @change="toggleAllergen('eggs')">
                            <span>Яйця</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" :checked="formData.allergens.includes('tree_nuts')" @change="toggleAllergen('tree_nuts')">
                            <span>Горіхи</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" :checked="formData.allergens.includes('peanuts')" @change="toggleAllergen('peanuts')">
                            <span>Арахіс</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" :checked="formData.allergens.includes('soy')" @change="toggleAllergen('soy')">
                            <span>Соя</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" :checked="formData.allergens.includes('fish')" @change="toggleAllergen('fish')">
                            <span>Риба</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" :checked="formData.allergens.includes('shellfish')" @change="toggleAllergen('shellfish')">
                            <span>Молюски</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" :checked="formData.allergens.includes('sesame')" @change="toggleAllergen('sesame')">
                            <span>Кунжут</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" :checked="formData.allergens.includes('mustard')" @change="toggleAllergen('mustard')">
                            <span>Гірчиця</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" :checked="formData.allergens.includes('celery')" @change="toggleAllergen('celery')">
                            <span>Селера</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" :checked="formData.allergens.includes('lupin')" @change="toggleAllergen('lupin')">
                            <span>Люпин</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" :checked="formData.allergens.includes('sulfites')" @change="toggleAllergen('sulfites')">
                            <span>Сульфіти</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" :checked="formData.allergens.includes('meat')" @change="toggleAllergen('meat')">
                            <span>М'ясо</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" :checked="formData.allergens.includes('poultry')" @change="toggleAllergen('poultry')">
                            <span>Птиця</span>
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" :checked="formData.allergens.includes('honey')" @change="toggleAllergen('honey')">
                            <span>Мед</span>
                        </label>
                    </div>
                </div>

                <div class="modal-footer">
                    <button type="button" class="btn-secondary" @click="handleClose">
                        Скасувати
                    </button>
                    <button type="submit" class="btn-primary" :disabled="loading">
                        <i v-if="loading" class="pi pi-spin pi-spinner"></i>
                        {{ isEdit ? 'Зберегти зміни' : 'Створити продукт' }}
                    </button>
                </div>
            </form>
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive, watch, ref } from 'vue'
import type { CreateProductDto, ProductCategoryType, MeasurementUnit, AllergenType } from '@/types/product.model'
import uploadApi from '@/api/upload'
import { validateImageFile } from '@/utils/common'

interface Props {
    show: boolean
    product?: any
    loading?: boolean
}

interface Emits {
    (e: 'close'): void
    (e: 'submit', data: CreateProductDto): void
}

const props = withDefaults(defineProps<Props>(), {
    loading: false
})

const emit = defineEmits<Emits>()

const isEdit = !!props.product
const fileInput = ref<HTMLInputElement>()
const imagePreview = ref<string>()
const uploadLoading = ref(false)

const formData = reactive<CreateProductDto>({
    name: '',
    nameEn: '',
    category: 'other' as ProductCategoryType,
    averagePrice: 0,
    baseUnit: 'kg' as MeasurementUnit,
    standardPackaging: undefined,
    calories: undefined,
    protein: undefined,
    fats: undefined,
    carbs: undefined,
    allergens: [],
    imageUrl: undefined
})

const triggerFileInput = () => {
    fileInput.value?.click()
}

const handleFileSelect = async (event: Event) => {
    const target = event.target as HTMLInputElement
    const file = target.files?.[0]
    
    if (file) {
        await uploadImage(file)
    }
}

const handleDrop = async (event: DragEvent) => {
    event.preventDefault()
    const file = event.dataTransfer?.files[0]
    
    if (file && file.type.startsWith('image/')) {
        await uploadImage(file)
    }
}

const uploadImage = async (file: File) => {
    // Validate file
    const validation = validateImageFile(file, 5)
    if (!validation.isValid) {
        alert(validation.error)
        return
    }
    
    uploadLoading.value = true
    
    try {
        // Create preview
        imagePreview.value = URL.createObjectURL(file)
        
        // Upload to temp server using the API
        const result = await uploadApi.uploadProductImage(file)
        formData.imageUrl = result.url
        
    } catch (error: any) {
        console.error('Upload error:', error)
        alert(error.message || 'Помилка завантаження зображення. Спробуйте ще раз.')
        imagePreview.value = undefined
    } finally {
        uploadLoading.value = false
    }
}

const removeImage = () => {
    imagePreview.value = undefined
    formData.imageUrl = undefined
    if (fileInput.value) {
        fileInput.value.value = ''
    }
}

const toggleAllergen = (allergen: AllergenType) => {
    const index = formData.allergens.indexOf(allergen)
    if (index > -1) {
        formData.allergens.splice(index, 1)
    } else {
        formData.allergens.push(allergen)
    }
}

const resetForm = () => {
    formData.name = ''
    formData.nameEn = ''
    formData.category = 'other' as ProductCategoryType
    formData.averagePrice = 0
    formData.baseUnit = 'kg' as MeasurementUnit
    formData.standardPackaging = undefined
    formData.calories = undefined
    formData.protein = undefined
    formData.fats = undefined
    formData.carbs = undefined
    formData.allergens = []
    formData.imageUrl = undefined
    imagePreview.value = undefined
    uploadLoading.value = false
}

const handleClose = () => {
    resetForm()
    emit('close')
}

const handleSubmit = () => {
    // Filter out backend-generated fields when editing
    const submitData = { ...formData }
    
    // Remove fields that shouldn't be sent to backend
    delete (submitData as any).id
    delete (submitData as any).priceHistory
    delete (submitData as any).isActive
    delete (submitData as any).createdAt
    delete (submitData as any).updatedAt
    
    emit('submit', submitData)
}

watch(() => props.show, (newShow) => {
    if (newShow) {
        if (props.product) {
            Object.assign(formData, props.product)
            if (props.product.imageUrl) {
                imagePreview.value = props.product.imageUrl
            }
        } else {
            resetForm()
        }
    }
})
</script>

<style scoped>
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
    max-width: 800px;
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

.form-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;
    margin-bottom: 2rem;
}

.form-group {
    display: flex;
    flex-direction: column;
}

.form-group label {
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: var(--text-primary);
    font-size: 0.875rem;
}

.form-group input,
.form-group select {
    padding: 0.75rem;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: var(--bg-primary);
    color: var(--text-primary);
    font-size: 0.9375rem;
    transition: all 0.2s ease;
}

.form-group input:focus,
.form-group select:focus {
    outline: none;
    border-color: var(--primary-500);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.form-section {
    margin-bottom: 2rem;
}

.form-section h3 {
    margin: 0 0 1rem 0;
    color: var(--text-primary);
    font-size: 1.125rem;
    font-weight: 600;
}

.allergens-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 0.75rem;
}

.checkbox-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    color: var(--text-primary);
    font-size: 0.9375rem;
}

.checkbox-label input[type="checkbox"] {
    width: 1rem;
    height: 1rem;
    accent-color: var(--primary-600);
}

.modal-footer {
    display: flex;
    justify-content: flex-end;
    gap: 1rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--border-color);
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

.btn-primary:hover:not(:disabled) {
    background: var(--primary-700);
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}

.btn-primary:disabled {
    opacity: 0.7;
    cursor: not-allowed;
}

.btn-secondary {
    background: var(--bg-secondary);
    color: var(--text-primary);
}

.btn-secondary:hover {
    background: var(--border-color);
}

.image-upload-section {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.image-upload-area {
    border: 2px dashed var(--border-color);
    border-radius: 12px;
    padding: 2rem;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s ease;
    background: var(--bg-secondary);
    position: relative;
    min-height: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.image-upload-area:hover {
    border-color: var(--primary-500);
    background: var(--bg-primary);
}

.upload-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    color: var(--text-muted);
}

.upload-loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    color: var(--primary-600);
}

.upload-loading i {
    font-size: 2rem;
}

.upload-loading p {
    font-weight: 500;
    margin: 0;
}

.upload-placeholder i {
    font-size: 3rem;
    color: var(--primary-400);
}

.upload-placeholder p {
    font-weight: 500;
    color: var(--text-secondary);
    margin: 0;
}

.upload-placeholder span {
    font-size: 0.875rem;
    color: var(--text-muted);
}

.image-preview-container {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.image-preview {
    max-width: 100%;
    max-height: 180px;
    border-radius: 8px;
    object-fit: cover;
    box-shadow: var(--shadow-md);
}

.remove-image-btn {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    background: rgba(239, 68, 68, 0.9);
    color: white;
    border: none;
    border-radius: 50%;
    width: 2rem;
    height: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
    backdrop-filter: blur(4px);
}

.remove-image-btn:hover {
    background: rgba(220, 38, 38, 0.9);
    transform: scale(1.1);
}

.image-url-input {
    margin-top: 0.5rem;
}

.image-url-input input {
    width: 100%;
}

@media (max-width: 768px) {
    .modal-content {
        margin: 1rem;
        max-height: calc(100vh - 2rem);
    }
    
    .form-grid {
        grid-template-columns: 1fr;
    }
    
    .allergens-grid {
        grid-template-columns: 1fr;
    }
    
    .modal-footer {
        flex-direction: column;
    }
    
    .btn-primary, .btn-secondary {
        width: 100%;
        justify-content: center;
    }
}
</style>
