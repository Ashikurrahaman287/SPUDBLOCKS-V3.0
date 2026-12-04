# SPUDBLOCKS — SITEMAP & INFORMATION ARCHITECTURE REVIEW

**Status:** Proposed review  
**Primary goal:** Define a clear, scalable public website structure.

## Executive assessment

The existing sitemap provides a strong long-term information architecture and matches the Spudblocks positioning. It separates company, capabilities, industries, work, insights, careers, and contact content effectively.

The sitemap should not be implemented in full for the initial release. Work, insights, detailed industry pages, and careers require approved content or can remain as intentionally minimal states until real information is available.

## Improvements

- Keep only launch-critical routes in the primary navigation.
- Present Industries and Work as optional or Phase 2 destinations unless verified content exists.
- Keep capabilities in a dedicated dropdown or mega-menu.
- Avoid nested URLs that do not provide a clear content benefit.
- Use a consistent CTA from every public page to `/contact`.
- Prevent fabricated case studies, testimonials, vacancies, industry experience, or legal statements.
- Support future case studies and articles with stable dynamic routes only after content approval.

## Recommended sitemap

```mermaid
flowchart TD
  Home["/"]
  About["/about"]
  Capabilities["/capabilities"]
  AI["/capabilities/ai-automation"]
  Software["/capabilities/software-engineering"]
  Security["/capabilities/cybersecurity"]
  Industries["/industries — Phase 2"]
  Work["/work — Phase 2"]
  CaseStudy["/work/[slug] — Future"]
  Insights["/insights — Phase 2"]
  Article["/insights/[slug] — Future"]
  Careers["/careers"]
  Contact["/contact"]

  Home --> About
  Home --> Capabilities
  Capabilities --> AI
  Capabilities --> Software
  Capabilities --> Security
  Home --> Industries
  Home --> Work
  Work --> CaseStudy
  Home --> Insights
  Insights --> Article
  Home --> Careers
  Home --> Contact
```

## Desktop navigation

**Primary navigation:**

1. Home
2. About
3. Capabilities
   - AI & Automation
   - Software Engineering
   - Cybersecurity
4. Industries — Phase 2
5. Work — Phase 2
6. Insights — Phase 2
7. Contact

**Primary CTA:** Start a Project → `/contact`

**Careers:** May appear in the footer and remain present when real information or a no-open-positions state is approved.

## Mobile navigation

- Display a compact menu control.
- Preserve a clear capabilities hierarchy.
- Keep “Start a Project” near the top or bottom of the menu.
- Do not nest more than one level beyond a capability parent.
- Provide clear close, active, focus, and escape behavior.

## Footer architecture

### Company

- About
- Careers
- Contact

### Capabilities

- AI & Automation
- Software Engineering
- Cybersecurity

### Explore

- Industries — when approved
- Work — when approved
- Insights — when approved

### Legal

- Privacy Policy — only after approved policy content
- Terms of Use — only after approved policy content
- Cookie Policy — only if implemented

## Page hierarchy

| Page | URL | Parent | Purpose | Primary audience | Release |
|---|---|---|---|---|---|
| Home | `/` | — | Introduce positioning and capabilities | All visitors | MVP |
| About | `/about` | — | Identity, mission, vision, values | Prospects, partners | MVP |
| Capabilities | `/capabilities` | — | Overview of all capability pillars | Prospects, partners | MVP |
| AI & Automation | `/capabilities/ai-automation` | Capabilities | Explain AI and automation capabilities | Prospects | MVP |
| Software Engineering | `/capabilities/software-engineering` | Capabilities | Explain software engineering capabilities | Prospects | MVP |
| Cybersecurity | `/capabilities/cybersecurity` | Capabilities | Explain security capabilities | Prospects | MVP |
| Industries | `/industries` | — | Proposed sectors or approved experience | Prospects | Phase 2 |
| Work | `/work` | — | Approved portfolio overview | Prospects | Phase 2 |
| Case study | `/work/[slug]` | Work | Approved project detail | Prospects | Future |
| Insights | `/insights` | — | Approved educational content | Visitors, prospects | Phase 2 |
| Article | `/insights/[slug]` | Insights | Approved article detail | Visitors | Future |
| Careers | `/careers` | — | Approved vacancies or no-open-positions state | Applicants | MVP conditional |
| Contact | `/contact` | — | Project inquiry and approved contact routes | Prospects, partners | MVP |

## Visitor journeys

### Company understanding

Home → About → Capabilities → Contact

### Capability discovery

Home → Capabilities overview or direct dropdown selection → Capability detail → Contact

### Project inquiry

Home or capability page → Contact → Inquiry form

### Partner inquiry

Home → About or Capabilities → Contact

### Applicant journey

Footer or navigation → Careers → Approved application or contact route

### Insights journey

Insights listing → Article → Related capability or contact CTA

## MVP, Phase 2, and Future

### MVP

- Home
- About
- Capabilities
- Three capability detail pages
- Contact
- Conditional Careers state

### Phase 2

- Industries
- Work listing
- Insights listing
- Real careers listings

### Future

- Individual case studies
- Individual articles
- Individual industry detail pages
- CMS-backed publishing
- Administrative inquiry management

## Open decisions

1. Confirm whether Industries and Work appear in MVP navigation or remain hidden until approved content exists.
2. Confirm whether Careers appears in the primary navigation or footer only.
3. Approve final primary CTA wording.
4. Approve final contact details and legal policy content.
5. Approve whether individual case studies and articles are included in the Phase 2 scope.

**No existing sitemap or requirements file was modified while preparing this review.**
