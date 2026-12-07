import { ArrowRight, ArrowUpRight, Award } from "lucide-react";
import type { ViewMode } from "@/components/navigation";
import { WEBBY_2026_URL } from "@/lib/recognition";

const paths: { id: Exclude<ViewMode, "welcome">; title: string; description: string }[] = [
  {
    id: "dashboard",
    title: "Dashboard",
    description: "Impact, recognition and career at a glance.",
  },
  {
    id: "timeline",
    title: "Timeline",
    description: "Each role, with the work produced during it.",
  },
  {
    id: "theatre",
    title: "Theatre",
    description: "Selected video work, on the big screen.",
  },
  {
    id: "gallery",
    title: "Gallery",
    description: "Behind the scenes: sessions, festivals and campaign art.",
  },
];

export default function WelcomeView({ onSelect }: { onSelect: (view: ViewMode) => void }) {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-16">
        <h1 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">Jon Lurie</h1>
        <p className="mt-4 text-lg leading-relaxed text-gray-600 sm:text-xl">
          Creative producer and partnerships strategist with 10+ years delivering high-impact digital content and
          experiential campaigns for Spotify, Heineken, Squarespace, Shure, and more.
        </p>

        <a
          href={WEBBY_2026_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 inline-flex w-fit items-center gap-2 rounded-md border border-gray-200 px-3 py-1.5 text-sm text-gray-700 transition-colors hover:border-gray-400 hover:text-gray-900"
        >
          <Award className="h-4 w-4 text-accent" />
          2026 Webby Award Honoree — Best Thought Leadership
          <ArrowUpRight className="h-3.5 w-3.5 text-gray-400 transition-colors group-hover:text-gray-900" />
        </a>

        <nav className="mt-14" aria-label="Ways to browse the portfolio">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-500">Browse the work</p>
          <ul className="divide-y divide-gray-200 border-y border-gray-200">
            {paths.map((path) => (
              <li key={path.id}>
                <button
                  onClick={() => onSelect(path.id)}
                  className="group flex w-full items-baseline gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
                >
                  <span className="w-24 flex-shrink-0 font-medium text-gray-900 sm:w-28">{path.title}</span>
                  <span className="flex-1 text-sm text-gray-500 sm:text-base">{path.description}</span>
                  <ArrowRight className="h-4 w-4 flex-shrink-0 self-center text-gray-300 transition-colors group-hover:text-gray-900" />
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500">
          <a href="mailto:jlurie.12@gmail.com" className="hover:text-gray-900">
            jlurie.12@gmail.com
          </a>
          <a href="https://linkedin.com/in/jlurie" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900">
            linkedin.com/in/jlurie
          </a>
          <span>Los Angeles, CA</span>
        </div>
      </div>
    </div>
  );
}
