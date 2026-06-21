<template>
  <nav class="navbar" :class="{ scrolled: isScrolled, 'menu-open': mobileOpen }">
    <div class="nav-container">
      <a href="#hero" class="logo" @click.prevent="scrollTo('hero')">
        <span class="logo-bracket">&lt;</span>AD<span class="logo-bracket">/&gt;</span>
      </a>
      <ul class="nav-links">
        <li v-for="(link, i) in navLinks" :key="link.id"
            :style="{ animationDelay: `${i * 0.1}s` }">
          <a :href="'#' + link.id" @click.prevent="scrollTo(link.id)">{{ link.label }}</a>
        </li>
      </ul>
      <button class="mobile-toggle" @click="mobileOpen = !mobileOpen" aria-label="Menu">
        <span :class="{ open: mobileOpen }"></span>
      </button>
    </div>
    <!-- Mobile menu -->
    <transition name="slide-down">
      <div v-if="mobileOpen" class="mobile-menu">
        <a v-for="link in navLinks" :key="link.id"
           :href="'#' + link.id" @click.prevent="scrollTo(link.id); mobileOpen = false">
          {{ link.label }}
        </a>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useScrollState } from '@/composables/useScrollState'
import { navLinks } from '@/data/portfolio'

const { isScrolled } = useScrollState()
const mobileOpen = ref(false)

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style lang="scss" src="./Navbar.scss" scoped></style>
