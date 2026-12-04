"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, 
  Briefcase, 
  GraduationCap, 
  BookOpen,
  Code2, 
  User, 
  Mail,
  Search,
} from "lucide-react";

const sections = [
  { id: "home", label: "Home", icon: Home },
  { id: "work", label: "Work", icon: Briefcase },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "research", label: "Research", icon: BookOpen },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "about", label: "About", icon: User },
  { id: "contact", label: "Contact", icon: Mail },
];

export function CommandMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const navigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  return (
    <>
      {/* Trigger hint */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 px-4 py-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full text-sm text-white/60 hover:text-white hover:border-white/20 transition-colors hidden md:flex items-center gap-2"
      >
        <Search className="w-4 h-4" />
        Quick navigation
        <kbd className="px-2 py-0.5 bg-white/10 rounded text-xs">⌘K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            />

            {/* Command Palette */}
            <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] px-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.2 }}
              >
                <Command className="w-full max-w-lg bg-black border border-white/20 rounded-xl shadow-2xl overflow-hidden">
                  <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
                    <Search className="w-5 h-5 text-white/40" />
                    <Command.Input
                      placeholder="Jump to section..."
                      className="flex-1 bg-transparent text-white placeholder:text-white/40 outline-none"
                    />
                  </div>
                  <Command.List className="max-h-[300px] overflow-y-auto p-2">
                    <Command.Empty className="px-4 py-8 text-center text-sm text-white/40">
                      No results found.
                    </Command.Empty>
                    {sections.map((section) => {
                      const Icon = section.icon;
                      return (
                        <Command.Item
                          key={section.id}
                          value={section.label}
                          onSelect={() => navigate(section.id)}
                          className="flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer hover:bg-white/5 data-[selected=true]:bg-white/10 transition-colors"
                        >
                          <Icon className="w-5 h-5 text-white/60" />
                          <span className="text-white">{section.label}</span>
                        </Command.Item>
                      );
                    })}
                  </Command.List>
                </Command>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
