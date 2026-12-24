import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  Sparkles,
  Code2,
  Bot,
  Image,
  Brain,
  Video,
  Globe,
  Layers,
  MessageCircle,
  Mail,
  Zap,
  Send,
  CheckCircle2,
  Lightbulb,
  Rocket,
  X,
} from "lucide-react";

import "./App.css";
import "./wow.scss";
import Premium from "./Premium";

const projects = [
  {
    number: "01",
    title: "Cheksyz AI",
    category: "AI Website / Live",
    description:
      "Современная образовательная IT-платформа с каталогом курсов, информацией о преподавателях и формой записи.",
    image: "/img/image.png",
    video: "",
    color: "blue",
    tech: ["Lovable", "AI", "Web Development"],
    demo: "https://cheksyz-ai-course-compass.lovable.app/",
  },
  {
    number: "02",
    title: "AI Photo",
    category: "AI Photography",
    description:
      "Создание уникальных изображений, обработка фотографий и разработка визуальных концепций.",
    image: "/img/ai img.jpg",
    video: "",
    color: "purple",
    tech: ["AI", "Photo", "Prompt Engineering"],
    demo: "",
  },
  {
    number: "03",
    title: "AI Video",
    category: "AI Video Content",
    description: "Создание креативных видеороликов с помощью нейросетей.",
    image: "/img/video.png",
    video: "/video/video.mp4",
    color: "pink",
    tech: ["AI Video", "Creative", "Animation"],
    demo: "",
  },
];

const skills = [
  [Brain, "Промпт-инжиниринг"],
  [Image, "AI-изображения"],
  [Video, "AI-видео"],
  [Globe, "Создание сайтов"],
  [Bot, "AI-ассистенты"],
  [Layers, "Автоматизация"],
];

const services = [
  [
    Code2,
    "Разработка сайтов",
    "Современный адаптивный сайт для бизнеса или личного бренда.",
  ],
  [
    Sparkles,
    "AI-контент",
    "Креативные изображения и визуальные материалы для социальных сетей.",
  ],
  [
    Bot,
    "AI-автоматизация",
    "Помощь в использовании нейросетей для рабочих задач.",
  ],
];

const steps = [
  [MessageCircle, "Обсуждение"],
  [Lightbulb, "Идея и план"],
  [Code2, "Разработка"],
  [Rocket, "Готовый результат"],
];

const nav = [
  ["Работы", "projects"],
  ["Навыки", "skills"],
  ["Обо мне", "about"],
  ["Услуги", "services"],
  ["Контакты", "contact"],
];

function Reveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 45, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, { stiffness: 180, damping: 20 });
  const rotateY = useSpring(y, { stiffness: 180, damping: 20 });

  const handleMove = (e) => {
    if (e.pointerType === "touch") return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    x.set((0.5 - py) * 10);
    y.set((px - 0.5) * 10);
    ref.current.style.setProperty("--mouse-x", `${px * 100}%`);
    ref.current.style.setProperty("--mouse-y", `${py * 100}%`);
  };

  return (
    <motion.div
      ref={ref}
      className={`tilt-card ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={handleMove}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.div>
  );
}

function Heading({ number, label, title }) {
  return (
    <Reveal>
      <div className="section-heading">
        <span className="eyebrow">
          {number} / {label}
        </span>
        <h2>{title}</h2>
        <div className="heading-line" />
      </div>
    </Reveal>
  );
}

function Tech({ items }) {
  return (
    <div className="project-tech">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-content">
        <button className="modal-close" onClick={onClose} aria-label="Закрыть">
          <X size={22} />
        </button>
        <span className="tag">{project.category}</span>
        <h2 id="modal-title">{project.title}</h2>
        {project.video ? (
          <video
            className="project-video"
            src={project.video}
            poster={project.image}
            autoPlay
            muted
            loop
            playsInline
            controls
          />
        ) : (
          <img
            className="modal-image"
            src={project.image}
            alt={project.title}
          />
        )}
        <p>{project.description}</p>
        <Tech items={project.tech} />
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn primary"
          >
            Live Demo <ArrowUpRight size={18} />
          </a>
        )}
      </div>
    </dialog>
  );
}

function App() {
  const [selected, setSelected] = useState(null);
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const scroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? window.scrollY / total : 0);
    };
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-25% 0px -55% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((s) => observer.observe(s));
    window.addEventListener("scroll", scroll, { passive: true });
    scroll();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <>
      <Premium />

      <div className="ambient" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="blob blob-one" />
        <div className="blob blob-two" />
        <div className="blob blob-three" />
      </div>
      <div
        className="scroll-progress"
        style={{ width: `${progress * 100}%` }}
      />

      <header className="header">
        <div className="container nav">
          <a href="#home" className="logo">
            JD<span>.</span>
          </a>
          <nav aria-label="Основная навигация">
            {nav.map(([name, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? "active" : ""}
              >
                {name}
              </a>
            ))}
          </nav>
          <a href="#contact" className="nav-contact">
            Связаться <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      <main>
        <section id="home" className="hero container">
          <div className="hero-content">
            <div className="status">
              <span className="status-dot" /> Открыт к сотрудничеству
            </div>
            <p className="eyebrow">AI CREATOR / WEB DEVELOPER</p>
            <h1>
              Жанболот<span className="gradient">Дырылдаев</span>
            </h1>
            <p className="hero-description">
              Создаю современные цифровые продукты, объединяя искусственный
              интеллект, программирование и креативность.
            </p>
            <div className="actions">
              <a href="#projects" className="btn primary">
                Мои работы <ArrowDown size={19} />
              </a>
              <a href="#contact" className="btn secondary">
                Связаться <ArrowUpRight size={19} />
              </a>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="sphere">
              <div className="sphere-inner" />
              <div className="sphere-shine" />
            </div>
            <div className="art-label">
              <Zap size={15} /> AI SYSTEM
            </div>
          </div>

          <a href="#projects" className="scroll-indicator">
            <ArrowDown size={16} /> Scroll to explore
          </a>
        </section>

        <section id="projects" className="section container">
          <Heading number="01" label="PORTFOLIO" title="Мои работы" />
          <div className="projects-grid">
            {projects.map((project, i) => (
              <Reveal key={project.number} delay={i * 0.1}>
                <TiltCard className="project-card">
                  <button
                    type="button"
                    className="project-open"
                    onClick={() => setSelected(project)}
                  >
                    <div className={`project-image ${project.color}`}>
                      {project.video ? (
                        <video
                          src={project.video}
                          poster={project.image}
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="auto"
                        />
                      ) : (
                        <img src={project.image} alt={project.title} />
                      )}
                      <span className="project-number">{project.number}</span>
                      <span className="image-arrow">
                        <ArrowUpRight size={22} />
                      </span>
                    </div>
                    <div className="project-body">
                      <span className="tag">{project.category}</span>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <Tech items={project.tech} />
                      <span className="project-link">
                        Смотреть проект <ArrowUpRight size={18} />
                      </span>
                    </div>
                  </button>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="skills" className="section container">
          <Heading number="02" label="SKILLS" title="Чему я научился" />
          <div className="skills-grid">
            {skills.map(([Icon, title], i) => (
              <Reveal key={title} delay={i * 0.05}>
                <TiltCard className="skill-card">
                  <div className="icon-box">
                    <Icon size={25} />
                  </div>
                  <h3>{title}</h3>
                  <CheckCircle2 className="check" size={17} />
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="about" className="section container">
          <Heading number="03" label="ABOUT" title="Обо мне" />
          <Reveal>
            <TiltCard className="about-card">
              <div className="about-mark">
                <img src="/img/jan.jpg" alt="Жанболот Дырылдаев" />
              </div>
              <div>
                <h3>Привет! Я Жанболот.</h3>
                <p>
                  Я начинающий Full Stack Developer и AI Creator. Увлекаюсь
                  программированием, современными технологиями и созданием
                  цифровых продуктов.
                </p>
                <p>
                  На курс Cheksiz AI я пришёл, чтобы научиться эффективнее
                  использовать искусственный интеллект в разработке и творческих
                  проектах.
                </p>
              </div>
            </TiltCard>
          </Reveal>
        </section>

        <section id="services" className="section container">
          <Heading number="04" label="SERVICES" title="Чем я могу помочь" />
          <div className="services-grid">
            {services.map(([Icon, title, text], i) => (
              <Reveal key={title} delay={i * 0.1}>
                <TiltCard className="service-card">
                  <div className="icon-box">
                    <Icon size={28} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="process" className="section container">
          <Heading number="05" label="WORKFLOW" title="Как я работаю" />
          <div className="steps-grid">
            {steps.map(([Icon, title], i) => (
              <Reveal key={title} delay={i * 0.08}>
                <TiltCard className="step-card">
                  <span className="step-number">0{i + 1}</span>
                  <Icon size={27} />
                  <h3>{title}</h3>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="section container">
          <Reveal>
            <div className="contact-card">
              <span className="eyebrow">06 / CONTACT</span>
              <h2>Давайте создадим что-то вместе</h2>
              <p>Есть идея или проект? Напишите мне, и мы обсудим детали.</p>
              <div className="actions">
                <a
                  href="https://t.me/janbolotduruldaev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn primary"
                >
                  <Send size={18} /> Telegram
                </a>
                <a
                  href="mailto:janbolot431@gmail.com"
                  className="btn secondary"
                >
                  <Mail size={18} /> Email
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <a href="#home" className="logo">
            JD<span>.</span>
          </a>
          <p>© 2026 Жанболот Дырылдаев</p>
          <a href="#home">Наверх ↑</a>
        </div>
      </footer>

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}

export default App;
