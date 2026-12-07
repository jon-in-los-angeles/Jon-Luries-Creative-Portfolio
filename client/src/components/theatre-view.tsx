import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Play, X, ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { categoryGroups } from "@/components/watch-section";
import RecognitionList from "@/components/recognition";
import ContactFooter from "@/components/contact-footer";
import type { Video, Experience } from "@shared/schema";

const getEmbedUrl = (url: string) => {
  if (url.includes("youtube.com/watch?v=")) {
    const videoId = url.split("v=")[1]?.split("&")[0];
    return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  } else if (url.includes("vimeo.com/")) {
    const videoId = url.split("/").pop()?.split("?")[0];
    return `https://player.vimeo.com/video/${videoId}?autoplay=1`;
  }
  return url;
};

export default function TheatreView() {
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

  const sortedVideos = [...videos].sort((a, b) => b.year - a.year);
  const featured = sortedVideos[0];
  const rest = sortedVideos.slice(1);
  const sortedExperiences = [...experiences].sort((a, b) => b.startYear - a.startYear);

  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-4 py-10 text-white sm:px-6 sm:py-14">
        <header className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Selected work</h1>
          <p className="mt-3 text-gray-400">245 videos produced · 29.8M+ views · 2.7M+ learners reached</p>
        </header>

        {/* Featured */}
        {featured && (
          <button
            onClick={() => setOpenVideo(featured)}
            className="group relative mb-14 block w-full overflow-hidden rounded-xl text-left sm:mb-20"
          >
            <img
              src={featured.thumbnailUrl}
              alt={featured.title}
              className="h-[260px] w-full object-cover sm:h-[460px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/10" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90">
                <Play className="ml-1 h-6 w-6 text-black" fill="currentColor" />
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
              <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Featured</p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{featured.title}</h2>
              <p className="mt-2 max-w-2xl text-sm text-gray-300 sm:text-base">{featured.description}</p>
              <p className="mt-2 text-sm text-gray-500">
                {featured.category} · {featured.year} · {featured.duration}
              </p>
            </div>
          </button>
        )}

        {/* By category */}
        <div className="space-y-14">
          {categoryGroups.map((group) => {
            const groupVideos = rest.filter((v) => v.category === group.name);
            if (groupVideos.length === 0) return null;
            return (
              <section key={group.name}>
                <div className="mb-5 border-b border-white/10 pb-3">
                  <h3 className="text-lg font-semibold tracking-tight text-white">{group.name}</h3>
                  <p className="text-sm text-gray-500">{group.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
                  {groupVideos.map((video) => (
                    <button key={video.id} onClick={() => setOpenVideo(video)} className="group text-left">
                      <div className="relative mb-2 overflow-hidden rounded-lg">
                        <img
                          src={video.thumbnailUrl}
                          alt={video.title}
                          className="aspect-video w-full object-cover transition-opacity duration-300 group-hover:opacity-80"
                        />
                        <span className="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[11px] text-gray-200 tabular-nums">
                          {video.duration}
                        </span>
                      </div>
                      <p className="truncate text-sm font-medium text-white">{video.title}</p>
                      <p className="text-sm text-gray-500">{video.year}</p>
                    </button>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Now building */}
        <a
          href="https://investinconnection.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-16 flex items-center justify-between gap-6 rounded-xl border border-white/10 p-6 transition-colors hover:border-white/25 sm:p-8"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-gray-500">Now building</p>
            <h3 className="mt-1 text-xl font-semibold text-white sm:text-2xl">Connect for Success (C4S)</h3>
            <p className="mt-1 text-sm text-gray-400">A platform that helps managers and teams communicate better.</p>
          </div>
          <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-gray-500 transition-colors group-hover:text-white" />
        </a>

        {/* Credits */}
        <section className="mt-16 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-xs font-medium uppercase tracking-wider text-gray-500">Credits</h2>
            <ul className="space-y-2">
              {sortedExperiences.map((exp) => (
                <li key={exp.id} className="text-sm text-gray-400">
                  <span className="text-gray-200">{exp.title}</span>, {exp.company} ·{" "}
                  <span className="whitespace-nowrap">
                    {exp.startYear}
                    {exp.endYear ? `–${exp.endYear}` : "–Present"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-xs font-medium uppercase tracking-wider text-gray-500">Recognition</h2>
            <RecognitionList tone="dark" />
          </div>
        </section>

        <ContactFooter tone="dark" />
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
