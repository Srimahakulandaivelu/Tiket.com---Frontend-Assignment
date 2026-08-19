<script setup>

defineProps({
  count: Number
})

</script>

<template>
  <article>

    <span v-if="count === 0">No pages</span>
    <span v-else-if="count === 1">1 page</span>
    <span v-else>{{ count }} pages</span>

  </article>
</template>