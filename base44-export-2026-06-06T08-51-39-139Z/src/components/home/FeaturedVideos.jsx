const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from "react";
import { motion } from "framer-motion";
import { Play, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

function getYoutubeId(url) {
  if (!url) return null;
  const match = url.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

export default function FeaturedVideos() {
  const { data: allVideos = [] } = useQuery({
    queryKey: ["videos"],
    queryFn: () => db.entities.Video.list("-created_date"),
  });

  const featured = allVideos.filter((v) => v.featured && v.type !== "short").slice(0, 3);

  if (featured.length === 0) return null;

  return (
    <section id="latest-videos" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl mb-4">
            Uitgelichte <span className="text-primary">Video's</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-md mx-auto">
            Bekijk onze meest populaire content
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((video, index) => {
            const ytId = getYoutubeId(video.youtube_url);
            const thumbnail = ytId ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` : null;
            return (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <a href={video.youtube_url} target="_blank" rel="noopener noreferrer" className="block group rounded-xl overflow-hidden bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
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
                    <h3 className="font-heading text-sm mb-2 group-hover:text-primary transition-colors line-clamp-1">
                      {video.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body line-clamp-2">
                      {video.description}
                    </p>
                  </div>
                </a>
              </motion.div>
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
              Alle video's bekijken
              <ExternalLink className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}