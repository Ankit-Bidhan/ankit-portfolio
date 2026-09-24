function Skills() {
    const skills = [
        "C",
        "c++",
        "Python",
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Firebase",
        "Firestore",
        "Cloudinary",
        "Git",
        "GitHub",
        "VS Code",
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="section-container">
                <p className="section-tag">MY SKILLS</p>

                <h2 className="section-title">
                    Technologies I <span>work with.</span>
                </h2>

                <div className="skills-grid">
                    {skills.map((skill) => (
                        <div className="skill-card" key={skill}>
                            {skill}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;