
import { createRouter, createWebHistory } from 'vue-router'

import InicioComponent from '../components/InicioComponent.vue'
import MerchView from '../views/MerchView.vue'
import CalendarioView from '../views/CalendarioView.vue'
import ArtistasView from '../views/ArtistasView.vue'
import InicioSesion from '../views/InicioSesion.vue'
import CarritoView from '../views/CarritoView.vue'

const routes = [
  {
    path: '/',
    name: 'inicio',
    component: InicioComponent
  },
  {
    path: '/artistas',
    name: 'artistas',
    component: ArtistasView
  },
  {
    path: '/merch',
    name: 'merch',
    component: MerchView
  },
  {
    path: '/calendario',
    name: 'calendario',
    component: CalendarioView
  },
  {
    path: '/sesion',
    name: 'sesion',
    component: InicioSesion
  },
  {
    path: '/carrito',
    name: 'carrito',
    component: CarritoView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,

  scrollBehavior(to) {

    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 110
      }
    }

    return {
      top: 0,
      behavior: 'smooth'
    }
  }
})

export default router
