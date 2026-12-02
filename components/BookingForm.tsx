"use client";

import { useSearchParams } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { formatNaira, services, shop, slots } from "@/lib/config";

const phonePattern = /^(\+?234|0)\d{10}$/;

const toDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};

const toIso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const addDays = (d: Date, days: number) => {
  const next = new Date(d);
  next.setDate(next.getDate() + days);
  return next;
};

const noopSubscribe = () => () => {};

const formatDate = (iso: string) =>
  toDate(iso).toLocaleDateString("en-NG", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

const formatTime = (t: string) => {
  const hour = Number(t.slice(0, 2));
  return `${hour % 12 || 12}:${t.slice(3)} ${hour < 12 ? "am" : "pm"}`;
};

const slotsFor = (iso: string, today: string) => {
  const list = toDate(iso).getDay() === 0 ? slots.sunday : slots.weekday;
  if (iso !== today) return list;
  const now = new Date();
  const cutoff = now.getHours() * 60 + now.getMinutes() + 30;
  return list.filter((t) => Number(t.slice(0, 2)) * 60 > cutoff);
};

const inputClass =
  "w-full rounded-sm border border-white/20 bg-ink-2 px-4 py-3 text-lather placeholder:text-steel [color-scheme:dark]";

export default function BookingForm() {
  const params = useSearchParams();
  const requested = params.get("service");

  const [serviceId, setServiceId] = useState(
    services.some((s) => s.id === requested) ? (requested as string) : services[0].id,
  );
  // Empty on the server so the prerendered page never holds a stale "today".
  const today = useSyncExternalStore(noopSubscribe, () => toIso(new Date()), () => "");
  const lastDay = today ? toIso(addDays(toDate(today), 30)) : "";
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sentUrl, setSentUrl] = useState("");

  const service = services.find((s) => s.id === serviceId) ?? services[0];
  const available = date ? slotsFor(date, today) : [];

  const clearError = (field: string) => setErrors((prev) => ({ ...prev, [field]: "" }));

  const onDateChange = (value: string) => {
    setDate(value);
    clearError("date");
    if (value && !slotsFor(value, today).includes(time)) setTime("");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!date) next.date = "Pick a date.";
    else if (available.length === 0) next.date = "No slots left that day. Pick another date.";
    if (date && !time && available.length > 0) next.time = "Pick a time.";
    if (!name.trim()) next.name = "Enter your name.";
    if (!phonePattern.test(phone.replace(/[\s-]/g, ""))) next.phone = "Enter a Nigerian number, like 0801 234 5678.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const lines = [
      `Hello ${shop.barber.split(" ")[0]}, I'd like to book a cut.`,
      "",
      `Service: ${service.name} (${formatNaira(service.price)}, ${service.minutes} min)`,
      `Date: ${formatDate(date)}`,
      `Time: ${formatTime(time)}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
    ];
    if (note.trim()) lines.push(`Note: ${note.trim()}`);

    const url = `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    setSentUrl(url);
    window.open(url, "_blank", "noopener");
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-12">
      <fieldset>
        <legend className="display text-4xl">Service</legend>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {services.map((s) => (
            <label key={s.id} className="block cursor-pointer">
              <input
                type="radio"
                name="service"
                value={s.id}
                checked={serviceId === s.id}
                onChange={() => setServiceId(s.id)}
                className="peer sr-only"
              />
              <span className="flex items-baseline justify-between gap-4 rounded-sm border border-white/20 px-4 py-3 transition-colors hover:border-lather peer-checked:border-blue peer-checked:bg-blue/10 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue">
                <span>
                  <span className="block font-semibold">{s.name}</span>
                  <span className="text-sm text-steel">{s.minutes} min</span>
                </span>
                <span className="font-semibold tabular-nums">{formatNaira(s.price)}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="display text-4xl">Date and time</legend>
        <div className="mt-5 max-w-xs">
          <label htmlFor="date" className="mb-2 block text-steel">Date</label>
          <input
            id="date"
            type="date"
            value={date}
            min={today}
            max={lastDay}
            onChange={(e) => onDateChange(e.target.value)}
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? "date-error" : undefined}
            className={inputClass}
          />
          {errors.date && <p id="date-error" className="mt-2 text-sm text-[#ff9b8a]">{errors.date}</p>}
        </div>

        {date && available.length > 0 && (
          <div className="mt-6">
            <p className="mb-2 text-steel">Time</p>
            <div role="radiogroup" aria-label="Time" className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
              {available.map((t) => (
                <label key={t} className="block cursor-pointer">
                  <input
                    type="radio"
                    name="time"
                    value={t}
                    checked={time === t}
                    onChange={() => {
                      setTime(t);
                      clearError("time");
                    }}
                    className="peer sr-only"
                  />
                  <span className="block rounded-sm border border-white/20 py-3 text-center tabular-nums transition-colors hover:border-lather peer-checked:border-blue peer-checked:bg-blue peer-checked:font-semibold peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue">
                    {formatTime(t)}
                  </span>
                </label>
              ))}
            </div>
            {errors.time && <p className="mt-2 text-sm text-[#ff9b8a]">{errors.time}</p>}
          </div>
        )}
        {date && available.length === 0 && !errors.date && (
          <p className="mt-4 text-steel">No slots left that day. Pick another date.</p>
        )}
      </fieldset>

      <fieldset>
        <legend className="display text-4xl">Your details</legend>
        <div className="mt-5 grid max-w-xl gap-5">
          <div>
            <label htmlFor="name" className="mb-2 block text-steel">Name</label>
            <input
              id="name"
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                clearError("name");
              }}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={inputClass}
            />
            {errors.name && <p id="name-error" className="mt-2 text-sm text-[#ff9b8a]">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="phone" className="mb-2 block text-steel">Phone number</label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="0801 234 5678"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                clearError("phone");
              }}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className={inputClass}
            />
            {errors.phone && <p id="phone-error" className="mt-2 text-sm text-[#ff9b8a]">{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="note" className="mb-2 block text-steel">Note (optional)</label>
            <textarea
              id="note"
              rows={3}
              placeholder="Reference photo, hair length, anything he should know"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </fieldset>

      <div>
        <button type="submit" className="rounded-sm bg-blue px-8 py-4 text-lg font-semibold text-ink transition-colors hover:bg-lather">
          Send on WhatsApp
        </button>
        <p className="mt-3 max-w-md text-sm text-steel">
          This opens WhatsApp with your request ready to send. {shop.barber.split(" ")[0]} replies to confirm the slot.
        </p>
        {sentUrl && (
          <p role="status" className="mt-4">
            WhatsApp didn&apos;t open?{" "}
            <a href={sentUrl} target="_blank" rel="noopener" className="text-blue underline underline-offset-4">
              Open it here
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
