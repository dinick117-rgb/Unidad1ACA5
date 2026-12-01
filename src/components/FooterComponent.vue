
<template>
  <footer class="footer">

    <div class="footer-contenido">

      <!-- MARCA -->
      <div class="footer-marca">
        <h2>SpheraSonoro</h2>
        <p>La música nos conecta. La experiencia nos une.</p>
      </div>

      <!-- REDES SOCIALES -->
      <div class="footer-redes">
        <h3>SÍGUENOS</h3>

        <div class="redes-iconos">

          <a href="https://instagram.com/spherasonoro" target="_blank" aria-label="Instagram">
            <Instagram :size="23" />
            <span>@spherasonoro</span>
          </a>

          <a href="https://tiktok.com/@spherasonoro" target="_blank" aria-label="TikTok">
            <Music2 :size="23" />
            <span>@spherasonoro</span>
          </a>

          <a href="https://facebook.com/spherasonoro" target="_blank" aria-label="Facebook">
            <Facebook :size="23" />
            <span>SpheraSonoro Festival</span>
          </a>

          <a href="https://x.com/spherasonoro" target="_blank" aria-label="X">
            <Twitter :size="23" />
            <span>@spherasonoro</span>
          </a>

        </div>
      </div>

    </div>

    <!-- COPYRIGHT -->
    <div class="footer-final">
      <p>Proyecto desarrollado con Vue 3</p>
      <p>© 2026 SpheraSonoro. Todos los derechos reservados.</p>
    </div>

  </footer>
</template>

<script setup lang="ts">
import {
  Instagram,
  Facebook,
  Music2,
  Twitter
} from 'lucide-vue-next'
</script>

<style scoped>

.footer {
  background: #eafe37;
  color: #222;
  padding: 40px clamp(20px, 7vw, 100px) 20px;
}

/* CONTENIDO */
.footer-contenido {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 40px;
  padding-bottom: 30px;
}

/* MARCA */
.footer-marca h2 {
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 8px;
}

.footer-marca p {
  font-size: 0.95rem;
}

/* REDES */
.footer-redes h3 {
  font-size: 1rem;
  font-weight: 800;
  margin-bottom: 18px;
  letter-spacing: 2px;
}

.redes-iconos {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.redes-iconos a {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #a64dff;
  text-decoration: none;
  font-size: 0.9rem;
  transition: 0.3s;
}

.redes-iconos a:hover {
  color: #fe4f76;
  transform: translateY(-3px);
}

/* COPYRIGHT */
.footer-final {
  border-top: 1px solid rgba(0, 0, 0, 0.2);
  padding-top: 18px;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 0.85rem;
}

/* RESPONSIVE */
@media (max-width: 700px) {

  .footer-contenido {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .redes-iconos {
    justify-content: center;
  }

  .footer-final {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

}

</style>
