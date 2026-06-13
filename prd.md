# ISRA — Product Requirements Document (PRD)

**Version:** 1.1  
**Date:** June 2026  
**Prepared by:** Sayyid Rafid Al Hadi  
**Stack:** React · TypeScript · nextjs  
**Status:** Draft

---

## 1. Product Overview

**ISRA (Islamic Service & Research Association)** is a comprehensive institutional web platform for one of Kerala's most prominent Islamic educational organizations. Founded in **2009** and located at **Umarkhadi Nagar, Beach Road, Vatanappally, Thrissur District, Kerala — Pin: 680 614**, ISRA is a hub for educational excellence combining secular and spiritual education, with a strong focus on empowering women scholars.

**Tagline:** *"Shaping leaders. Transforming lives."*  
**Live Website:** [www.isravty.com](http://www.isravty.com)  
**Email:** isravty@gmail.com  
**Phone:** +91 99461 34424

The platform serves students, alumni, donors, administrators, and subscribers — unifying programmes, events, news, admissions, donations, and community achievements under a single digital presence.

---

## 1.1 Institutional Identity

### Hero Copy
> *"Welcome to ISRA — Shaping leaders. Transforming lives."*  
> *Islamic Service & Research Association*

### About ISRA
Founded in 2009 and nestled in the picturesque environment of Vatanappally, Thrissur, ISRA is a sought-after destination for all-round educational and social activities. With multidisciplinary courses that combine secular and spiritual education, ISRA brings up a generation of well-trained scholars — especially women — ready to take on the challenges of the modern world.

**Two decades of educational legacy.** Result-oriented vision and well-directed leadership have garnered the attention and trust of people from all walks of life.

### ISRA Vision 2030
ISRA Vision 2030 envisions a holistic educational environment producing intellectually capable, spiritually well-rooted, and socially responsible individuals. By blending academic excellence with moral values, innovation, and leadership, ISRA aims to equip the next generation — particularly women — with the skills to meet the challenges of a rapidly changing world through inclusive education, research-based programs, and community outreach.

### Why Choose ISRA?
- Experienced mentors and scholars
- Strong focus on leadership and character building
- Community-centered programs
- Research-driven educational approach
- Positive and inspiring learning environment

---

## 2. Goals & Objectives

| Goal | Description |
|------|-------------|
| Centralized Information Hub | Single platform for all institutional updates, programmes, and news |
| Community Engagement | Real-time event updates, subscriber notifications, WhatsApp integration |
| Revenue & Donations | Frictionless multi-category donation system with QR code support |
| Admissions Efficiency | Digital admission portal replacing manual/paper processes |
| Student Pride | Public-facing achievements and alumni showcase |

---

## 3. Target Audience

- **Students & Parents** — Madrasaa and Women's College divisions
- **Prospective Students** — Admissions seekers
- **Donors & Benefactors** — Building construction, food, and general causes
- **Subscribers / Community** — Programme and event followers
- **Admin / Staff** — Internal portal users

---

## 3.1 Home Page Content Spec

The home page must reflect the following real copy and structure:

| Section | Content |
|---------|---------|
| Hero | "Welcome to ISRA — Shaping leaders. Transforming lives." + "Islamic Service & Research Association" + CTA: "Join at ISRA" |
| Legacy Banner | "Two Decades of Educational Legacy" — founding story, Vatanappally/Thrissur, est. 2009 |
| About Snippet | Short paragraph from official about text + "Know More About Us" CTA |
| Vision 2030 | ISRA Vision 2030 summary block |
| Institutions Grid | Scrollable/filterable grid of all institutions and research centres |
| Why Choose ISRA | 5-point value proposition cards |
| Subscribe CTA | Email subscription with copy: *"Wish to know more about admissions and updates? Subscribe now!"* |
| Footer | Contact details, useful links, copyright |

---



---

### 4.1 ISRA Programmes & Institutions

**Description:** Showcase the full range of programmes and institutions under the ISRA umbrella.

#### Academic Institutions

| Institution | Type |
|-------------|------|
| Mazharul Qur'an Academy | Islamic Academy |
| Imam Gazzali Model Academy | Model Academy |
| Kulliyya Madeenathunnoor Campus | Higher Islamic Studies |
| Thanzeelul Qur'an Hifz College | Hifz / Memorisation |
| Khadeejathul Kubra Model Academy for Women | Women's Academy |
| Hadiya Higher Secondary Campus | Higher Secondary |
| Hadiya Diploma Campus | Diploma Programmes |
| Alima Course with UG | UG-integrated Islamic Studies |
| Mubashira Course with PG | PG-integrated Islamic Studies |
| Adawiyya Course | Specialized Women's Course |

#### Research & Development Centres

| Centre | Focus |
|--------|-------|
| Talrop ISRA Inventor Park | Technology & Innovation |
| Imam Shaliyathi Research Centre | Islamic Research |
| Science Academy | Sciences |
| Management Training Institute | Leadership & Management |
| Cheraman Perumal Centre for Research | Historical & Cultural Research |
| Institution for Educational Empowerment for Non-Keralites | Inclusive Education |
| Studio & New Media Centre | Media & Communication |
| Sheikh Umar Qazi Central Library | Knowledge Resource |
| Research & Creative Publication | Publishing |
| Qur'an Research Centre | Qur'anic Studies |
| Imam Shafi'i Jurisprudence Research Centre | Fiqh & Jurisprudence |

#### Tybah Garden Women's Village Projects
- Multi-specialty Women's Hostel
- Family Clinic & Dialysis Centre
- Cultural Park
- Model Pre-school

**Requirements:**
- Programmes/institutions listing page with cards (name, category, description)
- Filter by category: `Academic Institutions` | `Research Centres` | `Women's Projects`
- Individual institution detail page
- CTA: "Apply Now" linking to Admission Portal

**Components:** `ProgrammeCard`, `ProgrammeFilter`, `ProgrammeDetail`, `InstitutionGrid`

---

### 4.2 ISRA Event Updates

**Description:** Live and upcoming event listings with detail views and subscription capability.

**Requirements:**
- Event listing with date, title, location, and status badge (`Upcoming` / `Ongoing` / `Completed`)
- Event detail page with full description, media, and share options
- Admin can create/edit/delete events
- Subscribers receive notifications (see 4.3)

**Components:** `EventCard`, `EventDetail`, `EventStatusBadge`

---

### 4.3 Programmes & Events — WhatsApp Subscriber Sharing

**Description:** Users can subscribe via WhatsApp number to receive programme and event updates directly.

**Requirements:**
- Subscriber opt-in form: Name + WhatsApp number
- Admin dashboard lists all subscribers
- Admin triggers "Share Update" → generates a pre-filled WhatsApp message link (`wa.me/...`) for each subscriber or group broadcast
- Opt-out support

**Components:** `SubscribeForm`, `AdminSubscriberList`, `WhatsAppShareButton`

---

### 4.4 ISRA News — Brainiacs Study Section

**Description:** A dedicated news feed covering institutional news, with a special **Brainiacs** sub-section for study-related content (tips, resources, academic achievements).

**Requirements:**
- News feed with categories: `General News` | `Brainiacs (Study)`
- Article detail page with rich text content
- Tagging system
- Admin CMS: create / edit / publish articles
- Search functionality

**Components:** `NewsCard`, `ArticleDetail`, `NewsCategoryFilter`, `NewsAdminCMS`

---

### 4.5 Admission Portal

**Description:** Digital admission application system for prospective students.

**Requirements:**
- Multi-step application form:
  1. Personal Information
  2. Academic Background
  3. Programme Selection (Madrasaa / Women's College)
  4. Document Upload (certificates, photos)
  5. Review & Submit
- Application status tracking (Pending / Under Review / Accepted / Rejected)
- Email/WhatsApp confirmation on submission
- Admin Portal:
  - View all applications
  - Update application status
  - Filter by programme, date, status
  - Export to CSV

**Components:** `AdmissionForm`, `ApplicationStatusTracker`, `AdminApplicationTable`

---

### 4.6 Donation System

**Description:** Multi-category donation platform with QR code support for frictionless giving.

#### Donation Categories

| Category | Description |
|----------|-------------|
| Building Construction | Fund ongoing and new facility construction |
| Food | Support meals — various food types including special foods |
| Others | General sadaqah and miscellaneous causes |

#### Requirements

- Donation landing page with category cards
- Donation form per category:
  - Donor Name (optional)
  - Amount (preset buttons + custom input)
  - **Dua Request** field with mobile number (donor can request a dua)
  - Payment method: G-Pay QR Code
- **Dynamic QR Codes:**
  - Generate unique G-Pay QR codes per category and per price point
  - In-built QR code rendering (use `qrcode.react` library)
  - QR codes correspond to various food types, construction stages, and special items with fixed prices
- Donation receipt / thank-you page
- Admin: view donation records, filter by category, export

**Components:** `DonationCategoryCard`, `DonationForm`, `DuaRequestField`, `GPay QRDisplay`, `DonationAdminTable`

---

### 4.7 Students Achievements & Proud Alumni

**Description:** Public-facing showcase of student accomplishments and notable alumni.

**Requirements:**
- Achievements feed: awards, competitions, academic results, recognitions
- Achievement detail card: student name (or anonymous), achievement title, date, image
- Alumni spotlight section: name, graduation year, current role, testimonial
- Admin: add/edit achievements and alumni profiles
- Optional: "Share" button for social media

**Components:** `AchievementCard`, `AlumniSpotlight`, `AchievementsAdminForm`

---

## 5. Admin Portal — Consolidated

A unified admin dashboard accessible only to authorized staff.

| Section | Capabilities |
|---------|-------------|
| Events | Create, edit, delete events |
| News / Brainiacs | Article CMS |
| Admissions | View/update applications, export CSV |
| Subscribers | View subscriber list, trigger WhatsApp shares |
| Donations | View donation records, export |
| Achievements | Add/edit student achievements and alumni |

**Auth:** Supabase Auth — role-based access control (Admin / Super Admin) via `profiles` table  
**Protection:** Supabase session check on mount; unauthenticated users redirected to login

---

## 6. Design System

### 6.1 Recommended Design Direction

**Theme:** Warm Islamic Institutional — clean, trustworthy, and rooted in cultural identity. Light-dominant with white bg and black accents reflecting traditional Islamic aesthetics adapted for modern web by using liqiud glass morphism.

---

### 6.2 Colour Palatte

--color-primary,#1A1A1A,"Jet black — primary brand, headings, CTAs"
--color-accent,#000000,"Pure black — highlights, active states, badges"
--color-surface,#FFFFFF,Pure white — page background
--color-card,#FAFAF9,Off-white / light gray — card backgrounds to contrast the surface
--color-text-primary,#111111,Near black — body text
--color-text-muted,#666666,"Medium gray — secondary text, labels"
--color-border,#EAEAEA,"Light gray — dividers, card borders"
--color-danger,#DC2626,Error states
--color-success,#16A34A,Success states

---

### 6.3 Typography

| Role | Font | Weight | Notes |
|------|------|--------|-------|
| Display / Hero | `Playfair Display` | 700 | Dignified, editorial feel |
| Body | `Inter` | 400 / 500 | Clean readability |
| Arabic / Dua | `Amiri` | 400 | RTL Arabic text support |
| UI Labels / Data | `Inter` | 600 | Caps or small labels |

**Font Source:** Google Fonts CDN

---

### 6.4 Spacing Scale (Tailwind-compatible)

```
4px · 8px · 12px · 16px · 24px · 32px · 48px · 64px · 96px
```
bento grid

---

### 6.5 Component Conventions

- **Border Radius:** `rounded-xl` (12px) for cards, `rounded-full` for badges/chips
- **Shadows:** `shadow-sm` default, `shadow-md` on hover
- **Button Styles:**
  - Primary: `bg-[#1B4332] text-white hover:bg-[#145228]`
  - Secondary: `border border-[#1B4332] text-[#1B4332]`
  - Accent: `bg-[#C9A84C] text-white`
- **Transitions:** `transition-all duration-200 ease-in-out`

---

### 6.6 Signature Design Element

**Geometric Islamic Border Motif** — A subtle SVG-based arabesque/geometric pattern used as a hero section overlay and section divider. Low-opacity (`0.05–0.08`) so it never competes with content, but anchors the cultural identity of the platform unmistakably.

---

## 7. Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + TypeScript |
| Build Tool | Nextjs |
| Styling | Tailwind CSS |
| Routing | Supabase-based (hash routing / `react-router-dom` with Supabase session guards) |
| State Management | Zustand (lightweight) |
| Forms | React Hook Form + Zod validation |
| QR Code | `qrcode.react` |
| Rich Text (CMS) | `react-quill` or `tiptap` |
| Icons | `lucide-react` |
| Animations | Framer Motion |
| Ui Morphism | Liquid Glass Morphism |
| Fonts | Google Fonts CDN |
| Auth | **Supabase Auth** (email/password + magic link) |
| Database | **Supabase PostgreSQL** (via Supabase JS client) |
| File Storage | **Supabase Storage** (documents, images, media) |
| Deployment | Vercel — `isra.vercel.app` |

> **Note:** All dependencies available via npm. Supabase JS client (`@supabase/supabase-js`) handles auth, database queries, real-time subscriptions, and file storage in one unified SDK. No custom Node.js bundler plugins required beyond Vite defaults.

---

## 8. Page Structure

Since routing is handled through Supabase session state and React Router protected routes (no separate routing service), pages are organized as follows:

```
Home                     → Hero, quick-links, latest news, events snapshot, bento grid
Programmes               → Listing + detail view (conditional render)
Events                   → Listing + detail view (conditional render)
News / Brainiacs         → Feed + article detail (conditional render)
Admissions               → Multi-step form + status tracker
Donate                   → Category selection + donation form
Achievements & Alumni    → Feed + alumni spotlight
Subscribe                → WhatsApp opt-in form
Admin Dashboard          → Protected — Supabase Auth session required
  └─ Events CMS
  └─ News CMS
  └─ Applications Manager
  └─ Subscriber List
  └─ Donation Records
  └─ Achievements Manager
```

**Admin Protection:** Supabase Auth session check on mount — unauthenticated users are redirected to the login page. Role (`admin` / `superadmin`) stored in Supabase `profiles` table.

---

## 9. Non-Functional Requirements

| Requirement | Specification |
|-------------|--------------|
| Mobile Responsiveness | All pages fully responsive (mobile-first) |
| Performance | Lighthouse score ≥ 85 |
| Accessibility | WCAG 2.1 AA minimum |
| RTL Support | Arabic text (dua requests, titles) renders correctly |
| SEO | Meta tags, Open Graph, structured data on key pages |
| Security | Supabase Auth + Row Level Security (RLS) policies on all tables, input sanitization |
| Browser Support | Chrome, Safari, Firefox (last 2 versions) |

---

## 10. Deployment & Environment

| Item | Detail |
|------|--------|
| Live URL | `https://isra.vercel.app` |
| Platform | Vercel (auto-deploy on `main` branch push) |
| Repo Structure | `/src/pages`, `/src/components`, `/src/features`, `/src/lib/supabase.ts` |
| Environment Variables | `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` stored in Vercel env vars (never committed to repo) |
| Branch Strategy | `main` → production · `dev` → staging preview URL |
| Custom Domain (v2) | Point custom domain once institution acquires one (e.g. `isra.edu.in`) |
| Build Command | `vite build` |
| Output Directory | `dist` |

---

## 10.1 Footer Content

The site footer must include the following:

**Useful Links**
- Home
- About Us
- Academics
- Activities
- Contact
- Privacy
- Terms
- DMCA
- Press

**Contact Information**
```
Umarkhadi Nagar, Beach Road,
Vatanappally, Thrissur Dist,
Kerala, India — Pin: 680 614

Phone: +91 99461 34424
Email: isravty@gmail.com
Website: www.isravty.com
```

**Email Subscription Widget**
- Input: Email Address (required)
- CTA Button: "Subscribe"
- Copy: *"Wish to know more about admissions and updates? Subscribe now!"*
- Stores subscriber email in Supabase `email_subscribers` table

**Copyright line:** `© 2026 isravty.com`

---



- Native mobile app
- Live payment gateway integration (QR-based G-Pay only in v1)
- Video streaming
- Multi-language (full i18n) — Arabic/English bilingual planned for v2

---

## 12. Open Questions

1. Should the WhatsApp broadcast use the WhatsApp Business API or manual admin-triggered links?
2. Are donation amounts fixed per food/construction type or flexible?
3. Will admin accounts be provisioned via Supabase Auth dashboard or a self-serve invite flow?
4. Is there an existing brand logo/wordmark for ISRA to integrate?

---

*End of Document*


---

# 13. Enhanced Institutional Branding & Content Expansion

## 13.1 Homepage Hero Experience

### Hero Content

**Hero animated video**

**Welcome to ISRA** at aligned in middle of the screen

**Shaping Leaders. Transforming Lives.**

**Islamic Service & Research Association**

Primary CTA: **Join at ISRA**

Secondary CTA: **Know More About Us**

---

## 13.2 Educational Legacy Section

### Two Decades of Educational Legacy

A hub for educational excellence, ISRA (Islamic Service & Research Association) is one of Kerala's most promising educational institutions. Founded in 2009 and located in the scenic surroundings of Vatanappally, Thrissur District, ISRA serves as a center for educational, social, and community development initiatives.

The institution has earned widespread trust through its result-oriented vision, strong leadership, and commitment to combining secular and spiritual education. ISRA is especially recognized for empowering women through multidisciplinary educational programs that prepare them to become scholars, professionals, and social change-makers.

---

## 13.3 Vision 2030 Strategic Initiatives

### Research & Innovation Network

- Talrop ISRA Inventor Park
- Imam Shaliyathi Research Centre
- Science Academy
- Management Training Institute
- Cheraman Perumal Centre for Research
- Institution for Educational Empowerment for Non-Keralites
- Studio & New Media Centre
- Sheikh Umar Qazi Central Library
- Research & Creative Publication
- Qur'an Research Centre
- Imam Shafi'i Jurisprudence Research Centre

### Community Development Initiatives

#### Tybah Garden Women's Village Projects

- Multi-specialty Women's Hostel
- Family Clinic & Dialysis Centre
- Cultural Park
- Model Pre-school

---

## 13.4 Academic Excellence Ecosystem

### Core Educational Institutions

- Mazharul Qur'an Academy
- Imam Gazzali Model Academy
- Kulliyya Madeenathunnoor Campus
- Thanzeelul Qur'an Hifz College
- Khadeejathul Kubra Model Academy for Women
- Hadiya Higher Secondary Campus
- Hadiya Diploma Campus
- Alima Course with UG
- Mubashira Course with PG
- Adawiyya Course

### Institution Detail Requirements

Each institution page should include:

- Overview
- Mission & Objectives
- Eligibility Criteria
- Academic Programs
- Facilities
- Photo Gallery
- Admission CTA
- Contact Information

---

## 13.5 Why Choose ISRA

Display as feature cards:

1. Experienced Mentors and Scholars
2. Strong Focus on Leadership and Character Building
3. Community-Centered Programs
4. Research-Driven Educational Approach
5. Positive and Inspiring Learning Environment

---

## 13.6 Email Subscription System

### Heading

Wish to know more about admissions and updates?

### Features

- Email capture form
- Subscription confirmation
- Newsletter management
- Event notifications
- Admission updates

### Database

Store subscribers in:

`email_subscribers`

---

## 13.7 Enhanced Footer Specification

### Useful Links

- Home
- About Us
- Academics
- Activities
- Contact

### Contact Information

Umarkhadi Nagar, Beach Road,
Vatanappally, Thrissur District,
Kerala, India – 680614

Phone: +91 99461 34424

Email: isravty@gmail.com

Website: www.isravty.com

### Copyright

© 2026 ISRA. All Rights Reserved.

---

## 13.8 Future Homepage Sections

Additional homepage blocks:

- Chairman's Message
- Director's Message
- Vision 2030 Progress Tracker
- Institutional Statistics Counter
- Student Testimonials
- Alumni Success Stories
- Latest News Carousel
- Upcoming Events Timeline
- Campus Gallery
- Donation Impact Dashboard
- Partner Organizations Showcase
- Annual Reports & Publications
