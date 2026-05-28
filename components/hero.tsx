"use client";

import { Github, Linkedin, Twitter } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="anim-glow">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm mb-6" style={{ backgroundColor: "var(--color-card-bg)", color: "var(--color-primary)" }}>
            <span>Software Engineer</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Hi, I'm<br />
            <span style={{ color: "var(--color-primary)" }}>Durjoy Ghosh</span>
          </h1>
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">Hi, I'm Durjoy Ghosh, a Software Engineer specializing in full-stack development. With expertise in React.js, Next.js, Node.js, and cloud technologies like AWS, I craft seamless digital experiences. Passionate about clean code, efficient architecture, and continuous learning.</p>
          <div className="flex gap-4 flex-wrap">
            <a href="#projects" className="px-6 py-3 rounded-xl font-semibold btn-primary transition-all hover:opacity-90 hover:-translate-y-0.5">
              Explore My Work
            </a>
            <a href="#contact" className="px-6 py-3 rounded-xl font-semibold text-gray-300 border border-white/10 hover:border-white/30 transition-colors">
              Let's Collaborate
            </a>
          </div>
          <div className="flex gap-4 mt-8">
            <a href="https://github.com/DurjoyGH" target="_blank" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm transition-colors"><Github className="w-5 h-5" /><span>GitHub</span></a>
            <a href="https://linkedin.com/in/durjoy-ghosh-just" target="_blank" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm transition-colors"><Linkedin className="w-5 h-5" /><span>LinkedIn</span></a>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="w-72 h-72 rounded-2xl overflow-hidden border-4 flex-shrink-0" style={{ borderColor: "var(--color-primary)" }}>
          <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1779988813/launchfolio/user-pic/ejegjdbi2vrt5e0o9gml.png" alt="Durjoy Ghosh" className="w-full h-full object-cover" />
        </div>
        </div>
      </div>
    </section>
  );
}