"use client";

import { motion } from "framer-motion";
import { Shield, Database, LayoutGrid } from "lucide-react";

interface ProjectItem {
  title: string;
  category: string;
  period: string;
  description: string;
  details: string[];
  tags: string[];
  icon: React.ReactNode;
}

const projects: ProjectItem[] = [
  {
    title: "ASP eSign Gateway Frontend",
    category: "Enterprise System",
    period: "Oct 2025 – Present",
    description: "A modern, type-safe, multi-tenant frontend dashboard for the eSign Gateway Service, segregating public auth, super operator, and portal operator contexts.",
    details: [
      "Secured HttpOnly cookie authorization and automated token-refresh Axios interceptors.",
      "Centralized React Query mutation cache globally mapping API error codes into Toast alerts.",
      "Partitioned tenant environments using Next.js Route Groups for strict layout and routing isolation."
    ],
    tags: ["Next.js 16", "React 19", "TypeScript 5", "React Query v5", "Zustand v5", "Shadcn UI"],
    icon: <LayoutGrid className="w-5 h-5 text-zinc-400" />
  },
  {
    title: "Thief Detection System",
    category: "AI & Computer Vision",
    period: "Oct 2024 – Mar 2025",
    description: "Automated facial recognition security system utilizing OpenCV and ML algorithms to identify intruders. Integrates instant alert triggers and a responsive control panel.",
    details: [
      "Developed facial recognition algorithms using OpenCV and Python to accurately identify and flag intruders in real-time.",
      "Integrated instant alert mechanisms including automated messaging and system alarm triggers upon breach detection.",
      "Designed a clean, responsive admin dashboard using Django, HTML5, CSS3, and SQL to monitor live logs and camera feeds."
    ],
    tags: ["Python", "OpenCV", "Django", "Machine Learning", "SQL", "HTML5/CSS3"],
    icon: <Shield className="w-5 h-5 text-zinc-400" />
  },
  {
    title: "Hostel Information System",
    category: "Full Stack MERN",
    period: "June 2022 – Dec 2022",
    description: "A complete MERN stack application designed with a robust admin workspace to coordinate user roles, room allocations, hostel bookings, and transaction audits.",
    details: [
      "Built secure RESTful APIs using Express.js and Node.js for high-throughput data exchanges with MongoDB.",
      "Designed and implemented an admin control panel to manage hostellers, room vacancies, and booking confirmations.",
      "Implemented secure JWT-based authentication, password hashing, and client-side data validation schemas."
    ],
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "JWT Auth"],
    icon: <Database className="w-5 h-5 text-zinc-400" />
  }
];

export default function Projects() {
  return (
    <section id="projects" className="relative z-20 bg-[#121212] py-24 px-4 sm:px-8 md:px-24 border-t border-white/5 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 flex flex-col md:flex-row justify-between items-end border-b border-zinc-800 pb-8"
        >
          <div>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">
              Featured Projects
            </h3>
            <p className="text-zinc-400 max-w-xl text-lg font-light">
              A curated selection of software applications, detailed with core features, architecture designs, and development toolkits.
            </p>
          </div>
          <div className="flex gap-4 mt-6 md:mt-0 font-mono text-xs text-zinc-500">
            <span>PROJECTS // ARCHIVE</span>
          </div>
        </motion.div>

        {/* Projects List (Vertical layout stacked downwards) */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative p-6 md:p-8 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 hover:border-white/10 rounded-2xl transition-all duration-300 overflow-hidden shadow-xl"
            >
              <div className="z-10 relative grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left Side: Info & Actions (5 Columns) */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 uppercase tracking-widest mb-3">
                      {project.icon}
                      {project.category}
                    </div>

                    <h4 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                      {project.title}
                    </h4>
                    
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded mt-3">
                      {project.period}
                    </span>

                    <p className="text-zinc-400 font-light text-sm md:text-base leading-relaxed mt-4">
                      {project.description}
                    </p>
                  </div>

                </div>

                {/* Right Side: Features & Tech Stack (7 Columns) */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-6 lg:border-l lg:border-zinc-900 lg:pl-8">
                  <div>
                    <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-4">
                      Highlights & Features
                    </span>
                    <ul className="space-y-3">
                      {project.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-zinc-400 text-xs md:text-sm font-light leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 mt-2 flex-shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-zinc-900">
                    <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest block mb-2.5">
                      Development Stack
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-[10px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
