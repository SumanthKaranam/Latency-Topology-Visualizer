# Latency Topology Visualizer

A Next.js application that visualizes cryptocurrency exchange server locations and real-time/historical latency data across AWS, GCP, and Azure co-location regions using an interactive 3D world map.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue) ![Three.js](https://img.shields.io/badge/Three.js-3D-orange) ![License](https://img.shields.io/badge/License-Confidential-red)

---

## 📋 Table of Contents

- [Features](#-features)
- [Quick Start](#-quick-start)
- [Installation](#-installation)
- [Usage Guide](#-usage-guide)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Bonus Features](#-bonus-features)
- [Troubleshooting](#-troubleshooting)
- [Documentation](#-documentation)

---

## 🎯 Features

### Core Functionality ✅

1. **🌍 Interactive 3D World Map**
   - Fully rotatable, zoomable, and pannable globe
   - Detailed continent outlines with procedural textures
   - Smooth 60 FPS animations
   - Mouse and touch controls

2. **📍 Exchange Server Locations**
   - **16 servers** across **7 major exchanges**:
     - Binance (4 locations)
     - OKX (3 locations)
     - Bybit (4 locations)
     - Deribit (2 locations)
     - Coinbase, Kraken, Huobi (1 each)
   - Click to select and compare servers
   - Color-coded by cloud provider

3. **⚡ Real-time Latency Monitoring**
   - Animated connections with live latency data
   - Color-coded indicators:
     - 🟢 Green (<50ms) - Low latency
     - 🟡 Yellow (50-150ms) - Medium latency
     - 🔴 Red (>150ms) - High latency
   - Updates every 8 seconds
   - Pulsing animations along connections

4. **📊 Historical Latency Trends**
   - Time-series charts with multiple ranges:
     - 1 Hour, 24 Hours, 7 Days, 30 Days
   - Statistics: Min, Max, Average
   - Interactive Recharts visualization
   - Compare any two servers

5. **☁️ Cloud Provider Regions**
   - **14 co-location regions**:
     - AWS (6 regions)
     - GCP (4 regions)
     - Azure (4 regions)
   - Ring markers on globe
   - Provider-specific color coding

6. **🔍 Advanced Filtering**
   - **Search**: Find by exchange name or location
   - **Exchange Filter**: Toggle specific exchanges
   - **Provider Filter**: Filter by AWS, GCP, Azure
   - **Latency Range**: Dual-slider filtering
   - **Layer Toggles**: Control all visibility

7. **📈 Performance Metrics Dashboard**
   - Real-time FPS counter
   - Active connection count
   - Average latency display
   - Live updates

### Bonus Features 🌟

1. **🔥 Latency Heatmap Overlay**
   - Visual heatmap on globe surface
   - Color-coded intensity zones
   - Additive blending for visibility

2. **🌐 Network Topology Graph**
   - Infrastructure connection visualization
   - Exchange-to-region links (cyan)
   - Inter-region connections (magenta)

3. **⚡ Animated Data Flow**
   - Particle animations along paths
   - Color-coded by provider
   - Multiple particles per connection

4. **🌓 Dark/Light Theme Toggle**
   - Seamless theme switching
   - Persistent localStorage preference
   - All components theme-aware

5. **💾 Export Functionality**
   - **CSV**: Historical latency data
   - **JSON**: Complete structured data
   - **TXT**: Human-readable reports
   - Timestamped downloads

---

## 🚀 Quick Start

### Prerequisites

- **Node.js**: 18.x or higher ([Download](https://nodejs.org/))
- **Package Manager**: npm (included with Node.js)

### One-Command Setup

```bash
# Navigate to project, install dependencies, and start
cd latency-topology-visualizer && npm install && npm run dev
```

Then open **http://localhost:3000** in your browser.

---

## 💻 Installation

### Step-by-Step Setup

**1. Navigate to Project Directory**
```bash
cd latency-topology-visualizer
```

**2. Install Dependencies**
```bash
npm install
```

This installs:
- Next.js 16.0, React 19, TypeScript
- Three.js, React Three Fiber, Drei
- Recharts, Zustand, Tailwind CSS, Lucide React

**3. Start Development Server**
```bash
npm run dev
```

Server starts at: **http://localhost:3000**

**4. Build for Production** (optional)
```bash
npm run build
npm start
```

### Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build optimized production bundle |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint code quality checks |

### Verifying Installation

After running `npm run dev`, you should see:
```
✓ Ready in 370ms
Local: http://localhost:3000
```

---

## 🎨 Usage Guide

### Basic Interaction

**3D Map Controls**:

| Action | Desktop | Mobile/Tablet |
|--------|---------|---------------|
| Rotate | Click & drag | One-finger drag |
| Zoom | Scroll wheel | Pinch gesture |
| Pan | Right-click & drag | Two-finger drag |

**Selecting Servers**:
1. Click any exchange marker (colored spheres)
2. Marker enlarges and tooltip appears
3. Click second marker to compare
4. Historical chart appears on right

### Filtering Options

**Control Panel** (left sidebar):

1. **Search Bar**
   - Type: "Binance", "Tokyo", "AWS", etc.
   - Real-time filtering
   - Case-insensitive

2. **Exchange Buttons**
   - Click to toggle on/off
   - Blue = Active, Gray = Inactive
   - Shows: Binance, OKX, Deribit, Bybit, Coinbase, Kraken, Huobi

3. **Provider Buttons**
   - Filter by: AWS, GCP, Azure
   - Click to toggle

4. **Latency Range Sliders**
   - Two sliders: Min and Max
   - Range: 0-500ms
   - Filters active connections

5. **Layer Toggles**
   - ✅ Real-time Latency Connections
   - ✅ Historical Chart Panel
   - ✅ Cloud Region Markers

6. **Bonus Features**
   - 🔥 Latency Heatmap Overlay
   - 🌐 Network Topology Graph
   - ⚡ Animated Data Flow

### Using Bonus Features

**Theme Toggle** (header, top-right):
- Click Sun ☀️ (dark mode) or Moon 🌙 (light mode)
- Changes: backgrounds, text, borders
- Saved to browser

**Export Data** (left sidebar, scroll down):
1. **Export Historical CSV**
   - Requires: Selected server pair
   - Format: Timestamp, Latency (ms)
   
2. **Export JSON Data**
   - Complete application state
   - Real-time + historical data
   
3. **Export Text Report**
   - Human-readable summary
   - Statistics and connection list

### Historical Chart

**Time Range Selection**:
- **1h**: 1-minute intervals (60 data points)
- **24h**: 15-minute intervals (96 data points)
- **7d**: 1-hour intervals (168 data points)
- **30d**: 6-hour intervals (120 data points)

**Statistics Displayed**:
- **Min**: Lowest latency in range
- **Max**: Highest latency in range
- **Avg**: Average latency

---

## 🛠️ Technology Stack

### Core Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 16.0 | React framework with App Router |
| **React** | 19 | UI library |
| **TypeScript** | 5.0 | Type safety |
| **Three.js** | Latest | WebGL 3D graphics |
| **React Three Fiber** | Latest | React renderer for Three.js |
| **@react-three/drei** | Latest | Helper components |
| **Recharts** | Latest | Data visualization charts |
| **Zustand** | Latest | State management (~1KB) |
| **Tailwind CSS** | Latest | Utility-first styling |
| **Lucide React** | Latest | Icon library |

### Why These Technologies?

- **Next.js**: Server-side rendering, optimized builds, excellent DX
- **TypeScript**: Catches bugs early, better IDE support
- **Three.js**: Industry standard for WebGL 3D
- **Zustand**: Lightweight, no boilerplate, fast
- **Tailwind**: Rapid UI development, consistent design

---

## 📁 Project Structure

```
latency-topology-visualizer/
│
├── app/                           # Next.js App Router
│   ├── layout.tsx                # Root layout + ThemeProvider
│   ├── page.tsx                  # Main application page
│   ├── globals.css               # Global styles + themes
│   └── fonts/                    # Geist font files
│
├── components/
│   ├── 3d/                       # Three.js 3D Components
│   │   ├── Scene.tsx            # Main 3D scene orchestrator
│   │   ├── Globe.tsx            # Earth globe with continents
│   │   ├── ExchangeMarker.tsx   # Server location markers
│   │   ├── LatencyConnection.tsx # Animated latency lines
│   │   ├── RegionMarker.tsx     # Cloud region rings
│   │   ├── LatencyHeatmap.tsx   # 🔥 Heatmap overlay (BONUS)
│   │   ├── NetworkTopology.tsx  # 🌐 Topology graph (BONUS)
│   │   └── DataFlow.tsx         # ⚡ Data flow particles (BONUS)
│   │
│   ├── ui/                       # UI Components
│   │   ├── ControlPanel.tsx     # Filters & search
│   │   ├── HistoricalChart.tsx  # Time-series chart
│   │   ├── Legend.tsx           # Color legend
│   │   ├── PerformanceMetrics.tsx  # Performance dashboard
│   │   ├── ExportPanel.tsx      # 💾 Export controls (BONUS)
│   │   └── ThemeToggle.tsx      # 🌓 Theme button (BONUS)
│   │
│   ├── ThemeProvider.tsx         # 🌓 Theme context (BONUS)
│   └── RealtimeUpdater.tsx       # Data update loop
│
├── lib/
│   ├── data/
│   │   ├── exchanges.ts         # 16 exchange servers
│   │   ├── regions.ts           # 14 cloud regions
│   │   └── latency.ts           # Latency simulation
│   ├── store.ts                 # Zustand state management
│   └── utils.ts                 # Utility functions
│
├── types/
│   └── index.ts                 # TypeScript definitions
│
├── public/                       # Static assets
├── README.md                     # This file
├── DOCUMENTATION.md              # Detailed technical docs
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── tailwind.config.ts            # Tailwind config
└── next.config.ts                # Next.js config
```

---

## 🌟 Bonus Features

All 5 bonus features are fully implemented:

### 1. 🔥 Latency Heatmap Overlay

**Purpose**: Visual representation of latency hotspots

**Implementation**:
- Canvas-based radial gradients
- Overlaid on globe surface
- Additive blending mode

**Colors**:
- Green: <50ms
- Yellow: 50-150ms
- Red: >150ms

**Toggle**: Control Panel → Bonus Features → "🔥 Latency Heatmap Overlay"

### 2. 🌐 Network Topology Graph

**Purpose**: Show network infrastructure connections

**Implementation**:
- Dashed lines connecting nodes
- Exchange → Region links (cyan)
- Region ↔ Region links (magenta, same provider)

**Toggle**: Control Panel → Bonus Features → "🌐 Network Topology Graph"

### 3. ⚡ Animated Data Flow

**Purpose**: Visualize data packet movement

**Implementation**:
- Particle system along curves
- 5 particles per connection
- Animated with useFrame
- Color-coded by provider

**Toggle**: Control Panel → Bonus Features → "⚡ Animated Data Flow"

### 4. 🌓 Dark/Light Theme Toggle

**Purpose**: User preference for UI theme

**Implementation**:
- React Context with state
- localStorage persistence
- All components theme-aware

**Usage**: Click Sun/Moon icon (top-right header)

**Themes**:
- **Dark**: Gray backgrounds, white text (default)
- **Light**: White backgrounds, dark text

### 5. 💾 Export Functionality

**Purpose**: Download data for analysis

**Formats**:

1. **CSV** (Historical Latency)
   - Columns: Timestamp, Latency (ms)
   - For: Excel, Google Sheets
   
2. **JSON** (Complete Data)
   - Real-time latency
   - Historical data
   - Statistics
   - Metadata
   
3. **TXT** (Human Report)
   - Summary statistics
   - Connection list
   - Server information

**Usage**: Left sidebar → Export Panel (scroll down)

---

## 🐛 Troubleshooting

### 3D Scene Not Loading

**Symptoms**: Black screen, "Loading..." message persists

**Solutions**:
1. ✅ Check WebGL support: https://get.webgl.org/
2. ✅ Update browser (Chrome 90+, Firefox 88+, Safari 14+)
3. ✅ Update graphics drivers
4. ✅ Disable browser extensions
5. ✅ Check console (F12) for errors

### Performance Issues (Low FPS)

**Symptoms**: Laggy interactions, low FPS count

**Solutions**:
1. ✅ Reduce connections using filters
2. ✅ Disable bonus features (Heatmap, Data Flow)
3. ✅ Close other browser tabs
4. ✅ Check Performance Metrics panel
5. ✅ Use desktop browser (better GPU)

### Historical Chart Not Showing

**Symptoms**: Right sidebar empty or shows tip

**Solutions**:
1. ✅ Enable "Historical Chart Panel" in Layer Toggles
2. ✅ Click TWO different exchange markers
3. ✅ Wait 1-2 seconds for generation
4. ✅ Check console for errors

### Build/Install Errors

**Symptoms**: npm install or build fails

**Solutions**:
```bash
# Clean reinstall
rm -rf node_modules .next package-lock.json
npm install

# Check Node version (must be 18+)
node --version

# Try with legacy peer deps
npm install --legacy-peer-deps
```

### Theme Not Switching

**Symptoms**: Toggle doesn't change colors

**Solutions**:
1. ✅ Hard refresh: Ctrl+Shift+R (Win) / Cmd+Shift+R (Mac)
2. ✅ Clear localStorage: F12 → Application → Storage → Clear
3. ✅ Check console for errors
4. ✅ Verify ThemeProvider in layout.tsx

### iPad/Tablet Issues

**Symptoms**: Can't scroll to see all filters

**Solutions**:
- ✅ Scroll left sidebar vertically (thin scrollbar visible)
- ✅ Use landscape orientation for better layout
- ✅ Collapse Control Panel sections (eye icon)
- ✅ All controls accessible via scroll

---

## 📊 Data & Assumptions

### Latency Simulation

**Method**: Geographic distance-based calculation

**Formula**:
```
Base Latency = Distance (km) × 0.01 ms
Actual Latency = Base ± Random(0, 20) ms
```

**Updates**: Every 8 seconds

**Historical**: Generated retroactively with realistic patterns

**Note**: For production, integrate real network monitoring APIs:
- Cloudflare Radar API
- Pingdom API
- Custom monitoring solutions

### Server Locations

Based on publicly known data center locations for each exchange and cloud provider.

### Color Coding

| Latency | Color | Range |
|---------|-------|-------|
| Low | 🟢 Green | < 50ms |
| Medium | 🟡 Yellow | 50-150ms |
| High | 🔴 Red | > 150ms |

---

## 🚀 Performance

### Optimizations

- ✅ Dynamic imports (no SSR for Three.js)
- ✅ React.useMemo for heavy calculations
- ✅ Three.js object reuse (not recreation)
- ✅ Conditional rendering based on filters
- ✅ Mobile-optimized polygon counts
- ✅ 60 FPS target with useFrame

### Benchmarks

- **Desktop**: 55-60 FPS (all features enabled)
- **Tablet (iPad Pro)**: 45-55 FPS
- **Mobile**: 30-45 FPS (optimized)

---

## 📱 Responsive Design

### Breakpoints

- **Mobile**: < 768px (vertical stacking, scrollable sidebars)
- **Tablet**: 768px - 1024px (optimized 2-column layout)
- **Desktop**: > 1024px (full 3-column layout)

### Mobile Optimizations

- Touch controls (pinch, drag, swipe)
- Scrollable sidebars with custom scrollbar
- Collapsible panels (Control Panel has hide/show)
- Responsive font sizes
- Optimized WebGL rendering

---

## 📄 License & Confidentiality

**Created for**: GoQuant Recruitment Process  
**Status**: Confidential - Do Not Distribute  
**Author**: Technical Assessment Candidate  
**Contact**: careers@goquant.io

---

## 📖 Documentation

For detailed technical documentation, architecture, flow diagrams, and implementation details, see:

**[DOCUMENTATION.md](./DOCUMENTATION.md)**

Includes:
- Architecture overview
- State management flow
- Component hierarchy
- Data flow diagrams
- Code structure explanation
- Development guidelines

---

## 🎉 Getting Help

**Issues or Questions?**
1. Check this README first
2. See DOCUMENTATION.md for technical details
3. Check browser console for errors
4. Contact: careers@goquant.io

---

**Enjoy exploring the Latency Topology Visualizer!** 🌍✨
