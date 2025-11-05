<template>
  <div class="home-view">
    <section id="productSection">
      <h2>Wszystkie Produkty</h2>

      <div class="search-bar">
        <input type="search" v-model="searchTerm" placeholder="Szukaj produktu...">
      </div>

      <div v-if="loading" class="loading">
        Ładowanie produktów...
      </div>

      <div v-else-if="error" class="error message" style="display: block;">
        {{ error }}
      </div>

      <ul v-else id="productList">

        <li v-if="filteredProducts.length === 0" class="no-products-msg">
          Brak produktów pasujących do wyszukiwania.
        </li>

        <li v-for="product in filteredProducts" :key="product.id">
          <div>
            <strong>{{ product.name }}</strong><br>
            Cena: {{ product.price.toFixed(2) }} PLN<br>
            Ilość w magazynie: {{ product.quantity }}
          </div>
          <div class="product-actions">
            <input
              type="number"
              class="quantity-input"
              v-model.number="product.quantityToAdd"
              min="1"
              :max="product.quantity">
            <button
              class="add-to-cart-btn"
              @click="handleAddToCart(product)"
              :disabled="product.quantity === 0">
              {{ product.quantity === 0 ? 'Brak' : 'Dodaj 🛒' }}
            </button>
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import apiClient from '@/apiClient';
import { useAuthStore } from '@/stores/authStore';
import { useUiStore } from '@/stores/uiStore';

const authStore = useAuthStore();
const uiStore = useUiStore();

const allProducts = ref([]);
const loading = ref(true);
const error = ref(null);
const searchTerm = ref('');

onMounted(() => {
  fetchProducts();
});

async function fetchProducts() {
  loading.value = true;
  error.value = null;
  try {
    const response = await apiClient.get('/api/products');
    allProducts.value = response.data.map(p => ({ ...p, quantityToAdd: 1 }));
  } catch (err) {
    error.value = 'Nie udało się pobrać produktów.';
    console.error(err);
  } finally {
    loading.value = false;
  }
}

const filteredProducts = computed(() => {
  if (loading.value || error.value) {
    return [];
  }
  const lowerSearch = searchTerm.value.toLowerCase();
  return allProducts.value.filter(product =>
    product.name.toLowerCase().includes(lowerSearch)
  );
});

const handleAddToCart = async (product) => {
  if (!authStore.isLoggedIn) {
    alert("Musisz się zalogować, aby dodać produkty do koszyka!");
    uiStore.openModal('login');
    return;
  }

  const { id, quantity, quantityToAdd } = product;

  if (quantityToAdd > quantity) {
    alert(`Błąd: Mamy tylko ${quantity} sztuk tego produktu na stanie.`);
    product.quantityToAdd = quantity;
    return;
  }
  if (quantityToAdd <= 0) {
    alert("Ilość musi być dodatnia.");
    product.quantityToAdd = 1;
    return;
  }

  try {
    await apiClient.post(`/api/cart/items?productId=${id}&quantity=${quantityToAdd}`);
    alert(`${product.name} (x${quantityToAdd}) dodano do koszyka!`);
    product.quantityToAdd = 1;
  } catch (error) {
    if (error.response?.status === 401) {
      alert("Twoja sesja wygasła. Zaloguj się ponownie.");
      authStore.logout();
      uiStore.openModal('login');
    } else {
      alert(`Błąd: ${error.response?.data || 'Nie udało się dodać produktu.'}`);
    }
  }
};
</script>

<style scoped>

#productList {
  list-style: none; padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}
#productList li {
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: #fff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}
.no-products-msg {
  grid-column: 1 / -1;
  text-align: center;
  font-size: 1.1em;
  color: #666;
  padding: 20px;
  border: none;
  background: none;
  box-shadow: none;
}
.search-bar {
  margin-bottom: 20px;
}
.search-bar input {
  width: 100%;
  padding: 10px;
  font-size: 1.1em;
  border: 1px solid #ccc;
  border-radius: 5px;
  box-sizing: border-box;
}
.product-actions {
  margin-top: 15px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.product-actions input {
  width: 60px;
  padding: 8px;
  text-align: center;
  border: 1px solid #ddd;
  border-radius: 5px;
}
.add-to-cart-btn {
  background: #28a745;
  flex-grow: 1;
  font-size: 0.9em;
  padding: 8px;
}
.add-to-cart-btn:hover { background: #218838; }
.loading {
  font-size: 1.2em;
  text-align: center;
  padding: 40px;
}
</style>
