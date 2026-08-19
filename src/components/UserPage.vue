<script setup>

import {
  ref,
  computed,
  onMounted,
  watch
} from 'vue'

import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'

import SearchBar from './SearchBar.vue'
import ResultCount from './ResultCount.vue'
import PageCount from './PageCount.vue'
import UserCard from './UserCard.vue'

import { useUserStore } from '../store/user-store.js'
import { UsePagination } from './UsePagination.js'
import { useDebounce } from '../composables/useDebounce.js'

const router = useRouter()
const route = useRoute()

const searchInput = ref(
  String(route.query.search || '')
)

const searchText = useDebounce(searchInput, 500)

const store = useUserStore()

const {
  userData,
  loading,
  error
} = storeToRefs(store)

const filteredUsers = computed(() => {

  const search = searchText.value
    .toLowerCase()
    .trim()

  if (!search) {
    return userData.value
  }

  return userData.value.filter(user =>

    user.name.toLowerCase().includes(search) ||
    user.username.toLowerCase().includes(search) ||
    user.email.toLowerCase().includes(search) ||
    user.address.city.toLowerCase().includes(search)

  )

})

const {
    paginatedPosts,
    currentPage,
    pages,
    noOfPages,
    prevPages,
    nextPages
} = UsePagination(userData, 5)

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

onMounted(() => {
  store.fetchUsers()
})

</script>

<template>

  <section class="page">

    <div class="page-header">

      <div>
        <p class="eyebrow">USERS</p>
        <h1>All Users</h1>
        <p class="subtitle">
          Select a user to view their profile and posts.
        </p>
      </div>

    </div>

    <div class="search-area">

      <SearchBar
        v-model="searchInput"
      />

    </div>

    <ResultCount
      :count="filteredUsers.length"
    />

    <PageCount
      :count="noOfPages"
    />

    <div
      v-if="loading"
      class="state-box"
    >
      Loading users...
    </div>

    <div
      v-else-if="error"
      class="state-box error-state"
    >

      <p>{{ error }}</p>

      <button
        class="primary-button"
        @click="store.fetchUsers(true)"
      >
        Retry
      </button>

    </div>

    <div
      v-else-if="filteredUsers.length === 0"
      class="state-box"
    >
      No users found.
    </div>

    <div
      v-else
      class="cards user-grid"
    >

      <UserCard
        v-for="user in paginatedPosts"
        :key="user.id"
        :user="user"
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