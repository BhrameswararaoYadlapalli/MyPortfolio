import { useEffect } from 'react';
import emailjs from '@emailjs/browser';
import './styles.css';

const pageHtml = `<!-- IGNITION -->
<div id="ignition-overlay">
  <div style="position:absolute;inset:0;overflow:hidden;">
    <div class="speed-line" style="top:20%;animation-delay:0s;"></div>
    <div class="speed-line" style="top:40%;animation-delay:.3s;"></div>
    <div class="speed-line" style="top:60%;animation-delay:.6s;"></div>
    <div class="speed-line" style="top:80%;animation-delay:.9s;"></div>
    <div class="speed-line" style="top:30%;animation-delay:.15s;"></div>
    <div class="speed-line" style="top:70%;animation-delay:.45s;"></div>
  </div>
  <div class="ignition-logo">BRY.DEV</div>
  <div class="ignition-bar-wrap"><div class="ignition-bar"></div></div>
  <div class="ignition-text">Initializing Systems...</div>
</div>

<canvas id="particle-canvas"></canvas>

<!-- NAV -->
<nav id="navbar">
  <a href="#hero" class="nav-brand">
    <div class="nav-brand-dot"></div>BRY.DEV
  </a>
  <ul class="nav-links">
    <li><a href="#about" class="nav-section-link">About</a></li>
    <li><a href="#skills" class="nav-section-link">Skills</a></li>
    <li><a href="#experience" class="nav-section-link">Experience</a></li>
    <li><a href="#projects" class="nav-section-link">Projects</a></li>
    <li><a href="#achievements" class="nav-section-link">Stats</a></li>
    <li><a href="#contact" class="nav-section-link">Contact</a></li>
  </ul>
  <a href="#contact" class="nav-cta nav-section-link">Hire Me</a>
  <button class="hamburger" id="hamburger" aria-label="Menu">
    <span></span><span></span><span></span>
  </button>
</nav>

<!-- MOBILE MENU -->
<div class="mobile-menu" id="mobile-menu">
  <a href="#about" class="mobile-link">About</a>
  <a href="#skills" class="mobile-link">Skills</a>
  <a href="#experience" class="mobile-link">Experience</a>
  <a href="#projects" class="mobile-link">Projects</a>
  <a href="#achievements" class="mobile-link">Stats</a>
  <a href="#contact" class="mobile-link">Contact</a>
</div>

<!-- ==================== PORTFOLIO ==================== -->

<section id="hero">
  <div class="hero-grid"></div>
  <div class="hero-glow-1"></div>
  <div class="hero-glow-2"></div>
  <div class="hero-track"><div class="hero-track-line"></div></div>
  <div class="hero-content">
    <div class="hero-badge"><div class="hero-badge-dot"></div>Available for New Opportunities</div>
    <h1 class="hero-name"><span>BhrameswaraRao</span><br>Yadlapalli</h1>
    <div class="hero-title">Senior Full Stack Developer</div>
    <p class="hero-tagline">Building Fast, Scalable &amp; Intelligent Digital Systems —<br>From enterprise Java microservices to AI-powered experiences.</p>
    <div class="hero-btns">
      <a href="#projects" class="btn-primary nav-section-link"><span>▶</span> View Projects</a>
      <a href="#" class="btn-outline" id="download-resume"><span>⬇</span> Download Resume</a>
      <a href="#contact" class="btn-outline btn-red nav-section-link"><span>◈</span> Contact Me</a>
    </div>
    <div class="hero-stats">
      <div class="hero-stat"><span class="hero-stat-num" data-count="8">0</span><span class="hero-stat-label">Years Experience</span></div>
      <div class="hero-stat"><span class="hero-stat-num" data-count="50">0</span><span class="hero-stat-label">Features Delivered</span></div>
      <div class="hero-stat"><span class="hero-stat-num" data-count="20">0</span><span class="hero-stat-label">APIs Built</span></div>
      <div class="hero-stat"><span class="hero-stat-num" data-count="4">0</span><span class="hero-stat-label">Cloud Platforms</span></div>
    </div>
  </div>
  <div class="hero-scroll">
    <div class="hero-scroll-text">Scroll</div>
    <div class="hero-scroll-mouse"><div class="hero-scroll-dot"></div></div>
  </div>
</section>
<hr class="divider"/>

<section id="about">
  <div class="section-inner">
    <div class="section-label">System Profile</div>
    <h2 class="section-title">About <span>the Developer</span></h2>
    <div class="section-sep"></div>
    <div class="about-grid">
      <div class="about-visual reveal-left">
        <div class="about-circle-outer">
          <div class="about-circle-dot"></div>
          <div class="about-circle-inner">
            <span class="about-circle-num">8+</span>
            <span class="about-circle-sub">Years<br>in Code</span>
          </div>
        </div>
      </div>
      <div class="about-text reveal-right">
        <p>Senior Full Stack Developer with over <strong style="color:var(--neon-blue)">8 years of enterprise engineering experience</strong>, specializing in high-performance web applications, microservices architecture, and cloud-native solutions.</p>
        <p>Currently at <strong style="color:var(--white)">Donnelley Financial Solutions (DFIN)</strong>, leading modernization efforts by designing Spring Boot and Node.js microservices to process large-scale financial data and upgrading legacy React systems. M.S. in IT Management from <strong style="color:var(--white)">Florida Atlantic University</strong>.</p>
        <p>I thrive in agile environments, bridging frontend elegance with backend power — from React/Redux SPAs to Java Spring Boot APIs, containerized on AWS and GCP.</p>
        <div class="about-highlights">
          <div class="about-highlight"><div class="about-highlight-icon">⚛</div> React &amp; Redux Expert</div>
          <div class="about-highlight"><div class="about-highlight-icon">☕</div> Java Spring Boot</div>
          <div class="about-highlight"><div class="about-highlight-icon">☁</div> AWS &amp; GCP Cloud</div>
          <div class="about-highlight"><div class="about-highlight-icon">🔌</div> REST APIs</div>
          <div class="about-highlight"><div class="about-highlight-icon">🐳</div> Docker &amp; Kubernetes</div>
          <div class="about-highlight"><div class="about-highlight-icon">⚙</div> CI/CD Automation</div>
        </div>
      </div>
    </div>
  </div>
</section>
<hr class="divider"/>

<section id="skills">
  <div class="section-inner">
    <div class="section-label">Performance Garage</div>
    <h2 class="section-title">Technical <span>Arsenal</span></h2>
    <div class="section-subtitle">Each skill tuned for maximum performance in production environments.</div>
    <div class="section-sep"></div>
    <div class="skills-categories reveal">
      <div class="glass-card skill-category">
        <div class="skill-cat-header"><div class="skill-cat-icon">⚛</div><div class="skill-cat-name">Frontend</div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">React.js</span><span class="skill-pct">95%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="95"></div></div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">Redux / RTK</span><span class="skill-pct">90%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="90"></div></div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">TypeScript</span><span class="skill-pct">88%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="88"></div></div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">JavaScript ES6+</span><span class="skill-pct">95%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="95"></div></div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">Angular</span><span class="skill-pct">80%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="80"></div></div></div>
      </div>
      <div class="glass-card skill-category">
        <div class="skill-cat-header"><div class="skill-cat-icon">☕</div><div class="skill-cat-name">Backend</div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">Java 8/11/17</span><span class="skill-pct">95%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="95"></div></div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">Spring Boot</span><span class="skill-pct">93%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="93"></div></div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">Node.js</span><span class="skill-pct">88%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="88"></div></div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">REST APIs</span><span class="skill-pct">92%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="92"></div></div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">Microservices</span><span class="skill-pct">92%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="92"></div></div></div>
      </div>
      <div class="glass-card skill-category">
        <div class="skill-cat-header"><div class="skill-cat-icon">☁</div><div class="skill-cat-name">Cloud &amp; DevOps</div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">AWS</span><span class="skill-pct">88%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="88"></div></div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">Docker / K8s</span><span class="skill-pct">85%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="85"></div></div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">GCP</span><span class="skill-pct">75%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="75"></div></div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">Jenkins / CI/CD</span><span class="skill-pct">85%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="85"></div></div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">Terraform</span><span class="skill-pct">72%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="72"></div></div></div>
      </div>
      <div class="glass-card skill-category">
        <div class="skill-cat-header"><div class="skill-cat-icon">🗄</div><div class="skill-cat-name">Database</div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">PostgreSQL / SQL</span><span class="skill-pct">90%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="90"></div></div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">MongoDB</span><span class="skill-pct">82%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="82"></div></div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">Redis</span><span class="skill-pct">80%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="80"></div></div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">SQL Server</span><span class="skill-pct">85%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="85"></div></div></div>
        <div class="skill-item"><div class="skill-meta"><span class="skill-name">MySQL</span><span class="skill-pct">80%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-width="80"></div></div></div>
      </div>
    </div>
  </div>
</section>
<hr class="divider"/>

<section id="experience">
  <div class="section-inner">
    <div class="section-label">Career Highway</div>
    <h2 class="section-title">Experience <span>Timeline</span></h2>
    <div class="section-subtitle">Checkpoints of impact across enterprise software development.</div>
    <div class="section-sep"></div>
    <div class="timeline">

      <div class="timeline-item reveal">
        <div class="timeline-header">
          <span class="timeline-date">Nov 2024 – Present</span>
          <div class="timeline-company">Donnelley Financial Solutions</div>
          <div class="timeline-role">Senior Full Stack Developer</div>
          <div class="timeline-location">📍 United States (Remote)</div>
        </div>
        <div class="glass-card timeline-body">
          <p class="timeline-desc">Designed and developed backend microservices using Spring Boot and Node.js to handle large-scale financial data processing. Built reusable React components using Hooks and Context API for complex document editing workflows. Led frontend modernization by upgrading legacy React versions and implemented secure JWT/Spring Security authentication flows. Managed global state with Redux, deployed containerized services to AWS via Docker and Kubernetes, and documented REST APIs using Swagger.</p>
          <div class="timeline-tags"><span class="tag">Java 17</span><span class="tag">React</span><span class="tag">Redux</span><span class="tag">Spring Boot</span><span class="tag">JWT</span><span class="tag">AWS</span><span class="tag">Docker</span><span class="tag">Kubernetes</span><span class="tag">SQL Server</span><span class="tag">Swagger</span></div>
        </div>
      </div>

      <div class="timeline-item reveal">
        <div class="timeline-header">
          <span class="timeline-date">May 2023 – Oct 2024</span>
          <div class="timeline-company">Transamerica Financial Advisors</div>
          <div class="timeline-role">Senior Full Stack Developer</div>
          <div class="timeline-location">📍 St. Petersburg, FL</div>
        </div>
        <div class="glass-card timeline-body">
          <p class="timeline-desc">Developed major enhancements for the Wealth Management Portal with React/Redux interactive dashboards delivering real-time portfolio analytics. Designed scalable Spring Boot and Node.js backend services for portfolio rebalancing. Migrated legacy SOAP to REST APIs, implemented OAuth2/Spring Security for compliance, managed AWS infrastructure via Terraform with Jenkins CI/CD, and improved performance with Redis caching.</p>
          <div class="timeline-tags"><span class="tag">Java 11</span><span class="tag">React/Redux</span><span class="tag">Spring Boot</span><span class="tag">OAuth2</span><span class="tag">PostgreSQL</span><span class="tag">Redis</span><span class="tag">Jenkins</span><span class="tag">Docker</span><span class="tag">Terraform</span><span class="tag">Splunk</span></div>
        </div>
      </div>

      <div class="timeline-item reveal">
        <div class="timeline-header">
          <span class="timeline-date">Sept 2018 – Aug 2022</span>
          <div class="timeline-company">Lufthansa Airlines / CGI Inc.</div>
          <div class="timeline-role">Full Stack Developer</div>
          <div class="timeline-location">📍 Bangalore, India</div>
        </div>
        <div class="glass-card timeline-body">
          <p class="timeline-desc">Developed real-time operational dashboards using Angular and RxJS for live flight status. Built GCP-hosted Node.js services aggregating data from multiple airline systems with Kafka event streaming. Deployed services to GCP Compute Engine with Cloud SQL, MongoDB for data persistence, implemented GCP IAM, and automated CI/CD with GitLab CI. Processed 100K+ daily transactions with 99.9% uptime.</p>
          <div class="timeline-tags"><span class="tag">Angular</span><span class="tag">Java 11</span><span class="tag">Spring Boot</span><span class="tag">Node.js</span><span class="tag">Kafka</span><span class="tag">GCP</span><span class="tag">MongoDB</span><span class="tag">GitLab CI</span><span class="tag">OAuth2</span></div>
        </div>
      </div>

      <div class="timeline-item reveal">
        <div class="timeline-header">
          <span class="timeline-date">Jul 2017 – Sept 2018</span>
          <div class="timeline-company">HDFC Bank Ltd.</div>
          <div class="timeline-role">Java Web Developer</div>
          <div class="timeline-location">📍 Hyderabad, India</div>
        </div>
        <div class="glass-card timeline-body">
          <p class="timeline-desc">Worked on Retail Net Banking application focusing on online fund transfers and bill payment features. Developed secure backend transaction logic with Java/Spring and Hibernate/Oracle. Built responsive frontend pages with HTML, CSS, jQuery and AJAX. Integrated third-party utility and mobile payment gateways with server-side validations and JUnit coverage across core banking logic.</p>
          <div class="timeline-tags"><span class="tag">Java 8</span><span class="tag">Spring MVC</span><span class="tag">Hibernate</span><span class="tag">Oracle 12c</span><span class="tag">jQuery</span><span class="tag">AJAX</span><span class="tag">Maven</span><span class="tag">JUnit</span></div>
        </div>
      </div>

    </div>
  </div>
</section>
<hr class="divider"/>

<section id="projects">
  <div class="section-inner">
    <div class="section-label">Mission Control</div>
    <h2 class="section-title">Featured <span>Projects</span></h2>
    <div class="section-subtitle">High-impact systems engineered for scale, performance, and intelligence.</div>
    <div class="section-sep"></div>
    <div class="projects-grid reveal">

      <div class="glass-card project-card">
        <div class="project-card-header">
          <span class="project-card-num">01 / MISSION</span>
          <div class="project-card-glow"></div>
          <div class="project-card-title">Financial Compliance Platform</div>
          <div class="project-card-category">FinTech • DFIN • Enterprise</div>
        </div>
        <div class="project-card-body">
          <p class="project-card-desc">Built Spring Boot + Node.js microservices handling large-scale financial data processing with secure JWT/Spring Security auth flows. Developed reusable React/Redux components for complex document editing workflows with global state sync. Deployed containerized services to AWS using Docker and Kubernetes with full Swagger API documentation.</p>
          <div class="project-impact">Improved audit report performance, secure enterprise compliance</div>
          <div class="project-stack"><span class="stack-tag">React</span><span class="stack-tag">Spring Boot</span><span class="stack-tag">Node.js</span><span class="stack-tag">AWS</span><span class="stack-tag">Docker</span><span class="stack-tag">SQL Server</span></div>
        </div>
      </div>

      <div class="glass-card project-card">
        <div class="project-card-header">
          <span class="project-card-num">02 / MISSION</span>
          <div class="project-card-glow" style="background:var(--electric-red);box-shadow:var(--glow-red);"></div>
          <div class="project-card-title">Wealth Management Portal</div>
          <div class="project-card-category">FinTech • Transamerica</div>
        </div>
        <div class="project-card-body">
          <p class="project-card-desc">Engineered Spring Boot + Node.js backend services for portfolio rebalancing with PostgreSQL schema for client investments and risk data. Delivered real-time React/Redux dashboards with WebSocket-based live alerts. Managed AWS infrastructure via Terraform with Jenkins CI/CD and Redis caching for performance.</p>
          <div class="project-impact">35% latency reduction, 10K+ active financial advisors</div>
          <div class="project-stack"><span class="stack-tag">React/Redux</span><span class="stack-tag">Node.js</span><span class="stack-tag">Spring Boot</span><span class="stack-tag">PostgreSQL</span><span class="stack-tag">Redis</span><span class="stack-tag">AWS</span></div>
        </div>
      </div>

      <div class="glass-card project-card">
        <div class="project-card-header">
          <span class="project-card-num">03 / MISSION</span>
          <div class="project-card-glow" style="background:var(--gold);box-shadow:0 0 12px rgba(240,192,64,.6);"></div>
          <div class="project-card-title">Airline Operations Dashboard</div>
          <div class="project-card-category">Aviation • Real-Time • Lufthansa</div>
        </div>
        <div class="project-card-body">
          <p class="project-card-desc">Built real-time flight status dashboards using Angular + RxJS backed by GCP-hosted Node.js services. Implemented Kafka event streaming for continuous flight updates, MongoDB for unstructured logs, and automated CI/CD with GitLab CI. Secured service communication via OAuth2, migrating legacy code to Spring Boot microservices.</p>
          <div class="project-impact">100K+ daily transactions, 99.9% uptime SLA</div>
          <div class="project-stack"><span class="stack-tag">Angular</span><span class="stack-tag">Java 11</span><span class="stack-tag">Kafka</span><span class="stack-tag">GCP</span><span class="stack-tag">MongoDB</span><span class="stack-tag">GitLab CI</span></div>
        </div>
      </div>

      <div class="glass-card project-card">
        <div class="project-card-header">
          <span class="project-card-num">04 / MISSION</span>
          <div class="project-card-glow" style="background:#00ff88;box-shadow:0 0 12px rgba(0,255,136,.6);"></div>
          <div class="project-card-title">Retail Net Banking Platform</div>
          <div class="project-card-category">Banking • HDFC • Payments</div>
        </div>
        <div class="project-card-body">
          <p class="project-card-desc">Developed secure fund transfer and bill payment features using Java/Spring with Hibernate-backed Oracle database. Built responsive frontend with HTML, CSS, jQuery and AJAX. Integrated third-party utility and mobile payment gateways with server-side validations and full JUnit coverage across core banking logic.</p>
          <div class="project-impact">Retail banking for millions, integrated mobile payment gateways</div>
          <div class="project-stack"><span class="stack-tag">Java 8</span><span class="stack-tag">Spring MVC</span><span class="stack-tag">Hibernate</span><span class="stack-tag">Oracle</span><span class="stack-tag">jQuery</span><span class="stack-tag">Maven</span></div>
        </div>
      </div>

    </div>
  </div>
</section>
<hr class="divider"/>

<section id="achievements">
  <div class="achievements-bg"></div>
  <div class="section-inner" style="position:relative;z-index:1;">
    <div class="section-label">Performance Stats</div>
    <h2 class="section-title" style="text-align:center;">Dashboard <span>Metrics</span></h2>
    <div class="section-sep" style="margin:1.5rem auto;"></div>
    <div class="achievements-grid reveal">
      <div class="glass-card achievement-card"><span class="achievement-icon">🏁</span><span class="achievement-num" data-count="8">0</span><span class="achievement-label">Years Experience</span></div>
      <div class="glass-card achievement-card"><span class="achievement-icon">⚡</span><span class="achievement-num" data-count="50">0</span><span class="achievement-label">Features Delivered</span></div>
      <div class="glass-card achievement-card"><span class="achievement-icon">🔌</span><span class="achievement-num" data-count="20">0</span><span class="achievement-label">APIs Engineered</span></div>
      <div class="glass-card achievement-card"><span class="achievement-icon">☁</span><span class="achievement-num" data-count="2">0</span><span class="achievement-label">Cloud Platforms</span></div>
      <div class="glass-card achievement-card"><span class="achievement-icon">🏢</span><span class="achievement-num" data-count="4">0</span><span class="achievement-label">Enterprise Clients</span></div>
    </div>
  </div>
</section>
<hr class="divider"/>

<section id="contact">
  <div class="section-inner">
    <div class="section-label">Pit Stop</div>
    <h2 class="section-title">Get in <span>Touch</span></h2>
    <div class="section-subtitle">Ready to build something exceptional? Let's connect.</div>
    <div class="section-sep"></div>
    <div class="contact-grid">
      <div class="reveal-left">
        <div class="contact-info-title">Direct Channels</div>
        <div class="contact-links">
          <a href="mailto:Bhrameswararao@gmail.com" class="glass-card contact-link">
            <div class="contact-link-icon">✉</div>
            <div class="contact-link-text"><span class="contact-link-label">Email</span><span class="contact-link-value">Bhrameswararao@gmail.com</span></div>
          </a>
          <a href="tel:+15616235599" class="glass-card contact-link">
            <div class="contact-link-icon">📱</div>
            <div class="contact-link-text"><span class="contact-link-label">Phone</span><span class="contact-link-value">+1 561 623 5599</span></div>
          </a>
          <a href="https://www.linkedin.com/in/br-yadlapalli-a406681a5" target="_blank" rel="noopener" class="glass-card contact-link">
            <div class="contact-link-icon">in</div>
            <div class="contact-link-text"><span class="contact-link-label">LinkedIn</span><span class="contact-link-value">linkedin.com/in/br-yadlapalli-a406681a5</span></div>
          </a>
          <a href="https://github.com/BhrameswararaoYadlapalli" target="_blank" rel="noopener" class="glass-card contact-link">
            <div class="contact-link-icon">⌥</div>
            <div class="contact-link-text"><span class="contact-link-label">GitHub</span><span class="contact-link-value">github.com/BhrameswararaoYadlapalli</span></div>
          </a>
          <a href="#" class="glass-card contact-link">
            <div class="contact-link-icon">📍</div>
            <div class="contact-link-text"><span class="contact-link-label">Location</span><span class="contact-link-value">United States</span></div>
          </a>
        </div>
      </div>
      <div class="reveal-right">
        <div class="glass-card" style="padding:2rem;">
          <div class="contact-info-title">Send a Message</div>
          <form class="contact-form" id="contact-form">
            <div class="form-group"><label class="form-label">Your Name</label><input type="text" class="form-input" placeholder="Enter your name" required/></div>
            <div class="form-group"><label class="form-label">Email Address</label><input type="email" class="form-input" placeholder="Enter your email" required/></div>
            <div class="form-group"><label class="form-label">Subject</label><input type="text" class="form-input" placeholder="Job Opportunity / Collaboration"/></div>
            <div class="form-group"><label class="form-label">Message</label><textarea class="form-textarea" placeholder="Tell me about the opportunity..." required></textarea></div>
            <button type="submit" class="form-submit" id="form-submit-btn">▶ Launch Message</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="footer-brand">BRY.DEV</div>
  <div class="footer-copy">© 2025 BhrameswaraRao Yadlapalli · Built with precision</div>
  <a href="#" class="footer-back" id="footer-top-link">↑ Back to Top</a>
</footer>

<div id="toast">✔ Message sent successfully!</div>`;

