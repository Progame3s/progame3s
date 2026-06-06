import React from "react";
import { motion } from "framer-motion";
import { Gamepad2, Video, Users, Trophy } from "lucide-react";

const features = [
  {
    icon: Gamepad2,
    title: "Minecraft & Roblox",
    description: "Survival series, creative builds, Roblox games en meer gaming avonturen.",
  },
  {
    icon: Video,
    title: "Regelmatige Uploads",
    description: "Nieuwe video's zodat je altijd iets leuks hebt om te kijken.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Word onderdeel van onze groeiende gaming community!",
    url: "https://discord.gg/VXQ5y7wASN",
  },
  {
    icon: Trophy,
    title: "Challenges",
    description: "Leuke challenges en competities met andere spelers.",
  },
];

export default function ChannelInfo() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl mb-4">
            Wat vind je op <span className="text-primary">ons kanaal</span>?
          </h2>
          <p className="text-muted-foreground font-body max-w-lg mx-auto">
            ProGame3s brengt je de beste gaming content
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {feature.url ? (
                <a
                  href={feature.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-sm mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">
                    {feature.description}
                  </p>
                </a>
              ) : (
                <div className="group p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-sm mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}