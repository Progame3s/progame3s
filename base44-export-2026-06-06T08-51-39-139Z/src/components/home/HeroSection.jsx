const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Youtube, Play, Sparkles, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";

const LOGO_URL = "https://media.db.com/images/public/user_69ea36dc72841f12084db157/0a599a48f_channels4_profile.jpg";

function formatCount(n) {
  if (n === null || n === undefined) return "...";
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace(".0", "") + "M";
  if (n >= 1000) return (n / 1000).toFixed(1).replace(".0", "") + "K";
  return String(n);
}

export default function HeroSection() {
  const { data: statsList = [] } = useQuery({
    queryKey: ["channel-stats"],
    queryFn: () => db.entities.ChannelStats.list(),
  });
  const stats = statsList[0];
  const subscribers = stats?.subscribers ?? null;
  const videoCount = stats?.video_count ?? null;

  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_hsl(120_60%_45%_/_0.03),_transparent_70%)]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(hsl(120 60% 45%) 1px, transparent 1px), linear-gradient(90deg, hsl(120 60% 45%) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="mb-8"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-primary/20 blur-2xl animate-glow" />
              <img
                src={LOGO_URL}
                alt="ProGame3s"
                className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-3xl ring-4 ring-primary/30 shadow-2xl animate-float"
              />
            </div>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-medium text-primary tracking-wide uppercase">Gaming Content Creator</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-heading text-5xl sm:text-7xl lg:text-8xl tracking-tight mb-6"
          >
            PRO<span className="text-primary">GAME3S</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-10 font-body leading-relaxed"
          >
            Welkom bij Progame3s! Hier vind je de beste Minecraft en Roblox content,
            tutorials, let's plays en nog veel meer gaming avonturen.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="https://youtube.com/@progame3s"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="gap-2 font-body text-base px-8 bg-primary hover:bg-primary/90 text-primary-foreground">
                <Youtube className="w-5 h-5" />
                Bekijk het kanaal
              </Button>
            </a>
            <a href="#latest-videos">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 font-body text-base px-8 border-border hover:bg-secondary"
              >
                <Play className="w-5 h-5" />
                Laatste video's
              </Button>
            </a>
            <a
              href="https://discord.gg/P5GqdxjVdv"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="gap-2 font-body text-base px-8 bg-[#5865F2] hover:bg-[#4752C4] text-white"
              >
                <MessageCircle className="w-5 h-5" />
                Join Discord
              </Button>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-16 grid grid-cols-3 gap-8 sm:gap-16"
          >
            {[
              { label: "Video's", value: formatCount(videoCount) },
              { label: "Subscribers", value: formatCount(subscribers) },
              { label: "Games", value: "MC & Roblox" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-heading text-2xl sm:text-3xl text-primary">{stat.value}</p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1 font-body">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}