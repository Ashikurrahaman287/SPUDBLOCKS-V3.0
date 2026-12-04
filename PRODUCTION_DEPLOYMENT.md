# PRODUCTION DEPLOYMENT

## Repository

- Platform direction: Vercel
- Branch: `main`
- Domain: `spudblocks.com`

## Deployment steps

1. Approve the Vercel project and production environment.
2. Configure the environment variables from `.env.example`.
3. Apply and verify the Supabase migration in the approved environment.
4. Provision and verify the initial administrator.
5. Run production build checks.
6. Create a Vercel preview deployment.
7. Verify public routes, forms, admin authentication, SEO output, and browser console.
8. Deploy to production only after explicit approval.

## Rollback

Return to the latest known-good Git commit or Vercel deployment. Database changes require a forward migration or separately approved rollback migration.

## Status

No production deployment, DNS change, Vercel environment configuration, or live Supabase configuration was performed.
