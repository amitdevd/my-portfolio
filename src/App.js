import { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import AdminPage from './pages/AdminPage';
import BlogPage from './pages/BlogPage';
import ThemeSwitcher from './components/ThemeSwitcher';

const coreProficiencies = [
  { name: 'Angular (15, 16, 17) & Angular Material', level: 90 },
  { name: 'React.js & React Native (Expo)', level: 90 },
  { name: 'TypeScript & JavaScript (ES6+)', level: 90 },
  { name: 'HTML5, CSS3, SCSS, Tailwind CSS & MaterialUI', level: 95 },
  { name: 'REST APIs, API Consumption & Client-side Validation', level: 88 },
  { name: 'Gen AI Tools (ChatGPT, Copilot, Cursor AI)', level: 85 },
];

const skillCategories = [
  {
    category: 'Frameworks & Libraries',
    items: ['Angular', 'Angular Material', 'React.js', 'React Native', 'Expo'],
  },
  {
    category: 'Languages & Styling',
    items: ['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'SCSS', 'Tailwind CSS', 'MaterialUI'],
  },
  {
    category: 'Frontend & Mobile UI',
    items: ['Responsive UI', 'Mobile App UI', 'Material Design', 'Bootstrap 5', 'jQuery (legacy / augmentation)'],
  },
  {
    category: 'APIs & Integrations',
    items: ['REST APIs', 'API Consumption', 'Client-side Validation', 'Error Handling', 'Async State Management'],
  },
  {
    category: 'Developer Tools & Cloud',
    items: ['Git / GitLab', 'Browser DevTools', 'Microsoft Azure', 'Postman', 'VS Code', 'npm / Yarn'],
  },
  {
    category: 'Gen AI & Modern Tooling',
    items: ['Build AI Interfaces', 'ChatGPT OpenAI', 'GitHub Copilot', 'Cursor AI'],
  },
  {
    category: 'Focus Areas & Practices',
    items: ['Component-based Architecture', 'UX Implementation', 'Cross-platform Mobile UI', 'SEO', 'Performance Optimization', 'Accessibility (a11y)'],
  },
];

const focusAreas = [
  'Component-based Architecture',
  'UX / UI Implementation',
  'Cross-platform Mobile UI',
  'REST API Integration',
  'SEO & Web Vitals',
  'Performance Optimization',
  'Accessibility (a11y)',
  'Design Systems',
];

const keyAchievements = [
  {
    stat: '15+',
    title: 'Responsive Web Applications',
    description: 'Engineered high-performance, mobile-first responsive web apps across various industries and production environments.',
  },
  {
    stat: 'React & Angular',
    title: 'UI Development Mastery',
    description: 'Expertise in both major enterprise frontend ecosystems, building scalable single-page and cross-platform applications.',
  },
  {
    stat: 'REST APIs',
    title: 'API Integration & Handling',
    description: 'Seamless integration of backend REST APIs with client-side validation, error management, and responsive data flows.',
  },
  {
    stat: 'Modular',
    title: 'Reusable Component Architecture',
    description: 'Created consistent design systems, reusable UI component libraries, and clean maintainable codebases.',
  },
  {
    stat: 'Pixel-Perfect',
    title: 'Responsive & Accessible UI',
    description: 'Translated Figma/PSD designs with high fidelity, ensuring cross-browser compatibility and accessible interfaces.',
  },
];

const socialLinks = [
  {
    name: 'GitHub',
    label: 'Gh',
    url: 'https://github.com/amitdevd',
  },
  {
    name: 'LinkedIn',
    label: 'Li',
    url: 'https://www.linkedin.com/in/amit-dwivedi-08b415b0/',
  },
  {
    name: 'Instagram',
    label: 'In',
    url: 'https://www.instagram.com/stories/dwivedi.amit154/',
  },
  {
    name: 'Facebook',
    label: 'Fb',
    url: 'https://www.facebook.com/amitdwivedi786786/',
  },
];

function getSocialIcon(name) {
  switch (name) {
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28z" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    default:
      return null;
  }
}


const fluperProjects = [
  {
    title: 'Aiwa',
    details: ['Role: UI Developer', 'Built responsive UI components and implemented clean HTML/CSS structure.'],
  },
  {
    title: 'Intlaq',
    details: ['Role: Web Developer', 'Designed pages and converted PSD/Figma layouts into responsive HTML.'],
  },
  {
    title: 'I-chrono',
    details: ['Link: https://i-chrono.com/home', 'Role: Frontend Developer', 'Improved user flows and developed mobile-friendly UI screens.'],
  },
  {
    title: 'Lanista Football App',
    details: ['Role: Designed interactive sections and optimized visual layout.'],
  },
  {
    title: 'Autobahn SP',
    details: ['Link: https://www.autobahnsp.com', 'Role: Frontend Developer', 'Worked on UI improvements, responsive structure, and bug fixes.'],
  },
  {
    title: 'Qurtas App',
    details: ['Link: https://www.qurtas.app/account/login', 'Role: Frontend/UI Engineer', 'Implemented login UI and reusable layout components.'],
  },
  {
    title: 'Nuzul',
    details: ['Link: http://nuzul.io/home', 'Role: Web Designer', 'Designed clean UI for service-oriented pages.'],
  },
  {
    title: 'Ritzy',
    details: ['Link: https://ritzy.co.in/', 'Role: UI Designer', 'Created modern theme elements and front-end components.'],
  },
];

const experience = [
  {
    company: 'Avaal Technologies Pvt. Ltd.',
    period: 'Jun 2026 – Sep 2026',
    role: 'Frontend Developer',
    location: 'Gurugram, Haryana',
    summary:
      'Developed and maintained frontend features using React and React Native, leveraging a component-based architecture to build scalable, reusable, and consistent user interfaces. Collaborated with UX/UI developers to implement pixel-perfect, responsive designs while ensuring design consistency across multiple devices and screen sizes. Improved frontend rendering performance by 25% by reducing unnecessary DOM operations and optimizing component rendering.',
    points: [
      'Developed and maintained frontend features using React and React Native, leveraging a component-based architecture to build scalable, reusable, and consistent user interfaces.',
      'Collaborated with UX/UI developers to implement pixel-perfect, responsive designs while ensuring design consistency across multiple devices and screen sizes.',
      'Improved frontend rendering performance by 25% by reducing unnecessary DOM operations and optimizing component rendering.',
    ],
  },
  {
    company: 'Fluper Ltd.',
    period: 'Jun 2024 – Nov 2025',
    role: 'Frontend Developer',
    location: 'Noida, Uttar Pradesh',
    summary:
      'Developed and maintained Angular frontend features using component-based architecture to deliver consistent, scalable UI. Collaborated with UX/UI to implement pixel-perfect designs and ensure design fidelity across responsive breakpoints. Improved page performance by optimizing UI rendering, reducing unnecessary DOM work, and refining frontend behavior.',
    projects: fluperProjects,
    points: [
      'Developed and maintained Angular frontend features using component-based architecture to deliver consistent, scalable UI.',
      'Collaborated with UX/UI to implement pixel-perfect designs and ensure design fidelity across responsive breakpoints.',
      'Improved page performance by optimizing UI rendering, reducing unnecessary DOM work, and refining frontend behavior.',
      'Integrated REST APIs into Angular screens and enhanced usability with client-side validation and error handling.',
      'Followed frontend engineering best practices for code quality, naming conventions, and maintainability.',
      'Leveraged ChatGPT and GitHub Copilot to accelerate development, generate boilerplate code, debug UI issues, and improve overall development efficiency.',
    ],
  },
  {
    company: 'Superb Enterprises Pvt. Ltd.',
    period: 'Oct 2022 – May 2024',
    role: 'Web Designer',
    location: 'Delhi',
    summary:
      'Designed and built responsive ecommerce-facing UI using HTML5, CSS3/SCSS, Bootstrap 5, and jQuery for interactive behaviors. Converted design assets into working interfaces with a focus on clean markup, reusable UI patterns, and cross-browser compatibility. Enhanced user experience by improving layout, typography, and UI consistency across multiple web pages. Maintained code quality across concurrent projects by documenting changes and applying consistent frontend standards.',
    projectLinks: [
      ['Super Enterprise - Main Site', 'https://superenterprisesindia.com'],
      ['Delhi Attestation', 'https://superbattestation.com'],
      ['Attestation In Pune', 'https://attestationinpune.com'],
      ['Attestation In Mumbai', 'https://certificationattestationmumbai.com'],
      ['apostile Certificate', 'https://apostilecertificate.com'],
      ['Umrah Services', 'https://umrahservices.in'],
    ],
    points: [
      'Designed and built responsive ecommerce-facing UI using HTML5, CSS3/SCSS, Bootstrap 5, and jQuery for interactive behaviors.',
      'Converted design assets into working interfaces with a focus on clean markup, reusable UI patterns, and cross-browser compatibility.',
      'Enhanced user experience by improving layout, typography, and UI consistency across multiple web pages.',
      'Maintained code quality across concurrent projects by documenting changes and applying consistent frontend standards.',
    ],
  },
  {
    company: 'Brain Technosys Pvt. Ltd.',
    period: 'Mar 2021 – Sep 2022',
    role: 'Web Developer',
    location: 'Noida',
    summary:
      'Developed frontend components with HTML, CSS, and JavaScript, aligning UI with product requirements and UX guidelines. Worked closely with backend developers to integrate API endpoints and ensure smooth data flow into UI. Ensured responsive behavior and cross-browser functionality through testing and iterative UI fixes. Assisted with UI troubleshooting and defect resolution to improve release readiness.',
    points: [
      'Developed frontend components with HTML, CSS, and JavaScript, aligning UI with product requirements and UX guidelines.',
      'Worked closely with backend developers to integrate API endpoints and ensure smooth data flow into UI.',
      'Ensured responsive behavior and cross-browser functionality through testing and iterative UI fixes.',
      'Assisted with UI troubleshooting and defect resolution to improve release readiness.',
    ],
  },
];

const education = [
  {
    year: '2009 – 2012',
    degree: "Bachelor's Degree",
    title: 'Bachelor of Commerce (B.Com)',
    school: 'MMH College, India (C.C.S. University Meerut)',
    text: 'Gained a strong foundation in commerce and business principles, enhancing analytical, economic, and quantitative problem-solving skills.',
  },
  {
    year: '2012',
    degree: 'Master Degree',
    title: 'Master of Commerce (M.Com)',
    school: 'C.C.S. University Meerut',
    text: 'Developed advanced expertise in commerce subjects such as accounting, finance, and business management with a focus on analytical problem-solving.',
  },
];

const featuredProjects = [
  {
    eyebrow: 'Landing Page',
    title: 'Driver & Ride Booking Platform',
    text: 'A landing page for an on-demand driver, chauffeur and bike-taxi service. It has a gradient hero with a live trip-tracking phone mockup, key stats, service cards, a three-step how-it-works flow, a safety section (SOS, live tracking, KYC-verified partners) and a reward-coins app download section.',
    image: '/img/driver-admin-landing.png',
    url: 'https://ad-admin-panel-live.netlify.app/',
  },
  {
    eyebrow: 'Admin Dashboard',
    title: 'Driver Platform – Admin Console',
    text: 'The admin console for the same platform, where operators approve drivers, assign rides, watch a live heat map, handle SOS alerts, settle payouts and set fares. Includes a role-based sign-in for admins and sub-admins with mobile-number login.',
    image: '/img/driver-admin-login.png',
    url: 'https://ad-admin-panel-live.netlify.app/login',
  },
  {
    eyebrow: 'Landing Page',
    title: 'EstatePulse AI',
    text: 'EstatePulse AI is a property-focused landing page with a clean product story, prominent call to action, and modern real-estate technology positioning.',
    image: '/img/estatepulse-ai.png',
    url: 'https://estatepulse-ai.vercel.app/',
  },
  {
    eyebrow: 'Web App',
    title: 'EstatePulse AI App',
    text: 'The EstatePulse AI app page opens the interactive product experience for property insights, search, and AI-powered real-estate workflows.',
    image: '/img/estatepulse-app.png',
    url: 'https://estatepulse-ai.vercel.app/app',
  },
  {
    eyebrow: 'E-commerce Marketplace',
    title: 'Vintage Watch Collection',
    text: 'A luxury watch marketplace where users can buy and sell premium timepieces. Features a hero carousel, recommended watch listings with condition, origin and price details, popular brand browsing, search, and a responsive footer with app download links.',
    image: '/img/vintage-watch-home.png',
    url: 'https://vintagewatchcollection.netlify.app/home',
  },
  {
    eyebrow: 'Seller Onboarding',
    title: 'Vintage Watch – Private Seller Setup',
    text: 'A multi-step seller onboarding flow (Documents → Address → Bank Info) with a progress stepper and front/back upload areas for business registration, address proof and identity proof.',
    image: '/img/vintage-watch-seller.png',
    url: 'https://vintagewatchcollection.netlify.app/home',
  },
  {
    eyebrow: 'Authentication',
    title: 'Vintage Watch – Login',
    text: 'A clean login screen with email/password fields, show/hide password toggle, password reset link, social sign-in (Apple, Facebook, Google) and a continue-as-guest option.',
    image: '/img/vintage-watch-login.png',
    url: 'https://vintagewatchcollection.netlify.app/home',
  },
  {
    eyebrow: 'Landing Page',
    title: 'AD_UI – Delivery Admin Console',
    text: 'Public landing page for AD_UI, an admin console for food, grocery, pharmacy and parcel delivery. A live order board shows sample orders moving from Placed to Delivered, followed by the four services, the 5-step order flow and all 50 admin modules grouped by area. Built with Expo, React Native Web and TypeScript, and responsive down to mobile.',
    image: '/img/adminadUI.png',
    url: 'https://adminadui.netlify.app/',
  },
  {
    eyebrow: 'Authentication',
    title: 'AD_UI – Login',
    text: 'Split-screen sign-in with a brand panel and the login form: email and password fields, show/hide password toggle, inline validation, and a forgot-password flow with OTP verification and new password setup. Demo access: any email and a password of 6+ characters.',
    image: '/img/adminadUI1.png',
    url: 'https://adminadui.netlify.app/login',
  },
  {
    eyebrow: 'Dashboard',
    title: 'AD_UI – Admin Dashboard',
    text: 'Operations dashboard with animated stat cards, revenue and order charts, and a sidebar of 50 modules covering stores, riders, orders, coupons and offers, vendor payouts, tickets and reports. Smooth popups, hover states and form feedback throughout.',
    image: '/img/adminadUI2.png',
    url: 'https://adminadui.netlify.app/dashboard',
  },
];

function ProjectCarousel() {
  const [activeProject, setActiveProject] = useState(0);
  const project = featuredProjects[activeProject];

  const changeProject = (direction) => {
    setActiveProject((current) => (current + direction + featuredProjects.length) % featuredProjects.length);
  };

  return (
    <div className="project-carousel-wrap">
      <div className="carousel-controls" aria-label="Project carousel controls">
        <button type="button" onClick={() => changeProject(-1)} aria-label="Previous project">
          <span aria-hidden="true">‹</span>
        </button>
        <button type="button" onClick={() => changeProject(1)} aria-label="Next project">
          <span aria-hidden="true">›</span>
        </button>
      </div>
      <div className="project-carousel">
        <article className="project-showcase" key={project.title}>
          <a
            className="project-preview"
            href={project.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title}`}
          >
            <img src={project.image} alt={`${project.title} screenshot`} />
          </a>
          <div className="project-content">
            <p className="eyebrow">{project.eyebrow}</p>
            <h3>{project.title}</h3>
            <p>{project.text}</p>
            <a className="button primary" href={project.url} target="_blank" rel="noreferrer">
              Open Website
            </a>
          </div>
        </article>
      </div>
      <div className="carousel-dots" aria-label="Project carousel pagination">
        {featuredProjects.map((item, index) => (
          <button
            className={index === activeProject ? 'active' : ''}
            type="button"
            key={item.title}
            onClick={() => setActiveProject(index)}
            aria-label={`Show ${item.title}`}
          />
        ))}
      </div>
    </div>
  );
}

function ContactForm() {
  const [formStatus, setFormStatus] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject') || 'Portfolio enquiry';
    const message = formData.get('message');
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      '',
      message,
    ].join('\n');

    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=contacttodwivedi@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormStatus('Your message is ready. Gmail opened in a new tab so you can send it.');
    window.open(gmailLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Name
          <input type="text" name="name" placeholder="Your name" required />
        </label>
        <label>
          Email
          <input type="email" name="email" placeholder="your@email.com" required />
        </label>
      </div>
      <label>
        Subject
        <input type="text" name="subject" placeholder="Project enquiry" />
      </label>
      <label>
        Message
        <textarea name="message" rows="5" placeholder="Tell me about your project" required />
      </label>
      <button className="button primary" type="submit">Send Message</button>
      {formStatus && <p className="form-status">{formStatus}</p>}
      <a className="email-fallback" href="mailto:contacttodwivedi@gmail.com">
        contacttodwivedi@gmail.com
      </a>
    </form>
  );
}

function App() {
  const pathname = window.location.pathname.replace(/\/$/, '') || '/';
  const [expandedExperience, setExpandedExperience] = useState({});

  const toggleExperience = (company) => {
    setExpandedExperience((prev) => ({
      ...prev,
      [company]: !prev[company],
    }));
  };

  useEffect(() => {
    const targets = document.querySelectorAll('.reveal-on-scroll');

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((target) => target.classList.add('is-visible'));
      return;
    }

    const observerCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.08,
      rootMargin: '0px 0px -30px 0px',
    });

    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, [pathname]);

  if (pathname === '/admin' || pathname.endsWith('/admin')) {
    return <AdminPage />;
  }

  if (pathname === '/blog' || pathname.endsWith('/blog')) {
    return <BlogPage />;
  }

  return (
    <div className="site-shell">
      <Header />

      <main>
        <section className="hero" id="home">
          <div className="hero-copy animate-fade-in-up">
            <p className="eyebrow">Frontend UI Developer</p>
            <h1>Amit Dwivedi</h1>
            <p className="hero-tagline">
              Angular | React | TypeScript | UI/UX | Design Systems
            </p>
            <p className="hero-text">
              Frontend UI Developer with 5+ years of experience building responsive, accessible and production-ready web applications using React, Angular and TypeScript. Experienced in translating Figma designs into reusable UI components, integrating REST APIs, implementing responsive interfaces and collaborating with UX/UI teams.
            </p>
            <div className="hero-pills">
              <span className="pill-item">📍 Ghaziabad, UP, India</span>
              <a className="pill-item pill-link" href="tel:+917827841274">📞 +91 7827841274</a>
              <a className="pill-item pill-link" href="mailto:contacttodwivedi@gmail.com">✉️ contacttodwivedi@gmail.com</a>
              <span className="pill-item">⚡ 5+ Years Experience</span>
            </div>
            <div className="hero-actions">
              <a className="button primary" href="#contact">Hire Me</a>
              <a className="button secondary" href="/img/amit_resume.pdf" target="_blank" rel="noreferrer">Download CV</a>
              <a className="button whatsapp-btn" href="https://wa.me/917827841274" target="_blank" rel="noreferrer">Chat on WhatsApp</a>
            </div>
          </div>
          <div className="hero-card animate-float" aria-label="Amit Dwivedi profile">
            <img src="/img/mine.jpg" alt="Amit Dwivedi" />
            <div>
              <span className="availability">
                <span className="pulse-dot" />
                Available for Frontend work
              </span>
              <strong>Frontend UI Developer</strong>
            </div>
          </div>
        </section>

        <section className="social-strip reveal-on-scroll" aria-label="Social links">
          {socialLinks.map((link) => (
            <a key={link.name} href={link.url} target="_blank" rel="noreferrer" aria-label={link.name} title={link.name}>
              <span className="social-icon">{getSocialIcon(link.name)}</span>
              <span className="social-text">{link.name}</span>
            </a>
          ))}
        </section>

        <section className="section about reveal-on-scroll" id="about">
          <div className="section-heading about_us">
            <p className="eyebrow">About</p>
            <h2>About Me</h2>
            <div className='aboutUsImg'>
              <img src="/img/aboutus.jpeg" alt="Amit Dwivedi" />
            </div>
          </div>
          <div className="about-details">
            <p>
              Frontend UI Developer with 5+ years of experience building responsive, accessible and production-ready web applications using React, Angular and TypeScript. Experienced in translating Figma designs into reusable UI components, integrating REST APIs, implementing responsive interfaces and collaborating with UX/UI teams.
            </p>
            <div className="focus-areas-block">
              <h3>Core Focus Areas</h3>
              <div className="tag-cloud">
                {focusAreas.map((area) => (
                  <span className="tag-badge" key={area}>{area}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-heading reveal-on-scroll">
            <p className="eyebrow">Career</p>
            <h2>Work Experience</h2>
          </div>
          <div className="timeline">
            {experience.map((item) => {
              const isExpanded = !!expandedExperience[item.company];
              return (
                <article
                  className={`experience-card ${isExpanded ? 'is-expanded' : ''}`}
                  key={item.company}
                >
                  <div className="timeline-dot" />
                  <div
                    className="experience-header"
                    onClick={() => toggleExperience(item.company)}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isExpanded}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleExperience(item.company);
                      }
                    }}
                  >
                    <div className="experience-title-group">
                      <h3>{item.company}</h3>
                      <p>
                        {item.role}
                        {item.location && <span className="location-tag"> • {item.location}</span>}
                      </p>
                    </div>
                    <div className="experience-period-wrap">
                      <span className="period-tag">{item.period}</span>
                      <span className={`experience-chevron ${isExpanded ? 'open' : ''}`} aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </span>
                    </div>
                  </div>

                  <div className="experience-details" onClick={(e) => e.stopPropagation()}>
                    <p>{item.summary}</p>

                    {item.projects && (
                      <div className="mini-grid">
                        {item.projects.map((project) => (
                          <div className="mini-card" key={project.title}>
                            <h4>{project.title}</h4>
                            {project.details.map((detail) => (
                              <p key={detail}>{detail}</p>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}

                    {item.projectLinks && (
                      <div className="link-cloud">
                        {item.projectLinks.map(([label, url]) => (
                          <a key={label} href={url} target="_blank" rel="noreferrer">{label}</a>
                        ))}
                      </div>
                    )}

                    {item.points && (
                      <ul className="points">
                        {item.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section projects reveal-on-scroll" id="projects">
          <div className="section-heading">
            <p className="eyebrow">Projects</p>
            <h2>Featured Work</h2>
          </div>
          <ProjectCarousel />
        </section>

        <section className="section skills reveal-on-scroll" id="skills">
          <div className="section-heading">
            <p className="eyebrow">Technical Skills</p>
            <h2>Proficiency & Tech Stack</h2>
          </div>
          
          <div className="skill-list">
            {coreProficiencies.map((skill) => (
              <div className="skill-item" key={skill.name}>
                <div className="skill-meta">
                  <span>{skill.name}</span>
                  <strong>{skill.level}%</strong>
                </div>
                <div className="skill-track">
                  <span className="skill-fill" style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="categories-wrapper">
            <h3 className="categories-heading">Comprehensive Skill Breakdown (Resume Aligned)</h3>
            <div className="categories-grid">
              {skillCategories.map((group) => (
                <div className="category-card reveal-on-scroll" key={group.category}>
                  <h4>{group.category}</h4>
                  <div className="category-tags">
                    {group.items.map((item) => (
                      <span className="skill-chip" key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section achievements-section reveal-on-scroll" id="achievements">
          <div className="section-heading">
            <p className="eyebrow">Milestones</p>
            <h2>Key Achievements</h2>
          </div>
          <div className="achievements-grid">
            {keyAchievements.map((item) => (
              <article className="achievement-card reveal-on-scroll" key={item.title}>
                <div className="achievement-badge">{item.stat}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="education">
          <div className="section-heading reveal-on-scroll">
            <p className="eyebrow">Education</p>
            <h2>Education</h2>
          </div>
          <div className="education-list">
            {education.map((item) => (
              <article className="education-card reveal-on-scroll" key={item.year}>
                <div className="year-block">
                  <span>{item.year}</span>
                  <strong>{item.degree}</strong>
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <h4>{item.school}</h4>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact reveal-on-scroll" id="contact">
          <div>
            <p className="eyebrow">Hire me</p>
            <h2>I design and develop modern, responsive and user-friendly web interfaces using Angular, React and clean UI/UX practices.</h2>
            <p className="contact-copy">Fill the form and your email app will open with the message ready to send to contacttodwivedi@gmail.com, or reach out directly below.</p>
            
            <div className="direct-contact-cards">
              <div className="direct-contact-item reveal-on-scroll">
                <span className="contact-icon">📍</span>
                <div>
                  <strong>Location</strong>
                  <p>Ghaziabad, Uttar Pradesh, India</p>
                </div>
              </div>
              <div className="direct-contact-item reveal-on-scroll">
                <span className="contact-icon">📞</span>
                <div>
                  <strong>Phone</strong>
                  <p>
                    <a href="tel:+917827841274">+91 7827841274</a>
                    {' • '}
                    <a href="https://wa.me/917827841274" target="_blank" rel="noreferrer">WhatsApp</a>
                  </p>
                </div>
              </div>
              <div className="direct-contact-item reveal-on-scroll">
                <span className="contact-icon">✉️</span>
                <div>
                  <strong>Email</strong>
                  <p><a href="mailto:contacttodwivedi@gmail.com">contacttodwivedi@gmail.com</a></p>
                </div>
              </div>
              <div className="direct-contact-item reveal-on-scroll">
                <span className="contact-icon">🌐</span>
                <div>
                  <strong>Portfolio & GitHub</strong>
                  <p>
                    <a href="https://github.com/amitdevd" target="_blank" rel="noreferrer">github.com/amitdevd</a>
                    {' • '}
                    <a href="https://amitdwivediportfolio.netlify.app/" target="_blank" rel="noreferrer">Netlify Live</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-panel reveal-on-scroll">
            <ContactForm />
            <div className="contact-links">
              {socialLinks.map((link) => (
                <a key={link.name} href={link.url} target="_blank" rel="noreferrer" aria-label={link.name} title={link.name}>
                  <span className="social-icon">{getSocialIcon(link.name)}</span>
                  <span className="social-text">{link.name}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <ThemeSwitcher />
      <Footer />
    </div>
  );
}

export default App;

