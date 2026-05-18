import { defineStore }    from 'pinia'
import { ref, computed }  from 'vue'
import { SupportApi }     from '../infrastructure/support-api.js'
import { IssueAssembler } from '../infrastructure/issue.assembler.js'

const supportApi = new SupportApi()

/**
 * Reactive store for the Support bounded context.
 * @summary Manages issue state and analytics computations.
 * @author Nombre Apellido
 */
const useSupportStore = defineStore('support', () => {

    // ── State ──────────────────────────────────────────
    const issues       = ref([])
    const issuesLoaded = ref(false)
    const errors       = ref([])

    // ── Computed (selectores derivados) ────────────────

    /** Issues con status Open solamente */
    const openIssues = computed(() =>
        issues.value.filter(i => i.isOpen())
    )

    /** Issues con status Closed solamente */
    const closedIssues = computed(() =>
        issues.value.filter(i => i.isClosed())
    )

    /** Lista de IssueTypes únicos presentes en la data */
    const issueTypes = computed(() =>
        ['NoOperation', 'SlowOperation', 'WrongOperation']
    )

    // ── Actions ────────────────────────────────────────

    /**
     * Carga todos los issues desde el servidor.
     * @returns {void}
     */
    function fetchIssues() {
        supportApi.getIssues()
            .then(response => {
                issues.value  = IssueAssembler.toEntitiesFromResponse(response)
                issuesLoaded.value = true
            })
            .catch(error => errors.value.push(error))
    }

    /**
     * Crea un issue nuevo y lo agrega al estado local.
     * Recibe la entidad Issue ya construida.
     * @param {Issue} issue
     * @returns {Promise}
     */
    function addIssue(issue) {
        const resource = IssueAssembler.toResourceFromEntity(issue)
        return supportApi.createIssue(resource)
            .then(response => {
                const newIssue = IssueAssembler.toEntityFromResource(response.data)
                issues.value.push(newIssue)
                return newIssue // lo retorna para que el form pueda usarlo
            })
            .catch(error => errors.value.push(error))
    }

    /**
     * Verifica si ya existe un issue para ese equipo en el día de hoy.
     * Regla del examen: máximo 1 issue por equipo por día.
     * @param {number} equipmentId
     * @returns {boolean}
     */
    function hasIssueToday(equipmentId) {
        const today = new Date().toISOString().slice(0, 10) // 'YYYY-MM-DD'
        return issues.value.some(i =>
            i.equipmentId === equipmentId &&
            i.registeredAt.slice(0, 10) === today
        )
    }

    return {
        issues, issuesLoaded, errors,
        openIssues, closedIssues, issueTypes,
        fetchIssues, addIssue, hasIssueToday
    }
})

export default useSupportStore