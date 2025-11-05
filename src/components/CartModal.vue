<template>
  <div class="modal">
    <div class="modal-content">
      <span class="close-btn" @click="uiStore.closeModals()">&times;</span>

      <div v-if="currentView === 'cart'">
        <h2>Mój Koszyk</h2>

        <div v-if="loading" class="message">Ładowanie koszyka...</div>
        <div v-if="error" class="message error">{{ error }}</div>
        <div v-if="successMessage" class="message success">{{ successMessage }}</div>

        <ul id="cartDetails">
          <li v-if="cartItems.length === 0 && !loading && !successMessage">
            Twój koszyk jest pusty.
          </li>
          <li v-for="item in cartItems" :key="item.id">
            <strong>{{ item.product.name }}</strong><br>
            Ilość: {{ item.quantity }}<br>
            Cena: {{ (item.product.price * item.quantity).toFixed(2) }} PLN
          </li>
        </ul>

        <div class="cart-summary" v-if="cartItems.length > 0">
          <strong>Suma: {{ totalPrice.toFixed(2) }} PLN</strong>
          <button id="checkoutButton" @click="goToAddressView">
            Złóż zamówienie
          </button>
        </div>
      </div>

      <div v-if="currentView === 'address'">
        <h2>Adres Dostawy</h2>
        <form @submit.prevent="handlePlaceOrder">
          <div>
            <label for="street">Ulica i numer:</label>
            <input type="text" id="street" v-model="address.street" required>
          </div>
          <div>
            <label for="city">Miasto:</label>
            <input type="text" id="city" v-model="address.city" required>
          </div>
          <div>
            <label for="zipCode">Kod pocztowy:</label>
            <input type="text" id="zipCode" v-model="address.zipCode" required>
          </div>
          <button type="submit" :disabled="isPlacingOrder">
            {{ isPlacingOrder ? 'Przetwarzanie...' : 'Przejdź do płatności' }}
          </button>
          <button type="button" @click="goToCartView" class="secondary">
            Wróć do koszyka
          </button>
        </form>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue';
import { useUiStore } from '@/stores/uiStore';
import { useAuthStore } from '@/stores/authStore';
import apiClient from '@/apiClient';

const uiStore = useUiStore();
const authStore = useAuthStore();

// --- Stan komponentu ---
const currentView = ref('cart'); // 'cart' lub 'address'
const cartItems = ref([]);
const currentCartId = ref(null);
const loading = ref(false);
const error = ref(null);
const successMessage = ref(null);
const isPlacingOrder = ref(false);

const address = ref({
  street: '',
  city: '',
  zipCode: ''
});

watch(() => uiStore.isCartModalOpen, (isOpen) => {
  if (isOpen) {
    fetchCart();
    currentView.value = 'cart';
    successMessage.value = null;
  }
});

const totalPrice = computed(() => {
  return cartItems.value.reduce((total, item) => {
    return total + (item.product.price * item.quantity);
  }, 0);
});

const goToAddressView = () => { currentView.value = 'address'; };
const goToCartView = () => { currentView.value = 'cart'; };

async function fetchCart() {
  if (!authStore.isLoggedIn) {
    error.value = "Musisz się zalogować, aby zobaczyć koszyk!";
    return;
  }
  loading.value = true;
  error.value = null;
  cartItems.value = [];

  try {
    const response = await apiClient.get('/api/cart');
    cartItems.value = response.data.items;
    currentCartId.value = response.data.id;
  } catch (err) {
    if (err.response?.status === 401) {
      error.value = "Sesja wygasła. Zaloguj się ponownie.";
      authStore.logout();
    } else {
      error.value = "Nie udało się pobrać koszyka.";
    }
  } finally {
    loading.value = false;
  }
}

async function handlePlaceOrder() {
  isPlacingOrder.value = true;
  error.value = null;

  if (!currentCartId.value) {
    error.value = "Błąd koszyka. Spróbuj ponownie.";
    isPlacingOrder.value = false;
    goToCartView();
    return;
  }

  try {
    const response = await apiClient.post(`/api/orders/checkout/${currentCartId.value}`);

    successMessage.value = `Zamówienie #${response.data.id} złożone pomyślnie!`;
    cartItems.value = [];
    currentCartId.value = null;
    goToCartView();

  } catch (error) {
    alert(`Błąd składania zamówienia: ${error.response?.data || 'Błąd sieci.'}`);
  } finally {
    isPlacingOrder.value = false;
  }
}
</script>

<style scoped>
#cartDetails {
  list-style: none;
  padding: 0;
  max-height: 300px;
  overflow-y: auto;
}
#cartDetails li {
  border-bottom: 1px solid #eee;
  padding: 10px 0;
}
.cart-summary {
  margin-top: 20px;
  border-top: 2px solid #ccc;
  padding-top: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1.2em;
}
.message {
  display: block !important;
  text-align: center;
}
button.secondary {
  background: #6c757d;
  margin-left: 10px;
}
button.secondary:hover {
  background: #5a6268;
}
</style>
