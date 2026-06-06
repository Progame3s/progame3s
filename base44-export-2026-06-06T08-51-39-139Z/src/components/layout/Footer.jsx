const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState } from "react";
import { Youtube, Heart, Send } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const LOGO_URL = "https://media.db.com/images/public/user_69ea36dc72841f12084db157/0a599a48f_channels4_profile.jpg";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    await db.entities.NewsletterSubscriber.create({ email });
    setDone(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Newsletter strip */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-8 mb-8 border-b border-border">
          <p className="text-sm text-muted-foreground font-body">
            🎮 Mis geen enkele video — schrijf je in voor updates!
          </p>
          {done ? (
            <p className="text-sm text-primary font-body font-medium">✓ Ingeschreven!</p>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2 w-full sm:w-auto">
              <Input
                type="email"
                placeholder="jouw@email.nl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-background border-border font-body text-sm h-9 w-full sm:w-52"
              />
              <Button type="submit" size="sm" className="gap-1.5 font-body bg-primary hover:bg-primary/90 text-primary-foreground shrink-0">
                <Send className="w-3.5 h-3.5" />
                Inschrijven
              </Button>
            </form>
          )}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="ProGame3s" className="w-8 h-8 rounded-lg" />
            <span className="font-heading text-sm tracking-wide">
              PRO<span className="text-primary">GAME3S</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://youtube.com/@progame3s"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-secondary hover:bg-primary/10 hover:text-primary transition-all"
            >
              <Youtube className="w-5 h-5" />
            </a>
          </div>

          <p className="text-xs text-muted-foreground font-body flex items-center gap-1">
            Gemaakt met <Heart className="w-3 h-3 text-primary fill-primary" /> door ProGame3s
          </p>
        </div>
      </div>
    </footer>
  );
}