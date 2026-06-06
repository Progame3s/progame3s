const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import VideoCard from "@/components/videos/VideoCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { motion } from "framer-motion";

export default function Videos() {
  const { data: allVideos = [], isLoading } = useQuery({
    queryKey: ["videos"],
    queryFn: () => db.entities.Video.list("-created_date"),
  });

  const videos = allVideos.filter((v) => v.type !== "short");
  const shorts = allVideos.filter((v) => v.type === "short");

  return (
    <div className="min-h-screen py-16 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="font-heading text-4xl sm:text-5xl mb-4">
          Alle <span className="text-primary">Content</span>
        </h1>
        <p className="text-muted-foreground font-body max-w-md mx-auto">
          Bekijk alle video's en shorts van ProGame3s
        </p>
      </motion.div>

      <Tabs defaultValue="videos">
        <TabsList className="mb-8">
          <TabsTrigger value="videos">Video's ({videos.length})</TabsTrigger>
          <TabsTrigger value="shorts">Shorts ({shorts.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="videos">
          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
          ) : videos.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">Nog geen video's beschikbaar.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video, i) => (
                <VideoCard key={video.id} video={video} index={i} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="shorts">
          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
          ) : shorts.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">Nog geen shorts beschikbaar.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {shorts.map((video, i) => (
                <VideoCard key={video.id} video={video} index={i} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}