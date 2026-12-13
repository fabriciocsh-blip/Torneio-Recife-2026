-- 5º Torneio Recife 2026: métricas de faltas por partida
-- Execute uma única vez no SQL Editor do Supabase.
alter table public.games
  add column if not exists fouls_a integer,
  add column if not exists fouls_b integer;

alter table public.games
  drop constraint if exists games_fouls_nonnegative;
alter table public.games
  add constraint games_fouls_nonnegative
  check ((fouls_a is null or fouls_a >= 0) and (fouls_b is null or fouls_b >= 0));

comment on column public.games.fouls_a is 'Total de faltas cometidas pela equipe A, conforme súmula validada.';
comment on column public.games.fouls_b is 'Total de faltas cometidas pela equipe B, conforme súmula validada.';
