"use client";

import { motion } from "framer-motion";
import { Code, Database, Server, Terminal } from "lucide-react";

interface SkillItem {
  name: string;
}

const frontendSkills: SkillItem[] = [
  { name: "React.js" },
  { name: "TypeScript" },
  { name: "JavaScript" },
  { name: "HTML5 & CSS3" },
  { name: "Bootstrap" }
];

const backendSkills: SkillItem[] = [
  { name: "Node.js" },
  { name: "Express.js" },
  { name: "Django" },
  { name: "RESTful APIs" }
];

const databaseSkills: SkillItem[] = [
  { name: "MongoDB" },
  { name: "PostgreSQL" },
  { name: "Database Design" }
];

const languageSkills: SkillItem[] = [
  { name: "JavaScript" },
  { name: "TypeScript" },
  { name: "Python" }
];

// Official tech logo URLs from Devicon CDN
const techLogos = [
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg"
];

export default function Skills() {
  return (
    <section id="skills" className="relative z-20 bg-[#121212] py-24 px-4 sm:px-8 md:px-24 border-t border-white/5 overflow-hidden">
      
      {/* Background Loop of Official Logos (Faded scrolling behind) */}
      <div className="absolute inset-0 z-0 flex flex-col justify-center gap-16 opacity-[0.03] pointer-events-none select-none">
        
        {/* Row 1: Left scrolling slowly */}
        <div className="flex w-full overflow-hidden whitespace-nowrap [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]">
          <div className="flex gap-20 w-max animate-marquee-left-slow pr-20 items-center">
            {[...techLogos, ...techLogos, ...techLogos].map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`logo-l-${i}`}
                src={src}
                alt="Tech Logo"
                className="w-16 h-16 md:w-20 md:h-20 object-contain grayscale"
              />
            ))}
          </div>
        </div>

        {/* Row 2: Right scrolling slowly */}
        <div className="flex w-full overflow-hidden whitespace-nowrap [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]">
          <div className="flex gap-20 w-max animate-marquee-right-slow pr-20 items-center">
            {[...techLogos, ...techLogos, ...techLogos].reverse().map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`logo-r-${i}`}
                src={src}
                alt="Tech Logo"
                className="w-16 h-16 md:w-20 md:h-20 object-contain grayscale"
              />
            ))}
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 border-b border-white/10 pb-8"
        >
          <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">
            Technical Skills
          </h3>
          <p className="text-zinc-400 max-w-xl text-lg font-light">
            A classification of my core engineering toolkit, backed by scalable backend and responsive frontend layers.
          </p>
        </motion.div>

        {/* Foreground Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Card 1: Frontend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-zinc-950/85 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-6 md:p-8 flex flex-col hover:border-zinc-700 transition-all duration-300 shadow-xl"
          >
            <div className="flex items-center gap-2 mb-6 border-b border-zinc-900 pb-4">
              <Code className="w-5 h-5 text-zinc-400" />
              <h4 className="text-lg font-bold text-white tracking-tight">Frontend</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {frontendSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors duration-200 cursor-default"
                >
                  <span className="text-xs md:text-sm font-semibold text-zinc-300">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Backend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-zinc-950/85 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-6 md:p-8 flex flex-col hover:border-zinc-700 transition-all duration-300 shadow-xl"
          >
            <div className="flex items-center gap-2 mb-6 border-b border-zinc-900 pb-4">
              <Server className="w-5 h-5 text-zinc-400" />
              <h4 className="text-lg font-bold text-white tracking-tight">Backend</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {backendSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors duration-200 cursor-default"
                >
                  <span className="text-xs md:text-sm font-semibold text-zinc-300">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 3: Databases */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-zinc-950/85 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-6 md:p-8 flex flex-col hover:border-zinc-700 transition-all duration-300 shadow-xl"
          >
            <div className="flex items-center gap-2 mb-6 border-b border-zinc-900 pb-4">
              <Database className="w-5 h-5 text-zinc-400" />
              <h4 className="text-lg font-bold text-white tracking-tight">Databases</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {databaseSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors duration-200 cursor-default"
                >
                  <span className="text-xs md:text-sm font-semibold text-zinc-300">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Languages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-zinc-950/85 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-6 md:p-8 flex flex-col hover:border-zinc-700 transition-all duration-300 shadow-xl"
          >
            <div className="flex items-center gap-2 mb-6 border-b border-zinc-900 pb-4">
              <Terminal className="w-5 h-5 text-zinc-400" />
              <h4 className="text-lg font-bold text-white tracking-tight">Languages</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {languageSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors duration-200 cursor-default"
                >
                  <span className="text-xs md:text-sm font-semibold text-zinc-300">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
