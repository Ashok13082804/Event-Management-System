/* ============================================================
   TechConnect – Technical Event Discovery Platform
   Complete JavaScript Application
   ============================================================ */

'use strict';

// ────────────────────────────────────────────────────────────────
// 1. EVENT DATABASE (12 events with rich metadata)
// ────────────────────────────────────────────────────────────────
const EVENTS = [
  {
    id: 1,
    eventName: 'AI Innovation Hackathon',
    date: '2026-08-25',
    startTime: '09:00',
    endTime: '21:00',
    category: 'Hackathon',
    description: 'Build innovative AI solutions for real-world problems and compete with other student teams. Work in teams of 2-4 to create prototypes using machine learning, NLP, and computer vision.',
    skills: ['Python', 'AI/ML', 'Data Science'],
    difficulty: 'Advanced',
    popularity: 95,
    venue: 'Innovation Lab, Block A',
    icon: '🤖',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
    catClass: 'cat-hackathon'
  },
  {
    id: 2,
    eventName: 'Web Development Bootcamp',
    date: '2026-08-28',
    startTime: '10:00',
    endTime: '17:00',
    category: 'Workshop',
    description: 'Learn modern HTML, CSS, JavaScript and responsive web development through hands-on activities. Build and deploy a complete project by the end of the session.',
    skills: ['JavaScript', 'Web Development', 'UI/UX'],
    difficulty: 'Beginner',
    popularity: 88,
    venue: 'Computer Lab 3, Block B',
    icon: '🌐',
    gradient: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
    catClass: 'cat-workshop'
  },
  {
    id: 3,
    eventName: 'Code Sprint Challenge',
    date: '2026-09-02',
    startTime: '14:00',
    endTime: '18:00',
    category: 'Coding',
    description: 'Solve programming challenges and demonstrate your problem-solving and coding skills. Compete against the clock in three intense rounds of increasing difficulty.',
    skills: ['C++', 'Java', 'Python'],
    difficulty: 'Intermediate',
    popularity: 82,
    venue: 'Auditorium, Block C',
    icon: '⚡',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    catClass: 'cat-coding'
  },
  {
    id: 4,
    eventName: 'Cyber Security Awareness Workshop',
    date: '2026-09-05',
    startTime: '10:00',
    endTime: '16:00',
    category: 'Cyber Security',
    description: 'Explore cybersecurity concepts, common threats, secure practices and ethical security techniques. Hands-on labs with penetration testing tools and threat analysis.',
    skills: ['Cybersecurity', 'Python', 'Cloud'],
    difficulty: 'Intermediate',
    popularity: 79,
    venue: 'Security Lab, Block D',
    icon: '🔒',
    gradient: 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)',
    catClass: 'cat-cyber'
  },
  {
    id: 5,
    eventName: 'Data Science Symposium',
    date: '2026-09-10',
    startTime: '09:30',
    endTime: '17:30',
    category: 'Data Science',
    description: 'Learn about data analytics, machine learning and emerging trends in data science. Featuring keynote speakers from top tech companies and interactive workshops.',
    skills: ['Python', 'Data Science', 'AI/ML'],
    difficulty: 'Intermediate',
    popularity: 90,
    venue: 'Conference Hall, Block A',
    icon: '📊',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    catClass: 'cat-datascience'
  },
  {
    id: 6,
    eventName: 'Robotics Innovation Expo',
    date: '2026-09-15',
    startTime: '10:00',
    endTime: '18:00',
    category: 'Robotics',
    description: 'Explore robotics projects, automation technologies and innovative student prototypes. Showcase your own robotic creations or explore cutting-edge displays.',
    skills: ['Robotics', 'IoT', 'C++'],
    difficulty: 'Advanced',
    popularity: 85,
    venue: 'Robotics Lab, Block E',
    icon: '🦾',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
    catClass: 'cat-robotics'
  },
  {
    id: 7,
    eventName: 'Cloud Computing Workshop',
    date: '2026-09-18',
    startTime: '10:00',
    endTime: '16:00',
    category: 'Cloud',
    description: 'Master cloud architecture, deployment and scaling with hands-on labs. Learn containerization with Docker, orchestration with Kubernetes, and serverless computing.',
    skills: ['Cloud', 'Python', 'JavaScript'],
    difficulty: 'Intermediate',
    popularity: 76,
    venue: 'Smart Lab, Block B',
    icon: '☁️',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
    catClass: 'cat-cloud'
  },
  {
    id: 8,
    eventName: 'Machine Learning Challenge',
    date: '2026-09-22',
    startTime: '09:00',
    endTime: '18:00',
    category: 'AI/ML',
    description: 'Build and train ML models to solve complex classification and prediction problems. Compete on a shared leaderboard using real-world datasets.',
    skills: ['Python', 'AI/ML', 'Data Science'],
    difficulty: 'Advanced',
    popularity: 92,
    venue: 'AI Center, Block A',
    icon: '🧠',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
    catClass: 'cat-ai-ml'
  },
  {
    id: 9,
    eventName: 'IoT Innovation Challenge',
    date: '2026-09-25',
    startTime: '10:00',
    endTime: '17:00',
    category: 'IoT',
    description: 'Design and prototype IoT solutions using sensors, microcontrollers and cloud connectivity. Create smart devices that solve everyday problems.',
    skills: ['IoT', 'C++', 'Cloud'],
    difficulty: 'Intermediate',
    popularity: 73,
    venue: 'Electronics Lab, Block E',
    icon: '📡',
    gradient: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
    catClass: 'cat-iot'
  },
  {
    id: 10,
    eventName: 'UI/UX Design Sprint',
    date: '2026-09-28',
    startTime: '10:00',
    endTime: '16:00',
    category: 'UI/UX',
    description: 'Create stunning user interfaces and smooth user experiences using modern design tools. Learn Figma, design systems, prototyping, and user research methodologies.',
    skills: ['UI/UX', 'Web Development', 'JavaScript'],
    difficulty: 'Beginner',
    popularity: 81,
    venue: 'Design Studio, Block C',
    icon: '🎨',
    gradient: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
    catClass: 'cat-uiux'
  },
  {
    id: 11,
    eventName: 'Python Programming Contest',
    date: '2026-10-02',
    startTime: '14:00',
    endTime: '18:00',
    category: 'Coding',
    description: 'Test your Python skills across algorithmic challenges, data manipulation tasks, and automation puzzles. Multiple difficulty tiers for all skill levels.',
    skills: ['Python', 'Data Science'],
    difficulty: 'Beginner',
    popularity: 87,
    venue: 'Computer Lab 1, Block B',
    icon: '🐍',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
    catClass: 'cat-coding'
  },
  {
    id: 12,
    eventName: 'Blockchain Technology Seminar',
    date: '2026-10-05',
    startTime: '11:00',
    endTime: '16:00',
    category: 'Blockchain',
    description: 'Understand blockchain fundamentals, smart contracts, DApps and decentralized finance. Hands-on with Solidity and building your first smart contract.',
    skills: ['JavaScript', 'Cloud'],
    difficulty: 'Intermediate',
    popularity: 70,
    venue: 'Seminar Hall, Block D',
    icon: '🔗',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
    catClass: 'cat-blockchain'
  }
];

