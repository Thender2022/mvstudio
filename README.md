# Mila V. Studio

Independent Digital Development Studio

**Understand the business. Build what it needs.**

Mila V. Studio (MVS) is an independent digital development
studio focused on building thoughtful websites, connected
business systems, and digital solutions that help businesses
connect with customers, simplify operations, and grow.

This repository contains the official Mila V. Studio website
and serves as the foundation for its evolving digital
infrastructure.

---

## Project Overview

The MVS website is designed to:

- Establish a professional and recognizable brand presence.
- Communicate the studio's business-first approach.
- Present services and transparent starting prices.
- Showcase previous design and development projects.
- Generate qualified client inquiries.
- Encourage complimentary consultations.
- Provide a scalable foundation for future business systems.

The studio primarily serves contractors, home service businesses,
health and fitness professionals, personal service businesses,
and independent brands.

---

## Technology Stack

| Technology | Purpose |
| :--- | :--- |
| Next.js | Application framework |
| React | Component-based user interface |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling and responsive design |
| Next.js App Router | Routing and page architecture |
| Next.js Image | Image optimization |
| Next.js Font | Typography optimization |
| Intersection Observer API | Scroll reveal animations |
| ESLint | Code quality |
| Git | Version control |
| GitHub | Source code repository |
| Vercel | Planned deployment platform |

---

## Website Structure

### Home

Introduces Mila V. Studio, its philosophy, services,
selected work, development process, and consultation offering.

### Services

Provides detailed information about:

- Website design and development
- Business systems and integrations
- Essential, Professional, and Custom packages
- Optional monthly care plans
- Frequently asked questions
- Complimentary consultations

### Our Work

Showcases previous client projects across custom development
and platform-based implementations.

Featured projects include:

- By Grace — Skateboarding and e-commerce
- FawkYuMean — Apparel and headless e-commerce
- The Quesadilla Calling — Food, hospitality, and Squarespace

The portfolio communicates both visual design and the
business functionality behind each project.

### About

Introduces the studio, founder, professional experience,
creative background, and guiding business principles.

### Contact

Provides a dedicated client inquiry experience and explains
the complimentary consultation process.

The frontend inquiry form is built. Backend submission and
email delivery are pending integration.

---

## Project Architecture

The project uses a modular component-based architecture
with reusable layouts and a centralized design system.

```text
mvstudio/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── work/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── About.tsx
│   ├── Approach.tsx
│   ├── CarePlans.tsx
│   ├── ConsultationCTA.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── Founder.tsx
│   ├── Hero.tsx
│   ├── InquiryForm.tsx
│   ├── Nav.tsx
│   ├── Portfolio.tsx
│   ├── Pricing.tsx
│   ├── Process.tsx
│   ├── ServiceDetails.tsx
│   ├── Services.tsx
│   ├── StudioPrinciples.tsx
│   └── Work.tsx
├── hooks/
│   └── useReveal.ts
├── public/
│   └── images/
│       └── projects/
│           ├── fym.webp
│           ├── grace.webp
│           └── qc.webp
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

The structure above highlights the primary application files.
Additional supporting components and configuration files
may exist as development progresses.

---

## Design System

The Mila V. Studio visual identity is editorial,
minimal, intentional, and business-focused.

### Color Palette

| Color | Hex | Purpose |
| :--- | :--- | :--- |
| Studio Ivory | `#F5F2EA` | Primary background |
| Carbon | `#25231F` | Typography and dark sections |
| Champagne Gold | `#C2A875` | Brand accents and primary actions |
| Soft Ivory | `#EDE9E0` | Supporting backgrounds |

Brand colors and typography are maintained centrally
through Tailwind CSS theme tokens in `app/globals.css`.

### Typography

- Cormorant Garamond — Headlines and editorial typography
- DM Sans — Body copy, navigation, buttons, and interface elements

### Visual Direction

- Editorial typography
- Balanced composition
- Thoughtful negative space
- Subtle gold accents
- Restrained borders and corner radii
- Consistent navigation and calls to action
- Real project imagery
- Subtle scroll-based animations

The design prioritizes clarity, credibility, usability,
and conversion rather than unnecessary visual decoration.

---

## Development Principles

### Business First

Understand the client's goals, operations, and customer
journey before recommending a technical solution.

### Purposeful Development

Every feature and design decision should serve a
meaningful business or user need.

### Maintainable Architecture

