"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Bot, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/#features", label: "功能" },
  { href: "/docs", label: "文档" },
  { href: "/changelog", label: "更新日志" },
  { href: "/about", label: "关于" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-pure-white/80 backdrop-blur-xl border-b border-border-lavender"
          : "bg-transparent"
      }`}
    >
      <div className="container-max flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-expo-black rounded-lg flex items-center justify-center">
            <Bot className="w-5 h-5 text-pure-white" />
          </div>
          <span className="text-xl font-bold text-expo-black">
            Agent<span className="text-near-black">Hub</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-gray hover:text-expo-black transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-medium text-slate-gray hover:text-expo-black transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            GitHub
          </a>
          <Link href="/docs" className="btn-primary text-sm !py-2 !px-4">
            快速开始 →
          </Link>
        </div>

        <button
          className="md:hidden p-2 text-slate-gray"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-pure-white/95 backdrop-blur-xl border-b border-border-lavender"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm font-medium text-slate-gray hover:text-expo-black py-2"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-border-lavender space-y-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm font-medium text-slate-gray"
                >
                  <ExternalLink className="w-4 h-4" />
                  GitHub
                </a>
                <Link
                  href="/docs"
                  className="btn-primary text-sm w-full justify-center"
                  onClick={() => setMobileOpen(false)}
                >
                  快速开始 →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
