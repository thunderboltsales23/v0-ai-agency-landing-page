# Thunderbolt Sales Systems - Implementation Kickstart

## Design Token System

### Color Palette (5 Colors Max)

| Token          | Hex       | Usage                                      |
|----------------|-----------|---------------------------------------------|
| **Background** | `#0A0A0A` | Page background, deep charcoal              |
| **Foreground** | `#F0F0F0` | Primary text, headings                      |
| **Muted**      | `#888888` | Secondary text, descriptions, labels        |
| **Accent**     | `#00D4FF` | CTAs, links, glows, borders, highlights     |
| **Card**       | `#111111` | Card surfaces, elevated containers          |

### Extended Token Mapping

```
--background:           #0A0A0A   (Deep charcoal)
--foreground:           #F0F0F0   (Off-white primary text)
--card:                 #111111   (Elevated surface)
--card-foreground:      #F0F0F0   (Card text)
--muted:                #1A1A1A   (Subtle surface)
--muted-foreground:     #888888   (Secondary text)
--accent:               #00D4FF   (Electric blue)
--accent-foreground:    #0A0A0A   (Text on accent bg)
--primary:              #00D4FF   (Same as accent for CTA buttons)
--primary-foreground:   #0A0A0A   (Text on primary bg)
--secondary:            #1A1A1A   (Secondary surface)
--secondary-foreground: #F0F0F0   (Text on secondary)
--border:               #222222   (Subtle borders)
--input:                #1A1A1A   (Input fields)
--ring:                 #00D4FF   (Focus ring = accent)
--destructive:          #FF4444   (Error states)
--destructive-foreground: #F0F0F0
--radius:               0.625rem  (Keep default)
```

### Glassmorphism Utility Classes

```css
.glass-card {
  background: rgba(17, 17, 17, 0.6);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(0, 212, 255, 0.1);
}

.glass-card-hover:hover {
  border-color: rgba(0, 212, 255, 0.3);
  box-shadow: 0 0 30px rgba(0, 212, 255, 0.05);
}

.glow-border {
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.15),
              0 0 60px rgba(0, 212, 255, 0.05);
  border: 1px solid rgba(0, 212, 255, 0.3);
}
```

### Typography

| Use Case        | Font        | Weight | Class             |
|-----------------|-------------|--------|-------------------|
| Headings        | Geist Sans  | 700    | `font-sans font-bold`   |
| Body            | Geist Sans  | 400    | `font-sans`             |
| Technical/Data  | Geist Mono  | 400    | `font-mono`             |
| Labels/Badges   | Geist Mono  | 500    | `font-mono font-medium` |

---

## Architecture & File Structure

```
app/
  layout.tsx              -- Root layout (dark theme, fonts, SEO metadata)
  page.tsx                -- Landing page (imports all sections)
  contact/
    page.tsx              -- Contact page

components/
  landing/
    navbar.tsx            -- Sticky nav + mobile burger menu (~150 lines)
    hero-section.tsx      -- Hero + CTA + badge (~150 lines)
    trinity-section.tsx   -- Flowchart + terminal animation (~200 lines)
    offer-card.tsx        -- Grand Slam offer w/ glow border (~180 lines)
    social-proof.tsx      -- Bento grid: stats + marquee + testimonial (~200 lines)
    strike-team.tsx       -- 3 team member cards (~150 lines)
    faq-section.tsx       -- Accordion FAQ (~120 lines)
    footer.tsx            -- Footer + final CTA (~100 lines)
    cta-modal.tsx         -- Reusable CTA modal (Dialog-based) (~100 lines)
    back-to-top.tsx       -- Smooth scroll back-to-top button (~50 lines)
    scroll-reveal.tsx     -- Reusable Framer Motion scroll wrapper (~40 lines)
  ui/
    (existing shadcn components)
```

---

## Section Breakdown

### 1. Navbar (sticky, full-width)
- Logo text "Thunderbolt" in `font-mono` with accent color
- Desktop: horizontal nav links (About, Services, Team, FAQ, Contact)
- Mobile: burger icon -> Sheet (slide-in menu)
- CTA button in nav: "Get Started"
- Glass background on scroll

### 2. Hero Section
- Full-width, min-h-screen, centered content
- Headline: `text-4xl md:text-6xl lg:text-7xl font-bold`
- Subtext: `text-lg md:text-xl text-muted-foreground`
- CTA button with pulse animation + "2 slots remaining" badge
- **CTA #1**: "Secure Your 7-Day Build" -> opens CTA modal

### 3. Trinity Logic Section
- 3 flowchart nodes (horizontal on desktop, vertical on mobile)
- Each node: glass card with icon + title + connecting arrows/lines
- Terminal window beside it (glass card with Geist Mono)
- Typing animation using interval-based character reveal
- Icons: MessageSquare, Zap, CalendarCheck (from lucide-react)

### 4. Grand Slam Offer Card
- Centered card with `glow-border` class
- Price prominent: `$4,900`
- Feature list with check icons
- Guarantee callout box with Shield icon
- **CTA #2**: "Claim Your Build Slot" -> opens CTA modal

