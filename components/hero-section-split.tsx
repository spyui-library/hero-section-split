"use client";
/* SPDX-License-Identifier: MIT
MIT License

Copyright (c) 2026 Yugha S. (Spy UI) — original portions and modifications only

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Code-only license; third-party assets and trademark rights are excluded.
*/
// Source: Spy UI – Animated React & Next.js UI Component Library | https://spyui.online
import { ArrowUpRight } from "lucide-react";
import { motion, type Variants } from 'framer-motion';
import Link from "next/link";
import type React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
const neutralArt = (tone = "#64748b", accent = "#cbd5e1") =>
  "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="700" viewBox="0 0 900 700"><rect width="900" height="700" fill="${tone}"/><circle cx="680" cy="130" r="95" fill="${accent}" opacity=".6"/><path d="M0 530 260 240 450 465 630 310 900 565V700H0Z" fill="${accent}" opacity=".7"/><rect x="100" y="80" width="240" height="26" rx="13" fill="#ffffff" opacity=".35"/></svg>`);




function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'container mx-auto px-4 md:px-8 lg:px-12 xl:px-16',
        className,
      )}
    >
      {children}
    </div>
  );
}


function Heading({
  className,
  children,
  as = "h2",
  variant = "medium",
}: {
  className?: string;
  children: React.ReactNode;
  as?: "h1" | "h2";
  variant?: "big" | "medium" | "small";
}) {
  const Tag = as;
  const variants = {
    big: "text-4xl md:text-6xl lg:text-[80px]",
    medium: "text-xl md:text-2xl lg:text-3xl",
    small: "text-lg md:text-xl",
    none: "",
  };
  return (
    <Tag
      className={cn(
        "font-heading tracking-tighter",
        variants[variant],
        className,
      )}
    >
      {children}
    </Tag>
  );
}


function SubHeading({
  children,
  as = "p",
  variant = "medium",
  className,
}: {
  children: React.ReactNode;
  as?: "p" | "h3" | "h2";
  variant?: "small" | "medium" | "big";
  className?: string;
}) {
  const variants = {
    big: "text-base md:text-lg lg:text-xl",
    medium: "text-sm md:text-base",
    small: "text-xs md:text-sm",
  };
  const Tag = as;

  return (
    <Tag
      className={cn(
        "text-muted-foreground",
        variants[variant],
        className,
      )}
    >
      {children}
    </Tag>
  );
}

const HERO_ITEMS = [
  {
    title: "3D Image Carousel",
    imageUrl: neutralArt("#31465d","#d1d5db"),
  },
  {
    title: "3D Slider",
    imageUrl: neutralArt("#573f55","#d1d5db"),
  },
  {
    title: "Animated Number",
    imageUrl: neutralArt("#2b675a","#d1d5db"),
  },
  {
    title: "Media Preview",
    imageUrl: neutralArt("#6b5b3e","#d1d5db"),
  },
  {
    title: "Rotated Stack",
    imageUrl: neutralArt("#526c79","#d1d5db"),
  },
  {
    title: "Beam Circle",
    imageUrl: neutralArt("#3c4367","#d1d5db"),
  },
  {
    title: "Nexus Landing Page",
    imageUrl: neutralArt("#657246","#d1d5db"),
  },
  {
    title: "Features Bento Grid",
    imageUrl: neutralArt("#495566","#d1d5db"),
  }
];



export default function HeroSplit({ items = HERO_ITEMS }: { items?: { title: string; imageUrl: string }[] } = {}) {
 const LEFT_ITEMS = [...items, ...items];
 const RIGHT_ITEMS = [...items].reverse().concat([...items].reverse());
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative flex h-[100dvh] w-full items-center justify-center overflow-hidden font-mono">
      {/* Background Dot Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[24px_24px]" />

      <Container className="relative z-10 flex h-full w-full items-center">

        {/* Left Column: Content */}
        <motion.div
          className="flex w-full flex-col items-start text-left lg:w-[55%] lg:pr-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="text-primary mb-6 inline-flex items-center gap-2 border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/3 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase backdrop-blur-sm"
          >
            What&apos;s new in v2.0
          </motion.div>

          {/* Main Heading */}
          <motion.div variants={itemVariants} className="mb-6">
            <Heading
              as="h1"
              variant="big"
              className="text-foreground leading-[1.1] text-left"
            >
              Ship beautiful <br /> UIs <span className="text-primary">in minutes.</span>
            </Heading>
          </motion.div>

          {/* Subheading */}
          <motion.div variants={itemVariants}>
            <SubHeading variant="big" className="mb-10 max-w-xl text-pretty text-left">
              Copy-paste components, blocks, and templates — all animated, accessible, and production-ready. Stop rebuilding from scratch and start shipping.
            </SubHeading>
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-4 sm:flex-row w-full sm:w-auto mb-16"
          >
            <Link
              href="#showcase"
              className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-lg hover:bg-primary/90 transition-all active:scale-[0.97]"
            >
              Browse Components
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="#showcase"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white text-sm font-bold shadow hover:bg-slate-200 dark:hover:bg-white/10 transition-colors active:scale-[0.97]"
            >
              View Blocks
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-black/40 dark:text-white/40 uppercase">
              Built for creative teams
              <span className="h-px w-12 bg-black/10 dark:bg-white/10" />
            </div>
            <div className="flex flex-wrap gap-3">
              {['Responsive', 'Animated', 'Customizable'].map((stat) => (
                <div
                  key={stat}
                  className="border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/2 px-3 py-1.5 text-[10px] sm:text-xs font-bold tracking-wider text-black/60 dark:text-white/60 uppercase rounded-md"
                >
                  {stat}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Visual Showcase */}
        <motion.div
          className="absolute right-0 top-1/2 hidden lg:block h-[150vh] w-[45%] -translate-y-1/2"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] bg-primary/20 rounded-full blur-[100px] pointer-events-none" />

          <div
            className="absolute inset-0 grid grid-cols-2 gap-6"
            style={{
              perspective: '1200px',
              transform: 'rotateX(15deg) rotateY(-20deg) rotateZ(10deg) scale(0.9)',
              transformStyle: 'preserve-3d'
            }}
          >
            {/* Left flowing column (Top to Bottom) */}
            <motion.div
              className="flex flex-col"
              animate={{ y: ['-50%', '0%'] }}
              transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
            >
              {LEFT_ITEMS.map((item, idx) => (
                <img key={item.title + idx} src={item.imageUrl} alt={item.title} className="mb-6 h-[250px] w-full rounded-2xl shadow-2xl object-cover shrink-0" />
              ))}
            </motion.div>

            {/* Right flowing column (Bottom to Top) */}
            <motion.div
              className="flex flex-col"
              animate={{ y: ['0%', '-50%'] }}
              transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
            >
              {RIGHT_ITEMS.map((item, idx) => (
                <img key={item.title + idx} src={item.imageUrl} alt={item.title} className="mb-6 h-[250px] w-full rounded-2xl shadow-2xl object-cover shrink-0" />
              ))}
            </motion.div>
          </div>
        </motion.div>

      </Container>
    </section>
  );
}
