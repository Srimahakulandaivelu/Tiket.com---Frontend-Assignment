<script setup>

const sections = [
  {
    title: 'Users',
    description: 'Browse users and view their profiles and posts.',
    path: '/users'
  },
  {
    title: 'Posts',
    description: 'Search posts, paginate through them and expand comments.',
    path: '/posts'
  },
  {
    title: 'Comments',
    description: 'Search comments and see their parent posts.',
    path: '/comments'
  }
]

</script>

<template>
  <section class="home-page">

    <div class="home-grid">

      <RouterLink
        v-for="section in sections"
        :key="section.title"
        :to="section.path"
        class="home-card">

        <div class="home-icon">
          {{ section.title.charAt(0) }}
        </div>

        <h2>{{ section.title }}</h2>
        <p>{{ section.description }}</p>
        <span>Open {{ section.title }} </span>

      </RouterLink>

    </div>

  </section>
</template>