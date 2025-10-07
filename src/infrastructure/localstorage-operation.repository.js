const STORAGE_KEY = 'operations'

export const OperationRepository = {
    save(operation) {
        const operations = this.getAll()
        operations.push(operation)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(operations))
    },

    getAll() {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    },

    delete(id) {
        const updated = this.getAll().filter(op => op.id !== id)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    }
}