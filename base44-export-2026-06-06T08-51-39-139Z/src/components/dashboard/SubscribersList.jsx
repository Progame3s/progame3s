const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from "react";
import { Users, Mail, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import AddSubscriber from "./AddSubscriber";

export default function SubscribersList({ subscribers }) {
  const queryClient = useQueryClient();
  const deleteMutation = useMutation({
    mutationFn: (id) => db.entities.NewsletterSubscriber.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["subscribers"] }),
  });

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <Users className="w-5 h-5 text-primary" />
        <h2 className="font-heading text-xl">Abonnees ({subscribers.length})</h2>
      </div>
      <AddSubscriber />

      {subscribers.length === 0 ? (
        <p className="text-muted-foreground font-body text-sm text-center py-10">
          Nog geen abonnees.
        </p>
      ) : (
        <div className="space-y-2">
          {subscribers.map((sub) => (
            <div
              key={sub.id}
              className="flex items-center gap-3 px-4 py-3 rounded-lg bg-background border border-border"
            >
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span className="font-body text-sm">{sub.email}</span>
              <span className="ml-auto text-xs text-muted-foreground font-body">
                {new Date(sub.created_date).toLocaleDateString("nl-NL")}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => deleteMutation.mutate(sub.id)}
                className="text-muted-foreground hover:text-destructive h-7 w-7"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}