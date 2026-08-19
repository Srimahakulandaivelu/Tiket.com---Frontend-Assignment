import { defineStore } from 'pinia'

export const useUserStore = defineStore('userStore', {
    state : () => ({
        userData : []
    }),

    actions : {
      async fetchUsers() {
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            this.userData = await response.json();
        }
    },

    getters : {}
})