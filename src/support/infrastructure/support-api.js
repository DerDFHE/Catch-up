
import { BaseApi }      from '../../shared/infrastructure/base-api.js'
import { BaseEndpoint } from '../../shared/infrastructure/base-endpoint.js'

const issuesPath = import.meta.env.VITE_ISSUES_ENDPOINT_PATH

/**
 * Infrastructure gateway for the Support bounded context.
 * @summary Handles HTTP communication for issues.
 * @author Nombre Apellido
 */
export class SupportApi extends BaseApi {
    #issuesEndpoint

    constructor() {
        super()
        this.#issuesEndpoint = new BaseEndpoint(this, issuesPath)
    }

    /** @returns {Promise} todos los issues */
    getIssues()        { return this.#issuesEndpoint.getAll() }

    /** @returns {Promise} un issue por id */
    getIssueById(id)   { return this.#issuesEndpoint.getById(id) }

    /** @returns {Promise} crea un issue nuevo */
    createIssue(data)  { return this.#issuesEndpoint.create(data) }
}