<script setup>

defineProps({
  comment: {
    type: Object,
    required: true
  },

  userName: {
    type: String,
    default: ''
  },

  postTitle: {
    type: String,
    default: 'Unknown post'
  }
})

</script>

<template>

  <article class="comment-card">

    <div class="comment-top">

      <div>

        <h3>
          {{ userName || comment.name }}
        </h3>

        <span>
          {{ comment.email }}
        </span>

      </div>

      <span class="post-badge">
        Post #{{ comment.postId }}
      </span>

    </div>

    <p class="parent-post">
      {{ postTitle }}
    </p>

    <p class="comment-body">
      {{ comment.body }}
    </p>

  </article>

</template>