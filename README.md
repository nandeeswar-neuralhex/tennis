# TennisPro - Tennis Video Analysis App

A stunning, mobile-first web application for tennis video analysis with AI-powered insights. This is a **demo/mock application** showcasing beautiful UI/UX design and smooth animations.

## ✨ Features

### 🔐 Authentication Flow
- Beautiful splash screen with tennis ball animation
- Welcome screen with call-to-action
- Login/Signup screens with floating labels
- Mock authentication (any credentials work)
- Persistent auth state with localStorage

### 🏠 Main Application
- **Dashboard**: Quick stats, recent analyses, and upload CTA
- **Video Upload**: Drag-and-drop interface with analysis type selection
- **Analysis Loading**: Animated progress with step-by-step feedback
- **Analysis Results**: Comprehensive tennis metrics including:
  - Overall performance score with circular progress
  - Detailed stroke analysis (Forehand, Backhand, Serve, Volley)
  - Movement & footwork metrics with court heat map
  - Rally analysis and performance trends
  - AI-generated insights and tips
  - Interactive charts and visualizations
- **History**: Browse past analyses with search and filters
- **Profile**: User settings and preferences

### 🎨 Design Features
- Mobile-first responsive design (max-width 430px)
- Dark theme with tennis green accents (#10B981)
- Bottom navigation (like native mobile apps)
- Smooth page transitions and animations
- Card-based UI with shadows and rounded corners
- Micro-interactions and haptic-like feedback
- Loading skeletons and empty states

## 🚀 Tech Stack

- **React** - UI framework
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **React Router** - Navigation
- **Lucide React** - Beautiful icons

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎮 Usage

1. Open the app in your browser (optimized for mobile viewport)
2. Sign up or log in with any credentials (mock authentication)
3. Explore the dashboard with demo data
4. Upload a "video" to see the analysis flow
5. View comprehensive analysis results with charts
6. Browse history and manage profile settings

## 📱 Best Viewed On

- Mobile devices (iOS/Android)
- Chrome DevTools mobile emulator
- Desktop browsers with mobile viewport (max-width: 430px)

## 🎯 Mock Data

All data in this application is mock/demo data:
- User profiles
- Analysis results
- Video metadata
- Performance metrics

No actual video processing or API calls are made.

## 🎨 Color Palette

- **Primary**: #10B981 (Tennis Green)
- **Background**: #0F172A (Dark Blue)
- **Card Background**: #1E293B (Slate)
- **Accent**: #3B82F6 (Blue)
- **Success**: #22C55E (Green)
- **Warning**: #F59E0B (Orange)
- **Error**: #EF4444 (Red)

## 📂 Project Structure

```
src/
├── components/
│   ├── common/        # Reusable components (Button, Card, Input)
│   ├── charts/        # Chart components
│   ├── layout/        # Layout components (BottomNav)
│   └── analysis/      # Analysis-specific components
├── pages/
│   ├── auth/          # Authentication pages
│   ├── dashboard/     # Dashboard page
│   ├── upload/        # Upload flow
│   ├── analysis/      # Analysis results and loading
│   ├── history/       # Past analyses
│   └── profile/       # User profile
├── context/           # React context (Auth)
├── data/              # Mock data files
├── App.jsx            # Main app component with routes
└── main.jsx           # Entry point
```

## 🤝 Contributing

This is a demo application. Feel free to use it as inspiration for your own projects!

## 📄 License

MIT

---

**Made with ❤️ and 🎾**
