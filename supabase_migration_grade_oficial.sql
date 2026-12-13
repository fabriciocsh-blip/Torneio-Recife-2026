-- Grade oficial: Grade_Torneio_Recife_2026_Dino_Remanejamento_17-12.xlsx
-- Execute no SQL Editor do Supabase depois de publicar os arquivos atualizados.
-- Garante que os campos de faltas também existam na tabela.
alter table public.games add column if not exists fouls_a integer;
alter table public.games add column if not exists fouls_b integer;
-- Interrompe se houver placares lançados, para não apagar resultados/súmulas.
begin;
do $$
begin
 if exists (select 1 from public.games where score_a is not null or score_b is not null) then
  raise exception 'Há resultados lançados na tabela games. Faça backup e defina a migração desses resultados antes de substituir a grade.';
 end if;
end $$;
delete from public.games;
insert into public.games (game_no,game_date,game_time,venue,category,phase,group_name,round_name,team_a,team_b,score_a,score_b,status)
values
(1,'17/12/2026','08:00','Centro Esportivo Santos Dumont','SUB-14','Classificatória','B','','Marechais (AL)','Fitcamp (PE)',null,null,'Agendado'),
(2,'17/12/2026','08:00','Sport Club do Recife','SUB-14','Classificatória','B','','BNB Clube (CE)','Desportivo Rio Grande (RN)',null,null,'Agendado'),
(3,'17/12/2026','09:30','Centro Esportivo Santos Dumont','SUB-18','Classificatória','A','','BNB Clube (CE)','Fitcamp (PE)',null,null,'Agendado'),
(4,'17/12/2026','09:30','Sport Club do Recife','SUB-14','Classificatória','C','','Sport Recife (PE)','PE Dream Team (PE)',null,null,'Agendado'),
(5,'17/12/2026','11:00','Centro Esportivo Santos Dumont','SUB-16','Classificatória','B','','CTC/Banese (SE)','Iate Clube Pajussara (AL)',null,null,'Agendado'),
(6,'17/12/2026','11:00','Sport Club do Recife','SUB-16','Classificatória','C','','Desportivo Rio Grande (RN)','Fitcamp (PE)',null,null,'Agendado'),
(7,'17/12/2026','12:30','Centro Esportivo Santos Dumont','SUB-18','Classificatória','A','','AADB (PE)','Basquete Elite (RN)',null,null,'Agendado'),
(8,'17/12/2026','12:30','Sport Club do Recife','SUB-16','Classificatória','A','','Sport Recife (PE)','Dunk Basketball (CE)',null,null,'Agendado'),
(9,'17/12/2026','14:00','Centro Esportivo Santos Dumont','SUB-16','Classificatória','B','','BNB Clube (CE)','Dino Basquetebol (PE)',null,null,'Agendado'),
(10,'17/12/2026','14:00','Sport Club do Recife','SUB-14','Classificatória','C','','CTC/Banese (SE)','Iate Clube Pajussara (AL)',null,null,'Agendado'),
(11,'17/12/2026','15:30','Centro Esportivo Santos Dumont','SUB-16','Classificatória','C','','RA10 Omnimagem (CE)','Marechais (AL)',null,null,'Agendado'),
(12,'17/12/2026','15:30','Sport Club do Recife','SUB-16','Classificatória','A','','AADB (PE)','Aeroclube (RN)',null,null,'Agendado'),
(13,'17/12/2026','17:00','Centro Esportivo Santos Dumont','SUB-14','Classificatória','A','','Aeroclube (RN)','Dino Basquetebol (PE)',null,null,'Agendado'),
(14,'17/12/2026','18:30','Sport Club do Recife','SUB-18','Classificatória','B','','Iate Clube Pajussara (AL)','Dunk Basketball (CE)',null,null,'Agendado'),
(15,'17/12/2026','20:00','Sport Club do Recife','SUB-14','Classificatória','A','','AADB (PE)','Dino Basquetebol (PE)',null,null,'Agendado'),
(16,'18/12/2026','08:00','Centro Esportivo Santos Dumont','SUB-14','Classificatória','C','','Sport Recife (PE)','Iate Clube Pajussara (AL)',null,null,'Agendado'),
(17,'18/12/2026','08:00','Sport Club do Recife','SUB-16','Classificatória','B','','CTC/Banese (SE)','Dino Basquetebol (PE)',null,null,'Agendado'),
(18,'18/12/2026','09:30','Centro Esportivo Santos Dumont','SUB-14','Classificatória','B','','Marechais (AL)','Desportivo Rio Grande (RN)',null,null,'Agendado'),
(19,'18/12/2026','09:30','Sport Club do Recife','SUB-14','Classificatória','B','','BNB Clube (CE)','Fitcamp (PE)',null,null,'Agendado'),
(20,'18/12/2026','11:00','Centro Esportivo Santos Dumont','SUB-14','Classificatória','C','','CTC/Banese (SE)','PE Dream Team (PE)',null,null,'Agendado'),
(21,'18/12/2026','11:00','Sport Club do Recife','SUB-16','Classificatória','B','','BNB Clube (CE)','Iate Clube Pajussara (AL)',null,null,'Agendado'),
(22,'18/12/2026','12:30','Centro Esportivo Santos Dumont','SUB-16','Classificatória','C','','RA10 Omnimagem (CE)','Fitcamp (PE)',null,null,'Agendado'),
(23,'18/12/2026','12:30','Sport Club do Recife','SUB-14','Classificatória','A','','Aeroclube (RN)','CRB (AL)',null,null,'Agendado'),
(24,'18/12/2026','14:00','Centro Esportivo Santos Dumont','SUB-18','Classificatória','A','','AADB (PE)','Fitcamp (PE)',null,null,'Agendado'),
(25,'18/12/2026','14:00','Sport Club do Recife','SUB-16','Classificatória','C','','Desportivo Rio Grande (RN)','Marechais (AL)',null,null,'Agendado'),
(26,'18/12/2026','15:30','Centro Esportivo Santos Dumont','SUB-16','Classificatória','A','','Sport Recife (PE)','Aeroclube (RN)',null,null,'Agendado'),
(27,'18/12/2026','15:30','Sport Club do Recife','SUB-16','Classificatória','A','','AADB (PE)','Dunk Basketball (CE)',null,null,'Agendado'),
(28,'18/12/2026','17:00','Sport Club do Recife','SUB-18','Classificatória','B','','Iate Clube Pajussara (AL)','Sport Recife (PE)',null,null,'Agendado'),
(29,'18/12/2026','18:30','Sport Club do Recife','SUB-18','Classificatória','A','','BNB Clube (CE)','Basquete Elite (RN)',null,null,'Agendado'),
(30,'18/12/2026','20:00','Sport Club do Recife','SUB-14','Classificatória','A','','AADB (PE)','CRB (AL)',null,null,'Agendado'),
(31,'19/12/2026','08:00','Centro Esportivo Santos Dumont','SUB-16','Classificatória','B','','CTC/Banese (SE)','BNB Clube (CE)',null,null,'Agendado'),
(32,'19/12/2026','09:30','Centro Esportivo Santos Dumont','SUB-14','Classificatória','A','','CRB (AL)','Dino Basquetebol (PE)',null,null,'Agendado'),
(33,'19/12/2026','11:00','Centro Esportivo Santos Dumont','SUB-16','Classificatória','A','','Aeroclube (RN)','Dunk Basketball (CE)',null,null,'Agendado'),
(34,'19/12/2026','12:30','Centro Esportivo Santos Dumont','SUB-16','Classificatória','C','','Fitcamp (PE)','Marechais (AL)',null,null,'Agendado'),
(35,'19/12/2026','13:00','Sport Club do Recife','SUB-16','Classificatória','C','','RA10 Omnimagem (CE)','Desportivo Rio Grande (RN)',null,null,'Agendado'),
(36,'19/12/2026','14:00','Centro Esportivo Santos Dumont','SUB-18','Classificatória','B','','Dunk Basketball (CE)','Sport Recife (PE)',null,null,'Agendado'),
(37,'19/12/2026','14:30','Sport Club do Recife','SUB-18','Classificatória','A','','BNB Clube (CE)','AADB (PE)',null,null,'Agendado'),
(38,'19/12/2026','15:30','Centro Esportivo Santos Dumont','SUB-14','Classificatória','C','','Iate Clube Pajussara (AL)','PE Dream Team (PE)',null,null,'Agendado'),
(39,'19/12/2026','16:00','Sport Club do Recife','SUB-14','Classificatória','A','','AADB (PE)','Aeroclube (RN)',null,null,'Agendado'),
(40,'19/12/2026','17:00','Centro Esportivo Santos Dumont','SUB-14','Classificatória','C','','Sport Recife (PE)','CTC/Banese (SE)',null,null,'Agendado'),
(41,'19/12/2026','17:30','Sport Club do Recife','SUB-18','Classificatória','A','','Basquete Elite (RN)','Fitcamp (PE)',null,null,'Agendado'),
(42,'19/12/2026','18:30','Centro Esportivo Santos Dumont','SUB-16','Classificatória','A','','Sport Recife (PE)','AADB (PE)',null,null,'Agendado'),
(43,'19/12/2026','19:00','Sport Club do Recife','SUB-14','Classificatória','B','','Marechais (AL)','BNB Clube (CE)',null,null,'Agendado'),
(44,'19/12/2026','20:00','Centro Esportivo Santos Dumont','SUB-16','Classificatória','B','','Dino Basquetebol (PE)','Iate Clube Pajussara (AL)',null,null,'Agendado'),
(45,'19/12/2026','20:30','Sport Club do Recife','SUB-14','Classificatória','B','','Desportivo Rio Grande (RN)','Fitcamp (PE)',null,null,'Agendado'),
(46,'20/12/2026','09:30','Centro Esportivo Santos Dumont','SUB-14','Semifinal','','Semifinal 1','1º colocado geral','4º classificado',null,null,'Agendado'),
(47,'20/12/2026','11:00','Centro Esportivo Santos Dumont','SUB-14','Semifinal','','Semifinal 2','2º colocado geral','3º classificado',null,null,'Agendado'),
(48,'20/12/2026','12:30','Centro Esportivo Santos Dumont','SUB-16','Semifinal','','Semifinal 1','1º colocado geral','4º classificado',null,null,'Agendado'),
(49,'20/12/2026','13:00','Sport Club do Recife','SUB-14','Disputa de 3º lugar','','Disputa de 3º lugar','Perdedor SF1','Perdedor SF2',null,null,'Agendado'),
(50,'20/12/2026','14:00','Centro Esportivo Santos Dumont','SUB-16','Semifinal','','Semifinal 2','2º colocado geral','3º classificado',null,null,'Agendado'),
(51,'20/12/2026','14:30','Sport Club do Recife','SUB-14','Final','','Final','Vencedor SF1','Vencedor SF2',null,null,'Agendado'),
(52,'20/12/2026','15:30','Centro Esportivo Santos Dumont','SUB-18','Semifinal','','Semifinal 1','1º Chave A','2º Chave B',null,null,'Agendado'),
(53,'20/12/2026','16:00','Sport Club do Recife','SUB-16','Disputa de 3º lugar','','Disputa de 3º lugar','Perdedor SF1','Perdedor SF2',null,null,'Agendado'),
(54,'20/12/2026','17:00','Centro Esportivo Santos Dumont','SUB-18','Semifinal','','Semifinal 2','1º Chave B','2º Chave A',null,null,'Agendado'),
(55,'20/12/2026','17:30','Sport Club do Recife','SUB-16','Final','','Final','Vencedor SF1','Vencedor SF2',null,null,'Agendado'),
(56,'20/12/2026','19:00','Sport Club do Recife','SUB-18','Disputa de 3º lugar','','Disputa de 3º lugar','Perdedor SF1','Perdedor SF2',null,null,'Agendado'),
(57,'20/12/2026','20:30','Sport Club do Recife','SUB-18','Final','','Final','Vencedor SF1','Vencedor SF2',null,null,'Agendado');
commit;
