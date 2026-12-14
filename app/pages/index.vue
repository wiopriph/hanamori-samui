<script setup lang="ts">
import { site } from '~/data/site';
import menu from '~/data/menu.json';


type L = Record<string, string>;

const { t, locale } = useI18n({ useScope: 'local' });
const localePath = useLocalePath();
const tr = (v: L | null) => (v ? v[locale.value] ?? v.en : '');

const pageUrl = computed(() => site.url + localePath('/').replace(/\/$/, '') || site.url);
const ogImage = `${site.url}/og.jpg`;

// Canonical, hreflang alternates, og:url and og:locale come from useLocaleHead() in app.vue.
useSeoMeta({
  title: () => t('seo.title'),
  description: () => t('seo.description'),
  robots: 'index, follow, max-image-preview:large',
  ogType: 'restaurant.restaurant',
  ogSiteName: site.name,
  ogTitle: () => t('seo.title'),
  ogDescription: () => t('seo.description'),
  ogImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: () => t('seo.ogAlt'),
  twitterCard: 'summary_large_image',
  twitterTitle: () => t('seo.title'),
  twitterDescription: () => t('seo.description'),
  twitterImage: ogImage,
});

// schema.org: the restaurant with its full menu, in the page language.
const jsonLd = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  '@id': `${site.url}/#restaurant`,
  name: site.name,
  alternateName: `${site.name} — ${site.tagline}`,
  description: t('seo.description'),
  url: pageUrl.value,
  inLanguage: locale.value,
  image: [ogImage, `${site.url}/images/hero.webp`, `${site.url}/images/sashimi-ice.webp`, `${site.url}/images/facade.webp`],
  logo: `${site.url}/icon-512.png`,
  servesCuisine: ['Japanese', 'Sushi'],
  priceRange: site.priceRange,
  currenciesAccepted: 'THB',
  telephone: site.phoneIntl,
  acceptsReservations: true,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: 'Koh Samui',
    addressRegion: 'Surat Thani',
    postalCode: '84320',
    addressCountry: site.address.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: site.hours.opens,
    closes: site.hours.closes,
  }],
  hasMap: site.maps,
  sameAs: [site.instagram, site.facebook],
  hasMenu: {
    '@type': 'Menu',
    url: `${pageUrl.value}#menu`,
    inLanguage: locale.value,
    hasMenuSection: menu.categories.map(c => ({
      '@type': 'MenuSection',
      name: tr(c.title),
      hasMenuItem: c.items.map(i => ({
        '@type': 'MenuItem',
        name: i.name,
        description: tr(i.desc),
        offers: { '@type': 'Offer', price: i.price, priceCurrency: menu.currency },
      })),
    })),
  },
}));

useHead({
  script: [{ type: 'application/ld+json', innerHTML: () => JSON.stringify(jsonLd.value) }],
});
</script>

<i18n lang="json">
{
  "en": {
    "seo": {
      "title": "Hanamori — Japanese Restaurant in Bophut, Koh Samui",
      "description": "Sushi, sashimi, rolls and hot Japanese dishes at a dark-wood counter in Bophut, Koh Samui. Open daily 12:00–23:00. See the menu and book on WhatsApp.",
      "ogAlt": "Chefs at the wooden counter of Hanamori, Koh Samui"
    }
  },
  "th": {
    "seo": {
      "title": "Hanamori — ร้านอาหารญี่ปุ่นที่บ่อผุด เกาะสมุย",
      "description": "ซูชิ ซาชิมิ โรล และอาหารญี่ปุ่นจานร้อน ที่เคาน์เตอร์ไม้ในบ่อผุด เกาะสมุย เปิดทุกวัน 12:00–23:00 ดูเมนูและจองโต๊ะทาง WhatsApp",
      "ogAlt": "เชฟที่เคาน์เตอร์ไม้ของร้าน Hanamori เกาะสมุย"
    }
  },
  "ru": {
    "seo": {
      "title": "Hanamori — японский ресторан в Бопуте, Самуи",
      "description": "Суши, сашими, роллы и горячие японские блюда за деревянной стойкой в Бопуте, Самуи. Открыто каждый день с 12:00 до 23:00. Меню и бронь в WhatsApp.",
      "ogAlt": "Повара за деревянной стойкой ресторана Hanamori на Самуи"
    }
  }
}
</i18n>

<template>
  <div>
    <SiteHero />

    <main>
      <AboutSection />

      <MenuSection />

      <GallerySection />

      <VisitSection />
    </main>

    <SiteFooter />

    <MobileBar />
  </div>
</template>
