<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AuthLayout from './layouts/auth-layout.vue'
import DefaultLayout from './layouts/default.vue'

const route = useRoute()

const layouts = {
  auth: AuthLayout,
  default: DefaultLayout,
}

const currentLayout = computed(() => {
  if (!route.meta?.layout) return DefaultLayout
  const layoutName = route.meta.layout as keyof typeof layouts
  return layouts[layoutName] || DefaultLayout
})
</script>

<template>
  <component :is="currentLayout">
    <router-view />
  </component>
</template>
