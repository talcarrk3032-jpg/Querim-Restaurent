// Facts about the shack. Everything here comes from its Google Maps listing,
// its printed menu cover, or the owner's instructions — see README "Sources".
export const site = {
  // Exactly as written on Google Maps.
  name: 'Ajoba Gods Gift Shack',
  short: 'Ajoba',
  tagline: 'Beach shack on Querim (Keri) beach, North Goa',
  // From the printed menu cover.
  whatsapp: '918411820663',
  whatsappDisplay: '+91 84118 20663',
  phone: '+917499548363',
  phoneDisplay: '+91 74995 48363',
  instagram: 'ajoba_god_gift',
  address: {
    plusCode: 'PM5V+3C5',
    locality: 'Querim',
    region: 'Goa',
    postalCode: '403524',
    country: 'IN',
    line: 'PM5V+3C5, Querim (Keri) beach, Pernem, Goa 403524',
  },
  geo: { lat: 15.7076343, lng: 73.6936133 },
  // Owner's hours: every day, 8 AM to 11 PM.
  hours: { open: '08:00', close: '23:00', openMin: 8 * 60, closeMin: 23 * 60, label: '8 AM – 11 PM, every day' },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ajoba%20Gods%20Gift%20Shack&query_place_id=ChIJ_wAG9c7vvzsR2hPaiETgSJk',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=15.7076343,73.6936133&destination_place_id=ChIJ_wAG9c7vvzsR2hPaiETgSJk',
  reviewsUrl: 'https://search.google.com/local/reviews?placeid=ChIJ_wAG9c7vvzsR2hPaiETgSJk',
  // The owner's own Google Maps link for leaving a review — keep it exactly as given.
  writeReviewUrl: 'https://maps.app.goo.gl/hXNUmD89J6Pdm2M2A',
  // Google rating when the site was built (7 Dec 2026). Update it now and then.
  rating: 4.7,
  ratingCount: 48,
};

export const wa = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
