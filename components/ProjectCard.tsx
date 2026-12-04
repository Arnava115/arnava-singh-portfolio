"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  problem: string;
  approach: string;
  result: string;
  stack: readonly string[];
  links: readonly { text: string; href: string }[];
  color: string;
  details?: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 md:p-10 hover:border-white/20 transition-all duration-300">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
          <div>
            <div className="text-sm text-white/60 mb-2">{project.category}</div>
            <h3 className="text-3xl md:text-4xl font-display font-bold mb-2">
              {project.title}
            </h3>
            <p className="text-lg text-[oklch(0.76_0.18_154)]">{project.subtitle}</p>
          </div>
          
          {/* Visual Element */}
          <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center shrink-0`}>
            <div className="w-16 h-16 border-2 border-white/40 rounded-lg" />
          </div>
        </div>

        {/* Description */}
        <p className="text-white/70 mb-8 text-lg leading-relaxed">
          {project.description}
        </p>

        {/* Details Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div>
            <div className="text-sm font-medium text-white/60 mb-2">Problem</div>
            <p className="text-sm text-white/80">{project.problem}</p>
          </div>
          <div>
            <div className="text-sm font-medium text-white/60 mb-2">Approach</div>
            <p className="text-sm text-white/80">{project.approach}</p>
          </div>
          <div>
            <div className="text-sm font-medium text-white/60 mb-2">Result</div>
            <p className="text-sm text-white/80">{project.result}</p>
          </div>
        </div>

        {/* Stack */}
        <div className="mb-6">
          <div className="text-sm font-medium text-white/60 mb-3">Stack</div>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-white/[0.05] border border-white/10 rounded-full text-xs text-white/70"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Links */}
        {project.links.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {project.links.map((link, i) => (
              <a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 hover:border-white/40 hover:bg-white/5 rounded-full text-sm transition-colors"
              >
                {link.text}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        )}

        {/* Additional Details */}
        {project.details && (
          <details className="mt-6 group/details">
            <summary className="cursor-pointer text-sm text-white/60 hover:text-white/80 transition-colors">
              Technical details
            </summary>
            <p className="mt-3 text-sm text-white/70 leading-relaxed pl-4 border-l-2 border-white/10">
              {project.details}
            </p>
          </details>
        )}
      </div>
    </motion.article>
  );
}
