import { ref, onMounted, onUnmounted } from 'vue'

const phrases = [
  'Full-Stack Software Engineer',
  'Vue.js & Node.js Developer',
  'Cloud-Native Builder',
  'Clean Architecture Advocate',
]

export function useTypewriter() {
  const displayedText = ref('')
  let phraseIdx = 0
  let charIdx = 0
  let isDeleting = false
  let typeTimer = null

  function typewrite() {
    const current = phrases[phraseIdx]
    if (!isDeleting) {
      displayedText.value = current.substring(0, charIdx + 1)
      charIdx++
      if (charIdx === current.length) {
        isDeleting = true
        typeTimer = setTimeout(typewrite, 2000)
        return
      }
    } else {
      displayedText.value = current.substring(0, charIdx - 1)
      charIdx--
      if (charIdx === 0) {
        isDeleting = false
        phraseIdx = (phraseIdx + 1) % phrases.length
      }
    }
    typeTimer = setTimeout(typewrite, isDeleting ? 40 : 80)
  }

  onMounted(() => {
    typewrite()
  })

  onUnmounted(() => {
    clearTimeout(typeTimer)
  })

  return { displayedText }
}
