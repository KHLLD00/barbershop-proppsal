// Everything client-specific lives here. Swap these values when the real details arrive.

export const shop = {
  name: "Zero Gap Barbers",
  tagline: "Skin fades and clean beards in Wuse 2, Abuja.",
  barber: "Tunde Bello",
  address: "Plot 14, Adetokunbo Ademola Crescent, Wuse 2, Abuja",
  mapsUrl: "https://maps.google.com/?q=Wuse+2+Abuja",
  whatsapp: "2348012345678",
  phoneDisplay: "0801 234 5678",
  instagram: "zerogapbarbers",
  hours: [
    { days: "Monday to Saturday", time: "9:00 am to 8:00 pm" },
    { days: "Sunday", time: "1:00 pm to 6:00 pm" },
  ],
};

export type Service = {
  id: string;
  name: string;
  note: string;
  price: number;
  minutes: number;
};

export const services: Service[] = [
  { id: "skin-fade", name: "Skin fade", note: "Zero to the skin, blended up to your length on top.", price: 5000, minutes: 45 },
  { id: "classic-cut", name: "Classic cut", note: "Scissor and clipper work, finished with a sharp neckline.", price: 3500, minutes: 30 },
  { id: "cut-and-beard", name: "Cut and beard", note: "Any cut plus a full beard shape-up.", price: 6500, minutes: 60 },
  { id: "beard-trim", name: "Beard trim and shape", note: "Cheek line, neckline and length set to suit your face.", price: 2500, minutes: 20 },
  { id: "line-up", name: "Line-up", note: "Edges and hairline cleaned up. No cut.", price: 1500, minutes: 15 },
  { id: "hot-towel-shave", name: "Hot towel shave", note: "Straight razor, hot towel, aftershave balm.", price: 4000, minutes: 30 },
  { id: "kids-cut", name: "Kids cut", note: "Under 12. Patient, quick and school-ready.", price: 2500, minutes: 25 },
];

export const cutCategories = ["Fades", "Tapers", "Beards", "Kids"] as const;
export type CutCategory = (typeof cutCategories)[number];

// Add `src` (a path under /public) to each cut once the real photos arrive.
export const cuts: { id: string; name: string; category: CutCategory; src?: string }[] = [
  { id: "c1", name: "Low skin fade, textured top", category: "Fades" },
  { id: "c2", name: "High skin fade, sharp part", category: "Fades" },
  { id: "c3", name: "Mid fade with line-up", category: "Fades" },
  { id: "c4", name: "Classic taper, side parting", category: "Tapers" },
  { id: "c5", name: "Taper with low-cut afro", category: "Tapers" },
  { id: "c6", name: "Full beard, sharp cheek line", category: "Beards" },
  { id: "c7", name: "Short boxed beard", category: "Beards" },
  { id: "c8", name: "Kids low fade", category: "Kids" },
];

export const reviews = [
  { name: "Chinedu O.", text: "I drive in from Gwarimpa every two weeks. The fade is never uneven and he finishes on time." },
  { name: "Ibrahim M.", text: "Booked on WhatsApp at 8am, sat down at 10. No waiting around, no surprises on the price." },
  { name: "Femi A.", text: "My son used to cry at the barber. He asks to come here now." },
];

// Hourly slots. Sunday opens later, so it gets its own range.
export const slots = {
  weekday: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"],
  sunday: ["13:00", "14:00", "15:00", "16:00", "17:00"],
};

export const formatNaira = (amount: number) => `₦${amount.toLocaleString("en-NG")}`;
