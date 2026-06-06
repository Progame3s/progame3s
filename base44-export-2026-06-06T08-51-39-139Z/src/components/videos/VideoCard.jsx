import React from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

function getYoutubeId(url) {
  if (!url) return null;
  const match = url.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

export default function VideoCard({ video, index }) {
  // Support both DB objects (youtube_url) and legacy static objects (url, thumbnail)
  const url = video.youtube_url || video.url;
  const ytId = getYoutubeId(url);
  const thumbnail = video.thumbnail || (ytId ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` : null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
    >
      <a href={url} target="_blank" rel="noopener noreferrer" className="block">
        <div className="group rounded-xl overflow-hidden bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 cursor-pointer">
          <div className="relative aspect-video overflow-hidden">
            {thumbnail && (
              <img
                src={thumbnail}
                alt={video.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            )}
            <div className="absolute inset-0 bg-background/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-lg">
                <Play className="w-6 h-6 text-primary-foreground ml-1" fill="currentColor" />
              </div>
            </div>
            {video.tag && (
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-md bg-primary/90 text-primary-foreground text-xs font-medium font-body">
                  {video.tag}
                </span>
              </div>
            )}
          </div>
          <div className="p-5">
            <h3 className="font-heading text-sm mb-2 group-hover:text-primary transition-colors line-clamp-2">
              {video.title}
            </h3>
            {video.description && (
              <p className="text-sm text-muted-foreground font-body line-clamp-2">
                {video.description}
              </p>
            )}
          </div>
        </div>
      </a>
    </motion.div>
  );
}