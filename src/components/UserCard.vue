<script setup>

import { useRouter } from 'vue-router'

const router = useRouter();

const props = defineProps({
  user: {
    type: Object,
    required: true,
    default : {}
  }
})

function goToUser(){
    router.push(`/users/${props.user.id}`)
}
</script>

<template>
  <article @click="goToUser">
    <div class="card">
      <p>{{user.id}}</p>
      <p>{{user.name}}</p>
      <p>{{user.username}}</p>
      <p>{{user.email}}</p>
      <p>{{user.company.name}}</p>
      <p>{{user.address.city}}</p>
    </div>
  </article>
</template>

<style scoped>
.card {
  border: 1px solid grey;
  border-radius: 8px;
  padding: 15px;
  margin: 10px 0;
  background: white;
}
</style>
