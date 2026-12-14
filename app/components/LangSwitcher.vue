<script setup lang="ts">
const { locale, locales } = useI18n();
const switchLocalePath = useSwitchLocalePath();
</script>

<template>
  <div class="langs">
    <NuxtLink
      v-for="l in locales"
      :key="l.code"
      :to="switchLocalePath(l.code)"
      :class="{ active: l.code === locale }"
      :aria-current="l.code === locale ? 'true' : undefined"
      :lang="l.code"
    >
      {{ l.name }}
    </NuxtLink>
  </div>
</template>

<style scoped>
.langs {
  display: flex;
  gap: 4px;
}

a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid var(--line-strong);
  font-size: 13px;
  letter-spacing: 0.12em;
}

a.active {
  border-color: var(--amber);
  color: var(--amber-bright);
}
</style>
