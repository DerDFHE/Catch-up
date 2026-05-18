<script setup>
/**
 * Card that displays analytics for a single issue type.
 * @summary Shows cost per hour, accumulated cost and reported issues.
 * @author Nombre Apellido
 */
defineProps({
  issueType:       { type: String,  required: true },
  costPerHour:     { type: Number,  required: true },
  accumulatedCost: { type: Number,  required: true },
  reportedIssues:  { type: Number,  required: true }
})
</script>

<template>
  <pv-card class="h-full">

    <!-- HEADER: nombre del tipo de issue -->
    <template #title>
      <span class="text-primary font-semibold">
        {{ issueType }}
      </span>
    </template>

    <!-- CONTENT: los dos indicadores -->
    <template #content>
      <div class="flex flex-column gap-3">

        <div aria-label="Cost per hour indicator">
          <p class="text-secondary text-sm m-0">Cost Per Hour</p>
          <p class="text-2xl font-semibold m-0">
            ${{ costPerHour.toLocaleString() }}
          </p>
        </div>

        <div aria-label="Accumulated cost indicator">
          <p class="text-secondary text-sm m-0">Accumulated Cost</p>
          <p class="text-2xl font-semibold m-0">
            ${{ accumulatedCost.toFixed(2) }}
          </p>
        </div>

      </div>
    </template>

    <!-- FOOTER: cantidad de issues reportados -->
    <template #footer>
      <div class="flex align-items-center gap-2">
        <i class="pi pi-flag text-secondary" aria-hidden="true" />
        <span class="text-secondary text-sm">Reported Issues:</span>
        <span class="font-semibold">{{ reportedIssues }}</span>
      </div>
    </template>

  </pv-card>
</template>