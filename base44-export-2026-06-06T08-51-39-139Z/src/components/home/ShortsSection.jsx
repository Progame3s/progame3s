const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from "react";
import { motion } from "framer-motion";
import { Play, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

function getYoutubeId(url) {
  if (!url) return null;
  const match = url.match(/(?:shorts\/|v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

export default function ShortsSection() {
  const { data: allVideos = [] } = useQuery({
    queryKey: ["videos"],
    queryFn: () => db.entities.Video.list("-created_date"),
  });

  const shorts = allVideos.filter((v) => v.type === "short").slice(0, 5);

  if (shorts.length === 0) return null;

  return (
    <section className="py-24 relative">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl mb-4">
            Recente <span className="text-primary">Shorts</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-md mx-auto">
            Korte snelle gaming clips
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {shorts.map((short, index) => {
            const ytId = getYoutubeId(short.youtube_url);
            const thumbnail = ytId ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` : null;
            return (
              <motion.a
                key={short.id}
                href={short.youtube_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 text-primary-foreground fill-primary-foreground ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute top-2 right-2">
                    <span className="text-xs bg-black/70 text-white px-2 py-0.5 rounded font-body font-medium">Short</span>
                  </div>
                </div>
                <p className="mt-2 text-sm font-body font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                  {short.title}
                </p>
              </motion.a>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/videos">
            <Button variant="outline" size="lg" className="gap-2 font-body border-border hover:bg-secondary">
              Alle shorts bekijken
              <ExternalLink className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}