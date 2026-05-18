/**
 * Represents a reported equipment issue.
 * @summary Issue entity for the Support bounded context.
 * @author Nombre Apellido
 */
export class Issue {

    /**
     * @param {Object} params
     * @param {number|null}  params.id
     * @param {number}       params.equipmentId
     * @param {string}       params.issueType     - 'NoOperation' | 'SlowOperation' | 'WrongOperation'
     * @param {string}       params.registeredAt  - ISO date string
     * @param {string}       params.status        - 'Open' | 'Closed'
     */
    constructor({ id = null, equipmentId = null, issueType = '',
                    registeredAt = '', status = '' }) {
        this.id           = id
        this.equipmentId  = equipmentId
        this.issueType    = issueType
        this.registeredAt = registeredAt
        this.status       = status
    }

    /** @returns {boolean} true si el issue aún no fue resuelto */
    isOpen()   { return this.status === 'Open' }

    /** @returns {boolean} true si el issue ya fue cerrado */
    isClosed() { return this.status === 'Closed' }

    /**
     * Calcula las horas transcurridas desde que se registró el issue hasta ahora.
     * @returns {number} horas transcurridas (entero)
     */
    hoursElapsed() {
        const now  = new Date()
        const from = new Date(this.registeredAt)
        return Math.round((now - from) / (1000 * 60 * 60))
    }
}