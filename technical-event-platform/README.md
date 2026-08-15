# TechConnect – AI-Powered Technical Event Discovery & Registration Platform

## 📋 Project Title

**Technical Events Discovery & Registration Website**

---

## 📝 Description

TechConnect is a modern, responsive, single-page web application that helps students discover, search, receive personalized recommendations for, and register for technical events. The platform features an AI-inspired recommendation engine, smart search with keyword expansion, a rule-based event assistant, and a comprehensive analytics dashboard — all running entirely in the browser.

> **No backend or external AI API is used.** All intelligent functionality is implemented using client-side JavaScript algorithms. Data is persisted using the browser's Local Storage API.

---

## 🎯 Problem Statement

Students often struggle to find relevant technical events that match their skills and interests. Traditional event portals provide static listings without personalization, making it difficult to discover the most suitable opportunities.

---

## 🏆 Objectives

1. Provide a visually stunning, professional event discovery platform
2. Implement client-side AI-inspired recommendation algorithms
3. Enable smart search with keyword expansion and relationship mapping
4. Offer a rule-based event assistant for natural-language queries
5. Store all data locally without requiring any backend infrastructure
6. Deliver a fully responsive experience across mobile, tablet, and desktop

---

## 🚀 Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic page structure and accessibility |
| **CSS3** | Styling, animations, dark mode, responsive design |
| **JavaScript (ES6+)** | Application logic, recommendation engine, search, validation |
| **Local Storage** | Client-side data persistence |
| **CSS Custom Properties** | Theme system (light/dark mode) |
| **IntersectionObserver API** | Scroll-triggered animations |

---

## ✨ Features

### Mandatory Features (80 marks)

| Feature | Description |
|---|---|
| **Home Page** (15) | Hero section with animated background, floating cards, CTA buttons, event highlights, and statistics bar |
| **Event Listing** (20) | 12 event cards with category badges, difficulty indicators, skill tags, match scores, and register buttons |
| **Search & Filter** (20) | Smart search with keyword expansion, category filtering, multi-criteria sorting, combined search + filter |
| **Registration Form** (15) | Full validation, auto-fill from profile, event auto-selection, duplicate detection, schedule conflict warnings |
| **Responsive Design** (10) | Mobile, tablet, and desktop layouts using CSS media queries |

### Bonus Features (20 marks)

| Feature | Description |
|---|---|
| **Dark Mode** (5) | Light ↔ Dark toggle with CSS variables, preference saved to Local Storage |
| **Local Storage** (5) | Profile, registrations, and theme preference persisted in browser storage |
| **Animated UI** (5) | Hero entrance, card hover effects, button animations, smooth scrolling, fade-in sections, toast notifications |
| **Custom Feature: My Registrations** (5) | View, manage, and cancel registrations; clear all with confirmation |

### Advanced AI-Powered Features

| Feature | Description |
|---|---|
| **Student Profile** | Skills, interests, experience level, and personal details setup |
| **AI Recommendation Engine** | Weighted scoring algorithm (Skill 40%, Interest 30%, Experience 15%, History 10%, Popularity 5%) |
| **Match Score Labels** | Highly Recommended (90–100%), Recommended (75–89%), Good Match (50–74%), Explore (<50%) |
| **Smart Explanations** | Human-readable reasons for each recommendation |
| **Event Assistant** | Rule-based NLP chatbot for event queries, recommendations, and registration info |
| **Smart Search** | Keyword relationship mapping (e.g., "AI" → "machine learning", "ML", "deep learning") |
| **Dashboard** | Personalized overview with stats, upcoming events table, and analytics |
| **Analytics** | Registration statistics, category breakdown bar chart, popular events tracking |
| **Duplicate Detection** | Prevents registering for the same event twice |
| **Schedule Conflict Detection** | Warns when events overlap in date/time |

---

## 🧠 AI Recommendation Algorithm

The recommendation engine calculates a **Match Score (0–100%)** for every event using a weighted formula:

```
Final Score = (Skill Match × 0.40) + (Interest Match × 0.30) +
              (Experience Match × 0.15) + (History Match × 0.10) +
              (Popularity × 0.05)
```

### Scoring Components

| Component | Weight | How It Works |
|---|---|---|
| **Skill Match** | 40% | Compares student's selected skills with event-required skills |
| **Interest Match** | 30% | Checks if student's interests include the event's category |
| **Experience Match** | 15% | Compares student experience level with event difficulty |
| **History Match** | 10% | Boosts events in categories the student has previously registered for |
| **Popularity** | 5% | Uses event popularity score as a minor ranking factor |

