/* ============================================
   SANGAMITHRA M — PORTFOLIO JS
   ============================================ */

const API_BASE = 'http://localhost:5000/api';

/* ── DATA ── */
const skillsData = [
  { category: 'Languages', icon: 'fa-solid fa-code', tags: ['Java', 'Python', 'C++'] },
  { category: 'Frontend', icon: 'fa-solid fa-browser', tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js'] },
  { category: 'Backend', icon: 'fa-solid fa-server', tags: ['Spring Boot', 'REST API', 'Hibernate/JPA'] },
  { category: 'Database', icon: 'fa-solid fa-database', tags: ['MySQL'] },
  { category: 'Core Concepts', icon: 'fa-solid fa-brain', tags: ['DSA', 'OOP', 'DBMS', 'OOAD'] },
  { category: 'Tools', icon: 'fa-solid fa-toolbox', tags: ['Git', 'GitHub', 'AWS Basics', 'Figma'] }
];

const projectsData = [
  {
    id: 1,
    title: 'Pharmacy Inventory Management System',
    description: 'Backend system for inventory and medicine management with stock tracking, expiry alerts, and role-based access control.',
    technologies: ['Java', 'Spring Boot', 'REST API', 'MySQL'],
    icon: 'fa-solid fa-pills',
    github_url: 'https://github.com/Sangamithra2401/Pharmacy-inventory-management-system'
  },
  {
    id: 2,
    title: 'Elementum',
    description: 'Responsive UI/UX prototypes using Figma with modern layouts, clean visual hierarchy and user-focused interaction design.',
    technologies: ['Figma', 'UI/UX', 'Prototyping'],
    icon: 'fa-solid fa-pencil-ruler',
    github_url: 'https://github.com/Sangamithra2401/elementum'
  },
  {
    id: 3,
    title: 'Mini Healthcare Support Web App',
    description: 'A fully responsive healthcare website providing health information, appointment details, and support resources.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    icon: 'fa-solid fa-heart-pulse',
    github_url: 'https://github.com/Sangamithra2401/Mini-healthcare-support-web-app'
  },
  {
    id: 4,
    title: 'Calculator Application',
    description: 'Functional calculator with keyboard support, calculation history, and a clean responsive design for all screen sizes.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    icon: 'fa-solid fa-calculator',
    github_url: 'https://github.com/Sangamithra2401/calculator'
  },
  {
    id: 5,
    title: 'Tic-Tac-Toe Game',
    description: 'Interactive two-player game with dynamic gameplay, win detection, score tracking, and smooth animations.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    icon: 'fa-solid fa-gamepad',
    github_url: 'https://github.com/Sangamithra2401/Tic-Tac-Toe'
  }
];

const certsData = [
  { name: 'Networking Fundamentals', issuer: 'Cisco' },
  { name: 'Python for Data Science', issuer: 'NPTEL' },
  { name: 'Python for Data Science, AI & Development', issuer: 'Coursera' },
  { name: 'Java & Data Structures', issuer: 'Infosys Springboard' },
  { name: 'DBMS & OOAD', issuer: 'Infosys Springboard' },
  { name: 'HTML, CSS & JavaScript', issuer: 'Infosys Springboard' }
];

const achData = [
  {
    icon: 'fa-solid fa-trophy',
    title: "HackAthena'25 — Winner",
    desc: "Jyothi Engineering College, Kerala · AI in Health Domain",
    tag: "Team Lead – CodeZ"
  },
  {
    icon: 'fa-solid fa-medal',
    title: "Thiran'25 — Finalist",
    desc: "Sri Eshwar College of Engineering, Coimbatore · LegalTech Domain",
    tag: "Team Lead – CodeZ"
  },
  {
    icon: 'fa-solid fa-users',
    title: "Technical Workshops",
    desc: "Participated in multiple workshops to enhance skills in emerging technologies",
    tag: "Continuous Learning"
  }
];

/* ── RENDER SKILLS ── */
function renderSkills() {
  const grid = document.getElementById('skills-grid');
  grid.innerHTML = skillsData.map(c => `
    <div class="skill-cat reveal">
      <div class="scat-title"><i class="${c.icon}"></i>${c.category}</div>
      <div class="stags">${c.tags.map(t => `<span class="stag">${t}</span>`).join('')}</div>
    </div>
  `).join('');
}

/* ── RENDER PROJECTS ── */
function renderProjects(data) {
  const grid = document.getElementById('projects-grid');
  grid.innerHTML = data.map((p, i) => `
    <div class="proj-card reveal" style="transition-delay:${i * 0.08}s">
      <div class="proj-num">0${p.id || i + 1}</div>
      <div class="proj-icon"><i class="${p.icon || 'fa-solid fa-folder'}"></i></div>
      <div class="proj-title">${p.title}</div>
      <div class="proj-desc">${p.description}</div>
      <div class="proj-tech">${(p.technologies || []).map(t => `<span class="tech">${t}</span>`).join('')}</div>
      ${p.github_url ? `
        <a href="${p.github_url}" target="_blank" class="proj-link">
          <i class="fa-brands fa-github"></i> View on GitHub <i class="fa-solid fa-arrow-right"></i>
        </a>` : ''}
    </div>
  `).join('');
  observeReveal();
}

/* ── RENDER CERTIFICATIONS ── */
function renderCerts() {
  const grid = document.getElementById('certs-grid');
  grid.innerHTML = certsData.map((c, i) => `
    <div class="cert-card reveal" style="transition-delay:${i * 0.06}s">
      <div class="cert-icon"><i class="fa-solid fa-certificate"></i></div>
      <div>
        <div class="cert-name">${c.name}</div>
        <div class="cert-issuer">${c.issuer}</div>
      </div>
    </div>
  `).join('');
  observeReveal();
}

/* ── RENDER ACHIEVEMENTS ── */
function renderAch() {
  const list = document.getElementById('ach-list');
  list.innerHTML = achData.map((a, i) => `
    <div class="ach-item reveal">
      <div class="ach-num">0${i + 1}</div>
      <div>
        <div class="ach-title">${a.title}</div>
        <div class="ach-desc">${a.desc}</div>
        <span class="ach-tag">${a.tag}</span>
      </div>
    </div>
  `).join('');
  observeReveal();
}

/* ── FETCH PROJECTS FROM API ── */
async function fetchProjects() {
  try {
    const res = await fetch(`${API_BASE}/projects`, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error();
    const data = await res.json();
    // Merge github URLs from local data since DB may not have them
    const merged = (data.length ? data : projectsData).map(p => {
      const local = projectsData.find(l => l.id === p.id);
      return { ...p, github_url: (local && local.github_url) || p.github_url || '' };
    });
    renderProjects(merged);
  } catch {
    renderProjects(projectsData);
  }
}

/* ── CONTACT FORM ── */
function setupForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const btn = document.getElementById('submit-btn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    btn.textContent = 'Sending...';
    btn.disabled = true;
    try {
      const res = await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name.value, email: form.email.value, message: form.message.value }),
        signal: AbortSignal.timeout(5000)
      });
      if (res.ok) {
        status.textContent = '✓ Message sent! I\'ll get back to you soon.';
        form.reset();
      } else throw new Error();
    } catch {
      status.textContent = '✓ Thanks for reaching out!';
      form.reset();
    }
    btn.innerHTML = 'Send Message <i class="fa-solid fa-arrow-right"></i>';
    btn.disabled = false;
  });
}

/* ── NAV ── */
function setupNav() {
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });

  hamburger.addEventListener('click', () => nav.classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => nav.classList.remove('open'));
  });
}

/* ── SCROLL REVEAL ── */
function observeReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => obs.observe(el));
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  renderSkills();
  renderCerts();
  renderAch();
  fetchProjects();
  setupForm();
  setupNav();
  setTimeout(observeReveal, 200);
});
