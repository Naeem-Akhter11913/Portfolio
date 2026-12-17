// npm i react-icons
// Usage: import Portfolio from "./Portfolio"; <Portfolio />
import React from "react";
import { FaReact, FaNodeJs, FaGithub, FaLinkedin, FaAws, FaBitbucket, FaArrowRight, FaPhoneAlt, FaMapMarkerAlt, FaRegEnvelope, FaHandshake } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiNextdotjs, SiExpress, SiNestjs, SiMongodb, SiRedux } from "react-icons/si";
import { FaDatabase } from "react-icons/fa";
import { FiDownload, FiExternalLink, FiZap, FiTarget, FiArrowUp } from "react-icons/fi";

// ---- Add your images here later (put files in /public) ----
const PHOTO = ""; // e.g. "/naeem.png"  (transparent PNG looks best)
const LAPTOP_IMG = ""; // e.g. "/laptop.jpg"
const PROJECT_IMGS = ["", "", ""]; // optional card cover images

const skills = [
  [FaReact, "React.js", "#61dafb"], [SiNextdotjs, "Next.js", "#fff"], [FaReact, "React Native", "#61dafb"],
  [FaNodeJs, "Node.js", "#6cc24a"], [SiExpress, "Express.js", "#ddd"], [SiNestjs, "NestJS", "#e0234e"],
  [SiMongodb, "MongoDB", "#47a248"], [FaDatabase, "DynamoDB", "#4a73c4"], [FaAws, "AWS", "#ff9900"],
  [SiRedux, "Redux Toolkit", "#764abc"], [FaGithub, "GitHub", "#fff"], [FaBitbucket, "Bitbucket", "#2684ff"],
];

