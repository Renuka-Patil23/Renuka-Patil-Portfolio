
import { motion } from 'motion/react'
import {
    ArrowDown,
    ArrowUpRight,
    Code2,
    Sparkles,
    Terminal,
    Braces,
    Layers,
} from 'lucide-react'

function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center overflow-hidden px-6 md:px-16 pt-28 pb-20 bg-[#050505]"
        >
            {/* Background Effects */}
            <div className="absolute top-10 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px]" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-lime-400/10 rounded-full blur-[140px]" />
            <div className="absolute inset-0 opacity-[0.035]"
                style={{
                    backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
                    backgroundSize: '55px 55px',
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-14 items-center">
                {/* Corner Light Rays */}
                <div className="neon-spread">
                    {/* <div className="neon-spread-purple"></div>
                    <div className="neon-spread-cyan"></div>
                    <div className="neon-spread-lime"></div> */}
                </div>

                {/* LEFT CONTENT */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-lime-400/20 bg-lime-400/[0.06] mb-8">
                        <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                        <span className="text-lime-300 text-xs tracking-widest uppercase">
                            Available for opportunities
                        </span>
                    </div>

                    <p className="text-gray-400 tracking-[0.3em] uppercase text-sm mb-4">
                        Hello, I'm
                    </p>

                    <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight">
                        Renuka
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 via-lime-300 to-purple-400">
                            Patil.
                        </span>
                    </h1>

                    <div className="flex flex-wrap items-center gap-3 mt-7">
                        <span className="text-xl md:text-2xl font-semibold text-white">
                            Full Stack Developer
                        </span>
                        <span className="text-lime-400 text-2xl">+</span>
                        <span className="text-xl md:text-2xl font-semibold text-purple-400">
                            AI Enthusiast
                        </span>
                    </div>

                    <p className="text-gray-400 max-w-xl mt-6 leading-8 text-base">
                        I enjoy transforming ideas into interactive digital experiences.
                        From building full-stack applications to exploring AI,
                        I'm passionate about creating technology that makes a difference.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-9">
                        <a
                            href="#projects"
                            className="group flex items-center gap-3 bg-lime-400 text-black px-7 py-4 rounded-full font-bold hover:bg-lime-300 hover:shadow-[0_0_30px_rgba(163,230,53,0.25)] transition-all duration-300"
                        >
                            Explore My Work
                            <ArrowUpRight size={19} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </a>

                        <a
                            href="#contact"
                            className="flex items-center gap-3 px-7 py-4 rounded-full border border-white/20 text-white hover:border-purple-400 hover:text-purple-300 transition-all duration-300"
                        >
                            Let's Connect
                            <ArrowUpRight size={18} />
                        </a>
                    </div>

                    <div className="flex items-center gap-4 mt-12">
                        <div className="w-12 h-[1px] bg-lime-400" />
                        <p className="text-gray-500 text-xs tracking-[0.2em] uppercase">
                            Build · Learn · Innovate
                        </p>
                    </div>
                </motion.div>

                {/* RIGHT VISUAL */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="flex justify-center items-center"
                >
                    <div className="relative w-full max-w-[430px] aspect-square flex items-center justify-center">

                        {/* Outer Rings */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
                            className="absolute w-[95%] h-[95%] rounded-full border border-dashed border-purple-400/30"
                        />

                        <div className="absolute w-[78%] h-[78%] rounded-full border border-lime-400/20" />

                        <div className="absolute w-[60%] h-[60%] rounded-full bg-gradient-to-br from-lime-400/10 to-purple-500/20 blur-3xl" />

                        {/* Main Developer Card */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                            className="relative z-10 w-[85%] rounded-3xl border border-white/10 bg-[#111116]/90 backdrop-blur-xl shadow-[0_25px_80px_rgba(0,0,0,0.6)] overflow-hidden"
                        >
                            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                                <div className="flex gap-2">
                                    <span className="w-3 h-3 rounded-full bg-red-400" />
                                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                                    <span className="w-3 h-3 rounded-full bg-green-400" />
                                </div>

                                <span className="text-xs text-gray-500 font-mono">
                                    developer.js
                                </span>

                                <Code2 size={17} className="text-lime-400" />
                            </div>

                            <div className="p-6 md:p-8 font-mono text-sm md:text-base leading-9">
                                <p className="text-purple-400">
                                    const <span className="text-lime-300">developer</span> = {'{'}
                                </p>

                                <p className="pl-5 text-gray-400">
                                    name: <span className="text-green-300">'Renuka Patil'</span>,
                                </p>

                                <p className="pl-5 text-gray-400">
                                    role: <span className="text-green-300">'Full Stack Developer'</span>,
                                </p>

                                <p className="pl-5 text-gray-400">
                                    interests: [
                                </p>

                                <p className="pl-10 text-cyan-300">
                                    'Web Development',
                                </p>

                                <p className="pl-10 text-cyan-300">
                                    'Artificial Intelligence'
                                </p>

                                <p className="pl-5 text-gray-400">
                                    ],
                                </p>

                                <p className="pl-5 text-gray-400">
                                    mindset: <span className="text-green-300">'Always Learning'</span>
                                </p>

                                <p className="text-purple-400">{'}'}</p>
                            </div>

                            <div className="flex items-center gap-3 px-6 py-4 border-t border-white/10 bg-white/[0.025]">
                                <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                                <span className="text-xs text-gray-400">
                                    Turning ideas into reality...
                                </span>
                            </div>
                        </motion.div>

                        {/* Floating Elements */}
                        <motion.div
                            animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute top-[10%] right-[0%] p-4 rounded-2xl border border-lime-400/30 bg-[#141a0d] text-lime-400 shadow-xl"
                        >
                            <Braces size={27} />
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 12, 0], rotate: [0, -8, 0] }}
                            transition={{ duration: 4.5, repeat: Infinity }}
                            className="absolute bottom-[12%] left-[-1%] p-4 rounded-2xl border border-purple-400/30 bg-[#191125] text-purple-400 shadow-xl"
                        >
                            <Terminal size={26} />
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, -9, 0] }}
                            transition={{ duration: 3.5, repeat: Infinity }}
                            className="absolute top-[25%] left-[0%] p-3 rounded-xl border border-cyan-400/30 bg-[#101a20] text-cyan-300"
                        >
                            <Sparkles size={21} />
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute bottom-[25%] right-[0%] p-3 rounded-xl border border-purple-400/30 bg-[#191125] text-purple-300"
                        >
                            <Layers size={21} />
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.a
                href="#about"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-7 left-1/2 -translate-x-1/2 text-gray-500 hover:text-lime-400 transition"
                aria-label="Scroll to About section"
            >
                <ArrowDown size={23} />
            </motion.a>
        </section>
    )
}

export default Hero
