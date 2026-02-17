<template>
    <div class="login-container">
        <div class="login-card">
            <div class="login-header">
                <h1>Login</h1>
                <p>Sign in to your account</p>
            </div>
            
            <form @submit.prevent="handleLogin" class="login-form">
                <div class="form-group">
                    <label for="email">Email</label>
                    <InputText 
                        id="email"
                        v-model="form.email" 
                        :class="{ 'p-invalid': errors.email }"
                        placeholder="Enter your email"
                        class="w-full"
                    />
                    <small v-if="errors.email" class="p-error">{{ errors.email }}</small>
                </div>
                
                <div class="form-group">
                    <label for="password">Password</label>
                    <Password 
                        id="password"
                        v-model="form.password" 
                        :class="{ 'p-invalid': errors.password }"
                        placeholder="Enter your password"
                        :feedback="false"
                        class="w-full"
                    />
                    <small v-if="errors.password" class="p-error">{{ errors.password }}</small>
                </div>
                
                <div class="form-actions">
                    <Button 
                        type="submit" 
                        label="Login" 
                        :loading="loading"
                        class="w-full"
                    />
                </div>
            </form>
            
    
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
    email: '',
    password: ''
})

const errors = reactive({
    email: '',
    password: ''
})

const loading = computed(() => authStore.isLoading)

const validateForm = () => {
    let isValid = true
    
    errors.email = ''
    errors.password = ''
    
    if (!form.email) {
        errors.email = 'Email is required'
        isValid = false
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        errors.email = 'Please enter a valid email'
        isValid = false
    }
    
    if (!form.password) {
        errors.password = 'Password is required'
        isValid = false
    } else if (form.password.length < 6) {
        errors.password = 'Password must be at least 6 characters'
        isValid = false
    }
    
    return isValid
}

const handleLogin = async () => {
    if (!validateForm()) {
        return
    }
    
    try {
        await authStore.login({
            email: form.email,
            password: form.password
        })
        
        form.email = ''
        form.password = ''
        
        router.push('/dashboard')
    } catch (error) {
        console.error('Login failed:', error)
    }
}

</script>

<style lang="scss" scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 1rem;

  .login-card {
    width: 100%;
    min-width: 400px;
    max-width: 600px;
    background: var(--bg-card);
    border-radius: 8px;
    padding: 2rem;

    .login-header {
      text-align: center;
      margin-bottom: 2rem;

      h1 {
        font-size: 1.5rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
        color: var(--text-primary);
      }

      p {
        color: var(--text-muted);
        font-size: 0.875rem;
      }
    }

    .login-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      
      .form-group {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        
        label {
          color: var(--text-secondary);
          font-size: 0.875rem;
          font-weight: 500;
        }
        
        .w-full {
          width: 100%;
        }
      }
    }

    .login-footer {
      margin-top: 1.5rem;
      text-align: center;
      
      .token-status {
        margin-top: 1rem;
        color: var(--success-color);
        font-size: 0.875rem;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
      }
    }
  }
}

/* PrimeVue component overrides */
:deep(.p-inputtext) {
  background-color: var(--bg-input);
  border-color: var(--border-color);
  color: var(--text-primary);
  width: 100%;
  
  &:focus {
    border-color: var(--primary-500);
    box-shadow: 0 0 0 1px var(--primary-500);
  }
  
  &.p-invalid {
    border-color: var(--error-color);
  }
  
  &::placeholder {
    color: var(--text-muted);
  }
}

:deep(.p-password) {
  width: 100%;
  
  .p-password-input {
    background-color: var(--bg-input);
    border-color: var(--border-color);
    color: var(--text-primary);
    width: 100%;
    
    &:focus {
      border-color: var(--primary-500);
      box-shadow: 0 0 0 1px var(--primary-500);
    }
    
    &.p-invalid {
      border-color: var(--error-color);
    }
    
    &::placeholder {
      color: var(--text-muted);
    }
  }
}

:deep(.p-button) {
  background: var(--primary-600);
  border: 1px solid var(--primary-600);
  color: white;
  
  &:hover {
    background: var(--primary-700);
    border-color: var(--primary-700);
  }
  
  &.p-button-secondary {
    background: transparent;
    border: 1px solid var(--primary-600);
    color: var(--primary-400);
    
    &:hover {
      background: var(--primary-900);
      border-color: var(--primary-500);
      color: var(--primary-300);
    }
  }
}

.p-error {
  display: block;
  margin-top: 0.25rem;
  font-size: 0.75rem;
  color: var(--error-color);
}
</style>