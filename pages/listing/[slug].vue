<template>
  <div v-if="listing" class="listing-page">

    <!-- HERO BAND -->
    <div class="listing-hero" :class="{ 'listing-hero-premium': listing.isPremium }">
      <div class="container">
        <div class="listing-hero-inner">
          <div class="listing-logo-block">
            <div class="listing-logo" :class="{ 'logo-premium': listing.isPremium }">
              {{ listing.name.charAt(0) }}
            </div>
          </div>
          <div class="listing-hero-info">
            <BusinessBadge :type="listing.type" :isPremium="listing.isPremium" :isVerified="listing.isVerified" size="lg" />
            <h1 class="listing-name">{{ listing.name }}</h1>
            <div class="listing-meta-row">
              <span>📍 {{ listing.address }}</span>
              <span>·</span>
              <a :href="`tel:${listing.phone}`" class="listing-phone">📞 {{ listing.phone }}</a>
              <span>·</span>
              <span>{{ listing.yearsInBusiness }} years in business</span>
            </div>
            <div class="listing-rating-row">
              <span class="stars" style="font-size: 18px;">{{ '★'.repeat(Math.round(listing.rating)) }}{{ '☆'.repeat(5 - Math.round(listing.rating)) }}</span>
              <strong class="rating-num">{{ listing.rating }}</strong>
              <span class="rating-count">{{ listing.reviewCount }} total reviews</span>
              <span class="platform-pill google" @click="activeTab = 'google'">{{ listing.googleRating }} ⭐ Google ({{ listing.googleReviewCount }})</span>
              <span class="platform-pill yelp" @click="activeTab = 'yelp'">{{ listing.yelpRating }} ⭐ Yelp ({{ listing.yelpReviewCount }})</span>
            </div>
          </div>
          <div class="listing-hero-actions">
            <a :href="`tel:${listing.phone}`" class="btn btn-primary btn-lg" style="width: 100%; justify-content: center; margin-bottom: 10px;">Call Now</a>
            <a :href="listing.website" target="_blank" class="btn btn-secondary" style="width: 100%; justify-content: center;">Visit Website →</a>
          </div>
        </div>
      </div>
    </div>

    <!-- MODERATOR ADVISORY -->
    <div v-if="listing.moderatorAdvisory" class="container" style="margin-top: 28px;">
      <div class="moderator-advisory">
        <div class="moderator-advisory-header">
          <span>⚠️ Editor's Advisory</span>
          <span class="moderator-advisory-badge">Platform Notice</span>
        </div>
        <div class="moderator-advisory-body">
          {{ listing.moderatorAdvisory }}
        </div>
        <p style="font-size: 11px; color: #9A3412; margin-top: 10px; font-style: italic;">
          This notice is based on complaints received and reviewed by our editorial team. It is not editable by the business owner.
        </p>
      </div>
    </div>

    <!-- MAIN CONTENT -->
    <div class="container listing-body">
      <div class="listing-main">

        <!-- ABOUT -->
        <section class="listing-section">
          <h2 class="listing-section-title">About {{ listing.name }}</h2>
          <p class="listing-about">{{ listing.description }}</p>
        </section>

        <!-- SERVICES & DEVICES -->
        <section class="listing-section">
          <h2 class="listing-section-title">Devices We Recover</h2>
          <div class="device-grid">
            <div v-for="d in listing.devices" :key="d" class="device-chip">
              <span class="device-icon">{{ deviceIcon(d) }}</span>
              {{ d }}
            </div>
          </div>
        </section>

        <!-- CERTIFICATIONS -->
        <section v-if="listing.certifications.length" class="listing-section">
          <h2 class="listing-section-title">Certifications & Compliance</h2>
          <div class="cert-grid">
            <div v-for="c in listing.certifications" :key="c" class="cert-chip">
              <span style="color: #16A34A; font-weight: 700;">✓</span> {{ c }}
            </div>
          </div>
        </section>

        <!-- QUICK FACTS -->
        <section class="listing-section">
          <h2 class="listing-section-title">Quick Facts</h2>
          <div class="facts-grid">
            <div class="fact-item">
              <span class="fact-label">Turnaround Time</span>
              <span class="fact-value">{{ listing.turnaround }}</span>
            </div>
            <div class="fact-item">
              <span class="fact-label">Price Range</span>
              <span class="fact-value">{{ listing.priceRange }}</span>
            </div>
            <div class="fact-item">
              <span class="fact-label">24/7 Support</span>
              <span class="fact-value" :style="{ color: listing.has247Support ? '#16A34A' : '#94A3B8' }">
                {{ listing.has247Support ? '✓ Yes' : '✗ No' }}
              </span>
            </div>
            <div class="fact-item">
              <span class="fact-label">Cleanroom</span>
              <span class="fact-value">{{ listing.cleanroomClass || 'Not Available' }}</span>
            </div>
            <div class="fact-item">
              <span class="fact-label">Years in Business</span>
              <span class="fact-value">{{ listing.yearsInBusiness }} years</span>
            </div>
            <div class="fact-item">
              <span class="fact-label">Business Type</span>
              <span class="fact-value">{{ getBusinessTypeLabel(listing.type) }}</span>
            </div>
          </div>
        </section>

        <!-- REVIEWS -->
        <section class="listing-section">
          <div class="reviews-header">
            <h2 class="listing-section-title" style="margin-bottom: 0;">Customer Reviews</h2>
            <div class="review-tabs">
              <button class="review-tab" :class="{ active: activeTab === 'google' }" @click="activeTab = 'google'">
                Google ({{ listing.googleReviewCount }}) · {{ listing.googleRating }}★
              </button>
              <button class="review-tab" :class="{ active: activeTab === 'yelp' }" @click="activeTab = 'yelp'">
                Yelp ({{ listing.yelpReviewCount }}) · {{ listing.yelpRating }}★
              </button>
            </div>
          </div>

          <div class="reviews-list">
            <div v-for="review in activeReviews" :key="review.author + review.date" class="review-card">
              <div class="review-top">
                <div class="review-avatar">{{ review.author.charAt(0) }}</div>
                <div>
                  <div class="review-author">{{ review.author }}</div>
                  <div class="stars" style="font-size: 14px;">{{ '★'.repeat(review.rating) }}{{ '☆'.repeat(5 - review.rating) }}</div>
                </div>
                <span class="review-date">{{ review.date }}</span>
                <span class="platform-badge" :class="review.platform">{{ review.platform === 'google' ? 'Google' : 'Yelp' }}</span>
              </div>
              <p class="review-text">{{ review.text }}</p>
            </div>
          </div>
        </section>

        <!-- REPORT A PROBLEM -->
        <section class="listing-section">
          <div class="report-section">
            <h3 class="report-title">⚠️ Had a Problem with This Business?</h3>
            <p class="report-desc">
              As data recovery engineers ourselves, we take consumer protection seriously.
              Submit a report and our moderation team will investigate and work with the business to resolve the issue.
              Reports are not public — they are reviewed privately by our team.
            </p>
            <div v-if="!reportSubmitted">
              <textarea
                v-model="reportText"
                class="form-textarea"
                placeholder="Describe the issue you experienced with this business..."
                style="margin-bottom: 12px;"
              ></textarea>
              <div style="display: flex; gap: 12px;">
                <input v-model="reportEmail" type="email" class="form-input" placeholder="Your email (for follow-up)" style="flex: 1;" />
                <button class="btn btn-primary" @click="submitReport">Submit Report</button>
              </div>
            </div>
            <div v-else class="report-success">
              ✓ Report submitted. Our team will review it within 48 hours.
            </div>
          </div>
        </section>

      </div>

      <!-- SIDEBAR -->
      <aside class="listing-sidebar">
        <QuoteRequestForm
          title="Request a Quote"
          :subtitle="`Get a direct response from ${listing.name} within 24 hours.`"
          :singleCompany="true"
          :preselectedCompanyId="listing.id"
        />

        <div class="sidebar-card" style="margin-top: 20px;">
          <h4>Contact Info</h4>
          <div class="contact-row"><span>📞</span> <a :href="`tel:${listing.phone}`">{{ listing.phone }}</a></div>
          <div class="contact-row"><span>🌐</span> <a :href="listing.website" target="_blank">{{ listing.website.replace('https://', '') }}</a></div>
          <div class="contact-row"><span>✉️</span> <a :href="`mailto:${listing.email}`">{{ listing.email }}</a></div>
          <div class="contact-row"><span>📍</span> {{ listing.address }}</div>
        </div>
      </aside>
    </div>

  </div>
  <div v-else class="container" style="padding: 80px 20px; text-align: center;">
    <h1>Listing not found</h1>
    <NuxtLink to="/search" class="btn btn-primary" style="margin-top: 20px;">Back to Search</NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { getListingBySlug, getBusinessTypeLabel } from '~/data/mockListings'

