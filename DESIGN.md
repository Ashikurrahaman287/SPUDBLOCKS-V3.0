# SPUDBLOCKS — WEBSITE DESIGN SYSTEM

**File:** `DESIGN.md`  
**Project:** Spudblocks Corporate Website  
**Domain:** https://spudblocks.com  
**Design Version:** 1.0  
**Status:** Initial Design Specification

---

# 1. DESIGN OVERVIEW

## 1.1 Brand Identity

Spudblocks is a global technology company focused on building intelligent software, AI-powered solutions, and secure digital infrastructure.

The website must communicate:

- Innovation
- Engineering excellence
- Trust and credibility
- Technical expertise
- Security
- Global ambition
- Forward-thinking technology

The website should look like an established international technology company rather than a generic software development agency.

## 1.2 Design Direction

**Primary Direction: Modern Enterprise**

**Secondary Direction: Futuristic Technology**

Use Modern Enterprise as the foundation and selectively introduce futuristic elements.

The visual experience should balance:

- Professional corporate layouts.
- Strong editorial typography.
- Clean spacing and structured content.
- Premium gradients.
- Abstract technology-inspired visuals.
- Subtle 3D elements.
- Smooth animations and interactions.
- Carefully designed dark sections.

Futuristic effects must enhance the content rather than compete with it.

## 1.3 Design Philosophy

The website should follow five principles:

1. **Clarity before decoration:** Visitors must immediately understand what Spudblocks does.
2. **Trust before spectacle:** The website must establish credibility through design, structure, and content.
3. **Purposeful interactions:** Animations should guide attention and improve usability.
4. **Consistency:** Every page must follow the same visual language.
5. **Performance:** Visual sophistication must not compromise loading speed or usability.

---

# 2. BRAND ASSETS

## 2.1 Logo

Use the existing official Spudblocks logo as the source of truth.

Logo requirements:

- Preserve the original logo geometry.
- Preserve its blue-to-purple gradient.
- Do not redraw, distort, stretch, rotate, or recreate the logo using CSS.
- Maintain appropriate clear space.
- Use the correct logo variation for the background.
- Never place the logo on a background that compromises its visibility.

The logo should be used in:

- Website navigation.
- Footer.
- Favicon.
- Browser metadata where appropriate.
- Admin interface, if one is implemented.
- Email templates, if introduced later.

Do not create a replacement logo.

## 2.2 Brand Symbol

The existing geometric mark should inspire the website's visual language.

Possible visual motifs:

- Connected geometric blocks.
- Modular grids.
- Interconnected nodes.
- Abstract system diagrams.
- Layered geometric structures.
- Subtle network patterns.

These motifs should complement the logo without reproducing it excessively.

---

# 3. COLOR SYSTEM

## 3.1 Primary Brand Palette

Use the following initial palette consistently.

| Token | Color | Usage |
|---|---|---|
| Primary Navy | `#09182D` | Dark backgrounds, headings, footer |
| Brand Blue | `#2589F5` | Primary accents, links, buttons |
| Brand Purple | `#7135F5` | Secondary accents and gradients |
| Light Background | `#F7F9FC` | Main page backgrounds |
| White | `#FFFFFF` | Cards and clean sections |
| Main Text | `#111827` | Body text |
| Secondary Text | `#64748B` | Supporting text |
| Border | `#E5EAF1` | Dividers and card borders |

## 3.2 Gradient System

Primary brand gradient:

`linear-gradient(135deg, #2589F5 0%, #7135F5 100%)`

Use gradients for:

- Selected hero graphics.
- Accent lines.
- Decorative geometric elements.
- Small visual highlights.
- Selected interactive states.

Avoid using large gradients behind every section.

## 3.3 Background Strategy

The website should primarily use light backgrounds.

Recommended background distribution:

- Light or white: primary website experience.
- Navy: selected high-impact sections.
- Soft blue or purple: subtle decorative backgrounds.
- Gradient: limited visual accents.

Dark sections should provide contrast and create visual rhythm.