// ────────────────────────────────────────────────────────────────
// 2. KEYWORD RELATIONSHIPS (for smart search)
// ────────────────────────────────────────────────────────────────
const KEYWORD_MAP = {
  'ai':             ['artificial intelligence', 'machine learning', 'ml', 'deep learning', 'neural', 'ai/ml'],
  'ml':             ['machine learning', 'ai', 'artificial intelligence', 'deep learning', 'ai/ml'],
  'machine learning': ['ai', 'ml', 'deep learning', 'neural network', 'ai/ml', 'data science'],
  'deep learning':  ['ai', 'ml', 'machine learning', 'neural network'],
  'python':         ['programming', 'coding', 'scripting', 'data science'],
  'javascript':     ['js', 'web', 'frontend', 'web development', 'node'],
  'js':             ['javascript', 'web', 'frontend'],
  'web':            ['html', 'css', 'javascript', 'frontend', 'web development', 'responsive'],
  'frontend':       ['web', 'html', 'css', 'javascript', 'ui', 'ux', 'web development'],
  'cyber':          ['security', 'hacking', 'ethical', 'penetration', 'cybersecurity'],
  'security':       ['cyber', 'cybersecurity', 'ethical hacking', 'penetration testing'],
  'data':           ['data science', 'analytics', 'ml', 'big data', 'visualization'],
  'data science':   ['data', 'analytics', 'ml', 'machine learning', 'python', 'statistics'],
  'robot':          ['robotics', 'automation', 'iot', 'hardware', 'embedded'],
  'robotics':       ['robot', 'automation', 'iot', 'hardware', 'embedded'],
  'cloud':          ['aws', 'azure', 'gcp', 'devops', 'docker', 'kubernetes', 'serverless'],
  'iot':            ['internet of things', 'sensors', 'embedded', 'robotics', 'smart devices'],
  'ui':             ['ux', 'design', 'user interface', 'figma', 'ui/ux'],
  'ux':             ['ui', 'design', 'user experience', 'ui/ux'],
  'design':         ['ui', 'ux', 'figma', 'prototype', 'ui/ux'],
  'blockchain':     ['crypto', 'smart contract', 'decentralized', 'solidity', 'web3'],
  'hack':           ['hackathon', 'coding', 'competition'],
  'hackathon':      ['hack', 'competition', 'coding', 'innovation'],
  'code':           ['coding', 'programming', 'algorithm', 'competitive'],
  'coding':         ['code', 'programming', 'algorithm', 'competitive']
};

// Available skills and interests for the profile form
const AVAILABLE_SKILLS = [
  'Python', 'Java', 'C++', 'JavaScript', 'AI/ML', 'Data Science',
  'Web Development', 'Cybersecurity', 'Cloud', 'Robotics', 'IoT', 'UI/UX'
];

const AVAILABLE_INTERESTS = [
  'Hackathon', 'Workshop', 'Coding', 'Cyber Security', 'Data Science',
  'Robotics', 'Cloud', 'AI/ML', 'IoT', 'UI/UX', 'Blockchain'
];

// ────────────────────────────────────────────────────────────────
// 3. LOCAL STORAGE KEYS
// ────────────────────────────────────────────────────────────────
const LS_KEYS = {
  PROFILE:      'techconnect_studentProfile',
  REGISTRATIONS:'techconnect_registrations',
  THEME:        'techconnect_themePreference',
  SEARCH_HISTORY:'techconnect_searchHistory'
};

// ────────────────────────────────────────────────────────────────
// 4. APP STATE
// ────────────────────────────────────────────────────────────────
const AppState = {
  currentSearch: '',
  currentCategory: 'All',
  currentSort: 'relevance',
  profile: null,
  registrations: [],
  recommendations: []
};

// ────────────────────────────────────────────────────────────────
// 5. INITIALIZATION
// ────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadProfile();
  loadRegistrations();
  renderEvents();
  generateRecommendations();
  renderRecommendations();
  updateDashboard();
  renderRegistrations();
  renderAnalytics();
  initScrollAnimations();
  initNavbar();
  initSearchAndFilter();
  initProfileForm();
  initRegistrationForm();
  initAssistant();
  populateEventDropdown();
  initBackToTop();

  // Welcome message in assistant
  addAssistantMessage('bot', '👋 Welcome to TechConnect Assistant! I can help you discover events, check recommendations, and manage registrations. Try asking me something!');
});

// ────────────────────────────────────────────────────────────────
// 6. THEME (DARK MODE)
// ────────────────────────────────────────────────────────────────

/** Initialize theme from Local Storage or system preference */
function initTheme() {
  const saved = localStorage.getItem(LS_KEYS.THEME);
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
  } else {
    // Respect system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
  }
  updateThemeIcon();

  document.getElementById('themeToggle').addEventListener('click', toggleDarkMode);
}

/** Toggle between light and dark themes */
function toggleDarkMode() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(LS_KEYS.THEME, next);
  updateThemeIcon();
}

