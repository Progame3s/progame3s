const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { motion } from "framer-motion";
import { Mail, Calendar } from "lucide-react";

export default function Nieuwsbrieven() {
  const [selected, setSelected] = useState(null);

  const { data: newsletters = [], isLoading } = useQuery({
    queryKey: ["newsletters-public"],
    queryFn: () => db.entities.Newsletter.filter({ status: "sent" }, "-created_date"),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Mail className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-primary tracking-wide uppercase font-body">Updates</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl mb-4">
            Nieuws<span className="text-primary">brieven</span>
          </h1>
          <p className="text-muted-foreground font-body max-w-md mx-auto">
            Lees alle updates en nieuws van ProGame3s
          </p>
        </motion.div>

        {newsletters.length === 0 ? (
          <div className="text-center py-20">
            <Mail className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground font-body">Nog geen nieuwsbrieven verstuurd.</p>
          </div>
        ) : selected ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-2xl p-8"
          >
            <button
              onClick={() => setSelected(null)}
              className="text-sm text-muted-foreground hover:text-foreground font-body mb-6 flex items-center gap-1 transition-colors"
            >
              ← Terug naar overzicht
            </button>
            <div className="flex items-center gap-2 text-xs text-muted-foreground font-body mb-4">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(selected.created_date).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" })}
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl mb-6">{selected.subject}</h2>
            <div className="prose prose-invert max-w-none font-body text-foreground/90 whitespace-pre-wrap leading-relaxed">
              {selected.content}
            </div>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {newsletters.map((nl, index) => (
              <motion.button
                key={nl.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 }}
                onClick={() => setSelected(nl)}
                className="w-full text-left bg-card border border-border rounded-xl p-6 hover:border-primary/30 hover:bg-card/80 transition-all group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-heading text-base mb-2 group-hover:text-primary transition-colors">
                      {nl.subject}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body line-clamp-2">
                      {nl.content}
                    </p>
                  </div>
                  <div className="flex-shrink-0 text-xs text-muted-foreground font-body flex items-center gap-1 mt-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(nl.created_date).toLocaleDateString("nl-NL", { day: "numeric", month: "short" })}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}