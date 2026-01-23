import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const projects = [
  {
    title: "Gemini AI Chat App",
    description: "A high-performance AI interface leveraging Google’s Gemini Pro API to deliver real-time, context-aware conversations within a sleek, responsive React environment.",
    image: "/projects/project1.png",
    tags: ["React", "Context API", "API Integration", "Tailwind CSS"],
    github: "https://github.com/prakash17frontend-code/gemini-ai-clone",
    link: "https://gemini-ai-clone1.netlify.app/",
  },
  {
    title: "E-Commerce Web App",
    description: "A full-featured e-commerce solution with inventory management, payment processing, and analytics dashboard.",
    image: "/projects/project2.png",
    tags: ["React", "Context API", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/prakash17frontend-code/e-commerce",
    link: "https://e-commerce-shop-forever.netlify.app/",
  },
  {
    title: "Movie Discovery App",
    description: "A dynamic cinematic platform powered by the TMDB API, featuring real-time search, category filtering, and an immersive user interface for exploring global cinema.",
    image: "/projects/project3.png",
    tags: ["React", "TMDB API", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/prakash17frontend-code/movie-tmdb",
    link: "https://movie-tmdb-14.netlify.app/",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative bg-[#030303]">
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Technical Projects</h2>
          <p className="text-gray-400">Engineering-focused solutions with modern stacks.</p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group relative bg-[#0A0A0A] border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:border-primary/30"
            >
              {/* Image Area */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                
                {/* Fixed Overlay: Only shows on hover */}
                <div className="absolute inset-0 bg-black/70 flex items-center justify-center gap-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                  <a href={project.github} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 text-white hover:text-primary transition-colors">
                    <div className="p-3 bg-white/10 rounded-full border border-white/20"><Github size={24} /></div>
                    <span className="text-xs font-medium">Code</span>
                  </a>
                  <a href={project.link} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 text-white hover:text-primary transition-colors">
                    <div className="p-3 bg-white/10 rounded-full border border-white/20"><ArrowUpRight size={24} /></div>
                    <span className="text-xs font-medium">Demo</span>
                  </a>
                </div>
              </div>

              {/* Content Area */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-3 py-1 bg-white/5 text-[10px] text-gray-500 rounded-md border border-white/10 uppercase tracking-widest">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};