
import { useState } from 'react'
import { motion } from 'motion/react'
import {
    Mail,
    Code2,
    ArrowUpRight,
    Send,
    Sparkles,
    UserRound,
} from 'lucide-react'
import './contact.css'

function Contact() {
    const [isSending, setIsSending] = useState(false)
    const [status, setStatus] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()

        const form = e.currentTarget
        setIsSending(true)
        setStatus('')

        try {
            const response = await fetch(
                'https://formsubmit.co/ajax/05c2b822dcb51058197d47b967992a63',
                {
                    method: 'POST',
                    body: new FormData(form),
                    headers: {
                        Accept: 'application/json',
                    },
                }
            )

            const result = await response.json()

            if (response.ok && result.success === 'true') {
                setStatus('success')
                form.reset()
            } else {
                setStatus('error')
            }
        } catch {
            setStatus('error')
        } finally {
            setIsSending(false)
        }
    }

    return (
        <section className="contact-section" id="contact">
            <div className="contact-container">

                <motion.div
                    className="contact-heading"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="contact-eyebrow">
                        <Sparkles size={15} /> GET IN TOUCH
                    </span>

                    <h2>
                        Let's <span>Connect.</span>
                    </h2>

                    <p>
                        Have an idea, opportunity or just want to say hello?
                        I'd love to hear from you.
                    </p>
                </motion.div>

                <div className="contact-content">

                    {/* LEFT SIDE */}
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.7 }}
                    >
                        <h3>Let's build something amazing together.</h3>

                        <p>
                            I'm always open to learning opportunities, collaborations
                            and connecting with people who love technology.
                        </p>

                        <div className="contact-links">

                            <a href="mailto:patilrenuka1860@gmail.com" className="contact-link">
                                <div className="contact-link-icon">
                                    <Mail size={22} />
                                </div>
                                <div>
                                    <small>EMAIL ME</small>
                                    <strong>patilrenuka1860@gmail.com</strong>
                                </div>
                                <ArrowUpRight size={19} />
                            </a>

                            <a
                                href="https://github.com/Renuka-Patil23"
                                target="_blank"
                                rel="noreferrer"
                                className="contact-link"
                            >
                                <div className="contact-link-icon">
                                    <Code2 size={22} />
                                </div>
                                <div>
                                    <small>GITHUB</small>
                                    <strong>Explore My Projects</strong>
                                </div>
                                <ArrowUpRight size={19} />
                            </a>

                            <a
                                href="https://www.linkedin.com/in/renuka-patil-986713329"
                                target="_blank"
                                rel="noreferrer"
                                className="contact-link"
                            >
                                <div className="contact-link-icon">
                                    <UserRound size={22} />
                                </div>
                                <div>
                                    <small>LINKEDIN</small>
                                    <strong>Let's Connect Professionally</strong>
                                </div>
                                <ArrowUpRight size={19} />
                            </a>

                        </div>
                    </motion.div>

                    {/* RIGHT SIDE - CONTACT FORM */}
                    <motion.form
                        className="contact-form"
                        action="https://formsubmit.co/ajax/05c2b822dcb51058197d47b967992a63"
                        method="POST"
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.7 }}
                    >
                        <h3>Send Me a Message</h3>
                        <p>I'll get back to you as soon as possible.</p>

                        <input
                            type="hidden"
                            name="_subject"
                            value="New Portfolio Contact Message"
                        />

                        <input
                            type="hidden"
                            name="_captcha"
                            value="false"
                        />

                        <label>Your Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            required
                        />

                        <label>Your Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            required
                        />

                        <label>Subject</label>
                        <input
                            type="text"
                            name="subject"
                            placeholder="What is this about?"
                            required
                        />

                        <label>Your Message</label>
                        <textarea
                            name="message"
                            rows="4"
                            placeholder="Write your message here..."
                            required
                        />

                        <button type="submit" disabled={isSending}>
                            {isSending ? 'Sending...' : 'Send Message'}
                            <Send size={17} />
                        </button>

                        {status === 'success' && (
                            <p role="status" style={{ color: '#4ade80', marginTop: '12px' }}>
                                Message sent successfully! Thank you for contacting me.
                            </p>
                        )}

                        {status === 'error' && (
                            <p role="alert" style={{ color: '#f87171', marginTop: '12px' }}>
                                Something went wrong. Please try again.
                            </p>
                        )}
                    </motion.form>

                </div>

                <div className="contact-bottom">
                    <span>THANK YOU FOR VISITING MY PORTFOLIO</span>
                    <span>MADE WITH PASSION & CODE ✦</span>
                </div>

            </div>
        </section>
    )
}

export default Contact
