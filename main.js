const skills = [
  {
    title: "Languages",
    summary: "Core programming and query languages used across backend systems, data work, and AI applications.",
    stack: ["Python", "Go", "C/C++", "SQL (PostgreSQL / NoSQL)", "JavaScript", "Bash"]
  },
  {
    title: "AI/ML Systems",
    summary: "Agentic workflows, retrieval systems, transformer models, diffusion experiments, and applied ML systems built for iteration.",
    stack: ["PyTorch", "Transformers", "Diffusion", "LangChain", "LangGraph", "FastAPI", "Vector DBs"]
  },
  {
    title: "Backend Engineering",
    summary: "Service design, APIs, concurrency, caching, and systems work with measurable throughput.",
    stack: ["Go", "FastAPI", "PostgreSQL", "Redis", "Docker", "AWS"]
  },
  {
    title: "Data Engineering",
    summary: "Pipelines, distributed analysis, feature workflows, and reproducible data processing.",
    stack: ["PySpark", "Pandas", "SQL", "Airflow patterns", "EDA", "ETL"]
  },
  {
    title: "Cloud & DevOps",
    summary: "Cloud infrastructure, containerized deployment, infrastructure as code, and Linux-based delivery workflows.",
    stack: ["AWS Lambda", "ECS Fargate", "EC2", "RDS", "Cognito", "ElastiCache", "S3", "VPC", "ALB", "Docker", "Terraform", "Git", "Linux"]
  },
  {
    title: "Frontend",
    summary: "Interactive interfaces for technical products, dashboards, and AI-assisted workflows.",
    stack: ["JavaScript", "React", "HTML", "CSS", "Tailwind CSS", "UX systems", "Visualization"]
  }
];

const projectDomains = [
  {
    title: "Agentic AI",
    projects: [
      {
        name: "Driftguard",
        tagline: "Intercepts LLM responses, runs a secondary Claude audit to detect and auto-correct hallucinated facts.",
        metric: "Hallucination detection · self-correction",
        tags: ["Python", "FastAPI", "React", "Claude"],
        href: "https://github.com/NAGANITHIN23/DriftGuard"
      },
      {
        name: "VectorRag",
        tagline: "15-phase agentic EDA pipeline with FAISS vector search, reducing hallucination rates by 94%.",
        metric: "RAG pipelines + evaluation",
        tags: ["LangChain", "FAISS", "AWS", "Python"],
        href: "https://github.com/NAGANITHIN23/Vector-RAG-Automated-Data-Analyzer"
      },
      {
        name: "Capstone Project",
        tagline: "Capstone workflow for RNA-seq batch effect correction with agent orchestration.",
        metric: "Agentic genomics pipeline",
        tags: ["LangGraph", "RNA-seq", "Python"],
        href: "https://github.com/NAGANITHIN23/Automated-Batch-Effect-Correction-Pipeline-in-Lung-Adenocarcinoma"
      },
      {
        name: "AP Agent",
        tagline: "Agentic AP pipeline for PO matching, GL classification, and journal generation.",
        metric: "Agentic finance automation",
        tags: ["Python", "SQLite", "Agents"]
      }
    ]
  },
  {
    title: "Distributed Systems",
    projects: [
      {
        name: "GoBroker",
        tagline: "Distributed message broker built with Go and concurrency primitives.",
        metric: "Systems architecture",
        tags: ["Go", "Networking", "Concurrency"],
        href: "https://github.com/NAGANITHIN23/GoBroker-Distributed-Message-Query"
      },
      {
        name: "LinkVault",
        tagline: "High-throughput link storage and retrieval service.",
        metric: "688 req/sec · P95 176ms",
        tags: ["Backend", "Redis", "PostgreSQL"],
        href: "https://github.com/NAGANITHIN23/LinkVault-ML-security-URL-shortener"
      }
    ]
  },
  {
    title: "Data Engineering",
    projects: [
      {
        name: "Higher Ed Analytics",
        tagline: "Statistical analysis of 3,312 institutions across 51 variables with regression and diversity metrics.",
        metric: "Education data · regression",
        tags: ["Python", "Tableau", "SQL"],
        href: "https://github.com/NAGANITHIN23/Statistical-Inference-on-College-Dataset"
      },
      {
        name: "Yelp PySpark",
        tagline: "Large-scale review data processing and analysis.",
        metric: "Distributed analytics",
        tags: ["PySpark", "Data", "NLP"]
      }
    ]
  },
  {
    title: "ML/DL",
    projects: [
      {
        name: "TFT Solar Forecasting",
        tagline: "Temporal Fusion Transformer exploration for solar prediction.",
        metric: "Time series modeling",
        tags: ["TFT", "PyTorch", "Forecasting"],
        href: "https://github.com/NAGANITHIN23/Forecasting-using-Temporal-fusion-transformers"
      },
      {
        name: "DDPM Stock Reconstruction",
        tagline: "Diffusion-based reconstruction experiments on stock data.",
        metric: "Generative modeling",
        tags: ["DDPM", "PyTorch", "Diffusion"],
        href: "https://github.com/NAGANITHIN23/Diffusion-model-on-financial-markets"
      },
      {
        name: "Crop Yield Prediction",
        tagline: "Published ACCAI 2024 research on maximizing crop yield.",
        metric: "Conference publication",
        tags: ["ML", "Forecasting", "ACCAI 2024"],
        href: "https://github.com/NAGANITHIN23/A-Novel-Lightweight-Low-Complexity-Remote-Sensing-Image-Classification-Deep-Active-Learning"
      }
    ]
  },
  {
    title: "Publication",
    projects: [
      {
        name: "Maximizing Crop Yield",
        tagline: "ACCAI 2024 research using machine learning to model and improve crop yield outcomes.",
        metric: "DOI: 10.1109/ACCAI61061.2024.10601735",
        tags: ["Publication", "ACCAI 2024", "ML"],
        href: "https://doi.org/10.1109/ACCAI61061.2024.10601735",
        icon: "external-link",
        variant: "publication"
      }
    ]
  }
];