### 5. Social Proof Bento Grid
- CSS Grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Card 1: "+310% Revenue Surge" stat + Solis Solar case study
- Card 2: "15 Hours Reclaimed" stat + Velos SaaS case study
- Card 3 (spans full width on mobile): Logo marquee (CSS animation) + testimonial quote
- All cards use glassmorphism

### 6. Strike Team
- 3 cards in a row (stacked on mobile)
- Each: AI-generated portrait, name, title (`font-mono`), quote
- Glass card with hover glow effect
- Generated images: professional headshot style, dark background

### 7. FAQ Section
- Uses existing `<Accordion>` from shadcn
- 3 items, all closed by default
- Styled to match dark theme
- **CTA #3**: "Still have questions? Let's talk." -> opens CTA modal

### 8. Footer
- Large centered CTA text + button
- Sub-links row: System Status, Security, Build Slots
- Minimal, full-width
- **CTA #4**: "Start Your Thunderbolt Build" -> opens CTA modal

---

## CTA Placement Summary

| Location       | Button Text                        | Action     |
|----------------|-------------------------------------|------------|
| Navbar         | "Get Started"                       | CTA Modal  |
| Hero           | "Secure Your 7-Day Build"          | CTA Modal  |
| Grand Slam     | "Claim Your Build Slot"            | CTA Modal  |
| After FAQ      | "Still have questions? Let's talk." | CTA Modal  |
| Footer         | "Start Your Thunderbolt Build"     | CTA Modal  |

**CTA Modal**: Uses shadcn `<Dialog>` with placeholder form (Name, Email, Company, Message). No backend -- just UI placeholder.

---

## Animations Strategy (Framer Motion)

| Animation          | Trigger       | Details                              |
|--------------------|---------------|---------------------------------------|
| Scroll Reveal      | On viewport   | `<ScrollReveal>` wrapper, fade-up     |
| Hero text          | On mount      | Staggered fade-in from bottom         |
| CTA pulse          | Continuous     | CSS `animate-pulse` on badge          |
| Terminal typing    | On viewport   | Character-by-character interval        |
| Flowchart nodes    | On viewport   | Sequential fade-in left-to-right       |
| Logo marquee       | Continuous     | CSS infinite scroll animation          |
| Back-to-top        | Scroll > 400px| Fade in/out                           |
| Card hover         | On hover       | Border glow transition (CSS only)     |
| Navbar bg          | Scroll > 50px | Glass background transition            |

---

## Dependencies to Add

```json
{
  "framer-motion": "^12.0.0"
}
```

Everything else (lucide-react, shadcn Dialog, Accordion, Sheet) is already available.

---

## Responsive Breakpoints

| Breakpoint | Width    | Layout Changes                            |
|------------|----------|-------------------------------------------|
| Mobile     | < 768px  | Single column, burger menu, stacked cards |
| Tablet     | 768-1024 | 2-column grids, condensed nav             |
| Desktop    | > 1024   | Full 3-column grids, horizontal flowchart |

---

## SEO Strategy

- **Title**: "Thunderbolt Sales Systems | AI-Powered Sales Automation in 7 Days"
- **Description**: "Deploy AI-powered websites and closer agents in 7 days. Qualify leads automatically or pay nothing. 14-day money-back guarantee."
- **OpenGraph**: title, description, type: website
- **Keywords**: AI sales automation, lead qualification, AI closer agents
- **Semantic HTML**: `<main>`, `<section>`, `<header>`, `<footer>`, `<nav>`
- **Heading hierarchy**: Single `<h1>` in hero, `<h2>` per section, `<h3>` for sub-items
- **Alt text** on all images
- **Structured viewport** meta with theme-color `#0A0A0A`

---

## Implementation Order

1. **Design Tokens**: Update `globals.css` with dark theme tokens + glass utilities
2. **Layout & SEO**: Update `layout.tsx` with metadata, dark class, fonts
3. **Shared Components**: `scroll-reveal.tsx`, `cta-modal.tsx`, `back-to-top.tsx`
4. **Navbar**: Sticky nav with mobile sheet menu
5. **Hero Section**: Headline, subtext, CTA #1, animations
6. **Trinity Section**: Flowchart + terminal with typing animation
7. **Grand Slam Offer**: Glow card + CTA #2
8. **Social Proof**: Bento grid + marquee
9. **Strike Team**: 3 team cards + generated images
10. **FAQ Section**: Accordion + CTA #3
11. **Footer**: Final CTA #4 + sub-links
12. **Contact Page**: `/contact` with form
13. **Page Assembly**: Wire all sections in `page.tsx`

---

## Generated Images Required

| Image                  | Description                                              |
|------------------------|----------------------------------------------------------|
| `dr-aris-thorne.jpg`   | Male, 40s, sharp features, dark suit, dark background    |
| `lena-soule.jpg`       | Female, 30s, confident, professional attire, dark bg     |
| `kaelen-voss.jpg`      | Male, 30s, creative look, slight smile, dark background  |

All saved to `/public/images/team/`

---

## Notes

- Dark mode forced globally (`<html class="dark">`) -- no theme toggle needed
- No state management library -- React state only for UI interactions (menu open, modal open, scroll position)
- All components kept under ~600 lines; logic extracted into reusable wrappers
- Placeholder content throughout -- all copy/images swappable later
- No backend, no email capture, no database -- pure frontend prototype
