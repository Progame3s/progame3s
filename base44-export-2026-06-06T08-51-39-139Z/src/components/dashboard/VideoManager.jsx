const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Trash2, Star, StarOff, Youtube } from "lucide-react";

function getYoutubeId(url) {
  const match = url?.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

function VideoForm({ onSave, onCancel }) {
  const [form, setForm] = useState({ title: "", youtube_url: "", description: "", tag: "Gaming", type: "video", featured: false });

  return (
    <div className="bg-card border border-border rounded-xl p-6 mb-6 space-y-4">
      <h3 className="font-heading text-sm text-primary">Nieuwe video toevoegen</h3>
      <Input
        placeholder="Titel"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        className="bg-background border-border font-body"
      />
      <Input
        placeholder="YouTube URL (bijv. https://www.youtube.com/watch?v=...)"
        value={form.youtube_url}
        onChange={(e) => setForm({ ...form, youtube_url: e.target.value })}
        className="bg-background border-border font-body"
      />
      <Input
        placeholder="Beschrijving"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="bg-background border-border font-body"
      />
      <select
        value={form.tag}
        onChange={(e) => setForm({ ...form, tag: e.target.value })}
        className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm font-body text-foreground"
      >
        {["Minecraft", "Roblox", "Collab", "Unboxing", "Gaming"].map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>
      <select
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
        className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm font-body text-foreground"
      >
        <option value="video">Video</option>
        <option value="short">Short</option>
      </select>
      <label className="flex items-center gap-2 text-sm font-body text-muted-foreground cursor-pointer">
        <input
          type="checkbox"
          checked={form.featured}
          onChange={(e) => setForm({ ...form, featured: e.target.checked })}
          className="accent-primary"
        />
        Tonen op homepage (uitgelicht)
      </label>
      <div className="flex gap-2">
        <Button onClick={() => onSave(form)} className="font-body bg-primary text-primary-foreground">
          Opslaan
        </Button>
        <Button variant="outline" onClick={onCancel} className="font-body border-border">
          Annuleren
        </Button>
      </div>
    </div>
  );
}

export default function VideoManager() {
  const [showForm, setShowForm] = useState(false);
  const queryClient = useQueryClient();

  const { data: videos = [] } = useQuery({
    queryKey: ["videos"],
    queryFn: () => db.entities.Video.list("-created_date"),
  });

  const createMutation = useMutation({
    mutationFn: (data) => db.entities.Video.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["videos"] });
      setShowForm(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => db.entities.Video.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["videos"] }),
  });

  const toggleFeatured = useMutation({
    mutationFn: ({ id, featured }) => db.entities.Video.update(id, { featured }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["videos"] }),
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl">Video's beheren</h2>
        <Button onClick={() => setShowForm(true)} className="gap-2 font-body bg-primary text-primary-foreground">
          <Plus className="w-4 h-4" />
          Video toevoegen
        </Button>
      </div>

      {showForm && (
        <VideoForm
          onSave={(data) => createMutation.mutate(data)}
          onCancel={() => setShowForm(false)}
        />
      )}

      {videos.length === 0 ? (
        <p className="text-muted-foreground font-body text-sm text-center py-12">Nog geen video's toegevoegd.</p>
      ) : (
        <div className="space-y-3">
          {videos.map((video) => {
            const ytId = getYoutubeId(video.youtube_url);
            return (
              <div key={video.id} className="flex items-center gap-4 bg-card border border-border rounded-xl p-4">
                {ytId && (
                  <img
                    src={`https://img.youtube.com/vi/${ytId}/mqdefault.jpg`}
                    alt={video.title}
                    className="w-24 h-14 object-cover rounded-lg flex-shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-heading text-sm truncate">{video.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded font-body">{video.tag}</span>
                    {video.featured && <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded font-body">Homepage</span>}
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <a href={video.youtube_url} target="_blank" rel="noopener noreferrer">
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                      <Youtube className="w-4 h-4" />
                    </Button>
                  </a>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleFeatured.mutate({ id: video.id, featured: !video.featured })}
                    className={video.featured ? "text-accent" : "text-muted-foreground"}
                  >
                    {video.featured ? <Star className="w-4 h-4" fill="currentColor" /> : <StarOff className="w-4 h-4" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteMutation.mutate(video.id)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}