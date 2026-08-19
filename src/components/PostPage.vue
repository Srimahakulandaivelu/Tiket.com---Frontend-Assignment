<script setup>

import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { storeToRefs } from 'pinia'

import SearchBar from './SearchBar.vue'
import ResultCount from './ResultCount.vue'
import PostCard from './PostCard.vue'
import PageCount from './PageCount.vue'

import { usePostStore } from '../store/post-store.js'
import { useUserStore } from '../store/user-store.js'
import { useCommentStore } from '../store/comment-store.js'

import { UsePagination } from './UsePagination.js'
import { useDebounce } from '../composables/useDebounce.js'

const router = useRouter()
const route = useRoute()

const searchInput = ref(
  String(route.query.search || '')
)

const searchText = useDebounce(searchInput, 500)

const postStore = usePostStore()
const userStore = useUserStore()
const commentStore = useCommentStore()

const {
  postData,
  loading,
  error
} = storeToRefs(postStore)

const filteredPosts = computed(() => {

  const search = searchText.value
    .toLowerCase()
    .trim()

  if (!search) {
    return postData.value
  }

  return postData.value.filter(post =>
    post.title
      .toLowerCase()
      .startsWith(search)
  )

})

const {
    paginatedPosts,
    currentPage,
    pages,
    noOfPages,
    prevPages,
    nextPages
} = UsePagination(filteredPosts, 10)

watch(searchText, (newValue) => {

  router.push({
    query: {
      ...route.query,
      search: newValue || undefined,
      page: 1
    }
  })

})

watch(
  () => route.query.search,
  (newValue) => {

    const value = String(newValue || '')

    if (searchInput.value !== value) {
      searchInput.value = value
    }

  }
)

async function loadPosts() {

  await Promise.all([
    postStore.fetchPosts(),
    userStore.fetchUsers(),
    commentStore.fetchComments()
  ])

}

onMounted(() => {
  loadPosts()
})

</script>

<template>

  <section class="page">

    <div class="page-header">

      <div>
        <p class="eyebrow">POSTS</p>
        <h1>All Posts</h1>
        <p class="subtitle">
          Browse posts and expand them to see comments.
        </p>
      </div>

    </div>

    <div class="search-area">

      <SearchBar
        v-model="searchInput"
      />

    </div>

    <ResultCount
      :count="filteredPosts.length"
    />

    <PageCount
      :count="noOfPages"
    />

    <div
      v-if="loading"
      class="state-box"
    >
      Loading posts...
    </div>

    <div
      v-else-if="error"
      class="state-box error-state"
    >

      <p>{{ error }}</p>

      <button
        class="primary-button"
        @click="postStore.fetchPosts(true)"
      >
        Retry
      </button>

    </div>

    <div
      v-else-if="filteredPosts.length === 0"
      class="state-box"
    >
      No posts found.
    </div>

    <div
      v-else
      class="cards"
    >

      <PostCard
        v-for="post in paginatedPosts"
        :key="post.id"
        :post="post"
      />

    </div>

    <div v-if="noOfPages > 1" class="pagination">

    <button
        @click="prevPages"
        :disabled="currentPage <= 1"
    >
        Previous
    </button>

    <span>
        Page {{ currentPage }} of {{ noOfPages }}
    </span>

    <button
        @click="nextPages"
        :disabled="currentPage >= noOfPages"
    >
        Next
    </button>

</div>

  </section>

</template>