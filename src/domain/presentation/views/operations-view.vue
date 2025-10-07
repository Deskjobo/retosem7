<template>
  <div class="operations-view">
    <h1 class="title">Gestor de Operaciones</h1>

    <operation-form @created="refreshList" />
    <operation-list ref="list" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import OperationForm from '@/domain/presentation/components/operation-form.vue'
import OperationList from '@/domain/presentation/components/operation-list.vue'

const list = ref(null)

function refreshList() {
  list.value.load()
}
</script>

<style scoped>
.operations-view {
  max-width: 600px;
  margin: 2rem auto;
  padding: 2rem;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
}

.title {
  font-size: 2rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 2rem;
  color: #1f2937;
}

operation-form {
  margin-bottom: 2rem;
}
</style>