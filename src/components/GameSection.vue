<template>
  <section id="game" class="section game-section" v-observe="'fade-in-section'">
    <div class="container">
      <h2 class="section-title">Got a Minute?</h2>
      <p class="section-subtitle">Still deciding whether to contact me? Test your memory in the meantime</p>

      <div class="game-wrapper">
        <!-- Game stats bar -->
        <div class="game-stats">
          <div class="game-stat">
            <span class="game-stat-label">Moves</span>
            <span class="game-stat-value">{{ moves }}</span>
          </div>
          <div class="game-stat">
            <span class="game-stat-label">Pairs</span>
            <span class="game-stat-value">{{ matchedPairs }} / {{ totalPairs }}</span>
          </div>
          <div class="game-stat">
            <span class="game-stat-label">Time</span>
            <span class="game-stat-value">{{ formattedTime }}</span>
          </div>
          <button class="game-reset-btn" @click="resetGame" title="New Game">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 12a9 9 0 1 1 3.5-7.1"/>
              <polyline points="3 2 3 7 8 7"/>
            </svg>
          </button>
        </div>

        <!-- Card grid -->
        <div class="game-grid">
          <div
            v-for="(card, index) in cards"
            :key="card.id"
            class="game-card"
            :class="{
              flipped: card.flipped || card.matched,
              matched: card.matched,
              'shake': card.wrong
            }"
            @click="flipCard(index)"
          >
            <div class="card-inner">
              <div class="card-front">
                <span class="card-symbol">{{ card.symbol }}</span>
              </div>
              <div class="card-back">
                <span class="card-logo">&lt;/&gt;</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Win overlay -->
        <transition name="fade-up">
          <div v-if="gameWon" class="game-win">
            <div class="win-content">
              <span class="win-emoji">🎉</span>
              <h3>Well played!</h3>
              <p>{{ moves }} moves in {{ formattedTime }}</p>
              <p class="win-sub">{{ winMessage }}</p>
              <button class="btn-play-again" @click="resetGame">Play Again</button>
            </div>
          </div>
        </transition>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { vObserve } from '@/composables/useObserve'

const SYMBOLS = ['⚡', '🔥', '💎', '🚀', '🎯', '🧠', '⚙️', '🌐']

const totalPairs = SYMBOLS.length

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function buildDeck() {
  const pairs = [...SYMBOLS, ...SYMBOLS]
  return shuffle(pairs).map((symbol, i) => ({
    id: i,
    symbol,
    flipped: false,
    matched: false,
    wrong: false,
  }))
}

const cards = ref(buildDeck())
const moves = ref(0)
const matchedPairs = ref(0)
const elapsed = ref(0)
const gameWon = ref(false)
const gameStarted = ref(false)
let timerInterval = null
let lockBoard = false

const formattedTime = computed(() => {
  const m = Math.floor(elapsed.value / 60)
  const s = elapsed.value % 60
  return `${m}:${s.toString().padStart(2, '0')}`
})

const winMessage = computed(() => {
  if (moves.value <= 10) return 'Photographic memory? Impressive.'
  if (moves.value <= 16) return 'Sharp mind — just like a good engineer!'
  if (moves.value <= 24) return 'Not bad! A bit of practice and you\'ll ace it.'
  return 'Hey, at least you had fun, right?'
})

function startTimer() {
  if (gameStarted.value) return
  gameStarted.value = true
  timerInterval = setInterval(() => {
    elapsed.value++
  }, 1000)
}

function flipCard(index) {
  if (lockBoard) return
  const card = cards.value[index]
  if (card.flipped || card.matched) return

  startTimer()
  card.flipped = true

  const flippedCards = cards.value.filter(c => c.flipped && !c.matched)
  if (flippedCards.length === 2) {
    moves.value++
    lockBoard = true
    const [a, b] = flippedCards

    if (a.symbol === b.symbol) {
      setTimeout(() => {
        a.matched = true
        b.matched = true
        matchedPairs.value++
        lockBoard = false

        if (matchedPairs.value === totalPairs) {
          clearInterval(timerInterval)
          setTimeout(() => { gameWon.value = true }, 400)
        }
      }, 350)
    } else {
      a.wrong = true
      b.wrong = true
      setTimeout(() => {
        a.flipped = false
        b.flipped = false
        a.wrong = false
        b.wrong = false
        lockBoard = false
      }, 800)
    }
  }
}

function resetGame() {
  clearInterval(timerInterval)
  timerInterval = null
  cards.value = buildDeck()
  moves.value = 0
  matchedPairs.value = 0
  elapsed.value = 0
  gameWon.value = false
  gameStarted.value = false
  lockBoard = false
}

onUnmounted(() => {
  clearInterval(timerInterval)
})
</script>

<style lang="scss" src="./GameSection.scss" scoped></style>
