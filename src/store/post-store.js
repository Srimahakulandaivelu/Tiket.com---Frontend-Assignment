import { defineStore } from 'pinia'

export const usePostStore = defineStore('postStore', {

  state: () => ({
    postData: []
  }),

  actions: {

    async fetchPosts() {

      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts'
      )

      if (!response.ok) {
        throw new Error('Failed to fetch posts')
      }

      this.postData = await response.json()

    }

  }

})