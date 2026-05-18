import { Issue } from '../domain/issue.entity.js'

/**
 * Maps raw API resources to Issue domain entities.
 * @summary Assembler for the Support bounded context.
 * @author Nombre Apellido
 */
export class IssueAssembler {

    /**
     * Convierte un objeto JSON crudo en una entidad Issue.
     * @param {Object} resource - JSON del servidor
     * @returns {Issue}
     */
    static toEntityFromResource(resource) {
        return new Issue({ ...resource })
    }

    /**
     * Convierte la respuesta completa de Axios en lista de Issues.
     * @param {import('axios').AxiosResponse} response
     * @returns {Issue[]}
     */
    static toEntitiesFromResponse(response) {
        if (response.status !== 200) {
            console.error(`${response.status}: ${response.statusText}`)
            return []
        }
        return response.data.map(r => this.toEntityFromResource(r))
    }

    /**
     * Convierte una entidad Issue en objeto listo para enviar al servidor.
     * @param {Issue} entity
     * @returns {Object}
     */
    static toResourceFromEntity(entity) {
        return {
            equipmentId:  entity.equipmentId,
            issueType:    entity.issueType,
            registeredAt: entity.registeredAt,
            status:       entity.status
        }
    }
}