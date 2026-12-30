import { useState, useEffect, useRef, useCallback } from "react";
import { motion as Motion, AnimatePresence, useScroll, useTransform, useInView } from "framer-motion";
import * as THREE from "three";
import { SiReact, SiPython, SiTailwindcss, SiPostgresql, SiDocker, SiRedux, SiGit, SiFigma, SiWebgl, SiCriticalrole, SiDjango, SiThreedotjs, SiJavascript } from "react-icons/si";
import { FiGithub, FiExternalLink, FiMail, FiLinkedin, FiArrowRight, FiX, FiPhone } from "react-icons/fi";
import Agricare from "./assets/Agricare.png";
import profile from "./assets/profile.jpeg";
import portfolio from  "./assets/portfolio.png";
import facemark from "./assets/facemark.png";


//  DATA

const projects = [
  {
    id: 1,
    title: "AgriCare",
    tagline: "A marketplace for farmers and buyers",
    description: "Farmers can sell produce directly or at auction. Buyers can compare listings, place orders and follow delivery updates.",
    image: Agricare,
    tech: [SiPython, SiReact, SiPostgresql, SiDjango, SiTailwindcss],
    techNames: ["Python", "React", "PostgreSQL", "Django", "Tailwind CSS"],
    color: "#0d9488",
    problem: "A buyer needs to know what is available, how to place a bid and what happens after an order is confirmed.",
    approach: "I worked on product design and trade workflows with Ahmer Bilal Mustafa. We connected the listing, auction and order screens so buyers and sellers can follow a transaction from start to finish.",
    features: [ "Product Listing & Browsing", "Auction System", "Real-time Chat", "AI Chatbot Assistance", "Location-based Search & Filtering", "User Authentication & Profiles", "Ratings & Reviews", "Order Management & History"],
    users: "Farmers, wholesalers, dealers and factory buyers",
    github: "https://github.com/codemaniaa/AgriCare",
  },
  {
    id: 2,
    title: "FaceMark",
    tagline: "Attendance dashboard",
    description: "A React client for student registration, camera capture and attendance reports. Recognition runs on a separate API.",
    image: facemark,
    tech: [SiReact, SiJavascript, SiTailwindcss],
    techNames: ["React", "JavaScript", "Tailwind CSS"],
    color: "#f59e0b",
    problem: "Instructors need a way to review attendance and correct records without switching between spreadsheets.",
    approach: "I separated the camera and reporting screens from the API client so the interface can evolve independently of the recognition service.",
    features: ["Face registration interface", "Attendance records", "Reports", "User management"],
    users: "Instructors and administrators",
    github: "https://github.com/codemaniaa/FaceMark",
  },
  {
    id: 3,
    title: "Developer portfolio",
    tagline: "Interactive project showcase",
    description: "A React portfolio with a custom Three.js scene and project case studies.",
    image: portfolio,
    tech: [SiReact, SiWebgl, SiTailwindcss, SiThreedotjs],
    techNames: ["React", "WebGL", "Tailwind CSS", "Three.js"],
    color: "#6366f1",
    problem: "A project screenshot alone gives little insight into implementation decisions.",
    approach: "Each case study connects the problem and implementation to the source code.",
    features: ["3D hero", "Project case studies", "Responsive navigation"],
    users: "Engineering teams and collaborators",
    github: "https://github.com/codemaniaa/portfolio",
    demo: "https://portfolio-alee-hassan.vercel.app/",
  },

];

const skills = [
  { icon: SiReact, name: "React", group: "Frontend" },
  { icon: SiJavascript, name: "JavaScript", group: "Frontend" },
  { icon: SiTailwindcss, name: "Tailwind CSS", group: "Frontend" },
  { icon: SiWebgl, name: "Three.js", group: "Frontend" },
  { icon: SiPython, name: "Python", group: "Backend" },
  { icon: SiDjango, name: "Django", group: "Backend" },
  { icon: SiPostgresql, name: "PostgreSQL", group: "Data" },
  { icon: SiDocker, name: "Docker", group: "Infra" },
  { icon: SiGit, name: "Git", group: "Tools" },
  { icon: SiFigma, name: "Figma", group: "Tools" },
  { icon: SiRedux, name: "Redux", group: "Tools" },
  { icon: SiCriticalrole, name: "Problem Solving", group: "Hobbies" },
];

