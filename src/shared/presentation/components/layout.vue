<script setup>
import { useI18n } from 'vue-i18n'
import LanguageSwitcher from './language-switcher.vue'
import FooterContent from './footer.vue'

const { t } = useI18n()
//const logoUrl = import.meta.env.VITE_CLEARBIT_LOGO_URL

const menuItems = [
  { label: 'nav.home',      to: '/home' },
  { label: 'nav.new-issue', to: '/support/issues/new' }
]
</script>

<template>
  <pv-toast />
  <pv-confirm-dialog />

  <div class="layout-wrapper">
    <!-- TOOLBAR -->
    <pv-toolbar class="bg-primary shadow-1">

      <template #start>
        <img
            :src=`${logoUrl}/merck.com`
            alt="Merck logo"
            height="32"
            class="mr-2"
        />
        <span class="font-semibold text-white">
          Merck Plant Continuity Platform
        </span>
      </template>

      <template #center>
        <div class="flex gap-2">
          <pv-button
              v-for="item in menuItems"
              :key="item.label"
              as-child
              v-slot="slotProps"
          >
            <router-link
                :to="item.to"
                :class="slotProps['class']"
            >
              {{ t(item.label) }}
            </router-link>
          </pv-button>
        </div>
      </template>

      <template #end>
        <language-switcher />
      </template>

    </pv-toolbar>

    <!-- CONTENIDO DE CADA VISTA -->
    <div class="main-content p-4">
      <router-view />
    </div>

    <!-- FOOTER -->
    <footer-content />
  </div>
</template>

<style scoped>
.layout-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.main-content {
  flex: 1;
}
</style>