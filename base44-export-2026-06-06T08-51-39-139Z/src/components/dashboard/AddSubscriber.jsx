const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserPlus } from "lucide-react";

export default function AddSubscriber({ onAdded }) {
  const [email, setEmail] = useState("");
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (email) => db.entities.NewsletterSubscriber.create({ email }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subscribers"] });
      setEmail("");
      onAdded?.();
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) mutation.mutate(email.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <Input
        type="email"
        placeholder="E-mailadres toevoegen"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="bg-background border-border font-body"
        required
      />
      <Button type="submit" disabled={mutation.isPending} className="gap-2 font-body bg-primary text-primary-foreground flex-shrink-0">
        <UserPlus className="w-4 h-4" />
        Toevoegen
      </Button>
    </form>
  );
}