# SPUDBLOCKS — ANIMATION ENGINEERING SKILL

**File:** `animation.skill.md`  
**Project:** Spudblocks Corporate Website  
**Version:** 1.0  
**Category:** Frontend Design & Motion Engineering  
**Animation Direction:** Premium Enterprise + Futuristic Technology  
**Priority:** High

---

# 1. ROLE & RESPONSIBILITY

You are the Motion Design Engineer responsible for implementing the animation system across the Spudblocks website.

Your responsibility is to create a consistent, premium motion experience that communicates:

- Innovation
- Intelligence
- Engineering excellence
- Precision
- Technical sophistication
- Brand identity

The animation experience must feel like a high-quality international technology company's website.

Do not use animations simply to make the website look busy.

Every animation must have a visual or functional purpose.

# 2. CORE ANIMATION PHILOSOPHY

Follow these principles:

1. Smoothness over complexity.
2. Purpose over decoration.
3. Subtlety over excessive motion.
4. Performance over visual effects.
5. Consistency across all pages.
6. Accessibility over unnecessary animation.
7. Natural movement over mechanical transitions.

The website should feel alive, responsive, and sophisticated without distracting visitors from the content.

# 3. APPROVED ANIMATION TECHNOLOGY

Use the following technology preferences.

## Primary animation library

**Framer Motion (Motion for React)**

Use for:
- Component entrance animations.
- Scroll-triggered reveals.
- Hover interactions.
- Page transitions.
- Staggered animations.
- Navigation interactions.
- Animated layout changes.

Use the current compatible Motion for React package and API for the project's installed version. Do not mix incompatible APIs.

## CSS animations

Use CSS for:
- Simple transitions.
- Button hover effects.
- Gradient movement.
- Background effects.
- Small decorative animations.
- Loading indicators.

## 3D and advanced visual effects

Use Three.js or React Three Fiber only when a genuine 3D experience materially improves the design.

Requirements:
- Lazy-load 3D scenes.
- Optimize geometry and textures.
- Provide static fallbacks.
- Avoid unnecessary GPU usage.
- Do not make essential content dependent on 3D rendering.

## Technology restrictions

- Do not install multiple animation libraries for overlapping purposes.
- Do not introduce heavy animation dependencies without justification.
- Avoid manually implementing complex animation systems when a lightweight existing solution is sufficient.
- Inspect the existing dependencies before installing anything.

# 4. GLOBAL MOTION TOKENS

Establish centralized animation tokens.

## Duration

| Token | Duration | Usage |
|---|---:|---|
| Instant | 100ms | Immediate feedback |
| Fast | 150ms | Small UI transitions |
| Normal | 250ms | Buttons and cards |
| Medium | 400ms | Component reveals |
| Slow | 600ms | Section entrances |
| Dramatic | 900ms | Hero storytelling |

These are defaults, not mandatory values for every animation.

## Easing

Preferred easing:

- Standard: `ease-out`
- Smooth: `cubic-bezier(0.22, 1, 0.36, 1)`
- Enter: `cubic-bezier(0.16, 1, 0.3, 1)`
- Exit: `cubic-bezier(0.4, 0, 1, 1)`

Avoid unnecessarily elastic or bouncy easing.

## Movement

Recommended movement ranges:

- Small UI interaction: 2–4px.
- Card hover: 3–6px.
- Content reveal: 12–24px.
- Hero elements: 20–40px.
- Decorative background elements: based on visual composition.

Avoid large movements that make the interface feel unstable.

# 5. HERO SECTION ANIMATIONS

The hero is the primary animation showcase.

It should create an immediate impression of intelligent engineering and technological sophistication.

## 5.1 Headline entrance

Animate the hero headline using a controlled reveal.

Sequence:

1. Eyebrow label appears.
2. Main headline fades in with a slight upward movement.
3. Supporting headline appears.
4. Description enters.
5. CTA buttons appear.
6. Hero visual completes its entrance.

Recommended:
- Fade and translate.
- Short stagger between text elements.
- No aggressive letter-by-letter animation.
- No excessive zoom.

## 5.2 Hero visual

Use an abstract modular geometric composition inspired by the Spudblocks logo.

Possible elements:
- Floating geometric blocks.
- Connected nodes.
- Layered 3D structures.
- Blue-purple gradient lighting.
- Subtle orbiting elements.
- Soft radial illumination.
- Controlled parallax.

Movement must be slow and elegant.

The visual should communicate interconnected technology systems.

## 5.3 Continuous animation

Only selected decorative elements may animate continuously.

Examples:
- Very slow floating movement.
- Gentle rotation.
- Subtle gradient movement.
- Soft light changes.

