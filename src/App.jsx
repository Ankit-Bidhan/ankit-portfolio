import "./App.css";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="hero-intro">Hello, I'm</p>

            <h1>
              Ankit <span>Bidhan</span>
            </h1>

            <h2>Computer Engineering Student & Developer</h2>

            <p className="hero-description">
              I build web applications, solve programming problems, and
              explore new technologies to turn ideas into useful products.
              Also able to work through AI models to enhance productivity
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn primary-btn">
                View Projects
              </a>

              <a href="/Ankit-Bidhan-Resume.pdf" download className="btn secondary-btn">
                Download Resume
              </a>
            </div>
          </div>
        </section>

        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
