<script setup lang="ts">
import { site } from '~/data/site';


const { t } = useI18n({ useScope: 'local' });

// Phones only: slides in once the hero (with its own buttons) is scrolled away.
const shown = ref(false);

const onScroll = () => {
  shown.value = window.scrollY > window.innerHeight * 0.6;
};

onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
});

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll));
</script>

<i18n lang="json">
{
  "en": {
    "bar": {
      "label": "Quick actions",
      "menu": "Menu",
      "book": "WhatsApp",
      "route": "Route"
    }
  },
  "th": {
    "bar": {
      "label": "ทางลัด",
      "menu": "เมนู",
      "book": "WhatsApp",
      "route": "เส้นทาง"
    }
  },
  "ru": {
    "bar": {
      "label": "Быстрые действия",
      "menu": "Меню",
      "book": "WhatsApp",
      "route": "Маршрут"
    }
  }
}
</i18n>

<template>
  <nav
    class="bar"
    :class="{ shown }"
    :aria-label="t('bar.label')"
    :inert="!shown"
  >
    <a href="#menu">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
      >
        <path d="M5 7h14M5 12h14M5 17h9" />
      </svg>
      {{ t('bar.menu') }}
    </a>

    <a
      :href="site.whatsapp"
      class="primary"
      target="_blank"
      rel="noopener"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
      >
        <path d="M4 20l1.4-4.2A8 8 0 1 1 8.6 19L4 20z" />
      </svg>
      {{ t('bar.book') }}
    </a>

    <a
      :href="site.maps"
      target="_blank"
      rel="noopener"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
      >
        <path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z" />

        <circle
          cx="12"
          cy="10.5"
          r="2.2"
        />
      </svg>
      {{ t('bar.route') }}
    </a>
  </nav>
</template>

<style scoped>
.bar {
  display: none;
}

@media (max-width: 760px) {
  .bar {
    position: fixed;
    inset: auto 0 0 0;
    z-index: 20;
    display: grid;
    grid-template-columns: 1fr 1.3fr 1fr;
    padding-bottom: env(safe-area-inset-bottom);
    background: var(--ground);
    border-top: 1px solid var(--amber);
    box-shadow: 0 -8px 28px rgba(224, 160, 80, 0.22);
    transform: translateY(110%);
    transition: transform 0.25s ease;
  }

  .bar.shown {
    transform: none;
  }

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 56px;
    padding: 0 8px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  a.primary {
    background: var(--amber);
    color: var(--ground);
  }

  svg {
    width: 20px;
    height: 20px;
    flex: none;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bar {
    transition: none;
  }
}
</style>
