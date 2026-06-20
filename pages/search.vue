<template>
  <div class="search-page">

    <!-- SEARCH HEADER -->
    <div class="search-header">
      <div class="container">
        <h1 class="search-page-title">Find Data Recovery Companies</h1>
        <div class="search-bar-row">
          <div class="search-input-wrap">
            <span>📍</span>
            <input v-model="filters.location" type="text" class="search-input" placeholder="City, state, or zip..." />
          </div>
          <select v-model="filters.device" class="search-select">
            <option value="">All Device Types</option>
            <option>Hard Drive (HDD)</option>
            <option>SSD</option>
            <option>RAID / NAS</option>
            <option>Flash Drive / USB</option>
            <option>SD Card</option>
            <option>Mobile / Smartphone</option>
            <option>Laptop</option>
            <option>Server</option>
          </select>
          <button class="search-btn">Search</button>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="search-layout">

        <!-- SIDEBAR FILTERS -->
        <aside class="filters-sidebar">
          <h3 class="filters-title">Refine Results</h3>

          <div class="filter-group">
            <label class="filter-group-label">Business Type</label>
            <div class="filter-options">
              <label class="filter-check" v-for="opt in typeOptions" :key="opt.value">
                <input type="checkbox" :value="opt.value" v-model="filters.types" />
                <span class="badge" :class="opt.badgeClass" style="font-size: 10px;">{{ opt.label }}</span>
              </label>
            </div>
          </div>

          <div class="filter-group">
            <label class="filter-group-label">Price Range</label>
            <div class="filter-options">
              <label class="filter-check" v-for="p in priceOptions" :key="p">
                <input type="checkbox" :value="p" v-model="filters.priceRanges" />
                <span>{{ p }}</span>
              </label>
            </div>
          </div>

          <div class="filter-group">
            <label class="filter-group-label">Turnaround Time</label>
            <div class="filter-options">
              <label class="filter-check" v-for="t in turnaroundOptions" :key="t">
                <input type="checkbox" :value="t" v-model="filters.turnaround" />
                <span>{{ t }}</span>
              </label>
            </div>
          </div>

          <div class="filter-group">
            <label class="filter-group-label">Certifications</label>
            <div class="filter-options">
              <label class="filter-check" v-for="c in certOptions" :key="c">
                <input type="checkbox" :value="c" v-model="filters.certs" />
                <span>{{ c }}</span>
              </label>
            </div>
          </div>

          <div class="filter-group">
            <label class="filter-group-label">Special Options</label>
            <div class="filter-options">
              <label class="filter-check">
                <input type="checkbox" v-model="filters.support247" />
                <span>24/7 Phone Support</span>
              </label>
              <label class="filter-check">
                <input type="checkbox" v-model="filters.cleanroom" />
                <span>Cleanroom Facility</span>
              </label>
              <label class="filter-check">
                <input type="checkbox" v-model="filters.verifiedOnly" />
                <span>Verified Listings Only</span>
              </label>
            </div>
          </div>

          <div class="filter-group">
            <label class="filter-group-label">Years in Business</label>
            <select v-model="filters.minYears" class="form-select" style="font-size: 14px; padding: 10px 12px;">
              <option value="0">Any</option>
              <option value="5">5+ years</option>
              <option value="10">10+ years</option>
              <option value="15">15+ years</option>
            </select>
          </div>

          <button class="btn btn-secondary btn-full" style="margin-top: 8px;" @click="clearFilters">Clear All Filters</button>
        </aside>

        <!-- RESULTS -->
        <div class="results-col">
          <div class="results-header">
            <p class="results-count"><strong>{{ filtered.length }}</strong> companies found</p>
            <select class="form-select" v-model="sortBy" style="width: auto; padding: 8px 12px; font-size: 14px;">
              <option value="premium">Sort: Featured First</option>
              <option value="rating">Sort: Highest Rated</option>
              <option value="years">Sort: Years in Business</option>
            </select>
          </div>

          <div class="results-list">
            <BusinessCard v-for="listing in sorted" :key="listing.id" :listing="listing" />
          </div>

          <div v-if="filtered.length === 0" class="no-results">
            <p>🔍 No results match your filters.</p>
            <button class="btn btn-primary" @click="clearFilters">Clear Filters</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { mockListings } from '~/data/mockListings'

useHead({ title: 'Search Data Recovery Companies | DataRecovery.Directory' })

const route = useRoute()