Avoid a completely dark website.

## 3.4 Color Usage Rules

- Navy establishes authority and contrast.
- Blue is the primary interactive accent.
- Purple supports the futuristic brand identity.
- White and light grey maintain readability.
- Do not introduce unrelated bright colors without a clear purpose.
- Maintain accessible text contrast.

---

# 4. TYPOGRAPHY SYSTEM

## 4.1 Font Selection

Recommended typography:

**Display Font:** Sora

**Body and Interface Font:** Inter

Use a consistent font-loading strategy and avoid unnecessary font weights.

## 4.2 Typography Hierarchy

| Element | Desktop Size | Mobile Size | Weight |
|---|---:|---:|---|
| Hero Heading | 64–80px | 40–48px | 600–700 |
| H1 | 52–64px | 36–42px | 600–700 |
| H2 | 40–48px | 30–36px | 600 |
| H3 | 24–32px | 22–26px | 600 |
| H4 | 20–24px | 18–22px | 600 |
| Body Large | 18–20px | 16–18px | 400 |
| Body | 16px | 15–16px | 400 |
| Small | 14px | 13–14px | 400 |
| Caption | 12–13px | 12–13px | 400 |

These are starting values. Use responsive scaling where appropriate.

## 4.3 Typography Rules

- Use strong, concise headings.
- Keep paragraphs readable.
- Avoid excessively wide text blocks.
- Maintain consistent line height.
- Do not use oversized typography everywhere.
- Use font weight and spacing to establish hierarchy.
- Avoid excessive uppercase text.

---

# 5. LAYOUT SYSTEM

## 5.1 General Layout

Use a clean, structured, responsive layout.

Recommended maximum content width: 1200–1280px.

Recommended horizontal page padding:

- Desktop: 48–64px.
- Tablet: 32px.
- Mobile: 20–24px.

Keep content aligned to a consistent grid.

## 5.2 Spacing Scale

Use a consistent spacing system based on multiples of four.

| Token | Value |
|---|---:|
| XS | 4px |
| SM | 8px |
| MD | 16px |
| LG | 24px |
| XL | 32px |
| 2XL | 48px |
| 3XL | 64px |
| 4XL | 96px |
| 5XL | 128px |

Use generous vertical spacing between major sections.

## 5.3 Border Radius

| Component | Radius |
|---|---:|
| Small Controls | 8px |
| Buttons | 8–12px |
| Cards | 12–18px |
| Large Panels | 20–24px |
| Decorative Elements | As required |

Avoid excessive pill-shaped cards and buttons.

## 5.4 Borders and Shadows

Use subtle borders and restrained shadows.

Examples:

- Standard border: `1px solid #E5EAF1`
- Card shadow: soft, low-opacity shadow.
- Hover shadow: slightly stronger than default.
- Dark sections: use subtle translucent borders.

Avoid heavy shadows, excessive glow, and excessive glassmorphism.

---

# 6. NAVIGATION DESIGN

## 6.1 Header

The website header must feel premium, simple, and professional.

Structure:

- Spudblocks logo on the left.
- Main navigation in the center or right.
- Primary CTA on the right.

Navigation items:

- Home
- About
- Services
- Industries
- Our Work
- Insights
- Contact

Services may use a dropdown containing:

- AI & Automation
- Software Engineering
- Cybersecurity

## 6.2 Header Behavior

- Clean light header by default.
- Sticky navigation where appropriate.
- Subtle border or background transition on scroll.
- Clear hover and active states.
- Mobile navigation menu.
- Accessible keyboard interaction.
- No excessive animation.

The header must not occupy too much vertical space.

---

# 7. BUTTON SYSTEM

Create reusable button components.

## 7.1 Primary Button

- Brand blue or brand gradient.
- White text.
- Clear label.
- Medium font weight.
- Rounded corners.
- Subtle hover transition.

Example labels:

- Discuss a Project
- Get in Touch
- Explore Our Capabilities

## 7.2 Secondary Button

