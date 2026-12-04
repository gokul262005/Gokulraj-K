const SKILLS = [
  { name: 'C', category: 'programming', icon: 'terminal', note: 'Procedural programming, pointers, memory basics, and structured logic.' },
  { name: 'C++', category: 'programming', icon: 'code-2', note: 'Object-oriented programming concepts, classes, and problem-solving.' },
  { name: 'Java', category: 'programming', icon: 'coffee', note: 'Object-oriented application logic and core Java fundamentals.' },
  { name: 'Python', category: 'programming', icon: 'file-code-2', note: 'Clean scripting, text processing, and analytical project development.' },
  { name: 'HTML', category: 'web', icon: 'layout', note: 'Semantic page structure, accessible forms, and clean document markup.' },
  { name: 'CSS', category: 'web', icon: 'palette', note: 'Responsive layouts, typography styling, and modern UI presentation.' }
];

const PROJECTS = [
  {
    id: 'sentiment-analysis',
    title: 'Sentiment Analysis',
    type: 'Academic / Personal Project',
    summary: 'A text-classification project focused on analyzing written text to identify underlying positive, negative, or neutral sentiment.',
    points: [
      'Applied programming logic and text preprocessing concepts to clean and evaluate input text.',
      'Structured the workflow to categorize sentiment polarity clearly and consistently.',
      'Strengthened practical problem-solving and analytical thinking skills.'
    ],
    tags: ['Python', 'Text Processing', 'Problem Solving']
  },
  {
    id: 'silver-kdm',
    title: 'Silver KDM Calculator',
    type: 'Academic / Personal Project',
    summary: 'A dedicated calculation utility designed to compute silver KDM purity and weight-based pricing values accurately and quickly.',
    points: [
      'Implemented clean input validation and straightforward calculation formulas to reduce manual errors.',
      'Designed an intuitive, easy-to-follow flow suitable for everyday practical use.',
      'Focused on accuracy, clarity, and responsive user interaction.'
    ],
    tags: ['Programming Logic', 'Calculation Utility', 'UI Design']
  },
  {
    id: 'trustrag',
    title: 'TrustRAG',
    type: 'Academic / Personal Project',
    summary: 'Improving Document Question Answering Using Hybrid Retrieval and Confidence-Aware Generation.',
    points: [
      'Uses hybrid retrieval to locate relevant document context more reliably.',
      'Applies confidence-aware generation to support trustworthy document question answering.',
      'Designed to improve reliability when answering questions from source documents.'
    ],
    tags: ['Python', 'Hybrid Retrieval', 'Document QA']
  }
];

const skillsGrid = document.getElementById('skills-grid');
const projectsGrid = document.getElementById('projects-grid');
const modal = document.getElementById('project-modal');
const modalType = document.getElementById('modal-type');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const modalPoints = document.getElementById('modal-points');
const modalTags = document.getElementById('modal-tags');
const modalClose = document.getElementById('modal-close');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');
let toastTimer = null;

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function renderSkills(filter = 'all') {
  const list = filter === 'all' ? SKILLS : SKILLS.filter(s => s.category === filter);
  skillsGrid.innerHTML = list.map(skill => `
    <div class="card card-lift skill-card">
      <div class="skill-head">
        <div class="icon-box icon-navy"><i data-lucide="${skill.icon}" class="icon-16"></i></div>
        <h3>${skill.name}</h3>
      </div>
      <p class="skill-note">${skill.note}</p>
    </div>
  `).join('');
  refreshIcons();
}

function renderProjects() {
  projectsGrid.innerHTML = PROJECTS.map(project => `
    <article class="card card-lift project-card">
      <div>
        <span class="badge-stone project-badge">${project.type}</span>
        <h3 class="font-serif-display project-title">${project.title}</h3>
        <p class="project-summary">${project.summary}</p>
        <div class="project-tags">
          ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
      </div>
      <div>
        <button type="button" data-project-id="${project.id}" class="project-btn open-project-btn">
          <span>View Project Overview</span>
          <i data-lucide="arrow-up-right" class="icon-16"></i>
        </button>
      </div>
    </article>
  `).join('');
  refreshIcons();
}

document.getElementById('skill-filters').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
  renderSkills(btn.dataset.filter);
});

function openProjectModal(projectId) {
  const project = PROJECTS.find(p => p.id === projectId);
  if (!project) return;
  modalType.textContent = project.type;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.summary;
  modalPoints.innerHTML = project.points.map(pt => `<li>${pt}</li>`).join('');
  modalTags.innerHTML = project.tags.map(t => `<span class="tag">${t}</span>`).join('');
  modal.classList.add('open');
  refreshIcons();
}

function closeProjectModal() {
  modal.classList.remove('open');
}

projectsGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.open-project-btn');
  if (btn) openProjectModal(btn.dataset.projectId);
});
modalClose.addEventListener('click', closeProjectModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeProjectModal();
});

document.getElementById('print-btn').addEventListener('click', () => window.print());

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

function showToast(msg) {
  toastMessage.textContent = msg;
  toast.classList.add('open');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('open'), 4000);
}

document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('recruiter-name').value.trim();
  const email = document.getElementById('recruiter-email').value.trim();
  const message = document.getElementById('recruiter-message').value.trim();
  if (!name || !email || !message) return;
  showToast(`Thank you, ${name}. Your interview inquiry is ready.`);
  e.target.reset();
});

const revealSections = document.querySelectorAll('.reveal-section');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealSections.forEach(sec => observer.observe(sec));
} else {
  revealSections.forEach(sec => sec.classList.add('is-visible'));
}

const navLinks = document.querySelectorAll('.nav-link');
const backToTopBtn = document.getElementById('back-to-top-btn');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  backToTopBtn.classList.toggle('open', scrollY > 360);
  let currentId = '';
  revealSections.forEach(sec => {
    if (scrollY >= sec.offsetTop - 120) currentId = sec.getAttribute('id');
  });
  navLinks.forEach(link => link.classList.toggle('nav-link-active', link.getAttribute('href') === '#' + currentId));
}, { passive: true });
backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

renderSkills('all');
renderProjects();
refreshIcons();
