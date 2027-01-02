-- Part 1: add flavors. Safe to run any time: it adds to the database without changing
-- any product, price or past order, and older versions of the site ignore it.

begin;

create table public.flavors (
  id text primary key,
  name text not null,
  list_order int
);

-- Anyone can read flavors; only the server's service key can change them
alter table public.flavors enable row level security;
create policy "Anyone can read flavors" on public.flavors for select using (true);
grant select on public.flavors to anon, authenticated;

insert into public.flavors (id, name, list_order) values
  ('nutmeg', 'Nutmeg', 1),
  ('coconut', 'Coconut', 2);

alter table public.item_variations
  add column flavor_id text references public.flavors (id),
  add column is_available boolean not null default true;

-- The three existing chin-chin sizes are the nutmeg ones
update public.item_variations
set flavor_id = 'nutmeg'
where id in ('ch-1-750', 'ch-1-1200', 'ch-1-2500');

commit;

-- Lets the site see the new table and columns right away
notify pgrst, 'reload schema';

-- Should show three rows, all nutmeg
select id, name, price, flavor_id, is_available
from public.item_variations
where parent_id = 'chin_chin_standard'
order by list_order;
