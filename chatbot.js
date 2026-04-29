const portfolioProfile = {
  name: "Naga Nitin Narra",
  education: "MS Data Science & Engineering, Arizona State University, GPA 3.93, graduating May 2026",
  publication: "Published researcher: Maximizing Crop Yield at ACCAI 2024, DOI: 10.1109/ACCAI61061.2024.10601735",
  experience: "SDE Intern at Variable AI; ML Intern at Code Clause",
  projects: [
    "Driftguard",
    "VectorRag",
    "AP Agent",
    "Higher Ed Analytics",
    "LinkVault with 688 req/sec and P95 176ms",
    "GoBroker distributed Go broker",
    "Capstone Project using LangGraph and RNA-seq batch effect correction"
  ],
  skills: ["Python", "Go", "C/C++", "SQL (PostgreSQL / NoSQL)", "JavaScript", "Bash", "FastAPI", "LangChain", "LangGraph", "Transformers", "Diffusion", "AWS", "Docker", "Terraform", "Tailwind CSS", "PostgreSQL", "Redis", "PyTorch"],
  roles: "New grad SDE, AI Engineer, and ML Engineering roles",
  contact: "naganitin23@gmail.com | github.com/NAGANITHIN23 | linkedin.com/in/naga-nitin-narra-203a29260"
};

const chatSystemPrompt = `You are a helpful assistant embedded in Naga Nitin Narra's personal portfolio website.
Answer questions about Naga Nitin concisely and accurately. You know the following about him:

- ${portfolioProfile.education}
- ${portfolioProfile.publication}
- ${portfolioProfile.experience}
- Projects: ${portfolioProfile.projects.join(", ")}
- Skills: ${portfolioProfile.skills.join(", ")}
- Actively seeking new grad roles: ${portfolioProfile.roles}
- Contact: ${portfolioProfile.contact}

Keep answers short, professional, and friendly. If asked something you don't know, say "I don't have that info - feel free to reach out to Nitin directly."`;

const cannedResponses = [
  {
    test: /(gpa|grade|asu|education|graduate|graduation|degree)/i,
    answer: "Naga Nitin is pursuing an MS in Data Science & Engineering at Arizona State University with a 3.93 GPA, graduating in May 2026."
  },
  {
    test: /(project|built|portfolio|work)/i,
    answer:
      "Naga Nitin has built Driftguard for LLM hallucination detection, VectorRag for agentic EDA with FAISS, AP Agent, Higher Ed Analytics, LinkVault, GoBroker, and a Capstone Project for RNA-seq batch effect correction."
  },
  {
    test: /(skill|stack|technology|tech|language)/i,
    answer:
      "His stack includes Python, Go, C/C++, SQL, JavaScript, Bash, FastAPI, LangChain, LangGraph, Transformers, Diffusion, AWS, Docker, Terraform, Tailwind CSS, PostgreSQL, Redis, and PyTorch."
  },
  {
    test: /(publication|paper|research|accai|crop|yield)/i,
    answer:
      "Naga Nitin published Maximizing Crop Yield at ACCAI 2024. DOI: 10.1109/ACCAI61061.2024.10601735."
  },
  {
    test: /(experience|intern|variable|code clause|codeclause|gsa|ta|teaching)/i,
    answer:
      "Naga Nitin was an ML Intern at Code Clause, a GSA/TA at ASU for CSE 475, 478, and 463, and an SDE Intern at Variable AI."
  },
  {
    test: /(open|role|job|hiring|available|new grad)/i,
    answer: "Yes. Naga Nitin is actively seeking new grad SDE, AI Engineer, and ML Engineering roles."
  },
  {
    test: /(contact|email|github|linkedin|reach)/i,
    answer:
      "You can reach Naga Nitin at naganitin23@gmail.com, GitHub at github.com/NAGANITHIN23, or LinkedIn at linkedin.com/in/naga-nitin-narra-203a29260."
  }
];

function localPortfolioAnswer(message) {
  const match = cannedResponses.find((entry) => entry.test.test(message));
  if (match) return match.answer;
  return "I don't have that info - feel free to reach out to Nitin directly.";
}

async function askRemoteAssistant(message, history) {
  const endpoint = window.PORTFOLIO_CHAT_ENDPOINT;
  if (!endpoint) return null;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system: chatSystemPrompt,
      message,
      history
    })
  });

  if (!response.ok) throw new Error(`Chat endpoint returned ${response.status}`);
  const data = await response.json();
  return data.reply || data.content || null;
}

window.addEventListener("DOMContentLoaded", () => {
  const root = document.querySelector(".chatbot");
  const toggle = document.querySelector(".chat-toggle");
  const close = document.querySelector(".chat-close");
  const windowEl = document.querySelector(".chat-window");
  const log = document.querySelector(".chat-log");
  const form = document.querySelector(".chat-form");
  const input = form?.querySelector("input");
  const history = [];

  if (!root || !toggle || !close || !windowEl || !log || !form || !input) return;

  function setOpen(isOpen) {
    root.classList.toggle("open", isOpen);
    windowEl.setAttribute("aria-hidden", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close chat" : "Open chat");
    if (isOpen) input.focus();
  }

  function appendMessage(role, text) {
    const message = document.createElement("div");
    message.className = `message ${role}`;
    message.textContent = text;
    log.appendChild(message);
    log.scrollTop = log.scrollHeight;
  }

  toggle.addEventListener("click", () => setOpen(!root.classList.contains("open")));
  close.addEventListener("click", () => setOpen(false));

  appendMessage("bot", "Hi, I can answer concise questions about Naga Nitin's background, projects, research, and availability.");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    input.value = "";
    appendMessage("user", text);
    history.push({ role: "user", content: text });

    try {
      const remote = await askRemoteAssistant(text, history);
      const reply = remote || localPortfolioAnswer(text);
      appendMessage("bot", reply);
      history.push({ role: "assistant", content: reply });
    } catch (error) {
      const reply = localPortfolioAnswer(text);
      appendMessage("bot", reply);
      history.push({ role: "assistant", content: reply });
    }
  });
});
