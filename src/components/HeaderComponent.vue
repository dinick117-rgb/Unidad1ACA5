
<template>
  <header class="header">

    <!-- LOGO -->
    <RouterLink to="/" class="marca" @click="cerrarMenus">
      <img
        src="../assets/logo.png"
        alt="Logo SpheraSonoro"
        class="logo"
      >
      <span>SpheraSonoro</span>
    </RouterLink>

    <!-- BOTÓN HAMBURGUESA -->
    <button
      class="menu-toggle"
      @click="menuAbierto = !menuAbierto"
      :aria-expanded="menuAbierto"
      aria-label="Abrir o cerrar menú"
    >
      <Menu v-if="!menuAbierto" :size="30" />
      <X v-else :size="30" />
    </button>

    <!-- NAVEGACIÓN -->
    <nav :class="{ 'menu-abierto': menuAbierto }">

      <!-- DESPLEGABLE INICIO -->
      <div class="inicio-dropdown">

        <button
          class="inicio-btn"
          @click="submenuInicio = !submenuInicio"
          :aria-expanded="submenuInicio"
        >
          Inicio
          <ChevronDown
            :size="17"
            :class="{ 'flecha-abierta': submenuInicio }"
          />
        </button>

        <div
          v-if="submenuInicio"
          class="dropdown-contenido"
        >
          <RouterLink to="/#inicio" @click="cerrarMenus">
            Bienvenida
          </RouterLink>

          <RouterLink to="/#descripcion" @click="cerrarMenus">
            Sobre el festival
          </RouterLink>

          <RouterLink to="/#headliners" @click="cerrarMenus">
            Headliners
          </RouterLink>

          <RouterLink to="/#actividades" @click="cerrarMenus">
            Actividades
          </RouterLink>

          <RouterLink to="/#escenarios" @click="cerrarMenus">
            Escenarios
          </RouterLink>

          <RouterLink to="/#momentos" @click="cerrarMenus">
            Momentos
          </RouterLink>
        </div>

      </div>

      <!-- RESTO DE ENLACES -->
      <RouterLink to="/artistas" @click="cerrarMenus">
        Artistas
      </RouterLink>

      <RouterLink to="/merch" @click="cerrarMenus">
        Merch
      </RouterLink>

      <RouterLink to="/calendario" @click="cerrarMenus">
        Calendario
      </RouterLink>

      <RouterLink to="/sesion" @click="cerrarMenus">
        Iniciar Sesión
      </RouterLink>

      <!-- CARRITO -->
      <RouterLink
        to="/carrito"
        class="carrito-header"
        @click="cerrarMenus"
      >
        <ShoppingCart :size="25" :strokeWidth="2" />

        <span
          v-if="cantidadProductos > 0"
          class="contador-carrito"
        >
          {{ cantidadProductos }}
        </span>
      </RouterLink>

    </nav>

  </header>
</template>

<script setup lang="ts">

import { ref } from 'vue'

import {
  ShoppingCart,
  Menu,
  X,
  ChevronDown
} from 'lucide-vue-next'

import { useCarrito } from '../composables/useCarrito'

const { cantidadProductos } = useCarrito()

// Control del menú hamburguesa
const menuAbierto = ref(false)

// Control del desplegable Inicio
const submenuInicio = ref(false)

// Cerrar todos los menús
const cerrarMenus = () => {
  menuAbierto.value = false
  submenuInicio.value = false
}

</script>

<style scoped>

/* HEADER */
.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  box-sizing: border-box;
  z-index: 1000;

  background: #eafe37;
  color: #000;
  padding: 24px clamp(20px, 7vw, 100px);

  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
}

/* LOGO */
.marca {
  display: flex;
  align-items: center;
  gap: 12px;

  color: #000;
  text-decoration: none;
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 600;
  line-height: 1.1;
}

.logo {
  width: 65px;
  height: 65px;
  object-fit: contain;
}

/* NAVEGACIÓN */
nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 22px;
}

nav > a {
  color: #a64dff;
  text-decoration: none;
  font-size: 1.05rem;
  transition: 0.3s;
}

nav > a:hover,
nav > a.router-link-exact-active {
  text-decoration: underline;
  text-underline-offset: 5px;
}

/* DESPLEGABLE INICIO */
.inicio-dropdown {
  position: relative;
}

.inicio-btn {
  display: flex;
  align-items: center;
  gap: 5px;

  background: transparent;
  border: none;
  color: #a64dff;

  font-size: 1.05rem;
  cursor: pointer;
  padding: 8px 0;
}

.inicio-btn:hover {
  color: #fe4f76;
}

.inicio-btn svg {
  transition: transform 0.3s;
}

.flecha-abierta {
  transform: rotate(180deg);
}

/* CONTENIDO DESPLEGABLE */
.dropdown-contenido {
  position: absolute;
  top: calc(100% + 10px);
  left: 0;

  min-width: 190px;
  padding: 12px;

  display: flex;
  flex-direction: column;
  gap: 5px;

  background: #eafe37;
  border-radius: 8px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
}

.dropdown-contenido a {
  color: #a64dff;
  text-decoration: none;
  padding: 10px;
  font-size: 0.95rem;
  border-radius: 5px;
  transition: 0.2s;
}

.dropdown-contenido a:hover {
  background: rgba(166, 77, 255, 0.12);
}

/* CARRITO */
.carrito-header {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #222;
  text-decoration: none;
  padding: 8px;
}

.carrito-header:hover {
  color: #fe4f76;
}

.contador-carrito {
  position: absolute;
  top: -3px;
  right: -3px;

  background: #fe4f76;
  color: white;

  font-size: 11px;
  font-weight: bold;

  width: 18px;
  height: 18px;
  border-radius: 50%;

  display: flex;
  justify-content: center;
  align-items: center;
}

/* BOTÓN HAMBURGUESA */
.menu-toggle {
  display: none;
  background: transparent;
  border: none;
  color: #a64dff;
  cursor: pointer;
  padding: 8px;
}

/* RESPONSIVE */
@media (max-width: 900px) {

  .header {
    padding: 16px 24px;
    flex-wrap: wrap;
  }

  .marca {
    font-size: 2rem;
  }

  .logo {
    width: 50px;
    height: 50px;
  }

  /* MOSTRAR HAMBURGUESA */
  .menu-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* MENÚ OCULTO */
  nav {
    display: none;
    width: 100%;
    flex-direction: column;
    align-items: center;
    gap: 15px;
    padding: 20px 0 10px;
  }

  /* MENÚ ABIERTO */
  nav.menu-abierto {
    display: flex;
  }

  nav > a {
    font-size: 1.1rem;
  }

  /* DESPLEGABLE EN MÓVIL */
  .inicio-dropdown {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .dropdown-contenido {
    position: static;
    min-width: 220px;
    box-shadow: none;
    background: rgba(255, 255, 255, 0.35);
    text-align: center;
  }

}

@media (max-width: 400px) {

  .header {
    padding: 14px 16px;
  }

  .marca {
    font-size: 1.5rem;
    gap: 8px;
  }

  .logo {
    width: 42px;
    height: 42px;
  }

}

</style>
