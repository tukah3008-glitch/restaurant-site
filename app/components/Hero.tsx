import { images, restaurant } from "../data/site";
import { RestaurantImage } from "./RestaurantImage";
import { StarRating } from "./StarRating";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden">
      {/* Interiör — din bild, första intrycket */}
      <div className="absolute inset-0">
        <RestaurantImage
          src={images.interior}
          alt="Interiör på Habesha Restaurang & Kaffe i Jönköping — väggmålning, mesob och mysig atmosfär"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-charcoal/92 via-charcoal/70 to-charcoal/25 sm:via-charcoal/55 sm:to-transparent"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-charcoal/20"
          aria-hidden
        />
      </div>

      <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-5 pb-16 pt-32 sm:justify-center sm:pb-24 sm:pt-36">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-ivory/20 bg-ivory/10 px-4 py-1.5 text-sm font-medium text-ivory backdrop-blur-sm">
            <StarRating value={restaurant.rating} size="sm" />
            <span>
              {restaurant.rating} · {restaurant.reviewCount} recensioner
            </span>
            <span className="text-ivory/50">·</span>
            <span className="text-ivory/85">{restaurant.priceRange}</span>
          </p>

          <h1 className="font-display text-4xl leading-[1.08] font-semibold text-ivory sm:text-5xl lg:text-6xl">
            Habesha Restaurang & Kaffe
          </h1>
          <p className="mt-4 font-display text-xl text-gold sm:text-2xl">
            Etiopien & Eritrea vid Klostergatan 15
          </p>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ivory/85">
            {restaurant.tagline}. Upplev väggmålningar, mesob och vällagad mat i
            en lokal som gäster beskriver som mysig och unik.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#meny"
              className="rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-charcoal shadow-lg transition hover:bg-amber"
            >
              Meny & priser
            </a>
            <a
              href={`tel:${restaurant.phone}`}
              className="rounded-full border border-ivory/40 bg-ivory/10 px-8 py-3.5 text-sm font-semibold text-ivory backdrop-blur-sm transition hover:bg-ivory/20"
            >
              {restaurant.phoneDisplay}
            </a>
            <a
              href={restaurant.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-ivory/25 px-8 py-3.5 text-sm font-semibold text-ivory/90 transition hover:border-ivory/50"
            >
              Hitta hit
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ivory/75">
            {restaurant.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-gold" aria-hidden>
                  ✦
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
