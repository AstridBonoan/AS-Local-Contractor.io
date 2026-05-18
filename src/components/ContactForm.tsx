import { useState, type FormEvent, type ReactNode } from "react";
import { site } from "../config";
import { SectionHeading } from "./Services";

type FormState = "idle" | "sent";

export default function ContactForm() {
  const [status, setStatus] = useState<FormState>("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const phone = String(data.get("phone") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Estimate request from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\n\nProject details:\n${message}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-stone-200 bg-brand-50 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Get a free estimate"
              subtitle="Tell us about your project. We typically respond within a few hours during business days."
            />
            <div className="mt-6 space-y-3 rounded-2xl border border-brand-200 bg-white p-5">
              <p className="text-sm text-stone-600">
                Prefer to talk? That&apos;s the fastest way.
              </p>
              <a
                href={site.phoneHref}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 py-4 text-lg font-bold text-white shadow-sm transition hover:bg-brand-800"
              >
                Call {site.phone}
              </a>
              <p className="text-center text-xs text-stone-500">
                {site.hours} · {site.license}
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="space-y-4">
              <Field label="Your name" id="name" required>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className={inputClass}
                  placeholder="Jane Smith"
                />
              </Field>
              <Field label="Phone number" id="phone" required>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  className={inputClass}
                  placeholder="(555) 123-4567"
                />
              </Field>
              <Field label="What do you need help with?" id="message" required>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className={`${inputClass} resize-y min-h-[100px]`}
                  placeholder="Brief description — e.g. bathroom faucet leak, patch drywall in hallway..."
                />
              </Field>
            </div>
            <button
              type="submit"
              className="mt-5 w-full rounded-xl bg-brand-700 px-5 py-4 text-base font-semibold text-white transition hover:bg-brand-800 active:scale-[0.99]"
            >
              Send request
            </button>
            {status === "sent" && (
              <p className="mt-3 text-center text-sm text-brand-700" role="status">
                Opening your email app — or call us directly anytime.
              </p>
            )}
            <p className="mt-3 text-xs text-stone-500">
              Submitting opens your email client with your message pre-filled.
              No data is stored on this site.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "mt-1 w-full rounded-lg border border-stone-300 px-3 py-3 text-base text-stone-900 placeholder:text-stone-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20";

function Field({
  label,
  id,
  required,
  children,
}: {
  label: string;
  id: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label htmlFor={id} className="block text-sm font-medium text-stone-700">
      {label}
      {required && <span className="text-brand-600"> *</span>}
      {children}
    </label>
  );
}
