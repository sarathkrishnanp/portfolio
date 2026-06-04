"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { User, Mail, Phone, ArrowUpRight } from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function About() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("sharathnellaya@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="about" className="relative z-20 bg-[#121212] py-24 px-4 sm:px-8 md:px-24 border-t border-white/5 font-sans overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/profile.jpg"
            alt="About Background"
            fill
            sizes="100vw"
            className="object-cover object-center filter grayscale brightness-75"
            priority
          />
        </div>
        {/* Vignette & Gradients to fade edges (100% opacity for perfect blending) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-[#121212]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#121212] via-transparent to-[#121212]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#121212_95%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Layout Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: About Me (7 Columns) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <User className="w-5 h-5 text-zinc-400" />
                <h3 className="text-3xl md:text-5xl font-bold tracking-tighter text-white">
                  About Me
                </h3>
              </div>
              
              <div className="space-y-6 text-zinc-400 font-light text-sm md:text-base leading-relaxed max-w-2xl">
                <p>
                  I am a passionate Full Stack Developer based in Kerala, India, specializing in crafting secure, type-safe, and high-performance web systems. Having graduated with a Master of Computer Applications (MCA) from Cochin University of Science and Technology, I bring a solid foundation in computer architecture, distributed systems, and modern API workflows.
                </p>
                <p>
                  My engineering philosophy focuses on code safety and user experience consistency. From building multi-tenant authentication systems using secure HttpOnly cookie architectures to developing real-time AI security detection applications, I thrive on translating complex requirements into simple, functional solutions.
                </p>
              </div>

              {/* Mini Philosophy highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-zinc-900">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-zinc-300">Clean Code</span>
                  <span className="text-xs text-zinc-500">Statically typed, modular architectures.</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-zinc-300">Security-First</span>
                  <span className="text-xs text-zinc-500">Automated auth flows, cookie verification.</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-zinc-300">Fast Delivery</span>
                  <span className="text-xs text-zinc-500">Optimized bundles and runtime managers.</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Connect (5 Columns) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-zinc-950/40 border border-zinc-850 rounded-2xl p-6 md:p-8 flex flex-col justify-between"
            >
              <div>
                <h4 className="text-xl font-bold text-white mb-2">
                  Connect & Collaborate
                </h4>
                <p className="text-zinc-500 text-xs font-light mb-6">
                  Feel free to reach out via email, check my professional profile, or give me a call.
                </p>
              </div>

              {/* Connection Buttons */}
              <div className="space-y-3">
                {/* Email Address */}
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center justify-between p-3.5 bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 w-full rounded-xl transition-all duration-200 group/link text-left"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-zinc-400 group-hover/link:text-white" />
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-zinc-300">Email</span>
                      <span className="text-[10px] text-zinc-500">sharathnellaya@gmail.com</span>
                    </div>
                  </div>
                  <span className={`text-[9px] font-mono border px-2 py-0.5 rounded transition-colors duration-200 ${
                    copied 
                      ? "text-emerald-400 border-emerald-950 bg-emerald-950/20" 
                      : "text-zinc-600 border-zinc-800 group-hover/link:border-zinc-700"
                  }`}>
                    {copied ? "COPIED!" : "COPY"}
                  </span>
                </button>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/sarath-krishnan-dev/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 rounded-xl transition-all duration-200 group/link"
                >
                  <div className="flex items-center gap-3">
                    <LinkedinIcon className="w-4 h-4 text-zinc-400 group-hover/link:text-white" />
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-zinc-300">LinkedIn</span>
                      <span className="text-[10px] text-zinc-500">sarath-krishnan-dev</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover/link:text-white" />
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 rounded-xl transition-all duration-200 group/link"
                >
                  <div className="flex items-center gap-3">
                    <GithubIcon className="w-4 h-4 text-zinc-400 group-hover/link:text-white" />
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-zinc-300">GitHub</span>
                      <span className="text-[10px] text-zinc-500">sarathnellaya</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover/link:text-white" />
                </a>

                {/* Phone */}
                <a
                  href="tel:+917025838419"
                  className="flex items-center justify-between p-3.5 bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 rounded-xl transition-all duration-200 group/link"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-zinc-400 group-hover/link:text-white" />
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-zinc-300">Phone</span>
                      <span className="text-[10px] text-zinc-500">+91 70258 38419</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover/link:text-white" />
                </a>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
