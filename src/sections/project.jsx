
import { motion } from 'motion/react'
import {
    Code2,
    BarChart3,
    ShoppingBag,
    ArrowUpRight,
} from 'lucide-react'
import './project.css'

const projects = [
    {
        id: 1,
        name: 'PricePulse',
        subtitle: 'Smart Product Intelligence System',
        description:
            'A Python-based product intelligence application that collects product data through web scraping and analyzes price trends using interactive dashboards.',
        category: 'DATA ANALYTICS',
        technologies: [
            'Python',
            'BeautifulSoup',
            'Requests',
            'Pandas',
            'SQLite',
            'Streamlit',
            'Plotly',
        ],
        github: 'https://github.com/Renuka-Patil23/PricePulse',
        icon: BarChart3,
        preview: 'pricepulse',
        number: '01',
    },
    {
        id: 2,
        name: 'SilaiMitra',
        subtitle: 'Tailoring Management Platform',
        description:
            'A full-stack platform designed to simplify tailoring business operations with customer management, order tracking and organized workflow management.',
        category: 'FULL STACK DEVELOPMENT',
        technologies: [
            'React',
            'JavaScript',
            'Node.js',
            'Express.js',
            'MySQL',
            'JWT',
        ],
        github: 'https://github.com/Renuka-Patil23/SilaiMitra',
        icon: ShoppingBag,
        preview: 'silaimitra',
        number: '02',
    },
]

function PricePulsePreview() {
    return (
        <div className="project-preview price-preview">
            <div className="preview-topbar">
                <span className="preview-dot" />
                <span className="preview-dot" />
                <span className="preview-dot" />
                <span className="preview-label">PRICEPULSE DASHBOARD</span>
            </div>

            <div className="preview-dashboard">
                <div className="preview-stat">
                    <span>Total Products</span>
                    <strong>1,000</strong>
                    <small>Product Records</small>
                </div>

                <div className="preview-stat">
                    <span>Average Price</span>
                    <strong>$35.07</strong>
                    <small>Product Insights</small>
                </div>
            </div>

            <div className="preview-chart">
                <div className="chart-heading">
                    <span>Price Analytics</span>
                    <BarChart3 size={17} />
                </div>
                <div className="chart-bars">
                    {[35, 55, 42, 75, 58, 88, 65, 100, 72, 90].map(
                        (height, index) => (
                            <span key={index} style={{ height: `${height}%` }} />
                        ),
                    )}
                </div>
            </div>
        </div>
    )
}

function SilaiMitraPreview() {
    return (
        <div className="project-preview silai-preview">
            <div className="preview-topbar">
                <span className="preview-dot" />
                <span className="preview-dot" />
                <span className="preview-dot" />
                <span className="preview-label">SILAIMITRA WORKSPACE</span>
            </div>

            <div className="silai-content">
                <div className="silai-sidebar">
                    <span className="silai-logo">S</span>
                    <span className="active-side" />
                    <span />
                    <span />
                    <span />
                </div>

                <div className="silai-main">
                    <div className="silai-heading">
                        <div>
                            <small>WELCOME BACK</small>
                            <strong>Dashboard</strong>
                        </div>
                        <ShoppingBag size={20} />
                    </div>

                    <div className="silai-stats">
                        <div>
                            <small>Customers</small>
                            <strong>128</strong>
                        </div>
                        <div>
                            <small>Orders</small>
                            <strong>56</strong>
                        </div>
                    </div>

                    <div className="silai-order">
                        <span>Recent Orders</span>
                        <div />
                        <div />
                        <div />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function Projects() {
    return (
        <section className="projects-section" id="projects">
            <div className="projects-container">
                <motion.div
                    className="projects-heading"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="projects-eyebrow">
                        <Code2 size={15} /> WHAT I'VE BUILT
                    </span>

                    <h2>
                        Featured <span>Projects.</span>
                    </h2>

                    <p>
                        Turning ideas into meaningful digital experiences through
                        creativity, code and continuous learning.
                    </p>
                </motion.div>

                <div className="projects-grid">
                    {projects.map((project, index) => {
                        const ProjectIcon = project.icon

                        return (
                            <motion.article
                                className="project-card"
                                key={project.id}
                                initial={{ opacity: 0, y: 60 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{ duration: 0.65, delay: index * 0.15 }}
                                whileHover={{
                                    y: -12,
                                    rotateX: 2,
                                    rotateY: index === 0 ? -2 : 2,
                                    scale: 1.015,
                                }}
                            >
                                <div className="project-visual">
                                    {project.preview === 'pricepulse' ? (
                                        <PricePulsePreview />
                                    ) : (
                                        <SilaiMitraPreview />
                                    )}

                                    <span className="project-number">{project.number}</span>
                                    <span className="project-category">
                                        {project.category}
                                    </span>
                                </div>

                                <div className="project-info">
                                    <div className="project-title-row">
                                        <div className="project-icon">
                                            <ProjectIcon size={21} />
                                        </div>
                                        <span className="project-type">PERSONAL PROJECT</span>
                                    </div>

                                    <h3>{project.name}</h3>
                                    <h4>{project.subtitle}</h4>
                                    <p>{project.description}</p>

                                    <div className="project-tech">
                                        {project.technologies.map((tech) => (
                                            <span key={tech}>{tech}</span>
                                        ))}
                                    </div>

                                    <div className="project-actions">
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="github-link"
                                        >
                                            <code2 size={17} />
                                            View Source
                                            <ArrowUpRight size={15} />
                                        </a>
                                    </div>
                                </div>
                            </motion.article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
