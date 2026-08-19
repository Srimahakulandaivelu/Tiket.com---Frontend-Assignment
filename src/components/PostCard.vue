<script setup>

import { useRouter } from 'vue-router'
import { computed } from 'vue'
import { useUserStore } from '../store/user-store.js'

const router = useRouter()
const userStore = useUserStore()

const props = defineProps({
  post: {
    type: Object,
    required: true
  }
})

const authorName = computed(() => {

  const user = userStore.userData.find(
    user => user.id === props.post.userId
  )

  return user ? user.name : 'Unknown user'

})

function openPost() {

  router.push(`/posts/${props.post.id}`)

}

</script>


<template>

  <article
    class="post-card"
    @click="openPost"
  >

    <div class="post-content">

      <div class="post-header">

        <h3>
          {{ post.title }}
        </h3>

      </div>

      <p class="author">
        Posted by {{ authorName }}
      </p>

      <p>
        {{ post.body }}
      </p>

      <span class="view-post">
        View comments 
      </span>

    </div>

  </article>

</template>


<style scoped>

.post-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  margin: 10px 0;
  background: white;
  cursor: pointer;
}

.post-card:hover {
  border-color: #999;
}

.post-header h3 {
  margin: 0;
}

.author {
  color: #777;
  font-size: 14px;
}

.view-post {
  display: inline-block;
  margin-top: 10px;
  font-size: 13px;
  font-weight: 600;
}

</style>