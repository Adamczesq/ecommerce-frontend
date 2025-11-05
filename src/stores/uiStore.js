import { defineStore } from 'pinia';

export const useUiStore = defineStore('ui', {
  state: () => ({
    isLoginModalOpen: false,
    isRegisterModalOpen: false,
    isCartModalOpen: false,
  }),
  actions: {
    openModal(modalName) {
      if (modalName === 'login') this.isLoginModalOpen = true;
      if (modalName === 'register') this.isRegisterModalOpen = true;
      if (modalName === 'cart') this.isCartModalOpen = true;
    },
    closeModals() {
      this.isLoginModalOpen = false;
      this.isRegisterModalOpen = false;
      this.isCartModalOpen = false;
    },
  },
});
