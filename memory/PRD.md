# Synq - Metal NFC Business Cards Landing Page

## Original Problem Statement
Build a landing page for a business doing metal NFC business cards.

## User Requirements
- Business Name: Synq
- Colors: Black and Red
- Sections: Hero, Pricing (40€), Software Features, Contact Form
- Features: Lead capture, automated follow-ups
- Contact form for software pricing and B2B inquiries

## Architecture
- **Frontend**: React with Framer Motion animations, Shadcn UI components
- **Backend**: FastAPI with MongoDB
- **Styling**: Tailwind CSS with dark theme

## What's Been Implemented (Dec 2025)
- [x] Sticky glassmorphic header with navigation
- [x] Hero section with floating metal card animation
- [x] Features section (6 cards: NFC tap, lead capture, automated follow-ups, analytics, instant updates, notifications)
- [x] Pricing section (€40 Metal Card + Enterprise/B2B custom pricing)
- [x] Contact form with inquiry types (Card Order, Software Pricing, B2B, General)
- [x] Backend API for contact form submissions (/api/contact)
- [x] Mobile responsive design with hamburger menu
- [x] Toast notifications for form feedback

## API Endpoints
- `POST /api/contact` - Submit contact inquiry
- `GET /api/contact` - Retrieve all inquiries

## Tech Stack
- React 19, Framer Motion, Tailwind CSS
- FastAPI, Motor (MongoDB async driver)
- Lucide React icons, Sonner toasts

## Prioritized Backlog
### P0 (Complete)
- Landing page with all sections

### P1 (Future)
- Email notifications for form submissions
- Admin dashboard for viewing inquiries
- Integration with payment provider for card orders

### P2 (Nice to have)
- Blog section
- FAQ section
- Multi-language support
