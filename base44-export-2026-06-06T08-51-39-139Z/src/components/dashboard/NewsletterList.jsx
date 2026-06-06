const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from "react";
import { useMutation } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Mail, Plus, Pencil, Trash2, Send, FileText } from "lucide-react";

export default function NewsletterList({ newsletters, onEdit, onNew, onRefresh }) {
  const deleteMutation = useMutation({
    mutationFn: (id) => db.entities.Newsletter.delete(id),
    onSuccess: onRefresh,
  });

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Mail className="w-5 h-5 text-accent" />
          <h2 className="font-heading text-xl">Nieuwsbrieven ({newsletters.length})</h2>
        </div>
        <Button onClick={onNew} size="sm" className="gap-2 font-body bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="w-4 h-4" />
          Nieuwe nieuwsbrief
        </Button>
      </div>

      {newsletters.length === 0 ? (
        <p className="text-muted-foreground font-body text-sm text-center py-10">
          Nog geen nieuwsbrieven.
        </p>
      ) : (
        <div className="space-y-3">
          {newsletters.map((nl) => (
            <div
              key={nl.id}
              className="flex items-center gap-4 px-4 py-3 rounded-lg bg-background border border-border"
            >
              {nl.status === "sent" ? (
                <Send className="w-4 h-4 text-green-400 shrink-0" />
              ) : (
                <FileText className="w-4 h-4 text-muted-foreground shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <p className="font-body text-sm font-medium truncate">{nl.subject}</p>
                <p className="text-xs text-muted-foreground font-body">
                  {nl.status === "sent" ? "Verzonden" : "Concept"} · {new Date(nl.created_date).toLocaleDateString("nl-NL")}
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                {nl.status === "draft" && (
                  <Button variant="ghost" size="icon" onClick={() => onEdit(nl)}>
                    <Pencil className="w-4 h-4" />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteMutation.mutate(nl.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}