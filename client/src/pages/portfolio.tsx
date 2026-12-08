import { useState, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { Play, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import RecognitionList from "@/components/recognition";
import { WEBBY_2026_URL } from "@/lib/recognition";
import type { Video, Experience } from "@shared/schema";

type Photo = { src: string; caption: string };

const photos: Photo[] = [
  {
    src: "/attached_assets/gallery/jim-james-session.jpg",
    caption: "Jim James (My Morning Jacket), studio session",
  },
  {
    src: "/attached_assets/gallery/talib-kweli-session.jpg",
    caption:
      "Talib Kweli at Area 51 NYC, with Michelle Williams (Destiny's Child)",
  },
  {
    src: "/attached_assets/gallery/calliope-musicals-live.jpg",
    caption: "Calliope Musicals, live at Welcome Campers S4",
  },
  {
    src: "/attached_assets/gallery/bad-marriage-otm-performance.jpg",
    caption: "The Bad Marriage, On The Mountain S3",
  },
  {
    src: "/attached_assets/gallery/seatgeek-judah-friedlander-commercial.jpg",
    caption: "SeatGeek MLS All-Star commercial, with Judah Friedlander",
  },
  {
    src: "/attached_assets/gallery/welcome-campers-basketball.jpg",
    caption: "Welcome Campers S4",
  },
];

const posters: Photo[] = [
  {
    src: "/attached_assets/gallery/cage-the-elephant-poster.jpg",
    caption: "Wild Honey Pie Buzzsession: Cage The Elephant",
  },
  {
    src: "/attached_assets/gallery/on-the-boat-poster.jpg",
    caption: "On The Boat, at Newport Folk",
  },
  {
    src: "/attached_assets/gallery/beehive-sxsw-poster.jpg",
    caption: "The Beehive, at SXSW",
  },
  {
    src: "/attached_assets/gallery/matt-corby-tour-poster.jpg",
    caption: "Matt Corby, Telluric Tour",
  },
  {
    src: "/attached_assets/gallery/spooky-mansion-poster.jpg",
    caption: "Spooky Mansion",
  },
  {
    src: "/attached_assets/gallery/welcome-campers-s3-poster.jpg",
    caption: "Welcome Campers, Season 3",
  },
  {
    src: "/attached_assets/gallery/phox-on-the-house-poster.jpg",
    caption: "Phox, On The House",
  },
  {
    src: "/attached_assets/gallery/the-wick-lineup-poster.jpg",
    caption: "The Wick",
  },
];

const certifications = [
  "Microsoft 365 Project Management",
  "Agile",
  "Anthropic AI Fluency",
];

const link =
  "underline decoration-gray-300 underline-offset-4 transition-colors hover:decoration-gray-900";

function embedUrl(url: string) {
  if (url.includes("youtube.com/watch?v=")) {
    const id = url.split("v=")[1]?.split("&")[0];
    return `https://www.youtube.com/embed/${id}?autoplay=1`;
  }
  if (url.includes("vimeo.com/")) {
    const id = url.split("/").pop()?.split("?")[0];
    return `https://player.vimeo.com/video/${id}?autoplay=1`;
  }
  return url;
}

function useApi<T>(path: string) {
  return useQuery<T>({
    queryKey: [path],
    queryFn: async () => {
      const response = await fetch(path);
      if (!response.ok) throw new Error(`Failed to load ${path}`);
      return response.json();
    },
  });
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-16 border-t border-gray-200 pt-8 sm:mt-20">
      <h2 className="mb-6 font-semibold text-gray-900">{title}</h2>
      {children}
    </section>
  );
}

export default function Portfolio() {
  const [openVideo, setOpenVideo] = useState<Video | null>(null);
  const [openPhoto, setOpenPhoto] = useState<Photo | null>(null);

  const { data: videos = [] } = useApi<Video[]>("/api/videos");
  const { data: experiences = [] } = useApi<Experience[]>("/api/experiences");

  const sortedVideos = [...videos].sort((a, b) => b.year - a.year);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <main className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
        <header className="grid items-start gap-12 md:grid-cols-[1fr_16rem] lg:grid-cols-[1fr_22rem] lg:gap-16">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight lg:text-5xl">
              Jon Lurie
            </h1>
            <p className="mt-2 text-lg text-gray-600">
              Creative producer and partnerships strategist in Los Angeles
            </p>
            <a
              href={WEBBY_2026_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-5 inline-block text-sm font-medium ${link}`}
            >
              2026 Webby Award Honoree — Best Thought Leadership
            </a>

            <div className="mt-8 max-w-2xl space-y-4 text-[17px] leading-relaxed text-gray-700">
              <p>
                I produce video, live events and online learning. Most recently
                I produced 115+ courses at Madecraft for LinkedIn Learning,
                Coursera, Microsoft and Pluralsight, reaching 2.7M+ learners.
                Before that I made branded work for SeatGeek and Zocdoc at
                Melogold, and ran production at The Wild Honey Pie, where we put
                on 150+ live music sessions. In all I've produced 245 videos,
                with 29.8M+ views on YouTube.
              </p>
              <p>
                I also build software, from real-time tools to AI-powered
                production automation. At Madecraft I led a cross-functional
                team building our internal production tools, including an AI
                system that generates the overlay slides for course videos and
                automations built on Google Apps Script and the OpenAI API.
              </p>
              <p>
                Now I run 12 Grand LLC, a creative agency and consultancy, where
                I'm building{" "}
                <a
                  href="https://investinconnection.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  Connect for Success
                </a>
                , a platform that helps managers and teams communicate better.
              </p>
            </div>

            <p className="mt-6 flex gap-5 text-sm">
              <a href="mailto:jlurie.12@gmail.com" className={link}>
                Email
              </a>
              <a
                href="https://linkedin.com/in/jlurie"
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                LinkedIn
              </a>
            </p>
          </div>
          <img
            src="/attached_assets/gallery/jon-lurie-portrait.jpg"
            alt="Jon Lurie"
            className="hidden aspect-[3/4] w-full rounded-lg object-cover md:block"
            style={{ objectPosition: "50% 40%" }}
          />
        </header>

        <Section title="Work">
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {sortedVideos.map((video, index) => {
              const featured = index === 0;
              return (
                <li
                  key={video.id}
                  className={featured ? "sm:col-span-2 lg:col-span-3" : ""}
                >
                  <button
                    onClick={() => setOpenVideo(video)}
                    className={`group w-full text-left ${
                      featured
                        ? "grid items-center gap-x-8 gap-y-4 lg:grid-cols-[2fr_1fr]"
                        : "flex items-start gap-4 sm:block"
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden rounded-lg ${
                        featured ? "" : "w-28 flex-shrink-0 sm:w-full"
                      }`}
                    >
                      <img
                        src={video.thumbnailUrl}
                        alt=""
                        className="aspect-video w-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                        <Play
                          className={
                            featured
                              ? "h-8 w-8 text-white"
                              : "h-6 w-6 text-white"
                          }
                          fill="currentColor"
                        />
                      </div>
                    </div>
                    <div className={featured ? "" : "min-w-0 flex-1 sm:mt-3"}>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3
                          className={`font-medium text-gray-900 group-hover:underline group-hover:underline-offset-4 ${
                            featured ? "text-xl" : ""
                          }`}
                        >
                          {video.title}
                        </h3>
                        <span className="text-sm text-gray-500 tabular-nums">
                          {video.year}
                        </span>
                      </div>
                      <p
                        className={`mt-1 leading-relaxed text-gray-600 ${featured ? "" : "text-sm"}`}
                      >
                        {video.description}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section title="Experience">
          <ol className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
            {experiences.map((experience) => (
              <li key={experience.id}>
                <p className="text-sm text-gray-500 tabular-nums">
                  {experience.startYear}–{experience.endYear ?? "now"}
                </p>
                <div className="mt-1">
                  <h3 className="font-medium text-gray-900">
                    {experience.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {experience.company} · {experience.location}
                  </p>
                  <p className="mt-2 leading-relaxed text-gray-700">
                    {experience.description}
                  </p>
                  {experience.highlights &&
                    experience.highlights.length > 0 && (
                      <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed text-gray-700 marker:text-gray-400">
                        {experience.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    )}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Recognition">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2">
            <RecognitionList />
            <p className="text-sm text-gray-600">
              <span className="font-medium text-gray-900">Certifications:</span>{" "}
              {certifications.join(", ")}.
            </p>
          </div>
        </Section>

        <Section title="Behind the scenes">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {photos.map((photo) => (
              <button
                key={photo.src}
                onClick={() => setOpenPhoto(photo)}
                className="overflow-hidden rounded bg-gray-100"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover transition-opacity hover:opacity-90"
                />
              </button>
            ))}
          </div>
          <h3 className="mb-3 mt-8 text-sm text-gray-600">
            Posters commissioned for sessions and events
          </h3>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {posters.map((poster) => (
              <button
                key={poster.src}
                onClick={() => setOpenPhoto(poster)}
                className="overflow-hidden rounded bg-gray-100"
              >
                <img
                  src={poster.src}
                  alt={poster.caption}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-opacity hover:opacity-90"
                />
              </button>
            ))}
          </div>
        </Section>

        <footer className="mt-20 flex flex-wrap gap-x-6 gap-y-2 border-t border-gray-200 pt-8 text-sm text-gray-500">
          <a href="mailto:jlurie.12@gmail.com" className="hover:text-gray-900">
            jlurie.12@gmail.com
          </a>
          <a
            href="https://linkedin.com/in/jlurie"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-900"
          >
            linkedin.com/in/jlurie
          </a>
          <span>Los Angeles, CA</span>
        </footer>
      </main>

      <Dialog
        open={!!openVideo}
        onOpenChange={(open) => !open && setOpenVideo(null)}
      >
        <DialogContent className="max-w-4xl w-[95vw] max-h-[88vh] overflow-hidden rounded-lg p-0">
          <DialogTitle className="sr-only">{openVideo?.title}</DialogTitle>
          <DialogDescription className="sr-only">
            {openVideo?.description}
          </DialogDescription>
          {openVideo && (
            <div className="relative">
              <button
                onClick={() => setOpenVideo(null)}
                className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-1.5 text-white hover:bg-black/80"
                aria-label="Close"
              >
                <X size={18} />
              </button>
              <div className="aspect-video bg-black">
                <iframe
                  src={embedUrl(openVideo.vimeoUrl)}
                  title={openVideo.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-5">
                <h3 className="font-medium text-gray-900">{openVideo.title}</h3>
                <p className="mt-1 text-sm text-gray-600">
                  {openVideo.description}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!openPhoto}
        onOpenChange={(open) => !open && setOpenPhoto(null)}
      >
        <DialogContent className="max-w-4xl w-[95vw] max-h-[88vh] overflow-hidden rounded-lg p-0">
          <DialogTitle className="sr-only">{openPhoto?.caption}</DialogTitle>
          <DialogDescription className="sr-only">
            {openPhoto?.caption}
          </DialogDescription>
          {openPhoto && (
            <div className="relative">
              <button
                onClick={() => setOpenPhoto(null)}
                className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-1.5 text-white hover:bg-black/80"
                aria-label="Close"
              >
                <X size={18} />
              </button>
              <img
                src={openPhoto.src}
                alt={openPhoto.caption}
                className="max-h-[75vh] w-full bg-black object-contain"
              />
              <p className="p-4 text-sm text-gray-700">{openPhoto.caption}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
