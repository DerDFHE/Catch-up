<script setup>
/**
 * Grid of IssueTypeStats cards with computed analytics.
 * @summary Displays cost and count metrics per issue type.
 * @author Nombre Apellido
 */
import { computed, onMounted }  from 'vue'
import { toRefs }              from 'vue'
import useSupportStore         from '../../application/support.store.js'
import useMaintenanceStore     from '../../../maintenance/application/maintenance.store.js'
import IssueTypeStats          from './issue-type-stats.vue'

const supportStore     = useSupportStore()
const maintenanceStore = useMaintenanceStore()
const { issues, issueTypes } = toRefs(supportStore)
const { equipments }         = toRefs(maintenanceStore)

// Carga datos si aún no están en memoria
onMounted(() => {
  if (!supportStore.issuesLoaded)     supportStore.fetchIssues()
  if (!maintenanceStore.equipmentsLoaded) maintenanceStore.fetchEquipments()
})

/**
 * Suma el costPerHour de los equipos con issues Open de ese tipo.
 * @param {string} type
 * @returns {number}
 */
function getCostPerHour(type) {
  return issues.value
      .filter(i => i.issueType === type && i.isOpen())
      .reduce((sum, i) => {
        const eq = equipments.value.find(e => e.id === i.equipmentId)
        return sum + (eq ? eq.costPerHour : 0)
      }, 0)
}

/**
 * Suma costPerHour * horasTranscurridas de todos los issues Open de ese tipo.
 * @param {string} type
 * @returns {number}
 */
function getAccumulatedCost(type) {
  return issues.value
      .filter(i => i.issueType === type && i.isOpen())
      .reduce((sum, i) => {
        const eq = equipments.value.find(e => e.id === i.equipmentId)
        return sum + (eq ? eq.costPerHour * i.hoursElapsed() : 0)
      }, 0)
}

/**
 * Cuenta todos los issues de ese tipo (Open + Closed).
 * @param {string} type
 * @returns {number}
 */
function getReportedIssues(type) {
  return issues.value.filter(i => i.issueType === type).length
}
</script>

<template>
  <div class="grid">
    <div
        v-for="type in issueTypes"
        :key="type"
        class="col-12 md:col-4"
    >
      <issue-type-stats
          :issue-type="type"
          :cost-per-hour="getCostPerHour(type)"
          :accumulated-cost="getAccumulatedCost(type)"
          :reported-issues="getReportedIssues(type)"
      />
    </div>
  </div>
</template>