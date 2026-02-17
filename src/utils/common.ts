/**
 * Common utility functions
 */

/**
 * Format file size to human readable format
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

/**
 * Check if a file is an image
 */
export const isImageFile = (file: File): boolean => {
  return file.type.startsWith('image/')
}

/**
 * Validate image file
 */
export const validateImageFile = (file: File, maxSizeMB: number = 5): { isValid: boolean; error?: string } => {
  if (!isImageFile(file)) {
    return { isValid: false, error: 'Будь ласка, виберіть зображення' }
  }
  
  const maxSizeBytes = maxSizeMB * 1024 * 1024
  if (file.size > maxSizeBytes) {
    return { isValid: false, error: `Розмір файлу не повинен перевищувати ${maxSizeMB}MB` }
  }
  
  return { isValid: true }
}

/**
 * Debounce function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: number | undefined
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

/**
 * Check if user is authenticated
 */
export const hasToken = (): boolean => {
  return localStorage.getItem('auth_token') !== null
}

/**
 * Get auth token
 */
export const getAuthToken = (): string | null => {
  return localStorage.getItem('auth_token')
}

/**
 * Clear auth token
 */
export const clearAuthToken = (): void => {
  localStorage.removeItem('auth_token')
}

/**
 * Format currency
 */
export const formatCurrency = (amount: number, currency: string = 'грн'): string => {
  return `${amount.toFixed(2)} ${currency}`
}

/**
 * Truncate text
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}
