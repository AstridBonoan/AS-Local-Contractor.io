import { site } from "../config";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-stone-200 bg-stone-900 py-8 text-stone-300">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-white">{site.businessName}</p>
            <p className="mt-1 text-sm">{site.license}</p>
            <p className="mt-1 text-sm">{site.serviceAreaLabel}</p>
          </div>
          <nav className="flex flex-wrap gap-4 text-sm">
            <a href="#services" className="hover:text-white">
              Services
            </a>
            <a href="#area" className="hover:text-white">
              Service Area
            </a>
            <a href="#reviews" className="hover:text-white">
              Reviews
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
            <a href={site.phoneHref} className="font-semibold text-accent-500 hover:text-accent-400">
              {site.phone}
            </a>
          </nav>
        </div>
        <p className="mt-6 text-center text-xs text-stone-500 sm:text-left">
          © {year} {site.businessName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
