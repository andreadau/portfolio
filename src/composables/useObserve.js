/**
 * Intersection Observer directive for fade-in-section animations.
 * Usage: <section v-observe="'fade-in-section'">
 */
export const vObserve = {
  mounted(el, binding) {
    el.classList.add('observe-hidden')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add(binding.value)
          el.classList.remove('observe-hidden')
          observer.unobserve(el)
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
  },
}
