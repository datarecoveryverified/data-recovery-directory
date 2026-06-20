<template>
  <NuxtLink :to="`/listing/${listing.slug}`" class="card business-card" :class="{ 'card-premium': listing.isPremium }">
    <div class="card-inner">
      <div class="card-top">
        <div class="card-logo" :class="{ 'logo-premium': listing.isPremium }">
          {{ listing.name.charAt(0) }}
        </div>
        <div class="card-info">
          <div class="card-badges">
            <BusinessBadge :type="listing.type" :isPremium="listing.isPremium" :isVerified="listing.isVerified" />
          </div>
          <h3 class="card-name">{{ listing.name }}</h3>
          <p class="card-location">📍 {{ listing.city }}, {{ listing.stateCode }}</p>
        </div>
        <div v-if="listing.isPremium" class="premium-banner">FEATURED</div>
      </div>

      <div class="card-rating">
        <span class="stars">{{ '★'.repeat(Math.round(listing.rating)) }}{{ '☆'.repeat(5 - Math.round(listing.rating)) }}</span>
        <strong>{{ listing.rating }}</strong>
        <span class="rating-count">({{ listing.reviewCount }} reviews)</span>
      </div>

      <p class="card-desc">{{ listing.description.slice(0, 130) }}...</p>

      <div class="card-meta">
        <div class="meta-item">
          <span class="meta-label">Devices</span>
          <span class="meta-value">{{ listing.devices.slice(0, 3).join(', ') }}{{ listing.devices.length > 3 ? ' +' + (listing.devices.length - 3) + ' more' : '' }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Turnaround</span>
          <span class="meta-value">{{ listing.turnaround }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Price Range</span>
          <span class="meta-value">{{ listing.priceRange }}</span>
        </div>
        <div class="meta-item" v-if="listing.has247Support">
          <span class="meta-value" style="color: #16A34A; font-weight: 600;">✓ 24/7 Support</span>
        </div>
      </div>

      <div v-if="listing.moderatorAdvisory" class="card-advisory-flag">
        ⚠️ Editor's Advisory on file — view profile
      </div>

      <div class="card-footer">
        <span class="card-years">{{ listing.yearsInBusiness }} yrs in business</span>
        <span class="card-cta">View Profile →</span>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Listing } from '~/data/mockListings'
defineProps<{ listing: Listing }>()
</script>

<style scoped>
.business-card { display: block; text-decoration: none; cursor: pointer; }
.card-inner { padding: 22px; }
.card-top { display: flex; align-items: flex-start; gap: 16px; margin-bottom: 14px; position: relative; }
.card-logo {
  width: 56px; height: 56px; min-width: 56px;
  background: #EFF6FF;
  border: 2px solid #BFDBFE;
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: 22px; font-weight: 800; color: #2563EB;
}
.logo-premium {
  background: linear-gradient(135deg, #92400E20, #D9770620);
  border-color: #F59E0B;
  color: #92400E;
}
.card-info { flex: 1; min-width: 0; }
.card-badges { margin-bottom: 6px; }
.card-name { font-size: 17px; font-weight: 700; color: #0F1B2D; margin-bottom: 3px; }
.card-location { font-size: 13px; color: #64748B; }
.premium-banner {
  background: linear-gradient(135deg, #92400E, #D97706);
  color: #FEF3C7;
  font-size: 10px; font-weight: 800;
  padding: 4px 10px; border-radius: 4px;
  letter-spacing: 1px;
}
.card-rating { display: flex; align-items: center; gap: 6px; margin-bottom: 10px; }
.stars { font-size: 14px; color: #FBBF24; }
.card-rating strong { font-size: 15px; color: #0F1B2D; }
.rating-count { font-size: 12px; color: #94A3B8; }
.card-desc { font-size: 13px; color: #64748B; line-height: 1.55; margin-bottom: 14px; }
.card-meta { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
.meta-item {
  background: #F8FAFC; border: 1px solid #E2E8F0;
  padding: 5px 10px; border-radius: 6px;
  display: flex; flex-direction: column;
}
.meta-label { font-size: 10px; color: #94A3B8; font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px; }
.meta-value { font-size: 12px; color: #334155; font-weight: 600; }
.card-advisory-flag {
  background: #FFF7ED;
  border: 1px solid #F97316;
  color: #C2410C;
  font-size: 12px; font-weight: 600;
  padding: 7px 12px; border-radius: 6px;
  margin-bottom: 12px;
}
.card-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 14px; border-top: 1px solid #F1F5F9; }
.card-years { font-size: 12px; color: #94A3B8; }
.card-cta { font-size: 13px; font-weight: 700; color: #2563EB; }
</style>
