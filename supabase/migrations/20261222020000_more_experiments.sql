-- The app now has twelve experiments and will gain more. It already treats an
-- unknown name safely, so the database only checks that it looks like a name.
alter table public.room_students drop constraint room_students_module_check;
alter table public.room_students add constraint room_students_module_check check (module ~ '^[a-z]{1,24}$');