---

## 💾 Local Storage Architecture

| Key | Data | Description |
|---|---|---|
| `techconnect_studentProfile` | JSON object | Student name, email, college, year, experience, skills, interests |
| `techconnect_registrations` | JSON array | All registration records with timestamps |
| `techconnect_themePreference` | String | "light" or "dark" |

---

## 📁 Project Structure

```
technical-event-platform/
│
├── index.html          # Main single-page application
├── style.css           # Complete CSS design system
├── script.js           # All JavaScript logic and algorithms
├── README.md           # Project documentation
│
└── assets/
    ├── logo.png        # (Optional) Logo file
    └── images/         # (Optional) Image assets
```

### File Details

| File | Purpose |
|---|---|
| `index.html` | Semantic HTML structure with all 11 sections, ARIA attributes, and accessibility features |
| `style.css` | CSS variables for theming, responsive media queries, animations, glassmorphism effects, and a premium design system |
| `script.js` | Event database (12 events), keyword mapping, recommendation engine, search/filter, form validation, assistant, dashboard, analytics, Local Storage, dark mode |

---

## ▶️ How to Run

1. **Download or clone** the project folder.
2. **Open `index.html`** in any modern web browser (Chrome, Firefox, Safari, Edge).
3. That's it! No server, no build tools, no installation required.

```bash
# Option 1: Simply double-click index.html

# Option 2: Use a local server (optional)
npx serve .

# Option 3: Python simple server (optional)
python3 -m http.server 8000
```

---

## 🌐 Deployment

### Netlify

1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the `technical-event-platform` folder
3. Your site is live!

### Vercel

1. Go to [vercel.com](https://vercel.com)
2. Import the project folder
3. Deploy with zero configuration

### GitHub Pages

1. Push the code to a GitHub repository
2. Go to Settings → Pages
3. Select the branch and folder
4. Your site is published!

---

## 🧪 Testing Checklist

### Home Page
- [x] Hero section loads with animations
- [x] CTA buttons scroll to correct sections
- [x] Event highlights display properly
- [x] Statistics bar renders

### Events
- [x] 12 event cards appear
- [x] Register buttons open registration form
- [x] Category badges and difficulty indicators show correctly

### Search & Filter
- [x] Text search filters events dynamically
- [x] Smart keyword expansion works (e.g., "AI" finds ML events)
- [x] Category dropdown filters correctly
- [x] Search + filter work together
- [x] "No events found" message displays
- [x] Clear filters button resets all

### Registration
- [x] Required-field validation works
- [x] Invalid email is rejected
- [x] Event auto-selection works from card buttons
- [x] Duplicate registration is detected
- [x] Schedule conflicts are warned
- [x] Success modal appears after registration

### Local Storage
- [x] Profile data persists after refresh
- [x] Registration data persists after refresh
- [x] Theme preference persists after refresh

### Dark Mode
- [x] Toggle switches between light and dark
- [x] Preference saved and restored

### Responsive Design
- [x] Mobile (320px, 375px, 414px)
- [x] Tablet (768px, 1024px)
- [x] Desktop (1280px, 1440px+)

---

## 📸 Screenshots

### Home Page
*Hero section with animated gradient background and floating event cards*

### Event Listing
*12 technical events with smart search, category filter, and sorting*

### AI Recommendations
*Personalized event recommendations with match scores and explanations*

### Student Profile
*Skills and interests selection for powering recommendations*

### Registration Form
*Form with validation, duplicate detection, and conflict warnings*

### Event Assistant
*Rule-based chatbot for event queries*

### Dashboard
*Personalized stats and upcoming events overview*

### Dark Mode
*Full dark theme with smooth transitions*

### My Registrations
*Manage and cancel event registrations*

### Analytics
*Registration statistics with category bar chart*

---

## 🔮 Future Enhancements

- Collaborative filtering based on similar student profiles
- Event reminders using the Notifications API
- Calendar export (ICS format)
- Social sharing features
- QR code generation for registration confirmation
- PWA support for offline access
- Multi-language support (i18n)

---

## 📄 License

This project is created for educational purposes. Feel free to use, modify, and distribute.

---

<p align="center">
  Built with ❤️ using HTML, CSS & JavaScript<br>
  <strong>No backend. No database. No external AI API.</strong><br>
  Client-side AI-inspired recommendation algorithms only.
</p>
