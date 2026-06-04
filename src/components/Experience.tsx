"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";

interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  bullets: string[];
  tags: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: "Graduate Software Development Intern",
    company: "Kerala State IT Mission",
    location: "Thiruvananthapuram, Kerala, India",
    period: "23 Sep 2025 – 02 May 2026",
    type: "On-Site",
    bullets: [
      "Developed the CM Event Scheduler, a full-stack web application utilizing React (Frontend) and Java (Backend) to schedule and track administrative events.",
      "Assisted in implementation, API design, and operational support for the eSign Project using Python (FastAPI), React, and RESTful APIs with secure authentication.",
      "Built the MCC (Model Code of Conduct) compliance management system featuring secure data validation and structured backend processing.",
      "Conducted functional, usability, and UAT testing to ensure reliability and performance for the Sugama Portal and Namude Keralam App.",
      "Organized datasets and performed data cleansing/validation for the Shadow Area project and the AI Summit Program.",
      "Contributed as a Business Analyst to the requirement analysis and process mapping of Digi Keralam 2.0."
    ],
    tags: ["Java", "React.js", "Python", "FastAPI", "REST APIs", "eSign", "Sugama Portal", "MCC Compliance", "Testing"]
  },
  {
    role: "MERN Stack Intern",
    company: "Project-Based Internship",
    location: "Kochi, Kerala, India",
    period: "June 2022 – Dec 2022",
    type: "Remote / Project-Based",
    bullets: [
      "Developed a complete Hostel Information System using MongoDB, Express.js, React.js, and Node.js with secure user authentication.",
      "Designed and implemented an administrative dashboard to manage user roles, hostel bookings, and live availability tracking.",
      "Built and documented RESTful APIs to connect the frontend UI with a MongoDB cloud database instance.",
      "Applied modern responsive design principles, detailed client-side data validation, and real-world deployment workflows."
    ],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Auth"]
  }
];

function ExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <div className="group relative p-6 md:p-8 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 hover:border-white/10 rounded-2xl transition-all duration-300 overflow-hidden shadow-xl">
      <div className="z-10 relative">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-semibold tracking-wider text-blue-300 bg-blue-500/10 rounded-full border border-blue-500/20 mb-3 uppercase">
              {item.type}
            </span>
            <h4 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
              {item.role}
            </h4>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2 text-sm text-gray-400 font-light">
              <span className="text-gray-300 font-medium">{item.company}</span>
              <span className="text-white/20">•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-gray-500" />
                {item.location}
              </span>
            </div>
          </div>

          <span className="flex items-center gap-1.5 text-sm font-semibold text-gray-400 group-hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/5">
            <Calendar className="w-4 h-4 text-purple-400" />
            {item.period}
          </span>
        </div>

        {/* Bullets */}
        <ul className="space-y-3 mb-6">
          {item.bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-gray-400 text-sm md:text-base font-light leading-relaxed">
              <CheckCircle2 className="w-5 h-5 text-blue-500/60 mt-0.5 flex-shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium tracking-wide text-blue-200 bg-blue-500/10 rounded-full border border-blue-500/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative z-20 bg-[#121212] py-24 px-4 sm:px-8 md:px-24 border-t border-white/5 overflow-hidden">
      {/* Background Decorative Mesh Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 border-b border-white/10 pb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="w-6 h-6 text-blue-400" />
            <h3 className="text-4xl md:text-6xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              Work Experience
            </h3>
          </div>
          <p className="text-gray-400 max-w-xl text-lg font-light">
            My professional career path and internship achievements in software development.
          </p>
        </motion.div>

        {/* Experience List */}
        <div className="space-y-8">
          {experiences.map((item, idx) => (
            <motion.div
              key={item.role + item.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
            >
              <ExperienceCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
