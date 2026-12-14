<script setup lang="ts">
const { locale } = useI18n();
const head = useLocaleHead();

const thaiFonts = {
  rel: 'stylesheet',
  href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600&family=Noto+Serif+Thai:wght@400;500&display=swap',
} as const;

useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs?.lang },
  link: [
    ...(head.value.link ?? []),
    ...(locale.value === 'th' ? [thaiFonts] : []),
  ],
  meta: head.value.meta,
}));
</script>

<template>
  <NuxtPage />
</template>
