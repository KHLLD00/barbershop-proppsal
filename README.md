# Zero Gap Barbers

Portfolio and booking site for a barber. Next.js (App Router) and Tailwind CSS, no backend.
Booking builds a pre-filled WhatsApp message.

## Change the client details

Everything client-specific is in `lib/config.ts`: shop name, address, hours, WhatsApp number,
services and prices, time slots, gallery cuts and reviews.

- WhatsApp number: international format, digits only (`2348012345678`).
- Gallery photos: put files in `public/` and set `src` on each cut. Cuts without `src` show placeholder art.

## Run

```bash
npm install
npm run dev
```
