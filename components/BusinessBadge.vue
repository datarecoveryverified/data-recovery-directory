<template>
  <div class="business-type-block" :class="size">
    <span class="badge" :class="badgeClass">{{ typeLabel }}</span>
    <span v-if="isPremium" class="badge badge-premium" style="margin-left: 6px;">Premium</span>
    <span v-if="isVerified" class="badge badge-verified" style="margin-left: 6px;">Verified</span>
  </div>
</template>

<script setup lang="ts">
import { getBusinessTypeLabel, getBusinessTypeBadgeClass } from '~/data/mockListings'
import type { BusinessType } from '~/data/mockListings'

const props = defineProps<{
  type: BusinessType
  isPremium?: boolean
  isVerified?: boolean
  size?: 'sm' | 'lg'
}>()

const typeLabel = computed(() => getBusinessTypeLabel(props.type))
const badgeClass = computed(() => getBusinessTypeBadgeClass(props.type))
</script>

<style scoped>
.business-type-block { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }
</style>
