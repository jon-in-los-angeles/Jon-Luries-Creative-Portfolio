import { useState, type ReactNode } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import RecognitionList from "@/components/recognition";
import { WEBBY_2026_URL } from "@/lib/recognition";
import {
  certifications,
  education,
  experiences,
  photos,
  posters,
  work,
  type Photo,
  type WorkItem,
} from "@/content";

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

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-16 border-t border-gray-200 pt-8 sm:mt-20">
      <h2 className="mb-6 font-semibold text-gray-900">{title}</h2>
      {children}
    </section>
  );
}

function WorkCard({
  item,
  featured,
  onPlay,
}: {
  item: WorkItem;
  featured: boolean;
  onPlay: () => void;
}) {
  const Icon = item.video ? Play : ArrowUpRight;
  const className = `group block w-full text-left ${
    featured
      ? "grid items-center gap-x-8 gap-y-4 lg:grid-cols-[2fr_1fr]"
      : "flex items-start gap-4 sm:block"
  }`;
  const body = (
    <>
      <div
        className={`relative overflow-hidden rounded-lg bg-gray-100 ${
          featured ? "" : "w-28 flex-shrink-0 sm:w-full"
        }`}
      >
        <img
          src={`${item.image}-640.webp`}
          srcSet={`${item.image}-640.webp 640w, ${item.image}-1280.webp 1280w`}
          sizes={
            featured
              ? "(min-width: 1024px) 693px, (min-width: 640px) calc(100vw - 80px), calc(100vw - 48px)"
              : "(min-width: 1024px) 341px, (min-width: 640px) calc(50vw - 52px), 112px"
          }
          width={640}
          height={360}
          alt=""
          loading={featured ? undefined : "lazy"}
          decoding="async"
          className="aspect-video w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-black/10" />
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
          <Icon
            className={featured ? "h-8 w-8 text-white" : "h-6 w-6 text-white"}
            fill={item.video ? "currentColor" : "none"}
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
            {item.title}
          </h3>
          <span className="flex-shrink-0 text-sm text-gray-500 tabular-nums">
            {item.when}
          </span>
        </div>
        <p
          className={`mt-1 leading-relaxed text-gray-600 ${featured ? "" : "text-sm"}`}
        >
          {item.description}
        </p>
      </div>
    </>
  );

  if (item.video) {
    return (
      <button onClick={onPlay} className={className}>
        {body}
      </button>
    );
  }
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {body}
    </a>
  );
}

export default function Portfolio() {
  const [openVideo, setOpenVideo] = useState<WorkItem | null>(null);
  const [openPhoto, setOpenPhoto] = useState<Photo | null>(null);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <main className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
        <header className="grid items-start gap-12 md:grid-cols-[1fr_16rem] lg:grid-cols-[1fr_22rem] lg:gap-16">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight lg:text-5xl">
              Jon Lurie
            </h1>
            <p className="mt-2 text-lg text-gray-600">
              Creative producer and product lead in Los Angeles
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
                Coursera, Microsoft and Pluralsight, reaching 3.2M+ learners.
                Before that I made branded work for SeatGeek and Zocdoc at
                Melogold, and ran production at The Wild Honey Pie, where we put
                on 150+ live music sessions. In all I've produced 245 videos,
                with 29.8M+ views on YouTube.
              </p>
              <p>
                I also lead product and build software with AI coding agents. I
                write the specs and the tests each change has to pass, review
                every release on staging, and decide what ships. At Madecraft I
                led the team that built our production tools, including an AI
                system that generates the overlay slides for course videos.
              </p>
              <p>
                Now I run 12 Grand LLC, where I lead{" "}
                <a
                  href="https://investinconnection.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  Invest In Connection
                </a>
                , a coaching platform that helps people prepare for the
                conversations that shape their work. Its rules engine is built
                on Dr. Steven Lurie's book, Connect for Success. It gives the
                same two people the same advice every time, and the AI coach I'm
                designing on top of it can only use that advice. I've also built
                ChefMate, which turns a photo or voice note of a recipe into a
                clean recipe and shopping list, and a live-call coaching tool
                for partnership deals.
              </p>
            </div>

            <p className="mt-8 text-[17px] text-gray-900">
              I'm available for new work, freelance or full-time.
            </p>
            <p className="mt-4 flex items-center gap-6 text-sm">
              <a
                href="mailto:jlurie.12@gmail.com"
                className="rounded-md bg-gray-900 px-4 py-2 font-medium text-white transition-colors hover:bg-gray-700"
              >
                Get in touch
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
            src="/media/portrait-720.webp"
            width={720}
            height={960}
            alt="Jon Lurie"
            className="hidden aspect-[3/4] w-full rounded-lg object-cover md:block"
          />
        </header>

        <Section title="Work">
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {work.map((item, index) => (
              <li
                key={item.title}
                className={index === 0 ? "sm:col-span-2 lg:col-span-3" : ""}
              >
                <WorkCard
                  item={item}
                  featured={index === 0}
                  onPlay={() => setOpenVideo(item)}
                />
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Experience">
          <ol className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
            {experiences.map((experience) => (
              <li key={experience.company}>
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
            <div className="space-y-2 text-sm text-gray-600">
              <p>
                <span className="font-medium text-gray-900">
                  Certifications:
                </span>{" "}
                {certifications.join(", ")}.
              </p>
              <p>
                <span className="font-medium text-gray-900">Education:</span>{" "}
                {education}.
              </p>
            </div>
          </div>
        </Section>

        <Section title="Behind the scenes">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {photos.map((photo) => (
              <button
                key={photo.image}
                onClick={() => setOpenPhoto(photo)}
                className="overflow-hidden rounded bg-gray-100"
              >
                <img
                  src={`${photo.image}-640.webp`}
                  width={640}
                  height={427}
                  decoding="async"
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
                key={poster.image}
                onClick={() => setOpenPhoto(poster)}
                className="overflow-hidden rounded bg-gray-100"
              >
                <img
                  src={`${poster.image}-320.webp`}
                  width={320}
                  height={320}
                  decoding="async"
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
                  src={embedUrl(openVideo.video ?? "")}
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
                src={`${openPhoto.image}.webp`}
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
