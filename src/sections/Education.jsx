import { GraduationCap, Award } from "lucide-react";

function Education() {
  return (
    <section className="education" id="education">
      <div className="section-label">
        <span>04 / EDUCATION & ACHIEVEMENTS</span>
      </div>

      <h2>
        The foundation
        <br />
        <span>I'm building on.</span>
      </h2>

      <div className="education-grid">

        <div className="education-card">
          <GraduationCap size={25} />

          <p className="education-type">UNDERGRADUATE</p>

          <h3>B.Tech — Artificial Intelligence & Machine Learning</h3>

          <p>Annamacharya University</p>
          <p>Rajampet, Andhra Pradesh</p>

          <span className="education-status">3rd Year</span>
        </div>

        <div className="education-card">
          <Award size={25} />

          <p className="education-type">NPTEL CERTIFICATION</p>

          <h3>
            Introduction to Industry 4.0 and Industrial Internet of Things
          </h3>

          <p>NPTEL</p>

          <span className="education-status">Completed</span>
        </div>

        <div className="education-card">
          <Award size={25} />

          <p className="education-type">SPORTS ACHIEVEMENT</p>

          <h3>Cycle Polo Championship</h3>

          <p>District Level</p>

          <span className="education-status">2nd Place</span>
        </div>

      </div>
    </section>
  );
}

export default Education;