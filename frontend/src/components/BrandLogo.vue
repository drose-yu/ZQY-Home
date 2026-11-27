<script setup>
defineProps({
  size: { type: Number, default: 32 },
})
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M8.8 18.7A24 24 0 1 1 6.9 23.5"
      stroke="currentColor"
      stroke-width="4.6"
      stroke-linecap="round"
    />
    <path
      d="M8.8 18.7H41.3L20.2 42.4H40.1L52.6 56.6"
      stroke="currentColor"
      stroke-width="4.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>
