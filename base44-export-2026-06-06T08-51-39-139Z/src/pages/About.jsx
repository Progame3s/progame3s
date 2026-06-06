const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from "react";
import { motion } from "framer-motion";
import { Youtube, Gamepad2, Heart, Zap, Target, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const LOGO_URL = "https://media.db.com/images/public/user_69ea36dc72841f12084db157/0a599a48f_channels4_profile.jpg";

const milestones = [
  { icon: Star, title: "Kanaal Gestart", description: "Het avontuur begon met een passie voor Minecraft en gaming." },
  { icon: Target, title: "Eerste 100 Subscribers", description: "Een geweldige mijlpaal voor onze groeiende community!" },
  { icon: Zap, title: "Dagelijkse Content", description: "We werken hard aan regelmatige uploads voor jullie." },
];

export default function About() {
  return (
    <div className="min-h-screen py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 rounded-3xl bg-primary/20 blur-2xl" />
            <img
              src={LOGO_URL}
              alt="ProGame3s"
              className="relative w-32 h-32 rounded-3xl ring-4 ring-primary/30 shadow-2xl"
            />
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl mb-4">
            Over <span className="text-primary">ProGame3s</span>
          </h1>
          <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto leading-relaxed">
            Welkom! Ik ben de creator achter ProGame3s. Mijn passie is gaming,
            en dan vooral Minecraft. Op mijn kanaal deel ik mijn avonturen,
            tutorials, challenges en nog veel meer met jullie!
          </p>
        </motion.div>

        {/* Story */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="rounded-2xl bg-card border border-border p-8 sm:p-10">
            <h2 className="font-heading text-2xl mb-6 flex items-center gap-3">
              <Heart className="w-6 h-6 text-primary" />
              Mijn Verhaal
            </h2>
            <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
              <p>
                Het begon allemaal met een liefde voor Minecraft. Uren lang
                bouwen, ontdekken en avonturen beleven - dat wilde ik delen met
                de wereld. Zo ontstond ProGame3s!
              </p>
              <p>
                Mijn doel is om leuke, vermakelijke content te maken waar
                iedereen van kan genieten. Of je nu een ervaren gamer bent of
                net begint, er is altijd iets voor jou op mijn kanaal.
              </p>
              <p>
                Ik waardeer elke subscriber, elke like en elk comment enorm.
                Jullie support motiveert mij om door te gaan en steeds betere
                content te maken!
              </p>
            </div>
          </div>
        </motion.div>

        {/* Milestones */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="font-heading text-2xl text-center mb-10">
            Onze <span className="text-primary">Reis</span>
          </h2>
          <div className="space-y-6">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="flex gap-5 p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <milestone.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-sm mb-1">{milestone.title}</h3>
                  <p className="text-sm text-muted-foreground font-body">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center rounded-2xl bg-gradient-to-br from-primary/10 to-accent/5 border border-primary/20 p-10"
        >
          <Gamepad2 className="w-10 h-10 text-primary mx-auto mb-4" />
          <h2 className="font-heading text-2xl mb-3">Word onderdeel van de community!</h2>
          <p className="text-muted-foreground font-body mb-6 max-w-md mx-auto">
            Abonneer op het kanaal en mis nooit een video. Samen maken we het
            gaming avontuur nog leuker!
          </p>
          <a
            href="https://youtube.com/@progame3s"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button size="lg" className="gap-2 font-body px-8 bg-primary hover:bg-primary/90 text-primary-foreground">
              <Youtube className="w-5 h-5" />
              Abonneer Nu
            </Button>
          </a>
        </motion.div>
      </div>
    </div>
  );
}