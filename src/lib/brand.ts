/**
 * Laid by Liyah — single source of truth for business info.
 * Everything here comes straight from the pitch deck. Liyah can edit this one
 * file to update contact details, hours, and policies across the whole site.
 */

export const brand = {
  name: "Laid by Liyah",
  shortName: "LBL",
  stylist: "Khaliyah R.",
  stylistFirst: "Liyah",
  tagline: "Hey Love",
  city: "San Antonio, Texas",
  zip: "78251",
  location: "San Antonio, Texas 78251",

  bio: "Hey, I'm Liyah — the stylist behind Laid by Liyah, based in San Antonio. I am a home-based hairstylist who also offers travel appointments within the city. I specialize in clean, neat, and long-lasting protective styles while prioritizing the health of your natural hair. My goal is to provide a comfortable, luxury experience where every client feels confident, cared for, and satisfied with their service.",

  deposit: 25, // USD, non-refundable, applied toward total service cost

  contact: {
    phone: "726-248-6413",
    phoneE164: "+17262486413",
    email: "1khaliyah.reeves@gmail.com",
    instagram: "laid._by_.liyah",
    instagramUrl: "https://instagram.com/laid._by_.liyah",
  },

  hours: [
    { days: "Mon – Fri", time: "9:45 AM – 1:30 PM", note: null },
    { days: "Saturday", time: "10:00 AM – 1:30 PM", note: "3% off" },
    { days: "Sunday", time: "Times may vary", note: null },
  ],

  hoursNote:
    "For any appointment scheduled and approved outside normal hours, there is an additional fee.",

  // Payment methods advertised in the deck
  payments: [
    "Zelle",
    "Stripe",
    "PayPal / Apple Pay",
    "Tap to Pay",
    "Cash App",
    "Credit Card",
  ],

  // Booking policies (deck pages 4–6)
  policies: [
    {
      title: "Booking",
      body: "All appointments must be booked at least 24 hours in advance. Bookings are cancelled if the deposit has not been received or discussed. Walk-ins are not accepted unless stated otherwise.",
    },
    {
      title: "Deposit",
      body: "A non-refundable $25 deposit is required to schedule and secure your booking. The deposit is applied toward your total service cost.",
    },
    {
      title: "Reschedule",
      body: "You may reschedule up to 72 hours before your scheduled time without losing your appointment. A $15 rescheduling fee is required.",
    },
    {
      title: "Cancellation & No-Shows",
      body: "Cancellations made less than 72 hours before your appointment are charged 50% of the service. No-shows are charged 100% of the service fee. Please respect my time!",
    },
    {
      title: "Grace Period & Late Fee",
      body: "Clients get a 15-minute grace period. 15+ minutes late adds a $15 late fee; 30+ minutes late may need to reschedule. Please don't arrive more than 5 minutes early.",
    },
    {
      title: "Health",
      body: "If you are feeling unwell or have any contagious condition, please contact me immediately to reschedule. Please be thoughtful!",
    },
  ],

  // "IMPORTANT" prep notes (deck page 6)
  prep: [
    {
      title: "Natural Hair Prep",
      body: "Your natural hair must be washed and blown out (it doesn't have to be straight!), detangled, and ready for braiding or styling.",
    },
    {
      title: "Extensions Prep",
      body: "All bundles and wigs need to be washed, detangled, fully dried, and ready for installation at the appointment time, or dropped off prior.",
    },
    {
      title: "Braiding Hair",
      body: 'Braiding hair must be 52"–58". I do not work with 72" hair — it over-tangles and wastes the hair. It will be sent back to the store.',
    },
    {
      title: "Photos & Videos",
      body: "All clients are required to have photos/videos taken. Please let me know if you'd prefer to cover your face.",
    },
  ],

  travel:
    "Travel is provided within San Antonio, Texas — stress-free, with a fee depending on your location. Provided hair is also an option with a fee, as long as you let me know prior to your appointment.",
} as const;

export type Brand = typeof brand;
