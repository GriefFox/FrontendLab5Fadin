<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(defineProps<{ amount?: number }>(), {
  amount: 1,
})

const emit = defineEmits<{
  'button-clicked': []
}>()

const count = ref(0)

function add() {
  count.value += props.amount
  emit('button-clicked')
}
</script>

<template>
  <div class="clicker">
    <strong>{{ count }}</strong>
    <div class="control" @click="add">
      <slot>
        <button type="button">Click</button>
      </slot>
    </div>
  </div>
</template>

<style scoped>
.clicker {
  display: grid;
  gap: 8px;
  justify-items: center;
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: white;
}

strong {
  font-size: 22px;
}

.control {
  cursor: pointer;
}
</style>