/** Update the theme toggle button icon */
function updateThemeIcon() {
  const btn = document.getElementById('themeToggle');
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  btn.innerHTML = isDark ? '☀️' : '🌙';
  btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

// ────────────────────────────────────────────────────────────────
// 7. NAVBAR
// ────────────────────────────────────────────────────────────────
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.getElementById('navHamburger');
  const mobileMenu = document.getElementById('navMobile');

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close mobile menu when a link is clicked
  mobileMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  // Active link highlighting
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const links = document.querySelectorAll(`.nav-link[href="#${id}"]`);
      links.forEach(l => {
        if (scrollY >= top && scrollY < top + height) {
          l.classList.add('active');
        } else {
          l.classList.remove('active');
        }
      });
    });
  });
}

// ────────────────────────────────────────────────────────────────
// 8. RENDER EVENTS
// ────────────────────────────────────────────────────────────────

/** Main function to render event cards based on current search/filter/sort */
function renderEvents() {
  const grid = document.getElementById('eventsGrid');
  let filtered = getFilteredEvents();
  filtered = sortEvents(filtered);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results fade-in visible">
        <div class="no-results-icon">🔍</div>
        <h3>No events found</h3>
        <p>Try another search term or category.</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(event => createEventCard(event)).join('');

  // Reattach "Register Now" buttons
  grid.querySelectorAll('.btn-register').forEach(btn => {
    btn.addEventListener('click', () => {
      const eventId = parseInt(btn.dataset.eventId);
      openRegistrationFor(eventId);
    });
  });
}

/** Build the HTML for a single event card */
function createEventCard(event) {
  const matchScore = AppState.profile ? calculateMatchScore(event) : null;
  const diffDots = getDifficultyDots(event.difficulty);
  const formattedDate = formatDate(event.date);

  let matchBadge = '';
  if (matchScore !== null) {
    const { cls, label } = getMatchLabel(matchScore);
    matchBadge = `<div class="event-card-match ${cls}">⚡ ${matchScore}% – ${label}</div>`;
  }

  return `
    <div class="event-card fade-in visible" data-event-id="${event.id}">
      <div class="event-card-header">
        <div class="event-card-header-bg" style="background:${event.gradient}"></div>
        <div class="event-card-header-pattern"></div>
        <span class="event-card-header-icon">${event.icon}</span>
      </div>
      <div class="event-card-body">
        <span class="event-card-category ${event.catClass}">${event.category}</span>
        ${matchBadge}
        <h3>${event.eventName}</h3>
        <div class="event-card-meta">
          <span>📅 ${formattedDate}</span>
          <span>🕐 ${event.startTime} – ${event.endTime}</span>
          <span>📍 ${event.venue}</span>
        </div>
        <p class="event-card-desc">${event.description}</p>
        <div class="event-card-skills">
          ${event.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
        </div>
        <div class="difficulty-badge difficulty-${event.difficulty.toLowerCase()}">
          <span>${event.difficulty}</span>
          <span class="dots">${diffDots}</span>
        </div>
      </div>
      <div class="event-card-footer">
        <button class="btn btn-primary btn-register" data-event-id="${event.id}" aria-label="Register for ${event.eventName}">
          Register Now
        </button>
      </div>
    </div>`;
}

/** Get difficulty dots HTML */
function getDifficultyDots(diff) {
  const levels = { Beginner: 1, Intermediate: 2, Advanced: 3 };
  const active = levels[diff] || 1;
  return Array.from({ length: 3 }, (_, i) =>
    `<span class="dot ${i < active ? 'active' : ''}"></span>`
  ).join('');
}

/** Format ISO date to human-readable */
function formatDate(isoDate) {
  const d = new Date(isoDate + 'T00:00:00');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

// ────────────────────────────────────────────────────────────────
// 9. SEARCH & FILTER
// ────────────────────────────────────────────────────────────────

function initSearchAndFilter() {
  const searchInput = document.getElementById('searchInput');
  const categorySelect = document.getElementById('categoryFilter');
  const sortSelect = document.getElementById('sortFilter');
  const clearBtn = document.getElementById('clearFilters');

  // Live search as user types
  searchInput.addEventListener('input', (e) => {
    AppState.currentSearch = e.target.value.trim();
    renderEvents();
  });

  categorySelect.addEventListener('change', (e) => {
    AppState.currentCategory = e.target.value;
    renderEvents();
  });

  sortSelect.addEventListener('change', (e) => {
    AppState.currentSort = e.target.value;
    renderEvents();
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    categorySelect.value = 'All';
    sortSelect.value = 'relevance';
    AppState.currentSearch = '';
    AppState.currentCategory = 'All';
    AppState.currentSort = 'relevance';
    renderEvents();
    showToast('Filters cleared', 'info');
  });
}

/** Smart search: expands the query using keyword relationships */
function getFilteredEvents() {
  let results = [...EVENTS];
  const query = AppState.currentSearch.toLowerCase();
  const category = AppState.currentCategory;

  // Category filter
  if (category && category !== 'All') {
    results = results.filter(e => e.category === category);
  }

  // Smart search
  if (query) {
    // Build expanded keywords
    const expandedTerms = new Set([query]);
    // Check each word in the query
    query.split(/\s+/).forEach(word => {
      expandedTerms.add(word);
      const related = KEYWORD_MAP[word];
      if (related) {
        related.forEach(r => expandedTerms.add(r.toLowerCase()));
      }
    });
    // Also check the full query string
    const related = KEYWORD_MAP[query];
    if (related) {
      related.forEach(r => expandedTerms.add(r.toLowerCase()));
    }

    results = results.filter(event => {
      const haystack = [
        event.eventName,
        event.category,
        event.description,
        ...event.skills,
        event.difficulty,
        event.venue
      ].join(' ').toLowerCase();

      return [...expandedTerms].some(term => haystack.includes(term));
    });
  }

  return results;
}

/** Sort events based on current sort option */
function sortEvents(events) {
  const sort = AppState.currentSort;
  switch (sort) {
    case 'date':
      return events.sort((a, b) => new Date(a.date) - new Date(b.date));
    case 'popularity':
      return events.sort((a, b) => b.popularity - a.popularity);
    case 'difficulty': {
      const order = { Beginner: 1, Intermediate: 2, Advanced: 3 };
      return events.sort((a, b) => order[a.difficulty] - order[b.difficulty]);
    }
    case 'match':
      if (!AppState.profile) return events;
      return events.sort((a, b) => calculateMatchScore(b) - calculateMatchScore(a));
    case 'relevance':
    default:
      // If searching, keep relevance order; otherwise sort by date
      if (AppState.currentSearch) return events;
      return events.sort((a, b) => new Date(a.date) - new Date(b.date));
  }
}

// ────────────────────────────────────────────────────────────────
// 10. STUDENT PROFILE
// ────────────────────────────────────────────────────────────────

function initProfileForm() {
  renderChips('profileSkills', AVAILABLE_SKILLS, 'skill');
  renderChips('profileInterests', AVAILABLE_INTERESTS, 'interest');

  // If profile exists, populate form
  if (AppState.profile) {
    populateProfileForm();
  }

  document.getElementById('profileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    saveProfile();
  });
}