const timeline = [
  {
    date: "Machine Learning",
    title: "Code Clause",
    body: "ML intern experience building multi-modal prediction systems with real-time FastAPI inference."
  },
  {
    date: "Teaching",
    title: "GSA/TA @ ASU",
    body: "GSA for CSE 475, CSE 478, and CSE 463, plus Summer TA for CSE 475, supporting coursework, students, and applied computer science instruction."
  },
  {
    date: "Software Engineering",
    title: "Variable AI",
    body: "SDE intern experience across backend engineering, product-oriented implementation, and applied AI workflows."
  },
  {
    date: "May 2026",
    title: "New Grad Search",
    body: "Seeking SDE, AI Engineer, and ML Engineering roles with room for systems work and applied AI."
  }
];

const state = {
  skillIndex: 0,
  domainIndex: 0,
  timelineIndex: 0,
  wheelLock: false
};

const shell = document.querySelector(".snap-shell");
const panels = [...document.querySelectorAll(".panel")];
const railLinks = [...document.querySelectorAll(".site-rail a")];

function initCursor() {
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");

  if (!dot || !ring || window.matchMedia("(pointer: coarse)").matches) return;

  let ringX = 0;
  let ringY = 0;
  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    document.body.classList.add("cursor-ready");
  });

  function animate() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animate);
  }

  animate();

  document.addEventListener("mouseover", (event) => {
    if (event.target.closest("a, button, input, [data-cursor='link']")) {
      document.body.classList.add("cursor-link");
    }
  });

  document.addEventListener("mouseout", (event) => {
    if (event.target.closest("a, button, input, [data-cursor='link']")) {
      document.body.classList.remove("cursor-link");
    }
  });
}

function initObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const index = Number(entry.target.dataset.section);
        entry.target.classList.add("visible");
        railLinks.forEach((link, linkIndex) => link.classList.toggle("active", linkIndex === index));
        document.documentElement.style.setProperty("--active-section", index);
      });
    },
    { root: shell, threshold: 0.62 }
  );

  panels.forEach((panel) => observer.observe(panel));
}

function renderSkills() {
  const tabs = document.querySelector(".skill-tabs");
  const copy = document.querySelector(".skill-copy");
  if (!tabs || !copy) return;

  tabs.innerHTML = skills
    .map(
      (skill, index) =>
        `<button type="button" role="tab" aria-selected="${index === state.skillIndex}" class="${index === state.skillIndex ? "active" : ""}" data-skill="${index}">${skill.title}</button>`
    )
    .join("");

  const active = skills[state.skillIndex];
  copy.querySelector(".skill-index").textContent = `${String(state.skillIndex + 1).padStart(2, "0")} / ${String(skills.length).padStart(2, "0")}`;
  copy.querySelector("h3").textContent = active.title;
  copy.querySelector("p:not(.skill-index)").textContent = active.summary;
  copy.querySelector("ul").innerHTML = active.stack.map((item) => `<li>${item}</li>`).join("");

  tabs.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.skillIndex = Number(button.dataset.skill);
      renderSkills();
    });
  });
}

