alter table public.contact_messages
  add column if not exists company_name text,
  add column if not exists country text,
  add column if not exists role text,
  add column if not exists phone text,
  add column if not exists company_website text,
  add column if not exists industry text,
  add column if not exists organization_type text,
  add column if not exists inquiry_type text,
  add column if not exists project_timeline text,
  add column if not exists preferred_contact text,
  add column if not exists source text not null default 'contact_form',
  add column if not exists submission_id uuid not null default gen_random_uuid();

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'contact_messages_company_name_length') then
    alter table public.contact_messages add constraint contact_messages_company_name_length
      check (company_name is null or char_length(company_name) <= 150);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'contact_messages_country_length') then
    alter table public.contact_messages add constraint contact_messages_country_length
      check (country is null or char_length(country) between 1 and 100);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'contact_messages_role_length') then
    alter table public.contact_messages add constraint contact_messages_role_length
      check (role is null or char_length(role) <= 120);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'contact_messages_phone_length') then
    alter table public.contact_messages add constraint contact_messages_phone_length
      check (phone is null or char_length(phone) between 5 and 30);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'contact_messages_company_website_length') then
    alter table public.contact_messages add constraint contact_messages_company_website_length
      check (company_website is null or char_length(company_website) <= 2048);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'contact_messages_industry_length') then
    alter table public.contact_messages add constraint contact_messages_industry_length
      check (industry is null or char_length(industry) <= 120);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'contact_messages_organization_type_valid') then
    alter table public.contact_messages add constraint contact_messages_organization_type_valid
      check (organization_type is null or organization_type in (
        'Startup', 'Small business', 'Medium-sized business', 'Enterprise',
        'Educational institution', 'Individual/freelancer', 'Other'
      ));
  end if;
  if not exists (select 1 from pg_constraint where conname = 'contact_messages_inquiry_type_valid') then
    alter table public.contact_messages add constraint contact_messages_inquiry_type_valid
      check (inquiry_type is null or inquiry_type in (
        'AI/ML project', 'AI automation', 'Freelance collaboration', 'Business partnership',
        'Internship/job opportunity', 'Technical consultation', 'General enquiry', 'Other'
      ));
  end if;
  if not exists (select 1 from pg_constraint where conname = 'contact_messages_project_timeline_valid') then
    alter table public.contact_messages add constraint contact_messages_project_timeline_valid
      check (project_timeline is null or project_timeline in (
        'Immediately', 'Within one month', 'Within three months', 'Exploring possibilities', 'Not decided'
      ));
  end if;
  if not exists (select 1 from pg_constraint where conname = 'contact_messages_preferred_contact_valid') then
    alter table public.contact_messages add constraint contact_messages_preferred_contact_valid
      check (preferred_contact is null or preferred_contact in ('Email', 'Phone', 'Either'));
  end if;
  if not exists (select 1 from pg_constraint where conname = 'contact_messages_source_valid') then
    alter table public.contact_messages add constraint contact_messages_source_valid
      check (source in ('contact_form', 'conversation_page'));
  end if;
  if not exists (select 1 from pg_constraint where conname = 'contact_messages_conversation_required_fields') then
    alter table public.contact_messages add constraint contact_messages_conversation_required_fields
      check (source <> 'conversation_page' or (country is not null and inquiry_type is not null));
  end if;
end
$$;

create unique index if not exists contact_messages_submission_id_uidx
  on public.contact_messages (submission_id);

create index if not exists contact_messages_source_created_at_idx
  on public.contact_messages (source, created_at desc);

-- This is an additive schema change. Existing RLS remains enabled, with no new policies.
