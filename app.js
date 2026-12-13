// Configure Supabase in config.js to enable shared, live updates and secure organization access.
const SUPABASE_URL = window.APP_CONFIG?.SUPABASE_URL || "";
const SUPABASE_ANON_KEY = window.APP_CONFIG?.SUPABASE_ANON_KEY || "";
const db = (SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase) ? window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY) : null;
let games = [...window.SEED_GAMES];
let session = null, activeDay = "";
const $ = id => document.getElementById(id);
const dates = [...new Set(games.map(g=>g.game_date))];
const teams = [...new Set(games.flatMap(g=>[g.team_a,g.team_b]))].sort();
const teamCategory = {
  "SUB-14": [
    "AADB (PE)",
    "Aeroclube (RN)",
    "CRB (AL)",
    "Dino Basquetebol (PE)",
    "Marechais (AL)",
    "BNB Clube (CE)",
    "Desportivo Rio Grande (RN)",
    "Fitcamp (PE)",
    "Sport Recife (PE)",
    "CTC/Banese (SE)",
    "Iate Clube Pajussara (AL)",
    "PE Dream Team (PE)"
  ],
  "SUB-16": [
    "Sport Recife (PE)",
    "AADB (PE)",
    "Aeroclube (RN)",
    "Dunk Basketball (CE)",
    "CTC/Banese (SE)",
    "BNB Clube (CE)",
    "Dino Basquetebol (PE)",
    "Iate Clube Pajussara (AL)",
    "RA10 Omnimagem (CE)",
    "Desportivo Rio Grande (RN)",
    "Fitcamp (PE)",
    "Marechais (AL)"
  ],
  "SUB-18": [
    "BNB Clube (CE)",
    "AADB (PE)",
    "Basquete Elite (RN)",
    "Fitcamp (PE)",
    "Iate Clube Pajussara (AL)",
    "Dunk Basketball (CE)",
    "Sport Recife (PE)"
  ]
};
const teamGroups = {
  "SUB-14": {
    "AADB (PE)": "A",
    "Aeroclube (RN)": "A",
    "CRB (AL)": "A",
    "Dino Basquetebol (PE)": "A",
    "Marechais (AL)": "B",
    "BNB Clube (CE)": "B",
    "Desportivo Rio Grande (RN)": "B",
    "Fitcamp (PE)": "B",
    "Sport Recife (PE)": "C",
    "CTC/Banese (SE)": "C",
    "Iate Clube Pajussara (AL)": "C",
    "PE Dream Team (PE)": "C"
  },
  "SUB-16": {
    "Sport Recife (PE)": "A",
    "AADB (PE)": "A",
    "Aeroclube (RN)": "A",
    "Dunk Basketball (CE)": "A",
    "CTC/Banese (SE)": "B",
    "BNB Clube (CE)": "B",
    "Dino Basquetebol (PE)": "B",
    "Iate Clube Pajussara (AL)": "B",
    "RA10 Omnimagem (CE)": "C",
    "Desportivo Rio Grande (RN)": "C",
    "Fitcamp (PE)": "C",
    "Marechais (AL)": "C"
  },
  "SUB-18": {
    "BNB Clube (CE)": "A",
    "AADB (PE)": "A",
    "Basquete Elite (RN)": "A",
    "Fitcamp (PE)": "A",
    "Iate Clube Pajussara (AL)": "B",
    "Dunk Basketball (CE)": "B",
    "Sport Recife (PE)": "B"
  }
};
const TEAM_LOGOS = [
 ["aadb","assets/teams/1_aadb.png"],["aeroclube","assets/teams/aeroclube.png"],
 ["basquete elite","assets/teams/1_Basquete%20elite.png"],["bnb clube","assets/teams/1_Bnb%20Clube.png"],
 ["campestre","assets/teams/1_Campestre%20Basquete.png"],["cbc","assets/teams/1_CBC.png"],
 ["crb","assets/teams/1_CRB.png"],["ctc/banese","assets/teams/1_CTC-Banese.png"],
 ["desportivo","assets/teams/1_Desportivo%20RN.png"],["dino","assets/teams/1_Dino%20basquetebol.png"],
 ["dream team","assets/teams/1_Dream%20team%20Pe.png"],["dunk","assets/teams/1_Dunk%20Basketball.png"],
 ["fitcamp","assets/teams/1_Fitcamp.png"],["iate clube","assets/teams/1_Iate%20Clube%20Paju%C3%A7ara.png"],
 ["mandacaru","assets/teams/1_Mandacaru.png"],["marechais","assets/teams/1_Marechais.png"],
 ["omnimagem","assets/teams/1_Omnimagem%20basketball.png"],["sport","assets/teams/1_Sport.png"]
];
function normalizedName(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}
function teamLogo(team){const n=normalizedName(team);const hit=TEAM_LOGOS.find(([key])=>n.includes(normalizedName(key)));return hit?hit[1]:""}
function teamMark(team,extra=""){const src=teamLogo(team);return src?`<img class="team-mark ${extra}" src="${src}" alt="" loading="lazy">`:`<span class="team-mark-fallback ${extra}">🏀</span>`}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2800)}
function fmtDate(s){return s}
function scoreText(g){return g.score_a!==null&&g.score_b!==null?`${g.score_a} × ${g.score_b}`:"—"}
function filtered(){return games.filter(g=>(!$("catFilter").value||g.category===$("catFilter").value)&&(!$("dateFilter").value||g.game_date===$("dateFilter").value)&&(!$("venueFilter").value||g.venue===$("venueFilter").value)&&(!activeDay||g.game_date===activeDay)&&(! $("teamFilter").value||(`${g.team_a} ${g.team_b}`).toLowerCase().includes($("teamFilter").value.toLowerCase())))}
function renderDays(){ $("daybar").innerHTML=`<button class="${!activeDay?'active':''}" data-day="">TODOS OS DIAS</button>`+dates.map(d=>`<button class="${activeDay===d?'active':''}" data-day="${d}">${d.slice(0,5)}</button>`).join("");$("daybar").querySelectorAll("button").forEach(b=>b.onclick=()=>{activeDay=b.dataset.day;renderDays();renderGames()})}
function renderGames(){let arr=filtered();$("gamesList").innerHTML=arr.length?arr.map(g=>`<article class="game"><div class="game-time">${g.game_time}<small>JOGO ${g.game_no}</small></div><div class="match"><div class="team-versus">${teamMark(g.team_a)}<span>${g.team_a}</span></div><span class="versus">×</span><div class="team-versus">${teamMark(g.team_b)}<span>${g.team_b}</span></div></div><div class="score">${scoreText(g)}</div><div class="status ${g.status==='Finalizado'?'final':''}">${g.status}</div><div class="game-meta">${g.category} · ${g.phase} ${g.group_name?`· Grupo ${g.group_name}`:(g.round_name?`· ${g.round_name}`:"")}<br>${g.venue}</div></article>`).join(""):`<div class="empty">Nenhuma partida encontrada com esses filtros.</div>`}
function standings(cat){const rows={};(teamCategory[cat]||[]).forEach(t=>rows[t]={team:t,group:teamGroups[cat]?.[t],gp:0,w:0,l:0,pf:0,pa:0,pts:0});games.filter(g=>g.category===cat&&g.score_a!==null&&g.score_b!==null).forEach(g=>[[g.team_a,g.score_a,g.score_b],[g.team_b,g.score_b,g.score_a]].forEach(([t,pf,pa])=>{if(!rows[t])return;const r=rows[t];r.gp++;r.pf+=Number(pf);r.pa+=Number(pa);if(pf>pa){r.w++;r.pts+=2}else{r.l++;r.pts+=1}}));const cmp=(a,b)=>b.pts-a.pts||((b.pf-b.pa)-(a.pf-a.pa))||(a.pa-b.pa);return Object.values(rows).sort((a,b)=>cmp(a,b))}
function renderStand(cat){const rs=standings(cat);const groups=[...new Set((teamCategory[cat]||[]).map(t=>teamGroups[cat]?.[t]))].sort();const table=(arr)=>`<div class="group-standings"><h3>GRUPO ${arr[0]?.group||""}</h3><table><thead><tr><th>EQUIPE</th><th>J</th><th>V</th><th>D</th><th>PF</th><th>PC</th><th>SALDO</th><th>PTS</th></tr></thead><tbody>${arr.map((r,i)=>`<tr><td><span class="stand-team">${teamMark(r.team)}<span>${i+1}. ${r.team}</span></span></td><td>${r.gp}</td><td>${r.w}</td><td>${r.l}</td><td>${r.pf}</td><td>${r.pa}</td><td>${r.pf-r.pa}</td><td><b>${r.pts}</b></td></tr>`).join("")}</tbody></table></div>`;
const byGroup=groups.map(g=>rs.filter(r=>r.group===g).sort((a,b)=>b.pts-a.pts||((b.pf-b.pa)-(a.pf-a.pa))||(a.pa-b.pa)));
let qualified=[];if(cat==="SUB-18"){qualified=byGroup.flatMap(g=>g.slice(0,2));}else{const leaders=byGroup.map(g=>g[0]).filter(Boolean);const runners=byGroup.map(g=>g[1]).filter(Boolean).sort((a,b)=>b.pts-a.pts||((b.pf-b.pa)-(a.pf-a.pa))||(a.pa-b.pa));qualified=[...leaders,...runners.slice(0,1)];}
const hasResults=rs.some(r=>r.gp>0);const qualification=qualified.length&&hasResults?`<div class="qualification-box"><h3>PROJEÇÃO DE CLASSIFICADOS</h3><p>${cat==="SUB-18"?"Os dois primeiros de cada chave avançam às semifinais.":"Os líderes dos três grupos e o melhor segundo colocado avançam às semifinais."}</p><div>${qualified.map(r=>`<span>${teamMark(r.team)}<b>${r.team}</b><small>Grupo ${r.group}</small></span>`).join("")}</div></div>`:"";
$("standings").innerHTML=byGroup.map(table).join("")+qualification;}
function renderTeams(){$("teamsGrid").innerHTML=Object.entries(teamCategory).map(([cat,ts])=>`<div class="category-team-block"><h3>${cat}</h3><div class="team-category-grid">${ts.map(t=>`<div class="team"><div class="team-crest">${teamMark(t)}</div><b>${t}</b></div>`).join("")}</div></div>`).join("");const sponsors=[["Copergás","assets/sponsors/1_Copergas.png"]];const supporters=[["F5 Recovery","assets/support/1_F5%20Recovery.png"],["Federação Pernambucana de Basketball","assets/support/1_FPB.png"],["Mais Vida","assets/support/1_Mais%20Vida.png"],["Mirante Fardamentos","assets/support/1_Mirante%20Fardamentos.png"],["Secretaria de Educação do Governo de Pernambuco","assets/support/1_Sec%20Educa%C3%A7%C3%A3o%20GovPe.png"],["Torcida","assets/support/1_Torcida.png"],["Toyolex","assets/support/1_Toyolex.png"]];$("sponsorsGrid").innerHTML=sponsors.map(([n,s])=>`<div class="partner-logo"><img src="${s}" alt="${n}" loading="lazy"><b>${n}</b></div>`).join("");$("supportGrid").innerHTML=supporters.map(([n,s])=>`<div class="partner-logo"><img src="${s}" alt="${n}" loading="lazy"><b>${n}</b></div>`).join("")}
function renderAdmin(){const cat=$("adminCat").value, q=$("adminSearch").value.toLowerCase();const arr=games.filter(g=>(!cat||g.category===cat)&&(`${g.team_a} ${g.team_b} ${g.game_no}`).toLowerCase().includes(q));$("adminGames").innerHTML=arr.map(g=>{const hasResult=g.score_a!==null&&g.score_b!==null;return `<div class="admin-game"><div><b>J${g.game_no} · ${teamMark(g.team_a)} ${g.team_a} × ${teamMark(g.team_b)} ${g.team_b}</b><small>${g.game_date} · ${g.game_time} · ${g.category} · ${g.venue}</small><div class="admin-actions"><button class="edit-btn" data-edit="${g.game_no}">Editar partida</button><button class="clear-btn" data-clear="${g.game_no}" ${hasResult?"":"disabled"}>Limpar resultado</button></div></div><input type="number" min="0" id="a${g.game_no}" placeholder="A" value="${g.score_a??''}"><input type="number" min="0" id="b${g.game_no}" placeholder="B" value="${g.score_b??''}"><input type="number" min="0" id="fa${g.game_no}" placeholder="Faltas A" value="${g.fouls_a??''}" title="Faltas cometidas pela equipe A"><input type="number" min="0" id="fb${g.game_no}" placeholder="Faltas B" value="${g.fouls_b??''}" title="Faltas cometidas pela equipe B"><button data-save="${g.game_no}">Salvar</button></div>`}).join("");$("adminGames").querySelectorAll("[data-save]").forEach(b=>b.onclick=()=>saveScore(Number(b.dataset.save)));$("adminGames").querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>editGame(Number(b.dataset.edit)));$("adminGames").querySelectorAll("[data-clear]").forEach(b=>b.onclick=()=>clearScore(Number(b.dataset.clear)))}
async function loadGames(){if(db){const {data,error}=await db.from("games").select("*").order("game_no");if(!error&&data?.length)games=data;else if(error)console.warn(error)}$("lastUpdate").textContent=db?"Dados conectados · atualização automática":"Prévia local · conecte o banco para publicar atualizações";renderDays();renderGames();renderStand("SUB-14");renderClubs();}
async function editGame(no){const g=games.find(x=>x.game_no===no);if(!g)return;const date=prompt("Data (DD/MM/AAAA):",g.game_date);if(date===null)return;const time=prompt("Horário (HH:MM):",g.game_time);if(time===null)return;const venue=prompt("Ginásio:",g.venue);if(venue===null)return;const teamA=prompt("Equipe A:",g.team_a);if(teamA===null)return;const teamB=prompt("Equipe B:",g.team_b);if(teamB===null)return;const payload={game_date:date,game_time:time,venue,team_a:teamA,team_b:teamB};if(!db){toast("Configure o Supabase para publicar alterações.");return}const {error}=await db.from("games").update(payload).eq("game_no",no);if(error){toast("Erro ao editar: "+error.message);return}toast("Partida atualizada para todos!");await loadGames();renderAdmin()}
async function saveScore(no){const a=$("a"+no).value,b=$("b"+no).value;if(a===""||b===""){toast("Informe os dois placares.");return}const fa=$("fa"+no).value,fb=$("fb"+no).value;const payload={score_a:Number(a),score_b:Number(b),fouls_a:fa===""?null:Number(fa),fouls_b:fb===""?null:Number(fb),status:"Finalizado"};if(!db){toast("Configure o Supabase para salvar resultados para todos.");return}const {error}=await db.from("games").update(payload).eq("game_no",no);if(error){toast("Não foi possível salvar: "+error.message);return}toast("Resultado atualizado para todos!");await loadGames();renderAdmin()}
async function clearScore(no){const g=games.find(x=>x.game_no===no);if(!g)return;if(g.score_a===null&&g.score_b===null){toast("Esta partida já está sem resultado.");return}const confirmed=confirm(`Confirma limpar o resultado do Jogo ${no} — ${g.team_a} × ${g.team_b}? O placar será apagado e a partida voltará para Agendado.`);if(!confirmed)return;if(!db){toast("Configure o Supabase para publicar alterações.");return}const {error}=await db.from("games").update({score_a:null,score_b:null,fouls_a:null,fouls_b:null,status:"Agendado"}).eq("game_no",no);if(error){toast("Não foi possível limpar o resultado: "+error.message);return}toast("Resultado removido. Partida voltou para Agendado.");await loadGames();renderAdmin()}
$("adminOpen").onclick=()=>{$("adminModal").classList.remove("hidden");syncAdmin()};$("closeAdmin").onclick=()=>$("adminModal").classList.add("hidden");
async function syncAdmin(){if(db){const {data}=await db.auth.getSession();session=data.session}if(session){$("loginPanel").classList.add("hidden");$("adminPanel").classList.remove("hidden");renderAdmin()}else{$("loginPanel").classList.remove("hidden");$("adminPanel").classList.add("hidden")}}
$("loginBtn").onclick=async()=>{if(!db){$("loginError").textContent="O banco de dados ainda não foi configurado. Siga o arquivo LEIA-ME para ativar o painel.";return}const {data,error}=await db.auth.signInWithPassword({email:$("email").value,password:$("password").value});if(error){$("loginError").textContent=error.message;return}session=data.session;syncAdmin()};
$("logoutBtn").onclick=async()=>{await db.auth.signOut();session=null;syncAdmin()};
$("adminCat").onchange=renderAdmin;$("adminSearch").oninput=renderAdmin;
$("catFilter").onchange=renderGames;$("dateFilter").onchange=()=>{activeDay="";renderDays();renderGames()};$("venueFilter").onchange=renderGames;$("teamFilter").oninput=renderGames;
$("clubTabs").querySelectorAll("button").forEach(b=>b.onclick=()=>{selectedClub={cat:b.dataset.cat,team:""};renderClubs()});
$("standTabs").querySelectorAll("button").forEach(b=>b.onclick=()=>{$("standTabs").querySelectorAll("button").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderStand(b.dataset.cat)});
if(db){db.channel("games-live").on("postgres_changes",{event:"*",schema:"public",table:"games"},()=>loadGames()).subscribe()}
dates.forEach(d=>{const o=document.createElement("option");o.value=d;o.textContent=d;$("dateFilter").appendChild(o)});
renderTeams();loadGames();
