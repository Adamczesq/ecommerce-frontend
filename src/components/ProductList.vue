<template>
  <div class="product-list">
    <h2>Produkty</h2>
    <ul v-if="products.length">
      <li v-for="product in products" :key="product.id">
        <strong>{{ product.name }}</strong> - {{ product.price }} PLN
      </li>
    </ul>
    <p v-else-if="loading">Ładowanie...</p>
    <p v-else-if="error">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import apiClient from '@/apiClient';

const products = ref([]);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    const response = await apiClient.get('/api/products');
    products.value = response.data;
  } catch (err) {
    error.value = 'Nie udało się pobrać produktów.';
    console.error(err);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.product-list {}
</style>