/** Render selectable chip buttons */
function renderChips(containerId, items, type) {
  const container = document.getElementById(containerId);
  container.innerHTML = items.map(item => `
    <button type="button" class="chip" data-value="${item}" data-type="${type}" aria-pressed="false">
      ${item}
    </button>
  `).join('');

  container.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('selected');
      chip.setAttribute('aria-pressed', chip.classList.contains('selected'));
    });
  });
}

/** Populate profile form from saved data */
function populateProfileForm() {
  const p = AppState.profile;
  if (!p) return;

  const form = document.getElementById('profileForm');
  form.querySelector('#profileName').value = p.name || '';
  form.querySelector('#profileEmail').value = p.email || '';
  form.querySelector('#profileCollege').value = p.college || '';
  form.querySelector('#profileYear').value = p.year || '';
  form.querySelector('#profileExperience').value = p.experience || 'beginner';

  // Mark selected skills
  document.querySelectorAll('#profileSkills .chip').forEach(chip => {
    if (p.skills && p.skills.includes(chip.dataset.value)) {
      chip.classList.add('selected');
      chip.setAttribute('aria-pressed', 'true');
    }
  });

  // Mark selected interests
  document.querySelectorAll('#profileInterests .chip').forEach(chip => {
    if (p.interests && p.interests.includes(chip.dataset.value)) {
      chip.classList.add('selected');
      chip.setAttribute('aria-pressed', 'true');
    }
  });
}

/** Save student profile to Local Storage */
function saveProfile() {
  const name = document.getElementById('profileName').value.trim();
  const email = document.getElementById('profileEmail').value.trim();
  const college = document.getElementById('profileCollege').value.trim();
  const year = document.getElementById('profileYear').value;
  const experience = document.getElementById('profileExperience').value;

  // Gather selected skills and interests
  const skills = [...document.querySelectorAll('#profileSkills .chip.selected')].map(c => c.dataset.value);
  const interests = [...document.querySelectorAll('#profileInterests .chip.selected')].map(c => c.dataset.value);

  // Basic validation
  if (!name) { showToast('Please enter your name', 'error'); return; }
  if (!email || !isValidEmail(email)) { showToast('Please enter a valid email', 'error'); return; }
  if (!college) { showToast('Please enter your college', 'error'); return; }
  if (skills.length === 0) { showToast('Please select at least one skill', 'error'); return; }
  if (interests.length === 0) { showToast('Please select at least one interest', 'error'); return; }

  AppState.profile = { name, email, college, year, experience, skills, interests };
  localStorage.setItem(LS_KEYS.PROFILE, JSON.stringify(AppState.profile));

  // Re-generate recommendations and update UI
  generateRecommendations();
  renderRecommendations();
  renderEvents(); // re-render to show match scores
  updateDashboard();
  renderAnalytics();

  // Pre-fill registration form
  document.getElementById('regName').value = name;
  document.getElementById('regEmail').value = email;
  document.getElementById('regCollege').value = college;

  showToast('Profile saved successfully! Check your personalized recommendations.', 'success');
}

/** Load profile from Local Storage */
function loadProfile() {
  const saved = localStorage.getItem(LS_KEYS.PROFILE);
  if (saved) {
    AppState.profile = JSON.parse(saved);
  }
}

// ────────────────────────────────────────────────────────────────
// 11. AI RECOMMENDATION ENGINE
// ────────────────────────────────────────────────────────────────

/**
 * Calculate a Match Score (0–100) for an event based on the student profile.
 * Weighted scoring:
 *   Skill Match      = 40%
 *   Interest Match   = 30%
 *   Experience Match = 15%
 *   History Match    = 10%
 *   Popularity       = 5%
 */
function calculateMatchScore(event) {
  if (!AppState.profile) return 0;

  const p = AppState.profile;

  // 1. Skill Match (0–100)
  const skillOverlap = event.skills.filter(s =>
    p.skills.some(ps => ps.toLowerCase() === s.toLowerCase())
  ).length;
  const skillScore = event.skills.length > 0 ? (skillOverlap / event.skills.length) * 100 : 0;

  // 2. Interest Match (0–100)
  const interestMatch = p.interests.some(i =>
    i.toLowerCase() === event.category.toLowerCase()
  ) ? 100 : 0;

  // 3. Experience Match (0–100)
  const expMap = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
  const expLevels = ['Beginner', 'Intermediate', 'Advanced'];
  const userLevel = expLevels.indexOf(expMap[p.experience] || 'Beginner');
  const eventLevel = expLevels.indexOf(event.difficulty);
  const expDiff = Math.abs(userLevel - eventLevel);
  const expScore = expDiff === 0 ? 100 : expDiff === 1 ? 60 : 20;

  // 4. History Match (0–100) – boost if user has registered for similar-category events
  const registeredCategories = AppState.registrations.map(r => {
    const ev = EVENTS.find(e => e.id === r.eventId);
    return ev ? ev.category.toLowerCase() : '';
  });
  const historyScore = registeredCategories.includes(event.category.toLowerCase()) ? 100 : 0;

  // 5. Popularity (normalized 0–100)
  const popScore = event.popularity;

  // Weighted total
  const total = Math.round(
    skillScore * 0.4 +
    interestMatch * 0.3 +
    expScore * 0.15 +
    historyScore * 0.1 +
    popScore * 0.05
  );

  return Math.min(total, 100);
}

