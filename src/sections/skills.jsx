
import { motion } from 'motion/react'
import { Code2, Database, Server, Terminal, Wrench } from 'lucide-react'
import './skills.css'

const skillGroups = [
    {
        title: 'Programming Languages',
        icon: Terminal,
        color: '#c084fc',
        skills: ['JavaScript', 'Python', 'SQL', 'TypeScript', 'Java (Basics)', 'C++ (Basics)'],
    },
    {
        title: 'Frontend Development',
        icon: Code2,
        color: '#22d3ee',
        skills: ['HTML5', 'CSS3', 'React.js', 'JavaScript', 'Tailwind CSS'],
    },
    {
        title: 'Backend Development',
        icon: Server,
        color: '#a3e635',
        skills: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Authentication'],
    },
    {
        title: 'Database Management',
        icon: Database,
        color: '#fb923c',
        skills: ['MySQL', 'MongoDB', 'Database Design', 'CRUD Operations'],
    },
    {
        title: 'Developer Tools',
        icon: Wrench,
        color: '#f472b6',
        skills: ['Visual Studio Code', 'Git', 'GitHub', 'Jupyter Notebook', 'Docker'],
    },
]

function Skills() {
    return (
        <section id="skills" className="skills-section">
            <div className="skills-container">

                <motion.div
                    className="skills-heading"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.7 }}
                >
                    <p className="skills-label">EXPLORE MY TECH WORLD</p>
                    <h2>
                        Skills & <span>Technologies.</span>
                    </h2>
                    <p className="skills-description">
                        The tools, technologies and skills behind my ideas.
                    </p>
                </motion.div>

                {/* 3D Core */}
                <motion.div
                    className="tech-core"
                    initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
                    whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 1 }}
                >
                    <div className="core-orbit core-orbit-one" />
                    <div className="core-orbit core-orbit-two" />
                    <div className="core-sphere">
                        <span>{'</>'}</span>
                        <small>TECH WORLD</small>
                    </div>
                </motion.div>

                {/* Skill Universe */}
                <div className="skill-universe">
                    {skillGroups.map((group, index) => {
                        const Icon = group.icon

                        return (
                            <motion.div
                                key={group.title}
                                className="skill-category"
                                style={{ '--category-color': group.color }}
                                initial={{
                                    opacity: 0,
                                    y: 55,
                                    rotateX: 12,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                    rotateX: 0,
                                }}
                                viewport={{ once: false, amount: 0.15 }}
                                transition={{
                                    duration: 0.7,
                                    delay: index * 0.12,
                                }}
                            >
                                <div className="category-heading">
                                    <div className="category-icon">
                                        <Icon size={22} />
                                    </div>

                                    <h3>{group.title}</h3>
                                    <span className="category-number">
                                        0{index + 1}
                                    </span>
                                </div>

                                <div className="skill-tags">
                                    {group.skills.map((skill) => (
                                        <motion.span
                                            key={skill}
                                            className="skill-tag"
                                            whileHover={{
                                                y: -7,
                                                scale: 1.08,
                                                rotateX: 10,
                                            }}
                                            transition={{ type: 'spring', stiffness: 300 }}
                                        >
                                            {skill}
                                        </motion.span>
                                    ))}
                                </div>
                            </motion.div>
                        )
                    })}
                </div>

            </div>
        </section>
    )
}

export default Skills
