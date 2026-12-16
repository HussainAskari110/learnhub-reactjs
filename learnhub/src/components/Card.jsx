export function Card({ id, icon: Icon, title, description, number }) {
  return (
    <article
      className="group rounded-3xl border border-teal-950/10 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-teal-700/25 hover:shadow-xl hover:shadow-teal-950/5 sm:p-7"
      id={id}
    >
      <div className="mb-8 flex items-center justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-50 text-teal-800 transition-colors group-hover:bg-teal-800 group-hover:text-white">
          <Icon aria-hidden="true" size={23} strokeWidth={1.8} />
        </span>
        <span className="text-sm font-semibold tracking-widest text-teal-900/30">
          {number}
        </span>
      </div>
      <h3 className="text-xl font-bold tracking-tight text-teal-950">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}
