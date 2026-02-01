import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Smartphone, Zap, Search, Globe, Database } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../utils/animations';

const services = [
  {
    icon: <Layout className="text-blue-400" size={32} />,
    title: "Web Development",
    description: "Building responsive, modern websites using React, Next.js, and Tailwind CSS that look great on all devices."
  },
  {
    icon: <Smartphone className="text-purple-400" size={32} />,
    title: "Mobile First Design",
    description: "Ensuring your site is perfectly optimized for mobile users, offering a seamless experience on the go."
  },
  {
    icon: <Zap className="text-yellow-400" size={32} />,
    title: "Performance Optimization",
    description: "Speed matters. I optimize every line of code and asset to ensure lightning-fast load times."
  },
  {
    icon: <Search className="text-green-400" size={32} />,
    title: "SEO Best Practices",
    description: "Structuring your site so it ranks higher on search engines and reaches your target audience effectively."
  },
  {
    icon: <Globe className="text-cyan-400" size={32} />,
    title: "API Integration",
    description: "Seamlessly connecting your frontend with complex backend services, payment gateways, and third-party tools."
  },
  {
    icon: <Database className="text-pink-400" size={32} />,
    title: "CMS Integration",
    description: "Empowering you to manage your content easily with Headless CMS solutions like Sanity or Strapi."
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-dark relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-white mb-4"
          >
            My Expertise
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 100 }}
            viewport={{ once: true }}
            className="h-1 bg-blue-600 mx-auto rounded-full"
          />
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={fadeInUp}
              className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="mb-6 p-4 rounded-xl bg-dark/50 w-fit group-hover:scale-110 transition-transform duration-300 border border-white/5">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;