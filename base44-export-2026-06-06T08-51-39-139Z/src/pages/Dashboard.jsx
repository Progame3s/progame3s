const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { motion } from "framer-motion";
import { Users, Mail, Plus, Send, FileText, Trash2, ArrowLeft, Video, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import NewsletterEditor from "../components/dashboard/NewsletterEditor";
import SubscribersList from "../components/dashboard/SubscribersList";
import NewsletterList from "../components/dashboard/NewsletterList";
import VideoManager from "../components/dashboard/VideoManager";
import ChannelStatsEditor from "../components/dashboard/ChannelStatsEditor";

export default function Dashboard() {
  const [view, setView] = useState("overview"); // overview | new | subscribers | newsletters | videos
  const [editingNewsletter, setEditingNewsletter] = useState(null);

  const queryClient = useQueryClient();

  const { data: subscribers = [] } = useQuery({
    queryKey: ["subscribers"],
    queryFn: () => db.entities.NewsletterSubscriber.list()
  });

  const { data: newsletters = [] } = useQuery({
    queryKey: ["newsletters"],
    queryFn: () => db.entities.Newsletter.list("-created_date")
  });

  const handleNew = () => {
    setEditingNewsletter(null);
    setView("new");
  };

  const handleEdit = (nl) => {
    setEditingNewsletter(nl);
    setView("new");
  };

  const handleSaved = () => {
    queryClient.invalidateQueries({ queryKey: ["newsletters"] });
    setView("newsletters");
  };

  const stats = [
  { label: "Abonnees", value: subscribers.length, icon: Users, color: "text-primary" },
  { label: "Nieuwsbrieven", value: newsletters.length, icon: Mail, color: "text-accent" },
  { label: "Verzonden", value: newsletters.filter((n) => n.status === "sent").length, icon: Send, color: "text-green-400" },
  { label: "Concepten", value: newsletters.filter((n) => n.status === "draft").length, icon: FileText, color: "text-muted-foreground" }];

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            {view !== "overview" &&
            <Button variant="ghost" size="icon" onClick={() => setView("overview")}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
            }
            <div>
              <h1 className="font-heading text-3xl">Dashboard</h1>
              <p className="text-muted-foreground font-body text-sm mt-1">ProGame3s beheer</p>
            </div>
          </div>
          <Link to="/">
            <Button variant="outline" className="font-body border-border hover:bg-secondary text-sm">
              ← Terug naar site
            </Button>
          </Link>
        </div>

        {view === "overview" &&
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {stats.map((s) =>
            <div key={s.label} className="bg-card border border-border rounded-xl p-5">
                  <s.icon className={`w-5 h-5 mb-3 ${s.color}`} />
                  <p className={`font-heading text-2xl ${s.color}`}>{s.value}</p>
                  <p className="text-muted-foreground text-sm font-body mt-1">{s.label}</p>
                </div>
            )}
            </div>

            {/* Actions */}
            <div className="grid sm:grid-cols-3 gap-4">
              <button onClick={handleNew} className="group p-6 bg-card border border-border rounded-xl hover:border-primary/40 transition-all text-left">
                <Plus className="w-6 h-6 text-primary mb-3" />
                <p className="font-heading text-sm mb-1">Nieuwe nieuwsbrief</p>
                <p className="text-muted-foreground text-xs font-body">Schrijf en verstuur een nieuwsbrief</p>
              </button>
              <button onClick={() => setView("newsletters")} className="group p-6 bg-card border border-border rounded-xl hover:border-primary/40 transition-all text-left">
                <Mail className="w-6 h-6 text-accent mb-3" />
                <p className="font-heading text-sm mb-1">Nieuwsbrieven</p>
                <p className="text-muted-foreground text-xs font-body">Bekijk alle nieuwsbrieven</p>
              </button>
              

            
              <button onClick={() => setView("videos")} className="group p-6 bg-card border border-border rounded-xl hover:border-primary/40 transition-all text-left">
                <Video className="w-6 h-6 text-blue-400 mb-3" />
                <p className="font-heading text-sm mb-1">Video's beheren</p>
                <p className="text-muted-foreground text-xs font-body">Voeg video's toe en beheer ze</p>
              </button>
              <button onClick={() => setView("stats")} className="group p-6 bg-card border border-border rounded-xl hover:border-primary/40 transition-all text-left">
                <Youtube className="w-6 h-6 text-red-400 mb-3" />
                <p className="font-heading text-sm mb-1">Kanaal statistieken</p>
                <p className="text-muted-foreground text-xs font-body">Update abonnees & video teller</p>
              </button>
            </div>
          </motion.div>
        }

        {view === "new" &&
        <NewsletterEditor
          newsletter={editingNewsletter}
          subscribers={subscribers}
          onSaved={handleSaved} />

        }

        {view === "newsletters" &&
        <NewsletterList
          newsletters={newsletters}
          onEdit={handleEdit}
          onNew={handleNew}
          onRefresh={() => queryClient.invalidateQueries({ queryKey: ["newsletters"] })} />

        }

        {view === "subscribers" &&
        <SubscribersList subscribers={subscribers} />
        }

        {view === "videos" &&
        <VideoManager />
        }

        {view === "stats" &&
        <ChannelStatsEditor />
        }
      </div>
    </div>);

}