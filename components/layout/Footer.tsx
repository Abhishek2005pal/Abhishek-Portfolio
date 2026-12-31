'use client';

import { motion } from 'framer-motion';
import {
  ArrowUp,
  Github,
  Heart,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from 'lucide-react';
import { navItems, personalInfo, socialLinks } from '../../data/constants';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const getSocialIcon = (socialName: string) => {
    switch (socialName.toLowerCase()) {
      case 'instagram':
        return <Instagram size={18} aria-hidden="true" />;
      case 'linkedin':
        return <Linkedin size={18} aria-hidden="true" />;
      case 'twitter':
        return <Twitter size={18} aria-hidden="true" />;
      case 'github':
        return <Github size={18} aria-hidden="true" />;
      case 'email':
      case 'gmail':
        return <Mail size={18} aria-hidden="true" />;
      default:
        return <Mail size={18} aria-hidden="true" />;
    }
  };

  return (
    <footer className="ambient-background relative overflow-hidden border-t border-slate-800/80 bg-slate-950 text-white">
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Software Developer
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              {personalInfo.name}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
              Building scalable, thoughtful applications and always open to meaningful collaboration.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${social.name} profile`}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-400 transition-colors hover:border-cyan-300/30 hover:bg-cyan-300/10 hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                >
                  {getSocialIcon(social.name)}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.nav
            aria-label="Footer navigation"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-4 text-sm font-semibold text-white">Explore</h3>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className="text-left text-sm text-slate-400 transition-colors hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-4 text-sm font-semibold text-white">Let&apos;s connect</h3>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3 text-slate-400 transition-colors hover:text-cyan-200"
              >
                <Mail aria-hidden="true" className="h-4 w-4 flex-shrink-0 text-cyan-300" />
                <span className="break-all">{personalInfo.email}</span>
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-3 text-slate-400 transition-colors hover:text-cyan-200"
              >
                <Phone aria-hidden="true" className="h-4 w-4 flex-shrink-0 text-cyan-300" />
                <span>{personalInfo.phone}</span>
              </a>
              <p className="flex items-center gap-3 text-slate-400">
                <MapPin aria-hidden="true" className="h-4 w-4 flex-shrink-0 text-cyan-300" />
                <span>{personalInfo.location}</span>
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-slate-800 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-1.5">
            © {currentYear} {personalInfo.name}
            <span aria-hidden="true">·</span>
            Made with <Heart aria-hidden="true" className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
          </p>
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <span>Built with Next.js</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-3 py-2 text-slate-300 transition-colors hover:border-cyan-300/30 hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              aria-label="Scroll to top"
            >
              Back to top
              <ArrowUp aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
