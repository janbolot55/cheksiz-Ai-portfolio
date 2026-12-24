import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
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
import img from "./../public/img/jan.jpg"

const projects = [
  {
    number: "01",
    title: "Cheksyz AI",
    category: "AI Website / Live",
    description:
      "Современная образовательная IT-платформа с каталогом курсов, информацией о преподавателях и формой записи.",
    image: "/img/image.png",
    video: "",
    tech: ["Lovable", "AI", "Web Development"],
    github: "",
    demo: "https://cheksyz-ai-course-compass.lovable.app/",
    color: "blue",
  },
  {
    number: "02",
    title: "AI Photo",
    category: "AI Photography",
    description:
      "Создание уникальных изображений, обработка фотографий и разработка визуальных концепций.",
    image: "/img/ai img.jpg",
    video: "",
    tech: ["AI", "Photo", "Prompt Engineering"],
    github: "",
    demo: "",
    color: "purple",
  },
  {
    number: "03",
    title: "AI Video",
    category: "AI Video Content",
    description: "Создание креативных видеороликов с помощью нейросетей.",
    image: "/img/video.png",
    video: "/video/video.mp4",
    tech: ["AI Video", "Creative", "Animation"],
    github: "",
    demo: "",
    color: "pink",
  },
];

const skills = [
  { icon: Brain, title: "Промпт-инжиниринг" },
  { icon: Image, title: "AI-изображения" },
  { icon: Video, title: "AI-видео" },
  { icon: Globe, title: "Создание сайтов" },
  { icon: Bot, title: "AI-ассистенты" },
  { icon: Layers, title: "Автоматизация" },
];

const services = [
  {
    icon: Code2,
    title: "Разработка сайтов",
    text: "Современный адаптивный сайт для бизнеса или личного бренда.",
  },
  {
    icon: Sparkles,
    title: "AI-контент",
    text: "Креативные изображения и визуальные материалы для социальных сетей.",
  },
  {
    icon: Bot,
    title: "AI-автоматизация",
    text: "Помощь в использовании нейросетей для рабочих задач.",
  },
];

const steps = [
  { icon: MessageCircle, title: "Обсуждение" },
  { icon: Lightbulb, title: "Идея и план" },
  { icon: Code2, title: "Разработка" },
  { icon: Rocket, title: "Готовый результат" },
];

const nav = [
  ["Работы", "projects"],
  ["Навыки", "skills"],
  ["Обо мне", "about"],
  ["Услуги", "services"],
  ["Контакты", "contact"],
];

function Reveal({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  );
}

function Heading({ number, label, title }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">
        {number} / {label}
      </span>
      <h2>{title}</h2>
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;

    dialog.showModal();
    closeRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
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
      aria-labelledby="project-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-content">
        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Закрыть проект"
        >
          <X size={22} />
        </button>

        <span className="tag">{project.category}</span>

        <h2 id="project-modal-title">{project.title}</h2>

        <img
          className="modal-image"
          src={project.image}
          alt={`Скриншот ${project.title}`}
        />

        <p>{project.description}</p>

        <div className="project-tech">
          {project.tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        {project.video && (
          <div className="video-section">
            <h3>Демонстрация проекта</h3>

            <video
              className="project-video"
              src={project.video}
              poster={project.image}
              controls
              playsInline
              preload="none"
            >
              Ваш браузер не поддерживает видео.
            </video>
          </div>
        )}

        <div className="actions">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn primary"
            >
              GitHub <ArrowUpRight size={18} />
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn secondary"
            >
              Live Demo <ArrowUpRight size={18} />
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}

function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <div className="ambient" />

      <header className="header">
        <div className="container nav">
          <a href="#home" className="logo">
            JD<span>.</span>
          </a>

          <nav>
            {nav.map(([name, id]) => (
              <a key={id} href={`#${id}`}>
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
        {/* HERO */}

        <section id="home" className="hero container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="status">
              <span className="status-dot" />
              Открыт к сотрудничеству
            </div>

            <p className="eyebrow">AI CREATOR / WEB DEVELOPER</p>

            <h1>
              Жанболот
              <span className="gradient">Дырылдаев</span>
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
          </motion.div>

          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="sphere">
              <div className="sphere-inner" />
            </div>

            <div className="art-label">
              <Zap size={15} /> AI SYSTEM
            </div>
          </div>

          <a href="#projects" className="scroll-indicator">
            <ArrowDown size={16} /> Scroll to explore
          </a>
        </section>

        {/* PROJECTS */}

        <section id="projects" className="section container">
          <Reveal>
            <Heading number="01" label="PORTFOLIO" title="Мои работы" />
          </Reveal>

          <div className="projects-grid">
            {projects.map((project) => (
              <Reveal key={project.number}>
                <article className="project-card">
                  <button
                    type="button"
                    className="project-open"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className={`project-image ${project.color}`}>
                      <img src={project.image} alt={project.title} />

                      <span className="project-number">{project.number}</span>
                    </div>

                    <div className="project-body">
                      <span className="tag">{project.category}</span>

                      <h3>{project.title}</h3>

                      <p>{project.description}</p>

                      <div className="project-tech">
                        {project.tech.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>

                      <span className="project-link">
                        Смотреть проект
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SKILLS */}

        <section id="skills" className="section container">
          <Reveal>
            <Heading number="02" label="SKILLS" title="Чему я научился" />
          </Reveal>

          <div className="skills-grid">
            {skills.map(({ icon: Icon, title }) => (
              <Reveal key={title}>
                <div className="skill-card">
                  <div className="icon-box">
                    <Icon size={25} />
                  </div>

                  <h3>{title}</h3>

                  <CheckCircle2 className="check" size={17} />
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ABOUT */}

        <section id="about" className="section container">
          <Reveal>
            <Heading number="03" label="ABOUT" title="Обо мне" />

            <div className="about-card">
              <div className="about-mark">
                <img src={img} alt="фото" />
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
            </div>
          </Reveal>
        </section>

        {/* SERVICES */}

        <section id="services" className="section container">
          <Reveal>
            <Heading number="04" label="SERVICES" title="Чем я могу помочь" />
          </Reveal>

          <div className="services-grid">
            {services.map(({ icon: Icon, title, text }) => (
              <Reveal key={title}>
                <article className="service-card">
                  <div className="icon-box">
                    <Icon size={28} />
                  </div>

                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* PROCESS */}

        <section id="process" className="section container">
          <Reveal>
            <Heading number="05" label="WORKFLOW" title="Как я работаю" />
          </Reveal>

          <div className="steps-grid">
            {steps.map(({ icon: Icon, title }, i) => (
              <Reveal key={title}>
                <div className="step-card">
                  <span className="step-number">0{i + 1}</span>

                  <Icon size={25} />

                  <h3>{title}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CONTACT */}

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

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}

export default App;
