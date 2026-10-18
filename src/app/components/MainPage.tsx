import Image from "next/image";
import Link from "next/link";

const experience = [
  {
    company: "Maya Philippines Inc.",
    role: "Software Engineer",
    period: "April 2025 - Present",
    summary:
      "Building and operating backend services for a financial platform supporting more than 50 million registered users.",
    details: [
      "Own production services through design, implementation, deployment, maintenance, and incident response.",
      "Moved a critical API from a synchronous third-party dependency to event-driven processing, reducing P95 latency from about 15 seconds to under 500 milliseconds.",
      "Design REST APIs and asynchronous integrations with Java 21, Spring Boot 3, Amazon SNS, and Amazon SQS.",
      "Built an internal AI-assisted developer tool adopted company-wide and mentor engineers through reviews and onboarding.",
    ],
  },
  {
    company: "Monstarlab Philippines",
    role: "Full Stack Developer",
    period: "August 2023 - April 2025",
    summary:
      "Delivered and maintained enterprise software for international clients across public-service, HR, and business workflows.",
    details: [
      "Contributed to a government-partnered retirement contribution platform used by registered companies and professionals nationwide.",
      "Built and maintained HR management features, payment integrations, and email notification workflows.",
      "Worked across the full delivery lifecycle, from requirements and implementation to testing and production support.",
    ],
  },
  {
    company: "NutNull IT Solutions",
    role: "Full Stack Developer Intern",
    period: "February 2023 - May 2023",
    summary: "Built and tested client web applications while learning production troubleshooting and delivery practices.",
    details: [
      "Developed web features with C#, ASP.NET, Angular, and Node.js, and assisted with application testing and issue resolution.",
    ],
  },
];

const contributions = [
  {
    number: "01",
    title: "A slow path, redesigned",
    context: "Maya · Production performance",
    description:
      "Replaced a synchronous third-party request path with event-driven asynchronous processing. P95 latency moved from about 15 seconds to under 500 milliseconds.",
  },
  {
    number: "02",
    title: "Services that communicate asynchronously",
    context: "Maya · SNS and SQS",
    description:
      "Designed event-driven integrations to decouple microservices and support backend workflows on a financial platform handling roughly one million daily requests.",
  },
  {
    number: "03",
    title: "Less friction in the development loop",
    context: "Maya · Internal developer tooling",
    description:
      "Built an AI-assisted internal developer tool that was adopted company-wide, and introduced AI-supported practices with code quality kept in view.",
  },
];

const skillGroups = [
  { title: "Backend", items: "Java, Spring Boot, Spring MVC, REST APIs, microservices, Maven, OpenAPI, Swagger" },
  { title: "Systems", items: "Distributed systems, event-driven architecture, cloud-native applications, performance optimization" },
  { title: "Cloud and data", items: "AWS (EC2, S3, SNS, SQS), Azure, Docker, PostgreSQL, MySQL, SQL Server, Elasticsearch, Databricks" },
  { title: "Languages and delivery", items: "Java, TypeScript, JavaScript, Python, SQL, C#, Git, GitHub Actions, GitLab CI/CD, Azure DevOps" },
  { title: "Product engineering", items: "React, Node.js, ASP.NET, Angular, testing, production support, cross-functional delivery" },
  { title: "Observability and tooling", items: "Grafana, Splunk, Datadog, JUnit, Mockito, Cursor, Windsurf" },
];

