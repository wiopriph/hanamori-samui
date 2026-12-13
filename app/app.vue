<script setup lang="ts">
const { locale } = useI18n()
const head = useLocaleHead()

useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs?.lang },
  link: [
    ...(head.value.link ?? []),
    // Thai faces are heavy; load them only for the Thai version.
    ...(locale.value === 'th'
      ? [{
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600&family=Noto+Serif+Thai:wght@400;500&display=swap',
        }]
      : []),
  ],
  meta: head.value.meta,
}))
</script>

<template>
  <NuxtPage />
</template>
