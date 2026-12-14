<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="json">
{
  "en": {
    "footer": {
      "place": "House of Japanese Flavors · Koh Samui"
    }
  },
  "th": {
    "footer": {
      "place": "House of Japanese Flavors · เกาะสมุย"
    }
  },
  "ru": {
    "footer": {
      "place": "House of Japanese Flavors · Самуи"
    }
  }
}
</i18n>

<template>
  <footer class="footer">
    <div class="logo">
      HANAMORI
    </div>

    <div>
      {{ t('footer.place') }}
    </div>

    <div>
      © {{ new Date().getFullYear() }} Hanamori
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 40px var(--pad);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  font-size: 14px;
  color: var(--muted);
}

.logo {
  font-family: var(--serif);
  font-size: 22px;
  letter-spacing: 0.14em;
  color: var(--gold);
}

@media (max-width: 760px) {
  .footer {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    padding-block: 32px calc(32px + 72px + env(safe-area-inset-bottom));
  }
}
</style>
