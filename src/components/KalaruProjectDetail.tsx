'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Home,
  CheckSquare,
  FileText,
  User,
  Wallet,
  Layers,
  Database,
  Bell,
  ShieldCheck,
  CheckCircle2,
  Lock,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { kalaruContent, kalaruScreenshots } from '@/data/kalaru';

const featureIcons = {
  home: Home,
  tasks: CheckSquare,
  notes: FileText,
  profile: User,
  finance: Wallet,
} as const;

const highlightIcons = [Layers, Database, Bell, ShieldCheck];

export default function KalaruProjectDetail() {
  const { language } = useLanguage();
  const content = kalaruContent[language];
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % kalaruScreenshots.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex(
      (selectedIndex - 1 + kalaruScreenshots.length) % kalaruScreenshots.length,
    );
  };

  return (
    <div className="pt-28 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        {/* Back Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-10"
        >
          <ArrowLeft size={16} />
          {content.backToProjects}
        </Link>

        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                {content.featuredBadge}
              </span>
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                {content.categoryBadge}
              </span>
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30">
                {content.statusBadge}
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-3">
              {content.title}
            </h1>
            <p className="text-xl md:text-2xl text-emerald-400 font-medium mb-5">
              {content.subtitle}
            </p>
            <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-2xl">
              {content.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              {content.sections.techStack.items.map((tech) => (
                <span
                  key={tech.name}
                  className="text-xs font-medium text-slate-200 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg"
                >
                  {tech.name}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#app-preview"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-medium text-sm hover:bg-slate-200 transition-colors"
              >
                {content.sections.preview.title}
                <ExternalLink size={16} />
              </a>
              <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/5 border border-white/10 text-slate-300 font-medium text-sm">
                <Lock size={16} />
                {content.privateRepoLabel}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 flex justify-center"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(0)}
              className="relative w-full max-w-[300px] aspect-[9/19.5] rounded-[2rem] overflow-hidden border border-white/15 bg-white/5 shadow-2xl cursor-zoom-in group"
              aria-label={kalaruScreenshots[0].label[language]}
            >
              <Image
                src={kalaruScreenshots[0].src}
                alt={`Kalaru ${kalaruScreenshots[0].label[language]}`}
                fill
                sizes="300px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                priority
              />
            </button>
          </motion.div>
        </section>

        {/* Overview */}
        <section className="mb-20 glass-card p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-5">
            {content.sections.overview.title}
          </h2>
          <div className="space-y-4 text-slate-300 leading-relaxed max-w-4xl">
            <p>{content.sections.overview.p1}</p>
            <p>{content.sections.overview.p2}</p>
          </div>
        </section>

        {/* Key Features */}
        <section className="mb-20">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              {content.sections.features.title}
            </h2>
            <p className="text-slate-400">
              {content.sections.features.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.sections.features.items.map((feature) => {
              const Icon = featureIcons[feature.id];
              return (
                <div key={feature.id} className="glass-card p-6 flex flex-col">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* App Preview Gallery */}
        <section id="app-preview" className="mb-20 scroll-mt-24">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              {content.sections.preview.title}
            </h2>
            <p className="text-slate-400">
              {content.sections.preview.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {kalaruScreenshots.map((shot, idx) => (
              <div key={shot.id} className="glass-card p-4 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="relative w-full aspect-[9/19.5] rounded-2xl overflow-hidden bg-black/40 border border-white/10 cursor-zoom-in group"
                >
                  <Image
                    src={shot.src}
                    alt={`Kalaru ${shot.label[language]}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="px-1">
                  <h3 className="text-base font-semibold text-white">
                    {shot.label[language]}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {shot.caption[language]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-20">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            {content.sections.techStack.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {content.sections.techStack.items.map((tech) => (
              <div key={tech.name} className="glass-card p-5">
                <div className="text-lg font-semibold text-white mb-1">
                  {tech.name}
                </div>
                <p className="text-sm text-slate-400">{tech.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Engineering Highlights */}
        <section className="mb-20">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            {content.sections.highlights.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {content.sections.highlights.items.map((item, idx) => {
              const Icon = highlightIcons[idx % highlightIcons.length];
              return (
                <div key={item.title} className="glass-card p-6 flex gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-blue-500/15 border border-blue-500/25 text-blue-400 flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Development Status */}
        <section className="mb-20 glass-card p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            {content.sections.status.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/25">
              <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold mb-2">
                <CheckCircle2 size={18} />
                {content.sections.status.releasedLabel}
              </div>
              <div className="text-4xl font-bold text-white mb-2">
                {content.sections.status.version}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {content.sections.status.versionNote}
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="text-blue-400 text-sm font-semibold mb-2">
                {content.sections.status.currentLabel}
              </div>
              <div className="text-2xl font-bold text-white mb-2">
                {content.sections.status.currentTitle}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {content.sections.status.currentNote}
              </p>
            </div>
          </div>
        </section>

        {/* Repository Note */}
        <section className="glass-card p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold text-white mb-1">
              {content.sections.links.title}
            </h2>
            <p className="text-sm text-slate-400 max-w-2xl">
              {content.sections.links.subtitle}
            </p>
          </div>
          <span className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/5 border border-white/10 text-slate-300 font-medium text-sm shrink-0">
            <Lock size={16} />
            {content.privateRepoLabel}
          </span>
        </section>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-50 cursor-pointer"
              aria-label="Close"
            >
              <X size={24} />
            </button>
            <button
              type="button"
              onClick={prevImage}
              className="absolute left-4 md:left-10 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-50 cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              type="button"
              onClick={nextImage}
              className="absolute right-4 md:right-10 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-50 cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative w-full h-full max-w-md max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={kalaruScreenshots[selectedIndex].src}
                alt={`Kalaru ${kalaruScreenshots[selectedIndex].label[language]}`}
                fill
                className="object-contain"
                unoptimized
              />
            </motion.div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/60 backdrop-blur-md rounded-full text-white text-sm font-medium whitespace-nowrap">
              {kalaruScreenshots[selectedIndex].label[language]} ·{' '}
              {selectedIndex + 1} / {kalaruScreenshots.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
