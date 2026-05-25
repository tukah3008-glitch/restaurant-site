import { navLinks, restaurant } from "../data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sand bg-ivory py-12">
      <div className="pattern-border mb-8" aria-hidden />
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-display text-xl font-semibold text-burgundy">
              {restaurant.name}
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              {restaurant.address}, {restaurant.city}
            </p>
            <p className="mt-2">
              <a
                href={`tel:${restaurant.phone}`}
                className="text-sm font-medium text-burgundy hover:text-wine"
              >
                {restaurant.phoneDisplay}
              </a>
            </p>
          </div>
          <nav aria-label="Sidfot">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-charcoal/70 transition hover:text-burgundy"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-10 border-t border-sand pt-6 text-center text-xs text-charcoal/45">
          © {year} {restaurant.name}. Alla rättigheter förbehållna.
        </p>
      </div>
    </footer>
  );
}
