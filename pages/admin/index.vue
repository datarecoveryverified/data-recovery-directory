<template>
  <div class="admin-page">
    <div class="admin-header">
      <div class="container">
        <div class="admin-header-inner">
          <div>
            <p class="admin-eyebrow">Moderator Panel</p>
            <h1 class="admin-title">DataRecovery.Directory Admin</h1>
          </div>
          <div class="admin-user">
            <div class="admin-avatar">M</div>
            <div>
              <div class="admin-user-name">Moderator</div>
              <div class="admin-user-role">Platform Admin</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container admin-body">

      <!-- STATS ROW -->
      <div class="admin-stats">
        <div class="admin-stat">
          <div class="as-number">{{ mockListings.length }}</div>
          <div class="as-label">Total Listings</div>
        </div>
        <div class="admin-stat">
          <div class="as-number">{{ mockListings.filter(l => l.isPremium).length }}</div>
          <div class="as-label">Premium Listings</div>
        </div>
        <div class="admin-stat">
          <div class="as-number">{{ mockListings.filter(l => !l.isVerified).length }}</div>
          <div class="as-label">Pending Verification</div>
          <div class="as-badge as-orange">Needs Review</div>
        </div>
        <div class="admin-stat">
          <div class="as-number">{{ totalReports }}</div>
          <div class="as-label">Open Reports</div>
          <div class="as-badge as-red">Action Required</div>
        </div>
        <div class="admin-stat">
          <div class="as-number">{{ mockListings.filter(l => l.moderatorAdvisory).length }}</div>
          <div class="as-label">Active Advisories</div>
        </div>
        <div class="admin-stat">
          <div class="as-number">{{ pendingClaims }}</div>
          <div class="as-label">Pending Claims</div>
        </div>
      </div>

      <!-- MAIN TABS -->
      <div class="admin-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          class="admin-tab"
          :class="{ active: activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          {{ tab.icon }} {{ tab.label }}
          <span v-if="tab.badge" class="tab-badge">{{ tab.badge }}</span>
        </button>
      </div>

      <!-- LISTINGS TAB -->
      <div v-if="activeTab === 'listings'" class="admin-panel">
        <div class="panel-header">
          <h2>All Listings</h2>
          <div class="panel-actions">
            <input v-model="listingSearch" type="text" class="form-input" placeholder="Search listings..." style="width: 260px;" />
            <button class="btn btn-primary btn-sm">+ Add Listing</button>
          </div>
        </div>
        <table class="admin-table">
          <thead>
            <tr>
              <th>Business</th>
              <th>Type</th>
              <th>Location</th>
              <th>Status</th>
              <th>Reports</th>
              <th>Advisory</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="listing in filteredListings" :key="listing.id" :class="{ 'row-warning': listing.reportCount > 0 }">
              <td>
                <div class="table-biz-name">{{ listing.name }}</div>
                <div class="table-biz-sub">{{ listing.yearsInBusiness }} yrs · {{ listing.priceRange }}</div>
              </td>
              <td><span class="badge" :class="getBadgeClass(listing.type)" style="font-size: 10px;">{{ listing.type.toUpperCase() }}</span></td>
              <td>{{ listing.city }}, {{ listing.stateCode }}</td>
              <td>
                <span v-if="listing.isPremium" class="status-pill premium">Premium</span>
                <span v-else class="status-pill free">Free</span>
                <span v-if="listing.isVerified" class="status-pill verified" style="margin-left: 4px;">Verified</span>
              </td>
              <td>
                <span :class="listing.reportCount > 0 ? 'report-count-red' : 'report-count-gray'">
                  {{ listing.reportCount }}
                </span>
              </td>
              <td>
                <span v-if="listing.moderatorAdvisory" class="status-pill advisory">⚠️ Active</span>
                <span v-else class="status-pill none">—</span>
              </td>
              <td>
                <div class="table-actions">
                  <button class="action-btn" @click="openAdvisoryModal(listing)">Edit Advisory</button>
                  <NuxtLink :to="`/listing/${listing.slug}`" class="action-btn view">View</NuxtLink>
                  <button class="action-btn danger" @click="toggleVerified(listing)">
                    {{ listing.isVerified ? 'Unverify' : 'Verify' }}
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- REPORTS TAB -->
      <div v-if="activeTab === 'reports'" class="admin-panel">
        <div class="panel-header">
          <h2>Consumer Reports</h2>
          <p class="panel-desc">Reports are private. Investigate and resolve with the business before taking action.</p>
        </div>
        <div class="reports-list">
          <div v-for="report in mockReports" :key="report.id" class="report-item" :class="{ 'report-open': report.status === 'open' }">
            <div class="report-top">
              <div>
                <strong class="report-biz">{{ report.businessName }}</strong>
                <span class="report-date">· {{ report.date }}</span>
              </div>
              <span class="report-status" :class="report.status">{{ report.status.toUpperCase() }}</span>
            </div>
            <p class="report-body">{{ report.text }}</p>
            <div class="report-footer">
              <span class="report-reporter">Reporter: {{ report.email }}</span>
              <div class="report-actions">
                <button class="action-btn">Contact Business</button>
                <button class="action-btn">Contact Reporter</button>
                <button class="action-btn danger">Flag Business</button>
                <button v-if="report.status === 'open'" class="action-btn" style="background: #F0FDF4; color: #16A34A; border-color: #86EFAC;">Mark Resolved</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- CLAIMS TAB -->
      <div v-if="activeTab === 'claims'" class="admin-panel">
        <div class="panel-header">
          <h2>Pending Business Claims</h2>
          <p class="panel-desc">Verify the business identity before approving a claim.</p>
        </div>
        <div class="claims-list">
          <div v-for="claim in mockClaims" :key="claim.id" class="claim-item">
            <div class="claim-top">
              <div>
                <strong>{{ claim.businessName }}</strong>
                <span class="report-date"> · {{ claim.city }}, {{ claim.state }}</span>
              </div>
              <span class="claim-date">Submitted {{ claim.date }}</span>
            </div>
            <div class="claim-details">
              <span><strong>Claimant:</strong> {{ claim.name }}</span>
              <span><strong>Email:</strong> {{ claim.email }}</span>
              <span><strong>Phone:</strong> {{ claim.phone }}</span>
              <span><strong>Title:</strong> {{ claim.title }}</span>
            </div>
            <div class="claim-docs">
              <span class="doc-chip">📄 Business License Provided</span>
              <span class="doc-chip">✉️ Domain Email Match</span>
            </div>
            <div class="report-actions" style="margin-top: 14px;">
              <button class="action-btn" style="background: #F0FDF4; color: #16A34A; border-color: #86EFAC;">✓ Approve & Verify</button>
              <button class="action-btn danger">✗ Reject</button>
              <button class="action-btn">Request More Info</button>
            </div>
          </div>
        </div>
      </div>

      <!-- ADVISORY MODAL -->
      <div v-if="advisoryModal.open" class="modal-overlay" @click.self="advisoryModal.open = false">
        <div class="modal">
          <div class="modal-header">
            <h3>Edit Editor's Advisory</h3>
            <p class="modal-sub">{{ advisoryModal.listingName }}</p>
          </div>
          <div class="modal-body">
            <p class="modal-warning">⚠️ This notice is publicly visible on the listing page and is NOT editable by the business. It will show an orange warning block. Use factual, measured language only.</p>
            <label class="form-label" style="margin-top: 16px;">Advisory Text</label>
            <textarea v-model="advisoryModal.text" class="form-textarea" style="min-height: 140px;" placeholder="e.g. Our platform has received unresolved consumer complaints regarding this business..."></textarea>
            <div class="modal-actions">
              <button class="btn btn-secondary" @click="advisoryModal.open = false">Cancel</button>
              <button class="btn btn-primary" @click="saveAdvisory">{{ advisoryModal.text ? 'Save Advisory' : 'Remove Advisory' }}</button>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { mockListings, getBusinessTypeBadgeClass } from '~/data/mockListings'
