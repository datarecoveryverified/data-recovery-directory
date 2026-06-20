<template>
  <div class="homepage">

    <!-- HERO -->
    <section class="hero">
      <div class="container">
        <div class="hero-eyebrow">
          <span class="badge badge-lab" style="font-size: 12px; padding: 5px 12px;">🔬 Trusted Directory</span>
          <span class="hero-eyebrow-text">The Only Directory That Separates Real Labs from Repair Shops</span>
        </div>
        <h1 class="hero-title">
          Find a Certified<br><span>Data Recovery Lab</span><br>Near You
        </h1>
        <p class="hero-subtitle">
          Every listing is classified. Know exactly who you're dealing with before you call —
          dedicated data recovery labs, computer repair shops, or IT professionals.
        </p>

        <!-- MAIN SEARCH -->
        <div class="hero-search-box">
          <div class="search-row">
            <div class="search-input-wrap">
              <span class="search-icon">📍</span>
              <input
                v-model="searchLocation"
                type="text"
                class="search-input"
                placeholder="Enter city, state, or zip code..."
                @keyup.enter="goSearch"
              />
            </div>
            <select v-model="searchDevice" class="search-select">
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
            <button class="search-btn" @click="goSearch">Search Labs →</button>
          </div>
          <div class="search-filters-row">
            <button
              v-for="tag in quickFilters"
              :key="tag"
              class="filter-tag"
              :class="{ active: activeFilter === tag }"
              @click="activeFilter = activeFilter === tag ? '' : tag"
            >{{ tag }}</button>
          </div>
        </div>
      </div>
    </section>

    <!-- TYPE LEGEND -->
    <section class="type-legend">
      <div class="container">
        <p class="legend-intro">We classify every business. Know what you're getting before you call:</p>
        <div class="legend-grid">
          <div class="legend-card legend-lab">
            <span class="badge badge-lab" style="font-size: 12px; margin-bottom: 12px;">🔬 Data Recovery Lab</span>
            <h4>Dedicated Data Recovery Only</h4>
            <p>This company does nothing but data recovery. They have purpose-built cleanrooms, specialized tools, and engineers whose only job is recovering your data.</p>
            <div class="legend-check">✓ Highest success rates &nbsp;·&nbsp; ✓ Cleanroom facilities &nbsp;·&nbsp; ✓ No upselling repairs</div>
          </div>
          <div class="legend-card legend-repair">
            <span class="badge badge-repair" style="font-size: 12px; margin-bottom: 12px;">🔧 Computer Repair + DR</span>
            <h4>Repair Shop Offering Data Recovery</h4>
            <p>A general computer repair shop that also offers data recovery. Can handle common logical failures and mild physical damage. Cleanroom unlikely.</p>
            <div class="legend-check neutral">⚠️ Suited for logical failures &nbsp;·&nbsp; ⚠️ Limited physical capabilities</div>
          </div>
          <div class="legend-card legend-it">
            <span class="badge badge-it" style="font-size: 12px; margin-bottom: 12px;">💼 IT Professional + DR</span>
            <h4>IT / MSP Offering Data Recovery</h4>
            <p>A managed IT services company that includes data recovery in their portfolio. Typically handles server and business storage environments.</p>
            <div class="legend-check neutral">⚠️ Business-focused &nbsp;·&nbsp; ⚠️ May outsource complex cases</div>
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURED LISTINGS -->
    <section class="featured-section">
      <div class="container">
        <div class="section-header">
          <div>
            <p class="section-label">Featured Listings</p>
            <h2 class="section-title">Top-Rated Data Recovery Labs</h2>
          </div>
          <NuxtLink to="/search" class="btn btn-secondary">View All →</NuxtLink>
        </div>
        <div class="listings-grid">
          <BusinessCard v-for="listing in featuredListings" :key="listing.id" :listing="listing" />
        </div>
      </div>
    </section>

    <!-- QUOTE REQUEST SECTION -->
    <section class="quote-section">
      <div class="container">
        <div class="quote-section-inner">
          <div class="quote-section-copy">
            <p class="section-label">Free Quotes</p>
            <h2 class="section-title">Get Multiple Quotes<br>in One Request</h2>
            <p class="quote-section-desc">
              Tell us about your situation once. We'll route your request to verified labs near you.
              You choose how many companies contact you — and which ones.
            </p>
            <div class="quote-features">
              <div class="qf-item">✓ Free to submit</div>
              <div class="qf-item">✓ Choose 1–5 companies</div>
              <div class="qf-item">✓ Select specific labs</div>
              <div class="qf-item">✓ No obligation</div>
            </div>
          </div>
          <div class="quote-form-col">
            <QuoteRequestForm
              title="Request Quotes Now"
              subtitle="Get responses from verified labs near you within 24 hours."
            />
          </div>
        </div>
      </div>
    </section>

    <!-- STATS STRIP -->
    <section class="stats-strip">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-number">400+</div>
            <div class="stat-label">Verified Companies</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">50</div>
            <div class="stat-label">States Covered</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">3</div>
            <div class="stat-label">Business Types Classified</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">100%</div>
            <div class="stat-label">Independently Moderated</div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup lang="ts">
import { mockListings } from '~/data/mockListings'

