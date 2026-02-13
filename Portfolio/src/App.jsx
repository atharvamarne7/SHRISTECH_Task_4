import React, { useState, useEffect, useRef } from 'react';

const App = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [theme, setTheme] = useState('dark');
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const cardRef = useRef(null);

  // Custom CSS with theme variables and refined aesthetics
  const customStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

    :root {
      --bg-dark: ${theme === 'dark' ? '#0a0a0a' : '#f8fafc'};
      --bg-card: ${theme === 'dark' ? '#111111' : '#ffffff'};
      --bg-input: ${theme === 'dark' ? '#1a1a1a' : '#f1f5f9'};
      --accent: #00dfc0;
      --accent-muted: ${theme === 'dark' ? 'rgba(0, 223, 192, 0.1)' : 'rgba(0, 223, 192, 0.05)'};
      --text-main: ${theme === 'dark' ? '#ffffff' : '#0f172a'};
      --text-muted: ${theme === 'dark' ? '#94a3b8' : '#64748b'};
      --border: ${theme === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)'};
      --font-primary: 'Plus Jakarta Sans', sans-serif;
      --transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      scroll-behavior: smooth;
    }

    body {
      background-color: var(--bg-dark);
      color: var(--text-main);
      font-family: var(--font-primary);
      line-height: 1.6;
      overflow-x: hidden;
      transition: background-color 0.4s ease, color 0.4s ease;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    /* Navbar */
    nav {
      height: 80px;
      display: flex;
      align-items: center;
      position: fixed;
      top: 0;
      width: 100%;
      z-index: 1000;
      background: ${theme === 'dark' ? 'rgba(10, 10, 10, 0.8)' : 'rgba(248, 250, 252, 0.8)'};
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border);
    }

    .nav-inner {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      font-size: 1.4rem;
      font-weight: 700;
      color: var(--text-main);
      text-decoration: none;
    }

    .nav-links {
      display: flex;
      gap: 2rem;
      align-items: center;
    }

    .nav-links a {
      text-decoration: none;
      color: var(--text-muted);
      font-weight: 500;
      font-size: 0.9rem;
      transition: var(--transition);
    }

    .nav-links a:hover { color: var(--text-main); }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .theme-toggle {
      background: var(--bg-card);
      border: 1px solid var(--border);
      color: var(--text-main);
      width: 38px;
      height: 38px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: var(--transition);
    }

    .btn-cv-small {
      background: ${theme === 'dark' ? '#ffffff' : '#0f172a'};
      color: ${theme === 'dark' ? '#000000' : '#ffffff'};
      padding: 0.5rem 1.2rem;
      border-radius: 8px;
      font-weight: 600;
      font-size: 0.85rem;
      border: none;
      cursor: pointer;
      transition: var(--transition);
    }

    .btn-cv-small:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    /* Hero Section */
    .hero {
      height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      background: var(--bg-dark);
      padding-top: 80px;
    }

    .hero-avatar {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      border: 2px solid var(--text-main);
      padding: 4px;
      margin-bottom: 2rem;
      background: ${theme === 'dark' ? '#1e293b' : '#e2e8f0'};
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
      overflow: hidden;
    }

    .hero-avatar img {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      object-fit: contain;
      transform: scale(1.1);
    }

    .hero-name {
      font-size: 4rem;
      font-weight: 800;
      margin-bottom: 0.5rem;
      color: var(--text-main);
      letter-spacing: -1.5px;
    }

    .hero-role {
      font-size: 1.4rem;
      color: var(--text-muted);
      margin-bottom: 1rem;
      font-weight: 400;
    }

    .hero-location {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--text-muted);
      margin-bottom: 2.5rem;
      font-size: 0.95rem;
    }

    .hero-btns {
      display: flex;
      gap: 1rem;
    }

    .btn {
      padding: 0.75rem 1.8rem;
      border-radius: 8px;
      font-weight: 600;
      text-decoration: none;
      transition: var(--transition);
      font-size: 0.9rem;
      cursor: pointer;
    }

    .btn-primary {
      background: ${theme === 'dark' ? '#ffffff' : '#0f172a'};
      color: ${theme === 'dark' ? '#000000' : '#ffffff'};
      border: 1px solid ${theme === 'dark' ? '#ffffff' : '#0f172a'};
    }

    .btn-outline {
      background: transparent;
      color: var(--text-main);
      border: 1px solid var(--border);
    }

    /* Modal Styling */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 2000;
    }

    .modal-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 24px;
      padding: 3rem;
      max-width: 400px;
      width: 90%;
      text-align: center;
      box-shadow: 0 30px 60px -12px rgba(0, 0, 0, 0.5);
    }

    .modal-icon { font-size: 3.5rem; margin-bottom: 1.5rem; }
    .modal-title { font-size: 1.6rem; margin-bottom: 0.8rem; color: var(--text-main); }
    .modal-text { color: var(--text-muted); margin-bottom: 2rem; font-size: 0.9rem; }

    /* Contact Links Styling */
    .contact-social-links {
      display: flex;
      justify-content: center;
      gap: 1.5rem;
      margin-top: 2rem;
      padding-top: 2rem;
      border-top: 1px solid var(--border);
    }

    .social-link-item {
      color: var(--text-muted);
      transition: var(--transition);
      display: flex;
      align-items: center;
      justify-content: center;
      width: 50px;
      height: 50px;
      border-radius: 12px;
      background: var(--bg-input);
      border: 1px solid var(--border);
    }

    .social-link-item:hover {
      color: var(--accent);
      border-color: var(--accent);
      transform: translateY(-3px);
      box-shadow: 0 5px 15px var(--accent-muted);
    }

    /* Other sections preserved */
    .skills-section { background: var(--bg-card); padding: 60px 0; border-radius: 24px; border: 1px solid var(--border); }
    .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2.5rem; }
    .skill-item { background: var(--bg-dark); padding: 0.5rem 1rem; border-radius: 8px; color: var(--text-muted); border: 1px solid var(--border); font-size: 0.9rem; }
    .major-project-container { background: var(--bg-card); border: 1px solid var(--border); border-radius: 24px; padding: 3rem; display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 3rem; align-items: center; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2rem; }
    .project-card { background: var(--bg-card); border-radius: 20px; border: 1px solid var(--border); overflow: hidden; display: flex; flex-direction: column; transition: var(--transition); }
    .contact-wrapper { background: var(--bg-card); border-radius: 24px; padding: 4rem; max-width: 600px; margin: 0 auto; border: 1px solid var(--border); }
    .form-group { margin-bottom: 1.5rem; }
    .form-group label { display: block; color: var(--text-main); font-weight: 600; margin-bottom: 0.5rem; }
    .form-group input, .form-group textarea { width: 100%; background: var(--bg-input); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; color: var(--text-main); font-family: inherit; }
    .btn-submit { width: 100%; padding: 1.2rem; border-radius: 12px; background: ${theme === 'dark' ? '#ffffff' : '#0f172a'}; color: ${theme === 'dark' ? '#000000' : '#ffffff'}; font-weight: 700; cursor: pointer; border: none; font-size: 1rem; transition: var(--transition); }

    @media (max-width: 968px) {
      .hero-name { font-size: 2.8rem; }
      .major-project-container { grid-template-columns: 1fr; }
      .nav-links { display: none; }
    }
  `;

  useEffect(() => {
    const styleTag = document.createElement('style');
    styleTag.innerHTML = customStyles;
    document.head.appendChild(styleTag);
    return () => {
      const existing = document.head.querySelectorAll('style');
      existing.forEach(tag => document.head.removeChild(tag));
    };
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

  const handleDownloadCv = () => {
    const cvContent = `Atharva Marne - Web Developer\nLocation: Pune, India\nProjects: College Cafe System, Dashboard Interface, Lead Capture.`;
    const blob = new Blob([cvContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Atharva_Marne_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    setIsCvModalOpen(false);
  };

  const projectData = [
    {
      type: "Task",
      title: "Conversion-Optimized Landing Page",
      desc: "Developed a high-performance landing page as part of my ShrisTech Internship, focusing on user engagement.",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
      tags: ["HTML", "CSS"],
      link: "https://github.com/atharvamarne7/SHRISTECH_INTERNSHIP/tree/7e7057494ec636128650c3c79b905336b0a416ec/Assignment-1"
    },
    {
      type: "Task",
      title: "Secure Lead Capture System",
      desc: "A full-stack system designed to securely capture user inquiries with database integration.",
      isInteractive: true,
      tags: ["HTML", "CSS"],
      link: "https://github.com/atharvamarne7/SHRISTECH_Task_2.git"
    },
    {
      type: "Task",
      title: "Interactive Dashboard",
      desc: "A professional administrative dashboard providing real-time data summaries and charts.",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600",
      tags: ["HTML", "CSS"],
      link: "https://github.com/atharvamarne7/SHRISTECH_Task_3.git"
    }
  ];

  return (
    <div className="portfolio">
      <nav>
        <div className="container nav-inner">
          <a href="#" className="logo">Atharva M.</a>
          <div className="nav-actions">
            <div className="nav-links">
              <a href="#about">About</a>
              <a href="#major-project">Projects</a>
              <a href="#contact">Contact</a>
            </div>
            
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
              {theme === 'dark' ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
              )}
            </button>

            <button className="btn-cv-small" onClick={() => setIsCvModalOpen(true)}>
              CV
            </button>
          </div>
        </div>
      </nav>

      {/* CV Modal */}
      {isCvModalOpen && (
        <div className="modal-overlay" onClick={() => setIsCvModalOpen(false)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-icon">👨‍💻</div>
            <h3 className="modal-title">Download CV?</h3>
            <p className="modal-text">Get a full copy of my professional resume and experience list.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-outline" onClick={() => setIsCvModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleDownloadCv}>Download Now</button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-avatar">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Atharva&backgroundColor=transparent&style=circle&top=shortHair&eyes=default&eyebrow=default" alt="Atharva Cartoon Avatar" />
        </div>
        <h1 className="hero-name">Atharva Marne</h1>
        <p className="hero-role">Web Developer</p>
        <div className="hero-location">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          Pune, Maharashtra, India
        </div>
        <div className="hero-btns">
          <a href="#contact" className="btn btn-primary">Contact Me</a>
          <a href="#major-project" className="btn btn-outline">View Projects</a>
        </div>
      </section>

      {/* Skills Section */}
      <section id="about" className="section container">
        <span className="section-tag">Expertise</span>
        <h2 className="section-title">My <span>Skills</span>.</h2>
        <div className="skills-section">
          <div className="container skills-grid">
            <div className="skill-category">
              <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>Languages</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                {['C', 'C++', 'Java', 'JavaScript'].map(s => <span key={s} className="skill-item">{s}</span>)}
              </div>
            </div>
            <div className="skill-category">
              <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>Databases</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                {['SQL', 'MongoDB'].map(s => <span key={s} className="skill-item">{s}</span>)}
              </div>
            </div>
            <div className="skill-category">
              <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>Frameworks</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                {['React', 'Spring Boot', 'Postman'].map(s => <span key={s} className="skill-item">{s}</span>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Major Project Section */}
      <section id="major-project" className="section container">
        <span className="section-tag">Major Project</span>
        <h2 className="section-title">Showcase<span>.</span></h2>
        <div className="major-project-container">
          <div className="major-content">
            <h3 style={{ fontSize: '2rem', color: 'var(--text-main)', marginBottom: '1.5rem' }}>College Cafe Pre-Ordering System</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
              An interactive platform designed to streamline meal pre-orders for college students, reducing wait times and improving kitchen efficiency.
            </p>
            <a href="https://github.com/atharvamarne7/SHRIS_TECH_PROJECT.git" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ display: 'inline-block' }}>
              View Github Repo →
            </a>
          </div>
          <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800" alt="Project" style={{ width: '100%', borderRadius: '16px' }} />
        </div>
      </section>

      {/* Internship Tasks Section */}
      <section id="projects" className="section container">
        <span className="section-tag">Internship Tasks</span>
        <h2 className="section-title">Latest <span>Work</span>.</h2>
        <div className="projects-grid">
          {projectData.map((project, i) => (
            <div key={i} className="project-card">
              <div className="project-img">
                {project.isInteractive ? (
                  <div style={{ height: '100%', background: 'var(--bg-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  </div>
                ) : <img src={project.img} alt={project.title} />}
              </div>
              <div className="project-content">
                <span style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: '600' }}>{project.tags.join(' / ')}</span>
                <h3 style={{ margin: '0.5rem 0', color: 'var(--text-main)' }}>{project.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{project.desc}</p>
                <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ marginTop: 'auto', display: 'inline-block', paddingTop: '1.5rem', color: 'var(--text-main)', fontWeight: '700', textDecoration: 'none' }}>Explore Task →</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section container">
        <div className="contact-wrapper">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--text-main)' }}>Get In Touch</h2>
          <form onSubmit={(e) => { e.preventDefault(); setStatus('Message sent successfully!'); }}>
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="Your name" required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Your email" required />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows="5" placeholder="Your message" required></textarea>
            </div>
            <button type="submit" className="btn-submit">
              {status || 'Send Message'}
            </button>
          </form>

          {/* Social Links Row */}
          <div className="contact-social-links">
            <a href="https://github.com/atharvamarne7" target="_blank" rel="noopener noreferrer" className="social-link-item" title="GitHub">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/atharva-marne-baa9a528a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="social-link-item" title="LinkedIn">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="mailto:marneatharva7@gmail.com" className="social-link-item" title="Email">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </a>
          </div>
        </div>
      </section>

      <footer style={{ padding: '4rem 0', textAlign: 'center', opacity: 0.5 }}>
        <p>&copy; 2026 Atharva Marne. Built with React.</p>
      </footer>
    </div>
  );
};

export default App;