import type { Listing } from '~/data/mockListings'

useHead({ title: 'Moderator Panel | DataRecovery.Directory Admin' })

const activeTab = ref('listings')
const listingSearch = ref('')
const pendingClaims = ref(2)

const totalReports = computed(() => mockListings.reduce((sum, l) => sum + l.reportCount, 0))

const tabs = [
  { id: 'listings', icon: '🏢', label: 'All Listings', badge: null },
  { id: 'reports', icon: '⚠️', label: 'Reports', badge: totalReports.value || null },
  { id: 'claims', icon: '🔐', label: 'Pending Claims', badge: pendingClaims.value }
]

const filteredListings = computed(() =>
  mockListings.filter(l =>
    !listingSearch.value || l.name.toLowerCase().includes(listingSearch.value.toLowerCase()) ||
    l.city.toLowerCase().includes(listingSearch.value.toLowerCase())
  )
)

function getBadgeClass(type: string) {
  return getBusinessTypeBadgeClass(type as any)
}

function toggleVerified(listing: Listing) {
  listing.isVerified = !listing.isVerified
}

const advisoryModal = reactive({ open: false, listingName: '', listingId: '', text: '' })

function openAdvisoryModal(listing: Listing) {
  advisoryModal.open = true
  advisoryModal.listingName = listing.name
  advisoryModal.listingId = listing.id
  advisoryModal.text = listing.moderatorAdvisory || ''
}

