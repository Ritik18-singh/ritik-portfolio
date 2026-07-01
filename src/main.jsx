import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

const projects = [
  { title: "TaskFlow Dashboard", text: "A productivity dashboard with cards, filters, and progress tracking." },
  { title: "ShopEase Store", text: "A modern ecommerce page with product cards and checkout sections." },
  { title: "WeatherNow", text: "A weather app design using clean forecast cards and API-ready structure." }
];

function App() {
  return (
    <main>
      <nav>
        <h2>Ritik Singh</h2>
        <div>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

   <section className="hero">
  <div>
    <p className="tag">Full Stack Developer</p>
    <h1>Hi, I am Ritik Singh. I build modern websites with React.</h1>
    <p>
      I am an MCA student with a strong interest in Javascript Full Stack Development.
      I enjoy building responsive web applications, learning new technologies, and solving programming problems. I am currently expanding my skills in Data Structures & Algorithms.
      I create responsive, clean, and user-friendly web experiences using
      HTML, CSS, JavaScript, React, and Vite.
    </p>
    <a className="btn" href="#projects">View My Work</a>
  </div>

  <div className="photoCard">
    <img src="/ritik-pro.jpeg" alt="Ritik Singh" />
  </div>
</section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am an enthusiastic web developer with a passion for creating modern, high-performance, and accessible web applications. My focus is on developing websites and applications that are fast, visually appealing, and easy to use.

I enjoy solving real-world challenges by writing clean, efficient, and scalable code while continuously learning new technologies and industry best practices. I have experience working with Java, JavaScript, React, Node.js, HTML, CSS, MySQL, Git, and GitHub, and I am currently expanding my expertise in Spring Boot and backend development.

I believe every project is an opportunity to learn, innovate, and improve. I value collaboration, attention to detail, and writing maintainable code that delivers long-term value. My ambition is to contribute to impactful software projects, grow as a developer, and build technology that improves people's lives.

        </p>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>
        <div className="grid">
          {projects.map((project) => (
            <article className="card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.text}</p>
              <span>React • JavaScript • CSS</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Skills</h2>
        <div className="skills">
          {["HTML", "CSS", "JavaScript", "React", "Vite", "Git", "Responsive Design"].map(skill => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact">
        <h2>Contact</h2>
        <p>Email: ritik.singh.katheria.com</p>
        <p>GitHub: https://github.com/Ritik18-singh</p>
        <p>LinkedIn: https://linkedin.com/in/ritik18-singh</p>
        <p>7048823289</p>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);