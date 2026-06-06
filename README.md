# Orbit Plus – Next.js Website

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout with SEO metadata
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles + animations
└── components/
    ├── Navbar.tsx            # Sticky nav with mobile menu
    ├── HeroSection.tsx       # Hero with animated content
    ├── AboutSection.tsx      # About + badges
    ├── StatsAndCategories.tsx # Animated stats + course categories
    ├── CoursesSection.tsx    # Course cards grid
    ├── WhyUsSection.tsx      # Why choose us features
    ├── ProcessSection.tsx    # 3-step process
    ├── TestimonialsSection.tsx # Student reviews
    └── FooterAndCTA.tsx      # CTA banner + footer + WhatsApp button
```

## 🎨 Theme Colors

Primary: `#1d4ed8` (Blue 700)
Dark: `#1e3a8a` (Blue 900)
Accent: `#0ea5e9` (Sky 500)
Light BG: `#eff6ff` (Blue 50)

## 📝 Adding Images

Replace placeholder divs with `<Image>` from `next/image`.
Classroom/team photos go in `/public/images/`.

## 🔜 Next Steps

- Add `/about`, `/courses`, `/gallery`, `/resources`, `/contact` pages
- Connect a CMS or backend for dynamic course data
- Add real student photos and classroom images
- Set up email/WhatsApp lead capture forms
