// npm i react-icons
// Usage: import Portfolio from "./Portfolio"; <Portfolio />
import React from "react";
import { FaReact, FaNodeJs, FaGithub, FaLinkedin, FaAws, FaBitbucket, FaArrowRight, FaPhoneAlt, FaMapMarkerAlt, FaRegEnvelope, FaHandshake } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiNextdotjs, SiExpress, SiNestjs, SiMongodb, SiRedux } from "react-icons/si";
import { FaDatabase } from "react-icons/fa";
import { FiDownload, FiExternalLink, FiZap, FiTarget, FiArrowUp } from "react-icons/fi";

// ---- Add your images here later (put files in /public) ----
const PHOTO = "./naeem.png"; // e.g. "/naeem.png"  (transparent PNG looks best)
const LAPTOP_IMG = ""; // e.g. "/laptop.jpg"
const PROJECT_IMGS = ["", "", ""]; // optional card cover images

const skills = [
  [FaReact, "React.js", "#61dafb"], [SiNextdotjs, "Next.js", "#fff"], [FaReact, "React Native", "#61dafb"],
  [FaNodeJs, "Node.js", "#6cc24a"], [SiExpress, "Express.js", "#ddd"], [SiNestjs, "NestJS", "#e0234e"],
  [SiMongodb, "MongoDB", "#47a248"], [FaDatabase, "DynamoDB", "#4a73c4"], [FaAws, "AWS", "#ff9900"],
  [SiRedux, "Redux Toolkit", "#764abc"], [FaGithub, "GitHub", "#fff"], [FaBitbucket, "Bitbucket", "#2684ff"],
];


const jobs = [
  {
    co: "Quleep", role: "Full Stack Developer | Quleep Technologies Pvt Ltd", date: "Oct 2025 – Present", points: [
      "Owned development and maintenance of design247pro.com, focusing on scalability and performance.",
      "Developed design247 mobile app in React Native and deployed to Google Play Store.",
      "Implemented real-time cost estimation, Cashfree payments and multi-vendor integrations.",
      "Developed REST APIs using Node.js, Express.js and MongoDB.",
      "Implemented product listing features with search, filtering, sorting and CSV export.",
      "Integrated AWS services and optimized frontend application performance.",
      "Managed application state using Redux Toolkit and implemented authentication and session validation."
    ]
  },
  {
    co: "Intolap", role: "Full Stack Developer | Intolap Technologies Pvt Ltd", date: "Dec 2023 – Dec 2024", points: [
      "Built admin dashboard with React.js, Material UI and Node.js.",
      "Automated content publishing across 5 social platforms and enabled Razorpay payments.",
      "Optimized MongoDB queries and integrated OpenAI APIs.",
      "Developed REST APIs using Express.js and implemented JWT authentication.",
      "Integrated third-party APIs and handled backend service integrations.",
      "Used Redux Toolkit for state management and improved application workflows."
    ]
  },
];


const projects = [
  { t: "Cric League", d: "Cricket League Management Platform with multi-role support.", tags: ["React.js", "Node.js", "MongoDB"], bg: "linear-gradient(180deg,#1c3b6b,#0d2144 60%,#2d6a2d)" },
  { t: "Design247Pro", d: "Rug Customization Platform with real-time pricing.", tags: ["React.js", "Node.js", "AWS"], bg: "linear-gradient(180deg,#d8cdbd,#a79a85)" },
  { t: "Design247 Mobile App", d: "Take design experience on the go with React Native.", tags: ["React Native", "Firebase"], bg: "linear-gradient(180deg,#e9e9ea,#bdbdc0)" },
];

const nav = ["Home", "About", "Skills", "Experience", "Projects", "Contact"];
const go = (id) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });

