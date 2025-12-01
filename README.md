# Digital Nepal - Blockchain-Based Digital Public Infrastructure

A modern, responsive static website built with **Vite.js**, **React**, and **Material UI** showcasing Nepal's vision for digital transformation through blockchain-based governance.

## 🚀 Features

- **Modern Tech Stack**: Built with Vite for lightning-fast development and optimized builds
- **Material UI**: Beautiful, accessible components with responsive design
- **Smooth Animations**: Engaging user experience with scroll animations and transitions
- **Responsive Design**: Optimized for all screen sizes (mobile, tablet, desktop)
- **Component-Based Architecture**: Clean, maintainable React components

## 📋 Sections

1. **Hero** - Eye-catching introduction with animated background
2. **Challenges** - Overview of Nepal's governance crisis
3. **Solution** - Three pillars of Digital Public Infrastructure (DPI)
4. **Why Blockchain** - Technology explanation with before/after comparisons
5. **Roadmap** - Phased implementation timeline
6. **Footer** - Project information and credits

## 🛠️ Technologies Used

- **Vite** - Next-generation frontend tooling
- **React 18** - Modern UI library
- **Material UI (MUI)** - Component library with Emotion styling
- **MUI Icons** - Beautiful, consistent icons

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Development

The development server runs at `http://localhost:5173` with hot module replacement (HMR) enabled.

## 📁 Project Structure

```
Nepal3.0/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── Hero.jsx
│   │   ├── Challenges.jsx
│   │   ├── Solution.jsx
│   │   ├── WhyBlockchain.jsx
│   │   ├── Roadmap.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Customization

The Material UI theme can be customized in `src/App.jsx`:

```javascript
const theme = createTheme({
  palette: {
    primary: { main: '#3b82f6' },
    secondary: { main: '#10b981' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});
```

## 📄 License

Based on the research paper: "A Blockchain Framework for Digital Public Infrastructure (DPI): Transforming Identity and Data Exchange in Governance"

## 👥 Credits

© 2025 Transformation Initiative. Designed for clarity.

---

Built with ❤️ for Nepal's Digital Future