const MainPage = () => (
  <main id="top" className="site-shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Xim Vyge Narciso, home">
        <span className="wordmark-mark" aria-hidden="true">XN</span>
        <span>Xim Vyge Narciso</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#experience">Experience</a>
        <a href="#work">Selected work</a>
        <a href="#expertise">Expertise</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>

    <div id="main-content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Backend software engineer</p>
          <h1 id="hero-title">Xim Vyge<br />Narciso<span className="title-period">.</span></h1>
          <p className="hero-summary">
            I build and improve backend systems for products used at scale. My work centers on Java, Spring Boot, distributed systems, and dependable production services.
          </p>
          <p className="hero-location">Cagayan de Oro, Philippines <span aria-hidden="true">/</span> English and Filipino</p>
          <div className="hero-actions">
            <a className="button button-primary" href="mailto:ximvyge@gmail.com">Get in touch <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="https://github.com/XimVyge" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="https://linkedin.com/in/xim-narciso" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <figure className="portrait">
          <Image
            src="/images/profile.png"
            alt="Illustrated profile avatar"
            width={420}
            height={420}
            priority
            sizes="(max-width: 760px) 78vw, 34vw"
          />
          <figcaption><span>Based in Mindanao</span><span>Working across time zones</span></figcaption>
        </figure>
        <div className="hero-index" aria-hidden="true">PROFILE / 2026</div>
      </section>

      <section className="impact" aria-label="Career highlights">
        <div className="impact-intro">
          <p className="eyebrow">At a glance</p>
          <p>Engineering work measured by what it supports and how it behaves.</p>
        </div>
        <div className="impact-stat">
          <strong>50M<span>+</span></strong>
          <span>registered users on the financial platform I support</span>
        </div>
        <div className="impact-stat">
          <strong>~1M</strong>
          <span>requests handled per day</span>
        </div>
        <div className="impact-stat impact-stat-accent">
          <strong>&lt;500<span>ms</span></strong>
          <span>P95 after a production API refactor, down from ~15 seconds</span>
        </div>
      </section>

      <section id="experience" className="content-section experience-section">
        <div className="section-heading">
          <p className="eyebrow">01 / Experience</p>
          <h2>Production ownership, from the first design through the hard parts.</h2>
        </div>
        <div className="experience-list">
          {experience.map((item, index) => (
            <article className="experience-item" key={item.company}>
              <div className="experience-index">0{index + 1}</div>
              <div className="experience-main">
                <div className="experience-heading">
                  <div>
                    <h3>{item.company}</h3>
                    <p className="role">{item.role}</p>
                  </div>
                  <p className="period">{item.period}</p>
                </div>
                <p className="experience-summary">{item.summary}</p>
                <ul>
                  {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="content-section work-section">
        <div className="section-heading work-heading">
          <p className="eyebrow">02 / Selected contributions</p>
          <h2>Specific problems. Measurable changes.</h2>
          <p className="section-note">These are contributions made as part of product teams. Implementation details are generalized where the work is not public.</p>
        </div>
        <div className="contribution-list">
          {contributions.map((item) => (
            <article className="contribution" key={item.number}>
              <span className="contribution-number">{item.number}</span>
              <div className="contribution-content">
                <p className="contribution-context">{item.context}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="expertise" className="content-section expertise-section">
        <div className="section-heading">
          <p className="eyebrow">03 / Expertise</p>
          <h2>A practical toolkit for backend and product engineering.</h2>
        </div>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.items}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="education-band" aria-labelledby="education-title">
        <div>
          <p className="eyebrow">Education</p>
          <h2 id="education-title">Mindanao State University<br />- General Santos City</h2>
        </div>
        <div className="education-detail">
          <p>B.S. Information Technology</p>
          <p>2019 - 2023 <span aria-hidden="true">·</span> Graduated cum laude</p>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div>
          <p className="eyebrow">04 / Contact</p>
          <h2>Good systems start with a useful conversation.</h2>
        </div>
        <div className="contact-details">
          <a className="contact-email" href="mailto:ximvyge@gmail.com">ximvyge@gmail.com <span aria-hidden="true">↗</span></a>
          <p>For engineering roles, collaboration, or a conversation about backend systems.</p>
          <div className="contact-links">
            <a href="https://linkedin.com/in/xim-narciso" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href="https://github.com/XimVyge" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </div>

    <footer className="site-footer">
      <span>© {new Date().getFullYear()} Xim Vyge Narciso</span>
      <span>Built around real work, kept deliberately simple.</span>
      <Link href="/privacy">Privacy</Link>
    </footer>
  </main>
);

export default MainPage;
