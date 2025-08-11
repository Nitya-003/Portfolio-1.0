# Nitya Gosain - Professional Portfolio Website

A modern, responsive portfolio website built with React.js, featuring a sleek dark theme by default with light/dark mode toggle functionality.

## Features

- **Modern Design**: Clean, professional interface with smooth animations and transitions
- **Dark/Light Theme**: Toggle between dark and light modes with persistent theme preference
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Smooth Navigation**: Sticky header with smooth scroll to sections
- **Interactive Elements**: Hover effects, animations, and micro-interactions
- **Professional Sections**: Complete showcase of experience, achievements, projects, and skills

## Sections

### Header/Navbar
- Sticky navigation with smooth scroll
- Theme toggle button (Sun/Moon icon)
- Mobile-responsive hamburger menu

### Hero Section
- Professional introduction with animated text
- Call-to-action button for resume download
- Clean typography and spacing

### About Section
- Personal introduction and background
- Professional placeholder avatar
- Two-column responsive layout

### Experience Section
- Comprehensive work experience timeline
- 12+ professional roles and contributions
- Hover animations on experience cards

### Achievements Section
- Key accomplishments and recognitions
- Trophy icons with achievement highlights
- Grid layout for optimal presentation

### Projects Section
- Featured projects with descriptions
- External link functionality
- Easily expandable for new projects

### Education Section
- Academic background and qualifications
- Institution details with grades/percentages
- Timeline format with graduation cap icons

### Skills Section
- Categorized skill display (Technical, Tools, Soft Skills)
- Color-coded skill tags
- Hover effects and animations

### Contact Section
- Multiple contact methods (Email, LinkedIn, GitHub)
- Clickable contact cards with icons
- Professional contact information

### Footer
- Minimalist design
- Copyright information
- Consistent with overall theme

## Technologies Used

- **React.js** - Frontend framework
- **TypeScript** - Type safety and better development experience
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Vite** - Fast build tool and development server

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd portfolio-website
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Customization

### Adding New Projects
Edit the `src/data/portfolio.ts` file and add new project objects to the `projects` array:

```typescript
{
  name: "Project Name",
  description: "Project description",
  link: "https://project-link.com"
}
```

### Updating Contact Information
Modify the `contact` object in `src/data/portfolio.ts`:

```

### Theme Customization
The theme colors can be customized in `tailwind.config.js` or by modifying the CSS classes in the components.

## File Structure

```
src/
├── components/          
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Experience.tsx
│   ├── Achievements.tsx
│   ├── Projects.tsx
│   ├── Education.tsx
│   ├── Skills.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── contexts/           
│   └── ThemeContext.tsx
├── data/              
│   └── portfolio.ts
├── types/             
│   └── portfolio.ts
├── App.tsx            
├── index.css          
└── main.tsx           
```

## Performance Features

- Optimized images and assets
- Smooth scroll behavior
- Efficient re-rendering with React hooks
- Responsive design with mobile-first approach
- Fast loading with Vite build optimization

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

**Nitya Gosain**
- Email: nityagosain@gmail.com
- LinkedIn: [Profile Link]
- GitHub: [Profile Link]

---

Built with ❤️ using React.js and Tailwind CSS
