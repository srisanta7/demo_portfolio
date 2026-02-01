import React from 'react';
import { Github, Twitter, Linkedin, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="text-white font-display font-bold text-xl mb-2">Sterling<span className="text-blue-500">.dev</span></p>
          <p className="text-slate-500 text-sm">&copy; {new Date().getFullYear()} Alex Sterling. All rights reserved.</p>
        </div>

        <div className="flex items-center gap-6">
          <a href="#" className="text-slate-400 hover:text-white transition-colors"><Github size={20} /></a>
          <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
          <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;