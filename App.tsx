import React from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, EXPERIENCE, EXTRACURRICULAR, PERSONAL_INFO, PROJECTS, SKILLS } from './constants';
import './index.css';

const App: React.FC = () => (
  <div className="site-shell">
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Lovish Manchanda, home">LM<span>.</span></a>
      <nav aria-label="Main navigation">
        <a href="#work">Work</a><a href="#experience">Experience</a><a href="#about">About</a>
      </nav>
      <a className="header-contact" href={`mailto:${PERSONAL_INFO.email}`}>Get in touch <ArrowUpRight size={15} /></a>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="location-line"><span className="live-dot" /> New Delhi, India <span className="line-divider" /> Computer Science @ DTU</p>
          <h1>I build software<br />that <em>moves work forward.</em></h1>
          <p className="hero-summary">I’m Lovish, a developer working across web products, automation, and connected systems. I like making complicated workflows feel simple and dependable.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore my work <ArrowDown size={16} /></a>
            <a className="text-link" href={`mailto:${PERSONAL_INFO.email}`}>Say hello <ArrowUpRight size={16} /></a>
          </div>
          <div className="social-links" aria-label="Social links">
            <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a href={PERSONAL_INFO.leetcode} target="_blank" rel="noreferrer">LeetCode <ArrowUpRight size={14} /></a>
          </div>
        </div>
        <aside className="proof-panel" aria-label="Selected work outcomes">
          <div className="panel-top"><span>Selected outcomes</span><span className="panel-mark">↗</span></div>
          <div className="proof-item"><strong>4.5×</strong><span>report throughput<br />at Wells Fargo</span></div>
          <div className="proof-item"><strong>40%</strong><span>faster system response<br />at Zaptics</span></div>
          <div className="proof-item"><strong>100+</strong><span>test bookings handled<br />by TripNest</span></div>
          <p className="panel-note">A few measurable results from recent work.</p>
        </aside>
        <a className="scroll-cue" href="#work" aria-label="Scroll to selected work"><span /> Scroll to explore</a>
      </section>

      <section className="work-section section-wrap" id="work">
        <div className="section-heading">
          <div><p className="section-kicker">Selected work</p><h2>Products with a purpose.</h2></div>
          <p>From booking stays to helping people discover live music, these projects start with a real user need.</p>
        </div>
        <div className="project-list">
          {PROJECTS.map((project, index) => (
            <article className={`project project-${index + 1}`} key={project.title}>
              <a className="project-image" href={project.liveLink} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>
                {project.image && <img src={project.image} alt={`${project.title} project preview`} />}
                <span className="image-open"><ArrowUpRight size={20} /></span>
              </a>
              <div className="project-info">
                <div className="project-title-line"><h3>{project.title}</h3><span>{project.date}</span></div>
                <p className="project-description">{project.description[0]}</p>
                <p className="project-result">{project.description[1]}</p>
                <div className="project-bottom">
                  <div className="tech-list">{project.techStack.map((tech) => <span key={tech}>{tech}</span>)}</div>
                  <div className="project-links">
                    {project.liveLink && <a href={project.liveLink} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={15} /></a>}
                    {project.repoLink && <a href={project.repoLink} target="_blank" rel="noreferrer">Source <Github size={15} /></a>}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-wrap experience-wrap">
          <div className="section-heading">
            <div><p className="section-kicker">Experience</p><h2>Built in real teams.</h2></div>
            <p>Internships where I shipped improvements to business workflows, connected devices, and web products.</p>
          </div>
          <div className="experience-list">
            {EXPERIENCE.map((job) => (
              <article className="experience-row" key={job.company}>
                <div className="experience-date">{job.duration}</div>
                <div className="experience-main"><h3>{job.role}</h3><p className="company-line">{job.company}<span>{job.location}</span></p>
                  <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
                <ArrowUpRight className="experience-arrow" size={19} aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section section-wrap" id="about">
        <div className="about-intro"><p className="section-kicker">A little more</p><h2>Curious by nature.<br /><em>Practical by design.</em></h2><p>I’m studying Computer Science at DTU and building a foundation across software engineering, data, and systems. Outside internships and projects, I contribute to student tech communities and keep learning through problem solving.</p></div>
        <div className="about-details">
          <div className="detail-block"><h3>Education</h3>{EDUCATION.slice(0, 2).map((edu) => <div className="education-entry" key={edu.degree}><strong>{edu.institution}</strong><span>{edu.degree}</span><small>{edu.duration} <b>{edu.grade}</b></small></div>)}</div>
          <div className="detail-block"><h3>Tools I use</h3>{SKILLS.map((group) => <div className="skill-group" key={group.category}><span>{group.category}</span><p>{group.items.join(' · ')}</p></div>)}</div>
          <div className="detail-block"><h3>Beyond the code</h3><div className="activity-list">{EXTRACURRICULAR.map((activity) => <p key={activity.organization}><strong>{activity.role}</strong><span>{activity.organization}</span></p>)}</div></div>
          <div className="detail-block coding-block"><h3>Problem solving</h3>{ACHIEVEMENTS.map((achievement) => <a className="coding-link" href={achievement.link} key={achievement.platform} target="_blank" rel="noreferrer"><span><strong>{achievement.platform}</strong><small>{achievement.description}</small></span><ArrowUpRight size={16} /></a>)}</div>
        </div>
      </section>
    </main>

    <footer className="site-footer section-wrap">
      <div><p className="section-kicker">Have something in mind?</p><h2>Let’s make it work.</h2></div>
      <div className="footer-right"><a className="footer-email" href={`mailto:${PERSONAL_INFO.email}`}><Mail size={17} /> {PERSONAL_INFO.email} <ArrowUpRight size={16} /></a><div className="footer-social"><a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer">GitHub</a><a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={PERSONAL_INFO.codeforces} target="_blank" rel="noreferrer">Codeforces</a></div></div>
      <div className="footer-bottom"><span>Lovish Manchanda · New Delhi</span><span>Designed and built with care</span></div>
    </footer>
  </div>
);

export default App;
