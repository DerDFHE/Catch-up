<script setup>
import { useI18n } from 'vue-i18n'
// Aquí luego importarás los componentes de analytics
// import IssueAnalytics from '../../support/presentation/components/issue-analytics.vue'
// import NextServiceOrder from '../../maintenance/presentation/components/next-service-order.vue'

const { t } = useI18n()
</script>

<template>
  <div class="p-4">
    <h1 class="text-3xl font-semibold mb-2">{{ t('home.title') }}</h1>
    <p class="text-secondary mb-5">{{ t('home.subtitle') }}</p>

    <!-- Sección Issue Analytics -->
    <section class="mb-5">
      <h2 class="text-xl mb-3">{{ t('home.issue-analytics') }}</h2>
      <!-- <issue-analytics /> va aquí -->
    </section>

    <!-- Sección Next Service Order -->
    <section>
      <h2 class="text-xl mb-3">{{ t('home.next-service-order') }}</h2>
      <!-- <next-service-order /> va aquí -->
    </section>
  </div>
</template>