useHead({ title: 'DataRecovery.Directory — Find Certified Data Recovery Labs Near You' })

const router = useRouter()
const searchLocation = ref('')
const searchDevice = ref('')
const activeFilter = ref('')

const quickFilters = ['Data Recovery Labs Only', '24/7 Support', 'ISO Certified', 'RAID Specialist', 'No Data No Charge']

const featuredListings = computed(() => mockListings.filter(l => l.isPremium))

function goSearch() {
  router.push({ path: '/search', query: { location: searchLocation.value, device: searchDevice.value } })
}
</script>

<style scoped>
/* HERO */
.hero {
  background: linear-gradient(135deg, #0F1B2D 0%, #1A2B42 60%, #0F1B2D 100%);
  padding: 80px 0 60px;
  position: relative;
  overflow: hidden;
}
.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 80% 50%, rgba(37,99,235,0.12) 0%, transparent 70%);
  pointer-events: none;
}
.hero-eyebrow { display: flex; align-items: center; gap: 14px; margin-bottom: 24px; }
.hero-eyebrow-text { color: rgba(255,255,255,0.6); font-size: 14px; font-weight: 500; }
.hero-title {
  font-size: 58px;
  font-weight: 800;
  color: white;
  line-height: 1.08;
  letter-spacing: -1.5px;
  margin-bottom: 20px;
}
.hero-title span { color: #60A5FA; }
.hero-subtitle { font-size: 18px; color: rgba(255,255,255,0.7); max-width: 580px; line-height: 1.65; margin-bottom: 40px; }

/* SEARCH BOX */
.hero-search-box {
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.12);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 20px;
  max-width: 820px;
}
.search-row { display: flex; gap: 12px; margin-bottom: 14px; }
.search-input-wrap {
  flex: 1;
  display: flex; align-items: center; gap: 10px;
  background: white; border-radius: 10px; padding: 0 16px;
}
.search-icon { font-size: 16px; }
.search-input {
  flex: 1; border: none; outline: none;
  font-size: 16px; font-family: inherit;
  padding: 14px 0; background: transparent; color: #0F1B2D;
}
.search-input::placeholder { color: #94A3B8; }
.search-select {
  padding: 0 16px; border-radius: 10px;
  border: 1.5px solid rgba(255,255,255,0.2);
  background: rgba(255,255,255,0.1);
  color: white; font-size: 14px; font-family: inherit;
  min-width: 180px; cursor: pointer;
}
.search-select option { background: #0F1B2D; }
.search-btn {
  background: #2563EB; color: white;
  padding: 0 28px; border-radius: 10px; border: none;
  font-size: 15px; font-weight: 700; font-family: inherit;
  cursor: pointer; white-space: nowrap; transition: background 0.2s;
}
.search-btn:hover { background: #1D4ED8; }
.search-filters-row { display: flex; flex-wrap: wrap; gap: 8px; }
.filter-tag {
  padding: 7px 14px; border-radius: 20px;
  border: 1px solid rgba(255,255,255,0.2);
  background: transparent; color: rgba(255,255,255,0.7);
  font-size: 13px; cursor: pointer; transition: all 0.2s;
}
.filter-tag:hover, .filter-tag.active {
  background: #2563EB; border-color: #2563EB; color: white;
}

/* TYPE LEGEND */
.type-legend { padding: 60px 0; background: white; border-bottom: 1px solid #E2E8F0; }
.legend-intro { text-align: center; font-size: 16px; color: #64748B; margin-bottom: 32px; }
.legend-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.legend-card { padding: 24px; border-radius: 12px; border: 1.5px solid #E2E8F0; }
.legend-lab { background: #EFF6FF; border-color: #BFDBFE; }
.legend-repair { background: #FFFBEB; border-color: #FDE68A; }
.legend-it { background: #F8FAFC; border-color: #CBD5E1; }
.legend-card h4 { font-size: 16px; font-weight: 700; color: #0F1B2D; margin-bottom: 10px; }
.legend-card p { font-size: 14px; color: #64748B; line-height: 1.6; margin-bottom: 14px; }
.legend-check { font-size: 12px; color: #16A34A; font-weight: 600; }
.legend-check.neutral { color: #D97706; }

/* FEATURED */
.featured-section { padding: 64px 0; }
.section-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 32px; }
.listings-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }

/* QUOTE */
.quote-section { padding: 80px 0; background: #F8FAFC; border-top: 1px solid #E2E8F0; }
.quote-section-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: start; }
.quote-section-desc { font-size: 16px; color: #64748B; line-height: 1.7; margin-bottom: 28px; }
.quote-features { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.qf-item { font-size: 14px; font-weight: 600; color: #16A34A; }

/* STATS */
.stats-strip { background: #0F1B2D; padding: 48px 0; }
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; text-align: center; }
.stat-number { font-size: 40px; font-weight: 800; color: #60A5FA; letter-spacing: -1px; }
.stat-label { font-size: 14px; color: rgba(255,255,255,0.6); margin-top: 4px; }

@media (max-width: 768px) {
  .hero-title { font-size: 36px; }
  .search-row { flex-direction: column; }
  .legend-grid { grid-template-columns: 1fr; }
  .listings-grid { grid-template-columns: 1fr; }
  .quote-section-inner { grid-template-columns: 1fr; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