function githubIcon() {
  return `
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M8 0C3.58 0 0 3.67 0 8.19c0 3.62 2.29 6.69 5.47 7.78.4.08.55-.18.55-.4v-1.4c-2.23.49-2.7-1.1-2.7-1.1-.36-.95-.89-1.2-.89-1.2-.73-.51.06-.5.06-.5.8.06 1.23.85 1.23.85.72 1.26 1.88.9 2.34.69.07-.53.28-.9.51-1.1-1.78-.21-3.64-.91-3.64-4.05 0-.9.31-1.63.82-2.2-.08-.21-.36-1.04.08-2.17 0 0 .67-.22 2.2.84A7.43 7.43 0 0 1 8 3.96c.68 0 1.36.09 2 .27 1.52-1.06 2.19-.84 2.19-.84.44 1.13.16 1.96.08 2.17.51.57.82 1.3.82 2.2 0 3.15-1.87 3.84-3.65 4.04.29.26.54.76.54 1.53v2.27c0 .22.14.48.55.4A8.12 8.12 0 0 0 16 8.19C16 3.67 12.42 0 8 0Z" />
    </svg>
  `;
}

function externalLinkIcon() {
  return `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  `;
}

function projectLinkIcon(project) {
  return project.variant === "publication" ? externalLinkIcon() : githubIcon();
}

function renderProjects() {
  const domains = document.querySelector(".domain-list");
  const title = document.querySelector(".project-heading h2");
  const count = document.querySelector(".project-count");
  const cards = document.querySelector(".project-cards");
  if (!domains || !title || !count || !cards) return;

  domains.innerHTML = projectDomains
    .map(
      (domain, index) =>
        `<button type="button" role="tab" aria-selected="${index === state.domainIndex}" class="${index === state.domainIndex ? "active" : ""}" data-domain="${index}">${domain.title}</button>`
    )
    .join("");

  const active = projectDomains[state.domainIndex];
  title.textContent = active.title;
  count.textContent = `${active.projects.length} selected ${active.projects.length === 1 ? "work" : "works"}`;
  cards.innerHTML = active.projects
    .map(
      (project, index) => `
        <article class="project-card ${project.variant || ""}" style="animation-delay: ${index * 70}ms">
          <h3>${project.name}</h3>
          <p>${project.tagline}</p>
          <span class="metric">${project.metric}</span>
          <div class="card-footer">
            ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            <a class="github-link" href="${project.href || "https://github.com/NAGANITHIN23"}" target="_blank" rel="noreferrer" aria-label="${project.name} link" data-cursor="link">
              ${projectLinkIcon(project)}
            </a>
          </div>
        </article>
      `
    )
    .join("");

  domains.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.domainIndex = Number(button.dataset.domain);
      renderProjects();
    });
  });

  if (window.lucide) window.lucide.createIcons();
}

function renderTimeline() {
  const track = document.querySelector(".timeline-track");
  if (!track) return;

  track.innerHTML = timeline
    .map(
      (item, index) => `
        <article class="timeline-node ${index === state.timelineIndex ? "active" : ""}">
          <span>${item.date}</span>
          <h3>${item.title}</h3>
          <p>${item.body}</p>
        </article>
      `
    )
    .join("");
}

function sectionIsActive(selector) {
  const section = document.querySelector(selector);
  if (!section) return false;
  const rect = section.getBoundingClientRect();
  return rect.top < window.innerHeight * 0.32 && rect.bottom > window.innerHeight * 0.68;
}

