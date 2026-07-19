-- Yağmur Perde ve Ev Tekstili içerik yönetimi kurulumu
-- Supabase Dashboard > SQL Editor ekranında tamamını bir kez çalıştırın.

create table if not exists public.admin_users (
  email text primary key,
  created_at timestamptz not null default now(),
  constraint admin_users_email_lowercase check (email = lower(email))
);

insert into public.admin_users (email)
values ('ahmetbugrahantr@gmail.com')
on conflict (email) do nothing;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users
    where email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

create table if not exists public.product_categories (
  id text primary key,
  title text not null,
  label text not null,
  description text not null,
  image_url text not null,
  image_alt text not null,
  image_position text,
  whatsapp_message text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint product_category_id_check check (id in ('tul-fon', 'stor-zebra', 'nevresim', 'piko', 'ceyiz'))
);

create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category_id text not null references public.product_categories(id) on update cascade,
  category_label text not null,
  location text not null default 'Elazığ',
  image_url text not null,
  image_path text,
  image_alt text not null,
  image_position text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists product_categories_set_updated_at on public.product_categories;
create trigger product_categories_set_updated_at before update on public.product_categories
for each row execute function public.set_updated_at();

drop trigger if exists gallery_items_set_updated_at on public.gallery_items;
create trigger gallery_items_set_updated_at before update on public.gallery_items
for each row execute function public.set_updated_at();

alter table public.admin_users enable row level security;
alter table public.product_categories enable row level security;
alter table public.gallery_items enable row level security;

drop policy if exists "Admins can read their account" on public.admin_users;
create policy "Admins can read their account" on public.admin_users for select to authenticated using (email = lower(auth.jwt() ->> 'email'));

drop policy if exists "Public can read active product categories" on public.product_categories;
create policy "Public can read active product categories" on public.product_categories for select using (is_active or public.is_admin());
drop policy if exists "Admins manage product categories" on public.product_categories;
create policy "Admins manage product categories" on public.product_categories for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read active gallery items" on public.gallery_items;
create policy "Public can read active gallery items" on public.gallery_items for select using (is_active or public.is_admin());
drop policy if exists "Admins manage gallery items" on public.gallery_items;
create policy "Admins manage gallery items" on public.gallery_items for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into storage.buckets (id, name, public)
values ('site-images', 'site-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can read site images" on storage.objects;
create policy "Public can read site images" on storage.objects for select using (bucket_id = 'site-images');
drop policy if exists "Admins can upload site images" on storage.objects;
create policy "Admins can upload site images" on storage.objects for insert to authenticated with check (bucket_id = 'site-images' and public.is_admin());
drop policy if exists "Admins can update site images" on storage.objects;
create policy "Admins can update site images" on storage.objects for update to authenticated using (bucket_id = 'site-images' and public.is_admin()) with check (bucket_id = 'site-images' and public.is_admin());
drop policy if exists "Admins can delete site images" on storage.objects;
create policy "Admins can delete site images" on storage.objects for delete to authenticated using (bucket_id = 'site-images' and public.is_admin());

insert into public.product_categories (id, title, label, description, image_url, image_alt, image_position, whatsapp_message, sort_order)
values
  ('tul-fon', 'Tül ve fon perde', 'Işığın en zarif hâli', 'Işığı yumuşatan tüller ve mekâna karakter katan fonlarla dengeli, size özel bir görünüm.', '/images/generated/temsil-salon-perde.png', 'Krem tül ve bordo fon perdeli sıcak tonlarda modern salon', 'center', 'Merhaba, tül ve fon perde seçenekleri hakkında bilgi almak istiyorum.', 1),
  ('stor-zebra', 'Stor ve zebra perde', 'Sade ve işlevsel', 'Gün ışığını kolayca kontrol eden, modern yaşam alanlarına uyumlu mekanizmalı çözümler.', '/images/generated/temsil-zebra-perde.png', 'Krem renkli zebra perde uygulanmış modern pencere', 'center', 'Merhaba, stor ve zebra perde seçenekleri hakkında bilgi almak istiyorum.', 2),
  ('nevresim', 'Nevresim', 'Yumuşak bir başlangıç', 'Rahatlık, doku ve zamansız renkleri buluşturan özenli yatak tekstili seçenekleri.', '/images/generated/temsil-nevresim-piko.png', 'Krem nevresim takımıyla hazırlanmış zarif yatak odası', 'center 38%', 'Merhaba, nevresim ürünleri hakkında bilgi almak istiyorum.', 3),
  ('piko', 'Piko', 'İnce işçilik', 'Yatak odanıza renk ve doku kazandıran, zarif dikiş detaylarıyla tamamlanan piko ürünleri.', '/images/generated/temsil-nevresim-piko.png', 'Krem nevresim üzerinde bordo dokulu piko örtü', 'center 78%', 'Merhaba, piko ürünleri ve uygulamaları hakkında bilgi almak istiyorum.', 4),
  ('ceyiz', 'Çeyiz ürünleri', 'Yeni başlangıçlara', 'Birbiriyle uyumlu, kullanışlı ve özenle seçilmiş ev tekstili parçalarından oluşan çeyiz seçenekleri.', '/images/generated/temsil-nevresim-piko.png', 'Krem ve bordo tonlarında uyumlu çeyiz tekstili seçkisi', 'left 48%', 'Merhaba, çeyiz ürünleri ve set seçenekleri hakkında bilgi almak istiyorum.', 5)
on conflict (id) do nothing;

insert into public.gallery_items (title, category_id, category_label, location, image_url, image_alt, image_position, sort_order)
values
  ('Salon tül ve fon uygulaması', 'tul-fon', 'Tül ve fon perde', 'Elazığ', '/images/generated/temsil-salon-perde.png', 'Geniş salon penceresinde krem tül ve bordo fon perde uygulaması', 'center', 1),
  ('Aydınlık oda zebra perde', 'stor-zebra', 'Stor ve zebra perde', 'Elazığ', '/images/generated/temsil-zebra-perde.png', 'Aydınlık odada krem zebra perde uygulaması', 'center', 2),
  ('Krem nevresim seçkisi', 'nevresim', 'Nevresim', 'Elazığ', '/images/generated/temsil-nevresim-piko.png', 'Krem nevresim ve bordo dikiş detayları', 'center 30%', 3)
on conflict do nothing;
