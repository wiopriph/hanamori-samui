<script setup lang="ts">
import { photo } from '~/data/images';


const { t } = useI18n({ useScope: 'local' });
const counter = photo('counter');
</script>

<i18n lang="json">
{
  "en": {
    "about": {
      "eyebrow": "The house",
      "title": "A seat at the counter",
      "p1": "Take a stool at the long wooden counter, pick a sake from the shelf and watch your order come together an arm's length away.",
      "imgAlt": "Wooden counter with sake bottles and high stools"
    }
  },
  "th": {
    "about": {
      "eyebrow": "ร้านของเรา",
      "title": "ที่นั่งหน้าเคาน์เตอร์",
      "p1": "นั่งที่เคาน์เตอร์ไม้ตัวยาว เลือกสาเกจากชั้น แล้วชมเชฟเตรียมอาหารของคุณอย่างใกล้ชิด",
      "imgAlt": "เคาน์เตอร์ไม้พร้อมขวดสาเกและเก้าอี้สูง"
    }
  },
  "ru": {
    "about": {
      "eyebrow": "О месте",
      "title": "Искусство быть рядом",
      "p1": "Устройтесь за нашей деревянной стойкой, выберите саке с полки и наблюдайте за магией приготовления. Здесь каждое блюдо рождается прямо перед вами — на расстоянии вытянутой руки.",
      "imgAlt": "Деревянная стойка с бутылками саке и высокими стульями"
    }
  }
}
</i18n>

<template>
  <section
    id="about"
    class="wrap section about"
  >
    <div class="text">
      <div
        class="eyebrow"
        v-text="t('about.eyebrow')"
      />

      <h2
        class="title"
        v-text="t('about.title')"
      />

      <p
        class="lead"
        v-text="t('about.p1')"
      />
      <!-- TODO(Ben): second paragraph — the chef, where the fish comes from, what the house is proud of. Add as about.p2 in all locales. -->
    </div>

    <div class="photo">
      <img
        v-bind="counter"
        sizes="(max-width: 760px) 100vw, 520px"
        :alt="t('about.imgAlt')"
        loading="lazy"
        decoding="async"
      >

      <div class="glow" />
    </div>
  </section>
</template>

<style scoped>
.about {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 64px;
}

.text {
  flex: 1 1 380px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.lead {
  font-size: 18px;
}

.photo {
  flex: 1 1 380px;
}

.photo img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

@media (max-width: 760px) {
  .about {
    gap: 32px;
  }

  .text {
    flex-basis: 100%;
    gap: 16px;
  }

  .lead {
    font-size: 16px;
  }

  .photo {
    flex-basis: 100%;
  }

  .photo img {
    aspect-ratio: 1 / 1;
    object-position: center 35%;
  }
}
</style>
