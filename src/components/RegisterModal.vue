<template>
  <div class="modal">
    <div class="modal-content">
      <span class="close-btn" @click="uiStore.closeModals()">&times;</span>
      <h2>Zarejestruj się</h2>
      <form @submit.prevent="handleRegister">
        <div>
          <label for="username">Nazwa użytkownika:</label>
          <input type="text" v-model="username" required>
        </div>
        <div>
          <label for="password">Hasło:</label>
          <input type="password" v-model="password" required>
        </div>
        <div>
          <label for="email">Email:</label>
          <input type="email" v-model="email" required>
        </div>
        <button type="submit" :disabled="isLoading">
          {{ isLoading ? 'Rejestrowanie...' : 'Zarejestruj' }}
        </button>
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
const email = ref('');

const message = ref(null);
const isError = ref(false);
const isLoading = ref(false);

const handleRegister = async () => {
  isLoading.value = true;
  message.value = null;
  isError.value = false;

  const result = await authStore.register(username.value, password.value, email.value);

  isLoading.value = false;
  message.value = result.message;

  if (result.success) {
    isError.value = false;
    setTimeout(() => {
      uiStore.closeModals();
      uiStore.openModal('login');
      message.value = null;
    }, 2000);
  } else {
    isError.value = true;
  }
};
</script>

<style scoped>
.message {
  display: block !important;
}
</style>
