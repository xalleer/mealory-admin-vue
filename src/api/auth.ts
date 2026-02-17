import { apiService } from "@/services/api"
import type { LoginBody, LoginResponse } from "@/types/auth.model"

const authApi = {
    login: async (body: LoginBody) => {
        const response = await apiService.post<LoginResponse>('/auth/login', body)
        return response.data
    },
    logout: async () => {
        const response = await apiService.post('/auth/logout')
        return response.data
    }
}

export default authApi
