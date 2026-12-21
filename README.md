# Herbal Alive

Responsive React, TypeScript and Vite website for Herbal Alive. Orders and product enquiries are directed to WhatsApp; there is no checkout or payment gateway.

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

The supplied WhatsApp Business number is 076 614 5454. The default is configured as `27766145454`; `VITE_WHATSAPP_NUMBER` can override it using international digits only, without `+`, spaces or punctuation. WhatsApp opens a prepared message; the customer must send it, and Herbal Alive confirms availability, delivery and payment directly.


