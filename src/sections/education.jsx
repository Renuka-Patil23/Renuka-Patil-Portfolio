
import { motion } from 'motion/react'
import {
    GraduationCap,
    MapPin,
    CalendarDays,
    Sparkles,
    BookOpen,
    ArrowUpRight,
} from 'lucide-react'
import './education.css'

function Education() {
    return (
        <section className="education-section" id="education">
            <div className="education-container">

                <motion.div
                    className="education-heading"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="education-eyebrow">
                        <Sparkles size={15} /> MY ACADEMIC BACKGROUND
                    </span>

                    <h2>
                        My <span>Education.</span>
                    </h2>

                    <p>
                        Learning, growing and building the foundation for my future.
                    </p>
                </motion.div>

                <motion.div
                    className="education-showcase"
                    initial={{ opacity: 0, y: 60, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.8 }}
                >
                    {/* LEFT VISUAL */}
                    <div className="education-visual">
                        <div className="education-glow"></div>

                        <div className="education-orbit orbit-one"></div>
                        <div className="education-orbit orbit-two"></div>

                        <motion.div
                            className="education-cap"
                            animate={{ y: [0, -14, 0], rotate: [-3, 3, -3] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        >
                            <GraduationCap size={125} strokeWidth={1.1} />
                        </motion.div>

                        <div className="floating-icon floating-book">
                            <BookOpen size={25} />
                        </div>

                        <div className="floating-icon floating-sparkle">
                            <Sparkles size={22} />
                        </div>

                        <div className="visual-caption">
                            <span>LEARN</span>
                            <span>•</span>
                            <span>GROW</span>
                            <span>•</span>
                            <span>ACHIEVE</span>
                        </div>
                    </div>

                    {/* RIGHT DETAILS */}
                    <div className="education-details">
                        <div className="education-status">
                            <span className="status-dot"></span>
                            CURRENTLY PURSUING
                        </div>

                        <span className="education-number">01 / EDUCATION</span>

                        <h3>
                            Bachelor of Science
                            <span>Information Technology</span>
                        </h3>

                        <div className="education-college">
                            <MapPin size={19} />
                            <span>B. K. Birla College, Kalyan</span>
                        </div>

                        <p className="education-description">
                            Building a strong foundation in technology, programming
                            and software development while exploring new possibilities
                            in Full Stack Development and AI.
                        </p>

                        <div className="education-divider"></div>

                        <div className="education-bottom">
                            <div className="education-year">
                                <CalendarDays size={21} />
                                <div>
                                    <small>EXPECTED GRADUATION</small>
                                    <strong>2027</strong>
                                </div>
                            </div>

                            <div className="education-degree-icon">
                                <GraduationCap size={30} />
                            </div>
                        </div>

                        <span className="education-watermark">B.SC IT</span>
                    </div>
                </motion.div>

                <motion.div
                    className="education-footer"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: false }}
                >
                    <span>THE JOURNEY OF KNOWLEDGE NEVER STOPS</span>
                    <ArrowUpRight size={18} />
                </motion.div>

            </div>
        </section>
    )
}

export default Education
