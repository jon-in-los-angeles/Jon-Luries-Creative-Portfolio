import { Mail, Linkedin } from "lucide-react";

export type ViewMode = "welcome" | "dashboard" | "timeline" | "theatre" | "gallery";

const views: { id: ViewMode; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "timeline", label: "Timeline" },
  { id: "theatre", label: "Theatre" },
  { id: "gallery", label: "Gallery" },
];

export default function Navigation({
  view,
  onViewChange,
}: {
  view: ViewMode;
  onViewChange: (view: ViewMode) => void;
}) {
  const dark = view === "theatre";

  return (
    <nav
      className={`z-50 w-full flex-shrink-0 border-b px-4 sm:px-6 ${
        dark ? "border-white/10 bg-black text-white" : "border-gray-200 bg-white text-gray-900"
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
        <button
          onClick={() => onViewChange("welcome")}
          className="text-[15px] font-semibold tracking-tight"
          aria-label="Jon Lurie, home"
        >
          Jon Lurie
        </button>

        <div className="flex items-center gap-5 text-sm sm:gap-6">
          {views.map(({ id, label }) => {
            const active = view === id;
            return (
              <button
                key={id}
                onClick={() => onViewChange(id)}
                aria-current={active ? "page" : undefined}
                className={`py-1 transition-colors ${
                  active
                    ? `underline decoration-accent decoration-2 underline-offset-[10px] ${dark ? "text-white" : "text-gray-900"}`
                    : dark
                      ? "text-gray-400 hover:text-white"
                      : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {label}
              </button>
            );
          })}
          <span className={`hidden h-4 w-px sm:block ${dark ? "bg-white/15" : "bg-gray-200"}`} />
          <a
            href="mailto:jlurie.12@gmail.com"
            className={`hidden sm:block ${dark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900"}`}
            aria-label="Email"
          >
            <Mail size={16} />
          </a>
          <a
            href="https://linkedin.com/in/jlurie"
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:block ${dark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900"}`}
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
        </div>
      </div>
    </nav>
  );
}