export default function App() {
  useEffect(() => {
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

    if (publicKey) {
      emailjs.init({ publicKey });
    }


/* ── IGNITION ─── */
window.addEventListener('load',()=>{
  setTimeout(()=>{
    document.getElementById('ignition-overlay').classList.add('hidden');
    startHeroCounters();
  },2400);
});

/* ── PARTICLES ─── */
(function(){
  const canvas=document.getElementById('particle-canvas');
  const ctx=canvas.getContext('2d');
  let W=canvas.width=window.innerWidth,H=canvas.height=window.innerHeight;
  const count=Math.min(80,Math.floor(W*H/15000));
  class P{
    constructor(){this.x=Math.random()*W;this.y=Math.random()*H;this.vx=(Math.random()-.5)*.3;this.vy=-(Math.random()*.5+.1);this.r=Math.random()*1.2+.2;this.a=Math.random()*.4+.05;this.blue=Math.random()>.6;}
    step(){this.x+=this.vx;this.y+=this.vy;if(this.y<-5){this.y=H+5;this.x=Math.random()*W;}if(this.x<-5)this.x=W+5;if(this.x>W+5)this.x=-5;}
    paint(){ctx.beginPath();ctx.arc(this.x,this.y,this.r,0,Math.PI*2);ctx.fillStyle=this.blue?`rgba(0,212,255,${this.a})`:`rgba(255,36,66,${this.a*.6})`;ctx.fill();}
  }
  const particles=[];
  for(let i=0;i<count;i++)particles.push(new P());
  function loop(){ctx.clearRect(0,0,W,H);particles.forEach(p=>{p.step();p.paint();});requestAnimationFrame(loop);}
  loop();
  window.addEventListener('resize',()=>{W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight;});
})();

/* ── NAVBAR SCROLL ─── */
window.addEventListener('scroll',()=>{document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>50);},{passive:true});

/* ── HAMBURGER ─── */
const hamburger=document.getElementById('hamburger');
const mobileMenu=document.getElementById('mobile-menu');
hamburger.addEventListener('click',()=>{hamburger.classList.toggle('active');mobileMenu.classList.toggle('open');document.body.style.overflow=mobileMenu.classList.contains('open')?'hidden':'';});
document.querySelectorAll('.mobile-link').forEach(link=>{link.addEventListener('click',()=>{hamburger.classList.remove('active');mobileMenu.classList.remove('open');document.body.style.overflow='';});});

/* ── COUNTERS ─── */
function startHeroCounters(){document.querySelectorAll('.hero-stat-num[data-count]').forEach(el=>animateCounter(el,parseInt(el.dataset.count),1800));}
function animateCounter(el,target,duration){
  const start=performance.now();
  function tick(now){const p=Math.min((now-start)/duration,1);const e=1-Math.pow(1-p,3);el.textContent=Math.floor(e*target)+(p>=1?'+':'');if(p<1)requestAnimationFrame(tick);}
  requestAnimationFrame(tick);
}

/* ── SCROLL REVEAL ─── */
const observer=new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('.skill-bar-fill[data-width]').forEach((bar,i)=>{setTimeout(()=>{bar.style.width=bar.dataset.width+'%';},i*120);});
      entry.target.querySelectorAll('.achievement-num[data-count]').forEach((el,i)=>{setTimeout(()=>animateCounter(el,parseInt(el.dataset.count),1200),i*150);});
    }
  });
},{threshold:.15});
document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el=>observer.observe(el));