function saveAdvisory() {
  const listing = mockListings.find(l => l.id === advisoryModal.listingId)
  if (listing) listing.moderatorAdvisory = advisoryModal.text || null
  advisoryModal.open = false
}

const mockReports = [
  { id: 'r1', businessName: 'Quick Tech IT Solutions', date: '2024-05-12', email: 'customer1@gmail.com', text: 'They quoted $300, charged $850 without authorization. When I asked for a breakdown they became hostile and refused to provide itemized invoice. My drive came back with MORE missing files than before.', status: 'open' },
  { id: 'r2', businessName: 'Quick Tech IT Solutions', date: '2024-04-28', email: 'businessowner@email.com', text: 'Turnaround was quoted at 5 days. It has been 3 weeks and I have received no update despite calling every other day. They now claim the drive is "too damaged" after taking payment.', status: 'open' },
  { id: 'r3', businessName: 'Quick Tech IT Solutions', date: '2024-03-10', email: 'user@company.net', text: 'Billing dispute — charged credit card twice for same job. Promised refund over a month ago, still waiting.', status: 'investigating' }
]

const mockClaims = [
  { id: 'c1', businessName: 'TechFix Data Services', city: 'Phoenix', state: 'AZ', name: 'David Torres', email: 'david@techfixphoenix.com', phone: '602-555-0192', title: 'Owner', date: '2024-06-01' },
  { id: 'c2', businessName: 'Quick Tech IT Solutions', city: 'Dallas', state: 'TX', name: 'Jennifer Lam', email: 'jennifer@quicktechit.com', phone: '214-555-0381', title: 'Operations Manager', date: '2024-06-03' }
]
</script>

