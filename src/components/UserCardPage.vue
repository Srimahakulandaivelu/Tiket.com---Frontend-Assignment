<script setup>

import {computed,onMounted, watch} from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import PostCard from './PostCard.vue'
import { useUserStore } from '../store/user-store.js'
import { usePostStore } from '../store/post-store.js'
import { useCommentStore } from '../store/comment-store.js'

const route = useRoute()
const userStore = useUserStore()
const postStore = usePostStore()
const commentStore = useCommentStore()

const {userData,loading: userLoading} = storeToRefs(userStore)
const {postData,loading: postLoading} = storeToRefs(postStore)

const currentUser = computed(() => {
  return userData.value.find(user =>String(user.id) ===String(route.params.id))
})

const userPosts = computed(() => {
  return postData.value.filter(post =>String(post.userId) ===String(route.params.id))
})

async function loadData() {
  await Promise.all([userStore.fetchUsers(),postStore.fetchPosts(),commentStore.fetchComments()])
}

onMounted(() => {loadData()})

watch(() => route.params.id,
  () => {loadData()}
)
</script>

<template>
  <section class="page">

    <div v-if="userLoading || postLoading" class="state-box">
      Loading user...
    </div>

    <div v-else-if="!currentUser" class="state-box">
      User not found.
    </div>

    <template v-else>
      <div class="profile-card">

        <div class="profile-avatar">{{ currentUser.name.charAt(0) }}</div>
        <div>
          <p class="eyebrow">USER PROFILE</p>
          <h1>{{ currentUser.name }}</h1>
          <p class="username">{{ currentUser.username }}</p>
        </div>
      </div>

      <div class="details-grid">
        <div class="detail-box">
          <span>Email</span>
          <strong>{{ currentUser.email }}</strong>
        </div>

        <div class="detail-box">
          <span>City</span>
          <strong>{{ currentUser.address.city }}</strong>
        </div>

        <div class="detail-box">
          <span>Company</span>
          <strong>{{ currentUser.company.name }}</strong>
        </div>
      </div>

      <div class="section-heading">
        <div>
          <p class="eyebrow">POSTS</p>
          <h2>{{ currentUser.name }}'s Posts</h2>
        </div>
        <span>{{ userPosts.length }} posts</span>
      </div>

      <div v-if="userPosts.length === 0" class="state-box">
        This user has no posts.
      </div>

      <div v-else class="cards">
        <PostCard v-for="post in userPosts" :key="post.id" :post="post"/>
      </div>

    </template>
  </section>
</template>