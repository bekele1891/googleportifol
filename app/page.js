import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Code2, Database, BrainCircuit, Globe2, GraduationCap, ExternalLink, Menu, ShieldCheck, Users, Sparkles } from "lucide-react";

const skills = [
  { title: "Frontend", items: ["React", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Express.js", "PHP", "REST APIs"] },
  { title: "Databases", items: ["MongoDB", "Mongoose", "MySQL", "MariaDB", "PostgreSQL", "Prisma"] },
  { title: "Tools & Interests", items: ["Git & GitHub", "AI Automation", "Cybersecurity", "Networking"] },
];

const projects = [
  {
    number: "01",
    category: "Artificial Intelligence · Examination Technology",
    title: "AI-Based Online Exam Cheating Detection System",
    description: "An AI-assisted examination monitoring platform designed to support online exam integrity through student identity verification, webcam-based monitoring, suspicious-event detection, and examiner review.",
    stack: ["PHP 8.2", "JavaScript", "MariaDB", "PDO", "Face-api.js"],
    icon: ShieldCheck,
    status: "Completed",
    href: "https://bekele18912026.alwaysdata.net/",
  },
  {
    number: "02",
    category: "Collaboration · Assessment Platform",
    title: "Shime Bishoftu Events & Promotions",
    description: "A hosted website project for Shime Bishoftu Events & Promotions. Visit the live website to explore the published experience and its available features.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    icon: Users,
    status: "Completed",
    href: "https://shime-bishoftu-event.vercel.app/",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Go to homepage"><span className="brand-mark">B</span><span>Bekele Taso Urgeessa<span className="brand-dot">.</span></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#education">Education</a>
        </nav>
        <a className="header-contact" href="#contact">Let&apos;s talk <ArrowUpRight size={16} /></a>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="availability-dot" /> OPEN TO LEARNING & COLLABORATION</div>
          <p className="hero-kicker">HELLO, I&apos;M</p>
          <h1>Bekele Taso Urgeessa<span className="accent">.</span></h1>
          <h2>Full-Stack Developer <span className="muted-word">&</span><br />IT Student.</h2>
          <p className="hero-description">I build practical digital solutions with modern web technologies, thoughtful engineering, and a strong interest in AI-powered automation.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-secondary" href="#contact">Get in touch <Mail size={16} /></a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/bekele1891" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
            <a href="mailto:Bekele1891@gmail.com" target="_blank" rel="noreferrer" aria-label="Email Bekele Taso Urgeessa"><Linkedin size={19} /></a>
            <span className="social-line" /><span className="social-caption">BASED IN ETHIOPIA</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Developer profile illustration">
          <div className="visual-glow" />
          <div className="visual-card card-top"><Code2 size={18} /><span>Building for the web</span></div>
          <div className="code-window">
            <div className="window-bar"><i /><i /><i /><span>developer.js</span></div>
            <div className="code-content">
              <p><span className="code-purple">const</span> developer = {"{"}</p>
              <p className="indent"><span className="code-blue">focus</span>: <span className="code-green">&quot;Full-Stack&quot;</span>,</p>
              <p className="indent"><span className="code-blue">learning</span>: <span className="code-green">&quot;Always&quot;</span>,</p>
              <p className="indent"><span className="code-blue">building</span>: <span className="code-green">&quot;Useful things&quot;</span>,</p>
              <p className="indent"><span className="code-blue">curiosity</span>: <span className="code-orange">true</span></p>
              <p>{"};"}</p>
              <p className="code-comment">// Turning ideas into working software.</p>
            </div>
          </div>
          <div className="visual-card card-bottom"><Sparkles size={17} /><span>Curious by design</span></div>
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
        </div>
        <a href="#about" className="scroll-cue"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
      </section>

      <section className="about-section section-wrap" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curious mind. Practical builder." description="I enjoy understanding how technology works and turning that knowledge into useful applications." />
        <div className="about-grid">
          <div className="about-main">
            <p className="about-lead">I&apos;m an Information Technology student at <strong>Ambo University</strong> with a strong interest in full-stack web development and emerging technologies.</p>
            <p>My work focuses on building complete web applications—from clear user interfaces to backend services and database design. I enjoy solving real problems, learning new tools, and improving the quality of the software I create.</p>
            <p>I&apos;m also interested in AI automation, cybersecurity, computer networking, and the systems that power modern digital services.</p>
          </div>
          <div className="about-facts">
            <div className="fact-card"><span className="fact-icon"><GraduationCap size={20} /></span><div><small>EDUCATION</small><strong>Information Technology</strong><span>Ambo University</span></div></div>
            <div className="fact-card"><span className="fact-icon"><Globe2 size={20} /></span><div><small>LOCATION</small><strong>Ethiopia</strong><span>Open to remote collaboration</span></div></div>
            <div className="fact-card"><span className="fact-icon"><BrainCircuit size={20} /></span><div><small>INTERESTS</small><strong>AI & Automation</strong><span>Web engineering · Networking</span></div></div>
          </div>
        </div>
      </section>

      <section className="skills-section" id="skills">
        <div className="section-wrap">
          <SectionHeading eyebrow="MY TOOLKIT" title="Technologies I work with." description="A growing set of tools and technologies I use to design, build, and improve software." />
          <div className="skills-grid">
            {skills.map((group, index) => <article className="skill-card" key={group.title}><div className="skill-number">0{index + 1}</div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}
          </div>
        </div>
      </section>

      <section className="projects-section section-wrap" id="projects">
        <SectionHeading eyebrow="SELECTED WORK" title="Projects built to solve problems." description="A selection of academic and software projects. Open each live project when its public URL is added." />
        <div className="projects-list">
          {projects.map(project => {
            const Icon = project.icon;
            return <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>
              <div className="project-content">
                <div className="project-meta"><span>{project.category}</span><span className="project-status"><i /> {project.status}</span></div>
                <h3>{project.title}</h3><p>{project.description}</p>
                <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                {project.href ? <a className="project-link" href={project.href} target="_blank" rel="noreferrer">Visit live project <ExternalLink size={15} /></a> : <span className="project-pending">View the live website</span>}
              </div>
              <div className="project-art"><div className="project-art-ring" /><Icon size={54} strokeWidth={1.15} /></div>
            </article>;
          })}
        </div>
        <p className="project-note">Each project links to its live website. Project details can be expanded with verified screenshots and a clear description of your individual contribution.</p>
      </section>

      <section className="education-section" id="education">
        <div className="section-wrap education-inner">
          <div><SectionHeading eyebrow="EDUCATION" title="Learning with purpose." description="Building a strong foundation in information technology while developing practical software engineering skills." /></div>
          <div className="education-card"><div className="education-icon"><GraduationCap size={25} /></div><div><span className="education-label">ACADEMIC BACKGROUND</span><h3>Ambo University</h3><p>Information Technology</p><span className="education-note">Academic details can be updated with your exact program dates and achievements.</span></div></div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-panel">
          <div className="contact-orb" />
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2>Let&apos;s build something<br />meaningful<span className="accent">.</span></h2>
          <p className="contact-description">I&apos;m interested in meaningful learning opportunities, collaboration, and building useful technology.</p>
          <a
  className="button button-light"
  href="https://mail.google.com/mail/?view=cm&fs=1&to=Bekele1891@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
>
  Contact me <ArrowUpRight size={17} />
</a>
        </div>
      </section>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">B</span><span>Bekele Taso Urgeessa<span className="brand-dot">.</span></span></a>
        <p>Designed and built with care.</p>
        <span>© {new Date().getFullYear()} Bekele Taso Urgeessa. All rights reserved.</span>
      </footer>
    </main>
  );
}