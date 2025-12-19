import "./App.css";

function App() {
  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">K r u n x</h1>
        <ul className="nav-links">
          <li>Home</li>
          <li>Skills</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero">
        <h2>
          Hye ! <span>I AM KRUNAL</span>
        </h2>
        <p>
          Full-Stack Developer (React + Django) building modern web applications.
        </p>

        <div className="hero-buttons">
          <button className="primary">View Projects</button>
          <button className="secondary">Contact Me</button>
        </div>
      </section>

      {/* Skills */}
      <section className="skills">
        <h2>My Skills</h2>

        <div className="skill-cards">
          <div className="card">
            <h3>Frontend</h3>
            <ul>
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>React</li>
            </ul>
          </div>

          <div className="card">
            <h3>Backend</h3>
            <ul>
              <li>Python</li>
              <li>Django</li>
              <li>REST API</li>
              <li>PostgreSQL</li>
            </ul>
          </div>

          <div className="card">
            <h3>Tools</h3>
            <ul>
              <li>Git & GitHub</li>
              <li>VS Code</li>
              <li>Postman</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="projects">
        <h2>Projects</h2>

        <div className="project-cards">
          <div className="project">
            <h3>Blog Web App</h3>
            <p>
              Full-stack blog application with authentication, CRUD and admin panel.
            </p>
            <div className="tags">
              <span>Django</span>
              <span>React</span>
              <span>PostgreSQL</span>
            </div>
          </div>

          <div className="project">
            <h3>To-Do App</h3>
            <p>
              Task management app with user authentication and CRUD features.
            </p>
            <div className="tags">
              <span>React</span>
              <span>Django</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact">
        <h2>Contact Me</h2>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button>Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        © {new Date().getFullYear()} Krunal. All rights reserved.
      </footer>

    </div>
  );
}

export default App;
