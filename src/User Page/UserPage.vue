<script setup lang="ts">
import { computed, reactive, ref } from 'vue'

type ItineraryItem = {
  id: number
  activity: string
  location: string
  address: string
  date: string
  time: string
  notes: string
}

type Expense = {
  id: number
  name: string
  category: string
  amount: number
}

const budget = reactive({
  amount: 1500,
  currency: 'USD',
})
const itinerary = ref<ItineraryItem[]>([])
const newItineraryItem = reactive({
  activity: '',
  location: '',
  address: '',
  date: '',
  time: '',
  notes: '',
})
const expenses = ref<Expense[]>([])
const itineraryError = ref('')
const newExpense = reactive({
  name: '',
  category: 'Food',
  amount: 0,
})
const expenseError = ref('')
let nextItineraryId = 1
let nextExpenseId = 1

const sortedItinerary = computed(() =>
  [...itinerary.value].sort((first, second) =>
    `${first.date}T${first.time}`.localeCompare(`${second.date}T${second.time}`),
  ),
)
const itineraryDays = computed(() => {
  const firstItem = sortedItinerary.value[0]
  if (!firstItem) return []

  const firstDay = dateOrdinal(firstItem.date)
  const days: { date: string; dayNumber: number; items: ItineraryItem[] }[] = []

  for (const item of sortedItinerary.value) {
    let day = days.find((entry) => entry.date === item.date)
    if (!day) {
      day = {
        date: item.date,
        dayNumber: dateOrdinal(item.date) - firstDay + 1,
        items: [],
      }
      days.push(day)
    }
    day.items.push(item)
  }

  return days
})
const totalExpenses = computed(() =>
  expenses.value.reduce((total, expense) => total + expense.amount, 0),
)
const remainingBudget = computed(() => Number(budget.amount || 0) - totalExpenses.value)
const budgetProgress = computed(() => {
  const amount = Number(budget.amount || 0)
  return amount > 0 ? Math.min((totalExpenses.value / amount) * 100, 100) : 0
})

function formatMoney(amount: number): string {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: budget.currency,
    maximumFractionDigits: 2,
  }).format(amount)
}

function dateOrdinal(date: string): number {
  const [year, month, day] = date.split('-').map(Number)
  return Date.UTC(year, month - 1, day) / 86_400_000
}

function addItineraryItem() {
  const activity = newItineraryItem.activity.trim()
  const location = newItineraryItem.location.trim()
  if (!activity || !location || !newItineraryItem.date || !newItineraryItem.time) {
    itineraryError.value = 'Add an activity, location, date, and time to your itinerary.'
    return
  }

  itinerary.value.push({
    id: nextItineraryId++,
    activity,
    location,
    address: newItineraryItem.address.trim(),
    date: newItineraryItem.date,
    time: newItineraryItem.time,
    notes: newItineraryItem.notes.trim(),
  })
  newItineraryItem.activity = ''
  newItineraryItem.location = ''
  newItineraryItem.address = ''
  newItineraryItem.date = ''
  newItineraryItem.time = ''
  newItineraryItem.notes = ''
  itineraryError.value = ''
}

function removeItineraryItem(id: number) {
  itinerary.value = itinerary.value.filter((item) => item.id !== id)
}

function formatItineraryDate(date: string): string {
  const [year, month, day] = date.split('-').map(Number)
  return new Intl.DateTimeFormat(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(new Date(year, month - 1, day))
}

function formatItineraryTime(time: string): string {
  const [hours, minutes] = time.split(':').map(Number)
  return new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(2000, 0, 1, hours, minutes))
}

function addExpense() {
  const name = newExpense.name.trim()
  if (!name) {
    expenseError.value = 'Give this expense a name first.'
    return
  }
  if (!Number.isFinite(newExpense.amount) || newExpense.amount <= 0) {
    expenseError.value = 'Enter an amount greater than zero.'
    return
  }

  expenses.value.unshift({
    id: nextExpenseId++,
    name,
    category: newExpense.category,
    amount: newExpense.amount,
  })
  newExpense.name = ''
  newExpense.amount = 0
  expenseError.value = ''
}

