-- seed.sql
-- Catálogo inicial idempotente. Se puede ejecutar más de una vez:
-- siempre deja 6 servicios y 3 barberos con estos slugs.
-- Los precios están en UYU y coinciden con src/data/fallbackContent.js.

insert into public.services
  (name, slug, description, duration_min, price_uyu, category, active, featured, image_url, sort_order)
values
  (
    'Corte clásico',
    'corte-clasico',
    'Tijera y máquina, lavado y peinado a mano. El corte de siempre, bien hecho.',
    45, 1200, 'corte', true, true, null, 10
  ),
  (
    'Corte + barba',
    'corte-barba',
    'El combo completo: corte, perfilado de barba y toalla caliente. Una hora y cuarto.',
    75, 1900, 'combo', true, true, null, 20
  ),
  (
    'Fade',
    'fade',
    'Degradado a máquina, limpio y marcado. Terminación a navaja en cuello y patillas.',
    45, 1300, 'corte', true, true, null, 30
  ),
  (
    'Perfilado de barba',
    'perfilado-barba',
    'Contorno, largo y aceite. Incluye toalla caliente y bálsamo al final.',
    30, 800, 'barba', true, false, null, 40
  ),
  (
    'Afeitado a navaja',
    'afeitado-navaja',
    'Navaja, espuma y bálsamo. El ritual completo, sin apuro y con toalla caliente.',
    40, 1100, 'barba', true, false, null, 50
  ),
  (
    'Corte para niños',
    'corte-nino',
    'Hasta 12 años. Máquina, tijera y paciencia para la primera vez.',
    30, 900, 'nino', true, false, null, 60
  )
on conflict (slug) do update
set name = excluded.name,
    description = excluded.description,
    duration_min = excluded.duration_min,
    price_uyu = excluded.price_uyu,
    category = excluded.category,
    active = excluded.active,
    featured = excluded.featured,
    image_url = excluded.image_url,
    sort_order = excluded.sort_order;

insert into public.barbers
  (name, slug, bio, specialty, photo_url, active, sort_order)
values
  (
    'Rodrigo Silva',
    'rodrigo-silva',
    'Abrió MANCEBO en 2014. Veinte años de oficio, pulso firme y ninguna prisa por terminar.',
    'Clásicos y tijera',
    '/images/barber-1.jpg',
    true,
    10
  ),
  (
    'Camila Ferrari',
    'camila-ferrari',
    'Precisión milimétrica. Si el degradado tiene que repetirse, se repite hasta que quede.',
    'Fades, texturas y color',
    '/images/barber-2.jpg',
    true,
    20
  ),
  (
    'Diego Ache',
    'diego-ache',
    'El pulso más tranquilo del local. La toalla caliente y el aceite de almendras son su firma.',
    'Barba y navaja',
    null,
    true,
    30
  )
on conflict (slug) do update
set name = excluded.name,
    bio = excluded.bio,
    specialty = excluded.specialty,
    photo_url = excluded.photo_url,
    active = excluded.active,
    sort_order = excluded.sort_order;
