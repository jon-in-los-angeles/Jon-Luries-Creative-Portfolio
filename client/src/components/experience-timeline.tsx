import { useQuery } from "@tanstack/react-query";
import type { Experience } from "@shared/schema";

export default function ExperienceTimeline({ embedded = false }: { embedded?: boolean }) {
  const { data: experiences = [], isLoading } = useQuery({
    queryKey: ["/api/experiences"],
    queryFn: async () => {
      const response = await fetch("/api/experiences");
      if (!response.ok) throw new Error("Failed to fetch experiences");
      return response.json() as Promise<Experience[]>;
    },
  });

  return (
    <section id="experience" className={embedded ? "bg-white px-6 py-8 sm:px-10 sm:py-10" : "bg-white py-20"}>
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">Career</h2>

        {isLoading ? (
          <div className="space-y-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse space-y-2">
                <div className="h-5 w-2/3 rounded bg-gray-100" />
                <div className="h-4 w-1/3 rounded bg-gray-100" />
                <div className="h-4 w-full rounded bg-gray-100" />
              </div>
            ))}
          </div>
        ) : (
          <ol className="divide-y divide-gray-200">
            {experiences.map((experience) => {
              const yearRange = experience.endYear
                ? `${experience.startYear}–${experience.endYear}`
                : `${experience.startYear}–Present`;

              return (
                <li key={experience.id} className="py-6 first:pt-0 last:pb-0">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="font-semibold text-gray-900">{experience.title}</h3>
                    <span className="text-sm text-gray-500 tabular-nums sm:whitespace-nowrap">{yearRange}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-gray-500">
                    {experience.company} · {experience.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-gray-700">{experience.description}</p>
                  {experience.highlights && experience.highlights.length > 0 && (
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-700 marker:text-gray-400">
                      {experience.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
