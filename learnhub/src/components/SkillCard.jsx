const levelWidths = {
  60: "w-3/5",
  65: "w-[65%]",
  70: "w-[70%]",
  75: "w-3/4",
  80: "w-4/5",
};

export function SkillCard({ name, desc, skills, category, level }) {
  return (
    <article className="rounded-2xl border border-teal-950/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-bold text-teal-950">{name}</h3>
        <span className="shrink-0 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
          {category}
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">{desc}</p>
      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between text-xs text-slate-600">
          <span>Level</span>
          <span className="text-sm font-extrabold text-amber-700">{level}%</span>
        </div>
        <div
          aria-label={`${name} level`}
          aria-valuemax="100"
          aria-valuemin="0"
          aria-valuenow={level}
          className="h-1.5 overflow-hidden rounded-full bg-slate-200"
          role="progressbar"
        >
          <div
            className={`h-full rounded-full bg-teal-600 ${levelWidths[level] ?? "w-3/4"}`}
          />
        </div>
      </div>
      <ul aria-label={`${name} topics`} className="mt-5 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li
            className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700"
            key={skill}
          >
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}
