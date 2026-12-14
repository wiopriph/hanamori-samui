<script setup lang="ts">
import { photo, type ImageName } from '~/data/images';


const { t } = useI18n({ useScope: 'local' });

const photos: { img: ImageName, key: string }[] = [
  { img: 'shelves', key: 'shelves' },
  { img: 'rolls', key: 'rolls' },
  { img: 'facade', key: 'facade' },
  { img: 'shishamo', key: 'shishamo' },
  { img: 'sashimi-platter', key: 'platter' },
  { img: 'hero', key: 'hero' },
];
</script>

<i18n lang="json">
{
  "en": {
    "gallery": {
      "eyebrow": "Gallery",
      "title": "Inside Hanamori",
      "alt": {
        "shelves": "Counter stools in front of lit display shelves",
        "rolls": "Table with several plates of sushi rolls",
        "facade": "Hanamori sign on the dark wooden facade",
        "shishamo": "Grilled shishamo on a fish-pattern plate",
        "platter": "Sashimi platter with salmon, tuna and yellowtail",
        "hero": "Chefs working behind the counter in warm light"
      }
    }
  },
  "th": {
    "gallery": {
      "eyebrow": "แกลเลอรี",
      "title": "บรรยากาศใน Hanamori",
      "alt": {
        "shelves": "เก้าอี้หน้าเคาน์เตอร์และชั้นวางที่มีไฟส่อง",
        "rolls": "โต๊ะที่มีซูชิโรลหลายจาน",
        "facade": "ป้าย Hanamori บนผนังไม้สีเข้มหน้าร้าน",
        "shishamo": "ปลาชิชาโมะย่างบนจานลายปลา",
        "platter": "ชุดซาชิมิแซลมอน ทูน่า และฮามาจิ",
        "hero": "เชฟทำงานหลังเคาน์เตอร์ท่ามกลางแสงไฟอบอุ่น"
      }
    }
  },
  "ru": {
    "gallery": {
      "eyebrow": "Галерея",
      "title": "Внутри Hanamori",
      "alt": {
        "shelves": "Стулья у стойки на фоне подсвеченных полок",
        "rolls": "Стол с несколькими тарелками роллов",
        "facade": "Вывеска Hanamori на тёмном деревянном фасаде",
        "shishamo": "Шишамо на гриле на тарелке с рыбками",
        "platter": "Сет сашими из лосося, тунца и желтохвоста",
        "hero": "Повара за стойкой в тёплом свете"
      }
    }
  }
}
</i18n>

<template>
  <section
    id="gallery"
    class="wrap section gallery"
  >
    <div class="heading">
      <div
        class="eyebrow"
        v-text="t('gallery.eyebrow')"
      />

      <h2
        class="title"
        v-text="t('gallery.title')"
      />
    </div>

    <div class="grid">
      <img
        v-for="p in photos"
        :key="p.key"
        v-bind="photo(p.img)"
        sizes="(max-width: 760px) 50vw, 345px"
        :alt="t(`gallery.alt.${p.key}`)"
        loading="lazy"
        decoding="async"
      >
    </div>
  </section>
</template>

<style scoped>
.gallery {
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.grid img {
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 4;
  object-fit: cover;
}

@media (max-width: 760px) {
  .gallery {
    gap: 28px;
  }

  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
}
</style>
