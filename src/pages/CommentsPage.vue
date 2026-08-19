<script setup>

import {
  ref,
  computed,
  onMounted,
  watch
} from 'vue'

import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'

import SearchBar from '../components/SearchBar.vue'
import PageCount from '../components/PageCount.vue'
import ResultCount from '../components/ResultCount.vue'

import { useCommentStore } from '../store/comment-store.js'
import { usePostStore } from '../store/post-store.js'
import { useUserStore } from '../store/user-store.js'

import { UsePagination } from '../components/UsePagination.js'
import { useDebounce } from '../composables/useDebounce.js'

const router = useRouter()
const route = useRoute()


const searchInput = ref(
  String(route.query.search || '')
)

const searchText = useDebounce(
  searchInput,
  500
)

const commentStore = useCommentStore()
const postStore = usePostStore()
const userStore = useUserStore()

const {
  commentData
} = storeToRefs(commentStore)

const {
  postData
} = storeToRefs(postStore)

const {
  userData
} = storeToRefs(userStore)


function getPostComments(postId) {

  return commentData.value.filter(
    comment =>
      Number(comment.postId) === Number(postId)
  )

}

function getAuthorName(post) {

  const user = userData.value.find(
    user =>
      Number(user.id) === Number(post.userId)
  )

  return user
    ? user.name
    : 'Unknown user'

}


const filteredPosts = computed(() => {

  const search = searchText.value
    .toLowerCase()
    .trim()

  if (!search) {
    return postData.value
  }


  return postData.value.filter(post => {

    const comments = getPostComments(post.id)

    const commentMatches = comments.some(comment => {

      return (
        comment.name.toLowerCase().includes(search) ||
        comment.email.toLowerCase().includes(search) ||
        comment.body.toLowerCase().includes(search)
      )

    })


    return (
      post.title.toLowerCase().includes(search) ||
      post.body.toLowerCase().includes(search) ||
      commentMatches
    )

  })

})

const {
  paginatedPosts,
  currentPage,
  pages,
  noOfPages,
  prevPages,
  nextPages
} = UsePagination(
  filteredPosts,
  5
)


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

    const value = String(
      newValue || ''
    )

    if (searchInput.value !== value) {
      searchInput.value = value
    }

  }
)

async function loadData() {

  await Promise.all([
    commentStore.fetchComments(),
    postStore.fetchPosts(),
    userStore.fetchUsers()
  ])

}

onMounted(() => {
  loadData()
})

</script>


<template>

  <section class="page">


    <div class="page-header">

      <p class="eyebrow">
        COMMENTS
      </p>

      <h1>
        Post Comments
      </h1>

      <p class="subtitle">
        Select a post to see all comments belonging to it.
      </p>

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
      Loading comments...
    </div>

    <div
      v-else-if="error"
      class="state-box error-state"
    >

      <p>
        {{ error }}
      </p>

      <button
        class="primary-button"
        @click="commentStore.fetchComments(true)"
      >
        Retry
      </button>

    </div>

    <div
      v-else-if="filteredPosts.length === 0"
      class="state-box"
    >
      No posts or comments found.
    </div>

    <div
      v-else
      class="comment-post-list"
    >

      <article
        v-for="post in paginatedPosts"
        :key="post.id"
        class="comment-post"
      >

        <div class="comment-post-header">

          <div>

            <span class="post-number">
              Post #{{ post.id }}
            </span>

            <h2>
              {{ post.title }}
            </h2>

            <p class="author">
              Posted by {{ getAuthorName(post) }}
            </p>

          </div>

          <span class="comment-count">

            {{ getPostComments(post.id).length }}

            comments

          </span>

        </div>

        <p class="post-body">
          {{ post.body }}
        </p>

        <div class="comments-section">

          <h3>
            Comments
          </h3>


          <div
            v-if="getPostComments(post.id).length > 0"
            class="comment-list"
          >

            <div
              v-for="comment in getPostComments(post.id)"
              :key="comment.id"
              class="comment"
            >

              <div class="comment-user">

                <strong>
                  {{ comment.name }}
                </strong>

                <span>
                  {{ comment.email }}
                </span>

              </div>

              <p>
                {{ comment.body }}
              </p>

            </div>

          </div>


          <p
            v-else
            class="empty-comments"
          >
            No comments for this post.
          </p>

        </div>

      </article>

    </div>

    <div
  v-if="noOfPages > 1"
  class="pagination"
>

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