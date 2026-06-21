<template>
  <div class="particles" aria-hidden="true">
    <span v-for="n in 20" :key="n" class="particle" :style="particleStyle(n)"></span>
  </div>
</template>

<script setup>
function particleStyle(n) {
  const seed = n * 37
  return {
    left: `${(seed * 7) % 100}%`,
    top: `${(seed * 13) % 100}%`,
    width: `${3 + (seed % 5)}px`,
    height: `${3 + (seed % 5)}px`,
    animationDuration: `${15 + (seed % 20)}s`,
    animationDelay: `${(seed % 10)}s`,
    opacity: 0.1 + (seed % 30) / 100,
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.particles {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: $z-particles;
}

.particle {
  position: absolute;
  background: $accent;
  border-radius: 50%;
  animation: float linear infinite;
}
</style>
