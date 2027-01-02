-- Part 2: add coconut chin-chin. This puts coconut on sale on the public site right away.
-- The flavor is in each name ("Coconut 750g") because the older site doesn't know about
-- flavors. The new site shows it once, as the flavor.

begin;

-- Copies each nutmeg size (photo, description and limits) with its own id, flavor and price
insert into public.item_variations
  (id, parent_id, name, price, description, type, url,
   minimum_quantity, maximum_quantity, list_order, pickup_only, allow_delete, flavor_id)
select
  v.id || '-coconut', v.parent_id, 'Coconut ' || v.name, p.price, v.description, v.type, v.url,
  v.minimum_quantity, v.maximum_quantity, v.list_order, v.pickup_only, v.allow_delete, 'coconut'
from public.item_variations v
join (values
  ('ch-1-750',  29.99),
  ('ch-1-1200', 39.99),
  ('ch-1-2500', 67.99)
) as p (id, price) on p.id = v.id;

-- The description said other flavors were still in the works
update public.items
set description = 'Our best selling, World Famous Chin-Chin! Choose our classic nutmeg or our new coconut flavor.'
where id = 'chin_chin_standard';

commit;

-- Should show six rows: three nutmeg, then three coconut
select id, name, price, flavor_id, is_available
from public.item_variations
where parent_id = 'chin_chin_standard'
order by flavor_id desc, list_order;
