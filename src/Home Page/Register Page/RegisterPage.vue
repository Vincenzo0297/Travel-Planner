<script setup lang="ts">
import { reactive, ref } from 'vue'

const form = reactive({
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
})

const errors = reactive({
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
})

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const isLoading = ref(false)
const registered = ref(false)

function validateName(name: string): string {
  if (!name.trim()) return 'Your name is required'
  if (name.trim().length < 2) return 'Your name must be at least 2 characters'
  return ''
}

function validateEmail(email: string): string {
  if (!email.trim()) return 'Email is required'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email address'
  return ''
}

function validatePassword(password: string): string {
  if (!password) return 'Password is required'
  if (password.length < 8) return 'Use at least 8 characters'
  if (!/[A-Z]/.test(password)) return 'Add at least one uppercase letter'
  if (!/[0-9]/.test(password)) return 'Add at least one number'
  return ''
}

function validateConfirmPassword(password: string): string {
  if (!password) return 'Please confirm your password'
  if (password !== form.password) return 'Those passwords do not match'
  return ''
}

function validate(): boolean {
  errors.fullName = validateName(form.fullName)
  errors.email = validateEmail(form.email)
  errors.password = validatePassword(form.password)
  errors.confirmPassword = validateConfirmPassword(form.confirmPassword)
  return !errors.fullName && !errors.email && !errors.password && !errors.confirmPassword
}

