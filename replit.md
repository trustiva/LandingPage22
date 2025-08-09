# Migration Platform

## Overview
This project is a comprehensive multilingual migration platform designed to assist users in selecting destination countries and navigating immigration processes. It features a modern, minimalist interface with enhanced country selection capabilities, supporting both Persian (RTL) and English languages. The platform provides detailed visa information, process steps, and specialized guidance for various countries, including a full replication of the ApplyBoard user experience for both public-facing pages (homepage, country-specific pages, study abroad page) and the post-login dashboard. 

**Latest Enhancement (August 2025)**: Complete ApplyBoard program search system clone with PostgreSQL database integration, featuring comprehensive program listings, advanced filtering, real-time search, and exact ApplyBoard visual design. The business vision is to provide a seamless and informative journey for international students and immigrants, leveraging a familiar and trusted interface like ApplyBoard's to maximize user engagement and trust.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built with React and TypeScript, leveraging Vite for fast development and bundling. Wouter is used for lightweight client-side routing, creating a single-page application experience. Styling is managed with Tailwind CSS, augmented by Shadcn/ui for UI components built on Radix UI primitives. The application supports dual languages (Persian and English) with full RTL support for Persian, including automatic layout direction changes and specific font integrations (Vazirmatn for Persian, Inter for English). State management utilizes TanStack Query for server state and caching, and React Context for local state like language switching. Custom hooks are employed for reusable logic. UI/UX design emphasizes a minimalist aesthetic, interactive country flag selection, responsive design, smooth animations, and accessibility (ARIA compliance).

### Backend Architecture
The backend is a RESTful API server developed with Express.js and TypeScript, utilizing ESM Modules. Features comprehensive program search API endpoints with advanced filtering, sorting, and pagination. The storage layer implements a complete interface for managing institutions, programs, applications, and user data with PostgreSQL integration.

### Database & ORM
The project uses PostgreSQL as the primary database with complete schema implementation for:
- **Institutions**: Canadian colleges/universities with multilingual support (English/Persian)
- **Programs**: Educational programs with detailed metadata, pricing, requirements, and intake information
- **Program Levels**: Certificate, diploma, and degree classifications
- **Fields of Study**: Academic disciplines with categorization
- **Applications**: User application tracking and management
- **Saved Programs**: User favorites and wishlist functionality
- **Search History**: Analytics and user behavior tracking

Drizzle ORM provides type-safe SQL query builder and schema management with Neon Database integration. All data models support bilingual content (English and Persian) with comprehensive relationships and indexing.

## External Dependencies

### UI Components
- **Radix UI**: Headless component primitives.
- **Embla Carousel**: Touch-friendly carousel.
- **Lucide React**: Icon library.
- **Class Variance Authority**: Utility for building variant-based component APIs.

### Development Tools
- **ESBuild**: Fast bundling.
- **TSX**: TypeScript execution for development server.
- **PostCSS + Autoprefixer**: CSS processing.
- **Font Awesome**: Icon library.

### Styling & Fonts
- **Google Fonts**: Vazirmatn (Persian) and Inter (English).
- **Tailwind Plugins**: Extended functionality.

### Database & Backend
- **Neon Serverless**: Cloud PostgreSQL database provider.
- **Drizzle Kit**: Database migration and development tools.
- **Zod**: Runtime type validation.
- **Express Session**: Session management middleware.

### Development Environment
- **Replit Integration**: Cloud development environment support.
- **Vite Plugins**: Runtime error overlay and development tools.
- **TypeScript Compiler**: Strict type checking.