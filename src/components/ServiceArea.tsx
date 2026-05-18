import { site } from "../config";
import { SectionHeading } from "./Services";

export default function ServiceArea() {
  return (
    <section
      id="area"
      className="scroll-mt-20 border-y border-stone-200 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Service area"
          title={`Proudly serving ${site.serviceAreaLabel}`}
          subtitle="We're local — fast arrival times and familiar with homes in your neighborhood."
        />
        <ul className="mt-8 flex flex-wrap gap-2">
          {site.cities.map((city) => (
            <li
              key={city}
              className="rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-sm font-medium text-brand-800"
            >
              {city}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-stone-500">
          Not sure if we cover your address?{" "}
          <a
            href={site.phoneHref}
            className="font-semibold text-brand-700 underline-offset-2 hover:underline"
          >
            Call {site.phone}
          </a>{" "}
          — we&apos;ll let you know in under a minute.
        </p>
      </div>
    </section>
  );
}