function removeExpense(id: number) {
  expenses.value = expenses.value.filter((expense) => expense.id !== id)
}

function categoryEmoji(category: string): string {
  const icons: Record<string, string> = {
    Transport: '🚆',
    Stay: '🛏️',
    Food: '🍜',
    Activities: '🎟️',
    Shopping: '🛍️',
    Other: '✨',
  }
  return icons[category] ?? '✨'
}
</script>

<template>
  <main class="min-h-screen bg-[#fffaf6] text-[#443d39]">
    <header class="border-b border-[#eee5dd] bg-white/80">
      <div class="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-4 sm:px-6">
        <RouterLink to="/planner" class="flex items-center gap-2.5 font-extrabold tracking-tight text-[#493c38] no-underline">
          <span class="grid size-9 place-items-center rounded-xl bg-[#fae3d9] text-lg text-[#a45e62]">✈</span>
          <span class="text-xl">Wanderly</span>
        </RouterLink>
        <span class="hidden text-[10px] font-extrabold tracking-[0.18em] text-[#a17d70] sm:block">
          MY TRAVEL PLANNER
        </span>
        <RouterLink
          to="/login"
          class="rounded-full border border-[#eee5dd] bg-white px-4 py-2 text-xs font-bold text-[#776a62] transition hover:border-[#d8b8ad] hover:text-[#9c4c5a]"
        >
          Sign out
        </RouterLink>
      </div>
    </header>

    <div class="mx-auto max-w-6xl px-4 sm:px-6">
      <section class="relative my-6 flex min-h-48 items-center justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#fbe6db] via-[#f8e9df] to-[#e6f1e5] px-6 py-8 sm:my-8 sm:px-10">
        <div class="relative z-10 max-w-2xl">
          <span class="inline-flex items-center gap-2 rounded-full bg-white/65 px-3 py-1.5 text-[10px] font-extrabold tracking-[0.15em] text-[#a05f68]">
            <span aria-hidden="true">✦</span> YOUR NEXT ADVENTURE
          </span>
          <h1 class="mt-3 text-3xl font-extrabold tracking-tight text-[#403832] sm:text-4xl">
            Plan your days, one stop at a time.
          </h1>
          <p class="mt-2 max-w-xl text-sm leading-6 text-[#756860]">
            Add the places you want to go, then keep your timing and trip spending close by.
          </p>
        </div>
        <div class="absolute -right-4 bottom-0 grid size-40 rotate-[-8deg] place-items-center rounded-[45%_55%_55%_45%] bg-white/45 sm:relative sm:right-0 sm:size-44">
          <span class="absolute left-6 top-5 text-3xl" aria-hidden="true">☁️</span>
          <span class="text-5xl" aria-hidden="true">✈️</span>
          <span class="absolute bottom-3 right-6 text-3xl" aria-hidden="true">🌷</span>
        </div>
      </section>

      <div class="grid items-start gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(310px,0.85fr)]">
        <div class="grid gap-5">
          <section class="rounded-2xl border border-[#eee5dd] bg-white p-5 shadow-[0_8px_24px_rgba(89,66,52,0.05)] sm:p-6" aria-labelledby="itinerary-heading">
            <div class="flex items-center gap-3">
              <span class="grid size-11 place-items-center rounded-[14px] bg-[#fff0e8] text-xl" aria-hidden="true">🗓️</span>
              <div>
                <p class="text-[9px] font-extrabold tracking-[0.15em] text-[#a49a91]">YOUR DAYS, YOUR WAY</p>
                <h2 id="itinerary-heading" class="mt-0.5 text-lg font-extrabold text-[#493f39]">Itinerary</h2>
              </div>
            </div>

            <p class="mt-2 text-xs leading-5 text-[#93877f]">
              Add a stop with its location and schedule. Day numbers start from your earliest itinerary date.
            </p>

            <form class="mt-5 grid gap-4 sm:grid-cols-2" novalidate @submit.prevent="addItineraryItem">
              <label class="grid gap-1.5 text-xs font-bold text-[#625850]" for="itinerary-activity">
                Activity
                <input
                  id="itinerary-activity"
                  v-model="newItineraryItem.activity"
                  class="h-11 rounded-xl border border-[#eee6e0] bg-[#fffdfa] px-3 text-sm font-medium outline-none transition placeholder:text-[#b6aaa2] focus:border-[#cb8c89] focus:ring-4 focus:ring-[#cb8c89]/15"
                  type="text"
                  placeholder="Visit the bamboo grove"
                  @input="itineraryError = ''"
                />
              </label>

              <label class="grid gap-1.5 text-xs font-bold text-[#625850]" for="itinerary-location">
                Location
                <input
                  id="itinerary-location"
                  v-model="newItineraryItem.location"
                  class="h-11 rounded-xl border border-[#eee6e0] bg-[#fffdfa] px-3 text-sm font-medium outline-none transition placeholder:text-[#b6aaa2] focus:border-[#cb8c89] focus:ring-4 focus:ring-[#cb8c89]/15"
                  type="text"
                  placeholder="Arashiyama, Kyoto"
                  @input="itineraryError = ''"
                />
              </label>

              <label class="grid gap-1.5 text-xs font-bold text-[#625850] sm:col-span-2" for="itinerary-address">
                Address details <span class="font-medium text-[#a49a91]">(optional)</span>
                <input
                  id="itinerary-address"
                  v-model="newItineraryItem.address"
                  class="h-11 rounded-xl border border-[#eee6e0] bg-[#fffdfa] px-3 text-sm font-medium outline-none transition placeholder:text-[#b6aaa2] focus:border-[#cb8c89] focus:ring-4 focus:ring-[#cb8c89]/15"
                  type="text"
                  placeholder="Street address, building, or meeting point"
                />
              </label>

              <label class="grid gap-1.5 text-xs font-bold text-[#625850]" for="itinerary-date">
                Date
                <input
                  id="itinerary-date"
                  v-model="newItineraryItem.date"
                  class="h-11 rounded-xl border border-[#eee6e0] bg-[#fffdfa] px-3 text-sm font-medium outline-none transition focus:border-[#cb8c89] focus:ring-4 focus:ring-[#cb8c89]/15"
                  type="date"
                  @input="itineraryError = ''"
                />
              </label>

              <label class="grid gap-1.5 text-xs font-bold text-[#625850]" for="itinerary-time">
                Time
                <input
                  id="itinerary-time"
                  v-model="newItineraryItem.time"
                  class="h-11 rounded-xl border border-[#eee6e0] bg-[#fffdfa] px-3 text-sm font-medium outline-none transition focus:border-[#cb8c89] focus:ring-4 focus:ring-[#cb8c89]/15"
                  type="time"
                  @input="itineraryError = ''"
                />
              </label>

              <label class="grid gap-1.5 text-xs font-bold text-[#625850] sm:col-span-2" for="itinerary-notes">
                Notes <span class="font-medium text-[#a49a91]">(optional)</span>
                <textarea
                  id="itinerary-notes"
                  v-model="newItineraryItem.notes"
                  class="min-h-20 resize-y rounded-xl border border-[#eee6e0] bg-[#fffdfa] px-3 py-2.5 text-sm font-medium outline-none transition placeholder:text-[#b6aaa2] focus:border-[#cb8c89] focus:ring-4 focus:ring-[#cb8c89]/15"
                  placeholder="Tickets booked, meeting point, or anything to remember..."
                ></textarea>
              </label>

              <button
                class="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#b97873] text-xs font-extrabold text-white transition hover:bg-[#a96866] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b97873] sm:col-span-2"
                type="submit"
              >
                Add to itinerary <span aria-hidden="true">＋</span>
              </button>
              <p v-if="itineraryError" class="text-xs text-[#b65258] sm:col-span-2" role="alert">
                {{ itineraryError }}
              </p>
            </form>

            <div class="mt-6 flex items-center justify-between border-b border-[#f0eae5] pb-2 text-[10px] font-extrabold text-[#82776f]">
              <span>Planned stops</span>
              <span>{{ itinerary.length }}</span>
            </div>

            <div v-if="itineraryDays.length" class="mt-3 grid gap-3">
              <section
                v-for="day in itineraryDays"
                :key="day.date"
                class="overflow-hidden rounded-xl border border-[#f0eae5] bg-[#fffdfa]"
                :aria-label="`Day ${day.dayNumber}, ${formatItineraryDate(day.date)}`"
              >
                <header class="flex items-center gap-2 border-b border-[#f0eae5] bg-[#fff9f3] px-3 py-2.5">
                  <span class="rounded-full bg-[#fae8df] px-2.5 py-1 text-[9px] font-extrabold tracking-wide text-[#a05f68]">
                    DAY {{ day.dayNumber }}
                  </span>
                  <h3 class="text-xs font-extrabold text-[#625850]">{{ formatItineraryDate(day.date) }}</h3>
                </header>
                <ol class="divide-y divide-[#f3efeb] px-3">
                  <li
                    v-for="item in day.items"
                    :key="item.id"
                    class="flex min-w-0 items-start gap-3 py-3"
                  >
                    <time
                      class="mt-0.5 shrink-0 rounded-lg bg-[#f7f3ff] px-2 py-1.5 text-[10px] font-extrabold text-[#8171a0]"
                      :datetime="`${item.date}T${item.time}`"
                    >
                      {{ formatItineraryTime(item.time) }}
                    </time>
                    <div class="min-w-0 flex-1">
                      <p class="truncate text-sm font-extrabold text-[#493f39]">{{ item.activity }}</p>
                      <p class="mt-1 flex items-start gap-1.5 text-xs text-[#8b7e75]">
                        <span aria-hidden="true">📍</span>
                        <span>{{ item.location }}</span>
                      </p>
                      <p v-if="item.address" class="mt-1 break-words text-xs leading-5 text-[#8b7e75]">
                        <span class="mr-1" aria-hidden="true">⌖</span>{{ item.address }}
                      </p>
                      <p v-if="item.notes" class="mt-2 whitespace-pre-wrap text-xs leading-5 text-[#93877f]">
                        {{ item.notes }}
                      </p>
                    </div>
                    <button
                      class="grid size-7 shrink-0 place-items-center rounded-lg text-lg leading-none text-[#a99e98] transition hover:bg-[#fff0ef] hover:text-[#b76469]"
                      type="button"
                      :aria-label="`Remove ${item.activity} from itinerary`"
                      @click="removeItineraryItem(item.id)"
                    >
                      ×
                    </button>
                  </li>
                </ol>
              </section>
            </div>
            <p v-else class="mt-4 rounded-xl bg-[#fff9f3] px-4 py-5 text-center text-xs leading-5 text-[#a09790]">
              Your itinerary is waiting for its first stop. Add a place and a time to get started ✨
            </p>
          </section>
        </div>

        <aside class="grid gap-5">
          <section class="rounded-2xl border border-[#eee5dd] bg-white p-5 shadow-[0_8px_24px_rgba(89,66,52,0.05)] sm:p-6" aria-labelledby="budget-heading">
            <div class="flex items-center gap-3">
              <span class="grid size-11 place-items-center rounded-[14px] bg-[#eaf5ed] text-xl" aria-hidden="true">💸</span>
              <div>
                <p class="text-[9px] font-extrabold tracking-[0.15em] text-[#a49a91]">MONEY MATTERS</p>
                <h2 id="budget-heading" class="mt-0.5 text-lg font-extrabold text-[#493f39]">Trip budget</h2>
              </div>
            </div>

            <label class="mt-5 grid gap-1.5 text-xs font-bold text-[#625850]" for="trip-budget">
              Set your budget
              <span class="flex h-11 overflow-hidden rounded-xl border border-[#eee6e0] bg-[#fffdfa] focus-within:border-[#8cb49a] focus-within:ring-4 focus-within:ring-[#8cb49a]/15">
                <input
                  id="trip-budget"
                  v-model.number="budget.amount"
                  class="h-full min-w-0 flex-1 border-0 bg-transparent px-3 text-sm font-semibold text-[#4c443f] outline-none"
                  type="number"
                  min="0"
                  step="50"
                  aria-label="Trip budget amount"
                />
                <select
                  v-model="budget.currency"
                  class="h-full w-[78px] border-0 border-l border-[#eee6e0] bg-[#fffdfa] px-2 text-xs font-bold text-[#756a62] outline-none"
                  aria-label="Budget currency"
                >
                  <option value="USD">USD</option>
                  <option value="SGD">SGD</option>
                  <option value="MYR">MYR</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="AUD">AUD</option>
                  <option value="JPY">JPY</option>
                </select>
              </span>
            </label>

            <div class="mt-5 flex items-end justify-between gap-3">
              <div class="grid gap-1">
                <span class="text-[10px] text-[#9c9189]">Spent so far</span>
                <strong class="text-lg font-extrabold tracking-tight text-[#4d554c]">{{ formatMoney(totalExpenses) }}</strong>
              </div>
              <div class="grid gap-1 text-right">
                <span class="text-[10px] text-[#9c9189]">{{ remainingBudget < 0 ? 'Over budget' : 'Left to spend' }}</span>
                <strong class="text-lg font-extrabold tracking-tight" :class="remainingBudget < 0 ? 'text-[#c26468]' : 'text-[#5d9471]'">
                  {{ formatMoney(Math.abs(remainingBudget)) }}
                </strong>
              </div>
            </div>
            <div
              class="mt-4 h-1.5 overflow-hidden rounded-full bg-[#ecf1eb]"
              role="progressbar"
              :aria-valuenow="Math.round(budgetProgress)"
              aria-valuemin="0"
              aria-valuemax="100"
              :aria-label="`${Math.round(budgetProgress)}% of budget spent`"
            >
              <span
                class="block h-full rounded-full transition-[width]"
                :class="remainingBudget < 0 ? 'bg-gradient-to-r from-[#e4a181] to-[#c86669]' : 'bg-gradient-to-r from-[#9dc7a4] to-[#609a79]'"
                :style="{ width: `${budgetProgress}%` }"
              ></span>
            </div>
            <p class="mt-3 text-[10px] leading-5 text-[#938a82]">
              <span aria-hidden="true">{{ remainingBudget < 0 ? '🫣' : '🌱' }}</span>
              {{ remainingBudget < 0 ? 'A little over your planned budget.' : 'You’re doing great—keep an eye on the little extras!' }}
            </p>
          </section>

          <section class="rounded-2xl border border-[#eee5dd] bg-white p-5 shadow-[0_8px_24px_rgba(89,66,52,0.05)] sm:p-6" aria-labelledby="expenses-heading">
            <div class="flex items-center gap-3">
              <span class="grid size-11 place-items-center rounded-[14px] bg-[#fff5d9] text-xl" aria-hidden="true">🧾</span>
              <div>
                <p class="text-[9px] font-extrabold tracking-[0.15em] text-[#a49a91]">WHERE IT GOES</p>
                <h2 id="expenses-heading" class="mt-0.5 text-lg font-extrabold text-[#493f39]">Expenses</h2>
              </div>
            </div>

            <form class="mt-5 grid gap-3" @submit.prevent="addExpense">
              <label class="grid gap-1.5 text-xs font-bold text-[#625850]" for="expense-name">
                What did you spend on?
                <input
                  id="expense-name"
                  v-model="newExpense.name"
                  class="h-10 rounded-xl border border-[#eee6e0] bg-[#fffdfa] px-3 text-sm font-medium outline-none transition placeholder:text-[#b6aaa2] focus:border-[#cb9a70] focus:ring-4 focus:ring-[#cb9a70]/15"
                  type="text"
                  placeholder="Train tickets"
                  @input="expenseError = ''"
                />
              </label>

              <div class="grid grid-cols-2 gap-3">
                <label class="grid gap-1.5 text-xs font-bold text-[#625850]" for="expense-category">
                  Category
                  <select
                    id="expense-category"
                    v-model="newExpense.category"
                    class="h-10 min-w-0 rounded-xl border border-[#eee6e0] bg-[#fffdfa] px-2 text-xs font-medium outline-none focus:border-[#cb9a70] focus:ring-4 focus:ring-[#cb9a70]/15"
                  >
                    <option>Transport</option>
                    <option>Stay</option>
                    <option>Food</option>
                    <option>Activities</option>
                    <option>Shopping</option>
                    <option>Other</option>
                  </select>
                </label>
                <label class="grid gap-1.5 text-xs font-bold text-[#625850]" for="expense-amount">
                  Amount
                  <input
                    id="expense-amount"
                    v-model.number="newExpense.amount"
                    class="h-10 min-w-0 rounded-xl border border-[#eee6e0] bg-[#fffdfa] px-2 text-xs font-medium outline-none focus:border-[#cb9a70] focus:ring-4 focus:ring-[#cb9a70]/15"
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="0.00"
                    @input="expenseError = ''"
                  />
                </label>
              </div>

              <button
                class="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#c58955] text-xs font-extrabold text-white transition hover:bg-[#b67845] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c58955]"
                type="submit"
              >
                Add expense <span aria-hidden="true">＋</span>
              </button>
              <p v-if="expenseError" class="text-xs text-[#b65258]" role="alert">{{ expenseError }}</p>
            </form>

            <div class="mt-5 flex items-center justify-between border-b border-[#f0eae5] pb-2 text-[10px] font-extrabold text-[#82776f]">
              <span>Recent expenses</span>
              <span class="grid min-w-5 place-items-center rounded-full bg-[#fff5e3] px-1.5 py-1 text-[9px] text-[#a77a4e]">
                {{ expenses.length }}
              </span>
            </div>

            <ul v-if="expenses.length" class="divide-y divide-[#f3efeb]">
              <li v-for="expense in expenses" :key="expense.id" class="flex min-w-0 items-center gap-2.5 py-3">
                <span class="grid size-8 shrink-0 place-items-center rounded-[10px] bg-[#fff7e9] text-sm" aria-hidden="true">
                  {{ categoryEmoji(expense.category) }}
                </span>
                <span class="grid min-w-0 flex-1 gap-0.5">
                  <strong class="truncate text-xs text-[#554b45]">{{ expense.name }}</strong>
                  <small class="text-[10px] text-[#a69b92]">{{ expense.category }}</small>
                </span>
                <strong class="shrink-0 text-xs text-[#655b54]">{{ formatMoney(expense.amount) }}</strong>
                <button
                  class="grid size-7 shrink-0 place-items-center rounded-lg text-lg leading-none text-[#a99e98] transition hover:bg-[#fff0ef] hover:text-[#b76469]"
                  type="button"
                  :aria-label="`Remove ${expense.name} expense`"
                  @click="removeExpense(expense.id)"
                >
                  ×
                </button>
              </li>
            </ul>
            <p v-else class="mt-3 text-xs leading-5 text-[#a09790]">
              No expenses yet. Add one above and keep your budget happy 🌿
            </p>
          </section>
        </aside>
      </div>

      <footer class="py-7 text-center text-[10px] text-[#aea39c]">
        Made for little getaways and big memories <span class="ml-1 text-[#c8787e]" aria-hidden="true">♡</span>
      </footer>
    </div>
  </main>
</template>