function nudgeInteractiveSections(event) {
  if (Math.abs(event.deltaY) < 18 || state.wheelLock || window.matchMedia("(max-width: 900px)").matches) return;

  const direction = event.deltaY > 0 ? 1 : -1;
  let handled = false;

  if (sectionIsActive("#skills")) {
    const next = Math.max(0, Math.min(skills.length - 1, state.skillIndex + direction));
    handled = next !== state.skillIndex;
    state.skillIndex = next;
    renderSkills();
  } else if (sectionIsActive("#projects")) {
    const next = Math.max(0, Math.min(projectDomains.length - 1, state.domainIndex + direction));
    handled = next !== state.domainIndex;
    state.domainIndex = next;
    renderProjects();
  } else if (sectionIsActive("#experience")) {
    const next = Math.max(0, Math.min(timeline.length - 1, state.timelineIndex + direction));
    handled = next !== state.timelineIndex;
    state.timelineIndex = next;
    renderTimeline();
  }

  if (handled) {
    event.preventDefault();
    state.wheelLock = true;
    window.setTimeout(() => {
      state.wheelLock = false;
    }, 520);
  }
}

function initParticles() {
  const canvas = document.querySelector(".particle-field");
  if (!canvas) return;
  const hero = canvas.closest(".hero-panel");
  const context = canvas.getContext("2d");
  const chars = ["∑", "∫", "∂", "π", "λ", "μ", "σ", "R²", "β", "∇", "f(x)", "P(A)", "0", "1"];
  let width = 0;
  let height = 0;
  let points = [];
  const mouse = { x: 0, y: 0, active: false, pulse: 0 };

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    width = canvas.offsetWidth;
    height = canvas.offsetHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    points = Array.from({ length: Math.floor(width / 28) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      baseX: Math.random() * width,
      baseY: Math.random() * height,
      vx: 0,
      vy: 0,
      phase: Math.random() * Math.PI * 2,
      speed: 0.12 + Math.random() * 0.28,
      char: chars[Math.floor(Math.random() * chars.length)],
      alpha: 0.12 + Math.random() * 0.28
    }));
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    context.lineWidth = 1;
    context.font = "12px IBM Plex Mono, monospace";
    points.forEach((point) => {
      point.phase += point.speed * 0.012;
      const targetX = point.baseX + Math.cos(point.phase) * 18;
      const targetY = point.baseY + Math.sin(point.phase * 1.35) * 24;

      point.vx += (targetX - point.x) * 0.004;
      point.vy += (targetY - point.y) * 0.004;

      if (mouse.active) {
        const dx = point.x - mouse.x;
        const dy = point.y - mouse.y;
        const distance = Math.hypot(dx, dy) || 1;
        const radius = 190 + mouse.pulse;
        if (distance < radius) {
          const force = (radius - distance) / radius;
          point.vx += (dx / distance) * force * 1.8;
          point.vy += (dy / distance) * force * 1.8;
        }
      }

      point.vx *= 0.92;
      point.vy *= 0.92;
      point.x += point.vx;
      point.y += point.vy;

      context.fillStyle = `rgba(243, 240, 232, ${point.alpha})`;
      context.fillText(point.char, point.x, point.y);
    });

    for (let i = 0; i < points.length; i += 1) {
      for (let j = i + 1; j < points.length; j += 1) {
        const a = points[i];
        const b = points[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance < 115) {
          const opacity = (1 - distance / 115) * 0.12;
          context.strokeStyle = `rgba(201, 169, 110, ${opacity})`;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }
    }

    if (mouse.active) {
      context.strokeStyle = "rgba(201, 169, 110, 0.22)";
      context.beginPath();
      context.arc(mouse.x, mouse.y, 78 + mouse.pulse * 0.1, 0, Math.PI * 2);
      context.stroke();
      mouse.pulse *= 0.9;
    }

    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
  const interactiveTarget = hero || canvas;
  interactiveTarget.addEventListener("pointermove", (event) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = event.clientX - rect.left;
    mouse.y = event.clientY - rect.top;
    mouse.active = true;
  });
  interactiveTarget.addEventListener("pointerleave", () => {
    mouse.active = false;
  });
  interactiveTarget.addEventListener("pointerdown", () => {
    mouse.pulse = 220;
  });
}

window.addEventListener("DOMContentLoaded", () => {
  initCursor();
  initObserver();
  renderSkills();
  renderProjects();
  renderTimeline();
  initParticles();
  shell.addEventListener("wheel", nudgeInteractiveSections, { passive: false });

  if (window.lucide) window.lucide.createIcons();
  window.addEventListener("load", () => {
    if (window.lucide) window.lucide.createIcons();
  });
});
