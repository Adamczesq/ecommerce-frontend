<template>
  <header>
    <div class="logo">ZAXIS</div> <nav class="nav-icons">
    <div class="search-input-wrapper">
      <font-awesome-icon :icon="['fas', 'search']" class="search-icon" />
      <input type="search" placeholder="Szukaj produktu...">
    </div>

    <font-awesome-icon
      :icon="['fas', 'user']"
      class="nav-icon"
      @click="uiStore.openModal('register')"
      title="Rejestracja" />
    <font-awesome-icon
      :icon="['fas', 'lock']"
      class="nav-icon"
      @click="uiStore.openModal('login')"
      title="Logowanie" />
    <font-awesome-icon
      :icon="['fas', 'shopping-cart']"
      class="nav-icon"
      @click="uiStore.openModal('cart')"
      title="Koszyk" />
  </nav>
  </header>
</template>

<script setup>
import { useUiStore } from '@/stores/uiStore';

const uiStore = useUiStore();
</script>

<style scoped>
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 30px;
  background: linear-gradient(to right, #003366, #0056b3);
  color: white;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
  position: sticky;
  top: 0;
  z-index: 10;
}
.logo {
  font-size: 1.8em;
  font-weight: bold;
  letter-spacing: 1px;
}
.nav-icons {
  display: flex;
  align-items: center;
  gap: 25px;
}

.search-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}
.search-input-wrapper input {
  padding: 8px 8px 8px 35px;
  border: 1px solid #004488;
  border-radius: 20px;
  background-color: rgba(255,255,255,0.1);
  color: white;
  transition: all 0.3s ease;
}
.search-input-wrapper input::placeholder {
  color: rgba(255,255,255,0.7);
}
.search-input-wrapper input:focus {
  background-color: rgba(255,255,255,0.2);
  border-color: #4CAF50;
  outline: none;
}
.search-icon {
  position: absolute;
  left: 12px;
  color: rgba(255,255,255,0.8);
  font-size: 0.9em;
}

.nav-icon {
  font-size: 1.5em;
  cursor: pointer;
  user-select: none;
  color: white;
  transition: color 0.2s ease;
}
.nav-icon:hover {
  color: #a0d9b4;
}
</style>