/** Get the match label and CSS class for a score */
function getMatchLabel(score) {
  if (score >= 90) return { cls: 'match-high',   label: 'Highly Recommended' };
  if (score >= 75) return { cls: 'match-medium', label: 'Recommended' };
  if (score >= 50) return { cls: 'match-low',    label: 'Good Match' };
  return { cls: 'match-explore', label: 'Explore' };
}

/** Generate a human-readable explanation for why an event is recommended */
function generateExplanation(event) {
  if (!AppState.profile) return '';
  const p = AppState.profile;
  const reasons = [];

  const matchedSkills = event.skills.filter(s =>
    p.skills.some(ps => ps.toLowerCase() === s.toLowerCase())
  );
  if (matchedSkills.length > 0) {
    reasons.push(`Your ${matchedSkills.join(', ')} skill${matchedSkills.length > 1 ? 's match' : ' matches'} this event.`);
  }

  if (p.interests.some(i => i.toLowerCase() === event.category.toLowerCase())) {
    reasons.push(`Your interest in ${event.category} matches the event category.`);
  }

  const expMap = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
  if (expMap[p.experience] === event.difficulty) {
    reasons.push(`The ${event.difficulty} difficulty level matches your experience.`);
  }

  const registeredCategories = AppState.registrations.map(r => {
    const ev = EVENTS.find(e => e.id === r.eventId);
    return ev ? ev.category.toLowerCase() : '';
  });
  if (registeredCategories.includes(event.category.toLowerCase())) {
    reasons.push('Similar events are part of your registration history.');
  }

  if (event.popularity >= 85) {
    reasons.push('This is a highly popular event among students.');
  }

  return reasons.length > 0
    ? reasons.join(' ')
    : 'This event might interest you based on its content.';
}

/** Generate top recommendations */
function generateRecommendations() {
  if (!AppState.profile) {
    AppState.recommendations = [];
    return;
  }

  const scored = EVENTS.map(event => ({
    event,
    score: calculateMatchScore(event),
    explanation: generateExplanation(event)
  }));

  scored.sort((a, b) => b.score - a.score);
  AppState.recommendations = scored.slice(0, 5);
}

/** Render recommendations UI */
function renderRecommendations() {
  const container = document.getElementById('recoContainer');

  if (!AppState.profile || AppState.recommendations.length === 0) {
    container.innerHTML = `
      <div class="reco-prompt">
        <h3>🎯 Set Up Your Profile</h3>
        <p>Complete your student profile with skills and interests to receive AI-powered personalized event recommendations.</p>
        <a href="#profile" class="btn btn-primary">Set Up Profile</a>
      </div>`;
    return;
  }

  container.innerHTML = AppState.recommendations.map(({ event, score, explanation }) => {
    const { cls, label } = getMatchLabel(score);
    const matchColor = score >= 90 ? '#16a34a' : score >= 75 ? '#6366f1' : score >= 50 ? '#d97706' : '#64748b';

    return `
      <div class="reco-card fade-in visible">
        <div class="reco-card-header">
          <div>
            <span class="event-card-category ${event.catClass}">${event.category}</span>
            <h3>${event.eventName}</h3>
            <div class="event-card-meta" style="margin-top:8px">
              <span>📅 ${formatDate(event.date)}</span>
              <span>📍 ${event.venue}</span>
            </div>
          </div>
          <div class="reco-match-score">
            <div class="reco-match-circle" style="border: 3px solid ${matchColor}; color: ${matchColor}">
              ${score}%
            </div>
            <span class="reco-match-label" style="color:${matchColor}">${label}</span>
          </div>
        </div>
        <div class="reco-reason">
          💡 ${explanation}
        </div>
        <div class="event-card-skills" style="margin-top:12px;">
          ${event.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
        </div>
        <button class="btn btn-primary btn-sm btn-register" data-event-id="${event.id}" style="margin-top:12px;" aria-label="Register for ${event.eventName}">
          Register Now
        </button>
      </div>`;
  }).join('');

  // Attach register buttons in recommendations
  container.querySelectorAll('.btn-register').forEach(btn => {
    btn.addEventListener('click', () => {
      openRegistrationFor(parseInt(btn.dataset.eventId));
    });
  });
}

// ────────────────────────────────────────────────────────────────
// 12. EVENT REGISTRATION
// ────────────────────────────────────────────────────────────────

function initRegistrationForm() {
  document.getElementById('registrationForm').addEventListener('submit', (e) => {
    e.preventDefault();
    submitRegistration();
  });
}

/** Populate the event selection dropdown */
function populateEventDropdown() {
  const select = document.getElementById('regEvent');
  select.innerHTML = '<option value="">-- Select an Event --</option>' +
    EVENTS.map(e => `<option value="${e.id}">${e.eventName} (${formatDate(e.date)})</option>`).join('');
}

/** Open registration form and auto-select the event */
function openRegistrationFor(eventId) {
  // Scroll to registration section
  document.getElementById('registration').scrollIntoView({ behavior: 'smooth' });

  // Select the event in dropdown
  const select = document.getElementById('regEvent');
  select.value = eventId;

  // Pre-fill profile data if available
  if (AppState.profile) {
    document.getElementById('regName').value = AppState.profile.name || '';
    document.getElementById('regEmail').value = AppState.profile.email || '';
    document.getElementById('regCollege').value = AppState.profile.college || '';
  }

  // Focus on the first empty field
  setTimeout(() => {
    const name = document.getElementById('regName');
    if (!name.value) name.focus();
    else {
      const email = document.getElementById('regEmail');
      if (!email.value) email.focus();
    }
  }, 500);
}

