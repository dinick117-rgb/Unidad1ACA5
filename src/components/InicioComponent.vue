
<template>

  <!-- PORTADA -->
  <section id="inicio" class="inicio">

    <img
      :src="imagenFondo"
      class="imagen-fondo"
      alt="Festival"
    >

    <div class="contenido">

      <span class="etiqueta">MÚSICA · CULTURA · EXPERIENCIA</span>

      <h1>
        Bienvenid<span class="punto">x</span>
      </h1>

      <p class="descripcion">
        Descubre los artistas que estarán en nuestro festival.
      </p>

      <button @click="mostrarMensaje">
        Conocer más
        <span class="flecha">↗</span>
      </button>

      <p v-if="mensaje" class="mensaje">
        {{ mensaje }}
      </p>

    </div>

  </section>

<div class="separadora"></div>
  <!-- CONÓCENOS -->
  <section id="descripcion">

    <section class="sobre-festival">

      <div class="sobre-texto">

        <span class="etiqueta-seccion">
          SPHERASOUND · 2026
        </span>

        <h2>
          CONOCENO<span>s</span>
        </h2>

        <p class="subtitulo">
          
          Descubre nuevos sonidos y grandes artistas 
        </p>

        <p>
          SpheraSonoro es un festival que reúne música, cultura y
          creatividad en un mismo espacio. 

          Durante varios días podrás recorrer diferentes escenarios,
          vivir presentaciones en vivo, descubrir propuestas musicales,
          participar en actividades y formar parte de momentos que
          permanecerán contigo mucho después de que termine la música.
        </p>

        <div class="frase">
          <span>UNA ESFERA.</span>
          <span>MILES DE SONIDOS.</span>
          <span>INFINITAS EXPERIENCIAS.</span>
        </div>

      </div>

      <div class="sobre-imagen">

        <img
          :src="fotoInicio"
          class="fotoinicio"
          alt="Experiencia SpheraSonoro"
        >

      </div>

    </section>

  </section>

  <div class="separadora"></div>
  <!-- HEADLINERS -->
  <section id="headliners">
    <section class="seccion-contenido">
      <ArtistaComponent />

    </section>

  </section>

<div class="separadora"> </div>
  <!-- ACTIVIDADES -->
  <section id="actividades">

    <section class="seccion-contenido">

      <ActividadesComponent />

    </section>

  </section>


  <div class="separadora"></div>


  <!-- ESCENARIOS -->
  <section id="escenarios">

    <section class="seccion-contenido">

      <div class="encabezado-escenarios">

        <span class="etiqueta-seccion">
          SPHERASOUND · 2026
        </span>

        <h2 class="titulo-escenarios">
          ESCENARIO<span>S</span>
        </h2>

        <p class="subtitulo-escenarios">
          Cuatro espacios, diferentes sonidos y experiencias para descubrir.
        </p>

      </div>

      <SimbologiaComponent />

    </section>

  </section>


  <div class="separadora"></div>


  <!-- MOMENTOS -->
  <section id="momentos">

    <section class="seccion-contenido">

      <MomentsComponent />

    </section>

  </section>

  
<div class="separadora"></div>

</template>


<script setup lang="ts">

import { ref } from 'vue'

import imagenFondo from '../assets/festival.jpg'
import fotoInicio from '../assets/fotoinicio.jpg'

import ArtistaComponent from '../components/ArtistaComponent.vue'
import ActividadesComponent from '../components/ActividadesComponent.vue'
import SimbologiaComponent from '../components/SimbologiaComponent.vue'
import MomentsComponent from '../components/MomentsComponent.vue'


const mensaje = ref('')

function mostrarMensaje() {
  mensaje.value = '¡Desplázate para comenzar!'
}

</script>


<style scoped>

/* =================================
   PORTADA
================================= */

.inicio {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: white;
  width: 100%;
  min-height: 100vh;
  background: #c68dfe;
  overflow: hidden;
  box-sizing: border-box;
}

