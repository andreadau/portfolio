<template>
  <section id="skills" class="section skills" v-observe="'fade-in-section'">
    <div class="container">
      <h2 class="section-title">Skills & Tools</h2>
      <p class="section-subtitle">Technologies I work with</p>
      <div class="skill-categories">
        <div v-for="(cat, i) in skillCategories" :key="cat.title"
             class="skill-category-card"
             :style="{ animationDelay: `${i * 0.1}s` }">
          <div class="skill-category-header">
            <div class="skill-category-icon" :style="{ color: cat.color }" v-html="cat.icon"></div>
            <h3>{{ cat.title }}</h3>
          </div>
          <div class="skill-category-items">
            <span v-for="item in cat.items" :key="item" class="skill-tag"
                  :style="{ borderColor: cat.color + '40', color: cat.color }">{{ item }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { vObserve } from '@/composables/useObserve'
import { skillCategories } from '@/data/portfolio'
</script>

<style lang="scss" src="./SkillsSection.scss" scoped></style>
