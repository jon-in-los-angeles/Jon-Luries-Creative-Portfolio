import { ArrowUpRight } from "lucide-react";
import { recognition } from "@/lib/recognition";

export default function RecognitionList({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ul className="space-y-3">
      {recognition.map((item) => (
        <li key={`${item.award}-${item.year}-${item.work}`}>
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="group block">
            <p className={`text-sm font-medium ${dark ? "text-white" : "text-gray-900"}`}>
              {item.award}, {item.year} — {item.honor}.
            </p>
            <p className={`text-sm ${dark ? "text-gray-400" : "text-gray-600"}`}>
              <span className="underline-offset-4 group-hover:underline">{item.work}</span> · {item.role}.
              <ArrowUpRight className="ml-1 inline h-3.5 w-3.5 align-[-2px] opacity-60" />
            </p>
          </a>
        </li>
      ))}
    </ul>
  );
}
