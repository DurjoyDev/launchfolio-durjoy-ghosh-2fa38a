"use client";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: "linear-gradient(180deg, var(--color-nav-bg) 0%, transparent 100%)" }}>
      <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1779988813/launchfolio/user-pic/ejegjdbi2vrt5e0o9gml.png" alt="Durjoy Ghosh" className="w-8 h-8 rounded-full object-cover" />
      <span className="font-semibold text-white">Durjoy</span>
    
        </a>
        <div className="hidden md:flex items-center gap-10 text-sm font-medium uppercase tracking-widest">
          
            <a href="#about" className="nav-link">About</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#contact" className="nav-link">Contact</a>
        </div>
        <a href="#contact" className="hidden md:inline-flex px-6 py-2.5 rounded-lg text-sm font-bold btn-primary transition-all hover:scale-105">
          Hire Me
        </a>
      </div>
    </nav>
  );
}