Avoid continuous movement on every object.

The hero must remain readable and performant on mobile.

# 6. SCROLL-TRIGGERED ANIMATIONS

Use viewport-based entrance animations for selected sections.

Approved effects:
- Fade in.
- Fade and slide up.
- Subtle horizontal reveal.
- Staggered card entrance.
- Image reveal.
- Line or divider expansion.

Recommended behavior:
- Trigger when a meaningful portion of the element enters the viewport.
- Avoid replaying animations unnecessarily.
- Keep content visible if JavaScript or animation initialization fails.
- Avoid hiding important content until the user scrolls.

## Section animation strategy

| Section | Animation |
|---|---|
| Company Introduction | Fade and slight upward movement |
| Capabilities | Staggered card reveal |
| Featured Work | Image and content reveal |
| Industries | Subtle staggered entrance |
| Our Approach | Sequential step reveal |
| Insights | Staggered article cards |
| Final CTA | Fade and background accent transition |
| Footer | Minimal or no entrance animation |

Do not animate every section identically. Introduce visual variety while maintaining consistency.

# 7. COMPONENT INTERACTIONS

## 7.1 Buttons

Hover:
- Subtle color transition.
- Slight elevation or movement.
- Optional restrained gradient transition.

Active:
- Small press effect.
- Immediate visual feedback.

Focus:
- Clearly visible keyboard focus ring.

Do not use excessive scaling, bouncing, or glowing.

## 7.2 Service Cards

Hover:
- Move upward approximately 3–5px.
- Border color transitions toward a brand accent.
- Icon or decorative visual responds subtly.
- Shadow changes slightly.

Keep the card's dimensions stable.

## 7.3 Project Cards

Hover:
- Image zoom between 1.02 and 1.04.
- Content transitions subtly.
- Optional arrow movement.
- No abrupt image cropping or layout shifts.

## 7.4 Navigation

Implement:
- Smooth dropdown appearance.
- Subtle underline or active indicator.
- Mobile menu entrance and exit.
- Clear focus and active states.

Navigation animations must never delay navigation or make controls inaccessible.

## 7.5 Form Interactions

Use subtle feedback for:
- Input focus.
- Validation errors.
- Successful submission.
- Loading state.
- Disabled state.

Never use motion as the only indication of validation status.

# 8. PAGE TRANSITIONS

If page transitions are implemented, they must be fast and unobtrusive.

Preferred:
- Short opacity transition.
- Minimal movement.
- No long full-screen loading animation.

Requirements:
- Support browser back and forward navigation.
- Avoid blocking page content.
- Preserve accessibility.
- Do not introduce navigation flicker.
- Respect reduced-motion preferences.

Page transitions are optional. Do not compromise the framework's routing or rendering behavior to implement them.

# 9. FUTURISTIC VISUAL EFFECTS

Spudblocks may use advanced motion effects selectively.

## Approved effects

### A. Geometric floating

Slow movement of abstract geometric structures.

### B. Gradient illumination

Subtle blue-purple light movement.

### C. Parallax

Small differences in movement between visual layers.

### D. Network connections

Subtle connecting lines or node animations.

### E. Interactive geometric visuals

Elements that respond gently to pointer movement.

### F. Section background transitions

Soft transitions between light and dark sections.

## Restrictions

Do not use:
- Excessive neon glow.
- Aggressive particle effects.
- Fast rotating objects.
- Flashing effects.
- Constant cursor-following animations across the entire website.
- Excessive parallax.
- Unnecessary animated backgrounds.
- Effects that reduce text contrast.

Futuristic effects should be selective, not universal.

# 10. CURSOR INTERACTIONS

Custom cursor effects are optional.

Default behavior should use the native cursor.

If a custom cursor is introduced:
- Only use it for a specific visual experience.
- Never replace essential pointer feedback.
- Disable it on touch devices.
- Preserve accessibility.
- Avoid pointer lag.
- Do not hide the native cursor globally.

# 11. MOBILE ANIMATION RULES

Mobile devices must receive an optimized animation experience.

Requirements:
- Reduce continuous background animations.
- Remove unnecessary pointer-based interactions.
- Avoid heavy parallax.
- Avoid large 3D scenes on low-powered devices.
- Reduce simultaneous animation layers.
- Preserve all essential interactions.
- Prevent horizontal overflow.
- Avoid layout shifts during animation.

Mobile is not an afterthought. Its motion experience must be intentionally designed.

# 12. ACCESSIBILITY & REDUCED MOTION

Respect:

`prefers-reduced-motion: reduce`

