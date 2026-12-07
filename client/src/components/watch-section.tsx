import { useQuery } from "@tanstack/react-query";
import { Play, X } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import type { Video } from "@shared/schema";

export const categoryGroups = [
  {
    name: "Content Operations & Digital Learning",
    description: "Building and managing high-quality educational content that reaches millions.",
  },
  {
    name: "Brand Strategy & Product Storytelling",
    description: "Turning complex products and services into clear, compelling video stories.",
  },
  {
    name: "Experiential Partnerships & Live Events",
    description: "Connecting brands with culture through unforgettable live music and experiential events.",
  },
];

export default function WatchSection({ embedded = false }: { embedded?: boolean }) {
  const [openDialog, setOpenDialog] = useState<string | null>(null);

  const { data: videos = [], isLoading } = useQuery<Video[]>({
    queryKey: ["/api/videos"],
    queryFn: async () => {
      const response = await fetch("/api/videos");
      if (!response.ok) throw new Error("Failed to fetch videos");
      return response.json();
    },
  });

  // Function to convert video URL to embed format
  const getEmbedUrl = (url: string) => {
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    } else if (url.includes('vimeo.com/')) {
      const videoId = url.split('/').pop()?.split('?')[0];
      return `https://player.vimeo.com/video/${videoId}?autoplay=1`;
    }
    return url;
  };

  if (isLoading) {
    return (
      <section id="watch" className="bg-white px-6 py-10">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="aspect-video animate-pulse rounded-lg bg-gray-100" />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="watch" className={embedded ? "bg-white px-6 py-8 sm:px-10 sm:py-10" : "bg-white py-20"}>
      <div className="mx-auto max-w-6xl">
        <header className="mb-10">
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">Watch</h2>
          <p className="mt-2 text-gray-600">Content that educates, entertains, and informs.</p>
          <p className="mt-1 text-sm text-gray-500">
            245 videos produced · 29.8M+ views on YouTube · 2.7M+ learners on LinkedIn Learning
          </p>
        </header>

        <div className="space-y-12">
          {categoryGroups.map((group) => {
            const groupVideos = videos.filter((video) => video.category === group.name);
            if (groupVideos.length === 0) return null;
            return (
              <div key={group.name}>
                <div className="mb-5 border-b border-gray-200 pb-3">
                  <h3 className="text-lg font-semibold tracking-tight text-gray-900">{group.name}</h3>
                  <p className="text-sm text-gray-500">{group.description}</p>
                </div>
                <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                  {groupVideos.map((video) => {
                    return (
            <Dialog key={video.id} open={openDialog === video.id.toString()} onOpenChange={(open) => {
              setOpenDialog(open ? video.id.toString() : null);
            }}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  aria-label={`Watch ${video.title}`}
                  className="group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
                >
                  <div className="relative overflow-hidden rounded-lg">
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      className="aspect-video w-full object-cover transition-opacity duration-300 group-hover:opacity-85"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90">
                        <Play className="ml-0.5 h-5 w-5 text-black" fill="currentColor" />
                      </div>
                    </div>
                    <span className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-[11px] text-white tabular-nums">
                      {video.duration}
                    </span>
                  </div>
                  <h4 className="mt-3 font-medium text-gray-900">{video.title}</h4>
                  <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-gray-600">{video.description}</p>
                  <p className="mt-1 text-sm text-gray-400">{video.year}</p>
                </button>
              </DialogTrigger>
              
              <DialogContent className="max-w-4xl w-[95vw] max-h-[88vh] overflow-hidden rounded-xl p-0">
                <DialogTitle className="sr-only">{video.title}</DialogTitle>
                <DialogDescription className="sr-only">{video.description}</DialogDescription>
                <div className="relative">
                  <button
                    onClick={() => setOpenDialog(null)}
                    className="absolute top-4 right-4 z-10 rounded-full border border-white/20 bg-black/50 p-2 text-white backdrop-blur-sm transition-all hover:bg-black/70"
                  >
                    <X size={20} />
                  </button>
                  
                  <div className="aspect-video">
                    <iframe
                      src={getEmbedUrl(video.vimeoUrl)}
                      title={video.title}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  
                  <div className="p-4 sm:p-6">
                    <h3 className="text-xl font-semibold tracking-tight text-gray-900">{video.title}</h3>
                    <p className="mt-2 leading-relaxed text-gray-600">{video.description}</p>
                    <p className="mt-3 text-sm text-gray-500">
                      {video.category} · {video.year} · {video.duration}
                    </p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {videos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No featured videos available.</p>
          </div>
        )}
      </div>
    </section>
  );
}