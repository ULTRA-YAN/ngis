-- Seed data: initial templates
-- MJML content will be updated with final templates from lib/mjml/sample-template.ts

insert into public.templates (name, category, mjml_template, is_premium, sort_order) values
  ('Classic', 'corporate', '<!-- see SAMPLE_CLASSIC_MJML -->', false, 1),
  ('Minimal', 'minimal', '<!-- see SAMPLE_MINIMAL_MJML -->', false, 2),
  ('Bold', 'creative', '<!-- see SAMPLE_BOLD_MJML -->', false, 3),
  ('Corporate Clean', 'corporate', '<!-- premium template -->', true, 4),
  ('Creative Pro', 'creative', '<!-- premium template -->', true, 5),
  ('Nonprofit Impact', 'nonprofit', '<!-- premium template -->', true, 6),
  ('Student Career', 'student', '<!-- premium template -->', true, 7);
