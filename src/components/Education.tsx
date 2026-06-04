"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string;
  courses: string[];
}

const educationData: EducationItem[] = [
  {
    degree: "MCA (Master of Computer Applications)",
    institution: "Cochin University of Science and Technology",
    location: "Kochi, Kerala, India",
    period: "Jun 2023 – April 2025",
    description: "Advanced post-graduate studies focusing on distributed architectures, cloud systems, advanced database design, and full-stack software development models.",
    courses: ["Distributed Systems", "Advanced Java", "DBMS", "Software Engineering", "AI & ML"]
  },
  {
    degree: "Bachelor of Computer Science",
    institution: "Yuvakshetra Institute of Management and Science",
    location: "Palakkad, Kerala, India",
    period: "Jun 2019 – May 2022",
    description: "Foundational undergraduate program covering core algorithms, object-oriented concepts, operating systems, and computer network architecture.",
    courses: ["Data Structures & Algorithms", "OOPs (C++/Java)", "Operating Systems", "Computer Architecture", "Software Testing"]
  }
];

export default function Education() {
  return (
    <section id="education" className="relative z-20 bg-[#121212] py-24 px-4 sm:px-8 md:px-24 border-t border-white/5 overflow-hidden">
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
            <GraduationCap className="w-6 h-6 text-blue-400" />
            <h3 className="text-4xl md:text-6xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              Education Pathway
            </h3>
          </div>
          <p className="text-gray-400 max-w-xl text-lg font-light">
            My academic foundation in computer science and software systems.
          </p>
        </motion.div>

        {/* Education List */}
        <div className="space-y-8">
          {educationData.map((item, idx) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group relative p-6 md:p-8 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 hover:border-white/10 rounded-2xl transition-all duration-300 overflow-hidden shadow-xl"
            >
              <div className="z-10 relative">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                      {item.degree}
                    </h4>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2 text-sm text-gray-400 font-light">
                      <span className="text-gray-300 font-medium">{item.institution}</span>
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

                {/* Description */}
                <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Coursework Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {item.courses.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1 text-xs font-medium tracking-wide text-blue-200 bg-blue-500/10 rounded-full border border-blue-500/20"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