const filters = reactive({
  location: (route.query.location as string) || '',
  device: (route.query.device as string) || '',
  types: [] as string[],
  priceRanges: [] as string[],
  turnaround: [] as string[],
  certs: [] as string[],
  support247: false,
  cleanroom: false,
  verifiedOnly: false,
  minYears: 0
})

const sortBy = ref('premium')

const typeOptions = [
  { value: 'lab', label: '🔬 Data Recovery Lab', badgeClass: 'badge-lab' },
  { value: 'repair', label: '🔧 Computer Repair + DR', badgeClass: 'badge-repair' },
  { value: 'it', label: '💼 IT Pro + DR', badgeClass: 'badge-it' }
]
const priceOptions = ['Under $300', '$300–$1,000', '$1,000–$2,500', '$2,500+']
const turnaroundOptions = ['Same Day', '1–3 days', '3–7 days', '1–2 weeks', '2+ weeks']
const certOptions = ['ISO 9001', 'CDRE Certified', 'SOC 2 Type II', 'HIPAA Compliant', 'CompTIA A+']

const filtered = computed(() => {
  return mockListings.filter(l => {
    if (filters.types.length && !filters.types.includes(l.type)) return false
    if (filters.support247 && !l.has247Support) return false
    if (filters.cleanroom && !l.cleanroomClass) return false
    if (filters.verifiedOnly && !l.isVerified) return false
    if (filters.minYears && l.yearsInBusiness < filters.minYears) return false
    if (filters.certs.length && !filters.certs.some(c => l.certifications.includes(c))) return false
    return true
  })
})

const sorted = computed(() => {
  return [...filtered.value].sort((a, b) => {
    if (sortBy.value === 'premium') return (b.isPremium ? 1 : 0) - (a.isPremium ? 1 : 0)
    if (sortBy.value === 'rating') return b.rating - a.rating
    if (sortBy.value === 'years') return b.yearsInBusiness - a.yearsInBusiness
    return 0
  })
})

function clearFilters() {
  filters.types = []
  filters.priceRanges = []
  filters.turnaround = []
  filters.certs = []
  filters.support247 = false
  filters.cleanroom = false
  filters.verifiedOnly = false
  filters.minYears = 0
}
</script>

<style scoped>
.search-page { padding-bottom: 80px; }
.search-header {
  background: #0F1B2D; padding: 32px 0 28px;
  margin-bottom: 40px;
}
.search-page-title { color: white; font-size: 28px; font-weight: 700; margin-bottom: 20px; }
.search-bar-row { display: flex; gap: 12px; }
.search-input-wrap {
  flex: 1; display: flex; align-items: center; gap: 10px;
  background: white; border-radius: 10px; padding: 0 16px;
}
.search-input { flex: 1; border: none; outline: none; font-size: 15px; font-family: inherit; padding: 13px 0; }
.search-select {
  padding: 0 16px; border-radius: 10px;
  border: 1.5px solid rgba(255,255,255,0.2);
  background: rgba(255,255,255,0.1); color: white;
  font-size: 14px; min-width: 180px;
}
.search-btn {
  background: #2563EB; color: white;
  padding: 0 28px; border-radius: 10px; border: none;
  font-size: 15px; font-weight: 700; cursor: pointer;
}
.search-layout { display: grid; grid-template-columns: 260px 1fr; gap: 32px; align-items: start; }
.filters-sidebar {
  background: white; border-radius: 12px;
  border: 1.5px solid #E2E8F0; padding: 24px;
  position: sticky; top: 88px;
}
.filters-title { font-size: 16px; font-weight: 700; color: #0F1B2D; margin-bottom: 20px; }
.filter-group { margin-bottom: 22px; padding-bottom: 22px; border-bottom: 1px solid #F1F5F9; }
.filter-group:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
.filter-group-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: #94A3B8; display: block; margin-bottom: 12px; }
.filter-options { display: flex; flex-direction: column; gap: 8px; }
.filter-check { display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 14px; color: #334155; }
.filter-check input { accent-color: #2563EB; width: 16px; height: 16px; }
.results-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.results-count { font-size: 15px; color: #64748B; }
.results-count strong { color: #0F1B2D; }
.results-list { display: flex; flex-direction: column; gap: 20px; }
.no-results { text-align: center; padding: 60px; background: white; border-radius: 12px; border: 1.5px solid #E2E8F0; }
.no-results p { font-size: 18px; color: #94A3B8; margin-bottom: 20px; }
@media (max-width: 768px) {
  .search-bar-row { flex-direction: column; }
  .search-layout { grid-template-columns: 1fr; }
  .filters-sidebar { position: static; }
}
</style>
