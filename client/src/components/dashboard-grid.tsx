import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import WatchSection, { categoryGroups } from "@/components/watch-section";
import ExperienceTimeline from "@/components/experience-timeline";
import RecognitionList from "@/components/recognition";
import type { Video, Experience } from "@shared/schema";

const certifications = ["Microsoft 365 Project Management", "Agile", "Anthropic AI Fluency"];

const brands = [
  "LinkedIn Learning",
  "SPIN Magazine",
  "Heineken",
  "Microsoft",
  "Universal Music Group",
  "SeatGeek",
  "Zocdoc",
];

const coursesByTopic = [
  { name: "Artificial Intelligence", count: 6 },
  { name: "Business & Sales", count: 14 },
  { name: "Customer Experience", count: 5 },
  { name: "L&D & Instructional Design", count: 9 },
  { name: "Leadership & Management", count: 20 },
  { name: "Professional Effectiveness", count: 32 },
  { name: "Tech & Productivity", count: 29 },
];

const totalCourses = coursesByTopic.reduce((sum, topic) => sum + topic.count, 0);

const impactStats = [
  { value: "2.7M+", label: "Online learners", note: "LinkedIn Learning, Coursera, Microsoft, Pluralsight" },
  { value: "115+", label: "Courses produced", note: `Across ${coursesByTopic.length} topics` },
  { value: "29.8M+", label: "Video views", note: "On YouTube" },
  { value: "245", label: "Videos produced", note: "Brand, learning and live events" },
];

type Panel = "twelve-grand" | "watch" | "experience" | null;

const card = "rounded-xl border border-gray-200 bg-white p-6";
const label = "text-xs font-medium uppercase tracking-wider text-gray-500";

