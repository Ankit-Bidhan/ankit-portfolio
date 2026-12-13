function Projects() {
    const projects = [
        {
            title: "Campus Connect",
            subtitle: "SIET Nilokheri — Academic Resource Platform",
            description:
                "A student-focused academic resource platform for SIET Nilokheri that helps students discover previous-year question papers and syllabus resources, preview PDFs, and contribute study material through a moderated community workflow.",
            features: [
                "Searchable PYQ Repository",
                "Branch, Semester & Year Filters",
                "In-app PDF Preview & Downloads",
                "Syllabus Resource Browser",
                "Contributor Applications & Dashboard",
                "Admin Approval & Moderation",
            ],
            traction: "Google Analytics · 6–12 Dec 2026: 777 views, 155 active users, 3m 36s average engagement",
            tech: [
                "HTML",
                "CSS",
                "JavaScript",
                "Firebase Authentication",
                "Cloud Firestore",
                "Cloudinary",
            ],
            github: "https://github.com/Ankit-Bidhan/sietCampus",
            demo: "https://campus-connect-siet-nilokheri.netlify.app/",
        },

        {
            title: "Travel Ease",
            subtitle: "Smart India Hackathon — Travel & Tourism Platform",
            description:
                "A team-built smart tourism platform that brings destination discovery, budget- and time-aware trip planning, community-submitted hidden gems, and AI-powered travel assistance into one experience.",
            features: [
                "Destination & Hidden Gem Discovery",
                "Budget- and Time-Aware Trip Planning",
                "Gemini AI Travel Guide",
                "Hindi Voice Narration for AI Responses",
                "Community Crowd Reports (2-Hour Freshness Window)",
                "Nearby Places Discovery with Location Permission",
                "Local Guide Applications & Admin Approval",
            ],
            tech: [
                "React",
                "Vite",
                "React Router",
                "Firebase Authentication & Firestore",
                "Google Gemini API",
                "ElevenLabs Text-to-Speech",
                "Cloudinary",
                "OpenStreetMap Overpass API",
                "Netlify Functions",
            ],
            github: "https://github.com/Ankit-Bidhan/smart-india-hackathon-project",
            demo: "https://travel-ease2026.netlify.app/",
        },
    ];

    return (
        <section id="projects" className="projects-section">
            <div className="section-container">
                <p className="section-tag">MY WORK</p>

                <h2 className="section-title">
                    Projects I've <span>built.</span>
                </h2>

                <div className="projects-grid">
                    {projects.map((project) => (
                        <article className="project-card" key={project.title}>
                            <div className="project-header">
                                <div>
                                    <p className="project-subtitle">{project.subtitle}</p>
                                    <h3>{project.title}</h3>
                                </div>

                                <div className="project-links">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="github-btn"
                                    >
                                        GitHub ↗
                                    </a>

                                    {project.demo && !project.demo.startsWith("YOUR_") && (
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="github-btn demo-btn"
                                        >
                                            Live Demo ↗
                                        </a>
                                    )}
                                </div>
                            </div>

                            <p className="project-description">
                                {project.description}
                            </p>

                            {project.traction && (
                                <div className="project-features">
                                    <span>{project.traction}</span>
                                </div>
                            )}

                            <div className="project-features">
                                {project.features.map((feature) => (
                                    <span key={feature}>{feature}</span>
                                ))}
                            </div>

                            <div className="tech-stack">
                                {project.tech.map((technology) => (
                                    <span key={technology}>{technology}</span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;