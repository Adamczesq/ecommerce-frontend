<template>
  <div class="modal">
    <div class="modal-content">
      <span class="close-btn" @click="uiStore.closeModals()">&times;</span>
      <h2>Zaloguj się</h2>
      <form @submit.prevent="handleLogin">
        <div>
          <label for="loginUsername">Nazwa użytkownika:</label>
          <input type="text" v-model="username" required>
        </div>
        <div>
          <label for="loginPassword">Hasło:</label>
          <input type="password" v-model="password" required>
        </div>
        <button type="submit">Zaloguj</button>
        <div v-if="message" class="message" :class="isError ? 'error' : 'success'">
          {{ message }}
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useUiStore } from '@/stores/uiStore';
import { useAuthStore } from '@/stores/authStore';

const uiStore = useUiStore();
const authStore = useAuthStore();

const username = ref('');
const password = ref('');

const message = ref(null);
const isError = ref(false);

const handleLogin = async () => {
  message.value = null;
  isError.value = false;

  const success = await authStore.login(username.value, password.value);

  if (success) {
    message.value = 'Zalogowano pomyślnie!';
    isError.value = false;
    // Zamknij modal po 1 sekundzie
    setTimeout(() => {
      uiStore.closeModals();
      message.value = null; // Wyczyść komunikat
    }, 1000);
  } else {
    message.value = 'Błąd logowania: nieprawidłowe dane.';
    isError.value = true;
  }
  document.querySelector('#loginMessage').style.display = 'block';
};
</script>

<style scoped>
.message {
  display: block !important;
}
</style>
