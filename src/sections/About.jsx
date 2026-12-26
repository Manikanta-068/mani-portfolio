
import { ArrowUpRight } from "lucide-react";

function About() {
  return (
    <section className="about" id="about">
      <div className="section-label">
        <span>01 / ABOUT ME</span>
      </div>

      <div className="about-content">
        <h2>
          Curious mind.
          <br />
          <span>Builder's mindset.</span>
        </h2>

        <div className="about-text">
          <p>
            I'm Mani, an Artificial Intelligence and
            Machine Learning undergraduate at
            Annamacharya University.
          </p>

          <p>
            I'm exploring software development,
            programming and computer science.
            I enjoy turning ideas into practical
            projects and learning through building.
          </p>

          <p>
            My goal is to grow into a skilled software
            engineer by consistently learning,
            experimenting and improving.
          </p>

          <a href="#projects" className="about-link">
            DISCOVER MY WORK
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
