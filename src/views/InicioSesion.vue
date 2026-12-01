
<template>
  <section class="login-container">
    <div class="login-card">

      <div class="login-header">
        <h1>¡Bienvenido!</h1>
        <p>Inicia sesión para continuar</p>
      </div>

      <form @submit.prevent="iniciarSesionUsuario">

        <div class="form-group">
          <label for="correo">Correo electrónico</label>
          <input
            type="email"
            id="correo"
            v-model="correo"
            placeholder="Ingresa tu correo"
            required
          >
        </div>

        <div class="form-group">
          <label for="password">Contraseña</label>
          <input
            type="password"
            id="password"
            v-model="password"
            placeholder="Ingresa tu contraseña"
            required
          >
        </div>

        <button
          type="submit"
          class="btn-login"
          :disabled="cargando"
        >
          {{ cargando ? 'Verificando...' : 'Iniciar sesión' }}
        </button>

        <p v-if="error" class="error">
          {{ error }}
        </p>

      </form>

    </div>
  </section>
</template>

<script setup lang="ts">

import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { iniciarSesion as guardarSesion } from '../utils/sesion'

const router = useRouter()

const correo = ref('')
const password = ref('')
const cargando = ref(false)
const error = ref('')

const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY

function cargarRecaptcha(): Promise<void> {
  return new Promise((resolve, reject) => {

    if (window.grecaptcha) {
      window.grecaptcha.ready(() => resolve())
      return
    }

    const script = document.createElement('script')

    script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`
    script.async = true
    script.defer = true

    script.onload = () => {
      window.grecaptcha.ready(() => resolve())
    }

    script.onerror = () => {
      reject(new Error('No se pudo cargar reCAPTCHA'))
    }

    document.head.appendChild(script)
  })
}

const iniciarSesionUsuario = async () => {

  if (cargando.value) return

  cargando.value = true
  error.value = ''

  try {

    if (!siteKey) {
      throw new Error('No se encontró la Site Key de reCAPTCHA')
    }

    await cargarRecaptcha()

    const token = await window.grecaptcha.execute(
      siteKey,
      { action: 'login' }
    )

    const respuesta = await fetch(
      'http://localhost:3001/api/verify-captcha',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ token })
      }
    )

    const resultado = await respuesta.json()

    if (!respuesta.ok || !resultado.success) {
      throw new Error(
        resultado.message || 'CAPTCHA rechazado'
      )
    }

    guardarSesion(correo.value)

    alert('¡Bienvenido a SpheraSound!')

    await router.push('/carrito')

  } catch (err) {

    console.error('ERROR COMPLETO:', err)

    error.value = err instanceof Error
      ? err.message
      : 'No fue posible verificar el CAPTCHA.'

  } finally {

    cargando.value = false

  }
}

</script>

<style scoped>

.login-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f9f1e4;
  padding: 20px;
}

.login-card {
  background: white;
  width: 100%;
  max-width: 420px;
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 8px 25px rgba(0,0,0,0.10);
}

.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.login-header h1 {
  color: #474447;
  font-size: 30px;
  margin-bottom: 10px;
}

.login-header p {
  color: #777;
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
}

.form-group label {
  color: #474447;
  font-weight: bold;
  margin-bottom: 8px;
}

.form-group input {
  padding: 13px;
  border: 1px solid #ddd;
  border-radius: 10px;
  outline: none;
  font-size: 15px;
}

.form-group input:focus {
  border-color: #2f89f9;
}

.btn-login {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 10px;
  background: #fe4f76;
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.btn-login:hover {
  background: #e83d65;
  transform: translateY(-2px);
}

.btn-login:disabled {
  opacity: 0.7;
  cursor: wait;
}

.error {
  color: #c62828;
  text-align: center;
  font-size: 13px;
  margin-top: 15px;
}

</style>
