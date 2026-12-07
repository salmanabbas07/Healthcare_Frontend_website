# 🏥 Medix Healthcare Website

![React](https://img.shields.io/badge/React-19.2-1664A6?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2-C92A7F?style=flat-square&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7.11-142B45?style=flat-square&logo=reactrouter&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Custom_Theme-1664A6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-C92A7F?style=flat-square&logo=javascript&logoColor=white)

---

## 📋 Project Overview

**Medix Healthcare Website** is a responsive frontend healthcare and maternity hospital web application built with **React.js** and **Vite**. This is a **frontend demo and practice project** designed to deliver a clean, trustworthy medical website experience with smooth navigation, responsive layouts across screen sizes, and a centralized **Pink + Blue** theme system powered purely by custom CSS.

### Main Objectives
- Present hospital services, doctors, medical packages, patient testimonials, and blog articles in a structured multi-page React app.
- Maintain lightweight performance using custom CSS (`Flexbox`, `Grid`, and `CSS Variables`) with code-split routes and optimized local media assets.
- Provide clean, beginner-friendly code with centralized theme management in a single stylesheet.

---

## ✨ Features

- **Modern Healthcare Website UI**: Clean medical layout covering Hero, About Us, Medical Services, Appointment Booking, Medical Packages, Our Doctors, Find A Doctor, Testimonials, Blog Posts, and Contact Us.
- **Responsive Design**: Adapts smoothly across desktop, laptop, tablet, and mobile viewports, including a slide-out navigation drawer on smaller screens.
- **Pink + Blue Color Theme**: Consistent `#C92A7F` (Primary Pink) and `#1664A6` (Primary Blue) accents balanced with `#F7F8FC` / `#F0F4F9` light surfaces and `#142B45` / `#101D2C` dark navy sections.
- **Centralized CSS Theme Management**: All colors, gradients, shadows, border radii, and transitions are managed from `src/styles/theme.css`.
- **Appointment Section & Form**: Interactive department/doctor selection, date/time pickers, and client-side form validation.
- **Contact Page & Form**: Quick-access contact cards (address scroll-to-map, clickable phone and email links), embedded Google Map, and validated contact form.
- **Interactive Navigation & Buttons**: Active route indicators, browser back/forward support via React Router, and smooth scrolling to page sections.
- **Carousels & Specialist Lookup**: Interactive Medical Packages and Patient Testimonials carousels (`react-slick`) plus client-side doctor department/keyword filtering.
- **Smooth Hover Effects**: Lightweight CSS transitions for buttons, cards, navigation underlines, and icons.
- **Frontend-Only Demo Form Notifications**: Clear validation messages and demo status notifications on form submission.

---

## 🛠️ Technologies Used

- **React.js** (`^19.2.0`) — Component-based UI architecture
- **JavaScript (ES6+)** — State management, validation, and navigation helpers
- **HTML5** — Semantic markup and SEO meta setup
- **CSS3** — Custom CSS (`Flexbox`, `CSS Grid`, `Media Queries`, and `CSS Variables`)
- **Vite** (`^7.2.4`) — Fast development server and production bundler
- **React Router** (`react-router-dom ^7.11.0`) — Client-side routing across `/`, `/home`, `/about`, `/facilities`, and `/contacts`
- **React Icons** (`react-icons`) — Lightweight inline SVG icons
- **React Slick & Slick Carousel** (`react-slick`, `slick-carousel`) — Responsive carousels for medical packages and testimonials

---

## 📁 Project Structure

```text
medixHospital/
├── public/                     # Static assets, favicons, optimized WebP/JPG images, robots.txt, sitemap.xml
├── src/
│   ├── components/             # UI sections and page components with scoped CSS files
│   │   ├── ab/                 # About route wrapper page
│   │   ├── about/              # About Us section and highlight badges
│   │   ├── appointment/        # Appointment info card and booking form
│   │   ├── blog/               # Latest medical blog posts and cards
│   │   ├── contacts/           # Contact info cards, map embed, and contact form
│   │   ├── facilities/         # Medical services cards grid
│   │   ├── footer/             # Footer links, newsletter form, and developer credit
│   │   ├── healthcare/         # Find A Doctor search section
│   │   ├── hero/               # Full-width hero banner and primary CTAs
│   │   ├── home/               # Home page composition with lazy-loaded carousels
│   │   ├── medicalpackages/    # Medical programs carousel and package cards
│   │   ├── navbar/             # Sticky top navbar, contact bar, and mobile drawer
│   │   ├── ourdoctor/          # Qualified doctors showcase cards
│   │   ├── scrolltotop/        # Route SEO metadata updates and hash/top scrolling
│   │   ├── service/            # Facilities route wrapper page
│   │   └── testimonial/        # Patient testimonials carousel
│   ├── styles/
│   │   ├── theme.css           # Centralized CSS variables (colors, gradients, shadows, spacing/radii)
│   │   └── global.css          # Base reset, typography scale, accessibility focus, form feedback styles
│   ├── utils/
│   │   ├── mediaHelpers.js     # Responsive image source helpers and viewport hook
│   │   └── navigationHelpers.js# Smooth section scrolling helper with navbar offset
│   ├── App.css                 # Root flex container styling
│   ├── App.jsx                 # Route definitions and lazy-loaded secondary pages
│   └── main.jsx                # Application entry point importing global theme and styles
├── index.html                  # HTML entry template and preloads
├── package.json                # Dependencies and npm scripts
└── vite.config.js              # Vite build and chunk-splitting configuration
```

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally:

```bash
git clone YOUR_REPOSITORY_URL
cd medixHospital
npm install
npm run dev
```

Open the local URL shown in your terminal (typically `http://localhost:5173`) to view the application in your browser.

---

## 📜 Available Scripts

From [package.json](package.json):

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with Hot Module Replacement (HMR). |
| `npm run build` | Creates an optimized production build inside the `dist/` directory. |
| `npm run preview` | Serves the production `dist/` build locally for testing. |
| `npm run lint` | Runs ESLint across all JavaScript/JSX files to catch code and hook issues. |

---

## ℹ️ Demo Form Notice

> This project currently uses frontend-only form interactions. Contact and appointment forms are for demonstration purposes only. No backend, database or email integration is connected.

---

## 🚀 Future Improvements

The following enhancements are planned for future iterations (not currently implemented):

- Backend API integration (`Node.js` / `Express.js`)
- Database connectivity for storing appointments and inquiries
- Real-time doctor slot availability and appointment booking
- Automated email and SMS notifications
- Patient and staff authentication

---

## 👨‍💻 Developer

- **Developer:** Salman Abbas
- **Role:** MERN Stack Developer / Frontend Developer
- **GitHub:** [https://github.com/salmanabbas07](https://github.com/salmanabbas07)
- **Portfolio:** [https://salman-portfolio-three.vercel.app](https://salman-portfolio-three.vercel.app)
- **LinkedIn:** [https://linkedin.com/in/salman-abbas-3090413a8/](https://linkedin.com/in/salman-abbas-3090413a8/)