Use modular components, reusable patterns, and centralized
styling to reduce unnecessary complexity.

### Technology Independence

Select the technology that best fits the business rather
than forcing every project into the same platform.

### Accessibility

Design with readable typography, accessible navigation,
semantic markup, responsive layouts, and reduced-motion
preferences in mind.

### Scalability

Maintain a foundation that can evolve as the studio's
services and operational requirements grow.

---

## Getting Started

### Prerequisites

- Node.js compatible with the installed Next.js version
- npm
- Git

### Installation

Install project dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Open the application at:

```text
http://localhost:3000
```

### Production Build

Generate a production build:

```bash
npm run build
```

Run the production application locally after building:

```bash
npm run start
```

### Code Quality

Run ESLint:

```bash
npx eslint .
```

Run TypeScript type checking:

```bash
npx tsc --noEmit
```

---

## Environment Variables

Environment variables will be introduced as backend
services and third-party integrations are implemented.

Sensitive credentials must remain outside version control.

Use local environment files such as:

```text
.env.local
```

Production environment variables should be configured
through the deployment platform.

Never commit:

- API keys
- Payment credentials
- Email service credentials
- Database connection strings
- Client information
- Internal business documentation

---

## Current Development Status

The project is currently in active development.

### Phase 1 — Website Foundation

- [x] Brand identity and visual direction
- [x] Centralized design system
- [x] Homepage
- [x] Services page
- [x] Service packages and pricing
- [x] Monthly care plan presentation
- [x] Portfolio page
- [x] About page
- [x] Founder biography
- [x] Studio philosophy
- [x] Contact page
- [x] Inquiry form frontend
- [x] Shared navigation and footer
- [x] Reusable consultation components
- [x] Responsive layout foundation
- [x] Scroll reveal animations

### Phase 2 — Refinement

- [ ] Complete navigation and CTA consistency review
- [ ] Complete responsive testing across devices
- [ ] Complete accessibility review
- [ ] Optimize images and loading performance
- [ ] Refine SEO and page metadata
- [ ] Configure social sharing images
- [ ] Generate sitemap and robots configuration
- [ ] Add final founder photography
- [ ] Finalize favicon and brand assets
- [ ] Complete code cleanup
- [ ] Verify production build

### Phase 3 — Launch

- [ ] Register and connect production domain
- [ ] Configure professional business email
- [ ] Implement inquiry form backend
- [ ] Implement email delivery
- [ ] Implement server-side validation and spam protection
- [ ] Configure analytics
- [ ] Publish on Vercel
- [ ] Complete production functionality testing
- [ ] Configure search engine indexing

### Phase 4 — Business Infrastructure

Potential future development may include:

- Client onboarding systems
- Consultation scheduling
- Inquiry and lead management
- Proposal management
- Project tracking
- Invoice generation
- Billing and payment infrastructure
- Recurring service subscriptions
- Client dashboard
- Internal administration dashboard
- Workflow automation

These features are planned extensions and are not part
of the current website implementation.

---

## Version Control

Git is used to track project development and maintain
a reliable history of changes.

The recommended development workflow is:

1. Develop and test changes locally.
2. Review modified files.
3. Run relevant code quality checks.
4. Commit changes with descriptive messages.
5. Push changes to GitHub.
6. Review the deployment when connected to Vercel.

The `main` branch serves as the primary stable branch.

Feature branches may be introduced for larger
development tasks and future backend systems.

### Example Commit Messages

```text
feat: build services and pricing page
feat: introduce client inquiry form
style: refine homepage typography
fix: resolve navigation layout issue
refactor: standardize reusable components
docs: update project README
```

---

## Deployment

Vercel is the planned deployment platform.

The GitHub repository will serve as the source for
future production deployments.

Production deployment remains pending final testing,
domain configuration, and backend integration.

---

## Founder

**Tyrone Henderson**

Founder and Developer — Mila V. Studio

Combining creative experience, custom web development,
e-commerce systems, and practical business understanding
to build purposeful digital solutions.

---

## Ownership

Copyright © 2026 Mila V. Studio.

All rights reserved.

The Mila V. Studio application source code, studio branding,
and original studio content are proprietary unless
otherwise specified.

Third-party dependencies and client portfolio materials
remain subject to their respective ownership and licensing
terms.

---

## Studio Philosophy

Independent by design. Intentional by nature.

Design gets attention.
The system behind it gets clients.# mvstudio