/** Validate and submit the registration */
function submitRegistration() {
  // Clear previous errors
  document.querySelectorAll('.reg-form-container .error-message').forEach(el => el.textContent = '');
  document.querySelectorAll('.reg-form-container input, .reg-form-container select').forEach(el => el.classList.remove('error'));

  const name    = document.getElementById('regName').value.trim();
  const email   = document.getElementById('regEmail').value.trim();
  const college = document.getElementById('regCollege').value.trim();
  const eventId = document.getElementById('regEvent').value;
  const phone   = document.getElementById('regPhone').value.trim();
  const terms   = document.getElementById('regTerms').checked;

  let isValid = true;

  // Name validation
  if (!name) {
    showFieldError('regName', 'Name is required');
    isValid = false;
  }

  // Email validation
  if (!email) {
    showFieldError('regEmail', 'Email is required');
    isValid = false;
  } else if (!isValidEmail(email)) {
    showFieldError('regEmail', 'Please enter a valid email address');
    isValid = false;
  }

  // College validation
  if (!college) {
    showFieldError('regCollege', 'College name is required');
    isValid = false;
  }

  // Event validation
  if (!eventId) {
    showFieldError('regEvent', 'Please select an event');
    isValid = false;
  }

  // Terms validation
  if (!terms) {
    showToast('Please accept the Terms & Conditions', 'error');
    isValid = false;
  }

  if (!isValid) return;

  const parsedEventId = parseInt(eventId);
  const event = EVENTS.find(e => e.id === parsedEventId);

  // Check duplicate registration
  if (checkDuplicateRegistration(email, parsedEventId)) {
    showToast(`⚠️ You have already registered for ${event.eventName}`, 'warning');
    return;
  }

  // Check schedule conflict
  const conflict = checkScheduleConflict(parsedEventId);
  if (conflict) {
    const proceed = confirm(
      `⚠️ Schedule Conflict Detected!\n\n` +
      `"${event.eventName}" on ${formatDate(event.date)} overlaps with ` +
      `"${conflict.eventName}" which you've already registered for.\n\n` +
      `Do you still want to register?`
    );
    if (!proceed) return;
  }

  // Create registration record
  const registration = {
    id: Date.now(),
    name,
    email,
    college,
    eventId: parsedEventId,
    eventName: event.eventName,
    category: event.category,
    eventDate: event.date,
    phone,
    registrationDate: new Date().toISOString(),
    status: 'Confirmed'
  };

  // Save to state and Local Storage
  AppState.registrations.push(registration);
  localStorage.setItem(LS_KEYS.REGISTRATIONS, JSON.stringify(AppState.registrations));

  // Show success modal
  showSuccessModal(event.eventName);

  // Reset form
  document.getElementById('registrationForm').reset();

  // Update dependent UI
  generateRecommendations();
  renderRecommendations();
  updateDashboard();
  renderRegistrations();
  renderAnalytics();
  renderEvents();
}

/** Show field-level validation error */
function showFieldError(fieldId, message) {
  const field = document.getElementById(fieldId);
  field.classList.add('error');
  const errorEl = field.parentElement.querySelector('.error-message');
  if (errorEl) errorEl.textContent = message;
}

/** Check if email + eventId combination already exists */
function checkDuplicateRegistration(email, eventId) {
  return AppState.registrations.some(
    r => r.email.toLowerCase() === email.toLowerCase() && r.eventId === eventId
  );
}

/** Check if the new event's date/time conflicts with existing registrations */
function checkScheduleConflict(eventId) {
  const newEvent = EVENTS.find(e => e.id === eventId);
  if (!newEvent) return null;

  for (const reg of AppState.registrations) {
    const existingEvent = EVENTS.find(e => e.id === reg.eventId);
    if (!existingEvent) continue;

    // Check date overlap
    if (existingEvent.date === newEvent.date) {
      // Check time overlap
      const newStart = timeToMinutes(newEvent.startTime);
      const newEnd = timeToMinutes(newEvent.endTime);
      const exStart = timeToMinutes(existingEvent.startTime);
      const exEnd = timeToMinutes(existingEvent.endTime);

      if (newStart < exEnd && newEnd > exStart) {
        return existingEvent;
      }
    }
  }
  return null;
}

/** Convert "HH:MM" to minutes for comparison */
function timeToMinutes(time) {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

/** Load registrations from Local Storage */
function loadRegistrations() {
  const saved = localStorage.getItem(LS_KEYS.REGISTRATIONS);
  if (saved) {
    AppState.registrations = JSON.parse(saved);
  }
}

/** Show success modal after registration */
function showSuccessModal(eventName) {
  const overlay = document.getElementById('successModal');
  const title = overlay.querySelector('h2');
  const text = overlay.querySelector('p');

  title.textContent = 'Registration Successful!';
  text.textContent = `You have successfully registered for ${eventName}.`;

  overlay.classList.add('active');

  overlay.querySelector('.btn').addEventListener('click', () => {
    overlay.classList.remove('active');
  }, { once: true });

  // Also close on overlay click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('active');
  });
}

// ────────────────────────────────────────────────────────────────
// 13. MY REGISTRATIONS
// ────────────────────────────────────────────────────────────────

function renderRegistrations() {
  const container = document.getElementById('registrationsList');
  const clearBtn = document.getElementById('clearRegistrations');

  if (AppState.registrations.length === 0) {
    container.innerHTML = `
      <div class="no-registrations">
        <div class="no-registrations-icon">📋</div>
        <h3>No Registrations Yet</h3>
        <p>You have not registered for any events yet.</p>
        <a href="#events" class="btn btn-primary" style="margin-top:16px;">Explore Events</a>
      </div>`;
    clearBtn.style.display = 'none';
    return;
  }

  clearBtn.style.display = 'inline-flex';

  container.innerHTML = AppState.registrations.map(reg => {
    const regDate = new Date(reg.registrationDate);
    const formattedRegDate = regDate.toLocaleDateString('en-GB', {
      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });

    return `
      <div class="reg-card fade-in visible">
        <div class="reg-card-info">
          <h4>${reg.eventName}</h4>
          <div class="reg-meta">
            <span>👤 ${reg.name}</span>
            <span>🏫 ${reg.college}</span>
            <span>📅 ${formatDate(reg.eventDate)}</span>
            <span>🕐 Registered: ${formattedRegDate}</span>
          </div>
        </div>
        <span class="reg-card-status status-confirmed">${reg.status}</span>
        <button class="btn btn-danger btn-sm btn-cancel-reg" data-reg-id="${reg.id}" aria-label="Cancel registration for ${reg.eventName}">
          Cancel
        </button>
      </div>`;
  }).join('');

  // Cancel registration buttons
  container.querySelectorAll('.btn-cancel-reg').forEach(btn => {
    btn.addEventListener('click', () => {
      cancelRegistration(parseInt(btn.dataset.regId));
    });
  });

  // Clear all button
  clearBtn.onclick = () => {
    if (confirm('Are you sure you want to clear all registrations? This action cannot be undone.')) {
      AppState.registrations = [];
      localStorage.setItem(LS_KEYS.REGISTRATIONS, JSON.stringify([]));
      renderRegistrations();
      updateDashboard();
      renderAnalytics();
      generateRecommendations();
      renderRecommendations();
      renderEvents();
      showToast('All registrations cleared', 'info');
    }
  };
}

