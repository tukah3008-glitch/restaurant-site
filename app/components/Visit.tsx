import { restaurant } from "../data/site";

export function Visit() {
  return (
    <section id="besok" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta">
              Besök oss
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal sm:text-4xl">
              {restaurant.address}, {restaurant.city}
            </h2>
            <p className="mt-2 text-sm text-charcoal/60">
              {restaurant.addressNote}
            </p>
            <p className="mt-4 leading-relaxed text-charcoal/75">
              {restaurant.bookingNote}
            </p>

            <dl className="mt-8 space-y-5">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">
                  Telefon (Google)
                </dt>
                <dd className="mt-1">
                  <a
                    href={`tel:${restaurant.phone}`}
                    className="text-xl font-semibold text-burgundy hover:text-wine"
                  >
                    {restaurant.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">
                  Öppettider
                </dt>
                <dd className="mt-2">
                  <ul className="space-y-1.5 text-sm">
                    {restaurant.openingHours.map((row) => (
                      <li
                        key={row.days}
                        className={`flex justify-between gap-4 border-b border-sand/80 py-1.5 last:border-0 ${
                          "closed" in row && row.closed
                            ? "text-charcoal/45"
                            : ""
                        }`}
                      >
                        <span className="font-medium text-charcoal">
                          {row.days}
                        </span>
                        <span
                          className={
                            "closed" in row && row.closed
                              ? "italic"
                              : "text-charcoal/75"
                          }
                        >
                          {row.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs leading-relaxed text-charcoal/55">
                    {restaurant.hoursNote}
                  </p>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">
                  Prisnivå (Google)
                </dt>
                <dd className="mt-1">{restaurant.priceRange}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={restaurant.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-burgundy px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-wine"
              >
                Vägbeskrivningar
              </a>
              <a
                href={`tel:${restaurant.phone}`}
                className="rounded-full border border-charcoal/20 px-6 py-3 text-sm font-semibold transition hover:border-burgundy hover:text-burgundy"
              >
                Ring {restaurant.phoneDisplay}
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold text-charcoal">
              Bra att veta
            </h3>
            <ul className="mt-6 space-y-4">
              {restaurant.practical.map((item) => (
                <li
                  key={item.title}
                  className="rounded-xl border border-sand bg-ivory p-5"
                >
                  <p className="font-semibold text-burgundy">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal/70">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-6 overflow-hidden rounded-2xl border border-sand shadow-md">
              <iframe
                title="Habesha Restaurang på karta"
                src="https://maps.google.com/maps?q=Klostergatan+15+Jönköping+Habesha+Restaurang&output=embed"
                className="aspect-video w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
