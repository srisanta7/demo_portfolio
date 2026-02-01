import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { staggerContainer, scaleIn } from '../utils/animations';

const projects = [
  {
    title: "Neon Finance",
    category: "Fintech Dashboard",
    image: "https://picsum.photos/800/600?random=1",
    tech: ["React", "Recharts", "Tailwind"],
    demoLink: "#",
    codeLink: "#"
  },
  {
    title: "Aura Commerce",
    category: "E-Commerce Platform",
    image: "https://picsum.photos/800/600?random=2",
    tech: ["Next.js", "Stripe", "Zustand"],
    demoLink: "#",
    codeLink: "#"
  },
  {
    title: "Zenith Task",
    category: "Productivity App",
    image: "https://picsum.photos/800/600?random=3",
    tech: ["React", "Firebase", "Framer Motion"],
    demoLink: "#",
    codeLink: "#"
  },
  {
    title: "Echo Social",
    category: "Social Network",
    image: "https://picsum.photos/800/600?random=4",
    tech: ["TypeScript", "Node.js", "Socket.io"],
    demoLink: "#",
    codeLink: "#"
  }
];

const Projects: React.FC = () => {
  return (
    <section id="work" className="py-24 bg-[#0a0f1e]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Selected Work</h2>
            <p className="text-slate-400 max-w-lg">A glimpse into my recent development projects. Each piece is crafted with attention to detail and performance.</p>
          </div>
          <a href="#" className="hidden md:block text-blue-400 hover:text-blue-300 font-medium transition-colors">View All Projects -></a>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              variants={scaleIn}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-800"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    {project.tech.map(t => (
                      <span key={t} className="text-xs font-bold px-2 py-1 bg-blue-600/20 text-blue-400 rounded-md backdrop-blur-sm border border-blue-500/10">{t}</span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
                  <p className="text-slate-300 mb-6">{project.category}</p>
                  
                  <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    <a href={project.demoLink} className="p-3 bg-white text-dark rounded-full hover:bg-blue-500 hover:text-white transition-colors">
                      <ExternalLink size={20} />
                    </a>
                    <a href={project.codeLink} className="p-3 bg-white/10 text-white border border-white/20 rounded-full hover:bg-white hover:text-dark transition-colors">
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center md:hidden">
          <a href="#" className="text-blue-400 font-medium">View All Projects -></a>
        </div>
      </div>
    </section>
  );
};

export default Projects;