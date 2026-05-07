"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Services", plus: true },
  { name: "Industries", plus: true },
  { name: "International", plus: true },
  { name: "About", plus: true },
  { name: "Work", badge: 25 },
  { name: "Careers", plus: false },
  { name: "Blog & Resources", plus: true },
  { name: "Webinar", plus: false },
];

export default function Navbar() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[100] bg-transparent text-white font-sans py-6">
        <div className="max-w-[1440px] mx-auto px-6 flex items-center justify-between relative">
          {/* Logo */}
          <div className="text-[24px] font-bold tracking-tighter flex items-center">
            Rise at Seven
            <span className="text-[10px] align-top ml-1 opacity-50">®</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1 bg-black/20 backdrop-blur-md rounded-full px-2 py-1.5 border border-white/10">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative px-4 py-2 cursor-pointer rounded-full"
                onMouseEnter={() => setHovered(link.name)}
                onMouseLeave={() => setHovered(null)}
              >
                {hovered === link.name && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white rounded-full z-0"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span
                  className={`relative z-10 text-[14px] font-bold flex items-center gap-1 transition-colors duration-300 ${hovered === link.name ? "text-black" : "text-white"}`}
                >
                  {link.name}
                  {link.plus && <span className="opacity-40">+</span>}
                  {link.badge && (
                    <span className="bg-[#a4d7d1] text-black text-[9px] px-1.5 py-0.5 rounded-full font-black relative -top-2">
                      {link.badge}
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>

          {/* Action Button */}
          <div className="flex items-center gap-4">
            <button className="hidden md:flex bg-white text-black px-8 py-3.5 rounded-full text-[14px] font-bold items-center gap-2 hover:scale-105 transition-all">
              Get In Touch <ArrowUpRight size={18} strokeWidth={3} />
            </button>
            <button
              className="lg:hidden p-2 text-white"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={32} />
            </button>
          </div>
        </div>
      </nav>

      {/* Immersive Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-[40px] z-[1000] p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <div className="text-2xl font-bold text-white">Rise at Seven</div>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-white"
              >
                <X size={40} />
              </button>
            </div>
            <div className="flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-[40px] font-black text-white border-b border-white/10 py-2"
                >
                  {link.name}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