const si=document.querySelector('#skills .section-inner');
if(si){const so=new IntersectionObserver((e)=>{e.forEach(en=>{if(en.isIntersecting){en.target.querySelectorAll('.skill-bar-fill[data-width]').forEach((b,i)=>{setTimeout(()=>{b.style.width=b.dataset.width+'%';},i*100);});so.disconnect();}});},{threshold:.1});so.observe(si);}

const tlo=new IntersectionObserver((e)=>{e.forEach(en=>{if(en.isIntersecting){en.target.style.transitionDelay='0s';en.target.classList.add('visible');}});},{threshold:.1});
document.querySelectorAll('.timeline-item.reveal').forEach((el,i)=>{el.style.transitionDelay=`${i*.15}s`;tlo.observe(el);});

const pgo=new IntersectionObserver((e)=>{e.forEach(en=>{if(en.isIntersecting){en.target.querySelectorAll('.project-card').forEach((c,i)=>{setTimeout(()=>{c.style.opacity='1';c.style.transform='translateY(0)';},i*120);});pgo.disconnect();}});},{threshold:.1});
const pg=document.querySelector('.projects-grid');
if(pg){pg.querySelectorAll('.project-card').forEach(c=>{c.style.opacity='0';c.style.transform='translateY(30px)';c.style.transition='opacity .6s ease,transform .6s ease,box-shadow .35s ease';});pgo.observe(pg);}

