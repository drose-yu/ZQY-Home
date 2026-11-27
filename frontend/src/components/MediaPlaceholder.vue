<script setup>
import BrandLogo from './BrandLogo.vue'

defineProps({
  label: { type: String, default: '现场图待补' },
  ratio: { type: String, default: '4 / 3' },
})
</script>

<template>
  <div class="media-placeholder" :style="{ aspectRatio: ratio }">
    <BrandLogo :size="52" />
    <span>{{ label }}</span>
  </div>
</template>

<style scoped>
.media-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  border-radius: 18px;
  border: 1px dashed #cfd9ea;
  color: #9aa8bd;
  background:
    radial-gradient(120% 90% at 15% 0%, #eef4ff 0%, transparent 60%),
    linear-gradient(135deg, #f7f9fd 0%, #eef2f9 100%);
}

.media-placeholder span {
  font-size: 13px;
  letter-spacing: 0.02em;
}
</style>
