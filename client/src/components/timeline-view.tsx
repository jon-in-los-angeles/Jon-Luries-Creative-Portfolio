import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Play, X, ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import RecognitionList from "@/components/recognition";
import ContactFooter from "@/components/contact-footer";
import type { Video, Experience } from "@shared/schema";

const getEmbedUrl = (url: string) => {
  if (url.includes("youtube.com/watch?v=")) {
    const videoId = url.split("v=")[1]?.split("&")[0];
    return `https://www.youtube.com/embed/${videoId}`;
  } else if (url.includes("vimeo.com/")) {
    const videoId = url.split("/").pop()?.split("?")[0];
    return `https://player.vimeo.com/video/${videoId}`;
  }
  return url;
};

// Which videos were produced under which company/role — curated by hand since
// the data model doesn't link videos to experiences.
const experienceVideoTitles: Record<string, string[]> = {
  "Madecraft": ["Madecraft Educational Content"],
  "Melogold, Inc.": [
    "Chicano Batman - KEXP Session",
    "Jim James - Studio Session",
    "Zocdoc - Introducing Doctors",
    "SeatGeek - Wild Child",
  ],
  "The Wild Honey Pie": [
    "Welcome Campers Season 3",
    "Brian Wilson - Little Kids Rock Benefit",
  ],
};

const twelveGrandProject = {
  title: "Connect for Success (C4S)",
  description:
    "A behavioral intelligence platform that helps managers and teams communicate better, reducing workplace friction.",
  url: "https://investinconnection.com",
};

type Child = { kind: "video"; data: Video } | { kind: "project"; data: typeof twelveGrandProject };

function childYear(child: Child) {
  return child.kind === "video" ? child.data.year : Infinity;
}

export default function TimelineView() {
  const [openVideo, setOpenVideo] = useState<Video | null>(null);

  const { data: videos = [] } = useQuery<Video[]>({
    queryKey: ["/api/videos"],
    queryFn: async () => {
      const response = await fetch("/api/videos");
      if (!response.ok) throw new Error("Failed to fetch videos");
      return response.json();
    },
  });

  const { data: experiences = [] } = useQuery<Experience[]>({
    queryKey: ["/api/experiences"],
    queryFn: async () => {
      const response = await fetch("/api/experiences");
      if (!response.ok) throw new Error("Failed to fetch experiences");
      return response.json();
    },
  });

  const sortedExperiences = [...experiences].sort((a, b) => b.startYear - a.startYear);

  const assignedTitles = new Set(Object.values(experienceVideoTitles).flat());
  const unmappedVideos = videos.filter((v) => !assignedTitles.has(v.title));

  const childrenByExperience = new Map<number, Child[]>();
  for (const experience of sortedExperiences) {
    const titles = experienceVideoTitles[experience.company] ?? [];
    const children: Child[] = videos
      .filter((v) => titles.includes(v.title))
      .map((data): Child => ({ kind: "video", data }));

    // Fallback: place any unmapped video under the role whose years contain it.
    const endYear = experience.endYear ?? new Date().getFullYear();
    for (const video of unmappedVideos) {
      if (video.year >= experience.startYear && video.year <= endYear) {
        children.push({ kind: "video", data: video });
      }
    }

    if (experience.company === "12 Grand LLC") {
      children.push({ kind: "project", data: twelveGrandProject });
    }

    children.sort((a, b) => childYear(b) - childYear(a));
    childrenByExperience.set(experience.id, children);
  }

  return (
    <>
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-12">
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
            A decade of career moves and the work built along the way
          </h1>
          <p className="mt-3 text-gray-600">Each role, with the work produced during it, most recent first.</p>
        </header>

        <ol className="relative border-l border-gray-200">
          {sortedExperiences.map((experience) => {
            const yearRange = experience.endYear
              ? `${experience.startYear}–${experience.endYear}`
              : `${experience.startYear}–Present`;
            const children = childrenByExperience.get(experience.id) ?? [];

            return (
              <li key={experience.id} className="relative pb-12 pl-6 last:pb-0 sm:pl-8">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-gray-900" />

                <p className="text-sm text-gray-500 tabular-nums">{yearRange}</p>
                <h3 className="mt-1 text-lg font-semibold text-gray-900">{experience.title}</h3>
                <p className="text-sm text-gray-500">
                  {experience.company} · {experience.location}
                </p>
                <p className="mt-3 leading-relaxed text-gray-700">{experience.description}</p>
                {experience.highlights && experience.highlights.length > 0 && (
                  <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed text-gray-700 marker:text-gray-400">
                    {experience.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}

                {/* Work produced under this role */}
                {children.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {children.map((child) =>
                      child.kind === "video" ? (
                        <li key={`video-${child.data.id}`}>
                          <button
                            onClick={() => setOpenVideo(child.data)}
                            className="group flex w-full items-center gap-4 rounded-lg border border-gray-200 p-2 pr-4 text-left transition-colors hover:border-gray-300 hover:bg-gray-50"
                          >
                            <div className="relative flex-shrink-0">
                              <img
                                src={child.data.thumbnailUrl}
                                alt=""
                                className="h-12 w-20 rounded object-cover"
                              />
                              <div className="absolute inset-0 flex items-center justify-center rounded bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                                <Play className="h-4 w-4 text-white" fill="currentColor" />
                              </div>
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-medium text-gray-900">{child.data.title}</p>
                              <p className="truncate text-sm text-gray-500">{child.data.category}</p>
                            </div>
                            <span className="text-sm text-gray-400 tabular-nums">{child.data.year}</span>
                          </button>
                        </li>
                      ) : (
                        <li key="c4s-project">
                          <a
                            href={child.data.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-4 rounded-lg border border-gray-200 p-4 transition-colors hover:border-gray-300 hover:bg-gray-50"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-medium text-gray-900">
                                {child.data.title}
                                <span className="ml-2 text-xs font-normal uppercase tracking-wider text-gray-400">
                                  Now building
                                </span>
                              </p>
                              <p className="text-sm text-gray-500">{child.data.description}</p>
                            </div>
                            <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-gray-400 transition-colors group-hover:text-gray-900" />
                          </a>
                        </li>
                      )
                    )}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>

        <section className="mt-16 border-t border-gray-200 pt-8">
          <h2 className="mb-4 text-xs font-medium uppercase tracking-wider text-gray-500">Recognition</h2>
          <RecognitionList />
        </section>

        <ContactFooter />
      </div>

      <Dialog open={!!openVideo} onOpenChange={(open) => !open && setOpenVideo(null)}>
        <DialogContent className="max-w-4xl w-[95vw] max-h-[88vh] overflow-hidden rounded-xl p-0">
          <DialogTitle className="sr-only">{openVideo?.title}</DialogTitle>
          <DialogDescription className="sr-only">{openVideo?.description}</DialogDescription>
          {openVideo && (
            <div className="relative">
              <button
                onClick={() => setOpenVideo(null)}
                className="absolute top-4 right-4 z-10 rounded-full border border-white/20 bg-black/50 p-2 text-white backdrop-blur-sm transition-all hover:bg-black/70"
              >
                <X size={20} />
              </button>
              <div className="aspect-video">
                <iframe
                  src={getEmbedUrl(openVideo.vimeoUrl)}
                  title={openVideo.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-xl font-semibold tracking-tight text-gray-900">{openVideo.title}</h3>
                <p className="mt-2 leading-relaxed text-gray-600">{openVideo.description}</p>
                <p className="mt-3 text-sm text-gray-500">
                  {openVideo.category} · {openVideo.year} · {openVideo.duration}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
