<script setup>
  defineProps({
    count: Number
  })
</script>

<template>
  <article class="result-count">
    <p>
      <span v-if="count > 0">{{ count }} results found</span>
      <span v-else>No Results found</span>
    </p>
  </article>
</template>