// Single source of truth for contacts. Change here, not in components.
export const site = {
  // Production origin, no trailing slash. Used for canonical/hreflang, Open Graph and JSON-LD.
  url: 'https://hanamorisamui.com',
  name: 'Hanamori',
  tagline: 'House of Japanese Flavors',
  phoneDisplay: '098 321 6737',
  phoneIntl: '+66983216737',
  // TODO(Ben): confirm WhatsApp is on the same number.
  whatsapp: 'https://wa.me/66983216737',
  instagram: 'https://www.instagram.com/hanamorisamui',
  facebook: 'https://www.facebook.com/profile.php?id=61592896061830',
  maps: 'https://www.google.com/maps/place/Hanamorisamui/data=!4m2!3m1!1s0x0:0x2a77b3a30f740865',
  mapEmbed: 'https://www.google.com/maps?q=Hanamorisamui%20Koh%20Samui&output=embed',
  // TODO(Ben): confirm house number (Google shows "32 1 ม.4").
  address: { street: '32/1 Moo 4, Bo Phut', city: 'Koh Samui, Surat Thani 84320', country: 'TH' },
  geo: { lat: 9.5588143, lng: 100.0580871 },
  hours: { opens: '12:00', closes: '23:00' },
  // Rough band for schema.org; menu items run ฿180–฿1200.
  priceRange: '฿฿',
};
