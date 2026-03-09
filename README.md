# Alex Chen — Portfolio

A dark, sleek developer portfolio built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run dev server
npm run dev
# Open http://localhost:3000

# Build for production
npm run build
npm start
```

## 📁 Structure

```
portfolio/
├── app/
│   ├── globals.css      # Global styles, fonts, animations
│   ├── layout.tsx       # Root layout + metadata
│   └── page.tsx         # Main page
├── components/
│   ├── Cursor.tsx       # Custom animated cursor
│   ├── Navbar.tsx       # Sticky navigation
│   ├── Hero.tsx         # Landing section with typewriter
│   ├── About.tsx        # About me section
│   ├── Projects.tsx     # Featured & other projects
│   ├── Skills.tsx       # Tech stack with animated bars
│   ├── Contact.tsx      # Contact form + socials
│   └── Footer.tsx       # Footer
```

## 🎨 Customize

1. **Your info**: Edit `components/Hero.tsx` — change name, description
2. **About**: Edit `components/About.tsx` — update bio, location, stats
3. **Projects**: Edit `components/Projects.tsx` — add your real projects with links
4. **Skills**: Edit `components/Skills.tsx` — adjust skill levels
5. **Contact**: Edit `components/Contact.tsx` — update email and social links

## 🌐 Deploy to Vercel (Free)

1. Push to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click **"New Project"** → Import your GitHub repo
4. Click **Deploy** — done! 🎉

Your portfolio will be live at `your-repo-name.vercel.app`

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Clash Display, General Sans, JetBrains Mono
- **Animations**: CSS animations + Intersection Observer
