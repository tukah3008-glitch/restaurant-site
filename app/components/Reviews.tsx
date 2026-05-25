import { restaurant, reviews } from "../data/site";
import { StarRating } from "./StarRating";

export function Reviews() {
  return (
    <section
      id="recensioner"
      className="scroll-mt-24 bg-charcoal py-20 text-ivory sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Recensioner
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              Det våra gäster säger
            </h2>
          </div>
          <div className="rounded-xl border border-ivory/15 bg-ivory/5 px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="font-display text-4xl font-bold text-gold">
                {restaurant.rating}
              </span>
              <div>
                <StarRating value={restaurant.rating} />
                <p className="mt-1 text-sm text-ivory/70">
                  {restaurant.reviewCount} recensioner på Google
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <blockquote
              key={review.author}
              className="card-lift flex flex-col rounded-xl border border-ivory/10 bg-ivory/5 p-6"
            >
              <p className="flex-1 text-sm leading-relaxed text-ivory/85">
                &ldquo;{review.text}&rdquo;
              </p>
              <footer className="mt-6 border-t border-ivory/10 pt-4">
                <cite className="not-italic font-semibold text-ivory">
                  {review.author}
                </cite>
                <p className="mt-1 text-xs text-ivory/50">{review.when}</p>
                <p className="mt-2 text-xs text-gold/90">
                  Mat {review.scores.food}/5 · Tjänst {review.scores.service}/5
                  · Atmosfär {review.scores.atmosphere}/5
                </p>
              </footer>
            </blockquote>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-ivory/50">
          Sammanfattning baserad på verifierade gästupplevelser — tack till alla
          som delat sina ord.
        </p>
      </div>
    </section>
  );
}
