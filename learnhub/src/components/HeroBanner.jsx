export function HeroBanner({
  name,
  title,
  description,
  image,
  projectsButtonText,
  contactButtonText,
  studentLabel,
}) {
  return (
    <section
      className="relative isolate overflow-hidden bg-teal-950 text-white"
      id="home"
    >
      <div className="absolute -right-32 -top-40 -z-10 h-96 w-96 rounded-full bg-teal-800/50 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-teal-100">
            <span className="h-2 w-2 rounded-full bg-yellow-400" />
            {studentLabel}
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {name}
          </h1>
          <p className="mt-4 text-xl font-semibold text-yellow-300 sm:text-2xl">
            {title}
          </p>
          <p className="mt-6 max-w-xl text-base leading-7 text-teal-50/80 sm:text-lg sm:leading-8">
            {description}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              className="rounded-full bg-yellow-400 px-6 py-3 text-sm font-bold text-teal-950 transition-colors hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-300"
              href="#projects"
            >
              {projectsButtonText}
            </a>
            <a
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              href="#contact"
            >
              {contactButtonText}
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm lg:max-w-md">
          <div className="relative rounded-full bg-yellow-400 p-3 shadow-2xl shadow-black/20">
            <div className="overflow-hidden rounded-full bg-teal-100">
              <img
                alt={`Circular profile photograph of ${name}`}
                className="aspect-square w-full object-contain"
                height="768"
                src={image}
                width="768"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 rounded-2xl border border-teal-900/5 bg-white px-5 py-3 text-sm font-semibold text-teal-950 shadow-lg">
              {title}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}