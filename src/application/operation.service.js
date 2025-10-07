import { Operation } from '@/domain/operation.entity.js'
import { OperationRepository } from '@/infrastructure/localstorage-operation.repository.js'
import { generateUUID } from '@/shared-kernel/uuid.js'

export function createOperation({ title, type, date }) {
    const operation = new Operation({
        id: generateUUID(),
        title,
        type,
        date
    })
    OperationRepository.save(operation)
}

export function getOperations() {
    return OperationRepository.getAll()
}

export function deleteOperation(id) {
    OperationRepository.delete(id)
}