/** Cancel a specific registration */
function cancelRegistration(regId) {
  const reg = AppState.registrations.find(r => r.id === regId);
  if (!reg) return;

  if (!confirm(`Cancel registration for "${reg.eventName}"?`)) return;

  AppState.registrations = AppState.registrations.filter(r => r.id !== regId);
  localStorage.setItem(LS_KEYS.REGISTRATIONS, JSON.stringify(AppState.registrations));

  renderRegistrations();
  updateDashboard();
  renderAnalytics();
  generateRecommendations();
  renderRecommendations();
  renderEvents();
  showToast(`Registration for "${reg.eventName}" cancelled`, 'info');
}

// ────────────────────────────────────────────────────────────────
// 14. DASHBOARD
// ────────────────────────────────────────────────────────────────

function updateDashboard() {
  // Stats
  document.getElementById('dashTotalEvents').textContent = EVENTS.length;
  document.getElementById('dashRegistered').textContent = AppState.registrations.length;

  const recoCount = AppState.recommendations.filter(r => r.score >= 75).length;
  document.getElementById('dashRecommended').textContent = recoCount;

  // Upcoming: events with date >= today that the user registered for
  const today = new Date().toISOString().split('T')[0];
  const upcomingRegs = AppState.registrations.filter(r => r.eventDate >= today);
  document.getElementById('dashUpcoming').textContent = upcomingRegs.length;

  // Average match score
  let avgMatch = 0;
  if (AppState.profile && AppState.recommendations.length > 0) {
    const total = AppState.recommendations.reduce((sum, r) => sum + r.score, 0);
    avgMatch = Math.round(total / AppState.recommendations.length);
  }
  document.getElementById('dashAvgMatch').textContent = avgMatch + '%';

  // Favorite category
  const catCounts = {};
  AppState.registrations.forEach(r => {
    catCounts[r.category] = (catCounts[r.category] || 0) + 1;
  });
  const favCat = Object.keys(catCounts).sort((a, b) => catCounts[b] - catCounts[a])[0] || '—';
  document.getElementById('dashFavCategory').textContent = favCat;

  // Upcoming registered events table
  renderUpcomingTable(upcomingRegs);
}

function renderUpcomingTable(upcomingRegs) {
  const tbody = document.getElementById('upcomingTableBody');

  if (upcomingRegs.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:24px;color:var(--text-muted);">No upcoming events</td></tr>';
    return;
  }

  tbody.innerHTML = upcomingRegs.map(reg => {
    const event = EVENTS.find(e => e.id === reg.eventId);
    return `
      <tr>
        <td><strong>${reg.eventName}</strong></td>
        <td>${formatDate(reg.eventDate)}</td>
        <td>${event ? event.startTime + ' – ' + event.endTime : '—'}</td>
        <td><span class="event-card-category ${event ? event.catClass : ''}" style="font-size:.7rem;">${reg.category}</span></td>
        <td>${event ? event.venue : '—'}</td>
      </tr>`;
  }).join('');
}

// ────────────────────────────────────────────────────────────────
// 15. ANALYTICS
// ────────────────────────────────────────────────────────────────

function renderAnalytics() {
  document.getElementById('analyticsTotalEvents').textContent = EVENTS.length;
  document.getElementById('analyticsTotalRegs').textContent = AppState.registrations.length;

  // Most popular event (by registrations in local data)
  const eventRegCounts = {};
  AppState.registrations.forEach(r => {
    eventRegCounts[r.eventName] = (eventRegCounts[r.eventName] || 0) + 1;
  });
  const mostPopular = Object.keys(eventRegCounts).sort((a, b) => eventRegCounts[b] - eventRegCounts[a])[0] || '—';
  document.getElementById('analyticsMostPopular').textContent = mostPopular;

  // Most popular category
  const catCounts = {};
  AppState.registrations.forEach(r => {
    catCounts[r.category] = (catCounts[r.category] || 0) + 1;
  });
  const topCat = Object.keys(catCounts).sort((a, b) => catCounts[b] - catCounts[a])[0] || '—';
  document.getElementById('analyticsTopCategory').textContent = topCat;

  document.getElementById('analyticsUserRegs').textContent = AppState.registrations.length;
  document.getElementById('analyticsUserFavCat').textContent = topCat;

  // Render bar chart – registrations per category
  renderCategoryChart(catCounts);
}

function renderCategoryChart(catCounts) {
  const chart = document.getElementById('categoryChart');
  const categories = ['Hackathon', 'Workshop', 'Coding', 'Cyber Security', 'Data Science', 'Robotics', 'Cloud', 'AI/ML', 'IoT', 'UI/UX', 'Blockchain'];
  const maxCount = Math.max(...categories.map(c => catCounts[c] || 0), 1);

  chart.innerHTML = categories.map(cat => {
    const count = catCounts[cat] || 0;
    const heightPct = (count / maxCount) * 100;
    return `
      <div class="bar-item">
        <div class="bar-fill" style="height:${heightPct}%"></div>
        <span class="bar-label">${cat.split(' ')[0]}</span>
      </div>`;
  }).join('');
}

// ────────────────────────────────────────────────────────────────
// 16. EVENT ASSISTANT (Rule-based NLP)
// ────────────────────────────────────────────────────────────────

function initAssistant() {
  const input = document.getElementById('assistantInput');
  const sendBtn = document.getElementById('assistantSend');

  sendBtn.addEventListener('click', () => sendAssistantQuery());
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendAssistantQuery();
  });

  // Suggestion chips
  document.querySelectorAll('.assistant-suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      input.value = chip.textContent;
      sendAssistantQuery();
    });
  });
}