export default function DashboardGrid() {
  const [openPanel, setOpenPanel] = useState<Panel>(null);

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

  const topicsByCount = [...coursesByTopic].sort((a, b) => b.count - a.count);
  const maxTopicCount = topicsByCount[0].count;

  return (
    <div className="mx-auto w-full max-w-6xl">
      <h1 className="mb-8 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
        Jon Lurie, by the numbers
      </h1>

      {/* Impact stats */}
      <dl className="mb-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-gray-200 bg-gray-200 md:grid-cols-4">
        {impactStats.map((stat) => (
          <div key={stat.label} className="bg-white p-5 sm:p-6">
            <dt className="text-sm text-gray-500">{stat.label}</dt>
            <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900 tabular-nums">{stat.value}</dd>
            <dd className="mt-1 text-xs leading-snug text-gray-400">{stat.note}</dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* About: recognition, certifications, brands */}
        <section className={`${card} space-y-6`}>
          <div>
            <h2 className={`${label} mb-2`}>Recognition</h2>
            <RecognitionList />
          </div>
          <div>
            <h2 className={`${label} mb-2`}>Certifications</h2>
            <p className="text-sm leading-relaxed text-gray-700">{certifications.join(" · ")}</p>
          </div>
          <div>
            <h2 className={`${label} mb-2`}>Brands I've created for</h2>
            <p className="text-sm leading-relaxed text-gray-700">{brands.join(" · ")}</p>
          </div>
        </section>

        {/* Watch */}
        <section className={card}>
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="text-lg font-semibold tracking-tight text-gray-900">Watch</h2>
            <button
              onClick={() => setOpenPanel("watch")}
              className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900"
            >
              All videos <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <ul className="divide-y divide-gray-100">
            {categoryGroups.map((group) => {
              const preview = videos.find((v) => v.category === group.name);
              return (
                <li key={group.name}>
                  <button
                    onClick={() => setOpenPanel("watch")}
                    className="group flex w-full items-center gap-4 py-3 text-left first:pt-0"
                  >
                    {preview && (
                      <img
                        src={preview.thumbnailUrl}
                        alt=""
                        className="h-14 w-20 flex-shrink-0 rounded-md object-cover"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 group-hover:underline group-hover:underline-offset-4">
                        {group.name}
                      </p>
                      <p className="text-sm text-gray-500">{group.description}</p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Experience + Contact */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <section className={`${card} flex flex-col`}>
            <h2 className="mb-4 text-lg font-semibold tracking-tight text-gray-900">Experience</h2>
            <ul className="flex-1 space-y-3">
              {experiences.slice(0, 3).map((exp) => (
                <li key={exp.id}>
                  <p className="text-sm font-medium text-gray-900">{exp.company}</p>
                  <p className="text-sm text-gray-500">{exp.title}</p>
                </li>
              ))}
            </ul>
            <button
              onClick={() => setOpenPanel("experience")}
              className="mt-4 inline-flex w-fit items-center gap-1 text-sm text-gray-500 hover:text-gray-900"
            >
              Full career <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </section>

          <section className={card}>
            <div className="mb-4 flex items-center gap-3">
              <img
                src="/attached_assets/gallery/jon-lurie-portrait.jpg"
                alt="Jon Lurie"
                className="h-9 w-9 flex-shrink-0 rounded-full object-cover object-[50%_18%]"
              />
              <h2 className="text-lg font-semibold tracking-tight text-gray-900">Contact</h2>
            </div>
            <div className="space-y-1.5 text-sm text-gray-600">
              <a href="mailto:jlurie.12@gmail.com" className="block truncate hover:text-gray-900 hover:underline">
                jlurie.12@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/jlurie"
                target="_blank"
                rel="noopener noreferrer"
                className="block truncate hover:text-gray-900 hover:underline"
              >
                linkedin.com/in/jlurie
              </a>
              <p>Los Angeles, CA</p>
            </div>
          </section>
        </div>

        {/* Courses by topic */}
        <section className={card}>
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="text-lg font-semibold tracking-tight text-gray-900">Courses by topic</h2>
            <span className="text-sm text-gray-500">{totalCourses} total</span>
          </div>
          <ul className="space-y-3">
            {topicsByCount.map((topic) => (
              <li key={topic.name}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="text-gray-600">{topic.name}</span>
                  <span className="font-medium text-gray-900 tabular-nums">{topic.count}</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-gray-800"
                    style={{ width: `${(topic.count / maxTopicCount) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Now building */}
        <button
          onClick={() => setOpenPanel("twelve-grand")}
          className="group rounded-xl bg-gray-900 p-6 text-left text-white transition-colors hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2 sm:p-8 md:col-span-2"
        >
          <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Now building · 12 Grand LLC</p>
          <div className="mt-2 flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Connect for Success (C4S)</h2>
              <p className="mt-1 text-gray-300">A platform that helps managers and teams communicate better.</p>
            </div>
            <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-gray-500 transition-colors group-hover:text-white" />
          </div>
        </button>
      </div>

      {/* Connect for Success */}
      <Dialog open={openPanel === "twelve-grand"} onOpenChange={(open) => setOpenPanel(open ? "twelve-grand" : null)}>
        <DialogContent className="max-w-xl w-[95vw] max-h-[88vh] overflow-y-auto">
          <DialogTitle className="sr-only">Connect for Success</DialogTitle>
          <DialogDescription className="sr-only">About Connect for Success</DialogDescription>
          <div className="px-2 py-4">
            <p className="text-xs font-medium uppercase tracking-wider text-gray-500">Now building</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-gray-900">Connect for Success (C4S)</h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              A behavioral intelligence platform that helps managers and teams communicate better, reducing workplace
              friction and saving companies time and money.
            </p>
            <a
              href="https://investinconnection.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-black"
            >
              Learn more at investinconnection.com
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </DialogContent>
      </Dialog>

      {/* All videos */}
      <Dialog open={openPanel === "watch"} onOpenChange={(open) => setOpenPanel(open ? "watch" : null)}>
        <DialogContent className="max-w-6xl w-[95vw] max-h-[88vh] overflow-y-auto p-0">
          <DialogTitle className="sr-only">Watch</DialogTitle>
          <DialogDescription className="sr-only">
            Selected work across content operations, brand storytelling, and live events
          </DialogDescription>
          <WatchSection embedded />
        </DialogContent>
      </Dialog>

      {/* Full career */}
      <Dialog open={openPanel === "experience"} onOpenChange={(open) => setOpenPanel(open ? "experience" : null)}>
        <DialogContent className="max-w-3xl w-[95vw] max-h-[88vh] overflow-y-auto p-0">
          <DialogTitle className="sr-only">Career</DialogTitle>
          <DialogDescription className="sr-only">Professional experience</DialogDescription>
          <ExperienceTimeline embedded />
        </DialogContent>
      </Dialog>
    </div>
  );
}
