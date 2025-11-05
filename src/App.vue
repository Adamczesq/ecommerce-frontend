<template>
  <div>
    <Navbar />

    <main class="container">
      <RouterView />
    </main>

    <LoginModal v-if="uiStore.isLoginModalOpen" />
    <RegisterModal v-if="uiStore.isRegisterModalOpen" />
    <CartModal v-if="uiStore.isCartModalOpen" />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router';
import { useUiStore } from '@/stores/uiStore';
import Navbar from '@/components/AppNavbar.vue';
import LoginModal from '@/components/LoginModal.vue';
import RegisterModal from '@/components/RegisterModal.vue';
import CartModal from '@/components/CartModal.vue';

const uiStore = useUiStore();
</script>

<style>
body {
  font-family: sans-serif;
  margin: 0;
  color: #333;
  background-color: #f0f2f5;
}
.container { max-width: 1000px; margin: 20px auto; padding: 0 20px; }
h1, h2 {
  border-bottom: 2px solid #eee;
  padding-bottom: 10px;
  color: #003366;
}
button {
  background: #007bff;
  color: white;
  padding: 10px 15px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}
button:hover { background: #0056b3; }
button:disabled { background: #ccc; cursor: not-allowed; }

.modal {
  position: fixed;
  z-index: 100;
  left: 0; top: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.6);
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal-content {
  background: #f9f9f9;
  padding: 30px;
  border-radius: 8px;
  width: 400px;
  position: relative;
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
}
.close-btn {
  position: absolute;
  top: 10px; right: 20px;
  font-size: 2em;
  cursor: pointer;
  font-weight: bold;
  color: #666;
}
.close-btn:hover {
  color: #333;
}
form div { margin-bottom: 15px; }
form label { display: block; margin-bottom: 5px; font-weight: bold; color: #555; }
form input {
  width: 100%;
  padding: 10px;
  box-sizing: border-box;
  border: 1px solid #ccc;
  border-radius: 4px;
}
form input:focus {
  border-color: #007bff;
  outline: none;
  box-shadow: 0 0 0 2px rgba(0,123,255,0.25);
}
.message { padding: 10px; border-radius: 5px; display: none; margin-top: 10px; text-align: center; }
.success { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
.error { background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
</style>
