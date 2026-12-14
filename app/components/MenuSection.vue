<script setup lang="ts">
import menu from '~/data/menu.json';
import { photo, type ImageName } from '~/data/images';


type L = Record<string, string>;

const { t, locale } = useI18n({ useScope: 'local' });
const tr = (v: L | null) => (v ? v[locale.value] ?? v.en : '');

const signature: { img: ImageName, key: string }[] = [
  { img: 'sashimi-ice', key: 'sashimi' },
  { img: 'steak', key: 'steak' },
  { img: 'grilled-salmon', key: 'salmon' },
];

// Sticky category tabs: highlight the category in view and keep its tab visible.
const active = ref(menu.categories[0]!.id);
const tabs = ref<HTMLElement | null>(null);
const cats = ref<HTMLElement | null>(null);

let observer: IntersectionObserver | undefined;

watch(active, (id) => {
  const bar = tabs.value;
  const tab = bar?.querySelector<HTMLElement>(`[data-tab="${id}"]`);

  if (!bar || !tab || bar.scrollWidth <= bar.clientWidth) return;

  bar.scrollTo({ left: tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
});

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) active.value = e.target.id;
    },
    // A thin band just under the sticky tabs decides which category is "current".
    { rootMargin: '-90px 0px -70% 0px' },
  );

  cats.value?.querySelectorAll('.cat').forEach(el => observer!.observe(el));
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<i18n lang="json">
{
  "en": {
    "menu": {
      "eyebrow": "Menu",
      "title": "From the kitchen"
    },
    "signature": {
      "sashimi": "Sashimi on ice",
      "steak": "Grilled beef steak",
      "salmon": "Grilled salmon"
    }
  },
  "th": {
    "menu": {
      "eyebrow": "เมนู",
      "title": "จากครัวของเรา"
    },
    "signature": {
      "sashimi": "ซาชิมิบนน้ำแข็ง",
      "steak": "สเต๊กเนื้อย่าง",
      "salmon": "แซลมอนย่าง"
    }
  },
  "ru": {
    "menu": {
      "eyebrow": "Меню",
      "title": "Наша кухня"
    },
    "signature": {
      "sashimi": "Сашими на льду",
      "steak": "Стейк из говядины на гриле",
      "salmon": "Лосось на гриле"
    }
  }
}
</i18n>

<template>
  <section
    id="menu"
    class="menu"
  >
    <SectionDivider />

    <div class="wrap inner">
      <div class="heading">
        <div
          class="eyebrow"
          v-text="t('menu.eyebrow')"
        />

        <h2
          class="title"
          v-text="t('menu.title')"
        />
      </div>

      <div class="signature">
        <figure
          v-for="s in signature"
          :key="s.key"
        >
          <img
            v-bind="photo(s.img)"
            sizes="(max-width: 760px) 78vw, 340px"
            :alt="t(`signature.${s.key}`)"
            loading="lazy"
            decoding="async"
          >

          <figcaption v-text="t(`signature.${s.key}`)" />
        </figure>
      </div>

      <nav
        ref="tabs"
        class="tabs"
        :aria-label="t('menu.eyebrow')"
      >
        <a
          v-for="c in menu.categories"
          :key="c.id"
          :href="`#${c.id}`"
          :data-tab="c.id"
          :class="{ active: active === c.id }"
          :aria-current="active === c.id ? 'true' : undefined"
          v-text="tr(c.title)"
        />
      </nav>

      <div
        ref="cats"
        class="cats"
      >
        <div
          v-for="c in menu.categories"
          :id="c.id"
          :key="c.id"
          class="cat"
        >
          <h3>
            {{ tr(c.title) }}
            <span
              v-if="c.note"
              v-text="tr(c.note)"
            />
          </h3>

          <ul>
            <li
              v-for="i in c.items"
              :key="i.name"
            >
              <div class="what">
                <div
                  class="name"
                  v-text="i.name"
                />

                <div
                  class="desc"
                  v-text="tr(i.desc)"
                />
              </div>

              <div
                class="dots"
                aria-hidden="true"
              />

              <div
                class="price"
                v-text="`฿ ${i.price}`"
              />
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.menu {
  background: var(--panel);
}

.inner {
  padding-block: 104px 120px;
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.signature {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

figure {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

figure img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

figcaption {
  font-family: var(--serif);
  font-size: 26px;
  line-height: 1.2;
  color: var(--gold-bright);
}

.tabs {
  position: sticky;
  top: 0;
  z-index: 5;
  display: flex;
  gap: 8px;
  margin-inline: calc(var(--pad) * -1);
  padding: 12px var(--pad);
  background: var(--panel);
  border-bottom: 1px solid var(--line);
  font-size: 13px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  overflow-x: auto;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}

.tabs::-webkit-scrollbar {
  display: none;
}

.tabs a {
  flex: none;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 18px;
  border: 1px solid var(--line-strong);
  white-space: nowrap;
}

.tabs a.active {
  border-color: var(--amber);
  color: var(--amber-bright);
}

.cats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 56px 72px;
}

.cat {
  scroll-margin-top: 92px;
}

h3 {
  margin-bottom: 8px;
  font-family: var(--serif);
  font-weight: 500;
  font-size: 30px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--amber-bright);
}

h3 span {
  display: block;
  margin-top: 4px;
  font-family: var(--sans);
  font-size: 13px;
  letter-spacing: 0.12em;
  color: var(--muted);
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

li {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 16px 0;
  border-bottom: 1px solid var(--line);
}

.name {
  color: var(--gold-bright);
  font-weight: 500;
}

.desc {
  font-size: 14px;
  color: var(--muted);
}

.dots {
  flex: 1;
  min-width: 24px;
  border-bottom: 1px dotted #5a4532;
}

.price {
  color: var(--gold-bright);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

@media (max-width: 760px) {
  .inner {
    padding-block: 56px 64px;
    gap: 32px;
  }
  /* Signature dishes become a swipeable strip that bleeds to the screen edge. */
  .signature {
    display: flex;
    gap: 12px;
    margin-inline: calc(var(--pad) * -1);
    padding-inline: var(--pad);
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-padding-inline: var(--pad);
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .signature::-webkit-scrollbar {
    display: none;
  }

  figure {
    flex: 0 0 78%;
    gap: 12px;
    scroll-snap-align: start;
  }

  figcaption {
    font-size: 22px;
  }

  .cats {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  h3 {
    font-size: 26px;
  }

  li {
    padding: 14px 0;
  }

  .what {
    flex: 1;
    min-width: 0;
  }

  .dots {
    display: none;
  }
}
</style>
