function Contact() {
    return (
        <section id="contact" className="contact-section">
            <div className="section-container contact-container">
                <p className="section-tag">GET IN TOUCH</p>

                <h2 className="section-title">
                    Let's build something <span>together.</span>
                </h2>

                <p className="contact-description">
                    I'm open to internship opportunities, collaborations, and
                    interesting projects. Feel free to reach out.
                </p>

                <div className="contact-links">
                    <a
                        href="mailto:bidhanankit06@gmail.com"
                        className="contact-item"
                    >
                        <span>Email</span>
                        <strong>bidhanankit06@gmail.com ↗</strong>
                    </a>

                    <a
                        href="https://github.com/Ankit-Bidhan"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-item"
                    >
                        <span>GitHub</span>
                        <strong>github.com/Ankit-Bidhan ↗</strong>
                    </a>

                    <a
                        href="https://www.linkedin.com/in/ankit-bidhan-a3090631a"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-item"
                    >
                        <span>LinkedIn</span>
                        <strong>linkedin.com/in/ankit-bidhan ↗</strong>
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Contact;