const education = [
  { year: "2023 – 2027", degree: "B.S. Computer Science", school: "COMSATS University Islamabad", note: "Focus: Website Development, Communication Skills and Problem Solving" },
  { year: "2019–2021", degree: "FSc Pre Engineering", school: "Punjab College Okara", note: "Learned fundamental concepts in mathematics and Business Studies" },
  { year: "2022", degree: "Website Development Diploma", school: "Cotham College Okara", note: "Professional Certification in Website Development" },
  { year: "2022", degree: "Digital Marketing Diploma", school: "DigiSkils", note: "Professional Certification in Marketing" },
];

//  THREE.JS HERO

function HeroCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const W = mount.clientWidth;
    const H = mount.clientHeight;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", { antialias: true, alpha: true });
    if (!context) return;
    const renderer = new THREE.WebGLRenderer({ canvas, context, antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 200);
    camera.position.set(0, 0, 30);

    // Particle field
    const count = 1800;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const tealC = new THREE.Color("#0d9488");
    const beigeC = new THREE.Color("#d4b896");

    for (let i = 0; i < count; i++) {
      const r = 20 + Math.random() * 35;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      sizes[i] = Math.random() * 1.5 + 0.3;
      const mix = Math.random();
      const c = tealC.clone().lerp(beigeC, mix);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({ size: 0.18, vertexColors: true, transparent: true, opacity: 0.75, sizeAttenuation: true });
    const particles = new THREE.Points(geo, mat);
    scene.add(particles);

    // Central wireframe torus
    const torusGeo = new THREE.TorusKnotGeometry(6, 1.8, 160, 20);
    const torusMat = new THREE.MeshBasicMaterial({ color: "#0d9488", wireframe: true, transparent: true, opacity: 0.12 });
    const torus = new THREE.Mesh(torusGeo, torusMat);
    scene.add(torus);

    // Mouse parallax
    let mx = 0, my = 0;
    const onMouse = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    let frame;
    const clock = new THREE.Clock();
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      torus.rotation.x = t * 0.08 + my * 0.3;
      torus.rotation.y = t * 0.12 + mx * 0.3;
      particles.rotation.y = t * 0.015;
      particles.rotation.x = t * 0.008;
      camera.position.x += (mx * 2 - camera.position.x) * 0.04;
      camera.position.y += (my * 2 - camera.position.y) * 0.04;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w = mount?.clientWidth;
      const h = mount?.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (mount?.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" />;
}

//  SECTION CANVAS (subtle transition divider)

function WaveCanvas({ color = "#0d9488" }) {
  const mountRef = useRef(null);
  useEffect(() => {
    const mount = mountRef.current;
    const W = mount.clientWidth;
    const H = mount.clientHeight;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", { antialias: true, alpha: true });
    if (!context) return;
    const renderer = new THREE.WebGLRenderer({ canvas, context, antialias: true, alpha: true });
    renderer.setSize(W, H);
    mount.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const geo = new THREE.PlaneGeometry(2, 2, 64, 8);
    const mat = new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.06 });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    const pos = geo.attributes.position;
    const initY = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) initY[i] = pos.getY(i);

    let frame;
    const clock = new THREE.Clock();
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        pos.setY(i, initY[i] + Math.sin(x * 4 + t) * 0.04 + Math.sin(x * 7 + t * 1.3) * 0.02);
      }
      pos.needsUpdate = true;
      renderer.render(scene, camera);
    };
    animate();
    return () => { cancelAnimationFrame(frame); geo.dispose(); mat.dispose(); renderer.dispose(); if (mount?.contains(renderer.domElement)) mount.removeChild(renderer.domElement); };
  }, [color]);
  return <div ref={mountRef} className="w-full h-24 pointer-events-none" />;
}

//  PROJECT MODAL

