# Portfolio - React + Vite

تحويل الـ portfolio من HTML/CSS/JS عادي إلى React app بـ Vite.

## هيكل المشروع

```
portfolio-react/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx          # Entry point
    ├── App.jsx           # Main app (theme, lang, scroll)
    ├── data.js           # كل البيانات (skills, projects, certs...)
    ├── style.css         # نفس الـ CSS الأصلي
    ├── assets/
    │   └── images/       # كل الصور والـ CV
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Experience.jsx
        ├── Services.jsx
        ├── Projects.jsx
        ├── Certifications.jsx
        ├── Testimonials.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

## تشغيل المشروع

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## الميزات المتحولة لـ React

- ✅ Dark/Light mode → `useState` + `data-theme` attribute
- ✅ Arabic/English → `lang` state passed to all components  
- ✅ Typing effect → `useEffect` + `useRef`
- ✅ Particle canvas → `useEffect` + `useRef`
- ✅ Scroll progress bar → `useState` + scroll event
- ✅ Custom cursor → `useEffect`
- ✅ Page loader → component with `useState`
- ✅ Skills progress bars → `IntersectionObserver` + `useState`
- ✅ Counter animation → `IntersectionObserver` + `useRef`
- ✅ Project filter → `useState`
- ✅ Project modal → `useState` (no Bootstrap JS needed)
- ✅ Certificate lightbox → `useState`
- ✅ Testimonials carousel → `useState`
- ✅ Back to top button → `useState`
- ✅ Contact form → controlled inputs with `useState`