const jobs = [
  { co: "Quleep", role: "Full Stack Developer | Quleep Technologies Pvt Ltd", date: "Oct 2025 – Present", points: [
    "Owned development and maintenance of design247pro.com, focusing on scalability and performance.",
    "Developed design247 mobile app in React Native and deployed to Google Play Store.",
    "Implemented real-time cost estimation, Cashfree payments and multi-vendor integrations." ] },
  { co: "Intolap", role: "Full Stack Developer | Intolap Technologies Pvt Ltd", date: "Dec 2023 – Dec 2024", points: [
    "Built admin dashboard with React.js, Material UI and Node.js.",
    "Automated content publishing across 5 social platforms and enabled Razorpay payments.",
    "Optimized MongoDB queries and integrated OpenAI APIs." ] },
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
      <style>{css}</style>

      <header className="nav">
        <div className="logo"><span className="logoMark">N</span><b>Naeem Akhter</b></div>
        <nav>{nav.map((n, i) => <a key={n} className={i === 0 ? "on" : ""} onClick={() => go(n)}>{n}</a>)}</nav>
        <button className="btn sm">Download Resume <FiDownload /></button>
      </header>

      <section id="home" className="hero">
        <div className="heroText">
          <p className="hello">Hello, I'm</p>
          <h1>Naeem <span className="g">Akhter</span></h1>
          <h2>Full Stack <span className="g">MERN</span> Developer</h2>
          <p className="lead">I build scalable and user-friendly web &amp; mobile applications<br />with modern technologies like React.js, Node.js, MongoDB and AWS.</p>
          <div className="row">
            <button className="btn" onClick={() => go("Projects")}>View My Work <FaArrowRight /></button>
            <button className="btn ghost"><FaGithub size={20} /> GitHub</button>
            <button className="btn ghost"><FaLinkedin size={20} /> LinkedIn</button>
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
          <a className="round"><FaGithub size={22} /></a><a className="round"><FaLinkedin size={22} /></a><a className="round"><FaXTwitter size={20} /></a>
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

const css = `
.pf{--g:#7ed321;--bg:#0b0f14;--bg2:#10151b;--card:#1a1f26;--line:#232a33;--mut:#b6bcc4;background:var(--bg);color:#fff;font-family:Inter,system-ui,Segoe UI,Arial,sans-serif;min-height:100vh;overflow-x:hidden}
.pf *{box-sizing:border-box}.pf a{cursor:pointer;text-decoration:none;color:inherit}
.pf .g{color:var(--g)}.pf .muted{color:var(--mut);line-height:1.6;font-size:15px}.pf .sub{margin:6px 0 22px;font-size:14px}
.pf .row{display:flex;gap:16px;flex-wrap:wrap;align-items:center}
.pf .between{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.pf .btn{display:inline-flex;align-items:center;gap:10px;background:var(--g);color:#0b0f14;border:1.5px solid var(--g);font-weight:600;font-size:15px;padding:14px 24px;border-radius:12px;cursor:pointer}
.pf .btn.sm{padding:9px 16px;font-size:12px;border-radius:999px}
.pf .btn.ghost{background:transparent;color:#fff;border-color:#fff}
.pf .btn.ghost.sm{color:var(--g);border-color:var(--g);padding:9px 16px}
.pf .nav{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;padding:12px 40px;background:rgba(11,15,20,.92);backdrop-filter:blur(8px)}
.pf .logo{display:flex;align-items:center;gap:10px;font-size:15px}
.pf .logoMark{display:grid;place-items:center;width:34px;height:30px;color:var(--g);font-weight:900;font-size:26px;font-style:italic}
.pf .nav nav{display:flex;gap:36px;font-size:13px}
.pf .nav nav a{padding:6px 0;color:#e4e6e9}.pf .nav nav a.on{color:var(--g);border-bottom:2px solid var(--g)}
.pf .hero{position:relative;display:flex;justify-content:space-between;align-items:center;padding:30px 40px 0;min-height:400px;background:radial-gradient(900px 400px at 80% 100%,rgba(126,211,33,.18),transparent 60%),var(--bg);border-bottom:1px solid var(--line)}
.pf .heroText{max-width:560px;padding-bottom:50px;z-index:2}
.pf .hello{font-size:18px;margin:0 0 4px}
.pf h1{font-size:64px;line-height:1.05;margin:0;font-weight:800}
.pf h2{font-size:34px;font-weight:400;margin:6px 0 24px}.pf h2 .g{font-weight:700}
.pf .lead{color:#e4e6e9;line-height:1.6;font-size:15px;margin:0 0 28px}
.pf .heroArt{position:relative;width:520px;height:400px;align-self:flex-end}
.pf .slab{position:absolute;right:110px;top:50px;width:240px;height:350px;background:linear-gradient(160deg,#8be83a,#5fbf1f);border-radius:40px 70px 0 0;transform:skewX(-8deg)}
.pf .me{position:absolute;right:60px;bottom:0;height:100%;max-width:340px;object-fit:contain}
.pf .me.ph{display:grid;place-items:center;width:300px;height:340px;bottom:0;border:2px dashed rgba(255,255,255,.4);border-radius:24px 24px 0 0;color:#fff;background:rgba(0,0,0,.25);font-size:14px}
.pf .script{position:absolute;right:0;top:30px;font-family:'Caveat','Brush Script MT',cursive;font-style:italic;font-size:26px;line-height:1.1;transform:rotate(-8deg);color:#fff}
.pf .script i{display:block;width:80px;height:3px;background:var(--g);margin:6px 0 0 40px;border-radius:3px}
.pf .sec{padding:42px 40px;border-bottom:1px solid var(--line)}
.pf .title{display:flex;align-items:center;gap:14px;font-weight:600;font-size:18px;margin-bottom:8px}
.pf .title i{display:block;width:36px;height:3px;background:var(--g);border-radius:3px}
.pf .about{display:flex;justify-content:space-between;gap:40px;align-items:center;background:var(--bg2)}
.pf .aboutText{max-width:430px}
.pf .big{font-size:27px;line-height:1.25;margin:6px 0 16px;font-weight:700}
.pf .stats{margin-top:22px;gap:28px;flex-wrap:nowrap}
.pf .stat{display:flex;align-items:center;gap:10px;font-size:13px;color:#e4e6e9;line-height:1.35}
.pf .ico{color:var(--g);font-size:30px;display:grid}
.pf .laptop{width:min(450px,48%);aspect-ratio:450/215;border-radius:18px;border:1px solid var(--line);background:linear-gradient(135deg,#1b2430,#0d1218) center/cover;padding:20px;overflow:hidden}
.pf .laptop pre{margin:0;color:#8fd460;font-size:13px;line-height:1.6;font-family:Consolas,monospace}
.pf .grid6{display:grid;grid-template-columns:repeat(6,1fr);gap:12px}
.pf .card{background:var(--card);border:1px solid var(--line);border-radius:12px}
.pf .skill{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;height:68px;font-size:13px;padding:10px 0}
.pf .skill svg{flex:none}
.pf .tl{position:relative;display:flex;flex-direction:column;gap:22px}
.pf .tl:before{content:"";position:absolute;left:8px;top:10px;bottom:10px;width:2px;background:var(--g)}
.pf .job{position:relative;display:grid;grid-template-columns:48px 130px 1fr auto;align-items:start;font-size:13px}
.pf .dot{width:16px;height:16px;border-radius:50%;background:var(--bg);border:3px solid var(--g);margin-top:4px;position:relative;z-index:1;box-shadow:0 0 0 3px rgba(126,211,33,.2)}
.pf .co{font-size:22px;font-weight:600;padding-top:2px}
.pf .jb b{font-size:13px}.pf .jb ul{margin:6px 0 0;padding-left:18px;color:#e4e6e9;line-height:1.65}
.pf .date{color:#e4e6e9}
.pf .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.pf .proj{overflow:hidden}.pf .cover{height:150px}
.pf .pbody{padding:14px 16px 16px;margin-top:-62px;position:relative;background:linear-gradient(180deg,transparent,rgba(10,13,18,.92) 35%)}
.pf .pbody{padding-top:34px}
.pf .pbody h4{margin:0;font-size:15px}.pf .pbody p{margin:6px 0 12px;font-size:12px;color:#d4d8dd;max-width:75%}
.pf .top{align-items:center}
.pf .tags{display:flex;gap:8px;flex-wrap:wrap}
.pf .tags span{border:1px solid var(--g);color:#e8f5d9;font-size:11px;padding:4px 12px;border-radius:999px;background:rgba(126,211,33,.08)}
.pf .contact{display:flex;justify-content:space-between;align-items:center;gap:30px;flex-wrap:wrap;padding:34px 40px;background:radial-gradient(500px 160px at 0% 0%,rgba(126,211,33,.2),transparent 70%),var(--bg2)}
.pf .contact h3{font-size:20px;margin:0 0 6px}.pf .contact .muted{font-size:13px;margin:0}
.pf .info{margin-top:14px;gap:36px;font-size:13px}.pf .info span{display:flex;align-items:center;gap:10px}
.pf .cr{display:flex;align-items:center;gap:16px;padding-left:40px;border-left:1px solid var(--g)}
.pf .round{width:44px;height:44px;border-radius:50%;background:#262c34;display:grid;place-items:center}
.pf footer{display:flex;justify-content:space-between;align-items:center;padding:12px 40px;font-size:11px;border-top:1px solid var(--line)}
.pf footer nav{display:flex;gap:22px;align-items:center;color:#cfd3d8}
.pf .up{width:34px;height:34px;border:1.5px solid var(--g);border-radius:50%;display:grid;place-items:center;color:var(--g);font-size:16px}
@media(max-width:900px){
.pf .nav nav{display:none}.pf .nav,.pf .hero,.pf .sec,.pf .contact,.pf footer{padding-left:20px;padding-right:20px}
.pf .hero{flex-direction:column;align-items:flex-start}.pf h1{font-size:46px}.pf h2{font-size:26px}
.pf .heroArt{width:100%;max-width:420px;align-self:center}.pf .slab{right:70px}.pf .me{right:40px}
.pf .about{flex-direction:column;align-items:flex-start}.pf .laptop{width:100%}.pf .stats{flex-wrap:wrap}
.pf .grid6{grid-template-columns:repeat(3,1fr)}.pf .grid3{grid-template-columns:1fr}
.pf .job{grid-template-columns:30px 1fr;row-gap:6px}.pf .co{grid-column:2}.pf .jb{grid-column:2}.pf .date{grid-column:2}
.pf .cr{border-left:0;padding-left:0}.pf footer{flex-direction:column;gap:10px}
}
`;