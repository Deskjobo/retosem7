<template>
  <form @submit.prevent="handleSubmit" class="operation-form">
    <div>
      <label for="title">Título de operación</label>
      <input id="title" v-model="title" required />
    </div>

    <div>
      <label for="type">Tipo de operación</label>
      <input id="type" v-model="type" required />
    </div>

    <div>
      <label for="date">Fecha de operación</label>
      <input id="date" type="date" v-model="date" required />
    </div>

    <button type="submit">Crear</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import { createOperation } from '@/application/operation.service.js'

const emit = defineEmits(['created'])
const title = ref('')
const type = ref('')
const date = ref('')

function handleSubmit() {
  createOperation({ title: title.value, type: type.value, date: date.value })
  emit('created')
  title.value = ''
  type.value = ''
  date.value = ''
}
</script>

<style scoped>
.operation-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  border: 1px solid #ccc;
  border-radius: 8px;
}

.operation-form label {
  display: block;
  font-weight: bold;
  margin-bottom: 0.25rem;
}

.operation-form input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #aaa;
  border-radius: 4px;
}

.operation-form button {
  background-color: #2563eb;
  color: #fff;
  padding: 0.6rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.operation-form button:hover {
  background-color: #1e40af;
}
</style>