import { Card } from "./Card";

export function CardsSection({ title, description, cards }) {
  return (
    <section className="bg-[#f5f8f6] px-5 py-16 sm:px-8 sm:py-20" id="about">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-11 max-w-2xl text-center sm:mb-14">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700">
            A little about me
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-teal-950 sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">{description}</p>
        </div>

        <div
          aria-label="Portfolio areas"
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          id="portfolio-areas"
        >
          {cards.map((card, index) => (
            <Card key={card.title} {...card} number={`0${index + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
