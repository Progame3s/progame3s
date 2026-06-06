const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Save } from "lucide-react";

export default function NewsletterEditor({ newsletter, subscribers, onSaved }) {
  const [subject, setSubject] = useState(newsletter?.subject || "");
  const [content, setContent] = useState(newsletter?.content || "");
  const [sending, setSending] = useState(false);

  const saveMutation = useMutation({
    mutationFn: (data) =>
      newsletter
        ? db.entities.Newsletter.update(newsletter.id, data)
        : db.entities.Newsletter.create(data),
    onSuccess: onSaved,
  });

  const handleSaveDraft = () => {
    saveMutation.mutate({ subject, content, status: "draft" });
  };

  const handleSend = async () => {
    setSending(true);
    // Save as sent
    await (newsletter
      ? db.entities.Newsletter.update(newsletter.id, { subject, content, status: "sent" })
      : db.entities.Newsletter.create({ subject, content, status: "sent" }));

    // Send emails via integration
    for (const sub of subscribers) {
      await db.integrations.Core.SendEmail({
        to: sub.email,
        subject,
        body: content,
        from_name: "ProGame3s",
      });
    }
    setSending(false);
    onSaved();
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 sm:p-8">
      <h2 className="font-heading text-xl mb-6">
        {newsletter ? "Nieuwsbrief bewerken" : "Nieuwe nieuwsbrief"}
      </h2>

      <div className="space-y-4">
        <div>
          <label className="text-sm text-muted-foreground font-body mb-1.5 block">Onderwerp</label>
          <Input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Onderwerp van de nieuwsbrief..."
            className="bg-background border-border font-body"
          />
        </div>

        <div>
          <label className="text-sm text-muted-foreground font-body mb-1.5 block">Inhoud</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Schrijf hier de inhoud van je nieuwsbrief..."
            rows={12}
            className="w-full rounded-lg bg-background border border-border px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring resize-none"
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-muted-foreground font-body">
            Wordt verzonden naar <span className="text-primary font-medium">{subscribers.length} abonnees</span>
          </p>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handleSaveDraft}
              disabled={!subject || !content || saveMutation.isPending}
              className="gap-2 font-body border-border hover:bg-secondary"
            >
              <Save className="w-4 h-4" />
              Opslaan als concept
            </Button>
            <Button
              onClick={handleSend}
              disabled={!subject || !content || sending}
              className="gap-2 font-body bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Send className="w-4 h-4" />
              {sending ? "Verzenden..." : `Versturen naar ${subscribers.length} abonnees`}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}