.imagen-fondo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  z-index: 1;
  opacity: 0.5;
}

.contenido {
  width: 850px;
  max-width: 100%;
  padding: 40px 30px;
  box-sizing: border-box;
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.etiqueta {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 5px;
  line-height: 1.8;
  margin-bottom: 22px;
  color: #eafe37;
  text-transform: uppercase;
}

.inicio h1 {
  font-family: Impact, "Arial Black", sans-serif;
  font-size: clamp(64px, 11vw, 115px);
  font-weight: 900;
  letter-spacing: -3px;
  line-height: 0.95;
  margin: 0 0 30px;
  text-transform: uppercase;
  text-shadow: 4px 4px 0 rgba(0, 0, 0, 0.2);
}

.punto {
  color: #eafe37;
}

.descripcion {
  max-width: 600px;
  font-family: Arial, Helvetica, sans-serif;
  font-size: clamp(17px, 2vw, 21px);
  font-weight: 500;
  line-height: 1.8;
  letter-spacing: 0.3px;
  margin: 0 0 35px;
  color: white;
}


/* =================================
   BOTÓN DE PORTADA
================================= */

button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 16px 28px;
  border: 2px solid #eafe37;
  border-radius: 3px;
  background: #eafe37;
  color: #161616;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.3s, color 0.3s, transform 0.3s;
}

button:hover {
  background: transparent;
  color: white;
  transform: translateY(-3px);
}

.flecha {
  font-size: 20px;
  line-height: 1;
}

.mensaje {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 15px;
  font-weight: 700;
  margin-top: 25px;
  letter-spacing: 0.5px;
}


/* =================================
   CONÓCENOS
================================= */

.sobre-festival {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 60px;

  width: 100%;
  padding: 100px 8%;
  box-sizing: border-box;

  background-color: #eafe37;
}

.sobre-texto {
  text-align: left;
  min-width: 0;
}


/* ETIQUETA */

.sobre-texto .etiqueta-seccion {
  display: block;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 4px;
  line-height: 1.8;
  color: #4f772d;
  margin-bottom: 20px;
  text-align: left;
}


/* TÍTULO CONÓCENOS */

.sobre-texto h2 {
  font-family: Impact, "Arial Black", sans-serif;
  font-size: clamp(52px, 9vw, 100px);
  font-weight: 900;
  letter-spacing: -2px;
  line-height: 0.95;
  margin: 0 0 25px;
  text-transform: uppercase;
  color: #202020;
}

.sobre-texto h2 span {
  display: inline;
  color: #4f772d;
}


/* SUBTÍTULO */

.sobre-texto .subtitulo {
  font-family: Arial, Helvetica, sans-serif;
  font-size: clamp(18px, 2.5vw, 23px);
  font-weight: 700;
  line-height: 1.5;
  color: #161616;
  margin: 0 0 18px;
}


/* TEXTO DESCRIPTIVO */

.sobre-texto p:not(.subtitulo) {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: #161616;
  margin: 0 0 18px;
}


/* FRASE FINAL */

.sobre-texto .frase {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: flex-start;
  margin-top: 30px;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 2px;
  color: #202020;
}

.frase span:not(:last-child)::after {
  content: " /";
  color: #4f772d;
}


/* IMAGEN */

.sobre-imagen {
  width: 100%;
  height: 480px;
  overflow: hidden;
  border-radius: 12px;
}

.sobre-imagen img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}


/* =================================
   SECCIONES GENERALES
================================= */