- Transparent or white background.
- Navy text.
- Subtle border.
- Clear hover state.

Example labels:

- Explore Our Work
- Learn More
- Discover Our Approach

## 7.3 Button Interaction

- Smooth color transition.
- Subtle movement on hover.
- Visible keyboard focus.
- Disabled state.
- Loading state where applicable.

Avoid unnecessary bouncing or exaggerated effects.

---

# 8. CARD SYSTEM

Create reusable cards for services, industries, projects, articles, and other content.

## 8.1 Service Cards

Each service card should include:

- Icon or abstract visual.
- Service title.
- Short description.
- Optional supporting label.
- Learn More link.

Primary service cards:

1. AI & Automation
2. Software Engineering
3. Cybersecurity

## 8.2 Project Cards

Include:

- Project image or visual.
- Project title.
- Short summary.
- Category.
- View Project link.

Do not display invented project information.

## 8.3 Article Cards

Include:

- Cover image.
- Category.
- Article title.
- Short description.
- Publication date.
- Read Article link.

## 8.4 Card Behavior

- Consistent internal spacing.
- Subtle border.
- Restrained hover elevation.
- Clear visual hierarchy.
- Responsive sizing.
- Accessible links.

---

# 9. HOMEPAGE DESIGN

The homepage is the most important page of the website.

It should communicate what Spudblocks does within the first screen.

## 9.1 Hero Section

**Primary Headline:**

Engineering the Future.

**Supporting Headline:**

Intelligence. Engineering. Security.

**Description:**

We engineer intelligent software, AI-powered solutions, and secure digital infrastructure to help businesses move forward.

**Primary CTA:** Discuss a Project

**Secondary CTA:** Explore Our Capabilities

### Visual Direction

Use a split-layout or carefully balanced composition.

Left side:
- Headline.
- Supporting copy.
- CTA buttons.

Right side:
- Abstract 3D geometric visual.
- Modular connected structures.
- Blue-purple gradient elements.
- Subtle lighting.
- Technology-inspired visual composition.

The hero graphic should feel premium and original.

Avoid generic stock photographs, random AI-generated robot imagery, or decorative elements that do not relate to the brand.

## 9.2 Company Introduction

Purpose: Introduce Spudblocks as a technology company.

Design:
- Editorial typography.
- Short company statement.
- Clear content hierarchy.
- Minimal supporting graphics.

## 9.3 Technology Capabilities

Show the three main technology pillars.

Use a consistent card layout.

Each card should link to its respective service page.

## 9.4 Featured Work

Showcase selected real projects.

Use editorial project layouts with strong imagery and concise descriptions.

If no approved portfolio content exists, use a clearly designed empty or introductory state rather than fabricated projects.

## 9.5 Industries

Present the industries Spudblocks serves or intends to serve.

Use concise descriptions and clean visual elements.

Do not imply existing clients or industry experience without evidence.

## 9.6 Our Approach

Present the engineering process:

1. Understand
2. Strategize
3. Engineer
4. Secure
5. Evolve

Use a structured horizontal process on desktop and a vertical layout on mobile.

## 9.7 Insights

Show recent articles or technology insights.

Keep the section editorial, clean, and content-focused.

## 9.8 Final CTA

Use a high-impact navy section.

Suggested heading:

**Have a challenge worth engineering?**

Supporting copy:

Let's explore how technology can move your business forward.

CTA: Discuss a Project

Use restrained blue-purple visual accents.

## 9.9 Footer

Include:

- Spudblocks logo.
- Short company description.
- Navigation links.
- Technology service links.
- Contact information.
- Social links when official accounts are available.
- Privacy Policy.
- Terms of Service.
- Copyright notice.

Do not invent contact information or social accounts.

---

# 10. INTERNAL PAGE DESIGN

All internal pages must follow the same design system.

## 10.1 About Page

Visual style:
- Editorial corporate layout.
- Strong headings.
- Clear content sections.
- Mission, vision, and values.
- Company philosophy.
- Technology approach.

