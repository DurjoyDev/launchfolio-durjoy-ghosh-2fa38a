"use client";

import { Github, Linkedin, Twitter, Mail, Phone, FileText, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 text-center">
      <div className="max-w-2xl mx-auto">
        <span className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{ color: "var(--color-primary)" }}>Contact</span>
        <h2 className="text-4xl font-bold text-white mb-4">Get In Touch</h2>
        <p className="text-gray-400 mb-10">Have a project in mind or want to connect? I'd love to hear from you!</p>
        <div className="flex flex-col items-center gap-4">
          <a href="mailto:200120.cse@student.just.edu.bd" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold btn-primary transition-opacity hover:opacity-90">
            <Mail className="w-5 h-5" /> 200120.cse@student.just.edu.bd
          </a>
          <p className="flex items-center gap-2 text-gray-400">
            <Phone className="w-5 h-5" /> +8801859093806
          </p>
          <a href="https://res.cloudinary.com/des0whrgl/raw/upload/v1779988799/launchfolio/resumes/pmcuslc8cjxr3o01xkib" target="_blank" download className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-white border border-white/20 hover:border-white/40 transition-colors mt-2">
            <FileText className="w-5 h-5" /> Download Resume
          </a>
        </div>
        <div className="flex gap-4 justify-center mt-8 flex-wrap">
          <a href="https://github.com/DurjoyGH" target="_blank" className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 text-gray-300 hover:border-white/30 transition-all hover:-translate-y-0.5"><Github className="w-4 h-4" /><span>GitHub</span></a>
            <a href="https://linkedin.com/in/durjoy-ghosh-just" target="_blank" className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 text-gray-300 hover:border-white/30 transition-all hover:-translate-y-0.5"><Linkedin className="w-4 h-4" /><span>LinkedIn</span></a>
        </div>
      </div>
    </section>
  );
}