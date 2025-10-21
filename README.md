# Developer Portfolio

A modern, responsive portfolio website built with Nuxt 3, showcasing expertise in Laravel, MySQL, and Vue.js development.

## Features

- 🎨 Modern, responsive design
- 🌙 Dark/Light mode toggle
- ⚡ Built with Nuxt 3 and Vue 3
- 🎯 Optimized for Vercel deployment
- 📱 Mobile-first approach
- 🚀 Fast loading and SEO optimized
- 💼 Professional portfolio sections

## Tech Stack

- **Frontend**: Nuxt 3, Vue 3, TypeScript
- **Styling**: Tailwind CSS, Nuxt UI
- **Icons**: Heroicons
- **Deployment**: Vercel

## Sections

- **Hero**: Introduction and tech stack highlights
- **About**: Professional background and statistics
- **Skills**: Technical expertise with progress indicators
- **Projects**: Featured work and achievements
- **Experience**: Career timeline and accomplishments
- **Contact**: Contact form and social links

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd bio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Deployment on Vercel

This project is optimized for Vercel deployment:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with zero configuration

The `vercel.json` configuration and Nuxt 3's Vercel preset ensure optimal performance.

## Customization

### Personal Information

Update the following components with your information:

- `components/HeroSection.vue` - Name, title, and introduction
- `components/AboutSection.vue` - Personal background and statistics
- `components/SkillsSection.vue` - Technical skills and proficiency levels
- `components/ProjectsSection.vue` - Your projects and work samples
- `components/ExperienceSection.vue` - Career history and achievements
- `components/ContactSection.vue` - Contact information and social links

### Styling

- Main styles: `assets/css/main.css`
- Tailwind configuration: Integrated with Nuxt UI
- Custom components: Use Tailwind classes throughout

### SEO

Update meta tags in:
- `nuxt.config.ts` - Global meta settings
- `pages/index.vue` - Homepage specific meta tags

## Project Structure

```
├── assets/
│   └── css/
│       └── main.css          # Global styles
├── components/
│   ├── AppHeader.vue         # Navigation header
│   ├── AppFooter.vue         # Footer component
│   ├── HeroSection.vue       # Hero/landing section
│   ├── AboutSection.vue      # About section
│   ├── SkillsSection.vue     # Skills showcase
│   ├── ProjectsSection.vue   # Projects portfolio
│   ├── ExperienceSection.vue # Experience timeline
│   └── ContactSection.vue    # Contact form
├── layouts/
│   └── default.vue           # Default layout
├── pages/
│   └── index.vue             # Homepage
├── nuxt.config.ts            # Nuxt configuration
├── package.json              # Dependencies
├── vercel.json               # Vercel deployment config
└── README.md                 # This file
```

## Performance

- ⚡ Fast loading with Nuxt 3's optimizations
- 🎯 Code splitting and lazy loading
- 📱 Responsive images and assets
- 🚀 Edge-side rendering with Vercel
- 💾 Optimized bundle size

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

For questions or support, please reach out through the contact form on the website or via email.

---

Built with ❤️ using Nuxt 3 and deployed on Vercel
