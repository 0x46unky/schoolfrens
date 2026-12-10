-- Schoolfrens: Datenbank in Supabase – im SELBEN Projekt wie Ratne, Blockfrens, Snekfrens, Curvefrens
-- und Spacefrens. Nutzt die vorhandene Tabelle public.players und die Funktion register_player aus Ratne
-- (gleicher Spieler-Code für alle Apps).
-- Einmal im Supabase-Dashboard unter "SQL Editor" einfügen und "Run" klicken.
--
-- Sicherheitskonzept wie bei den anderen Apps: Tabelle für den Browser gesperrt, Zugriff nur
-- über die Funktionen unten. Eintragen nur mit der geheimen Spieler-ID.
-- Hinweis: Die Übungen laufen im Browser, der Server prüft Runden nur auf Plausibilität.
--
-- Neue Fächer und Übungen brauchen KEIN neues SQL: Fach und Übung sind freie Kennungen
-- (Kleinbuchstaben, Ziffern, Bindestrich).

-- ---------- Tabelle ----------
-- Eine Zeile je gespielter Runde. Punkte je Fach = Summe aller Runden.
create table if not exists public.school_rounds (
  id          bigint generated always as identity primary key,
  player_id   uuid not null references public.players (id) on delete cascade,
  subject     text not null check (subject ~ '^[a-z]{2,20}$'),
  program     text not null check (program ~ '^[a-z0-9-]{2,30}$'),
  correct     smallint not null check (correct >= 0),
  total       smallint not null check (total between 1 and 50 and correct <= total),
  points      int not null check (points between 0 and 1500),
  duration_ms int not null check (duration_ms between 0 and 7200000),   -- höchstens 2 h
  created_at  timestamptz not null default now()
);
create index if not exists school_rounds_player on public.school_rounds (player_id, subject);
create index if not exists school_rounds_subject on public.school_rounds (subject);

alter table public.school_rounds enable row level security;
revoke all on public.school_rounds from anon, authenticated;

-- ---------- Funktionen ----------

-- Name zu einem Spieler-Code (Anmeldung auf einem anderen Gerät).
create or replace function public.school_player(p_player uuid)
returns text
language sql stable security definer set search_path = ''
as $$
  select name from public.players where id = p_player;
$$;

-- Runde eintragen (höchstens eine alle 5 Sekunden je Spieler).
-- Plausibel: höchstens 30 Punkte je richtiger Aufgabe, mindestens 0,5 s je Aufgabe.
create or replace function public.school_submit_round(p_player uuid, p_subject text, p_program text,
                                                      p_correct int, p_total int, p_points int,
                                                      p_duration_ms int)
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if not exists (select 1 from public.players where id = p_player) then
    raise exception 'unknown_player' using errcode = 'P0001';
  end if;
  if p_correct < 0 or p_total < 1 or p_total > 50 or p_correct > p_total
     or p_points < 0 or p_points > p_correct * 30
     or p_duration_ms < p_total * 500 then
    raise exception 'implausible' using errcode = 'P0001';
  end if;
  if exists (select 1 from public.school_rounds
             where player_id = p_player and created_at > now() - interval '5 seconds') then
    raise exception 'too_fast' using errcode = 'P0001';
  end if;
  insert into public.school_rounds (player_id, subject, program, correct, total, points, duration_ms)
  values (p_player, p_subject, p_program, p_correct, p_total, p_points, p_duration_ms);
end;
$$;

-- Eigene Punkte je Fach (Kopfzeile, Fachkacheln).
create or replace function public.school_my_points(p_player uuid)
returns table (subject text, points bigint, rounds bigint)
language sql stable security definer set search_path = ''
as $$
  select r.subject, sum(r.points), count(*)
  from public.school_rounds r
  where r.player_id = p_player
  group by r.subject;
$$;

-- Bestenliste: Punkte je Spieler in einem Fach, oder über alle Fächer (p_subject = null).
create or replace function public.school_leaderboard(p_subject text default null, p_limit int default 20)
returns table (name text, points bigint, rounds bigint)
language sql stable security definer set search_path = ''
as $$
  select p.name, sum(r.points), count(*)
  from public.school_rounds r
  join public.players p on p.id = r.player_id
  where p_subject is null or r.subject = p_subject
  group by p.id, p.name
  order by 2 desc, 3 asc, p.name
  limit least(greatest(p_limit, 1), 100);
$$;

-- Postgres gibt neue Funktionen standardmäßig an PUBLIC frei – nur anon soll sie aufrufen.
revoke execute on function public.school_player(uuid)                                    from public;
revoke execute on function public.school_submit_round(uuid, text, text, int, int, int, int) from public;
revoke execute on function public.school_my_points(uuid)                                 from public;
revoke execute on function public.school_leaderboard(text, int)                          from public;

grant execute on function public.school_player(uuid)                                    to anon;
grant execute on function public.school_submit_round(uuid, text, text, int, int, int, int) to anon;
grant execute on function public.school_my_points(uuid)                                 to anon;
grant execute on function public.school_leaderboard(text, int)                          to anon;
