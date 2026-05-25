import { images } from "../data/site";
import { RestaurantImage } from "./RestaurantImage";

export function About() {
  return (
    <section id="om-oss" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-sand shadow-xl">
              <RestaurantImage
                src={images.spices}
                alt="Kryddor och aromer i etiopiskt och eritreanskt kök"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden w-44 overflow-hidden rounded-xl border-4 border-ivory shadow-xl sm:block">
              <div className="relative aspect-[4/3]">
                <RestaurantImage
                  src={images.platter}
                  alt="Färgglad tallrik med tillbehör"
                  fill
                  sizes="176px"
                />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta">
              Om Habesha
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal sm:text-4xl">
              En unik upplevelse i Jönköping
            </h2>
            <p className="mt-6 leading-relaxed text-charcoal/75">
              Habesha ligger i Pique Niques före detta lokaler vid
              Gjuterigatan–Klostergatan. Interiören har genomtänkt inredning med
              stor väggmålning, flätade mesob-korgar i fönstren och varm
              belysning — precis den miljö våra gäster lyfter fram i sina
              recensioner.
            </p>
            <p className="mt-4 leading-relaxed text-charcoal/75">
              Här serveras etiopisk och eritreansk mat à la carte: Tsaeda Tibsi,
              Beyaynetu, injera och Jebena-kaffe. Maten äts traditionellt med
              händerna från samma injera — en social och autentisk upplevelse.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Kultur & tradition",
              body: "Mesob, berbere och wot — recept från Horn of Africa.",
            },
            {
              title: "Kaffe & gemenskap",
              body: "Jebena-kaffe 200 kr efter måltiden.",
            },
            {
              title: "För alla",
              body: "Vegetariskt, veganskt och glutenfritt alternativ.",
            },
            {
              title: "Familjärt",
              body: "4,8 av 32 recensioner — varm, personlig service.",
            },
          ].map((card) => (
            <article
              key={card.title}
              className="card-lift rounded-xl border border-sand bg-ivory p-6"
            >
              <h3 className="font-display text-lg font-semibold text-burgundy">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
