import { createRouter, createWebHistory } from 'vue-router'
import Wishlist from '../views/Wishlist.vue'
import ItemDetails from '../views/ItemDetails.vue'
import ItemForm from '../views/ItemForm.vue'

const routes = [
  {
    path: '/',
    name: 'wishlist',
    component: Wishlist,
  },
  {
    path: '/item/:id',
    name: 'item-details',
    component: ItemDetails,
    props: true,
  },
  {
    path: '/add',
    name: 'item-add',
    component: ItemForm,
  },
  {
    path: '/edit/:id',
    name: 'item-edit',
    component: ItemForm,
    props: true,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
