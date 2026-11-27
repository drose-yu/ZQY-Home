<script setup>
defineProps({
  name: { type: String, required: true },
})
</script>

<template>
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <template v-if="name === 'vision'">
      <circle cx="16" cy="16" r="9.5" />
      <circle cx="16" cy="16" r="4" />
      <path d="M16 2.5v4M16 25.5v4M2.5 16h4M25.5 16h4" />
    </template>
    <template v-else-if="name === 'robot'">
      <rect x="6" y="10" width="20" height="15" rx="5" />
      <path d="M16 6v4M13 17h.01M19 17h.01M12.5 21h7" />
      <circle cx="16" cy="4.6" r="1.6" />
    </template>
    <template v-else-if="name === 'ai'">
      <path d="M16 4l2.4 7.1L26 13.5l-7.6 2.4L16 23l-2.4-7.1L6 13.5l7.6-2.4L16 4z" />
      <path d="M25 22l.9 2.6 2.6.9-2.6.9L25 29l-.9-2.6-2.6-.9 2.6-.9L25 22z" />
    </template>
    <template v-else>
      <path d="M12 9l-7 7 7 7M20 9l7 7-7 7M18 6l-4 20" />
    </template>
  </svg>
</template>
