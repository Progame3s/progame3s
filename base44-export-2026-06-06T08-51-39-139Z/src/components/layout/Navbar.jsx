const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Youtube, Gamepad2, LayoutDashboard, LogIn, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const LOGO_URL = "https://media.db.com/images/public/user_69ea36dc72841f12084db157/0a599a48f_channels4_profile.jpg";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Video's", path: "/videos" },
  { label: "Over Ons", path: "/about" },
  { label: "Nieuws", path: "/nieuwsbrieven" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();

  useEffect(() => {
    db.auth.me().then((user) => {
      setIsLoggedIn(true);
      if (user?.role === "admin") setIsAdmin(true);
    }).catch(() => {
      setIsLoggedIn(false);
    });
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={LOGO_URL}
              alt="ProGame3s"
              className="w-10 h-10 rounded-lg ring-2 ring-primary/50 group-hover:ring-primary transition-all"
            />
            <span className="font-heading text-lg tracking-wide text-foreground">
              PRO<span className="text-primary">GAME3S</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-body font-medium transition-all ${
                  location.pathname === link.path
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isAdmin && (
              <Link to="/dashboard">
                <Button size="sm" variant="ghost" className="ml-1 gap-2 font-body text-muted-foreground hover:text-foreground">
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Button>
              </Link>
            )}
            <a
              href="https://youtube.com/@progame3s"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="sm" className="ml-3 gap-2 font-body bg-primary hover:bg-primary/90 text-primary-foreground">
                <Youtube className="w-4 h-4" />
                Abonneer
              </Button>
            </a>
            {isLoggedIn ? (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => db.auth.logout()}
                className="ml-1 gap-2 font-body text-muted-foreground hover:text-foreground"
              >
                <LogOut className="w-4 h-4" />
                Uitloggen
              </Button>
            ) : (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => db.auth.redirectToLogin()}
                className="ml-1 gap-2 font-body text-muted-foreground hover:text-foreground"
              >
                <LogIn className="w-4 h-4" />
                Inloggen
              </Button>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-sm font-body font-medium transition-all ${
                    location.pathname === link.path
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {isAdmin && (
                <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block">
                  <Button variant="ghost" className="w-full gap-2 font-body text-muted-foreground hover:text-foreground justify-start">
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Button>
                </Link>
              )}
              <a
                href="https://youtube.com/@progame3s"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button className="w-full gap-2 mt-2 font-body bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Youtube className="w-4 h-4" />
                  Abonneer
                </Button>
              </a>
              {isLoggedIn ? (
                <Button
                  variant="ghost"
                  onClick={() => db.auth.logout()}
                  className="w-full gap-2 font-body text-muted-foreground hover:text-foreground justify-start"
                >
                  <LogOut className="w-4 h-4" />
                  Uitloggen
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  onClick={() => db.auth.redirectToLogin()}
                  className="w-full gap-2 font-body text-muted-foreground hover:text-foreground justify-start"
                >
                  <LogIn className="w-4 h-4" />
                  Inloggen
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}