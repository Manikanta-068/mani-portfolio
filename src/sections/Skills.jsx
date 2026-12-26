
import {
  Code2,
  Globe,
  Database,
  Brain,
  Wrench,
  Terminal,
} from "lucide-react";

function Skills() {
  const skillGroups = [
    {
      icon: <Code2 />,
      title: "Programming",
      skills: ["Python", "JavaScript"],
      status: "LEARNING",
    },
    {
      icon: <Globe />,
      title: "Frontend Development",
      skills: ["HTML", "CSS", "React"],
      status: "LEARNING",
    },
    {
      icon: <Database />,
      title: "Backend & Database",
      skills: ["Node.js", "Express", "MongoDB", "SQL"],
      status: "EXPLORING",
    },
    {
      icon: <Brain />,
      title: "Computer Science",
      skills: ["DSA", "DBMS", "Operating Systems", "Networks"],
      status: "LEARNING",
    },
    {
      icon: <Wrench />,
      title: "Tools",
      skills: ["VS Code", "Git", "GitHub"],
      status: "USING",
    },
    {
      icon: <Terminal />,
      title: "Development",
      skills: ["Problem Solving", "Project Building"],
      status: "PRACTICING",
    },
  ];

  return (
    <section className="skills" id="skills">
      <div className="section-label">
        <span>02 / MY SKILLS</span>
      </div>

      <div className="skills-heading">
        <h2>
          Learning today.
          <br />
          <span>Building tomorrow.</span>
        </h2>
        <p>
          Technologies and concepts I'm learning,
          exploring and practising on my journey
          towards software engineering.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>
            <div className="skill-card-top">
              {group.icon}
              <span>{group.status}</span>
            </div>

            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
