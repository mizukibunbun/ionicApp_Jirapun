import { createRouter, createWebHistory } from '@ionic/vue-router';
import BookList from '../views/BookList.vue';
import BookDetail from '../views/BookDetail.vue';
import ProductCard from '../views/ProductCard.vue';
import ProductList from '../views/ProductList.vue';

const routes = [
  {
    path: '/',
    redirect: '/BookList'
  },
  {
    path: '/BookList',
    name: 'BookList',
    component: BookList
  },
  {
    path: '/ProductCrad',
    name: 'ProductCrad',
    component: ProductCard
  },
 {
    path: '/ProductList',
    name: 'ProductList',
    component: ProductList
  },
  
  
  {
    path: '/BookDetail',
    name: 'BookDetail',
    component: BookDetail
  },
  {
  path: '/book/:id',
  name: 'BookDetail',
  component: () => import('@/views/BookDetail.vue')
}
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
