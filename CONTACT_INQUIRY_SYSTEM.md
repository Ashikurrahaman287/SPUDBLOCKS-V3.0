# CONTACT INQUIRY SYSTEM

The project inquiry form submits to `/api/contact`.

## Validation

- Full name is required.
- Email must match a basic valid email format.
- Project type is required.
- Message must contain at least 20 characters.
- Company name and budget range are optional.

## Server behavior

- Validates requests again on the server.
- Applies a basic in-memory IP rate limit.
- Uses the server-only Supabase service-role client when configured.
- Returns generic error responses.
- Rejects submissions with missing Supabase configuration.

## Status

Frontend, API, validation, rate limiting, and database integration code are implemented. Live submission persistence remains unverified until Supabase credentials are configured.
