
import { ArrowUpRight } from "lucide-react";

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="section-label">
        <span>03 / SELECTED WORK</span>
      </div>

      <div className="projects-heading">
        <h2>
          Ideas into
          <br />
          <span>real projects.</span>
        </h2>

        <p>
          A selection of projects built while
          learning and exploring software development.
        </p>
      </div>

      <div className="project-card">
        <div className="project-number">01 — FEATURED PROJECT</div>

        <div className="project-info">
          <div>
            <h3>SeatWise</h3>
            <p className="project-subtitle">
              Smart Examination Seating & Hall Allocation System
            </p>
          </div>

          <p className="project-description">
            A web-based system designed to simplify examination
            seating arrangements, hall allocation and student
            seat management.
          </p>

          <div className="project-tags">
            <span>React</span>
            <span>JavaScript</span>
            <span>Node.js</span>
            <span>Express</span>
            <span>MongoDB</span>
          </div>

          <div className="project-links">
            <a
              href="https://github.com/Manikanta-068/SeatWise"
              target="_blank"
              rel="noreferrer"
            >
              SOURCE CODE
              <ArrowUpRight size={17} />
            </a>

            <a
              href="https://manikanta-068.github.io/SeatWise/"
              target="_blank"
              rel="noreferrer"
            >
              LIVE PROJECT
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
