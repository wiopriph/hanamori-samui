<script setup lang="ts">
import { site } from '~/data/site';
import { photo } from '~/data/images';


const { t } = useI18n({ useScope: 'local' });
const hero = photo('hero');

useHead({
  link: [{ rel: 'preload', as: 'image', href: hero.src, imagesrcset: hero.srcset, imagesizes: '100vw', fetchpriority: 'high' }],
});
</script>

<i18n lang="json">
{
  "en": {
    "nav": {
      "about": "About",
      "menu": "Menu",
      "gallery": "Gallery",
      "visit": "Visit"
    },
    "hero": {
      "eyebrow": "Koh Samui · Japanese kitchen & sake counter",
      "lead": "Dark wood, warm light and a counter where the chefs cook right in front of you.",
      "hours": "Open every day, 12:00 – 23:00."
    },
    "cta": {
      "menu": "View menu",
      "book": "Book on WhatsApp",
      "directions": "Get directions"
    }
  },
  "th": {
    "nav": {
      "about": "เกี่ยวกับเรา",
      "menu": "เมนู",
      "gallery": "แกลเลอรี",
      "visit": "ติดต่อ"
    },
    "hero": {
      "eyebrow": "เกาะสมุย · ครัวญี่ปุ่นและเคาน์เตอร์สาเก",
      "lead": "ไม้สีเข้ม แสงไฟอบอุ่น และเคาน์เตอร์ที่เชฟปรุงอาหารต่อหน้าคุณ",
      "hours": "เปิดทุกวัน 12:00 – 23:00"
    },
    "cta": {
      "menu": "ดูเมนู",
      "book": "จองทาง WhatsApp",
      "directions": "เส้นทาง"
    }
  },
  "ru": {
    "nav": {
      "about": "О нас",
      "menu": "Меню",
      "gallery": "Галерея",
      "visit": "Контакты"
    },
    "hero": {
      "eyebrow": "Самуи · Японская кухня и саке-бар",
      "lead": "Тёмное дерево, мягкий свет и открытая кухня, где каждое блюдо готовится прямо перед вами.",
      "hours": "Ждём вас ежедневно с 12:00 до 23:00."
    },
    "cta": {
      "menu": "Смотреть меню",
      "book": "Бронь в WhatsApp",
      "directions": "Как добраться"
    }
  }
}
</i18n>

<template>
  <header class="hero">
    <img
      class="bg"
      v-bind="hero"
      sizes="100vw"
      alt=""
      fetchpriority="high"
      decoding="async"
    >

    <div class="shade" />

    <nav class="nav">
      <a
        href="#top"
        class="logo"
      >
        <SakuraMark class="mark" />
        HANAMORI
      </a>

      <div class="links">
        <a
          href="#about"
          class="link"
          v-text="t('nav.about')"
        />

        <a
          href="#menu"
          class="link"
          v-text="t('nav.menu')"
        />

        <a
          href="#gallery"
          class="link"
          v-text="t('nav.gallery')"
        />

        <a
          href="#visit"
          class="link"
          v-text="t('nav.visit')"
        />

        <LangSwitcher />
      </div>
    </nav>

    <div
      id="top"
      class="body"
    >
      <div
        class="eyebrow"
        v-text="t('hero.eyebrow')"
      />

      <h1>
        HANAMORI
      </h1>

      <div
        class="tagline"
        v-text="site.tagline"
      />

      <p v-text="t('hero.lead')" />

      <p v-text="t('hero.hours')" />

      <div class="actions">
        <a
          href="#menu"
          class="btn btn--primary"
          v-text="t('cta.menu')"
        />

        <a
          :href="site.whatsapp"
          class="btn"
          target="_blank"
          rel="noopener"
          v-text="t('cta.book')"
        />

        <a
          :href="site.maps"
          class="btn btn--quiet"
          target="_blank"
          rel="noopener"
          v-text="t('cta.directions')"
        />
      </div>
    </div>

    <div class="glow" />
  </header>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: min(100svh, 860px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 60%;
}

.shade {
  position: absolute;
  inset: 0;
  background: rgba(20, 16, 12, 0.62);
}

.nav {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px 32px;
  padding: 20px var(--pad);
  padding-top: calc(20px + env(safe-area-inset-top));
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  font-family: var(--serif);
  font-size: 26px;
  letter-spacing: 0.14em;
}

.mark {
  width: 36px;
  height: 36px;
}

.links {
  display: flex;
  align-items: center;
  gap: 4px 28px;
  font-size: 14px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.link {
  padding: 12px 0;
}

.body {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 24px;
  padding: 40px var(--pad) 96px;
}

.eyebrow {
  color: var(--amber-bright);
}

h1 {
  font-family: var(--serif);
  font-weight: 500;
  font-size: clamp(44px, 13vw, 128px);
  line-height: 0.95;
  letter-spacing: 0.08em;
  color: var(--gold-bright);
}

.tagline {
  font-family: var(--serif);
  font-size: clamp(18px, 2.4vw, 32px);
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold);
}

p {
  max-width: 520px;
  font-size: 18px;
  color: #d8cbb0;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 16px;
}

.glow {
  position: relative;
}

@media (max-width: 760px) {
  /* One-page site: section links are dropped on phones, the bottom bar carries the key actions. */
  .link {
    display: none;
  }

  .logo {
    font-size: 22px;
    gap: 10px;
  }

  .mark {
    width: 32px;
    height: 32px;
  }

  .hero {
    min-height: 100svh;
  }

  .body {
    justify-content: flex-end;
    gap: 16px;
    padding: 24px var(--pad) 40px;
  }

  .tagline {
    font-size: 14px;
    letter-spacing: 0.18em;
  }

  p {
    font-size: 16px;
  }

  .actions {
    width: 100%;
    margin-top: 12px;
  }
}
</style>
