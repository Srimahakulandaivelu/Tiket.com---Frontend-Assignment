import { defineStore } from 'pinia'

export const useCommentStore = defineStore('commentStore', {
  state: () => ({
    commentData: []
  }),

  actions: {
    async fetchComments() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/comments'
        )

        if (!response.ok) {
          throw new Error('Failed to fetch comments')
        }

        this.commentData = await response.json()

        console.log('Comments loaded:', this.commentData)
      } catch (error) {
        console.error('Comment API error:', error)
      }
    }
  }
})