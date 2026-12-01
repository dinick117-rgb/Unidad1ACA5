
<template>
    <form class="message-box" @submit.prevent="enviarMensaje">

        <input
            v-model="mensaje"
            type="text"
            placeholder="Escribe tu pregunta..."
            aria-label="Escribe tu mensaje"
            autocomplete="off"
        >

        <button
            type="submit"
            :disabled="!mensaje.trim()"
            aria-label="Enviar mensaje"
        >
            ➤
        </button>

    </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const mensaje = ref('')

const emit = defineEmits<{
    (e: 'send-message', message: string): void
}>()

function enviarMensaje() {
    const texto = mensaje.value.trim()

    if (!texto) return

    emit('send-message', texto)
    mensaje.value = ''
}
</script>

<style scoped>
.message-box {
    display: flex;
    align-items: center;
    gap: 12px;

    /* MÁRGENES EXTERIORES */
    margin: 0 16px 14px;
    padding: 14px 16px;

    border: 1px solid #e7dcef;
    background: #ffffff;
    border-radius: 18px;

    box-sizing: border-box;
}

.message-box input {
    flex: 1;
    min-width: 0;
    padding: 14px 16px;

    border: 1px solid #ddd2e9;
    border-radius: 25px;
    outline: none;

    color: #241b30;
    background: #ffffff;
    font-size: 15px;
}

.message-box input:focus {
    border-color: #a64dff;
}

.message-box button {
    width: 46px;
    height: 46px;
    flex-shrink: 0;

    border: none;
    border-radius: 50%;

    background: #a64dff;
    color: white;
    font-size: 22px;

    cursor: pointer;
    transition: 0.2s;
}

.message-box button:hover:not(:disabled) {
    background: #8d35df;
    transform: scale(1.05);
}

.message-box button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

/* RESPONSIVE */
@media (max-width: 500px) {
    .message-box {
        margin: 0 12px 12px;
        padding: 10px;
        gap: 8px;
    }

    .message-box input {
        padding: 12px;
        font-size: 14px;
    }

    .message-box button {
        width: 42px;
        height: 42px;
    }
}
</style>
