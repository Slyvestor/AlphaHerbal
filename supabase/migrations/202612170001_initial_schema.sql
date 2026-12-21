-- Herbal Alive initial schema. Apply with Supabase CLI or SQL editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.product_categories(id) on delete set null,
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null,
  description text not null default '',
  details jsonb not null default '{}'::jsonb,
  price_cents integer check (price_cents is null or price_cents >= 0),
  currency text not null default 'ZAR' check (currency = 'ZAR'),
  size text,
  is_available boolean not null default true,
  is_published boolean not null default false,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists products_category_idx on public.products(category_id);
create index if not exists products_published_idx on public.products(is_published, is_featured);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null,
  alt_text text not null,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique(product_id, storage_path)
);
create index if not exists product_images_product_idx on public.product_images(product_id, display_order);

create table if not exists public.ingredients (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null,
  description text not null default '',
  image_path text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_ingredients (
  product_id uuid not null references public.products(id) on delete cascade,
  ingredient_id uuid not null references public.ingredients(id) on delete cascade,
  display_order integer not null default 0,
  primary key(product_id, ingredient_id)
);

create table if not exists public.conditions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title text not null,
  category text not null,
  summary text not null default '',
  content text not null default '',
  is_published boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists conditions_published_idx on public.conditions(is_published, display_order);

create table if not exists public.agent_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (length(full_name) between 2 and 160),
  email text not null check (length(email) <= 254),
  phone text not null check (length(phone) between 5 and 40),
  province text not null,
  city text not null,
  business_name text,
  reason text not null check (length(reason) between 5 and 3000),
  additional_info text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists agent_applications_status_idx on public.agent_applications(status, created_at desc);

create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (length(full_name) between 2 and 160),
  email text not null check (length(email) <= 254),
  phone text,
  subject text not null check (length(subject) between 2 and 200),
  message text not null check (length(message) between 5 and 4000),
  status text not null default 'pending' check (status in ('pending','resolved')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists contact_enquiries_status_idx on public.contact_enquiries(status, created_at desc);

create table if not exists public.website_settings (
  key text primary key check (key ~ '^[a-z0-9_]+$'),
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end;
$$;
do $$ declare t text; begin
  foreach t in array array['profiles','product_categories','products','ingredients','conditions','agent_applications','contact_enquiries'] loop
    execute format('drop trigger if exists touch_updated_at on public.%I', t);
    execute format('create trigger touch_updated_at before update on public.%I for each row execute function public.touch_updated_at()', t);
  end loop;
end $$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.profiles p where p.id = (select auth.uid()) and p.role = 'admin');
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin insert into public.profiles(id, full_name) values(new.id, coalesce(new.raw_user_meta_data->>'full_name','')); return new; end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.product_categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.ingredients enable row level security;
alter table public.product_ingredients enable row level security;
alter table public.conditions enable row level security;
alter table public.agent_applications enable row level security;
alter table public.contact_enquiries enable row level security;
alter table public.website_settings enable row level security;

create policy "profiles admin read" on public.profiles for select to authenticated using (public.is_admin());
create policy "profiles admin update" on public.profiles for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "categories public read" on public.product_categories for select to anon, authenticated using (true);
create policy "categories admin write" on public.product_categories for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "published products public read" on public.products for select to anon, authenticated using (is_published or public.is_admin());
create policy "products admin write" on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "published images public read" on public.product_images for select to anon, authenticated using (exists(select 1 from public.products p where p.id=product_id and p.is_published) or public.is_admin());
create policy "images admin write" on public.product_images for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "published ingredients public read" on public.ingredients for select to anon, authenticated using (is_published or public.is_admin());
create policy "ingredients admin write" on public.ingredients for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "product ingredients public read" on public.product_ingredients for select to anon, authenticated using (exists(select 1 from public.products p join public.ingredients i on i.id=ingredient_id where p.id=product_id and p.is_published and i.is_published) or public.is_admin());
create policy "product ingredients admin write" on public.product_ingredients for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "published conditions public read" on public.conditions for select to anon, authenticated using (is_published or public.is_admin());
create policy "conditions admin write" on public.conditions for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "public submit applications" on public.agent_applications for insert to anon, authenticated with check (status='pending');
create policy "admin read applications" on public.agent_applications for select to authenticated using (public.is_admin());
create policy "admin update applications" on public.agent_applications for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "public submit enquiries" on public.contact_enquiries for insert to anon, authenticated with check (status='pending');
create policy "admin read enquiries" on public.contact_enquiries for select to authenticated using (public.is_admin());
create policy "admin update enquiries" on public.contact_enquiries for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "website settings public read" on public.website_settings for select to anon, authenticated using (key not in ('private_notes') or public.is_admin());
create policy "website settings admin write" on public.website_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());

grant select on public.product_categories to anon, authenticated;
grant select on public.products, public.product_images, public.ingredients, public.product_ingredients, public.conditions to anon, authenticated;
grant insert on public.agent_applications, public.contact_enquiries to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- Storage: create public bucket for public product images. Files limited to 5 MB and image formats.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('product-images','product-images',true,5242880,array['image/jpeg','image/png','image/webp'])
on conflict(id) do update set public=true,file_size_limit=5242880,allowed_mime_types=array['image/jpeg','image/png','image/webp'];
create policy "public read product images" on storage.objects for select to anon, authenticated using (bucket_id='product-images');
create policy "admin upload product images" on storage.objects for insert to authenticated with check (bucket_id='product-images' and public.is_admin());
create policy "admin update product images" on storage.objects for update to authenticated using (bucket_id='product-images' and public.is_admin()) with check (bucket_id='product-images' and public.is_admin());
create policy "admin delete product images" on storage.objects for delete to authenticated using (bucket_id='product-images' and public.is_admin());

insert into public.product_categories(name,slug,description,display_order) values
 ('Wellness','wellness','The herbal tonic and everyday wellness products.',1),
 ('Skin care','skin-care','Botanical skin care products.',2),
 ('Muscle & joint care','muscle-joint-care','Topical products for muscle and joint care.',3)
on conflict(slug) do nothing;

