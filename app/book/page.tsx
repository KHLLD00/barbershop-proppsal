import type { Metadata } from "next";
import { Suspense } from "react";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book a cut",
  description: "Choose a service, date and time, then send the request to the barber on WhatsApp.",
};

export default function BookPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <h1 className="display text-6xl sm:text-8xl">Book a cut</h1>
      <p className="mt-6 mb-14 max-w-md text-lg text-steel">
        Choose a service and a time. We open WhatsApp with your request written out, you send it, and the barber confirms.
      </p>
      <Suspense fallback={null}>
        <BookingForm />
      </Suspense>
    </section>
  );
}
