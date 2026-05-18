const services = [
  {
    title: "General Repairs",
    description:
      "Drywall patches, doors, trim, fixtures, and the small fixes that keep your home running smoothly.",
    icon: "🔧",
  },
  {
    title: "Plumbing & Fixtures",
    description:
      "Leaky faucets, running toilets, garbage disposals, and minor plumbing repairs.",
    icon: "🚿",
  },
  {
    title: "Electrical (Minor)",
    description:
      "Outlets, switches, ceiling fans, and lighting updates — no major panel work.",
    icon: "💡",
  },
  {
    title: "Painting & Touch-ups",
    description:
      "Interior rooms, accent walls, and exterior touch-ups for curb appeal.",
    icon: "🎨",
  },
  {
    title: "Carpentry & Shelving",
    description:
      "Custom shelving, closet organizers, baseboards, and built-in improvements.",
    icon: "🪚",
  },
  {
    title: "Seasonal Maintenance",
    description:
      "Gutter cleaning, weather sealing, deck checks, and preventative upkeep.",
    icon: "🏠",
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="What we do"
          title="Home services, done right"
          subtitle="One trusted local team for the jobs on your list — no runaround, no surprises."
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.title}
              className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
            >
              <span className="text-2xl" aria-hidden>
                {service.icon}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-brand-800">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
        {eyebrow}
      </p>
      <h2 className="mt-1 text-2xl font-bold text-stone-900 sm:text-3xl">
        {title}
      </h2>
      <p className="mt-2 text-base text-stone-600">{subtitle}</p>
    </div>
  );
}
