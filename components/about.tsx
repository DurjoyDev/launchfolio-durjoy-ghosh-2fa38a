"use client";

import { Github, Linkedin, Twitter } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-px" style={{ background: "var(--color-primary)" }} />
          <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: "var(--color-primary)" }}>About</span>
        </div>
        <div className="grid md:grid-cols-5 gap-12">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-bold text-white mb-4">About Me</h2>
            <p className="text-gray-500 text-sm leading-relaxed">I thrive on solving complex problems with elegant solutions. My journey in software development blends creativity with technical precision, ensuring robust and user-centric applications.</p>
            <div className="flex flex-col gap-3 mt-6">
              <a href="https://github.com/DurjoyGH" target="_blank" className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"><Github className="w-4 h-4" /><span>GitHub</span></a>
            <a href="https://linkedin.com/in/durjoy-ghosh-just" target="_blank" className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"><Linkedin className="w-4 h-4" /><span>LinkedIn</span></a>
            </div>
          </div>
          <div className="md:col-span-3">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">Hi, I'm Durjoy Ghosh, a Software Engineer specializing in full-stack development. With expertise in React.js, Next.js, Node.js, and cloud technologies like AWS, I craft seamless digital experiences. Passionate about clean code, efficient architecture, and continuous learning.</p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-4 rounded-2xl border border-white/5" style={{ background: "var(--color-card-bg)" }}>
                <span className="text-2xl font-bold text-white">20+</span>
                <p className="text-xs text-gray-500 mt-1">Technologies</p>
              </div>
              <div className="p-4 rounded-2xl border border-white/5" style={{ background: "var(--color-card-bg)" }}>
                <span className="text-2xl font-bold text-white">1+</span>
                <p className="text-xs text-gray-500 mt-1">Projects</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}