/* ── ACTIVE NAV ─── */
const allSecs=document.querySelectorAll('section[id]');
const navLks=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',()=>{let cur='';allSecs.forEach(s=>{if(window.scrollY>=s.offsetTop-120)cur=s.id;});navLks.forEach(a=>{a.style.color=a.getAttribute('href')==='#'+cur?'var(--neon-blue)':'';});},{passive:true});

/* ── TOAST ─── */
function showToast(msg,isErr){
  const t=document.getElementById('toast');
  t.textContent=msg;
  t.style.borderColor=isErr?'rgba(255,36,66,.4)':'rgba(0,212,255,.3)';
  t.style.color=isErr?'var(--electric-red)':'var(--neon-blue)';
  t.style.boxShadow=isErr?'var(--glow-red)':'var(--glow-blue)';
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),4000);
}

/* ── CONTACT FORM → EMAILJS ─── */
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = document.getElementById('form-submit-btn');
  btn.textContent = '⏳ Sending...';
  btn.disabled = true;
  if (!publicKey || !serviceId || !templateId) {
    showToast('❌ EmailJS env variables are missing. Please check your .env file.', true);
    btn.textContent = '▶ Launch Message';
    btn.disabled = false;
    return;
  }

  const templateParams = {
    from_name:    this[0].value.trim(),
    from_email:   this[1].value.trim(),
    subject:      this[2].value.trim() || 'No subject',
    message:      this[3].value.trim(),
    to_email:     'Bhrameswararao@gmail.com'
  };

  emailjs.send(serviceId, templateId, templateParams)
    .then(() => {
      showToast('✔ Message sent! I will get back to you soon.');
      this.reset();
      btn.textContent = '▶ Launch Message';
      btn.disabled = false;
    })
    .catch((err) => {
      console.error('EmailJS error:', err);
      showToast('❌ Failed to send. Please email me directly.', true);
      btn.textContent = '▶ Launch Message';
      btn.disabled = false;
    });
});

/* ── DOWNLOAD RESUME ─── */
document.getElementById('download-resume').addEventListener('click',(e)=>{
  e.preventDefault();
  const link=document.createElement('a');
  link.href='Resume_FullStackDeveloper_ReactJavaa.pdf';
  link.download='BhrameswaraRao_Yadlapalli_Resume.pdf';
  link.click();
  showToast('📄 Resume download initiated!');
});

/* ── FOOTER BACK TO TOP ─── */
document.getElementById('footer-top-link').addEventListener('click',e=>{
  e.preventDefault();
  window.scrollTo({top:0,behavior:'smooth'});
});

  }, []);

  return <div dangerouslySetInnerHTML={{ __html: pageHtml }} />;
}
