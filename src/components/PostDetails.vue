<script setup>

import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'

import { usePostStore } from '../store/post-store.js'
import { useCommentStore } from '../store/comment-store.js'
import { useUserStore } from '../store/user-store.js'

const route = useRoute()

const postStore = usePostStore()
const commentStore = useCommentStore()
const userStore = useUserStore()

const { postData } = storeToRefs(postStore)
const { commentData } = storeToRefs(commentStore)
const { userData } = storeToRefs(userStore)

const loading = ref(true)

const post = computed(() => {
  return postData.value.find(
    post => String(post.id) === String(route.params.id)
  )
})

const author = computed(() => {
  if (!post.value) {return null}
  return userData.value.find(user => user.id === post.value.userId)
})

const postComments = computed(() => {
  if (!post.value) {return []}
  return commentData.value.filter(
    comment => Number(comment.postId) === Number(post.value.id))
})

async function loadData() {
  try {
    await postStore.fetchPosts()
    await commentStore.fetchComments()
    await userStore.fetchUsers()
  } catch (error) {
    console.error('Error loading data:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {loadData()})

</script>


<template>
  <div class="page">

    <div v-if="loading">
      <h2>Loading...</h2>
    </div>

    <div v-else-if="!post">
      <h2>Post not found</h2>
    </div>

    <div v-else>
      <div class="post-card">
        <p>Post #{{ post.id }}</p>
        <h1>{{ post.title }}</h1>
        <p>
          Posted by:
          <strong v-if="author">{{ author.name }} </strong>
          <span v-else>Unknown user</span>
        </p>

        <p>{{ post.body }}</p>
      </div>
      <div class="comments">
        <h2>Comments</h2>
        <p>{{ postComments.length }} comments</p>
        <div v-if="postComments.length > 0">

          <div
            v-for="comment in postComments"
            :key="comment.id"
            class="comment-card">
            <h3>{{ comment.name }}</h3>
            <p class="email">{{ comment.email }}</p>
            <p>{{ comment.body }}</p>
          </div>
        </div>
        <div v-else>
          <p>No comments found for this post.</p>
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped>

.page {
  max-width: 800px;
  margin: 30px auto;
  padding: 20px;
}

.post-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  background: white;
}

.post-card h1 {
  text-transform: capitalize;
}

.comments {
  margin-top: 30px;
}

.comment-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  margin: 12px 0;
  background: white;
}

.comment-card h3 {
  margin: 0 0 5px;
}

.email {
  font-size: 13px;
  color: #777;
}

</style>