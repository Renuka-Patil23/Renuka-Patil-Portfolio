
import { motion } from 'motion/react'
import {
    ArrowUpRight,
    Code2,
    Lightbulb,
    Rocket,
    Brain,
    Sparkles,
    GraduationCap,
} from 'lucide-react'

const highlights = [
    {
        icon: Code2,
        title: 'Development',
        description: 'Creating responsive and interactive web applications.',
        color: 'text-lime-400',
        border: 'hover:border-lime-400/50',
    },
    {
        icon: Lightbulb,
        title: 'Creativity',
        description: 'Turning ideas into thoughtful digital experiences.',
        color: 'text-purple-400',
        border: 'hover:border-purple-400/50',
    },
    {
        icon: Brain,
        title: 'Artificial Intelligence',
        description: 'Exploring AI and its potential in modern applications.',
        color: 'text-cyan-400',
        border: 'hover:border-cyan-400/50',
    },
    {
        icon: Rocket,
        title: 'Growth Mindset',
        description: 'Learning, experimenting and improving every day.',
        color: 'text-lime-400',
        border: 'hover:border-lime-400/50',
    },
]

function About() {
    return (
        <section
            id="about"
            className="relative py-28 px-6 md:px-16 bg-[#080808] overflow-hidden"
        >
            <div className="neon-ambient neon-purple top-10 -left-40" />
            <div className="neon-ambient neon-lime bottom-0 right-0" />
            {/* Background Glow */}
            <div className="absolute top-20 -left-40 w-96 h-96 bg-purple-500/[0.07] rounded-full blur-[130px]" />
            <div className="absolute bottom-10 right-0 w-80 h-80 bg-lime-400/[0.06] rounded-full blur-[130px]" />

            <div className="relative z-10 max-w-7xl mx-auto">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.7 }}
                    className="mb-16"
                >
                    <p className="text-lime-400 uppercase tracking-[0.3em] text-xs md:text-sm mb-5 flex items-center gap-3">
                        <span className="w-8 h-[1px] bg-lime-400" />
                        GET TO KNOW ME
                    </p>

                    <h2 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">
                        More Than Just
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-purple-400">
                            A Developer.
                        </span>
                    </h2>
                </motion.div>

                {/* Main Introduction */}
                <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center">

                    {/* LEFT CONTENT */}
                    <motion.div
                        initial={{ opacity: 0, x: -35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="inline-flex items-center gap-2 text-purple-300 text-sm mb-6">
                            <Sparkles size={17} />
                            <span>Curious mind. Creative approach.</span>
                        </div>

                        <h3 className="text-3xl md:text-4xl font-bold leading-tight mb-7">
                            Turning Ideas Into
                            <span className="text-lime-400"> Digital Reality.</span>
                        </h3>

                        <p className="text-gray-400 leading-8 mb-5">
                            Hi, I'm Renuka Patil, an aspiring Full Stack Developer
                            who enjoys building creative and meaningful digital
                            experiences.
                        </p>

                        <p className="text-gray-400 leading-8 mb-5">
                            My interests span across frontend development,
                            backend technologies and databases. I enjoy exploring
                            how different technologies come together to create
                            useful applications.
                        </p>

                        <p className="text-gray-400 leading-8">
                            I'm also exploring Artificial Intelligence and looking
                            forward to combining my development skills with
                            intelligent solutions. For me, every project is an
                            opportunity to learn something new and grow.
                        </p>

                        <a
                            href="#contact"
                            className="group inline-flex items-center gap-3 mt-9 text-lime-400 font-semibold hover:text-white transition-colors"
                        >
                            Let's Connect
                            <span className="w-9 h-9 rounded-full border border-lime-400/40 flex items-center justify-center group-hover:bg-lime-400 group-hover:text-black transition-all">
                                <ArrowUpRight size={18} />
                            </span>
                        </a>
                    </motion.div>

                    {/* RIGHT HIGHLIGHT VISUAL */}
                    <motion.div
                        initial={{ opacity: 0, x: 35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.7 }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-lime-400/10 blur-3xl rounded-full" />

                        <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {highlights.map((item, index) => {
                                const Icon = item.icon

                                return (
                                    <motion.div
                                        key={item.title}
                                        initial={{ opacity: 0, y: 25 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: false }}
                                        transition={{
                                            duration: 0.5,
                                            delay: index * 0.12,
                                        }}
                                        whileHover={{
                                            y: -8,
                                            rotateX: 4,
                                            rotateY: -4,
                                        }}
                                        className={`group relative p-7 min-h-[205px] rounded-2xl border border-white/10 bg-white/[0.035] backdrop-blur-md transition-colors duration-300 ${item.border}`}
                                    >
                                        <div className={`mb-7 ${item.color}`}>
                                            <Icon size={32} strokeWidth={1.7} />
                                        </div>

                                        <h4 className="text-lg font-semibold text-white mb-3">
                                            {item.title}
                                        </h4>

                                        <p className="text-gray-400 text-sm leading-6">
                                            {item.description}
                                        </p>

                                        <span className="absolute top-5 right-5 text-gray-700 text-xs font-mono">
                                            0{index + 1}
                                        </span>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Highlight */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.7 }}
                    className="mt-20 p-7 md:p-9 rounded-3xl border border-white/10 bg-gradient-to-r from-purple-500/[0.08] via-white/[0.025] to-lime-400/[0.06] flex flex-col md:flex-row items-start md:items-center justify-between gap-7"
                >
                    <div className="flex items-start gap-5">
                        <div className="w-14 h-14 shrink-0 rounded-2xl bg-purple-400/10 border border-purple-400/20 flex items-center justify-center text-purple-300">
                            <GraduationCap size={29} />
                        </div>

                        <div>
                            <p className="text-purple-300 text-xs tracking-[0.2em] uppercase mb-2">
                                Currently Growing
                            </p>

                            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                                Building My Future in Tech.
                            </h3>

                            <p className="text-gray-400 text-sm leading-6">
                                Pursuing B.Sc. Information Technology and working
                                towards becoming a Full Stack + AI Developer.
                            </p>
                        </div>
                    </div>

                    <a
                        href="#education"
                        className="shrink-0 inline-flex items-center gap-2 text-lime-400 font-semibold text-sm hover:gap-4 transition-all"
                    >
                        My Education
                        <ArrowUpRight size={18} />
                    </a>
                </motion.div>

            </div>
        </section>
    )
}

export default About