function passwordStrength(password: string): { label: string; color: string; width: string } {
  if (!password) return { label: '', color: '', width: '0%' }

  let score = 0
  if (password.length >= 8) score++
  if (/[A-Z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++
  if (password.length >= 12) score++

  if (score <= 1) return { label: 'Getting started', color: '#e38a73', width: '25%' }
  if (score === 2) return { label: 'A little stronger', color: '#d1a342', width: '50%' }
  if (score === 3) return { label: 'Looking good', color: '#6eaa82', width: '75%' }
  return { label: 'Lovely and strong', color: '#479b7e', width: '100%' }
}

async function handleRegister() {
  if (!validate()) return

  isLoading.value = true
  await new Promise((resolve) => setTimeout(resolve, 700))
  isLoading.value = false
  registered.value = true
}
</script>

<template>
  <main class="auth-page auth-page--register">
    <span class="auth-sparkle auth-sparkle--one" aria-hidden="true">✦</span>
    <span class="auth-sparkle auth-sparkle--two" aria-hidden="true">✧</span>
    <span class="auth-sparkle auth-sparkle--three" aria-hidden="true">✿</span>

    <section class="auth-card" aria-label="Create a Wanderly account">
      <aside class="auth-art">
        <RouterLink class="auth-brand" to="/login" aria-label="Wanderly home">
          <span class="auth-brand__icon" aria-hidden="true">✈</span>
          <span>Wanderly</span>
        </RouterLink>

        <div class="auth-art__copy">
          <span class="auth-eyebrow">GOOD THINGS AHEAD</span>
          <h1>Make room for<br />a little more magic.</h1>
          <p>Save the places you love and make every getaway yours.</p>
        </div>

        <div class="auth-scene" aria-hidden="true">
          <span class="auth-scene__sun">🌞</span>
          <span class="auth-scene__cloud auth-scene__cloud--one">☁️</span>
          <span class="auth-scene__cloud auth-scene__cloud--two">☁️</span>
          <span class="auth-scene__plane">🦋</span>
          <div class="auth-scene__ticket">
            <span class="auth-scene__ticket-label">YOUR LITTLE ESCAPE</span>
            <span class="auth-scene__ticket-emoji">🧳</span>
            <span class="auth-scene__ticket-destination">new memories await</span>
            <span class="auth-scene__ticket-lines"></span>
          </div>
          <span class="auth-scene__flower">✿</span>
          <span class="auth-scene__flower auth-scene__flower--second">✿</span>
        </div>

        <p class="auth-art__footer">Collect moments, not just miles <span>♡</span></p>
      </aside>

      <div class="auth-content">
        <div v-if="registered" class="auth-success">
          <span class="auth-success__emoji" aria-hidden="true">🎉</span>
          <span class="auth-step">YOU’RE ON YOUR WAY</span>
          <h2>Welcome aboard, {{ form.fullName.trim().split(/\s+/)[0] }}!</h2>
          <p>Your next adventure is already looking lovely.</p>
          <RouterLink class="auth-submit auth-submit--link" to="/login">
            Go to sign in <span aria-hidden="true">↗</span>
          </RouterLink>
        </div>

        <template v-else>
          <div class="auth-content__topline">
            <span class="auth-step">A NEW ADVENTURE</span>
            <span class="auth-step__icon" aria-hidden="true">🌼</span>
          </div>

          <header class="auth-heading">
            <h2>Come on in!</h2>
            <p>Make a little space for your next big adventure.</p>
          </header>

          <form class="auth-form auth-form--register" novalidate @submit.prevent="handleRegister">
            <div class="auth-field">
              <label for="register-name">Your name</label>
              <div class="auth-input-wrap" :class="{ 'auth-input-wrap--error': errors.fullName }">
                <span class="auth-input-icon" aria-hidden="true">☺</span>
                <input
                  id="register-name"
                  v-model="form.fullName"
                  type="text"
                  autocomplete="name"
                  placeholder="Alex Explorer"
                  :aria-invalid="Boolean(errors.fullName)"
                  :aria-describedby="errors.fullName ? 'register-name-error' : undefined"
                  @blur="errors.fullName = validateName(form.fullName)"
                />
              </div>
              <p v-if="errors.fullName" id="register-name-error" class="auth-error" role="alert">
                {{ errors.fullName }}
              </p>
            </div>

            <div class="auth-field">
              <label for="register-email">Email address</label>
              <div class="auth-input-wrap" :class="{ 'auth-input-wrap--error': errors.email }">
                <span class="auth-input-icon" aria-hidden="true">✉</span>
                <input
                  id="register-email"
                  v-model="form.email"
                  type="email"
                  autocomplete="email"
                  placeholder="you@example.com"
                  :aria-invalid="Boolean(errors.email)"
                  :aria-describedby="errors.email ? 'register-email-error' : undefined"
                  @blur="errors.email = validateEmail(form.email)"
                />
              </div>
              <p v-if="errors.email" id="register-email-error" class="auth-error" role="alert">
                {{ errors.email }}
              </p>
            </div>

            <div class="auth-field">
              <label for="register-password">Password</label>
              <div class="auth-input-wrap" :class="{ 'auth-input-wrap--error': errors.password }">
                <span class="auth-input-icon" aria-hidden="true">✿</span>
                <input
                  id="register-password"
                  v-model="form.password"
                  :type="showPassword ? 'text' : 'password'"
                  autocomplete="new-password"
                  placeholder="8+ characters, one number"
                  :aria-invalid="Boolean(errors.password)"
                  :aria-describedby="errors.password ? 'register-password-error' : undefined"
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
              <div v-if="form.password" class="mt-2 flex items-center gap-2 text-[10px] font-medium" aria-live="polite">
                <span class="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100">
                  <span
                    class="block h-full rounded-full transition-all duration-300"
                    :style="{ width: passwordStrength(form.password).width, background: passwordStrength(form.password).color }"
                  ></span>
                </span>
                <span :style="{ color: passwordStrength(form.password).color }">
                  {{ passwordStrength(form.password).label }}
                </span>
              </div>
              <p v-else class="auth-hint">At least 8 characters, one uppercase letter and one number.</p>
              <p v-if="errors.password" id="register-password-error" class="auth-error" role="alert">
                {{ errors.password }}
              </p>
            </div>

            <div class="auth-field">
              <label for="register-confirm">Confirm password</label>
              <div class="auth-input-wrap" :class="{ 'auth-input-wrap--error': errors.confirmPassword }">
                <span class="auth-input-icon" aria-hidden="true">♡</span>
                <input
                  id="register-confirm"
                  v-model="form.confirmPassword"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  autocomplete="new-password"
                  placeholder="Type it one more time"
                  :aria-invalid="Boolean(errors.confirmPassword)"
                  :aria-describedby="errors.confirmPassword ? 'register-confirm-error' : undefined"
                  @blur="errors.confirmPassword = validateConfirmPassword(form.confirmPassword)"
                />
                <button
                  class="auth-password-toggle"
                  type="button"
                  :aria-label="showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'"
                  @click="showConfirmPassword = !showConfirmPassword"
                >
                  {{ showConfirmPassword ? '🙈' : '👀' }}
                </button>
              </div>
              <p v-if="errors.confirmPassword" id="register-confirm-error" class="auth-error" role="alert">
                {{ errors.confirmPassword }}
              </p>
            </div>

            <button class="auth-submit" type="submit" :disabled="isLoading">
              <span v-if="isLoading" class="auth-spinner" aria-hidden="true"></span>
              {{ isLoading ? 'Packing your bags...' : 'Start exploring' }}
              <span v-if="!isLoading" aria-hidden="true">↗</span>
            </button>
          </form>

          <p class="auth-switch">
            Already have an account?
            <RouterLink to="/login">Sign in <span aria-hidden="true">♡</span></RouterLink>
          </p>
        </template>
      </div>
    </section>
  </main>
</template>
