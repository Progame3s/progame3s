const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    await db.entities.NewsletterSubscriber.create({ email });
    await db.integrations.Core.SendEmail({
      to: email,
      subject: "Welkom bij de ProGame3s nieuwsbrief! 🎮",
      body: `Hey gamer!\n\nBedankt voor je inschrijving op de ProGame3s nieuwsbrief!\n\nJe bent als eerste op de hoogte van nieuwe video's, updates en gaming content over Minecraft, Roblox en meer.\n\nTot snel op het kanaal!\n👉 https://youtube.com/@progame3s\n\n— ProGame3s`,
    });
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent" />
      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Mail className="w-7 h-7 text-primary" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl mb-4">
            Blijf op de <span className="text-primary">hoogte</span>
          </h2>
          <p className="text-muted-foreground font-body mb-8">
            Schrijf je in voor onze nieuwsbrief en mis nooit meer een nieuwe video of content update!
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3 text-primary"
            >
              <CheckCircle className="w-10 h-10" />
              <p className="font-heading text-lg">Bedankt voor je inschrijving!</p>
              <p className="text-muted-foreground text-sm font-body">Je hoort het als er nieuwe content is.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="jouw@email.nl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-card border-border font-body"
              />
              <Button type="submit" className="gap-2 font-body bg-primary hover:bg-primary/90 text-primary-foreground">
                <Send className="w-4 h-4" />
                Inschrijven
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}