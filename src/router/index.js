import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../pages/HomePage.vue'
import CommentsPage from '../pages/CommentsPage.vue'

import PostPage from '../components/PostPage.vue'
import UserPage from '../components/UserPage.vue'
import UserCardPage from '../components/UserCardPage.vue'

import NotFound from '../pages/NotFound.vue'
import PostDetails from '../components/PostDetails.vue'

const routes = [
  {path: '/',component: HomePage,name: 'home'},
  {path: '/posts/:id',component: PostDetails,name: 'postDetails'},
  {path: '/users',component: UserPage,name: 'users'},
  {path: '/users/:id',component: UserCardPage,name: 'userDetails'},
  {path: '/posts',component: PostPage,name: 'posts'},
  {path: '/comments',component: CommentsPage,name: 'comments'},
  {path: '/:pathMatch(.*)*',component: NotFound}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router;