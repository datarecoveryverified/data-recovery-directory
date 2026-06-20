<template>
  <div class="quote-form-wrap">
    <div class="quote-form-header">
      <h3>{{ title || 'Get Quotes from Verified Labs' }}</h3>
      <p>{{ subtitle || 'Describe your situation and get responses from trusted data recovery specialists near you.' }}</p>
    </div>

    <form @submit.prevent="submitQuote" class="quote-form">
      <div class="form-row-2">
        <div class="form-group">
          <label class="form-label">Your Name *</label>
          <input v-model="form.name" type="text" class="form-input" placeholder="John Smith" required />
        </div>
        <div class="form-group">
          <label class="form-label">Email Address *</label>
          <input v-model="form.email" type="email" class="form-input" placeholder="you@example.com" required />
        </div>
      </div>
      <div class="form-row-2">
        <div class="form-group">
          <label class="form-label">Phone Number</label>
          <input v-model="form.phone" type="tel" class="form-input" placeholder="(555) 000-0000" />
        </div>
        <div class="form-group">
          <label class="form-label">Your Location (City/Zip) *</label>
          <input v-model="form.location" type="text" class="form-input" placeholder="Los Angeles, CA or 90001" required />
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Device Type *</label>
        <select v-model="form.deviceType" class="form-select" required>
          <option value="">— Select Device —</option>
          <option>Hard Drive (HDD)</option>
          <option>SSD</option>
          <option>RAID / NAS</option>
          <option>Flash Drive / USB</option>
          <option>SD Card</option>
          <option>Mobile / Smartphone</option>
          <option>Laptop</option>
          <option>Server</option>
          <option>Tape Media</option>
          <option>Other</option>
        </select>
      </div>

      <div class="form-group">
        <label class="form-label">Describe the Problem *</label>
        <textarea v-model="form.description" class="form-textarea" placeholder="e.g. Hard drive fell and won't spin up. Need to recover 5 years of business files..." required></textarea>
      </div>

      <div v-if="!singleCompany" class="form-group">
        <label class="form-label">How many companies should contact you?</label>
        <div class="quote-count-options">
          <button
            v-for="n in [1, 2, 3, 5]"
            :key="n"
            type="button"
            class="count-btn"
            :class="{ active: form.quoteCount === n }"
            @click="form.quoteCount = n"
          >
            {{ n === 1 ? '1 (Fastest)' : n === 5 ? '5 (Most Options)' : n.toString() }}
          </button>
        </div>
      </div>

      <div v-if="!singleCompany && !submitted" class="form-group">
        <label class="form-label">Prefer Specific Companies? (Optional)</label>
        <div class="company-select-list">
          <label v-for="co in availableCompanies" :key="co.id" class="company-checkbox">
            <input type="checkbox" :value="co.id" v-model="form.selectedCompanies" />
            <span class="checkbox-name">{{ co.name }}</span>
            <span class="checkbox-loc">{{ co.city }}, {{ co.stateCode }}</span>
            <span v-if="co.isPremium" class="badge badge-premium" style="font-size:9px; padding: 2px 6px;">Premium</span>
          </label>
        </div>
        <p class="form-hint">Leave blank and we'll match you to top-rated nearby labs automatically.</p>
      </div>

      <div v-if="submitted" class="quote-success">
        <div class="success-icon">✓</div>
        <h4>Quote Request Sent!</h4>
        <p>{{ form.quoteCount }} company{{ form.quoteCount === 1 ? '' : 's' }} will reach out within 24 hours. Check your email for confirmation.</p>
      </div>
      <button v-else type="submit" class="btn btn-primary btn-full btn-lg">
        Send Quote Request →
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { mockListings } from '~/data/mockListings'

const props = defineProps<{
  title?: string
  subtitle?: string
  singleCompany?: boolean
  preselectedCompanyId?: string
}>()

const submitted = ref(false)
const availableCompanies = computed(() =>
  mockListings.map(l => ({ id: l.id, name: l.name, city: l.city, stateCode: l.stateCode, isPremium: l.isPremium }))
)

const form = reactive({
  name: '',
  email: '',
  phone: '',
  location: '',
  deviceType: '',
  description: '',
  quoteCount: 3,
  selectedCompanies: props.preselectedCompanyId ? [props.preselectedCompanyId] : [] as string[]
})

function submitQuote() {
  // TODO: wire to Supabase / email API
  submitted.value = true
}
</script>

<style scoped>
.quote-form-wrap {
  background: white;
  border-radius: 16px;
  border: 1.5px solid #E2E8F0;
  box-shadow: 0 8px 32px rgba(0,0,0,0.10);
  overflow: hidden;
}
.quote-form-header {
  background: #0F1B2D;
  padding: 24px 28px;
  color: white;
}
.quote-form-header h3 { font-size: 20px; font-weight: 700; margin-bottom: 6px; }
.quote-form-header p { font-size: 14px; color: rgba(255,255,255,0.7); }
.quote-form { padding: 24px 28px; }
.form-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.quote-count-options { display: flex; gap: 10px; flex-wrap: wrap; }
.count-btn {
  padding: 9px 18px; border-radius: 8px;
  border: 1.5px solid #E2E8F0;
  background: #F8FAFC; color: #334155; font-size: 14px; font-weight: 600;
  cursor: pointer; transition: all 0.2s;
}
.count-btn.active {
  border-color: #2563EB; background: #EFF6FF; color: #2563EB;
}
.company-select-list { display: flex; flex-direction: column; gap: 8px; }
.company-checkbox {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 14px; border-radius: 8px;
  border: 1.5px solid #E2E8F0; cursor: pointer;
  transition: border-color 0.2s;
}
.company-checkbox:hover { border-color: #2563EB; }
.checkbox-name { font-size: 14px; font-weight: 600; color: #0F1B2D; flex: 1; }
.checkbox-loc { font-size: 12px; color: #94A3B8; }
.form-hint { font-size: 12px; color: #94A3B8; margin-top: 8px; }
.quote-success {
  background: #F0FDF4; border: 1.5px solid #86EFAC;
  border-radius: 10px; padding: 24px; text-align: center;
}
.success-icon {
  width: 48px; height: 48px; background: #16A34A; color: white;
  border-radius: 50%; display: flex; align-items: center; justify-content: center;
  font-size: 22px; font-weight: 900; margin: 0 auto 12px;
}
.quote-success h4 { font-size: 18px; font-weight: 700; color: #14532D; margin-bottom: 8px; }
.quote-success p { font-size: 14px; color: #166534; }
@media (max-width: 640px) {
  .form-row-2 { grid-template-columns: 1fr; }
}
</style>