## 10.2 Service Pages

Pages:
- AI & Automation.
- Software Engineering.
- Cybersecurity.

Each page should follow a consistent structure:

1. Service hero.
2. Service introduction.
3. Problems addressed.
4. Capabilities.
5. Approach.
6. Related work, if available.
7. FAQ, where useful.
8. Contact CTA.

## 10.3 Industries Page

Use clear industry sections and relevant visual references.

## 10.4 Our Work Page

Use a premium portfolio layout.

Project pages should have their own detailed case study templates.

## 10.5 Insights Page

Use an editorial publication layout.

Focus on readability and discoverability.

## 10.6 Careers Page

Use a clean corporate layout with clear job information and application instructions.

## 10.7 Contact Page

Use a two-column layout where suitable:

- Left: Company contact information and introduction.
- Right: Project inquiry form.

Forms must be clear, accessible, and mobile-friendly.

---

# 11. FUTURISTIC VISUAL LANGUAGE

Futuristic design elements should be used selectively.

## 11.1 Approved Visual Elements

- Abstract 3D geometric structures.
- Connected modular blocks.
- Blue-purple gradient lighting.
- Subtle network patterns.
- Layered geometric shapes.
- Technical line graphics.
- Soft radial lighting.
- Minimal grid patterns.
- Abstract system diagrams.

## 11.2 Visual Restrictions

Avoid:

- Generic robot imagery.
- Generic circuit-board backgrounds everywhere.
- Excessive neon.
- Constant animated backgrounds.
- Excessive glassmorphism.
- Random floating objects.
- Distracting particle effects.
- Unnecessary 3D scenes.
- Visual effects that reduce text readability.

The visual language must feel engineered, intentional, and connected to the Spudblocks brand.

---

# 12. ANIMATION & INTERACTION SYSTEM

Animation style: Balanced.

Use motion to improve the experience, not to demonstrate technical capability unnecessarily.

## 12.1 Approved Animations

- Subtle fade-in.
- Short slide-up transitions.
- Staggered card entrances.
- Button hover transitions.
- Navigation transitions.
- Subtle geometric movement.
- Carefully controlled hero animation.
- Section reveal animations.

## 12.2 Animation Guidelines

- Keep most UI transitions around 150–300ms.
- Avoid unnecessary animation on every element.
- Use scroll-triggered animation sparingly.
- Avoid blocking page content while animations load.
- Do not animate large areas continuously without purpose.
- Support reduced-motion preferences.
- Ensure keyboard and touch interactions work independently of animation.

## 12.3 3D Elements

3D graphics may be used in the hero and selected feature sections.

Requirements:

- Optimized assets.
- Responsive behavior.
- Lightweight fallback.
- No dependency on 3D rendering for essential content.
- Avoid unnecessary GPU-intensive effects.
- Respect reduced-motion settings.

---

# 13. RESPONSIVE DESIGN

The website must be designed for all major screen sizes.

## 13.1 Desktop

- Full navigation.
- Multi-column layouts.
- Large typography.
- Spacious content sections.
- Full visual compositions.

## 13.2 Tablet

- Adjusted grid layouts.
- Reduced typography.
- Responsive image proportions.
- Compact navigation where necessary.

## 13.3 Mobile

- Mobile navigation.
- Single-column content.
- Readable headings.
- Full-width or appropriately sized CTA buttons.
- Optimized imagery.
- Reduced decorative effects.
- No horizontal overflow.

Never treat mobile as a scaled-down desktop layout. Design mobile compositions intentionally.

---

# 14. ACCESSIBILITY

Accessibility is a core requirement.

Implement:

- Semantic HTML.
- Proper heading hierarchy.
- Keyboard-accessible navigation.
- Visible focus indicators.
- Accessible form labels.
- Useful alternative text.
- Sufficient color contrast.
- Screen-reader-friendly content.
- Reduced-motion support.
- Accessible interactive components.

Do not use color alone to communicate important information.

---