const route = useRoute()
const slug = computed(() => route.params.slug as string)
const listing = computed(() => getListingBySlug(slug.value))

useHead(() => ({
  title: listing.value?.metaTitle || 'Listing | DataRecovery.Directory',
  meta: [{ name: 'description', content: listing.value?.metaDescription || '' }]
}))

const activeTab = ref<'google' | 'yelp'>('google')
const activeReviews = computed(() =>
  activeTab.value === 'google' ? listing.value?.googleReviews : listing.value?.yelpReviews
)

const reportText = ref('')
const reportEmail = ref('')
const reportSubmitted = ref(false)

function submitReport() {
  if (!reportText.value.trim()) return
  // TODO: wire to Supabase
  reportSubmitted.value = true
}

function deviceIcon(device: string): string {
  const map: Record<string, string> = {
    'Hard Drive (HDD)': '💾',
    'SSD': '⚡',
    'RAID / NAS': '🗄️',
    'Flash Drive / USB': '🔌',
    'SD Card': '📷',
    'Mobile / Smartphone': '📱',
    'Laptop': '💻',
    'Server': '🖥️',
    'Tape Media': '📼'
  }
  return map[device] || '💿'
}
</script>

<style scoped>
.listing-hero {
  background: #0F1B2D;
  padding: 40px 0;
  border-bottom: 3px solid #1A2B42;
}
.listing-hero-premium { border-bottom-color: #F59E0B; }
.listing-hero-inner { display: flex; gap: 24px; align-items: flex-start; }
.listing-logo {
  width: 80px; height: 80px; min-width: 80px;
  background: #EFF6FF; border: 2px solid #BFDBFE;
  border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  font-size: 32px; font-weight: 800; color: #2563EB;
}
.logo-premium { background: #FEF3C7; border-color: #F59E0B; color: #92400E; }
.listing-hero-info { flex: 1; }
.listing-name { font-size: 32px; font-weight: 800; color: white; letter-spacing: -0.5px; margin: 8px 0 10px; }
.listing-meta-row { display: flex; gap: 10px; align-items: center; color: rgba(255,255,255,0.6); font-size: 14px; margin-bottom: 12px; flex-wrap: wrap; }
.listing-phone { color: #60A5FA; font-weight: 600; }
.listing-rating-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.rating-num { font-size: 18px; font-weight: 800; color: white; }
.rating-count { font-size: 13px; color: rgba(255,255,255,0.5); }
.platform-pill {
  padding: 5px 12px; border-radius: 20px; font-size: 12px;
  font-weight: 600; cursor: pointer; transition: opacity 0.2s;
}
.platform-pill.google { background: #EFF6FF; color: #2563EB; }
.platform-pill.yelp { background: #FEF2F2; color: #DC2626; }
.listing-hero-actions { min-width: 200px; }

.listing-body { display: grid; grid-template-columns: 1fr 360px; gap: 40px; padding-top: 40px; align-items: start; }
.listing-main { min-width: 0; }
.listing-section { margin-bottom: 48px; padding-bottom: 40px; border-bottom: 1px solid #F1F5F9; }
.listing-section:last-child { border-bottom: none; }
.listing-section-title { font-size: 20px; font-weight: 700; color: #0F1B2D; margin-bottom: 18px; }
.listing-about { font-size: 16px; color: #475569; line-height: 1.75; }

.device-grid { display: flex; flex-wrap: wrap; gap: 10px; }
.device-chip {
  display: flex; align-items: center; gap: 7px;
  background: #F8FAFC; border: 1.5px solid #E2E8F0;
  padding: 8px 14px; border-radius: 8px;
  font-size: 14px; font-weight: 500; color: #334155;
}
.device-icon { font-size: 16px; }

.cert-grid { display: flex; flex-wrap: wrap; gap: 10px; }
.cert-chip {
  display: flex; align-items: center; gap: 7px;
  background: #F0FDF4; border: 1.5px solid #86EFAC;
  padding: 8px 14px; border-radius: 8px;
  font-size: 14px; color: #14532D; font-weight: 600;
}

.facts-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.fact-item {
  background: #F8FAFC; border: 1.5px solid #E2E8F0;
  border-radius: 10px; padding: 16px;
}
.fact-label { display: block; font-size: 11px; color: #94A3B8; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px; }
.fact-value { font-size: 15px; font-weight: 600; color: #0F1B2D; }

.reviews-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 12px; }
.review-tabs { display: flex; gap: 8px; }
.review-tab {
  padding: 8px 16px; border-radius: 8px;
  border: 1.5px solid #E2E8F0;
  background: white; font-size: 13px; font-weight: 600;
  cursor: pointer; color: #64748B; transition: all 0.2s;
}
.review-tab.active { border-color: #2563EB; color: #2563EB; background: #EFF6FF; }
.reviews-list { display: flex; flex-direction: column; gap: 16px; }
.review-card {
  background: #F8FAFC; border: 1.5px solid #E2E8F0;
  border-radius: 10px; padding: 18px;
}
.review-top { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 12px; }
.review-avatar {
  width: 38px; height: 38px; min-width: 38px;
  background: #2563EB; color: white; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 16px; font-weight: 700;
}
.review-author { font-weight: 600; color: #0F1B2D; font-size: 14px; }
.review-date { margin-left: auto; font-size: 12px; color: #94A3B8; }
.platform-badge { padding: 3px 8px; border-radius: 4px; font-size: 11px; font-weight: 700; }
.platform-badge.google { background: #EFF6FF; color: #2563EB; }
.platform-badge.yelp { background: #FEF2F2; color: #DC2626; }
.review-text { font-size: 14px; color: #475569; line-height: 1.65; }

.report-section {
  background: #FFF7ED; border: 1.5px solid #FED7AA;
  border-radius: 12px; padding: 24px;
}
.report-title { font-size: 17px; font-weight: 700; color: #C2410C; margin-bottom: 10px; }
.report-desc { font-size: 14px; color: #7C2D12; line-height: 1.65; margin-bottom: 18px; }
.report-success {
  background: #F0FDF4; border: 1px solid #86EFAC;
  border-radius: 8px; padding: 14px; color: #166534; font-weight: 600;
}

.listing-sidebar { position: sticky; top: 88px; }
.sidebar-card {
  background: white; border-radius: 12px;
  border: 1.5px solid #E2E8F0; padding: 20px;
}
.sidebar-card h4 { font-size: 16px; font-weight: 700; color: #0F1B2D; margin-bottom: 16px; }
.contact-row { display: flex; gap: 10px; font-size: 14px; color: #475569; margin-bottom: 12px; align-items: flex-start; }
.contact-row a { color: #2563EB; }

@media (max-width: 768px) {
  .listing-hero-inner { flex-direction: column; }
  .listing-body { grid-template-columns: 1fr; }
  .listing-sidebar { position: static; }
  .facts-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