function sendAssistantQuery() {
  const input = document.getElementById('assistantInput');
  const query = input.value.trim();
  if (!query) return;

  addAssistantMessage('user', query);
  input.value = '';

  const response = processAssistantQuery(query);
  // Slight delay for realism
  setTimeout(() => addAssistantMessage('bot', response), 400);
}

/** Process a natural-language query and return a response */
function processAssistantQuery(query) {
  const q = query.toLowerCase();

  // How many events
  if (q.includes('how many events') || q.includes('total events') || q.includes('number of events')) {
    return `📊 There are <strong>${EVENTS.length} technical events</strong> available on TechConnect.`;
  }

  // Show registrations
  if (q.includes('registered') || q.includes('my registration') || q.includes('what have i registered')) {
    if (AppState.registrations.length === 0) {
      return '📋 You haven\'t registered for any events yet. <a href="#events">Explore events</a> to find one!';
    }
    const list = AppState.registrations.map(r => `• ${r.eventName} (${formatDate(r.eventDate)})`).join('<br>');
    return `📋 <strong>Your Registrations (${AppState.registrations.length}):</strong><br>${list}`;
  }

  // Show recommendations
  if (q.includes('recommendation') || q.includes('suggest') || q.includes('best for me')) {
    if (!AppState.profile) {
      return '🎯 Please <a href="#profile">set up your profile</a> first to get personalized recommendations.';
    }
    if (AppState.recommendations.length === 0) {
      return '🤔 No recommendations available. Try updating your profile with more skills and interests.';
    }
    const list = AppState.recommendations.slice(0, 3).map(r =>
      `• ${r.event.eventName} (${r.score}% match)`
    ).join('<br>');
    return `🎯 <strong>Top Recommendations:</strong><br>${list}<br><br>View all in the <a href="#recommendations">Recommendations</a> section.`;
  }

  // Highest match
  if (q.includes('highest match') || q.includes('best match') || q.includes('top match')) {
    if (!AppState.profile) {
      return '🎯 Set up your <a href="#profile">profile</a> first to see match scores.';
    }
    const top = AppState.recommendations[0];
    return top
      ? `🏆 Your best match is <strong>${top.event.eventName}</strong> with a <strong>${top.score}% match score</strong>!`
      : '🤔 No matches calculated yet. Try updating your profile.';
  }

  // Upcoming events
  if (q.includes('upcoming') || q.includes('next event') || q.includes('soon')) {
    const today = new Date().toISOString().split('T')[0];
    const upcoming = EVENTS.filter(e => e.date >= today).sort((a, b) => new Date(a.date) - new Date(b.date));
    if (upcoming.length === 0) return '📅 No upcoming events found.';
    const list = upcoming.slice(0, 5).map(e => `• ${e.eventName} – ${formatDate(e.date)}`).join('<br>');
    return `📅 <strong>Upcoming Events:</strong><br>${list}`;
  }

  // Category-specific queries
  const categories = ['ai', 'ml', 'hackathon', 'workshop', 'coding', 'cyber', 'security', 'data science',
    'robotics', 'cloud', 'iot', 'ui', 'ux', 'blockchain', 'python', 'web', 'machine learning'];
  const matchedCat = categories.find(c => q.includes(c));
  if (matchedCat) {
    // Find events related to this keyword
    const expandedTerms = new Set([matchedCat]);
    const related = KEYWORD_MAP[matchedCat];
    if (related) related.forEach(r => expandedTerms.add(r.toLowerCase()));

    const results = EVENTS.filter(event => {
      const haystack = [event.eventName, event.category, ...event.skills].join(' ').toLowerCase();
      return [...expandedTerms].some(term => haystack.includes(term));
    });

    if (results.length === 0) return `🔍 No events found related to "${matchedCat}".`;
    const list = results.map(e => `• ${e.eventName} (${e.category}) – ${formatDate(e.date)}`).join('<br>');
    return `🔍 <strong>Events related to "${matchedCat}":</strong><br>${list}`;
  }

  // Best for a skill
  if (q.includes('best for') || q.includes('good for') || q.includes('which event')) {
    const skill = AVAILABLE_SKILLS.find(s => q.includes(s.toLowerCase()));
    if (skill) {
      const results = EVENTS.filter(e => e.skills.some(s => s.toLowerCase() === skill.toLowerCase()));
      if (results.length === 0) return `🔍 No events found for "${skill}".`;
      const list = results.map(e => `• ${e.eventName}`).join('<br>');
      return `🎯 <strong>Events for ${skill}:</strong><br>${list}`;
    }
  }

  // Help / general
  if (q.includes('help') || q.includes('what can you do') || q.includes('commands')) {
    return `🤖 <strong>I can help you with:</strong><br>
      • "Show AI events" – Find events by category<br>
      • "Which event is best for Python?" – Skill-based search<br>
      • "What events are upcoming?" – View upcoming events<br>
      • "What have I registered for?" – View registrations<br>
      • "Show my recommendations" – Personalized picks<br>
      • "How many events are available?" – Event count<br>
      • "Which event has the highest match?" – Best match`;
  }

  // Fallback
  return `🤔 I'm not sure how to answer that. Try asking about specific events, categories (AI, Web, Cyber Security), recommendations, or registrations. Type <strong>"help"</strong> for a list of things I can help with.`;
}

/** Add a message bubble to the assistant chat */
function addAssistantMessage(type, content) {
  const container = document.getElementById('assistantMessages');
  const msg = document.createElement('div');
  msg.className = `assistant-msg ${type}`;
  msg.innerHTML = content;
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
}

// ────────────────────────────────────────────────────────────────
// 17. SCROLL ANIMATIONS (IntersectionObserver)
// ────────────────────────────────────────────────────────────────

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ────────────────────────────────────────────────────────────────
// 18. BACK TO TOP BUTTON
// ────────────────────────────────────────────────────────────────

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ────────────────────────────────────────────────────────────────
// 19. TOAST NOTIFICATIONS
// ────────────────────────────────────────────────────────────────

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span><span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease-out';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ────────────────────────────────────────────────────────────────
// 20. UTILITY FUNCTIONS
// ────────────────────────────────────────────────────────────────

/** Validate email format */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