# 15. PERFORMANCE & VISUAL QUALITY

Visual quality must not compromise performance.

Requirements:

- Optimize image assets.
- Use responsive images.
- Avoid unnecessary JavaScript.
- Lazy-load non-critical imagery.
- Minimize layout shifts.
- Optimize fonts.
- Avoid excessive animation libraries.
- Load 3D assets only where needed.
- Provide graceful fallbacks for unsupported effects.

Aim for strong Core Web Vitals and a consistently responsive experience.

---

# 16. COMPONENT DESIGN STANDARDS

Build reusable components rather than implementing each page independently.

Suggested component groups:

**Layout**
- Header
- Footer
- MainContainer
- Section
- PageLayout

**Navigation**
- DesktopNavigation
- MobileNavigation
- ServicesDropdown
- Breadcrumbs

**Typography**
- DisplayHeading
- SectionHeading
- BodyText
- EyebrowLabel

**Actions**
- PrimaryButton
- SecondaryButton
- TextLink

**Content**
- ServiceCard
- ProjectCard
- IndustryCard
- ArticleCard
- TestimonialCard (only when genuine testimonials exist)

**Sections**
- HeroSection
- CapabilitiesSection
- FeaturedWorkSection
- IndustriesSection
- ApproachSection
- InsightsSection
- CTASection

Use sensible abstractions. Do not create components for every tiny element.

---

# 17. TECHNICAL DESIGN CONSTRAINTS

The visual implementation must respect the approved project architecture.

- Frontend deployment: Vercel.
- Backend services: Supabase.
- Use TypeScript.
- Use reusable, maintainable UI components.
- Keep secret keys out of client-side code.
- Apply Supabase Row Level Security to protected data.
- Validate user input on the server.
- Separate presentation from business logic.
- Do not introduce unnecessary dependencies.
- Do not implement backend functionality merely for visual demonstration.

The design system must work independently of backend availability.

---

# 18. CONTENT & BRAND COMMUNICATION RULES

The website must communicate Spudblocks consistently.

Tone:
- Professional.
- Confident.
- Intelligent.
- Clear.
- Modern.
- Globally understandable.

Writing rules:
- Avoid exaggerated marketing claims.
- Avoid meaningless buzzwords.
- Explain technical services in understandable language.
- Use concise headings.
- Focus on business value and engineering capability.
- Do not fabricate customers, projects, awards, certifications, statistics, or testimonials.

The brand tagline is:

**Engineering the Future.**

The supporting identity is:

**Intelligence. Engineering. Security.**

---

# 19. DESIGN ACCEPTANCE CHECKLIST

A page is not considered visually complete until the following are checked:

- [ ] Correct Spudblocks brand assets.
- [ ] Consistent brand colors.
- [ ] Correct typography hierarchy.
- [ ] Consistent spacing and alignment.
- [ ] Clear content hierarchy.
- [ ] Professional navigation.
- [ ] Responsive desktop layout.
- [ ] Responsive tablet layout.
- [ ] Responsive mobile layout.
- [ ] Accessible buttons and links.
- [ ] Subtle and purposeful animations.
- [ ] No distracting visual effects.
- [ ] Optimized images and graphics.
- [ ] No horizontal overflow.
- [ ] No fabricated content.
- [ ] Consistent appearance across all pages.

---

# 20. FINAL DESIGN DIRECTIVE FOR THE AI CODING ASSISTANT

Treat this document as the primary visual design specification for the Spudblocks website.

Before implementing a page:

1. Read this entire document.
2. Review the existing design system and reusable components.
3. Follow the approved visual direction.
4. Reuse established components and design tokens.
5. Maintain consistency with the existing pages.
6. Test the page at desktop, tablet, and mobile sizes.

Do not independently redesign the website or introduce a different visual direction.

Any significant deviation from this design system must be proposed and approved before implementation.

**The final result should look like a premium, globally positioned technology company: enterprise-grade in structure, futuristic in selected visual details, and exceptional in usability.**
