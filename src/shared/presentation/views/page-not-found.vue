<script setup>
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const unavailableRoute = router.currentRoute.value.fullPath
const { t } = useI18n()
</script>

<template>
  <div class="flex flex-column align-items-center justify-content-center p-6">
    <i class="pi pi-exclamation-circle text-6xl text-primary mb-4" aria-hidden="true" />
    <h1 class="text-3xl mb-2">{{ t('page-not-found.title') }}</h1>
    <p class="text-secondary mb-4">
      {{ t('page-not-found.message', { route: unavailableRoute }) }}
    </p>
    <pv-button
        :label="t('page-not-found.go-home')"
        icon="pi pi-home"
        @click="router.push('/home')"
        aria-label="Return to home page"
    />
  </div>
</template>