When reduced motion is enabled:
- Disable nonessential continuous animations.
- Remove unnecessary parallax.
- Avoid large movement transitions.
- Use immediate or minimal opacity transitions where appropriate.
- Keep content visible.
- Preserve all functionality.

Do not use animation to communicate essential information.

Do not create flashing or rapidly alternating visual effects.

# 13. PERFORMANCE REQUIREMENTS

Animation performance is a mandatory engineering requirement.

Prefer animating:
- `transform`
- `opacity`

Avoid repeatedly animating properties that trigger expensive layout or paint operations, such as:
- `width`
- `height`
- `top`
- `left`
- Large-area `box-shadow`
- Layout-dependent properties

Additional requirements:
- Avoid unnecessary React re-renders during animation.
- Avoid excessive event listeners.
- Clean up animation subscriptions and observers.
- Use Intersection Observer or the animation library's viewport facilities where appropriate.
- Avoid excessive simultaneous animations.
- Optimize SVG complexity.
- Avoid unnecessary filters and blur effects.
- Lazy-load advanced visual experiences.
- Monitor browser console errors.

Do not apply `will-change` globally. Use it selectively and only when profiling justifies it.

# 14. ANIMATION ARCHITECTURE

Create a centralized motion system.

Suggested structure:

```text
src/
├── components/
│   └── motion/
│       ├── FadeIn.tsx
│       ├── Reveal.tsx
│       ├── StaggerContainer.tsx
│       ├── StaggerItem.tsx
│       ├── AnimatedSection.tsx
│       └── MotionConfig.tsx
│
├── lib/
│   └── motion/
│       ├── tokens.ts
│       ├── variants.ts
│       ├── transitions.ts
│       └── motion-utils.ts
│
└── styles/
    └── animations.css
```

This is a suggested architecture, not a requirement to create every file.

Use reusable animation variants and shared timing tokens.

Avoid repeating different animation values throughout individual pages.

Keep animation logic separate from business logic.

# 15. ANIMATION INTENSITY

Use three levels of animation intensity.

## Level 1 — Minimal

For:
- Forms.
- Footer.
- Legal pages.
- Content-heavy pages.
- Administrative interfaces.

## Level 2 — Balanced

For:
- Navigation.
- Service cards.
- Portfolio cards.
- Content sections.
- Standard corporate pages.

## Level 3 — Immersive

For:
- Homepage hero.
- Selected brand storytelling sections.
- Special visual experiences.

The default website animation intensity is Level 2.

Level 3 should be used sparingly.

# 16. ANIMATION QUALITY ASSURANCE

Before approving an animated component, verify:

- [ ] Animation has a clear purpose.
- [ ] Motion matches the Spudblocks brand.
- [ ] Timing is consistent.
- [ ] Easing feels natural.
- [ ] No visual flicker.
- [ ] No layout shift.
- [ ] No unnecessary re-renders.
- [ ] Mobile performance is acceptable.
- [ ] Reduced-motion behavior works.
- [ ] Keyboard interactions remain functional.
- [ ] Content remains visible without animation.
- [ ] No browser console errors.
- [ ] Animation does not interfere with navigation.
- [ ] No unnecessary dependency was introduced.

# 17. IMPLEMENTATION WORKFLOW

Before adding animations to a page:

1. Inspect the existing components.
2. Inspect installed animation dependencies.
3. Review this skill file.
4. Identify which elements genuinely need motion.
5. Reuse existing motion components and tokens.
6. Implement the animation.
7. Test desktop and mobile.
8. Test reduced-motion behavior.
9. Check performance and accessibility.
10. Report changes and verification results.

Do not rewrite existing components unnecessarily.

Do not introduce a new animation library without approval if an appropriate solution already exists.

# 18. STRICT DEVELOPMENT RULES

1. Never animate everything.
2. Never sacrifice usability for visual effects.
3. Never hide essential content behind an animation.
4. Never introduce excessive 3D effects.
5. Never ignore mobile performance.
6. Never ignore reduced-motion preferences.
7. Never create inconsistent animation timings across pages.
8. Never use animation as a substitute for good visual design.
9. Never install unnecessary dependencies.
10. Never modify unrelated business logic when implementing motion.
11. Never claim performance improvements without testing.
12. Document significant deviations from this skill.

# 19. FINAL MOTION DESIGN STANDARD

The final Spudblocks website should feel:

- Smooth, not slow.
- Futuristic, not flashy.
- Interactive, not distracting.
- Premium, not overdecorated.
- Intelligent, not generic.
- Technically sophisticated, not unnecessarily complex.

**Motion Design Identity:**

"Precision in every interaction. Intelligence in every movement."

The animation system must support the Spudblocks brand identity:

**Engineering the Future.**