function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    const priorOverflow = document.body.style.overflow;
    const dialog = dialogRef.current;
    function onKey(event) {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const controls = dialog.querySelectorAll("button, a[href]");
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.body.style.overflow = "hidden";
    dialog.querySelector("button").focus({ preventScroll: true });
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = priorOverflow;
      previous?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <Motion.div
      className="fixed inset-0 z-[60] flex items-end md:items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Motion.div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      <Motion.div
        ref={dialogRef} role="dialog" aria-modal="true" aria-label={project.title}
        className="relative z-10 w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-3xl md:rounded-3xl bg-[#0f1410] border border-white/10"
        initial={{ y: 80, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 80, opacity: 0, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
      >
        {/* Hero image */}
        <div className="relative h-56 md:h-72 overflow-hidden rounded-t-3xl md:rounded-t-3xl">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f1410] via-[#0f1410]/30 to-transparent" />
          <div className="absolute bottom-6 left-8">
            <div className="inline-block px-3 py-1 rounded-full text-xs font-medium tracking-widest uppercase mb-2"
              style={{ background: project.color + "22", color: project.color, border: `1px solid ${project.color}44` }}>
              {project.tagline}
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">{project.title}</h2>
          </div>
          <button aria-label="Close case study" onClick={onClose} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center hover:bg-white/20 transition-colors">
            <FiX className="text-white text-xl" />
          </button>
        </div>

        <div className="p-8 space-y-8">
          <p className="text-[#c8b89a] text-lg leading-relaxed">{project.description}</p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-white/4 border border-white/8">
              <div className="text-xs uppercase tracking-widest font-semibold mb-2" style={{ color: project.color }}>Problem</div>
              <p className="text-sm text-[#a89880] leading-relaxed">{project.problem}</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/4 border border-white/8">
              <div className="text-xs uppercase tracking-widest font-semibold mb-2" style={{ color: project.color }}>Approach</div>
              <p className="text-sm text-[#a89880] leading-relaxed">{project.approach}</p>
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest font-semibold text-[#0d9488] mb-4">Key Features</div>
            <div className="flex flex-wrap gap-2">
              {project.features.map(f => (
                <span key={f} className="px-3 py-1.5 text-sm rounded-xl bg-white/5 border border-white/10 text-[#c8b89a]">{f}</span>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest font-semibold text-[#0d9488] mb-4">Tech Stack</div>
            <div className="flex flex-wrap gap-3">
              {project.tech.map((TechIcon, i) => (
                <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10">
                  <TechIcon className="text-[#0d9488] text-lg" />
                  <span className="text-xs text-[#a89880]">{project.techNames[i]}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-white/8">
            <div className="text-xs uppercase tracking-widest font-semibold text-[#0d9488] mb-2">Target Users</div>
            <p className="text-sm text-[#a89880]">{project.users}</p>
          </div>

          <div className="flex gap-3 pt-2">
            {project.demo && <a href={project.demo} className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl font-semibold text-sm transition-all"
              style={{ background: project.color, color: "#000" }}>
              <FiExternalLink /> Live Demo
            </a>}
            <a href={project.github} className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl font-semibold text-sm bg-white/8 border border-white/12 text-white hover:bg-white/12 transition-all">
              <FiGithub /> View Source
            </a>
          </div>
        </div>
      </Motion.div>
    </Motion.div>
  );
}

//  FADE IN VIEW WRAPPER

function FadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <Motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </Motion.div>
  );
}


export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const closeProject = useCallback(() => setActiveProject(null), []);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const navLinks = ["About", "Skills", "Projects", "Education", "Contact"];

  return (
    <div className="bg-[#080c09] text-white min-h-screen font-['Sora',sans-serif] overflow-x-hidden">
      {/* Google font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #080c09; }
        ::-webkit-scrollbar-thumb { background: #0d9488; border-radius: 2px; }
        * { scroll-behavior: smooth; }
      `}</style>

      {/* Progress bar */}
      <Motion.div className="fixed top-0 left-0 h-[2px] bg-[#0d9488] z-[100]" style={{ width: progressWidth }} />

            {/* NAVBAR */}
      <Motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-6"}`}
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={`mx-auto max-w-7xl px-6 flex items-center justify-between rounded-2xl transition-all duration-500 ${
            scrolled || menuOpen
              ? "bg-[#080c09]/80 backdrop-blur-xl border border-white/10 py-3"
              : "py-4"
          }`}
        >
          {/* Logo */}
          <button onClick={() => scrollTo("hero")} className="font-black text-xl tracking-tight group">
            <span className="text-[#0d9488] group-hover:text-[#14b8a6] transition-colors">ALI </span>
            <span className="text-white">Hassan</span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <button
                key={l}
                onClick={() => scrollTo(l.toLowerCase())}
                className="relative text-sm text-[#8a9988] hover:text-white transition-colors duration-200 tracking-wide font-medium after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#0d9488] hover:after:w-full after:transition-all after:duration-300"
              >
                {l}
              </button>
            ))}
            <button
              onClick={() => scrollTo("contact")}
              className="relative px-5 py-2.5 bg-[#0d9488] hover:bg-[#0f766e] rounded-xl text-sm font-semibold text-black transition-all duration-300 hover:shadow-[0_0_24px_rgba(13,148,136,0.45)] hover:-translate-y-0.5 active:translate-y-0"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile toggle (animated burger ↔ close) */}
          <button
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span className="relative w-6 h-5 block">
              <Motion.span
                className="absolute left-0 top-0 w-6 h-0.5 bg-white rounded-full"
                animate={menuOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
              <Motion.span
                className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-[#0d9488] rounded-full"
                animate={menuOpen ? { opacity: 0, width: 0 } : { opacity: 1, width: 16 }}
                transition={{ duration: 0.2 }}
              />
              <Motion.span
                className="absolute left-0 bottom-0 w-6 h-0.5 bg-white rounded-full"
                animate={menuOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          </button>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <Motion.div
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden absolute top-full left-4 right-4 mt-3 bg-[#0f1410]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col gap-1 shadow-2xl shadow-black/40 origin-top"
            >
              {navLinks.map((l, i) => (
                <Motion.button
                  key={l}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.3 }}
                  onClick={() => {
                    scrollTo(l.toLowerCase());
                    setMenuOpen(false);
                  }}
                  className="text-left text-sm text-[#c8b89a] hover:text-white hover:bg-white/5 font-medium px-3 py-3 rounded-lg transition-colors"
                >
                  {l}
                </Motion.button>
              ))}
              <Motion.button
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + navLinks.length * 0.05, duration: 0.3 }}
                onClick={() => {
                  scrollTo("contact");
                  setMenuOpen(false);
                }}
                className="mt-3 px-5 py-3 bg-[#0d9488] hover:bg-[#0f766e] rounded-xl text-sm font-semibold text-black transition-colors"
              >
                Hire Me
              </Motion.button>
            </Motion.div>
          )}
        </AnimatePresence>
      </Motion.nav>





{/*  HERO  */}
      <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
        <HeroCanvas />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080c09]/10 to-[#080c09]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080c09] via-[#080c09]/60 to-transparent lg:via-[#080c09]/30" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-12 gap-12 items-center py-24">
          {/* LEFT — copy */}
          <Motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}
          >

            <Motion.h1
              className="font-black text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tighter mb-6"
              initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-white"><span className="text-[#0d9488]">ALI </span>Hassan</span>
              <span className="block text-[#0d9488]">Full-stack</span>
              <span className="block italic font-['Playfair_Display'] text-[#c8b89a] font-bold">developer</span>
            </Motion.h1>

            <Motion.p
              className="max-w-lg text-[#8a9988] text-lg leading-relaxed mb-10"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              I build web applications with React and Django, from marketplace auctions to attendance dashboards.
            </Motion.p>

            <Motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.8 }}
            >
              <button onClick={() => scrollTo("projects")}
                className="group flex items-center gap-3 px-8 py-4 bg-[#0d9488] hover:bg-[#0f766e] rounded-2xl font-bold text-sm text-black transition-all duration-200">
                View Projects
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button onClick={() => scrollTo("contact")}
                className="px-8 py-4 border border-white/15 hover:border-white/30 rounded-2xl font-semibold text-sm text-white transition-all duration-200">
                Let's Talk
              </button>
            </Motion.div>
          </Motion.div>

          {/* RIGHT — portrait */}
          <Motion.div
            className="lg:col-span-5 relative flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative w-[280px] sm:w-[340px] lg:w-[420px] aspect-[4/5]">
              {/* glow */}
              <div className="absolute -inset-6 bg-[#0d9488]/20 blur-3xl rounded-full" />
              {/* deco frame */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-[#0d9488]" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-[#c8b89a]" />

              <Motion.div
                className="relative w-full h-full overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_30px_80px_-20px_rgba(13,148,136,0.45)]"
                animate={{ y: [0, -12, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              >
                <img
                  src={profile}
                  alt="Ali Hassan portrait"
                  className="w-full h-full object-cover grayscale-[20%] contrast-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080c09] via-transparent to-transparent" />
                <div className="absolute inset-0 mix-blend-overlay bg-gradient-to-br from-[#0d9488]/20 via-transparent to-[#c8b89a]/10" />
              </Motion.div>

              {/* floating badge */}
              <Motion.div
                className="absolute -left-6 bottom-12 bg-[#080c09]/90 backdrop-blur border border-[#0d9488]/30 rounded-2xl px-4 py-3 shadow-xl"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.8 }}
              >
                <div className="text-[10px] uppercase tracking-widest text-[#93a297]">Developer</div>
                <div className="text-sm font-bold text-white">Ali Hassan</div>
              </Motion.div>
            </div>
          </Motion.div>

          {/* scroll indicator */}
          <Motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
          >
            <span className="text-[10px] uppercase tracking-widest text-[#93a297]">Scroll</span>
            <Motion.div className="w-px h-10 bg-gradient-to-b from-[#0d9488] to-transparent"
              animate={{ scaleY: [1, 0.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }} />
          </Motion.div>
        </div>
      </section>



      {/*  ABOUT  */}
      <section id="about" className="relative py-32 overflow-hidden">
        <WaveCanvas color="#0d9488" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="relative">
                <div className="text-xs uppercase tracking-widest text-[#0d9488] font-semibold mb-4">About</div>
                <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight mb-6">
                  How I<br />
                  <span className="italic font-['Playfair_Display'] text-[#c8b89a]">work.</span>
                </h2>
                <p className="text-[#8a9988] leading-relaxed text-base mb-6">
                 I study computer science at COMSATS University Islamabad, Sahiwal Campus. I like working on problems where a decision in the database changes what someone sees on screen.
                </p>
                <p className="text-[#8a9988] leading-relaxed text-base">
                  In a restaurant dashboard, that means making sure a new order updates stock and shows the same total on the receipt and payment screen. In a timetable generator, it means catching room conflicts before the schedule is published.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="relative grid grid-cols-2 gap-4">
                {[
                  { n: "React", l: "Interfaces" },
                  { n: "Django", l: "APIs" },
                  { n: "SQL", l: "Data modeling" },
                  { n: "Python", l: "Algorithms" },
                ].map(({ n, l }) => (
                  <div key={l} className="p-6 rounded-2xl bg-white/3 border border-white/8 hover:border-[#0d9488]/30 transition-colors">
                    <div className="text-3xl font-black text-[#0d9488] mb-1">{n}</div>
                    <div className="text-xs text-[#8a9988] uppercase tracking-wide">{l}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/*  SKILLS  */}
      <section id="skills" className="py-32 bg-[#050805]">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <div className="text-xs uppercase tracking-widest text-[#0d9488] font-semibold mb-3">Skills</div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight">
                Tools of the <span className="italic font-['Playfair_Display'] text-[#c8b89a]">trade</span>
              </h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-3">
            {skills.map((skill, i) => (
              <FadeIn key={skill.name} delay={i * 0.04}>
                <Motion.div
                  className="group flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/3 border border-white/8 cursor-default"
                  whileHover={{ scale: 1.06, borderColor: "#0d9488", backgroundColor: "rgba(13,148,136,0.08)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                >
                  <skill.icon className="text-2xl text-[#8a9988] group-hover:text-[#0d9488] transition-colors" />
                  <span className="text-[10px] text-center text-[#98ab97] font-medium leading-tight">{skill.name}</span>
                </Motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/*  PROJECTS  */}
      <section id="projects" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-[#0d9488] font-semibold mb-3">Projects</div>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight">
                  Selected <span className="italic font-['Playfair_Display'] text-[#c8b89a]">work</span>
                </h2>
              </div>
              <p className="text-[#98ab97] text-sm max-w-xs">Select a project to read the case study and view its source.</p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <FadeIn key={p.id} delay={i * 0.1}>
                <Motion.div
                  className="group relative overflow-hidden rounded-3xl border border-white/8 cursor-pointer bg-[#0a0e0b]"
                  whileHover={{ scale: 1.015 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  role="button" tabIndex={0} aria-label={"View " + p.title + " case study"}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setActiveProject(p);
                    }
                  }}
                  onClick={() => setActiveProject(p)}
                >
                  <div className="relative h-52 overflow-hidden">
                    <img loading="lazy" src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0e0b]" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: `${p.color}18` }} />
                  </div>
                  <div className="p-7">
                    <div className="inline-block px-2.5 py-1 rounded-lg text-[10px] font-semibold tracking-widest uppercase mb-3"
                      style={{ background: p.color + "18", color: p.color }}>
                      {p.tagline}
                    </div>
                    <h3 className="text-2xl font-black mb-2 tracking-tight">{p.title}</h3>
                    <p className="text-[#8a9988] text-sm leading-relaxed mb-5">{p.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        {p.tech.map((TIcon, ti) => (
                          <TIcon key={ti} className="text-[#93a297] text-lg hover:text-[#0d9488] transition-colors" />
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0d9488] opacity-0 group-hover:opacity-100 transition-opacity">
                        View Case Study <FiArrowRight />
                      </div>
                    </div>
                  </div>
                </Motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>




      {/*  EDUCATION  */}
      <section id="education" className="py-32">
        <div className="max-w-4xl mx-auto px-6">
          <FadeIn>
            <div className="text-xs uppercase tracking-widest text-[#0d9488] font-semibold mb-3">Education</div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-16">
              The <span className="italic font-['Playfair_Display'] text-[#c8b89a]">foundation</span>
            </h2>
          </FadeIn>
          <div className="relative pl-8 border-l border-white/10 space-y-10">
            {education.map((e, i) => (
              <FadeIn key={e.degree} delay={i * 0.1}>
                <div className="relative">
                  <div className="absolute -left-[41px] w-4 h-4 rounded-full border-2 border-[#0d9488] bg-[#080c09]" />
                  <div className="text-[10px] uppercase tracking-widest text-[#93a297] font-semibold mb-1">{e.year}</div>
                  <h3 className="text-xl font-bold mb-0.5">{e.degree}</h3>
                  <div className="text-[#0d9488] font-semibold text-sm mb-1">{e.school}</div>
                  <div className="text-[#98ab97] text-sm">{e.note}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/*  CONTACT  */}
      <section id="contact" className="py-32 bg-[#050805] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(13,148,136,0.06) 0%, transparent 65%)" }} />
        </div>
        <div className="max-w-2xl mx-auto px-6 relative z-10">
          <FadeIn>
            <div className="text-center mb-12">
              <div className="text-xs uppercase tracking-widest text-[#0d9488] font-semibold mb-3">Contact</div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
                Let's <span className="italic font-['Playfair_Display'] text-[#c8b89a]">collaborate</span>
              </h2>
              <p className="text-[#98ab97] text-sm">Have a project in mind? I'd love to hear about it.</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <a href="mailto:hassanaliabbasi478@gmail.com"
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#0d9488] py-4 font-bold text-black hover:bg-[#14b8a6]">
              <FiMail /> Email me
            </a>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="flex justify-center gap-5 mt-10">
              {[
                { icon: FiGithub, href: "https://github.com/codemaniaa/", label: "GitHub" },
                { icon: FiLinkedin, href: "https://www.linkedin.com/in/ali-hassan-84920022b/", label: "LinkedIn" },
                { icon: FiMail, href:"mailto:hassanaliabbasi478@gmail.com", label: "Email" }
              ].map((social) => (
                <Motion.a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}
                  className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#8a9988] hover:text-[#0d9488] hover:border-[#0d9488]/40 transition-colors"
                  whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                  <social.icon className="text-lg" />
                </Motion.a>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/*  FOOTER  */}
        <footer className="py-10 border-t border-white/6">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        {/* Branding */}
        <div className="font-black text-lg tracking-tight text-center md:text-left">
          <span className="text-[#0d9488]">ALI </span>Hassan
        </div>

        {/* Info */}
        <p className="text-[#93a297] text-xs text-center md:text-left">
          © {new Date().getFullYear()} Ali Hassan Full-Stack Developer. All rights reserved.
        </p>

        {/* Navigation */}
        <div className="flex flex-wrap justify-center gap-4">
          {navLinks.slice(0, 4).map(l => (
            <button
              key={l}
              onClick={() => scrollTo(l.toLowerCase())}
              className="text-xs text-[#93a297] hover:text-[#0d9488] transition-colors"
            >
              {l}
            </button>
          ))}
        </div>
      </div>
       {/* Contact links */}
        <div className=" flex flex-wrap justify-center gap-6 text-sm text-[#93a297] mt-4 md:mt-0">
          <a href="mailto:hassanaliabbasi478@gmail.com" className="flex items-center gap-2 hover:text-[#0d9488] transition-colors">
            <FiMail />: hassanaliabbasi478@gmail.com
          </a>
          <a href="tel:+92367731773" className="flex items-center gap-2 hover:text-[#0d9488] transition-colors">
            <FiPhone />: +92367731773
          </a>
          <a href="https://www.linkedin.com/in/ali-hassan-84920022b/" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#0d9488] transition-colors">
            <FiLinkedin />: LinkedIn
          </a>
        </div>
    </footer>


      {/*  PROJECT MODAL  */}
      <AnimatePresence>
        {activeProject && <ProjectModal project={activeProject} onClose={closeProject} />}
      </AnimatePresence>
    </div>
  );
}