.seccion-contenido {
  width: 100%;
  box-sizing: border-box;
  padding: 65px 24px;
  background: #f9f1e4;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}


/* ETIQUETAS DE SECCIÓN */

.etiqueta-seccion {
  display: block;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 4px;
  color: #4f772d;
  margin-bottom: 15px;
  text-align: center;
}


/* =================================
   ENCABEZADO DE ESCENARIOS
================================= */

.encabezado-escenarios {
  width: 100%;
  max-width: 850px;
  margin: 0 auto 40px;
  text-align: center;
}


/* TÍTULO */

.encabezado-escenarios .titulo-escenarios {
  font-family: Impact, "Arial Black", sans-serif;
  font-size: clamp(52px, 9vw, 100px);
  font-weight: 900;
  letter-spacing: -2px;
  line-height: 0.95;
  margin: 0 0 25px;
  color: #202020;
  text-transform: uppercase;
}

.titulo-escenarios span {
  color: #4f772d;
}


/* SUBTÍTULO */

.encabezado-escenarios .subtitulo-escenarios {
  font-family: Arial, Helvetica, sans-serif;
  font-size: clamp(18px, 2.5vw, 23px);
  font-weight: 700;
  line-height: 1.5;
  margin: 0;
  color: #1e1d1e;
}


/* DESCRIPCIONES GENERALES */

.descripcion-seccion {
  max-width: 650px;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 16px;
  line-height: 1.7;
  color: #77716f;
  margin: 0 auto 35px;
  text-align: center;
}


/* =================================
   SEPARADORES
================================= */

.separadora {
  width: 100%;
  background-color: #ba74ff;
  padding: 15px 0;
  box-sizing: border-box;
}


/* =================================
   RESPONSIVE - TABLETS
================================= */

@media (max-width: 768px) {

  .sobre-festival {
    grid-template-columns: 1fr;
    gap: 35px;
    padding: 65px 7%;
  }

  .sobre-texto {
    text-align: center;
  }

  .sobre-texto .etiqueta-seccion {
    text-align: center;
  }

  .sobre-texto .frase {
    justify-content: center;
  }

  .sobre-imagen {
    height: 350px;
  }

}


/* =================================
   RESPONSIVE - CELULARES
================================= */

@media (max-width: 600px) {

  .inicio {
    min-height: 100vh;
    padding: 30px 15px;
  }

  .contenido {
    padding: 30px 15px;
  }

  .etiqueta {
    font-size: 10px;
    letter-spacing: 3px;
    margin-bottom: 20px;
  }

  .inicio h1 {
    font-size: clamp(48px, 13vw, 72px);
    letter-spacing: -2px;
    margin-bottom: 25px;
  }

  .descripcion {
    font-size: 16px;
    line-height: 1.7;
    margin-bottom: 28px;
  }

  button {
    padding: 14px 22px;
    font-size: 12px;
  }

  /* CONÓCENOS */

  .sobre-festival {
    padding: 60px 22px;
    gap: 30px;
  }

  .sobre-texto h2 {
    font-size: clamp(43px, 12vw, 65px);
    letter-spacing: -1px;
  }

  .sobre-texto .subtitulo {
    font-size: 18px;
  }

  .sobre-texto p:not(.subtitulo) {
    font-size: 14px;
  }

  .frase {
    gap: 8px;
    font-size: 10px;
    line-height: 1.8;
  }

  .sobre-imagen {
    height: 300px;
  }


  /* SECCIONES */

  .seccion-contenido {
    padding: 50px 15px;
  }


  /* ESCENARIOS */

  .encabezado-escenarios .titulo-escenarios {
    font-size: clamp(43px, 12vw, 65px);
    letter-spacing: -1px;
  }

  .encabezado-escenarios .subtitulo-escenarios {
    font-size: 18px;
  }

  .descripcion-seccion {
    font-size: 14px;
  }

}
/* ACTIVIDADES: ELIMINAR FONDO BEIGE */
#actividades {
  width: 100%;
  margin: 0;
  padding: 0;
  background-color: #eafe37;
}

#actividades .seccion-contenido {
  width: 100%;
  margin: 0;
  padding: 0;
  background-color: #eafe37;
}
/* Quitar el borde beige de Momentos */
#momentos {
  width: 100%;
  margin: 0;
  padding: 0;
  background-color: #eafe37;
}

#momentos .seccion-contenido {
  width: 100%;
  margin: 0;
  padding: 0;
  background-color: #eafe37;
}
</style>
