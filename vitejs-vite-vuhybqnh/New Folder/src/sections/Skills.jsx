export default function Skills() {
  const skills = [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Git & GitHub',
    'Tailwind CSS',
    'API Integration',
  ];

  return (
    <section id="skills">
      <h2>Skills</h2>

      <div className="skills-grid">
        {skills.map((s) => (
          <div className="skill-box" key={s}>
            {s}
          </div>
        ))}
      </div>
    </section>
  );
}
