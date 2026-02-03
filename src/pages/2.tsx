'use client';

import React, { useState, useRef, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import {
    Terminal,
    Check,
    Github,
    Zap,
    Accessibility,
    ArrowRight,
    Layers,
    Box,
    Fingerprint
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import GlassSurface from '../ui/reactBits/GlassSurface';

// --- Utility for Tailwind ---
function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}


// --- Components ---

const Badge = ({ children, color = 'stone', className }: { children: React.ReactNode, color?: 'stone' | 'primary' | 'mint' | 'purple', className?: string }) => {
    const styles = {
        stone: "bg-[#2D2A26]/5 border-[#2D2A26]/10 text-[#4A4741]/70",
        primary: "bg-[#D4A373]/10 border-[#D4A373]/20 text-[#D4A373]",
        mint: "bg-[#C1F0DC]/50 border-[#C1F0DC] text-[#2D2A26]",
        purple: "bg-[#E5DEFF]/50 border-[#E5DEFF] text-[#2D2A26]"
    };
    return (
        <span className={cn(`px-3 py-1 rounded-full border text-[11px] font-mono uppercase tracking-widest w-fit`, styles[color], className)}>
            {children}
        </span>
    );
};

const SectionHeading = ({ title, subtitle, align = 'center' }: { title: string, subtitle?: string, align?: 'left' | 'center' }) => (
    <div className={cn("mb-16", align === 'center' ? 'text-center' : 'text-left')}>
        <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-5xl font-playfair text-[#2D2A26] mb-4 leading-tight"
        >
            {title}
        </motion.h2>
        {subtitle && (
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="text-lg text-[#4A4741]/70 font-outfit max-w-2xl mx-auto"
            >
                {subtitle}
            </motion.p>
        )}
    </div>
);

// --- Sections ---

const Navbar = () => (
    <header className="fixed top-2 left-0 right-0 z-50 w-full transition-all duration-300">
        <div className="relative w-full px-10 md:px-12 flex h-20 items-center justify-between max-w-400 mx-auto">
            <div className="absolute inset-0 mt-1 mx-4 -z-10 bg-white/0" >
                <GlassSurface
                    width={"full"}
                    height={72}
                    borderRadius={50}
                    redOffset={0}
                    blueOffset={20}
                    mixBlendMode="darken"
                    className="my-custom-class"
                >
                </GlassSurface>
            </div>
            <div className="flex items-center gap-3">
                <div className="size-10 relative overflow-hidden rounded-xl bg-[#2D2A26] flex items-center justify-center text-[#FDFBF7]">
                    <span className="font-playfair font-bold italic text-xl relative z-10">N</span>
                    <div className="absolute inset-0 bg-linear-to-tr from-[#D4A373] to-transparent opacity-20" />
                </div>
                <div className="flex flex-col">
                    <span className="text-[#2D2A26] font-playfair font-bold tracking-wide leading-none">Nice UI</span>
                    <span className="text-[10px] font-mono text-[#4A4741]/50 uppercase tracking-widest leading-none mt-1">Primitives</span>
                </div>
            </div>

            <nav className="hidden md:flex items-center gap-8">
                {['Components', 'Philosophy', 'Docs'].map((item) => (
                    <a key={item} href={`#${item.toLowerCase()}`} className="text-[#4A4741] hover:text-[#2D2A26] transition-colors text-sm font-medium tracking-wide relative group">
                        {item}
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#2D2A26] transition-all group-hover:w-full" />
                    </a>
                ))}
                <div className="h-4 w-px bg-[#2D2A26]/10"></div>
                <a href="https://github.com" className="text-[#4A4741] hover:text-[#2D2A26] transition-colors">
                    <Github size={20} />
                </a>
            </nav>
        </div>
    </header>
);

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const blob1 = useRef<HTMLDivElement>(null);
    const blob2 = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        // GSAP Context for cleanup
        let ctx = gsap.context(() => {
            gsap.to(blob1.current, {
                y: -50,
                x: 30,
                rotation: 10,
                duration: 8,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
            gsap.to(blob2.current, {
                y: 60,
                x: -40,
                rotation: -15,
                duration: 10,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: 1
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative pt-40 pb-32 px-6 h-screen flex flex-col items-center justify-center overflow-hidden">
            {/* Background Blobs */}
            <div ref={blob1} className="absolute top-[10%] right-[15%] w-125 h-125 bg-[#FFD6E0]/60 rounded-full blur-[100px] mix-blend-multiply pointer-events-none" />
            <div ref={blob2} className="absolute left-[15%] w-150 h-125 bg-[#E5DEFF]/60 rounded-full blur-[100px] mix-blend-multiply pointer-events-none" />

            <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex justify-center"
                >
                    <Badge color="stone" className="bg-white/50 backdrop-blur-md border-[#2D2A26]/10">
                        v2.0 System Available
                    </Badge>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="text-6xl md:text-8xl lg:text-9xl font-playfair text-[#2D2A26] leading-[0.9] tracking-tight"
                >
                    Build something <br />
                    <span className="italic text-transparent bg-clip-text bg-linear-to-r from-rose-300 to-violet-300">nice.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-xl md:text-2xl text-[#4A4741]/80 font-outfit max-w-2xl mx-auto leading-relaxed"
                >
                    An opinionated collection of accessible, organic React components.
                    Fluid animations meeting rigid type safety.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-0 md:pt-8"
                >
                    <button
                        className="
                            group relative inline-flex h-16 items-center gap-3 scale-75 md:scale-100
                            rounded-full border border-white/10
                            bg-neutral-900 px-8
                            font-playfair italic text-white
                            transition-all duration-500 ease-out
                            hover:border-rose-300/40
                            hover:text-rose-300
                            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60
                            overflow-hidden
                        "
                    >
                        {/* glow layer */}
                        <span
                            className="
                            pointer-events-none absolute inset-0
                            opacity-0 transition-opacity duration-500
                            group-hover:opacity-100
                            "
                        >
                            <span
                                className="
                                absolute -left-10 top-1/2 h-40 w-40 -translate-y-1/2
                                rounded-full bg-violet-500/30 blur-3xl
                            "
                            />
                            <span
                                className="
                                absolute -right-10 top-1/2 h-40 w-40 -translate-y-1/2
                                rounded-full bg-rose-400/30 blur-3xl
                            "
                            />
                        </span>

                        {/* content */}
                        <span className="relative z-10 flex items-center gap-2">
                            Start Building
                            <ArrowRight
                                size={18}
                                className="
                                transition-transform duration-300
                                group-hover:translate-x-1.5
                            "
                            />
                        </span>

                        {/* subtle sweep */}
                        <span
                            className="
                            pointer-events-none absolute inset-y-0 -left-full w-1/2
                            bg-linear-to-r from-transparent via-white/10 to-transparent
                            transition-transform duration-700
                            group-hover:translate-x-[300%]
                            "
                        />
                    </button>

                </motion.div>
            </div>
        </section>
    );
};

const Showcase = () => {
    const [activeTab, setActiveTab] = useState<'button' | 'card' | 'input'>('card');

    const tabs = [
        { id: 'button', label: 'Action', icon: Fingerprint },
        { id: 'card', label: 'Display', icon: Layers },
        { id: 'input', label: 'Input', icon: Terminal },
    ] as const;

    return (
        <section id="showcase" className="py-24 px-6 md:px-12 max-w-400 mx-auto">
            <SectionHeading
                title="Interactive Primitives"
                subtitle="Don't trust screenshots. Components should feel substantial. Experience the spring physics and layout fluidity live."
            />

            <div className="grid lg:grid-cols-12 gap-12 items-start">
                {/* Controls */}
                <div className="lg:col-span-3 space-y-4">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={cn(
                                    "w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 text-left group",
                                    activeTab === tab.id
                                        ? "bg-white shadow-lg shadow-[#2D2A26]/5 scale-[1.02]"
                                        : "hover:bg-white/40"
                                )}
                            >
                                <div className={cn(
                                    "size-10 rounded-xl flex items-center justify-center transition-colors",
                                    activeTab === tab.id ? "bg-[#2D2A26] text-[#FDFBF7]" : "bg-[#2D2A26]/5 text-[#2D2A26]"
                                )}>
                                    <Icon size={20} />
                                </div>
                                <div>
                                    <span className={cn("block font-medium", activeTab === tab.id ? "text-[#2D2A26]" : "text-[#4A4741]")}>
                                        {tab.label}
                                    </span>
                                    <span className="text-xs text-[#4A4741]/50">Interactive Demo</span>
                                </div>
                            </button>
                        )
                    })}
                </div>

                {/* Playground */}
                <div className="lg:col-span-9">
                    <div className="relative h-150 w-full bg-white/40 border-t border-black/10 backdrop-blur-xl rounded-[2.5rem] flex items-center justify-center overflow-hidden shadow-sm">
                        {/* Decorative Background inside playground */}
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className={cn(
                                "absolute inset-0 opacity-30 pointer-events-none",
                                activeTab === 'button' && "bg-[radial-linear(circle_at_50%_50%,#E5DEFF,transparent_70%)]",
                                activeTab === 'card' && "bg-[radial-linear(circle_at_50%_50%,#FFD6E0,transparent_70%)]",
                                activeTab === 'input' && "bg-[radial-linear(circle_at_50%_50%,#C1F0DC,transparent_70%)]",
                            )}
                        />

                        <div className="absolute top-0 mt-24 z-10 w-full max-w-md p-8">
                            <AnimatePresence mode="wait">
                                {activeTab === 'card' && (
                                    <motion.div
                                        key="card"
                                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                        transition={{ type: "spring", bounce: 0.3 }}
                                        className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/50"
                                    >
                                        <div className="flex items-center justify-between mb-8">
                                            <div className="size-12 rounded-2xl bg-[#FFD6E0] flex items-center justify-center text-[#2D2A26]">
                                                <Zap size={24} />
                                            </div>
                                            <Badge color="purple">Pro Plan</Badge>
                                        </div>
                                        <h3 className="text-2xl font-playfair text-[#2D2A26] mb-2">Organic Growth</h3>
                                        <p className="text-[#4A4741]/70 mb-6 leading-relaxed">
                                            Fluid interfaces improve user retention by reducing cognitive load during transitions.
                                        </p>
                                        <div className="h-2 w-full bg-[#2D2A26]/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: "75%" }}
                                                transition={{ duration: 1, delay: 0.4, ease: "circOut" }}
                                                className="h-full bg-[#2D2A26]"
                                            />
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'button' && (
                                    <motion.div
                                        key="button"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        className="flex flex-col items-center gap-6"
                                    >
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="px-8 py-4 bg-[#2D2A26] text-[#FDFBF7] rounded-xl shadow-lg font-medium text-lg w-full"
                                        >
                                            Primary Interaction
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.05, backgroundColor: "#ffffff" }}
                                            whileTap={{ scale: 0.95 }}
                                            className="px-8 py-4 bg-white/50 border border-[#2D2A26]/10 text-[#2D2A26] rounded-xl font-medium text-lg w-full"
                                        >
                                            Secondary
                                        </motion.button>
                                    </motion.div>
                                )}

                                {activeTab === 'input' && (
                                    <motion.div
                                        key="input"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        className="w-full space-y-4"
                                    >
                                        <div className="group">
                                            <label className="text-xs font-mono uppercase tracking-widest text-[#4A4741]/50 ml-1 mb-2 block">Email Address</label>
                                            <input
                                                type="text"
                                                placeholder="developer@nice-ui.com"
                                                className="w-full bg-white/60 border-0 ring-1 ring-[#2D2A26]/10 rounded-xl px-5 py-4 text-[#2D2A26] placeholder:text-[#4A4741]/30 focus:ring-2 focus:ring-[#C1F0DC] focus:bg-white transition-all outline-none"
                                            />
                                        </div>
                                        <div className="flex items-center gap-3 p-4 bg-[#C1F0DC]/20 border border-[#C1F0DC]/50 rounded-xl text-sm text-[#2D2A26]">
                                            <Check size={16} className="text-green-700" />
                                            <span>Valid validation state</span>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Code overlay at bottom */}
                        <div className="absolute bottom-6 left-6 right-6 bg-[#2D2A26] rounded-xl p-4 font-mono text-xs text-[#FDFBF7]/80 overflow-x-auto">
                            <div className="flex gap-2 mb-2">
                                <div className="size-3 rounded-full bg-red-400" />
                                <div className="size-3 rounded-full bg-yellow-400" />
                                <div className="size-3 rounded-full bg-green-400" />
                            </div>
                            <code className="block whitespace-pre">
                                {activeTab === 'card' && `<Card variant="glass" padding="xl">\n  <Badge>Pro Plan</Badge>\n  <Text>Organic Growth</Text>\n  <ProgressBar value={75} />\n</Card>`}
                                {activeTab === 'button' && `<Button \n  variant="primary" \n  interaction="spring" \n  onPress={handlePress}\n>\n  Primary Interaction\n</Button>`}
                                {activeTab === 'input' && `<Input \n  label="Email" \n  variant="soft" \n  validationState="valid"\n/>`}
                            </code>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Credibility = () => (
    <div className="border-y border-[#2D2A26]/5 bg-white/30 backdrop-blur-sm overflow-hidden">
        <div className="max-w-400 mx-auto px-6 md:px-12 py-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                    { label: "Weekly Downloads", value: "12k+" },
                    { label: "GitHub Stars", value: "3.4k" },
                    { label: "Production Apps", value: "150+" },
                    { label: "Bundle Size", value: "<15kb" },
                ].map((stat, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        viewport={{ once: true }}
                        className="text-center md:text-left relative group"
                    >
                        <div className="absolute -left-4 top-0 bottom-0 w-px bg-[#2D2A26]/5 md:block hidden" />
                        <h3 className="text-4xl font-playfair text-[#2D2A26] mb-1">{stat.value}</h3>
                        <p className="text-xs font-mono text-[#4A4741]/60 uppercase tracking-widest">{stat.label}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
);

const Philosophy = () => {
    const cards = [
        {
            title: "Fluid over Rigid",
            desc: "Layouts should handle content changes gracefully. We use framer-motion layout animations by default to prevent jarring layout shifts.",
            bg: "bg-[#E5DEFF]",
            icon: Zap
        },
        {
            title: "Composition First",
            desc: "Avoid the 'Prop Drilling' hell. We utilize the Compound Component pattern to give you control over rendering while we handle state.",
            bg: "bg-[#FFD6E0]",
            icon: Layers
        },
        {
            title: "Radix Primitives",
            desc: "We don't reinvent the wheel. We wrap Radix UI primitives to ensure full WAI-ARIA compliance, focus management, and keyboard navigation.",
            bg: "bg-[#C1F0DC]",
            icon: Accessibility
        },
    ];

    return (
        <section id="philosophy" className="py-32 px-6 md:px-12 max-w-400 mx-auto">
            <SectionHeading title="Our Philosophy" align="left" />

            <div className="grid md:grid-cols-3 gap-8">
                {cards.map((card, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}   
                        transition={{ delay: idx * 0.2, duration: 0.6 }}
                        className="group relative p-8 rounded-4xl bg-white border border-[#2D2A26]/5 hover:border-[#2D2A26]/20 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden"
                    >
                        <div className={cn("absolute -right-12 -top-12 size-40 rounded-full opacity-20 transition-transform duration-500 group-hover:scale-150", card.bg)} />

                        <div className={cn("size-14 rounded-2xl flex items-center justify-center text-[#2D2A26] mb-8 relative z-10", card.bg)}>
                            <card.icon size={28} />
                        </div>
                        <h3 className="text-2xl font-playfair text-[#2D2A26] mb-4 relative z-10">{card.title}</h3>
                        <p className="text-[#4A4741]/80 leading-relaxed font-outfit relative z-10">
                            {card.desc}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

const Architecture = () => (
    <section className="py-24 bg-[#FAFAF9] border-y border-[#2D2A26]/5 overflow-hidden">
        <div className="max-w-400 mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <Badge color="primary" className="mb-6">Architecture</Badge>
                <h2 className="text-4xl md:text-5xl font-playfair text-[#2D2A26] mb-6 leading-tight">
                    Designed for <span className='italic text-rose-300'>scale,</span> <br />not just <span className='italic text-violet-400'>prototypes.</span>
                </h2>
                <ul className="space-y-6 mt-10">
                    {[
                        "Exported Types: Every prop and interface is exported.",
                        "Tree Shakeable: ESM modules ensure you only bundle what you use.",
                        "Server Components: 'use client' directives are placed surgically.",
                        "Theming: CSS Variables for easy runtime theme switching."
                    ].map((item, i) => (
                        <li key={i} className="flex items-start gap-4 group">
                            <div className="mt-1 size-5 rounded-full border border-[#D4A373] flex items-center justify-center text-[#D4A373] group-hover:bg-[#D4A373] group-hover:text-white transition-colors">
                                <Check size={10} />
                            </div>
                            <span className="text-[#4A4741] font-outfit text-lg">{item}</span>
                        </li>
                    ))}
                </ul>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
            >
                <div className="absolute -inset-4 bg-linear-to-tr from-[#D4A373]/10 to-[#E5DEFF]/30 rounded-[2.5rem] blur-2xl"></div>
                <div className="relative bg-[#2D2A26] rounded-4xl p-8 shadow-2xl border border-white/10 font-mono text-sm text-[#FDFBF7]">
                    <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
                        <div className="size-3 rounded-full bg-red-400" />
                        <div className="size-3 rounded-full bg-yellow-400" />
                        <div className="size-3 rounded-full bg-green-400" />
                        <span className="ml-4 opacity-50">structure.tree</span>
                    </div>
                    <div className="space-y-2 opacity-80">
                        <div className="flex items-center gap-2"><Box size={14} className="text-blue-400" /> components/</div>
                        <div className="pl-6 flex items-center gap-2 border-l border-white/10"><Box size={14} className="text-blue-400" /> ui/</div>
                        <div className="pl-12 flex items-center gap-2 border-l border-white/10"><Box size={14} className="text-yellow-400" /> accordion/</div>
                        <div className="pl-18 text-green-400">index.tsx <span className="text-[#FDFBF7]/30 ml-4">// Exports</span></div>
                        <div className="pl-18 text-green-400">accordion.tsx <span className="text-[#FDFBF7]/30 ml-4">// Root</span></div>
                        <div className="pl-18 text-green-400">item.tsx <span className="text-[#FDFBF7]/30 ml-4">// Context</span></div>
                        <div className="pl-18 text-green-400">content.tsx <span className="text-[#FDFBF7]/30 ml-4">// AnimateHeight</span></div>
                        <div className="pl-6 flex items-center gap-2 border-l border-white/10 mt-4"><Box size={14} className="text-purple-400" /> styles/</div>
                        <div className="pl-12 text-pink-400">globals.css</div>
                    </div>
                </div>
            </motion.div>
        </div>
    </section>
);

const A11y = () => (
    <section className="py-24 px-6 md:px-12 max-w-400 mx-auto">
        <div className="bg-[#2D2A26] rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
            {/* Abstract shapes for dark mode feel */}
            <div className="absolute top-0 right-0 w-125 h-125 bg-[#D4A373]/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-125 h-125 bg-[#E5DEFF]/10 rounded-full blur-[100px]" />

            <div className="relative z-10 max-w-3xl mx-auto">
                <Badge color="mint" className="bg-[#C1F0DC]/20 text-[#C1F0DC] border-[#C1F0DC]/40">Accessibility First</Badge>
                <h2 className="text-4xl md:text-6xl font-playfair text-[#FDFBF7] mt-6 mb-12">
                    Inclusive by <span className='italic text-rose-300'>default,</span> <br /> not as an afterthought.
                </h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { label: 'Screen Readers', icon: Accessibility },
                        { label: 'Keyboard Nav', icon: Terminal },
                        { label: 'Reduced Motion', icon: Layers },
                        { label: 'High Contrast', icon: Zap }
                    ].map((feat, i) => (
                        <div key={i} className="p-6 rounded-4xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                            <feat.icon className="mx-auto mb-4 text-[#C1F0DC]" size={24} />
                            <p className="font-medium text-[#FDFBF7]">{feat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
);

const UseCases = () => (
    <section className="py-32 px-6 md:px-12 max-w-400 mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
                <h2 className="text-4xl font-playfair text-[#2D2A26] mb-6">Built for <span className='italic text-rose-300'>Real Applications</span></h2>
                <p className="text-[#4A4741]/80 font-outfit text-lg mb-8">
                    While Nice UI looks soft, it powers dense dashboards and complex SaaS interfaces. The spacing system is rigorous enough for data grids.
                </p>
                <div className="flex gap-4">
                    <div className="h-12 w-12 rounded-full bg-[#FFDAC1] flex items-center justify-center font-playfair italic font-bold">1</div>
                    <div className="h-12 w-12 rounded-full bg-[#E5DEFF] flex items-center justify-center font-playfair italic font-bold">2</div>
                    <div className="h-12 w-12 rounded-full bg-[#C1F0DC] flex items-center justify-center font-playfair italic font-bold">3</div>
                </div>
            </div>

            {/* Mock Dashboard UI */}
            <motion.div
                initial={{ opacity: 0, y: 50, rotateX: 10 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="w-full aspect-4/3 bg-white rounded-2xl shadow-2xl border border-[#2D2A26]/5 p-2 overflow-hidden transform perspective-1000"
            >
                <div className="h-full w-full bg-[#FDFBF7] rounded-xl overflow-hidden flex">
                    {/* Sidebar */}
                    <div className="w-16 md:w-64 border-r border-[#2D2A26]/5 p-6 flex flex-col gap-6">
                        <div className="h-8 w-8 bg-[#2D2A26] rounded-lg" />
                        <div className="space-y-3 mt-4">
                            {[1, 2, 3, 4].map(i => <div key={i} className="h-2 w-full bg-[#2D2A26]/5 rounded" />)}
                        </div>
                    </div>
                    {/* Main Content */}
                    <div className="flex-1 p-8 overflow-hidden">
                        <div className="flex justify-between items-end mb-8">
                            <div className="space-y-2">
                                <div className="h-8 w-48 bg-[#2D2A26]/10 rounded-lg" />
                                <div className="h-4 w-32 bg-[#2D2A26]/5 rounded-lg" />
                            </div>
                            <div className="h-10 w-32 bg-[#2D2A26] rounded-lg shadow-lg" />
                        </div>
                        <div className="grid grid-cols-3 gap-6 mb-8">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="aspect-video rounded-xl bg-white border border-[#2D2A26]/5 p-4 shadow-sm">
                                    <div className="size-8 rounded-full bg-[#FFD6E0]/50 mb-4" />
                                    <div className="h-2 w-1/2 bg-[#2D2A26]/5 rounded" />
                                </div>
                            ))}
                        </div>
                        <div className="h-full rounded-xl border border-[#2D2A26]/5 bg-white shadow-sm p-4">
                            <div className="flex justify-between mb-4">
                                <div className="h-4 w-24 bg-[#2D2A26]/10 rounded" />
                                <div className="h-4 w-4 bg-[#2D2A26]/10 rounded-full" />
                            </div>
                            <div className="space-y-3">
                                {[1, 2, 3, 4, 5].map(i => <div key={i} className="h-8 w-full bg-[#FDFBF7] rounded flex items-center px-4"><div className="h-2 w-full bg-[#2D2A26]/5 rounded" /></div>)}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    </section>
);

const DocsPreview = () => (
    <section id="docs" className="py-24 px-6 md:px-12 max-w-400 mx-auto">
        <div className="relative bg-stone-800 rounded-[3rem] p-12 md:p-20 text-center border border-[#E5DEFF] overflow-hidden">
            {/* Background noise/grain could go here */}

            <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFDAC1]/20 rounded-full blur-[80px]"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E5DEFF]/10 rounded-full blur-[80px]"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative z-10"
            >
                <h2 className="text-4xl md:text-7xl font-playfair text-white mb-9">Ready to build<br />something <span className='italic text-[#FFDAC1]'>nice?</span></h2>
                <p className="text-lg text-white/70 max-w-xl mx-auto mb-10 font-outfit">
                    Copy-pasteable examples, deep dives into props, and interactive playgrounds for every component.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="px-8 py-4 bg-[#141414] text-[#FDFBF7] rounded-xl font-medium hover:scale-105 transition-transform shadow-xl">
                        Explore Documentation
                    </button>
                    <button className="px-8 py-4 bg-white text-[#2D2A26] rounded-xl font-medium hover:bg-white/80 transition-colors shadow-sm">
                        View on GitHub
                    </button>
                </div>
            </motion.div>
        </div>
    </section>
);

const Footer = () => (
    <footer className="bg-white/50 border-t border-[#2D2A26]/5 py-20">
        <div className="max-w-400 mx-auto px-6 md:px-12 grid md:grid-cols-4 gap-12">
            <div className="col-span-2">
                <div className="flex items-center gap-3 mb-6">
                    <div className="size-8 bg-[#2D2A26] rounded-lg flex items-center justify-center text-[#FDFBF7] font-playfair font-bold italic">N</div>
                    <span className="font-playfair text-[#2D2A26] text-xl">Nice UI</span>
                </div>
                <p className="text-[#4A4741]/60 max-w-sm mb-8">
                    A modern, organic component library for the web. Built with care for developers who value aesthetics and accessibility.
                </p>
                <div className="text-xs text-[#4A4741]/40 font-mono">
                    Released under MIT License. <br />
                    © 2026 Nice UI Inc.
                </div>
            </div>

            <div>
                <h4 className="font-playfair italic text-[#2D2A26] mb-6">Project</h4>
                <ul className="space-y-3 font-outfit text-sm text-[#4A4741]/70">
                    <li><a href="#" className="hover:text-[#2D2A26] transition-colors">Overview</a></li>
                    <li><a href="#" className="hover:text-[#2D2A26] transition-colors">Changelog</a></li>
                    <li><a href="#" className="hover:text-[#2D2A26] transition-colors">Roadmap</a></li>
                    <li><a href="#" className="hover:text-[#2D2A26] transition-colors">Accessibility</a></li>
                </ul>
            </div>

            <div>
                <h4 className="font-playfair italic text-[#2D2A26] mb-6">Community</h4>
                <ul className="space-y-3 font-outfit text-sm text-[#4A4741]/70">
                    <li><a href="#" className="hover:text-[#2D2A26] transition-colors">GitHub</a></li>
                    <li><a href="#" className="hover:text-[#2D2A26] transition-colors">Discord</a></li>
                    <li><a href="#" className="hover:text-[#2D2A26] transition-colors">Twitter</a></li>
                </ul>
            </div>
        </div>
    </footer>
);

export default function LandingPage() {
    // Inject fonts dynamically
    return (
        <div className="bg-[#FDFBF7] text-[#4A4741] font-sans antialiased overflow-x-hidden min-h-screen relative selection:bg-[#FFDAC1] selection:text-[#2D2A26]">
            <style dangerouslySetInnerHTML={{
                __html: `
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600&family=Fira+Code:wght@400;500&display=swap');
        
        html { scroll-behavior: smooth; }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #D4D4D0; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #B0B0AE; }
       `}} />

            <Navbar />
            <main>
                <Hero />
                <Showcase />
                <Credibility />
                <Philosophy />
                <Architecture />
                <A11y />
                <UseCases />
                <DocsPreview />
            </main>
            <Footer />
        </div>
    );
}