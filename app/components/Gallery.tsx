import { gallery } from "../data/site";
import { RestaurantImage } from "./RestaurantImage";

export function Gallery() {
  return (
    <section id="galleri" className="scroll-mt-24 bg-cream py-20 sm:py-28">
      <div className="pattern-border" aria-hidden />
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta">
            Galleri
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal sm:text-4xl">
            Mat & smaker
          </h2>
          <p className="mt-4 text-charcoal/75">
            Varje bild är unik — från injera och wot till kaffe och förrätter.
            Interiören ser du i välkomstsektionen ovan.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, i) => (
            <figure
              key={item.src}
              className={`card-lift group overflow-hidden rounded-2xl border border-sand bg-ivory ${
                i === 0 ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div
                className={`relative overflow-hidden ${
                  i === 0 ? "aspect-[2/1]" : "aspect-[4/3]"
                }`}
              >
                <RestaurantImage
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={
                    i === 0
                      ? "(max-width: 1024px) 100vw, 66vw"
                      : "(max-width: 768px) 50vw, 33vw"
                  }
                  className="transition duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-4 py-3 text-sm font-medium text-charcoal">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
