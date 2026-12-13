function Achievements() {
    const achievements = [
        {
            mark: "TOP 10",
            label: "KURUKSHETRA UNIVERSITY HACKATHON",
            title: "Top 10 Finalist",
            description:
                "Recognized among the top 10 teams in a university-level hackathon.",
        },
        {
            mark: "SIH",
            label: "SMART INDIA HACKATHON",
            title: "Travel Assistance Platform",
            description:
                "Participated in a Smart India Hackathon project focused on building a technology-driven travel assistance platform.",
        },
    ];

    return (
        <section className="achievements-section">
            <div className="section-container">
                <p className="section-tag">ACHIEVEMENTS</p>

                <h2 className="section-title">
                    What I've <span>accomplished.</span>
                </h2>

                <div className="achievements-grid">
                    {achievements.map((achievement) => (
                        <div className="achievement-card" key={achievement.label}>
                            <div className="achievement-icon">{achievement.mark}</div>

                            <div>
                                <p className="achievement-label">{achievement.label}</p>
                                <h3>{achievement.title}</h3>
                                <p>{achievement.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Achievements;
