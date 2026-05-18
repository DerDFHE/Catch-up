<script setup>
import {useI18n} from "vue-i18n";
const { t } = useI18n()
</script>

<template>
  <div class="bg-primary-800 text-white p-3 text-center">
    <p class="m-0">Copyright &copy; 2025 Merck. All rights reserved.</p>
    <p class="m-0 mt-1">{{ t('footer.developed-by') }} Diego Herrera </p>
  </div>
</template>