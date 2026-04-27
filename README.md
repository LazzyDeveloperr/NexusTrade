# NexusTrade

NexusTrade is a high-end, animated landing page designed for a modern trading platform (stocks, crypto, forex, and multi-asset). It features a premium dark-themed UI, smooth interactive animations, and glassmorphic design elements aimed at maximizing user trust and conversion rates.

## ✨ Features

- **Pioneering Visuals**: Deep navy and black gradients with subtle glassmorphic panels and neon accents.
- **Hero Section**: Engaging animated SVG chart drawing dynamically and floating 3D-like UI components.
- **Live Market Ticker**: Smooth, infinite scrolling marquee displaying simulated real-time asset prices and volume.
- **Interactive Platform Preview**: 
  - **Pro Charts**: Interactive bar charts with crosshair hover effects, animated tooltips, and time-frame toggles.
  - **Portfolio**: Smooth list animations displaying asset balances.
  - **Order Book**: Real-time simulated order book activity feeds.
- **Advanced Micro-interactions**: Mouse-tracking radial gradient hover effects on feature cards.
- **Animated Statistics**: Scroll-triggered counting animations for trading volume, active users, and execution speed.
- **Mobile Experience**: A sleek phone mockup showcasing the mobile trading interface with floating notification elements.
- **Responsive Design**: Flawless experience across all device sizes using Tailwind CSS.

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://motion.dev/) (via `motion/react`)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

To run this project locally, follow these steps:

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository (if applicable) or download the files.
2. Navigate to the project directory.
3. Install dependencies:

```bash
npm install
```

### Running the Development Server

Start the Vite development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## 📁 Project Structure

```
├── src/
│   ├── components/
│   │   ├── CTA.tsx              # Call-to-action section
│   │   ├── Features.tsx         # Feature cards with mouse hover effects
│   │   ├── Footer.tsx           # Page footer
│   │   ├── Hero.tsx             # Main hero section with animated chart
│   │   ├── MarketPreview.tsx    # Infinite scrolling ticker
│   │   ├── MobileApp.tsx        # Mobile app showcase with mockup
│   │   ├── Navbar.tsx           # Sticky navigation bar
│   │   ├── PlatformPreview.tsx  # Interactive dashboard mockup
│   │   ├── Security.tsx         # Security and trust information
│   │   └── Stats.tsx            # Animated number counters
│   ├── App.tsx                  # Root component piecing everything together
│   ├── index.css                # Global styles and Tailwind configuration
│   └── main.tsx                 # Entry point
├── package.json                 # Project dependencies
└── vite.config.ts               # Vite configuration
```

## 📄 License

This project is licensed under the Apache-2.0 License.
