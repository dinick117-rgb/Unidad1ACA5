
<template>
  <section class="chat-ayuda">
    <div class="encabezado-chat">
      <h3>🎵 Ayuda SpheraSonoro</h3>
      <p>¡Hola! Selecciona una pregunta para comenzar.</p>
    </div>

    <div class="preguntas">
      <p class="titulo-preguntas">Preguntas frecuentes</p>

      <button
        v-for="pregunta in preguntas"
        :key="pregunta"
        class="boton-pregunta"
        @click="responderPregunta(pregunta)"
        :disabled="cargando"
      >
        {{ pregunta }}
      </button>
    </div>

    <div class="mensajes" ref="contenedorMensajes">
      <ChatMessage
        v-for="mensaje in mensajes"
        :key="mensaje.id"
        :message="mensaje"
      />

      <p v-if="cargando" class="estado">
        Buscando una respuesta...
      </p>

      <p v-if="error" class="error">
        {{ error }}
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'
import ChatMessage from '../components/chat/ChatMessage.vue'
import type { ChatMessage as Mensaje } from '../interfaces/chatmessage.interface'

const preguntas = [
  '¿Abrá conciertos en Diciembre 2026?',
  '¿Liberaran boletos?',
  '¿Venderan merch en el concierto?',
  '¿Se anunciaran más presentaciones proximamente?'
]

const mensajes = ref<Mensaje[]>([
  {
    id: 1,
    message: '¡Bienvenido! Elige una pregunta de la lista.',
    isUser: false
  }
])

const cargando = ref(false)
const error = ref('')
const contenedorMensajes = ref<HTMLElement | null>(null)
let siguienteId = 2

async function responderPregunta(pregunta: string) {
  if (cargando.value) return

  mensajes.value.push({
    id: siguienteId++,
    message: pregunta,
    isUser: true
  })

  cargando.value = true
  error.value = ''
  await desplazarAlFinal()

  try {
    const respuesta = await fetch('https://yesno.wtf/api')

    if (!respuesta.ok) {
      throw new Error('No se pudo obtener una respuesta.')
    }

    const datos: {
      answer: string
      image: string
    } = await respuesta.json()

    let textoRespuesta = ''

    if (datos.answer === 'yes') {
      textoRespuesta = '¡Sí! Proximanete habra anuncio'
    } else if (datos.answer === 'no') {
      textoRespuesta = 'No, lo siento'
    } else {
      textoRespuesta = 'Quizás. ¡Depende del artista!'
    }

    mensajes.value.push({
      id: siguienteId++,
      message: textoRespuesta,
      image: datos.image,
      isUser: false
    })
  } catch {
    error.value = 'No pude conectarme. Intenta nuevamente.'
  } finally {
    cargando.value = false
    await desplazarAlFinal()
  }
}

async function desplazarAlFinal() {
  await nextTick()

  if (contenedorMensajes.value) {
    contenedorMensajes.value.scrollTop =
      contenedorMensajes.value.scrollHeight
  }
}
</script>


<style scoped>
/* CONTENEDOR PRINCIPAL */
.chat-ayuda {
  display: flex;
  flex-direction: column;
  gap: 20px;

  /* MÁRGENES INTERNOS */
  width: 100%;
  box-sizing: border-box;
  padding: 22px 24px;

  color: #474447;
}

/* ENCABEZADO */
.encabezado-chat {
  padding: 0 2px;
}

.encabezado-chat h3 {
  margin: 0 0 12px;
  color: #7547c8;
  font-size: 20px;
}

.encabezado-chat p {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
}

/* PREGUNTAS FRECUENTES */
.preguntas {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
}

.titulo-preguntas {
  margin: 0 0 5px;
  font-weight: bold;
  font-size: 15px;
}

.boton-pregunta {
  width: 100%;
  box-sizing: border-box;

  border: 1px solid #d9c9f4;
  background: #f7f2ff;
  color: #474447;

  border-radius: 12px;
  padding: 12px 15px;

  text-align: left;
  cursor: pointer;
  font-size: 14px;
  line-height: 1.5;

  transition: background 0.2s;
}

.boton-pregunta:hover {
  background: #e9dcff;
}

.boton-pregunta:disabled {
  opacity: 0.6;
  cursor: wait;
}

/* HISTORIAL DE MENSAJES */
.mensajes {
  display: flex;
  flex-direction: column;
  gap: 12px;

  width: 100%;
  box-sizing: border-box;

  max-height: 260px;
  overflow-y: auto;

  /* Separación de las burbujas */
  padding: 12px 4px;
}

/* ESTADOS */
.estado {
  color: #7547c8;
  font-size: 13px;
  margin: 8px 12px;
}

.error {
  color: #c62828;
  font-size: 13px;
  margin: 8px 12px;
}

/* RESPONSIVE */
@media (max-width: 500px) {
  .chat-ayuda {
    padding: 18px 16px;
    gap: 18px;
  }

  .encabezado-chat h3 {
    font-size: 18px;
  }

  .boton-pregunta {
    padding: 11px 12px;
    font-size: 13px;
  }

  .mensajes {
    padding: 10px 2px;
  }
}
</style>
