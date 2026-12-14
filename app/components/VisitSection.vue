<script setup lang="ts">
import { site } from '~/data/site';


const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="json">
{
  "en": {
    "visit": {
      "eyebrow": "Visit",
      "title": "Find us",
      "address": "Address",
      "hours": "Hours",
      "everyDay": "Every day",
      "phone": "Phone",
      "follow": "Follow",
      "mapTitle": "Hanamori on Google Maps"
    },
    "cta": {
      "book": "Book on WhatsApp",
      "maps": "Open in Google Maps"
    }
  },
  "th": {
    "visit": {
      "eyebrow": "ติดต่อ",
      "title": "มาหาเรา",
      "address": "ที่อยู่",
      "hours": "เวลาเปิด",
      "everyDay": "ทุกวัน",
      "phone": "โทรศัพท์",
      "follow": "ติดตาม",
      "mapTitle": "Hanamori บน Google Maps"
    },
    "cta": {
      "book": "จองทาง WhatsApp",
      "maps": "เปิดใน Google Maps"
    }
  },
  "ru": {
    "visit": {
      "eyebrow": "Контакты",
      "title": "Как нас найти",
      "address": "Адрес",
      "hours": "Часы работы",
      "everyDay": "Каждый день",
      "phone": "Телефон",
      "follow": "Соцсети",
      "mapTitle": "Hanamori на Google Maps"
    },
    "cta": {
      "book": "Бронь в WhatsApp",
      "maps": "Открыть в Google Maps"
    }
  }
}
</i18n>

<template>
  <section
    id="visit"
    class="visit"
  >
    <SectionDivider />

    <div class="wrap inner">
      <div class="info">
        <div class="heading">
          <div class="eyebrow">
            {{ t('visit.eyebrow') }}
          </div>

          <h2 class="title">
            {{ t('visit.title') }}
          </h2>
        </div>

        <dl>
          <div>
            <dt>
              {{ t('visit.address') }}
            </dt>

            <dd>
              {{ site.address.street }}<br>{{ site.address.city }}
            </dd>
          </div>

          <div>
            <dt>
              {{ t('visit.hours') }}
            </dt>

            <dd>
              {{ t('visit.everyDay') }}<br>{{ site.hours.opens }} – {{ site.hours.closes }}
            </dd>
          </div>

          <div>
            <dt>
              {{ t('visit.phone') }}
            </dt>

            <dd>
              <a :href="`tel:${site.phoneIntl}`">{{ site.phoneDisplay }}</a>
            </dd>
          </div>

          <div>
            <dt>
              {{ t('visit.follow') }}
            </dt>

            <dd class="social">
              <a
                :href="site.facebook"
                target="_blank"
                rel="noopener"
              >Facebook</a>

              <a
                :href="site.instagram"
                target="_blank"
                rel="noopener"
              >Instagram</a>
            </dd>
          </div>
        </dl>

        <div class="actions">
          <a
            :href="site.whatsapp"
            class="btn btn--primary"
            target="_blank"
            rel="noopener"
          >{{ t('cta.book') }}</a>

          <a
            :href="site.maps"
            class="btn"
            target="_blank"
            rel="noopener"
          >{{ t('cta.maps') }}</a>
        </div>
      </div>

      <div class="map">
        <iframe
          :src="site.mapEmbed"
          :title="t('visit.mapTitle')"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        />

        <div class="glow" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.visit {
  background: var(--panel);
}

.inner {
  padding-block: 104px 120px;
  display: flex;
  flex-wrap: wrap;
  gap: 64px;
}

.info {
  flex: 1 1 360px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

dl {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 32px;
}

dt {
  margin-bottom: 8px;
  font-size: 13px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--amber-bright);
}

dd {
  margin: 0;
  color: var(--gold-bright);
}

dd a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}

.social {
  display: flex;
  flex-wrap: wrap;
  gap: 0 16px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.map {
  flex: 1 1 360px;
}

iframe {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  border: 0;
  filter: grayscale(0.4) brightness(0.85) contrast(1.05);
}

@media (max-width: 760px) {
  .inner {
    padding-block: 56px 64px;
    gap: 32px;
  }

  .info {
    flex-basis: 100%;
    gap: 24px;
  }

  dl {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px 16px;
  }

  .map {
    flex-basis: 100%;
  }

  iframe {
    aspect-ratio: 1 / 1;
  }
}
</style>
