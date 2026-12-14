<script setup lang="ts">
import type { NuxtError } from '#app';
import { site } from '~/data/site';


const props = defineProps<{ error: NuxtError }>();

// The failed URL has no matched route, so the language is read from its prefix (/ru/..., /th/...).
const path = useRoute().path;
const lang = (['ru', 'th'] as const).find(l => path === `/${l}` || path.startsWith(`/${l}/`)) ?? 'en';
const home = lang === 'en' ? '/' : `/${lang}`;

const { t } = useI18n({ useScope: 'local', inheritLocale: false, locale: lang });
const notFound = computed(() => props.error?.statusCode === 404);

useHead({
  htmlAttrs: { lang },
  title: () => `${notFound.value ? t('title') : t('errorTitle')} — ${site.name}`,
  meta: [{ name: 'robots', content: 'noindex' }],
  // app.vue is not mounted on the error page, so the Thai faces are linked here as well.
  link: lang === 'th' ?
    [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600&family=Noto+Serif+Thai:wght@400;500&display=swap' }] :
    [],
});

const petal = 'M0,0 C-30,-28 -64,-70 -54,-110 C-49,-130 -37,-146 -23,-153 L0,-129 L23,-153 C37,-146 49,-130 54,-110 C64,-70 30,-28 0,0 Z';
</script>

<i18n lang="json">
{
  "en": {
    "title": "This page is not on the menu",
    "lead": "The address may have changed or been mistyped. Everything we serve is one tap away.",
    "errorTitle": "Something went wrong",
    "errorLead": "Please try again in a moment or go back to the main page.",
    "home": "Back to home",
    "menu": "View menu",
    "book": "Book on WhatsApp"
  },
  "th": {
    "title": "หน้านี้ไม่มีอยู่ในเมนู",
    "lead": "ลิงก์อาจเปลี่ยนไปหรือพิมพ์ผิด เมนูทั้งหมดของเราอยู่ห่างแค่แตะเดียว",
    "errorTitle": "เกิดข้อผิดพลาด",
    "errorLead": "โปรดลองอีกครั้งในอีกสักครู่ หรือกลับไปที่หน้าแรก",
    "home": "กลับหน้าแรก",
    "menu": "ดูเมนู",
    "book": "จองทาง WhatsApp"
  },
  "ru": {
    "title": "Этой страницы нет в меню",
    "lead": "Возможно, адрес изменился или в нём опечатка. Всё, что мы подаём, — в одном нажатии.",
    "errorTitle": "Что-то пошло не так",
    "errorLead": "Попробуйте ещё раз чуть позже или вернитесь на главную.",
    "home": "На главную",
    "menu": "Смотреть меню",
    "book": "Бронь в WhatsApp"
  }
}
</i18n>

<template>
  <main class="page">
    <a
      :href="home"
      class="logo"
    >HANAMORI</a>

    <!-- The logo flower with its pink petal fallen off -->
    <svg
      class="flower"
      aria-hidden="true"
      viewBox="-170 -170 420 400"
    >
      <path
        v-for="a in [0, 144, 216, 288]"
        :key="a"
        :d="petal"
        :transform="`rotate(${a})`"
        fill="#EADCB0"
      />

      <g
        fill="#3B2A22"
        stroke="#3B2A22"
        stroke-width="6"
        stroke-linecap="round"
      >
        <g
          v-for="a in [0, 72, 144, 216, 288]"
          :key="a"
          :transform="`rotate(${a})`"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="-46"
          />

          <circle
            cx="0"
            cy="-46"
            r="7"
            stroke="none"
          />
        </g>
      </g>

      <path
        class="fallen"
        :d="petal"
        fill="#E2B8A6"
        transform="translate(170 205) rotate(118)"
      />
    </svg>

    <p
      class="code"
      v-text="notFound ? '404' : error?.statusCode || 500"
    />

    <h1 v-text="notFound ? t('title') : t('errorTitle')" />

    <p
      class="lead"
      v-text="notFound ? t('lead') : t('errorLead')"
    />

    <div class="glow" />

    <div class="actions">
      <a
        :href="home"
        class="btn btn--primary"
        v-text="t('home')"
      />

      <a
        :href="`${home}#menu`"
        class="btn"
        v-text="t('menu')"
      />

      <a
        :href="site.whatsapp"
        class="btn btn--quiet"
        target="_blank"
        rel="noopener"
        v-text="t('book')"
      />
    </div>
  </main>
</template>

<style scoped>
.page {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 96px var(--pad) 64px;
  text-align: center;
}

.logo {
  position: absolute;
  top: 28px;
  left: 0;
  right: 0;
  font-family: var(--serif);
  font-size: 24px;
  letter-spacing: 0.14em;
}

.flower {
  width: min(46vw, 210px);
  height: auto;
  overflow: visible;
}

.fallen {
  animation: settle 1.1s ease-out both;
}

.code {
  font-size: 13px;
  letter-spacing: 0.4em;
  padding-left: 0.4em;
  color: var(--teal);
}

h1 {
  max-width: 16ch;
  font-family: var(--serif);
  font-weight: 500;
  font-size: clamp(34px, 5vw, 56px);
  line-height: 1.1;
  color: var(--gold-bright);
}

.lead {
  max-width: 440px;
  font-size: 17px;
}

.glow {
  width: min(60vw, 280px);
  margin-block: 12px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
}

@keyframes settle {
  from {
    opacity: 0;
    translate: -70px -150px;
    rotate: -40deg;
  }

  to {
    opacity: 1;
    translate: 0 0;
    rotate: 0deg;
  }
}

@media (max-width: 760px) {
  .page {
    gap: 16px;
  }

  .actions {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fallen {
    animation: none;
  }
}
</style>
