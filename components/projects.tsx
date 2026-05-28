"use client";

import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white">Featured Projects</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          
        <div key={0} className="md:col-span-2 group relative rounded-2xl overflow-hidden border border-white/5 hover:border-white/20 transition-all">
          <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1779989064/launchfolio/projects-pic/jh5i2rgpqq4bet0jae5g.png" alt="AutoCP" className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
            <h3 className="text-xl font-bold text-white mb-1">AutoCP</h3>
            <p className="text-sm text-gray-300 mb-3">React.js · Node.js · Express.js · MongoDB · Fine Tune · Hugging Face · Gemini API</p>
            <div className="flex gap-4">
              <a href="https://auto-cp.vercel.app/" target="_blank" className="flex items-center gap-1.5 text-sm font-medium text-white underline"><ExternalLink className="w-4 h-4" /> Live</a>
              <a href="https://github.com/DurjoyGH/AutoCP" target="_blank" className="flex items-center gap-1.5 text-sm text-gray-400 underline"><Github className="w-4 h-4" /> Code</a>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}