<style scoped>
.admin-page { background: #F1F5F9; min-height: 100vh; }
.admin-header { background: #0F1B2D; padding: 24px 0; border-bottom: 3px solid #2563EB; }
.admin-header-inner { display: flex; justify-content: space-between; align-items: center; }
.admin-eyebrow { font-size: 11px; color: #60A5FA; text-transform: uppercase; letter-spacing: 1px; font-weight: 700; }
.admin-title { font-size: 24px; font-weight: 800; color: white; }
.admin-user { display: flex; align-items: center; gap: 12px; }
.admin-avatar { width: 40px; height: 40px; background: #2563EB; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; }
.admin-user-name { color: white; font-weight: 600; font-size: 14px; }
.admin-user-role { color: rgba(255,255,255,0.5); font-size: 12px; }

.admin-body { padding: 32px 0; }

.admin-stats { display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px; margin-bottom: 28px; }
.admin-stat {
  background: white; border-radius: 10px; border: 1.5px solid #E2E8F0;
  padding: 18px 16px; text-align: center;
}
.as-number { font-size: 28px; font-weight: 800; color: #0F1B2D; }
.as-label { font-size: 12px; color: #94A3B8; margin-top: 4px; }
.as-badge { font-size: 10px; font-weight: 700; padding: 2px 7px; border-radius: 4px; margin-top: 6px; display: inline-block; }
.as-orange { background: #FEF3C7; color: #D97706; }
.as-red { background: #FEF2F2; color: #DC2626; }

.admin-tabs { display: flex; gap: 4px; margin-bottom: 24px; }
.admin-tab {
  padding: 10px 20px; border-radius: 8px;
  border: 1.5px solid #E2E8F0;
  background: white; font-size: 14px; font-weight: 600;
  cursor: pointer; color: #64748B; display: flex; align-items: center; gap: 8px;
  transition: all 0.2s;
}
.admin-tab.active { border-color: #2563EB; color: #2563EB; background: #EFF6FF; }
.tab-badge { background: #DC2626; color: white; font-size: 10px; font-weight: 800; padding: 2px 7px; border-radius: 10px; }

.admin-panel {
  background: white; border-radius: 12px;
  border: 1.5px solid #E2E8F0; padding: 28px;
}
.panel-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; }
.panel-header h2 { font-size: 20px; font-weight: 700; color: #0F1B2D; }
.panel-desc { font-size: 14px; color: #94A3B8; margin-top: 4px; }
.panel-actions { display: flex; gap: 12px; align-items: center; }

.admin-table { width: 100%; border-collapse: collapse; }
.admin-table th {
  text-align: left; font-size: 11px; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.5px;
  color: #94A3B8; padding: 10px 12px;
  border-bottom: 2px solid #F1F5F9;
}
.admin-table td { padding: 14px 12px; border-bottom: 1px solid #F8FAFC; vertical-align: middle; }
.admin-table tr:last-child td { border-bottom: none; }
.row-warning { background: #FFFBEB; }
.table-biz-name { font-weight: 600; color: #0F1B2D; font-size: 14px; }
.table-biz-sub { font-size: 12px; color: #94A3B8; }

.status-pill { font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 4px; }
.status-pill.premium { background: #FEF3C7; color: #92400E; }
.status-pill.free { background: #F1F5F9; color: #64748B; }
.status-pill.verified { background: #F0FDF4; color: #16A34A; }
.status-pill.advisory { background: #FFF7ED; color: #C2410C; }
.status-pill.none { color: #CBD5E1; }

.report-count-red { color: #DC2626; font-weight: 800; font-size: 16px; }
.report-count-gray { color: #CBD5E1; font-weight: 700; }

.table-actions { display: flex; gap: 6px; flex-wrap: wrap; }
.action-btn {
  padding: 6px 12px; border-radius: 6px;
  border: 1.5px solid #E2E8F0; background: white;
  font-size: 12px; font-weight: 600; cursor: pointer; color: #334155;
  transition: all 0.2s;
}
.action-btn:hover { border-color: #2563EB; color: #2563EB; }
.action-btn.view { color: #2563EB; border-color: #BFDBFE; background: #EFF6FF; }
.action-btn.danger { color: #DC2626; border-color: #FECACA; background: #FEF2F2; }

.reports-list { display: flex; flex-direction: column; gap: 16px; }
.report-item { background: #F8FAFC; border: 1.5px solid #E2E8F0; border-radius: 10px; padding: 20px; }
.report-open { border-color: #FCA5A5; background: #FFF5F5; }
.report-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.report-biz { font-size: 15px; color: #0F1B2D; }
.report-date { font-size: 13px; color: #94A3B8; }
.report-body { font-size: 14px; color: #475569; line-height: 1.65; margin-bottom: 14px; }
.report-footer { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
.report-reporter { font-size: 12px; color: #94A3B8; }
.report-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.report-status { font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 4px; }
.report-status.open { background: #FEF2F2; color: #DC2626; }
.report-status.investigating { background: #FEF3C7; color: #D97706; }
.report-status.resolved { background: #F0FDF4; color: #16A34A; }

.claims-list { display: flex; flex-direction: column; gap: 16px; }
.claim-item { border: 1.5px solid #E2E8F0; border-radius: 10px; padding: 20px; }
.claim-top { display: flex; justify-content: space-between; margin-bottom: 14px; }
.claim-date { font-size: 12px; color: #94A3B8; }
.claim-details { display: flex; gap: 24px; flex-wrap: wrap; font-size: 14px; color: #475569; margin-bottom: 12px; }
.claim-docs { display: flex; gap: 10px; flex-wrap: wrap; }
.doc-chip { background: #F0FDF4; border: 1px solid #86EFAC; color: #166534; font-size: 12px; font-weight: 600; padding: 5px 12px; border-radius: 6px; }

/* MODAL */
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 1000; display: flex; align-items: center; justify-content: center; }
.modal { background: white; border-radius: 16px; padding: 32px; max-width: 560px; width: 90%; box-shadow: 0 20px 60px rgba(0,0,0,0.3); }
.modal-header h3 { font-size: 20px; font-weight: 700; color: #0F1B2D; }
.modal-sub { font-size: 14px; color: #64748B; margin-top: 4px; }
.modal-warning { background: #FFF7ED; border: 1px solid #FED7AA; color: #C2410C; font-size: 13px; padding: 12px 14px; border-radius: 8px; line-height: 1.55; }
.modal-actions { display: flex; gap: 12px; justify-content: flex-end; margin-top: 20px; }
</style>
