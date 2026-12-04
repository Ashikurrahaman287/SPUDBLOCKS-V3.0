# SPUDBLOCKS — ARCHITECTURE DECISION

**Status:** Recommended architecture — implementation may proceed only with the user's execution authorization.

## Executive recommendation

Use Next.js with the App Router, TypeScript, Tailwind CSS or well-defined CSS Modules, Motion for React, Supabase, and Vercel.

Next.js is the leading recommendation because it provides server-side rendering, static generation, metadata support, server actions or route handlers, and a strong deployment fit for the Spudblocks domain.

The architecture will remain intentionally simple:

- Modern public website first.
- Server-side operations for actionable submissions.
- Supabase PostgreSQL and RLS for protected data.
- No client portal or CMS until separately approved.
- No database or Supabase project creation in this architecture-only task.

## Technology comparison

| Area | Recommended | Alternative | Decision rationale |
|---|---|---|---|
| Frontend framework | Next.js App Router | Vite + React | Next.js provides SEO, metadata, route rendering, server boundaries, and Vercel integration. |
| Language | TypeScript | JavaScript | Type safety improves maintainability for routes, forms, content, and backend responses. |
| Styling | Tailwind CSS | CSS Modules | Tailwind supports centralized, rapid responsive implementation; CSS Modules remain appropriate for isolated complex styles. |
| Animation | Motion for React + CSS | CSS only | Motion provides accessible component and scroll patterns; CSS remains sufficient for simple interactions. |
| 3D | Deferred | Three.js / React Three Fiber | 3D is not required for MVP and should be introduced only if measured design value justifies it. |
| Backend | Next.js route handlers/server actions | Standalone API service | Server boundaries keep the MVP simple and avoid unnecessary infrastructure. |
| Database | Supabase PostgreSQL | Other hosted PostgreSQL | Matches the approved project direction and RLS requirements. |
| Auth | Supabase Auth, deferred | Custom auth | Public visitors do not need accounts; admin auth may be introduced in a later phase. |
| Storage | Supabase Storage, deferred | Local public assets | Official image and CMS upload workflows are not required for the initial implementation. |
| Hosting | Vercel | Other hosting | Matches the approved deployment direction. |

## Application architecture

```mermaid
flowchart LR
  Visitor["Public Visitor"] --> Next["Next.js App Router"]
  Next --> Public["Static/Public Pages"]
  Next --> Server["Server-Side Operations"]
  Server --> Validate["Validation and Abuse Protection"]
  Validate --> Supabase["Supabase PostgreSQL"]
  Next --> Assets["Vercel Static Assets"]
  Admin["Future Administrator"] --> AdminUI["Protected Admin UI"]
  AdminUI --> Auth["Supabase Auth"]
  Auth --> Server
```

### Responsibilities

**Presentation**

- Public pages
- Shared layouts and components
- Navigation
- Responsive styles
- Accessible interactions
- SEO metadata

**Application**

- Server-side validation
- Abuse protection
- Safe database writes
- Future authorization
- Error handling

**Data**

- Contact inquiries
- Future articles
- Future portfolio projects
- Future administrative records

**Infrastructure**

- Vercel deployment
- Supabase services
- Environment variables
- Domain and monitoring

## Routing strategy

Use the App Router:

- `/`
- `/about`
- `/capabilities`
- `/capabilities/ai-automation`
- `/capabilities/software-engineering`
- `/capabilities/cybersecurity`
- `/industries`
- `/work`
- `/work/[slug]`
- `/insights`
- `/insights/[slug]`
- `/careers`
- `/contact`

Dynamic routes should be implemented only when approved content exists.

## Proposed project structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── about/
│   ├── capabilities/
│   ├── industries/
│   ├── work/
│   ├── insights/
│   ├── careers/
│   └── contact/
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── sections/
│   ├── ui/
│   └── forms/
├── features/
│   └── contact/
├── lib/
│   ├── supabase/
│   ├── validation/
│   └── motion/
├── types/
└── styles/
```

This structure is a recommendation, not a mandate to create every file before it is needed.

## Database strategy

Contact inquiry storage should use server-side operations and migrations. RLS must prevent public reads or unrestricted writes.

The public service-role key must never be included in browser code.

Future content models may include articles, categories, authors, portfolio projects, and admin profiles. These entities must be introduced only after approved schema design.

## Security architecture

- Server-side validation for every actionable operation.
- Public Supabase credentials only when explicitly safe.
- Service-role key only in server-only configuration.
- RLS on protected tables.
- Least-privilege access for future administrators.
- Rate limiting or approved abuse protection for inquiries.
- Generic public error responses.
- Database migrations for schema changes.
- Security headers and HTTPS.
- Dependency audits and build checks.

## Animation and visual implementation

- Default to Motion for React for reveals and interactions.
- Use CSS for simple hover and state transitions.
- Respect `prefers-reduced-motion`.
- Avoid continuously animating every element.
- Lazy-load advanced 3D only if later approved.
- Centralize motion tokens and variants.

## Development standards

- Strict or strongly validated TypeScript.
- Reusable components and design tokens.
- Semantic HTML.
- Accessible form labels and focus states.
- Mobile-first responsive CSS.
- Server/client boundaries that make privilege explicit.
- ESLint and framework type/build checks.
- Focused tests for submissions and protected routes.
- No secrets in source or public bundles.

## Deployment strategy

Vercel preview deployments should be used for review before production.

Production configuration must remain separate and require owner approval.

Supabase preview and production environments, domain configuration, and environment variables must not be created or modified in this planning task.

## Risks and trade-offs

- Server actions may increase framework coupling, while route handlers provide clearer API boundaries. Route handlers are preferred for the inquiry endpoint.
- Supabase RLS is essential but can be complex for future admin features.
- Static public content reduces backend dependency but still requires CMS decisions.
- Next.js is more complex than Vite but provides stronger SEO and server rendering.
- No logo assets are present locally, so official asset integration may be blocked until the owner provides them.

## Decisions requiring approval

1. Final confirmation of Next.js App Router.
2. Selection of Tailwind CSS versus CSS Modules.
3. Supabase project selection and environments.
4. Contact inquiry notification provider.
5. Final MVP route scope.
6. CMS and admin requirement timing.
7. Production deployment and domain credentials.
