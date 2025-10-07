<template>
  <div class="operation-list">
    <h2>Operaciones guardadas</h2>

    <div v-if="operations.length === 0" class="empty">
      No hay operaciones guardadas.
    </div>

    <ul v-else>
      <li v-for="op in operations" :key="op.id" class="operation-item">
        <div class="details">
          <p class="title">{{ op.title }}</p>
          <p>Tipo: {{ op.type }}</p>
          <p>Fecha: {{ op.date }}</p>
        </div>
        <button @click="remove(op.id)" class="delete-btn">Eliminar</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getOperations, deleteOperation } from '@/application/operation.service.js'

const operations = ref([])

function load() {
  operations.value = getOperations()
}

function remove(id) {
  deleteOperation(id)
  load()
}

onMounted(load)
defineExpose({ load })
</script>

<style scoped>
.operation-list {
  margin-top: 2rem;
}

.operation-list h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.empty {
  color: #6b7280;
  font-style: italic;
}

ul {
  list-style: none;
  padding: 0;
}

.operation-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  padding: 1rem;
  background: #f9fafb;
  transition: background 0.2s ease;
}

.operation-item:hover {
  background: #f3f4f6;
}

.details {
  display: flex;
  flex-direction: column;
}

.title {
  font-weight: 600;
  font-size: 1.1rem;
}

.delete-btn {
  background-color: #dc2626;
  color: white;
  border: none;
  padding: 0.5rem 0.9rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.delete-btn:hover {
  background-color: #b91c1c;
}
</style>