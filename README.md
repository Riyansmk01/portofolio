# Riyan Perdhana Putra - Portfolio Website

A modern, interactive portfolio website built with React, TailwindCSS, Framer Motion, and shadcn/ui.

## Features

- Responsive design for all device sizes
- Interactive UI with smooth animations
- Dark/light mode toggle
- Particle background animation
- Sections for About, Skills, Portfolio, and Contact
- Interactive portfolio gallery with project details
- Contact form with validation

## Technologies Used

- **React**: Frontend library for building user interfaces
- **TailwindCSS**: Utility-first CSS framework
- **Framer Motion**: Animation library for React
- **shadcn/ui**: UI component library
- **Vite**: Fast build tool and development server
- **Three.js/Vanta.js**: 3D background animations

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```
3. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```
4. Open your browser and navigate to `http://localhost:5173`

## Building for Production

```bash
npm run build
# or
yarn build
```

## Project Structure

```
/
├── public/            # Static assets
├── src/
│   ├── assets/        # Images and other assets
│   ├── components/    # React components
│   │   ├── ui/        # UI components
│   ├── lib/           # Utility functions
│   ├── styles/        # Global styles
│   ├── App.jsx        # Main App component
│   └── main.jsx       # Entry point
├── index.html         # HTML template
└── package.json       # Project dependencies
```

## Customization

You can customize the portfolio by editing the following files:

- `src/components/Hero.jsx`: Update the hero section content
- `src/components/About.jsx`: Update your personal information
- `src/components/Skills.jsx`: Update your skills and expertise
- `src/components/Portfolio.jsx`: Update your projects
- `src/components/Contact.jsx`: Update your contact information

## License

This project is licensed under the MIT License.