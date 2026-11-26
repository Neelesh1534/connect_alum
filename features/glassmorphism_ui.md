# 🎨 Ultra-Premium Glassmorphism Design System

## Overview
ConnectAlum features a modern, ultra-premium glassmorphism design system built with CSS custom properties, backdrop filters, dynamic mesh gradients, and curated Google Fonts.

## Core Elements
- **Typography**: `Plus Jakarta Sans` & `Outfit` imported via Google Fonts.
- **Glassmorphism Tokens**:
  - `backdrop-filter: blur(16px)`
  - `background: rgba(255, 255, 255, 0.75)` (Light) / `rgba(15, 23, 42, 0.75)` (Dark)
  - `box-shadow: 0 10px 30px -10px rgba(37, 99, 235, 0.08)`
- **Floating Glass Navbar** (`frontend/src/components/Navbar/Navbars.jsx`):
  - Floating header bar with active indicator dots, search pill inputs, and reactive notification dropdowns.
- **Portal Layouts**:
  - `StudentLayout.jsx` and `AlumniLayout.jsx` featuring glass sidebars with glowing active indicator bars and micro-interaction hover transforms.

## CSS Architecture
- `frontend/src/index.css`
- `frontend/src/components/Navbar/Navbar.css`
