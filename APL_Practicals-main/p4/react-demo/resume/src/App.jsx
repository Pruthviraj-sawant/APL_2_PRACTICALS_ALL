
import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>Hi, I'm Pruthvi 👋</h1>
      <h2>Frontend Developer | React Enthusiast</h2>

      {/* About Section */}
      <section className="about">
        <h3>About Me</h3>
        <p>
          I’m passionate about creating clean, responsive, and interactive web
          applications. I enjoy learning new technologies and bringing ideas to life
          through modern web design and development.
        </p>
        <p>
          My focus is on building efficient, scalable, and visually appealing user
          interfaces. I value teamwork, continuous learning, and solving real-world
          problems with technology.
        </p>
      </section>

      {/* Skills Section */}
      <section className="skills">
        <h3>Technical Skills</h3>
        <ul>
          <li>React.js & React Hooks</li>
          <li>JavaScript (ES6+)</li>
          <li>HTML5, CSS3, Tailwind CSS</li>
          <li>Node.js (basic backend)</li>
          <li>Git & GitHub</li>
          <li>REST APIs Integration</li>
        </ul>
      </section>

      {/* Education Section */}
      <section className="education">
        <h3>Education</h3>
        <ul>
          <li>
            <strong>Bachelor of Engineering (Computer Engineering)</strong><br />
            Savitribai Phule Pune University — <em>2021–2025</em>
          </li>
          <li>
            <strong>Higher Secondary Education (HSC)</strong><br />
            Maharashtra State Board — <em>Completed in 2021</em>
          </li>
        </ul>
      </section>

      {/* Experience Section */}
      <section className="experience">
        <h3>Experience</h3>
        <ul>
          <li>
            <strong>Frontend Intern</strong> — Self Projects & Open Source
            <p>
              Worked on multiple React projects, gaining experience in component design,
              state management, and responsive layouts. Contributed to open-source projects
              and created UI components for personal libraries.
            </p>
          </li>
        </ul>
      </section>

      {/* Projects Section */}
      <section className="projects">
        <h3>Projects</h3>
        <ul>
          <li>✨ <strong>SparkelUI</strong> — UI component library built with React and Rollup.</li>
          <li>🗳 <strong>Voting DApp</strong> — Blockchain-based decentralized voting system using Solidity and Hardhat.</li>
          <li>📅 <strong>Task Scheduler</strong> — PHP-based task reminder system using CRON jobs and email verification.</li>
          <li>💬 <strong>Chat App</strong> — Real-time messaging app built with React and Firebase.</li>
        </ul>
      </section>

      {/* Certifications Section */}
      <section className="certifications">
        <h3>Certifications</h3>
        <ul>
          <li>React Frontend Development — Coursera</li>
          <li>JavaScript Algorithms and Data Structures — freeCodeCamp</li>
          <li>Blockchain Basics — NPTEL</li>
        </ul>
      </section>

      {/* Achievements Section */}
      <section className="achievements">
        <h3>Achievements</h3>
        <ul>
          <li>🏆 Winner — College Hackathon 2024</li>
          <li>🥇 Top 10 — Juspay Coding Challenge (Tree & Graph Problems)</li>
          <li>💡 Built 10+ real-world projects using React, Solidity, and PHP</li>
        </ul>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <h3>Contact</h3>
        <p>Email: <a href="mailto:pruthvi@example.com">pruthvi@example.com</a></p>
        <p>GitHub: <a href="https://github.com/Pruthviraj-sawant" target="_blank" rel="noreferrer">Pruthviraj-sawant</a></p>
        <p>LinkedIn: <a href="https://linkedin.com/in/pruthviraj-sawant" target="_blank" rel="noreferrer">linkedin.com/in/pruthviraj-sawant</a></p>
      </section>

      {/* Footer */}
      <footer>
        <p>© {new Date().getFullYear()} Pruthvi. All rights reserved.</p>
        <p>Thanks for visiting my portfolio 🙌</p>
      </footer>
    </div>
  );
}

export default App;
