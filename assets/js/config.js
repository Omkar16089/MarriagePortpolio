/*
  CLIENT CUSTOMIZATION FILE
  1) Replace the sample names, date, venue, map link and WhatsApp number.
  2) Add event entries if needed.
  3) Put photos inside assets/images/ and list their filenames in gallery below.
*/
const WEDDING = {
  couple: {
    firstName: "Purva",
    secondName: "Sachin"
  },
  date: "2026-12-18T19:00:00+05:30", // ISO format: YYYY-MM-DDTHH:mm:ss+05:30
  dateLabel: "Sunday, 18 December 2026",
  timeLabel: "7:00 PM onwards",
  venue: {
    name: "The Grand Lawn",
    address: "Ram Lila Lawn, Jalna, Maharashtra",
    city: "Jalna",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=The+Grand+Lawn+Pune"
  },
  // Use country code + number, without +, spaces or dashes. Example: 919876543210
  whatsappNumber: "919876543210",
  events: [
    { name: "Haldi Ceremony", date: "18 December 2026", time: "10:00 AM", note: "A morning of colour, smiles and blessings.", icon: "✿" },
    { name: "Wedding Ceremony", date: "18 December 2026", time: "7:00 PM onwards", note: "Join us as we begin our forever.", icon: "♡" }
  ],
  // Replace these sample filenames with your real photos.
  // Keep images in assets/images/. Example: "couple-01.jpg"
  gallery: [
    "photo-01.jpg",
    "photo-02.jpg",
    "photo-03.jpg",
    "photo-04.jpg",
    "photo-05.jpg",
    "photo-06.jpg"
  ]
};
