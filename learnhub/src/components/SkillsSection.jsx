import { useEffect, useState } from "react";
import { SkillCard } from "./SkillCard";

export function SkillsSection() {
  const [skillCards, setSkillCards] = useState([]);
  const [skillsLoading, setSkillsLoading] = useState(true);
  const [skillsError, setSkillsError] = useState("");
  const [showAllSkills, setShowAllSkills] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadSkills() {
      try {
        const response = await fetch("/skills.json", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Could not load skills (${response.status}).`);
        }

        const data = await response.json();

        if (!Array.isArray(data.skills)) {
          throw new Error("The skills file has an invalid format.");
        }

        setSkillCards(data.skills);
      } catch (error) {
        if (error.name !== "AbortError") {
          setSkillsError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setSkillsLoading(false);
        }
      }
    }

    loadSkills();

    return () => controller.abort();
  }, []);

  return (
    <section
      aria-labelledby="skills-section-title"
      className="bg-[#f5f8f6] px-5 py-14 sm:px-8 sm:py-16"
      id="skills"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700">
          From my coursework
        </p>
        <h2
          className="mt-2 text-3xl font-bold tracking-tight text-teal-950"
          id="skills-section-title"
        >
          Skills &amp; Focus
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Sample levels are editable in public/skills.json.
        </p>
        {skillsLoading && (
          <p className="mt-5 text-slate-600">Loading skills…</p>
        )}
        {skillsError && (
          <p
            className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-red-800"
            role="alert"
          >
            {skillsError}
          </p>
        )}
        {!skillsLoading && !skillsError && (
          <>
            <div
              className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              id="skills-grid"
            >
              {(showAllSkills ? skillCards : skillCards.slice(0, 3)).map(
                (card) => (
                  <SkillCard
                    key={card.name}
                    name={card.name}
                    desc={card.desc}
                    skills={card.skills}
                    category={card.category}
                    level={card.level}
                  />
                ),
              )}
            </div>
            {skillCards.length > 3 && (
              <button
                aria-controls="skills-grid"
                aria-expanded={showAllSkills}
                className="mt-7 rounded-full bg-teal-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
                onClick={() => setShowAllSkills((showingAll) => !showingAll)}
                type="button"
              >
                {showAllSkills ? "Show Less" : "Show More"}
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}
