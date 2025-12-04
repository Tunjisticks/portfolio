export default function Projects() {
  const projects = [
    {
      title: 'Todo App',
      link: 'https://your-todo-link.netlify.app',
      desc: 'A simple and clean task management app.',
    },
    {
      title: 'Weather App',
      link: 'https://your-weather-link.netlify.app',
      desc: 'Weather forecast using API integration.',
    },
    {
      title: 'Quiz App',
      link: 'https://your-quiz-link.netlify.app',
      desc: 'A simple quiz application with score tracking.',
    },
  ];

  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="projects-grid">
        {projects.map((p) => (
          <div className="project-card" key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <a href={p.link} target="_blank">
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
