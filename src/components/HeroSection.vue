<template>
  <section id="hero" class="hero">
    <div class="hero-content">
      <transition name="fade-up" appear>
        <p class="hero-greeting">Hello, I'm</p>
      </transition>
      <transition name="fade-up" appear>
        <h1 class="hero-name" style="animation-delay: 0.2s">
          Andrea <span class="gradient-text">D'Auria</span>
        </h1>
      </transition>
      <transition name="fade-up" appear>
        <div class="hero-typewriter" style="animation-delay: 0.4s">
          <span class="typewriter-prefix">&gt;&nbsp;</span>
          <span class="typewriter-text">{{ displayedText }}</span>
          <span class="typewriter-cursor">|</span>
        </div>
      </transition>
      <transition name="fade-up" appear>
        <div class="hero-cta" style="animation-delay: 0.6s">
          <a href="#experience" class="btn btn-primary" @click.prevent="scrollTo('experience')">
            View My Experience
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a href="#contact" class="btn btn-outline" @click.prevent="scrollTo('contact')">Get In Touch</a>
        </div>
      </transition>
    </div>
    <div class="scroll-indicator" @click="scrollTo('about')">
      <div class="mouse">
        <div class="wheel"></div>
      </div>
      <span>Scroll</span>
    </div>
  </section>
</template>

<script setup>
import { useTypewriter } from '@/composables/useTypewriter'

const { displayedText } = useTypewriter()

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style lang="scss" src="./HeroSection.scss" scoped></style>
