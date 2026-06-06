import React from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

function getYoutubeId(url) {
  if (!url) return null;
  const match = url.match(/(?:shorts\/|v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

export default function ShortCard({ short, index }) {
  const ytId = getYoutubeId(short.youtube_url);
  const thumbnail = ytId
    ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`
    : null;

  return (
    <motion.a
      href={short.youtube_url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group block"
    >
      <div className="relative aspect-[9/16] rounded-xl overflow-hidden bg-card border border-border">
        {thumbnail && (
          <img
            src={thumbnail}
            alt={short.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center shadow-lg">
            <Play className="w-5 h-5 text-primary-foreground fill-primary-foreground ml-0.5" />
          </div>
        </div>
        {/* Tag badge */}
        {short.tag && (
          <div className="absolute top-2 left-2">
            <span className="text-xs bg-primary/90 text-primary-foreground px-2 py-0.5 rounded font-body font-medium">
              {short.tag}
            </span>
          </div>
        )}
        {/* Short badge */}
        <div className="absolute top-2 right-2">
          <span className="text-xs bg-black/70 text-white px-2 py-0.5 rounded font-body font-medium">
            Short
          </span>
        </div>
      </div>
      <p className="mt-2 text-sm font-body font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
        {short.title}
      </p>
    </motion.a>
  );
}