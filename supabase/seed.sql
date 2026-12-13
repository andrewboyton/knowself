-- Reference data. Safe to re-run.
insert into public.apps (slug, name, description, colour, status, default_on, sort_order) values
  ('flag', 'Flag', 'Report an incident', '#ed2a7b', 'live', true, 1),
  ('whistle', 'Whistle', 'Report something you know', '#0076bd', 'live', true, 2),
  ('spot', 'Spot', 'Report a physical problem', '#f47f22', 'live', true, 3),
  ('return', 'Return', 'Back to work after time off', '#2f9e48', 'live', false, 4),
  ('maternity-return', 'Maternity return', 'Back to work after maternity', '#1aa8e0', 'coming_soon', false, 5),
  ('maternity-leave', 'Maternity leave', 'Planning your time off', '#fcb619', 'coming_soon', false, 6)
on conflict (slug) do update set
  name = excluded.name, description = excluded.description, colour = excluded.colour,
  status = excluded.status, default_on = excluded.default_on, sort_order = excluded.sort_order;

insert into public.organisations (name, strapline, join_code) values
  ('Demo College', 'Be extraordinary', 'DEMO2026')
on conflict (join_code) do nothing;

insert into public.news_items (title, excerpt) values
  ('Welcome to Self', 'Self helps you capture everyday experiences, notice patterns and speak out safely. You choose what you share.'),
  ('Anonymous by default', 'Nothing you capture is shared unless you choose to share it. You can change your privacy choices at any time.'),
  ('Why small moments matter', 'Noticing how everyday experiences affect you is the first step to healthier decisions.'),
  ('Speaking out safely', 'Flag, Whistle and Spot let you report what you see or experience, with the option to stay anonymous.');
