<template>
  <section id="experience" class="section experience" v-observe="'fade-in-section'">
    <div class="container">
      <h2 class="section-title">Experience</h2>
      <p class="section-subtitle">Where I've worked</p>
      <div class="timeline">
        <div v-for="(exp, i) in experiences" :key="exp.company"
             class="timeline-item"
             :style="{ animationDelay: `${i * 0.15}s` }">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <div class="timeline-header">
              <div>
                <h3>{{ exp.role }}</h3>
                <p class="timeline-company">{{ exp.company }}</p>
              </div>
              <div class="timeline-meta">
                <span class="timeline-period">{{ exp.period }}</span>
                <span class="timeline-location">{{ exp.location }}</span>
              </div>
            </div>
            <p v-if="exp.note" class="timeline-note">{{ exp.note }}</p>
            <ul class="timeline-highlights">
              <li v-for="h in exp.highlights" :key="h">{{ h }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { vObserve } from '@/composables/useObserve'
import { experiences } from '@/data/portfolio'
</script>

<style lang="scss" src="./ExperienceSection.scss" scoped></style>
