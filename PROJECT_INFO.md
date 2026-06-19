# WebRedone Static Website - Project Information

## Overview

This is a modern, responsive website for **WebRedone**, a full-stack web development studio specializing in custom WordPress development, React applications, and web animations. The site is built using Next.js 15 with TypeScript and features a sophisticated design system with custom animations and interactive elements.

## Technology Stack

### Core Technologies

- **Next.js 15.1.0** - React framework with App Router
- **React 19.0.0** - Latest React version
- **TypeScript 5** - Type safety and development experience
- **Tailwind CSS 3.4.1** - Utility-first CSS framework

### Key Dependencies

- **MDX** - Markdown with JSX for content management
- **Embla Carousel** - Touch-friendly carousel component
- **Perlin.js** - Noise generation for animated canvas effects
- **Class Variance Authority (CVA)** - Component variant management
- **Gray Matter** - Frontmatter parsing for MDX files
- **Next MDX Remote** - Server-side MDX rendering

### Development Tools

- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Turbopack** - Fast development builds

## Project Structure

```
webredone-static/
├── app/
│   ├── (pages)/                 # Route groups
│   │   ├── layout.tsx          # Root layout with fonts and navigation
│   │   ├── page.tsx            # Homepage
│   │   └── portfolio/
│   │       └── [slug]/
│   │           └── page.tsx    # Dynamic portfolio pages
│   ├── components/             # React components
│   │   ├── Home/              # Homepage sections
│   │   ├── layout/            # Navigation and footer
│   │   ├── Button/            # Reusable button component
│   │   ├── SVG/               # Icon components
│   │   └── Sections/          # Shared sections
│   ├── data/
│   │   └── portfolio/         # MDX portfolio content
│   ├── utils/                 # Utility functions
│   └── globals.css           # Global styles and Tailwind
├── public/                   # Static assets
└── Configuration files
```

## Key Features

### 1. Homepage Sections

- **Hero Section** - Animated canvas background with gradient overlay
- **What We Do** - Interactive carousel showcasing services
- **Theme Redone Entry** - Promotional section for open-source WordPress theme
- **Who We Work With** - Client showcase
- **Why WebRedone** - Value proposition
- **Clients** - Brand logos display
- **Contact CTA** - Call-to-action section

### 2. Interactive Elements

- **Animated Canvas Grid** - Perlin noise-based particle animation
- **Responsive Carousel** - Touch-friendly service showcase
- **Mobile Navigation** - Hamburger menu with smooth animations
- **Button Variants** - Multiple button styles with hover effects

### 3. Portfolio System

- **MDX-based Content** - Structured portfolio case studies
- **Dynamic Routing** - `/portfolio/[slug]` pages
- **Image Optimization** - Next.js Image component integration
- **SEO Metadata** - Dynamic meta tags generation

## Design System

### Color Palette

- **Primary Brand**: `#162838` (dark blue)
- **Secondary**: `#1d81cc` (blue)
- **Success**: `#5e7f2c` (green)
- **Silver**: `#f2edf5` (light gray)
- **Text**: `#7c7c7c` (medium gray)

### Typography

- **Primary Font**: Montserrat (400, 700)
- **Secondary Font**: Raleway (100-800, normal/italic)
- **Responsive Scaling**: Mobile-first approach with breakpoint-specific sizes

### Layout

- **Container Max Width**: 1470px
- **Breakpoints**:
  - Mobile: < 720px
  - Tablet: 720px - 1250px
  - Desktop: 1250px - 1520px
  - Large: > 1520px

## Component Architecture

### Button Component

- **Variants**: base, white, gradient, cta, brand, secondary, submit, brand-outline
- **Features**: Loading states, icon support, accessibility
- **Styling**: CVA-based variant system

### Navigation

- **Responsive Design**: Desktop horizontal, mobile hamburger
- **Active States**: Current page highlighting
- **Accessibility**: ARIA labels and keyboard navigation

### Carousel System

- **Responsive Breakpoints**: Different configurations per screen size
- **Touch Support**: Mobile-friendly interactions
- **Navigation**: Previous/next buttons with disabled states

## Content Management

### Portfolio Content

- **Format**: MDX files with frontmatter
- **Structure**: Hero, sections with text/image pairs
- **Metadata**: SEO titles, descriptions, breadcrumbs
- **Images**: Optimized with Next.js Image component

### Example Portfolio Structure

```yaml
---
slug: '/portfolio/nulife'
title: 'NuLife case study - Landing page redesign'
description: 'Case study for NuLife Recovery website redesign'
heroText: 'NuLife'
heroImage: '/img/portfolio/nulife/hero.jpg'
breadcrumbs: [...]
sections:
  - type: 'text-image'
    title: 'ABOUT NULIFE'
    text: '...'
    image: { url: '...', alt: '...' }
---
```

## Performance Optimizations

### Image Optimization

- Next.js Image component with automatic optimization
- WebP format for better compression
- Responsive image sizing

### Font Loading

- Google Fonts with `display: swap`
- Preloaded critical fonts
- Variable font support

### Animation Performance

- Canvas-based animations for smooth performance
- CSS transforms for hardware acceleration
- Optimized carousel with minimal re-renders

## Development Workflow

### Scripts

- `npm run dev` - Development server with Turbopack
- `npm run build` - Production build
- `npm run start` - Production server
- `npm run lint` - ESLint checking

### Code Quality

- TypeScript for type safety
- ESLint for code consistency
- Component-based architecture
- Utility-first CSS approach

## SEO & Accessibility

### SEO Features

- Dynamic meta tags
- Structured data ready
- Optimized images
- Fast loading times

### Accessibility

- ARIA labels and roles
- Keyboard navigation support
- Semantic HTML structure
- Color contrast compliance
- Screen reader friendly

## Deployment Considerations

### Static Generation

- Portfolio pages use `generateStaticParams`
- MDX content pre-rendered at build time
- Optimized for static hosting

### Environment Requirements

- Node.js 18+
- Modern browser support
- Static file hosting capability

## Future Enhancements

### Potential Improvements

- Blog system integration
- Contact form functionality
- CMS integration for content management
- Advanced animations and interactions
- Performance monitoring
- Analytics integration

## Business Context

WebRedone is a Serbian-based web development studio specializing in:

- Custom WordPress development
- React/JavaScript applications
- Web animations (SVG, Canvas, CSS)
- Performance optimization
- SEO and accessibility

The website serves as both a portfolio showcase and lead generation tool, demonstrating the company's technical capabilities and design expertise.
