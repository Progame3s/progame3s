const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Youtube, Save } from "lucide-react";

export default function ChannelStatsEditor() {
  const queryClient = useQueryClient();
  const [subs, setSubs] = useState("");
  const [videos, setVideos] = useState("");

  const { data: statsList = [] } = useQuery({
    queryKey: ["channel-stats"],
    queryFn: () => db.entities.ChannelStats.list(),
  });

  const stats = statsList[0];

  useEffect(() => {
    if (stats) {
      setSubs(String(stats.subscribers ?? ""));
      setVideos(String(stats.video_count ?? ""));
    }
  }, [stats]);

  const saveMutation = useMutation({
    mutationFn: () => {
      const data = { subscribers: Number(subs), video_count: Number(videos) };
      if (stats) return db.entities.ChannelStats.update(stats.id, data);
      return db.entities.ChannelStats.create(data);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["channel-stats"] }),
  });

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <Youtube className="w-5 h-5 text-primary" />
        <h2 className="font-heading text-xl">Kanaal statistieken</h2>
      </div>
      <div className="space-y-4 max-w-sm">
        <div>
          <label className="text-sm font-body text-muted-foreground mb-1.5 block">Aantal abonnees</label>
          <Input
            type="number"
            value={subs}
            onChange={(e) => setSubs(e.target.value)}
            placeholder="bijv. 46"
            className="bg-background border-border font-body"
          />
        </div>
        <div>
          <label className="text-sm font-body text-muted-foreground mb-1.5 block">Aantal video's</label>
          <Input
            type="number"
            value={videos}
            onChange={(e) => setVideos(e.target.value)}
            placeholder="bijv. 5"
            className="bg-background border-border font-body"
          />
        </div>
        <Button
          onClick={() => saveMutation.mutate()}
          disabled={saveMutation.isPending}
          className="gap-2 font-body bg-primary text-primary-foreground"
        >
          <Save className="w-4 h-4" />
          {saveMutation.isPending ? "Opslaan..." : "Opslaan"}
        </Button>
        {saveMutation.isSuccess && (
          <p className="text-sm text-primary font-body">Opgeslagen!</p>
        )}
      </div>
    </div>
  );
}