
import { ArrowUpRight, ArrowDown } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-label">
          <span className="status-dot"></span>
          ASPIRING SOFTWARE ENGINEER
        </p>

        <h1>
          Turning ideas
          <br />
          into <span>digital reality.</span>
        </h1>

        <p className="hero-description">
          I'm Mani, a BTech Artificial Intelligence
          and Machine Learning student passionate
          about programming, software development
          and solving real-world problems.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Work
            <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="hero-bottom">
          <p>PYTHON · WEB DEVELOPMENT · COMPUTER SCIENCE</p>

          <a href="#about" className="scroll-link">
            SCROLL TO EXPLORE
            <ArrowDown size={15} />
          </a>
        </div>
      </div>

      <div className="hero-index">
        <span>01</span>
        <span className="index-line"></span>
        <span>06</span>
      </div>
    </section>
  );
}

export default Hero;
