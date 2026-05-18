import { SectionHeading } from "./Services";

const reviews = [
  {
    name: "Maria G.",
    location: "Riverside, CA",
    text: "Called in the morning about a leaky faucet — fixed same day. Fair price and very professional.",
    rating: 5,
  },
  {
    name: "James T.",
    location: "Corona, CA",
    text: "Had several small jobs on my list. They knocked them all out in one visit. Will definitely use again.",
    rating: 5,
  },
  {
    name: "Linda P.",
    location: "Moreno Valley, CA",
    text: "Honest estimate, showed up on time, and cleaned up after. Exactly what you want from a local contractor.",
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Reviews"
          title="Neighbors trust us"
          subtitle="Real feedback from homeowners in our service area."
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <li
              key={review.name}
              className="flex flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
            >
              <Stars count={review.rating} />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-stone-700">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <footer className="mt-4 border-t border-stone-100 pt-4">
                <p className="font-semibold text-stone-900">{review.name}</p>
                <p className="text-xs text-stone-500">{review.location}</p>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="h-4 w-4 text-accent-500"
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}
