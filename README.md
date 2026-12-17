# Alpha Herbal

Responsive React, TypeScript and Vite website for Alpha Herbal. Orders and product enquiries are directed to WhatsApp; there is no checkout or payment gateway.

## Local development

1. Install Node.js 20+ and npm.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Configure Supabase and the dedicated WhatsApp Business number (details below).
5. Run `npm run dev` and open the displayed local URL.

The public catalogue currently has a local reference-data fallback. It contains five human wellness products only. Product names, listed prices, sizes, selected ingredient names, and photographs were transcribed/downloaded from the publicly accessible previous website on 17 December 2026. Treat them as reference details and confirm current labels, prices, availability, permissions and imagery before publishing.

## Supabase setup

1. Create a Supabase project and add its project URL and anon/publishable key to `.env.local` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Never put a service-role key in this app.
2. Apply migrations in order from `supabase/migrations/` using the Supabase CLI (`supabase db push`) or SQL editor.
3. Create an administrator through Supabase Authentication. Then, from a trusted SQL editor, promote that exact user: `update public.profiles set role = 'admin' where id = '<auth-user-uuid>';`. Do not expose profile role management to public users.
4. Add product images to the `product-images` Storage bucket. Storage uploads are limited to 5 MB and JPEG, PNG or WebP. Store object paths in `product_images`.
5. Verify RLS policies using both an anonymous session and an administrator account before accepting real submissions.

The reference catalogue migration inserts five products and six ingredients as **unpublished** drafts. Confirm product label copy, prices, sizes, images, availability and all claims before publishing rows. The live frontend fallback is for preview; production should publish verified database rows.

## WhatsApp

Set `VITE_WHATSAPP_NUMBER` to the dedicated WhatsApp Business number in international digits only, without `+`, spaces or punctuation (for example `27…`). The current client number is not yet confirmed. Without this value, links use an email fallback that clearly says the number is not configured; set the correct number before launch. WhatsApp opens a prepared message; the customer must send it, and Alpha Herbal confirms availability, delivery and payment directly.

## Admin

Visit `/admin`. Sign-in uses Supabase Auth. Database policies grant content and submission access only to users whose `profiles.role` is `admin`. Create accounts through Supabase Auth and promote them through a trusted database session. Public application and contact submissions are insert-only; they are private to administrators. Never use a shared frontend password or service-role key in the browser.

The dashboard supports authentication, overview counts, product creation and image upload, application/enquiry review and status updates, ingredient/condition creation, publish/unpublish and delete controls, and website setting edits. Product field editing, category CRUD, ingredient-product association editing, and making database settings dynamically drive all public contact fields remain incomplete.

## Build and deployment

- `npm run build` creates a production build in `dist/`.
- `npm run lint` runs ESLint.
- Deploy `dist/` to Vercel or another static host with SPA rewrite fallback to `/index.html`.
- Set the same `VITE_*` variables in the hosting environment and redeploy after changes.
- Connect the chosen domain and verify HTTPS, canonical URLs, sitemap, `robots.txt`, metadata, and mobile layouts after DNS propagation.
- The included sitemap uses the historic Alpha Herbal domain and must be updated if a replacement domain is chosen.

## Client content and asset checklist

- Confirm current product lineup (five products listed; pet products deliberately excluded), approved descriptions/claims, ingredients, usage directions, sizes, prices, availability and related products.
- Confirm permission to reuse the downloaded logo, product photos and botanical ingredient photos; supply higher-resolution originals if available.
- Provide the WhatsApp Business number, monitored business email, physical address if public, business hours and social accounts.
- Confirm the agent programme process, bulk minimums, benefits, commission/resale terms, application follow-up and current promotional downloads. Historic 50% voucher is not advertised as current.
- Provide approved privacy notice, terms, data-retention policy, POPIA contact, governing law, and consent language; current legal pages are drafts.
- Confirm public conditions-guide scope and authoritative citations, and review all medical disclaimers.
- Confirm administrator names and access process. Set up backups, retention, monitoring and a real spam/rate-limit service before high-volume use.

## Maintenance

Back up the Supabase database regularly, keep migrations in source control, rotate credentials when access changes, and test RLS after policy edits. Review product content and prices whenever labels or stock change. Monitor submissions and remove personal information according to the business-approved retention policy.

