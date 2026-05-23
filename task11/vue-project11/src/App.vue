<script setup lang="ts">
import Clicker from './components/Clicker.vue'

const clickers = Array.from({ length: 100 }, (_, index) => index + 1)
const amount = (n: number) => (n % 5 === 0 ? 5 : 1)
const showMessage = (n: number) => alert(`Clicker ${n} clicked!`)
</script>

<template>
  <main>
    <h1>Vue Clicker</h1>

    <section>
      <h2>Composition API + Single File Component</h2>
      <Clicker />
    </section>

    <section>
      <h2>100 clickers</h2>
      <div class="grid">
        <Clicker
          v-for="n in clickers"
          :key="n"
          :amount="amount(n)"
          @button-clicked="showMessage(n)"
        >
          <button type="button">Clicker {{ n }}</button>
        </Clicker>
      </div>
    </section>
  </main>
</template>

<style scoped>
main {
  max-width: 1100px;
  margin: 32px auto;
  padding: 0 16px;
  font-family: Arial, sans-serif;
}

h1 {
  margin: 0 0 24px;
}

h2 {
  margin: 28px 0 16px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 8px;
}

button {
  padding: 8px 14px;
  border: 0;
  border-radius: 6px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}
</style>
