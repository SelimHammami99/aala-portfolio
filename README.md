# Portfolio Website

A modern, responsive single-page portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features dark/light theme switching and English/French internationalization.

## Features

- ✅ **Dark/Light Theme Toggle** - Persistent theme preference stored in localStorage
- ✅ **Internationalization (i18n)** - Support for English and French
- ✅ **Responsive Design** - Mobile-first approach with breakpoints for all devices
- ✅ **Modern UI/UX** - Clean, professional design with smooth animations
- ✅ **Performance Optimized** - Fast loading with Next.js optimizations
- ✅ **Accessible** - Semantic HTML and ARIA labels

## Tech Stack

- **Framework**: Next.js 16.1.6
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **React**: 19.2.3

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd aala_portfolio
```

2. Install dependencies:
```bash
npm install
# or
bun install
```

3. Run the development server:
```bash
npm run dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
aala_portfolio/
├── app/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx      # Navigation header with theme/lang toggles
│   │   │   └── Footer.tsx      # Footer with social links
│   │   ├── sections/
│   │   │   ├── Hero.tsx        # Introduction section
│   │   │   ├── Experience.tsx  # Work experience timeline
│   │   │   ├── Skills.tsx      # Technical and soft skills
│   │   │   ├── Languages.tsx   # Language proficiencies
│   │   │   └── Projects.tsx    # Project showcase
│   │   └── ui/
│   │       ├── ThemeToggle.tsx  # Theme switcher component
│   │       └── LanguageToggle.tsx # Language switcher component
│   ├── contexts/
│   │   ├── ThemeContext.tsx     # Theme state management
│   │   └── I18nContext.tsx      # Internationalization context
│   ├── globals.css              # Global styles and theme variables
│   ├── layout.tsx               # Root layout with providers
│   └── page.tsx                 # Main page component
├── data/
│   ├── profile.json             # Personal information and bio
│   ├── experience.json          # Work experience data
│   ├── skills.json              # Skills data
│   ├── languages.json           # Language proficiencies
│   ├── projects.json            # Projects data
│   ├── certifications.json      # Certifications (optional)
│   └── translations.json        # UI translations (EN/FR)
└── public/
    └── (add your images here)
```

## Updating Content

### Personal Information

Edit `data/profile.json` to update:
- Name, title, location
- Contact information (email, phone, LinkedIn, GitHub)
- Professional bio (both English and French versions)

### Work Experience

Edit `data/experience.json` to add or modify work experiences. Each entry includes:
- Company name
- Position title (translatable)
- Location
- Start and end dates
- Description bullets (translatable)

### Skills

Edit `data/skills.json` to update:
- Technical skills (array of strings)
- Business skills (translatable objects)
- Soft skills (translatable objects)

### Languages

Edit `data/languages.json` to update language proficiencies. Each entry includes:
- Language name (translatable)
- Proficiency level (translatable)
- Level indicator (native, fluent, basic)

### Projects

Edit `data/projects.json` to add or modify projects. Each project includes:
- Name
- Description (translatable)
- Year
- Technologies used
- Demo URL (optional)
- GitHub URL (optional)
- Image path (placeholder - replace with actual images)

### Translations

Edit `data/translations.json` to update UI text in both English and French. The structure uses dot notation for nested keys (e.g., `nav.experience`, `sections.skills`).

## Adding Project Images

1. Create a `public/projects/` directory
2. Add your project images (recommended: 800x600px, JPG or PNG)
3. Update the `image` field in `data/projects.json` to point to your images:
   ```json
   "image": "/projects/your-image.jpg"
   ```

## Customization

### Colors and Theme

The theme colors are defined in `app/globals.css` using CSS variables. You can customize:
- Background colors
- Text colors
- Accent colors (blue, green, purple used for skill badges)

### Fonts

The project uses Inter font from Google Fonts. To change it:
1. Update the font import in `app/layout.tsx`
2. Update the CSS variable in `app/globals.css`

### Styling

All components use Tailwind CSS utility classes. You can customize:
- Spacing and padding
- Border radius
- Shadow effects
- Hover states
- Transitions

## Building for Production

```bash
npm run build
# or
bun run build
```

This creates an optimized production build in the `.next` folder.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

### Other Platforms

The project can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Self-hosted with Node.js

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

The website is optimized for:
- Fast initial load
- Smooth scrolling
- Efficient theme switching
- Responsive images (when using Next.js Image component)

## Accessibility

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Sufficient color contrast in both themes

## License

This project is private and proprietary.

## Support

For questions or issues, please contact the repository owner.
