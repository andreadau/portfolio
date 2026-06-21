<template>
  <section id="education" class="section education-section" v-observe="'fade-in-section'">
    <div class="container">
      <h2 class="section-title">Education</h2>
      <p class="section-subtitle">My academic journey and training</p>
      <div class="education-grid">
        <div v-for="(edu, i) in education" :key="edu.title"
             class="education-card"
             :style="{ animationDelay: `${i * 0.15}s` }">
          <div class="education-type">{{ edu.type }}</div>
          <h3>{{ edu.title }}</h3>
          <p class="education-institution">{{ edu.institution }}</p>
          <p v-if="edu.location" class="education-location">{{ edu.location }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { vObserve } from '@/composables/useObserve'
import { education } from '@/data/portfolio'
</script>

<style lang="scss" src="./EducationSection.scss" scoped></style>
