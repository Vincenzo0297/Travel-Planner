<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const form = reactive({
  email: '',
  password: '',
})

const errors = reactive({
  email: '',
  password: '',
})

const showPassword = ref(false)
const isLoading = ref(false)

function validateEmail(email: string): string {
  if (!email.trim()) return 'Email is required'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email address'
  return ''
}

function validatePassword(password: string): string {
  if (!password) return 'Password is required'
  if (password.length < 6) return 'Password must be at least 6 characters'
  return ''
}

function validate(): boolean {
  errors.email = validateEmail(form.email)
  errors.password = validatePassword(form.password)
  return !errors.email && !errors.password
}

async function handleLogin() {
  if (!validate()) return

  isLoading.value = true
  await new Promise((resolve) => setTimeout(resolve, 700))
  isLoading.value = false
  await router.push('/planner')
}
</script>

<template>
  <main class="auth-page">
    <span class="auth-sparkle auth-sparkle--one" aria-hidden="true">✦</span>
    <span class="auth-sparkle auth-sparkle--two" aria-hidden="true">✧</span>
    <span class="auth-sparkle auth-sparkle--three" aria-hidden="true">✦</span>

    <section class="auth-card" aria-label="Sign in to Wanderly">
      <aside class="auth-art">
        <RouterLink class="auth-brand" to="/login" aria-label="Wanderly home">
          <span class="auth-brand__icon" aria-hidden="true">✈</span>
          <span>Wanderly</span>
        </RouterLink>

        <div class="auth-art__copy">
          <span class="auth-eyebrow">YOUR NEXT CHAPTER</span>
          <h1>Adventure is<br />just around the bend.</h1>
          <p>Pick up where you left off and let the daydreaming begin.</p>
        </div>

        <div class="auth-scene" aria-hidden="true">
          <span class="auth-scene__sun">☀️</span>
          <span class="auth-scene__cloud auth-scene__cloud--one">☁️</span>
          <span class="auth-scene__cloud auth-scene__cloud--two">☁️</span>
          <span class="auth-scene__plane">✈️</span>
          <div class="auth-scene__ticket">
            <span class="auth-scene__ticket-label">BOARDING PASS</span>
            <span class="auth-scene__ticket-emoji">🌴</span>
            <span class="auth-scene__ticket-destination">somewhere lovely</span>
            <span class="auth-scene__ticket-lines"></span>
          </div>
          <span class="auth-scene__flower">✿</span>
          <span class="auth-scene__flower auth-scene__flower--second">✿</span>
        </div>

        <p class="auth-art__footer">A little more wonder, one trip at a time <span>♡</span></p>
      </aside>

      <div class="auth-content">
        <div class="auth-content__topline">
          <span class="auth-step">WELCOME BACK</span>
          <span class="auth-step__icon" aria-hidden="true">🌷</span>
        </div>

        <header class="auth-heading">
          <h2>Let’s get you going!</h2>
          <p>Sign in to find your next happy place.</p>
        </header>

        <form class="auth-form" novalidate @submit.prevent="handleLogin">
          <div class="auth-field">
            <label for="login-email">Email address</label>
            <div class="auth-input-wrap" :class="{ 'auth-input-wrap--error': errors.email }">
              <span class="auth-input-icon" aria-hidden="true">✉</span>
              <input
                id="login-email"
                v-model="form.email"
                type="email"
                autocomplete="email"
                placeholder="you@example.com"
                :aria-invalid="Boolean(errors.email)"
                :aria-describedby="errors.email ? 'login-email-error' : undefined"
                @blur="errors.email = validateEmail(form.email)"
              />
            </div>
            <p v-if="errors.email" id="login-email-error" class="auth-error" role="alert">
              {{ errors.email }}
            </p>
          </div>

          <div class="auth-field">
            <label for="login-password">Password</label>
            <div class="auth-input-wrap" :class="{ 'auth-input-wrap--error': errors.password }">
              <span class="auth-input-icon" aria-hidden="true">✿</span>
              <input
                id="login-password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                placeholder="At least 6 characters"
                :aria-invalid="Boolean(errors.password)"
                :aria-describedby="errors.password ? 'login-password-error' : undefined"
                @blur="errors.password = validatePassword(form.password)"
              />
              <button
                class="auth-password-toggle"
                type="button"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? '🙈' : '👀' }}
              </button>
            </div>
            <p v-if="errors.password" id="login-password-error" class="auth-error" role="alert">
              {{ errors.password }}
            </p>
          </div>

          <button class="auth-submit" type="submit" :disabled="isLoading">
            <span v-if="isLoading" class="auth-spinner" aria-hidden="true"></span>
            {{ isLoading ? 'One little moment...' : 'Let’s go explore' }}
            <span v-if="!isLoading" aria-hidden="true">↗</span>
          </button>
        </form>

        <p class="auth-switch">
          New around here?
          <RouterLink to="/register">Create an account <span aria-hidden="true">♡</span></RouterLink>
        </p>
        <p class="auth-note"><span aria-hidden="true">☁</span> Your next great story starts here.</p>
      </div>
    </section>
  </main>
</template>
