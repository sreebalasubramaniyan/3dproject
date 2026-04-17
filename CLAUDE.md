# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Interactive 3D solar system visualization using Three.js. Features all 8 planets plus the Sun with realistic sizing, orbital layouts, and smooth camera transitions. Users can click planets or use the navbar to focus on specific planets.

## Tech Stack

- **3D Engine**: Three.js (r128 via CDN)
- **Controls**: Three.js OrbitControls (via CDN)
- **Rendering**: WebGL with antialiasing, PCFSoftShadowMap
- **Fonts**: Google Fonts (Orbitron, Exo 2)
- **No build system** - static HTML file

## Key Files

- `index.html` - Complete application (HTML + CSS + JS)

## Development

Simply open `index.html` in a browser. For local server (recommended):
```bash
cd C:/Users/Admin/Desktop/WEB/3dwebsite
npx serve .
# or
python -m http.server 8000
```

## Architecture

### Scene Components
- **Sun**: Central point light source with pulsing corona effect
- **Planets**: 9 objects (Sun + 8 planets) with varied sizes, rotation speeds, and axial tilts
- **Saturn rings**: Multi-layered ring system with inner/main/outer rings
- **Stars**: 15,000 particles with color variation + subtle nebula background
- **Atmospheric glow**: Each planet has dual-layer glow effect

### Planet Data Structure
Each planet has: `key`, `x/y/z position`, `size`, and type flags (`isSun`, `isGas`, `isIce`)

### Interaction System
- **Navbar planets**: Click to smoothly transition camera to focus on that planet
- **Hover**: Planets scale up 1.15x with smooth lerp transition
- **Click**: Camera focuses on planet, info panel slides in from left
- **OrbitControls**: Full camera control (rotate, zoom, pan) always available

### Camera Focus System
- `targetCameraPosition` and `targetLookAt` for smooth transitions
- `isTransitioning` flag controls lerp-based camera movement
- Transitions complete when camera is within 0.5 units of target

## Customization

### Planet Colors
```javascript
planetData[key].color = 0xRRGGBB;
```

### Planet Sizes (in scene units)
```javascript
planetConfigs = [
    { key: 'sun', size: 12 },
    { key: 'mercury', size: 1.4 },
    // ... sizes range from 1.4 to 7
];
```

### Spacing
Planets are positioned on X-axis at: 0, 35, 55, 80, 105, 150, 200, 245, 290

## UI Elements

- **Navigation**: Fixed top bar with clickable planet names
- **Hero**: Title section with gradient text
- **Planet Panel**: Glassmorphism card with stats and description
- **Tooltip**: Hover indicator showing planet name
- **Loading Screen**: Animated spinner on initial load