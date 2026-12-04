"use client";

import { siteContent } from "@/content";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Mail, 
  Download, 
  ExternalLink,
  ArrowRight,
  Code2,
  Briefcase,
  GraduationCap,
  Award,
  BookOpen,
  MapPin,
} from "lucide-react";
import { useEffect, useState } from "react";
import { CommandMenu } from "@/components/CommandMenu";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ProjectCard } from "@/components/ProjectCard";
import { Nav } from "@/components/Nav";
import { GitHub, LinkedIn } from "@/components/Icons";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <main className="relative overflow-x-hidden">
      <div className="fixed inset-0 noise-bg pointer-events-none" />
      <CommandMenu />
      <Nav />
      
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-6 py-16 md:py-24">
        <motion.div 
          style={{ opacity, scale }}
          className="max-w-5xl mx-auto text-center space-y-6 md:space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-white/70 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            {siteContent.hero.status} · {siteContent.meta.location}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-gradient"
          >
            {siteContent.hero.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl lg:text-3xl text-white/80 max-w-3xl mx-auto font-light"
          >
            {siteContent.hero.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-base md:text-lg text-white/60 max-w-2xl mx-auto"
          >
            {siteContent.hero.description}
          </motion.p>

          {/* Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pt-8 md:pt-12 max-w-4xl mx-auto"
          >
            {siteContent.hero.metrics.map((metric, i) => (
              <div key={i} className="text-center space-y-2">
                <div className="text-3xl md:text-4xl font-display font-bold text-[oklch(0.76_0.18_154)]">
                  {metric.prefix}
                  <AnimatedCounter value={metric.value} />
                  {metric.suffix}
                </div>
                <div className="text-xs md:text-sm text-white/60">{metric.label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-6 md:pt-8"
          >
            <a
              href={siteContent.hero.cta.primary.href}
              className="group inline-flex items-center gap-2 px-6 py-3 bg-[oklch(0.76_0.18_154)] hover:bg-[oklch(0.66_0.18_154)] text-black font-medium rounded-full transition-colors"
            >
              {siteContent.hero.cta.primary.text}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 hover:border-white/40 hover:bg-white/5 rounded-full transition-colors"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
            <div className="flex items-center gap-3">
              <a
                href={siteContent.hero.cta.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-white/20 hover:border-white/40 hover:bg-white/5 rounded-full transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedIn className="w-5 h-5" />
              </a>
              <a
                href={siteContent.hero.cta.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-white/20 hover:border-white/40 hover:bg-white/5 rounded-full transition-colors"
                aria-label="GitHub"
              >
                <GitHub className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="work" className="relative scroll-mt-28 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Built with intent. Backed by evidence.
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              From consumer apps to financial intelligence. A few things I&apos;ve taken from question to working product.
            </p>
          </motion.div>

          <div className="space-y-12">
            {siteContent.projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="scroll-mt-28 relative py-24 px-6 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <Briefcase className="w-12 h-12 mx-auto mb-4 text-[oklch(0.76_0.18_154)]" />
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Early-stage pace. Real ownership.
            </h2>
            <p className="text-lg text-white/60">
              Comfortable working between the spreadsheet, the product and the people making it happen.
            </p>
          </motion.div>

          <div className="space-y-8">
            {siteContent.experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-8 before:absolute before:left-0 before:top-2 before:w-px before:h-full before:bg-gradient-to-b before:from-[oklch(0.76_0.18_154)] before:to-transparent"
              >
                <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-[oklch(0.76_0.18_154)] -translate-x-[3.5px]" />
                <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                    <h3 className="text-xl font-display font-semibold">{exp.company}</h3>
                    <span className="text-sm text-white/60">{exp.period}</span>
                  </div>
                  <p className="text-[oklch(0.76_0.18_154)] font-medium mb-3">{exp.role}</p>
                  <p className="text-white/70 mb-4">{exp.description}</p>
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-white/60">
                        <span className="text-[oklch(0.76_0.18_154)] mt-1">→</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Honours Section */}
      <section id="education" className="scroll-mt-28 relative py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <GraduationCap className="w-12 h-12 mx-auto mb-4 text-[oklch(0.76_0.18_154)]" />
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Physics trained. Founder minded.
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              I started in physics, moved into fintech, and found that I enjoy the same thing in both: understanding how a system works, then making it work better.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {siteContent.education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/[0.03] border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors"
              >
                <h3 className="text-xl font-display font-semibold mb-2">{edu.institution}</h3>
                <p className="text-[oklch(0.76_0.18_154)] font-medium mb-2">{edu.degree}</p>
                <p className="text-sm text-white/60 mb-2">{edu.period}</p>
                <p className="text-sm text-white/80">{edu.distinction}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white/[0.03] border border-white/10 rounded-xl p-6"
          >
            <h3 className="text-lg font-display font-semibold mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-[oklch(0.76_0.18_154)]" />
              Curiosity beyond the curriculum
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {siteContent.honours.map((honour, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-white/70">
                  <span className="text-[oklch(0.76_0.18_154)] mt-1">·</span>
                  <span>{honour}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="scroll-mt-28 relative py-16 md:py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-[oklch(0.76_0.18_154)]" />
              Research
            </h2>
          </motion.div>

          <div className="space-y-4">
            {siteContent.research.map((paper, i) => (
              <motion.div
                key={paper.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/[0.03] border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                  <h3 className="text-lg font-display font-semibold md:pr-6">
                    {paper.title}
                  </h3>
                  <span className="text-sm text-white/60 shrink-0">{paper.year}</span>
                </div>
                <p className="text-sm text-[oklch(0.76_0.18_154)] font-medium mb-3">
                  {paper.authorship} · {paper.field}
                </p>
                <p className="text-sm text-white/70 mb-4">{paper.description}</p>
                <a
                  href={paper.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
                >
                  Read paper
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="scroll-mt-28 relative py-24 px-6 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Code2 className="w-12 h-12 mx-auto mb-4 text-[oklch(0.76_0.18_154)]" />
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Skills & Expertise
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white/[0.03] border border-white/10 rounded-xl p-6"
            >
              <h3 className="text-lg font-display font-semibold mb-4">Technical</h3>
              <div className="flex flex-wrap gap-2">
                {siteContent.skills.technical.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-white/[0.05] border border-white/10 rounded-full text-sm text-white/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white/[0.03] border border-white/10 rounded-xl p-6"
            >
              <h3 className="text-lg font-display font-semibold mb-4">Domains</h3>
              <div className="flex flex-wrap gap-2">
                {siteContent.skills.domains.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-white/[0.05] border border-white/10 rounded-full text-sm text-white/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="scroll-mt-28 relative py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white/[0.03] border border-white/10 rounded-xl p-8 md:p-12"
          >
            <div className="prose prose-invert prose-lg max-w-none">
              {siteContent.about.content.split('\n\n').map((paragraph, i) => (
                <p key={i} className="text-white/70 leading-relaxed mb-4 last:mb-0">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-28 relative py-24 px-6 bg-white/[0.02]">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <MapPin className="w-12 h-12 mx-auto text-[oklch(0.76_0.18_154)]" />
            <h2 className="text-4xl md:text-5xl font-display font-bold">
              {siteContent.contact.headline}
            </h2>
            <p className="text-lg text-white/60">
              {siteContent.contact.subheadline}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
              <a
                href={`mailto:${siteContent.contact.email}`}
                className="group inline-flex items-center gap-2 px-6 py-3 bg-[oklch(0.76_0.18_154)] hover:bg-[oklch(0.66_0.18_154)] text-black font-medium rounded-full transition-colors"
              >
                <Mail className="w-4 h-4" />
                Get in touch
              </a>
              <a
                href={siteContent.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 hover:border-white/40 hover:bg-white/5 rounded-full transition-colors"
              >
                <LinkedIn className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={siteContent.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 hover:border-white/40 hover:bg-white/5 rounded-full transition-colors"
              >
                <GitHub className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-sm text-white/40">
          <p>© {new Date().getFullYear()} {siteContent.meta.name}. Built with Next.js, TypeScript & Tailwind CSS.</p>
        </div>
      </footer>
    </main>
  );
}
