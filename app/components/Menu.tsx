import { menuCategories, menuHighlights, restaurant } from "../data/site";
import { RestaurantImage } from "./RestaurantImage";

export function Menu() {
  return (
    <section id="meny" className="scroll-mt-24 bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta">
            Meny & priser
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal sm:text-4xl">
            À la carte {restaurant.menuPriceSpan}
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/75">
            Priser enligt restaurangens meny. Google-gäster uppskattar nivån{" "}
            {restaurant.priceRange}. {restaurant.lunchNote}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {menuHighlights.map((item) => (
            <article
              key={item.name}
              className="card-lift overflow-hidden rounded-2xl border border-sand bg-cream shadow-sm"
            >
              <div className="relative aspect-[16/10]">
                <RestaurantImage
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-block rounded-full bg-burgundy/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-burgundy">
                    {item.tag}
                  </span>
                  <span className="shrink-0 font-display text-lg font-semibold text-burgundy">
                    {item.price}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-charcoal">
                  {item.name}
                </h3>
                <p className="mt-3 leading-relaxed text-charcoal/70">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 space-y-12">
          {menuCategories.map((category) => (
            <div key={category.title}>
              <h3 className="border-b border-sand pb-3 font-display text-2xl font-semibold text-charcoal">
                {category.title}
              </h3>
              <ul className="mt-6 divide-y divide-sand">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex flex-col gap-2 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold text-charcoal">{item.name}</p>
                        {"tag" in item && item.tag && (
                          <span className="rounded-full bg-forest/10 px-2 py-0.5 text-xs font-medium text-forest">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      {"description" in item && item.description && (
                        <p className="mt-1 text-sm leading-relaxed text-charcoal/65">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <p className="shrink-0 font-display text-lg font-semibold text-burgundy sm:text-right">
                      {item.price}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-charcoal/50">
          Meny och priser kan uppdateras — bekräfta gärna i restaurangen vid
          beställning.
        </p>
      </div>
    </section>
  );
}
