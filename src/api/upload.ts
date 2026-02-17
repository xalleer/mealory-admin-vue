import axios from 'axios'

export interface UploadResponse {
  url: string
}

class UploadApi {
  private baseURL: string

  constructor() {
    this.baseURL = import.meta.env.VITE_API_URL || 'https://dev.kitchen-os.online'
  }

  private getAuthHeaders() {
    const token = localStorage.getItem('auth_token')
    return token ? { 'Authorization': `Bearer ${token}` } : {}
  }

  async uploadImage(file: File, type: 'products' | 'users' | 'avatars' = 'products'): Promise<UploadResponse> {
    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await axios.post<UploadResponse>(
        `${this.baseURL}/uploads/temp?type=${type}`, 
        formData, 
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            ...this.getAuthHeaders()
          },
          timeout: 30000, // 30 seconds timeout
        }
      )

      return response.data
    } catch (error: any) {
      if (error.response?.status === 413) {
        throw new Error('Файл занадто великий. Максимальний розмір: 5MB')
      } else if (error.response?.status === 415) {
        throw new Error('Непідтримуваний формат файлу')
      } else if (error.response?.status === 401) {
        throw new Error('Необхідна авторизація')
      } else if (error.code === 'ECONNABORTED') {
        throw new Error('Час завантаження вийшов. Спробуйте ще раз')
      } else {
        throw new Error('Помилка завантаження файлу. Спробуйте ще раз')
      }
    }
  }

  async uploadProductImage(file: File): Promise<UploadResponse> {
    return this.uploadImage(file, 'products')
  }

  async uploadUserImage(file: File): Promise<UploadResponse> {
    return this.uploadImage(file, 'users')
  }

  async uploadAvatar(file: File): Promise<UploadResponse> {
    return this.uploadImage(file, 'avatars')
  }

  async deleteImage(imageUrl: string): Promise<void> {
    try {
      // Extract filename from URL
      const filename = imageUrl.split('/').pop()
      if (filename) {
        await axios.delete(`${this.baseURL}/uploads/temp/${filename}`, {
          headers: this.getAuthHeaders()
        })
      }
    } catch (error) {
      console.error('Error deleting image:', error)
      // Don't throw error for delete operations to avoid blocking UI
    }
  }
}

const uploadApi = new UploadApi()
export default uploadApi
