function Skills() {
    const skillGroups = [
        {
            title: "Programming Languages",
            skills: ["C", "C++", "Python", "Java (Learning)"],
        },
        {
            title: "Frontend Development",
            skills: ["HTML", "CSS", "JavaScript", "React"],
        },
        {
            title: "Backend & APIs",
            skills: ["Firebase Authentication", "Cloud Firestore", "Cloudinary", "Google Gemini API", "Open-Meteo API"],
        },
        {
            title: "Tools & Platforms",
            skills: ["Git", "GitHub", "VS Code", "Vite"],
        },
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="section-container">
                <p className="section-tag">MY SKILLS</p>

                <h2 className="section-title">
                    Technologies I <span>work with.</span>
                </h2>

                <div className="skill-groups">
                    {skillGroups.map((group) => (
                        <div className="skill-group" key={group.title}>
                            <h3 className="skill-group-title">{group.title}</h3>
                            <div className="skills-grid">
                                {group.skills.map((skill) => (
                                    <div className="skill-card" key={skill}>
                                        {skill}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;