export default function Portfolio() {
  return (
    <div className="pf">

      <header className="nav">
        <div className="logo"><span className="logoMark">N</span><b>Naeem Akhter</b></div>
        <nav>{nav.map((n, i) => <a key={n} className={i === 0 ? "on" : ""} onClick={() => go(n)}>{n}</a>)}</nav>
        <a href="/Resume.pdf" download="Naeem_Resume.pdf" className="btn sm">Download Resume <FiDownload /></a>
      </header>

      <section id="home" className="hero">
        <div className="heroText">
          <p className="hello">Hello, I'm</p>
          <h1>Naeem <span className="g">Akhter</span></h1>
          <h2>Full Stack Developer</h2>
          {/* <h2>Full Stack <span className="g">MERN</span> Developer</h2> */}
          <p className="lead">I build scalable and user-friendly web &amp; mobile applications<br />with modern technologies like React.js, Node.js, MongoDB and AWS.</p>
          <div className="row">
            <button className="btn" onClick={() => go("Projects")}>View My Work <FaArrowRight /></button>
            <a
              href="https://github.com/Naeem-Akhter11913"
              target="_blank"
              rel="noopener noreferrer"
              className="btn ghost"
            >
              <FaGithub size={20} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/naeem-akhter"
              target="_blank"
              rel="noopener noreferrer"
              className="btn ghost"
            ><FaLinkedin size={20} /> LinkedIn</a>
          </div>
        </div>
        <div className="heroArt">
          <div className="slab" />
          {PHOTO ? <img className="me" src={PHOTO} alt="Naeem Akhter" /> : <div className="me ph">Your photo</div>}
          <div className="script">Let's Build<br />Something Great<i /></div>
        </div>
      </section>

      <section id="about" className="sec about">
        <div className="aboutText">
          <Title>About Me</Title>
          <h3 className="big">Passionate Developer<br />Turning Ideas into <span className="g">Reality</span></h3>
          <p className="muted">With 2+ years of experience, I specialize in building high-performance web and mobile applications. I enjoy solving complex problems, working with modern tech stacks, and delivering scalable solutions.</p>
          <div className="row stats">
            <Stat icon={<FiZap />} a="2+ Years" b="Experience" />
            <Stat icon={<FaHandshake />} a="Collaborative" b="Mindset" />
            <Stat icon={<FiTarget />} a="Problem" b="Solver" />
          </div>
        </div>
        <div className="laptop" style={LAPTOP_IMG ? { backgroundImage: `url(${LAPTOP_IMG})` } : {}}>
          {!LAPTOP_IMG && <pre>{`const dev = {\n  name: "Naeem",\n  stack: ["React", "Node"],\n  build() { return "Great"; }\n};`}</pre>}
        </div>
      </section>

      <section id="skills" className="sec">
        <Title>Technical Skills</Title>
        <p className="muted sub">A strong foundation in modern technologies</p>
        <div className="grid6">
          {skills.map(([I, n, c]) => <div className="card skill" key={n}><I size={34} color={c} /><span>{n}</span></div>)}
        </div>
      </section>

      <section id="experience" className="sec">
        <Title>Experience</Title>
        <p className="muted sub">Building impactful solutions for leading companies</p>
        <div className="tl">
          {jobs.map((j) => (
            <div className="job" key={j.co}>
              <i className="dot" />
              <div className="co">{j.co}</div>
              <div className="jb">
                <b>{j.role}</b>
                <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
              <div className="date">{j.date}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="sec">
        <div className="between">
          <div><Title>Featured Projects</Title><p className="muted sub">Some of my recent work</p></div>
          <button className="btn ghost sm">View All Projects <FaArrowRight /></button>
        </div>
        <div className="grid3">
          {projects.map((p, i) => (
            <div className="card proj" key={p.t}>
              <div className="cover" style={{ background: PROJECT_IMGS[i] ? `url(${PROJECT_IMGS[i]}) center/cover` : p.bg }} />
              <div className="pbody">
                <div className="between top"><h4>{p.t}</h4><FiExternalLink size={18} /></div>
                <p>{p.d}</p>
                <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="cl">
          <h3>Get In <span className="g">Touch</span></h3>
          <p className="muted">I'm always open to discussing new opportunities,<br />collaborations, or just a friendly chat.</p>
          <div className="row info">
            <span><FaRegEnvelope className="g" /> naeemakhter.dev@gmail.com</span>
            <span><FaPhoneAlt className="g" /> +91 8340167642</span>
            <span><FaMapMarkerAlt className="g" /> Noida, Uttar Pradesh, India</span>
          </div>
        </div>
        <div className="cr">
          <a
            href="https://github.com/Naeem-Akhter11913"
            target="_blank"
            rel="noopener noreferrer"
            className="round">
            <FaGithub size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/naeem-akhter"
            target="_blank"
            rel="noopener noreferrer"
            className="round">
            <FaLinkedin size={22} />
          </a>
          <button className="btn">Let's Talk <FaArrowRight /></button>
        </div>
      </section>

      <footer>
        <span><b>Naeem Akhter</b> &nbsp;© 2025. All rights reserved.</span>
        <nav>{nav.map((n) => <a key={n} onClick={() => go(n)}>{n}</a>)}
          <a className="up" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><FiArrowUp /></a></nav>
      </footer>
    </div>
  );
}

const Title = ({ children }) => <div className="title"><i />{children}</div>;
const Stat = ({ icon, a, b }) => <div className="stat"><span className="ico">{icon}</span><div>{a}<br />{b}</div></div>;
