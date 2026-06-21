<template>
  <section id="about" class="section about" v-observe="'fade-in-section'">
    <div class="container">
      <h2 class="section-title">About Me</h2>
      <p class="section-subtitle">A bit about my background and what drives me</p>
      <div class="about-grid">
        <div class="about-text">
          <p>
            Full-Stack Software Engineer with 4+ years designing, developing, and deploying
            scalable web applications across banking, fashion, retail, and SaaS environments.
          </p>
          <p>
            Strong across the stack — TypeScript, Node.js, and PHP on the back end,
            Vue.js, Nuxt.js, Next.js, and React on the front end — with hands-on
            AWS cloud and CI/CD delivery, focused on performance, maintainability,
            and clean cloud-native architecture.
          </p>
          <div class="about-stats">
            <div class="stat" v-for="(stat, i) in stats" :key="stat.label"
                 :style="{ animationDelay: `${i * 0.15}s` }">
              <span class="stat-value">{{ stat.value }}</span>
              <span class="stat-label">{{ stat.label }}</span>
            </div>
          </div>
        </div>
        <div class="about-visual">
          <div class="code-window">
            <div class="window-header">
              <span class="dot red"></span>
              <span class="dot yellow"></span>
              <span class="dot green"></span>
              <span class="filename">about.ts</span>
            </div>
            <pre class="code-content"><code><span class="kw">const</span> <span class="var">andrea</span> = {
  <span class="key">name</span>: <span class="str">"Andrea D'Auria"</span>,
  <span class="key">role</span>: <span class="str">"Full-Stack Software Engineer"</span>,
  <span class="key">location</span>: <span class="str">"Milan, Italy"</span>,
  <span class="key">stack</span>: [<span class="str">"TypeScript"</span>, <span class="str">"Vue.js"</span>, <span class="str">"Node.js"</span>],
  <span class="key">cloud</span>: [<span class="str">"AWS"</span>, <span class="str">"CI/CD"</span>, <span class="str">"BigQuery"</span>],
  <span class="key">languages</span>: { <span class="key">it</span>: <span class="str">"Native"</span>, <span class="key">en</span>: <span class="str">"C1"</span> }
};</code></pre>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { vObserve } from '@/composables/useObserve'
import { stats } from '@/data/portfolio'
</script>

<style lang="scss" src="./AboutSection.scss" scoped></style>
