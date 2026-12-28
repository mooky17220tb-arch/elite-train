(() => {
  "use strict";
  const KEY = "elite-train-nutrition-v1";
  const goals = {
    loss: ["Perdre du poids","Réduire mon poids progressivement.","↘"],
    gain: ["Prendre du muscle","Soutenir mes séances de muscu.","↗"],
    hold: ["Maintenir mon poids","Garder un poids stable.","→"]
  };
  const labels = ["Calories","Protéines","Glucides","Lipides"];
  const colors = ["#8de6b2","#7ae5a6","#71c6f4","#edc16e"];
  const mealNames = ["Petit-déjeuner","Déjeuner","Dîner","Collation"];
  const monoIcon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const goalIcons = { loss: monoIcon("M5 5l14 14m-7 0h7v-7"), gain: monoIcon("M5 19 19 5m-7 0h7v7"), hold: monoIcon("M4 12h16m-6-6 6 6-6 6") };
  const targetIcon = monoIcon("M12 3v2m0 14v2M3 12h2m14 0h2M12 6a6 6 0 1 1 0 12 6 6 0 1 1 0-12m0 4a2 2 0 1 1 0 4 2 2 0 1 1 0-4");
  const calorieIcon = monoIcon("M12 3c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-6 4-8l1 5 1-9Z");
  const macroIcons = [
    null, monoIcon("M4 13v-2m3 5v-8m3 4h4m3 4v-8m3 5v-2"),
    monoIcon("M13 3 6 13h5l-1 8 8-11h-5l1-7Z"), monoIcon("M12 3c3 5 6 8 6 12a6 6 0 1 1-12 0c0-4 3-7 6-12Z")
  ];
  const mealIcons = [
    monoIcon("M4 13h16M6 13a6 6 0 0 1 12 0M3 17h18M12 3v3M5 6l2 2m12-2-2 2"),
    monoIcon("M5 3v6a3 3 0 0 0 6 0V3M8 3v18M17 3c-2 2-2 5-2 9h4M19 3v18"),
    monoIcon("M20 15a8.5 8.5 0 1 1-11-11 7 7 0 0 0 11 11Z"),
    monoIcon("M3 11h18a9 9 0 0 1-18 0ZM8 21h8M14 9l5-6")
  ];
  const num = new Intl.NumberFormat("fr-FR",{maximumFractionDigits:1});
  const fmt = n => num.format(n);
  const esc = v => String(v ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const norm = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/œ/g,"oe");
  const uid = () => window.crypto?.randomUUID?.() || Date.now().toString(36)+Math.random().toString(36).slice(2);
  const dateKey = (d = new Date()) => [d.getFullYear(), d.getMonth()+1, d.getDate()].map((n,i)=>String(n).padStart(i?2:4,"0")).join("-");
  const dateLabel = d => new Date(d+"T12:00:00").toLocaleDateString("fr-FR",{day:"numeric",month:"short"});
  const days = (a,b) => Math.round((Date.parse(a+"T12:00:00Z")-Date.parse(b+"T12:00:00Z"))/86400000);
  const shift = (key,n) => {const d=new Date(key+"T12:00:00");d.setDate(d.getDate()+n);return dateKey(d)};
  const db = (window.EliteCiqual || []).map(([id,name,...values])=>({id,name,values,search:norm(name),words:queryWords(name)}));
  const foodMap = new Map(db.map(food=>[food.id,food]));
  const defaults = () => ({goals:null,profile:null,goal:"",meals:[],weigh:[],frequency:7,reviewFrom:null});
  const read = () => {
    try {
      const o=JSON.parse(localStorage.getItem(KEY)||"null");
      if(o && Array.isArray(o.meals) && Array.isArray(o.weigh)) return {...defaults(),...o};
    } catch {}
    return defaults();
  };
  let chartMetric="",view="",goalDraft="",profileDraft={},targetDraft=null,mealDraft=null,day="",draw=()=>{},error="";
  const page = () => view || (read().goals ? "today" : "goal");
  const write = (current,next) => {
    try {
      if(JSON.stringify(read())!==JSON.stringify(current)) throw new Error("conflit");
      localStorage.setItem(KEY,JSON.stringify(next));return true;
    } catch(e) {notice(e.message==="conflit"?"Tes données ont changé dans un autre onglet. Rouvre cet écran avant de réessayer.":"Enregistrement impossible sur cet appareil.");return false;}
  };
  const go = v => {error="";view=v;draw();};
  function notice(msg){ error=msg; const el=document.querySelector("#nt-error");if(el) el.textContent=msg; }
  const button = (text,action,cls="",value="") => `<button type="button" class="nt-btn ${cls}" data-nt="${action}" data-value="${esc(value)}">${esc(text)}</button>`;
  const heading = (title,sub="",step="") => `<div class="nt-top"><div>${step?`<div class="nt-flag">${step}</div>`:""}<h2>${title}</h2>${sub?`<p class="nt-sub">${sub}</p>`:""}</div></div>`;
  const foot = `<p class="nt-sub">Aliments : <a href="https://doi.org/10.57745/RDMHWY" target="_blank" rel="noopener noreferrer">Anses, Ciqual 2025</a>. Données enregistrées sur cet appareil.</p>`;
  const form = (id,inside) => `<form id="${id}" class="nt-stack">${inside}<p id="nt-error" class="nt-error" role="status">${esc(error)}</p></form>`;
  function options(items,value) {return items.map(([val,txt])=>`<option value="${val}" ${String(val)===String(value)?"selected":""}>${txt}</option>`).join("");}
  function input(label,name,val,min,max,step="any") {return `<label>${label}<input required type="number" inputmode="decimal" name="${name}" value="${esc(val)}" min="${min}" max="${max}" step="${step}"></label>`;}
  function goalScreen(){
    return heading("Quel est ton objectif ?","Choisis ton objectif de départ.","Nutrition · Étape 1 sur 2")+
      `<div class="nt-stack">${Object.entries(goals).map(([id,[label,desc,icon]])=>`<button type="button" class="nt-goal" data-nt="pickGoal" data-value="${id}" aria-pressed="${goalDraft===id}"><span aria-hidden="true">${goalIcons[id] || icon}</span><span><strong>${label}</strong><small>${desc}</small></span><i aria-hidden="true">${goalDraft===id?"✓":"○"}</i></button>`).join("")}<button class="nt-btn nt-main" data-nt="profile" ${goalDraft?"":"disabled"}>Continuer</button>${button("Entrer mes objectifs moi-même","manual","nt-quiet")}${read().goals?button("Retour","home","nt-quiet"):""}</div>`;
  }
  function profileScreen(){
    const p=profileDraft;
    return heading("Ton profil","Pour estimer tes besoins quotidiens.","Nutrition · Étape 2 sur 2")+
    form("nt-profile",`<div class="nt-card nt-grid">${input("Poids (kg)","weight",p.weight,35,300)}${input("Taille (cm)","height",p.height,125,230)}${input("Âge","age",p.age,19,78,1)}<label>Sexe (pour le calcul)<select name="sex" required>${options([["","Choisir"],["female","Féminin"],["male","Masculin"]],p.sex)}</select></label></div>
    <div class="nt-card nt-stack"><label>Activité hors sport<select name="activity" required>${options([["","Choisir"],["seated","Surtout assis"],["standing","Souvent debout"],["physical","Travail physique ou beaucoup de marche"]],p.activity)}</select></label>
    ${input("Séances par semaine","sessions",p.sessions??0,0,14,1)}</div>
    <button class="nt-btn nt-main">Voir mes objectifs</button>${button("Entrer mes objectifs moi-même","manual","nt-quiet")}${button("Retour aux objectifs","goal","nt-quiet")}`);
  }
  function estimate(p,goal){
    const base=10*p.weight+6.25*p.height-5*p.age+(p.sex==="male"?5:-161);
    const maintenance=base*({seated:1.24,standing:1.43,physical:1.60}[p.activity]+.026*Math.min(7,p.sessions));
    const kcal=Math.round((maintenance*({loss:.9,gain:1.06,hold:1}[goal]||1))/25)*25;
    const protein=Math.round(Math.min(1.6*p.weight,kcal*.30/4));
    const fat=Math.round(kcal*.27/9);
    return kcal>=1500 && kcal<=8000 && kcal>=base ? [kcal,protein,Math.max(0,Math.round((kcal-4*protein-9*fat)/4)),fat] : null;
  }
  function targetScreen(){
    const t=targetDraft || ["","","",""];
    return heading("Tes objectifs","Une cible par jour, que tu t’entraînes ou non.")+
    form("nt-targets",`<div class="nt-grid nt-card">${[0,1,2,3].map(i=>input(labels[i]+(i?" (g)":" (kcal)"),"n"+i,t[i],i?0:1000,i?1000:8000,1)).join("")}</div>
    <label>Rappel de pesée dans l’appli<select name="frequency">${options([[7,"Chaque semaine"],[15,"Tous les 15 jours"],[0,"Désactivé"]],read().frequency)}</select></label>
    <p class="nt-sub">Le bilan attend au moins quatre semaines. Rien ne change sans ta validation.</p>
    <button class="nt-btn nt-main">Enregistrer mes objectifs</button>${view==="editTargets"?button("Modifier mon profil ou mon objectif","editProfile"):""}${button("Retour",view==="manual"?(read().goals?"home":"goal"):view==="proposal"?"profile":"home","nt-quiet")}`);
  }
  function totals(entries){
    const values=[0,0,0,0],missing=[false,false,false,false];
    for(const entry of entries) entry.values.forEach((v,i)=>{ if(v===null) missing[i]=true;else values[i]+=v*entry.grams/100; });
    return {values,missing};
  }
  const ringPct = (used,target) => target ? Math.min(1,Math.max(0,used/target)) : 1;
  let mealRingMotion = null;
  function animateMealRings(root){
    const previous = mealRingMotion;
    mealRingMotion = null;
    if (!previous || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (const arc of root.querySelectorAll("[data-nt-ring]")) {
      const from = previous[Number(arc.dataset.ntRing)], to = Number(arc.dataset.pct);
      if (Math.abs(to-from) < 0.00001 || !arc.animate) continue;
      arc.animate([{strokeDasharray:`${from*100} 100`,opacity:from>0?1:0},
        {strokeDasharray:`${to*100} 100`,opacity:to>0?1:0}],
        {duration:420,easing:"cubic-bezier(.2,.65,.3,1)"});
    }
  }
  function nutrientArc(i,pct){
    return `<svg class="nt-ring-svg" viewBox="0 0 100 100" aria-hidden="true"><circle class="nt-track" cx="50" cy="50" r="44"></circle><circle class="nt-arc" cx="50" cy="50" r="44" pathLength="100" data-nt-ring="${i}" data-pct="${pct}" style="opacity:${pct>0?1:0}" stroke-dasharray="${pct*100} 100"></circle></svg>`;
  }
  function ring(i,used,target,missing){
    const diff=Math.round(target-used),pct=ringPct(used,target);
    const unit=i?"g":"kcal";
    const caption = missing ? "Données incomplètes" : diff>0 ? "restants" : diff<0 ? "au-dessus" : "objectif atteint";
    if(i===0){
      const label=missing?"Calories restantes":diff<0?"Calories au-dessus":"Calories restantes";
      const percent=target>0?fmt(Math.round(100*used/target))+" %":"—";
      return `<article class="nt-card nt-cal" style="--ring:${colors[i]}">
        <div class="nt-cal-copy"><div class="nt-cal-label">${label}</div><div class="nt-cal-value">${missing?"—":fmt(Math.abs(diff))} <small>kcal</small></div>
        <div class="nt-caption nt-progress-summary">${missing?"≥ ":""}${fmt(used)} consommées / ${fmt(target)} kcal</div></div>
        <div class="nt-ring nt-cal-ring">${nutrientArc(i,pct)}<div class="nt-ring-center">${calorieIcon}<strong>${missing?"—":percent}</strong><small>${missing?"incomplet":"de la cible"}</small></div></div>
      </article>`;
    }
    const balance=missing?'<span>Valeurs incomplètes</span>':diff===0?'<span>Objectif atteint</span>':`<strong>${fmt(Math.abs(diff))} g</strong> ${caption}`;
    return `<article class="nt-card nt-macro" style="--ring:${colors[i]}"><div class="nt-macro-value">${missing?"≥ ":""}${fmt(used)} <small>g</small></div><div class="nt-ring-label">${labels[i]}</div>
      <div class="nt-ring nt-macro-ring" aria-hidden="true">${nutrientArc(i,pct)}<div class="nt-ring-center">${macroIcons[i]}</div></div>
      <div class="nt-macro-balance">${balance}</div><div class="nt-caption nt-macro-target">Cible : ${fmt(target)} ${unit}</div></article>`;
  }
  function weekCalendar(s,selected,today){
    const weekday=(new Date(selected+"T12:00:00").getDay()+6)%7;
    const weekStart=shift(selected,-weekday);
    const previous=shift(selected,-7), next=shift(selected,7), nextWeek=shift(weekStart,7);
    const names=["L","M","M","J","V","S","D"];
    const fullDate = d=>new Date(d+"T12:00:00").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"});
    return `<section class="nt-calendar" aria-label="Calendrier de nutrition">
      <div class="nt-calendar-header"><strong>${selected===today?"Aujourd’hui, "+dateLabel(today):dateLabel(selected)}</strong><div class="nt-calendar-controls">
        <button type="button" class="nt-week-arrow" data-nt="day" data-value="${previous}" aria-label="Semaine précédente">‹</button>
        ${selected!==today?'<button type="button" class="nt-week-today" data-nt="day" data-value="'+today+'">Aujourd’hui</button>':""}
        <button type="button" class="nt-week-arrow" data-nt="day" data-value="${next>today?today:next}" aria-label="Semaine suivante" ${nextWeek>today?"disabled":""}>›</button>
      </div></div>
      <div class="nt-week">${names.map((name,i)=>{
        const date=shift(weekStart,i),future=date>today, active=date===selected;
        const t=totals(s.meals.filter(m=>m.day===date).flatMap(m=>m.entries)), pct=ringPct(t.values[0],s.goals[0]);
        return `<button type="button" class="nt-day ${active?"is-selected":""}" data-nt="day" data-value="${date}" aria-pressed="${active}" aria-label="${esc(fullDate(date))}${future?" · à venir":t.missing[0]?" · données incomplètes":s.goals[0]?" · "+Math.round(t.values[0]/s.goals[0]*100)+" % de la cible":""}" ${future?"disabled":""}>
          <span class="nt-day-ring" style="--day-progress:${pct*100}%"><span>${name}</span></span><span class="nt-day-number">${date.slice(-2)}</span>
        </button>`;
      }).join("")}</div></section>`;
  }
  function mealJournal(meals){
    const rows = mealNames.flatMap((name,kind)=>{
      const entries=meals.filter(m=>m.kind===kind);
      if(!entries.length)return [`<button type="button" class="nt-meal nt-meal-empty" data-nt="newMeal" data-value="${kind}" aria-label="Ajouter : ${name}"><span class="nt-meal-icon" data-kind="${kind}" aria-hidden="true">${mealIcons[kind]}</span><span class="nt-meal-info"><strong>${name}</strong><small>Aucun repas enregistré</small></span><span class="nt-meal-kcal"><strong>—</strong><small>kcal</small></span><span class="nt-meal-chevron" aria-hidden="true">›</span></button>`];
      return entries.map(m=>{
        const t=totals(m.entries),foods=m.entries.map(e=>e.name).join(", ");
        const detail=m.name===name?foods:name+" · "+foods;
        return `<button type="button" class="nt-meal" data-nt="editMeal" data-value="${esc(m.id)}" aria-label="Modifier ${esc(m.name)}"><span class="nt-meal-icon" data-kind="${kind}" aria-hidden="true">${mealIcons[kind]}</span><span class="nt-meal-info"><strong>${esc(m.name)}</strong><small title="${esc(detail)}">${esc(detail)}</small></span><span class="nt-meal-kcal"><strong>${t.missing[0]?"≥ ":""}${fmt(t.values[0])}</strong><small>kcal</small></span><span class="nt-meal-chevron" aria-hidden="true">›</span></button>`;
      });
    });
    return `<div class="nt-journal-head"><h3>Mes repas</h3><span>${meals.length} repas enregistré${meals.length===1?"":"s"}</span></div>
      <div class="nt-journal">${rows.join("")}</div>`;
  }
  const measures = [["weight","Poids","kg",35,300],["waist","Tour de taille","cm",20,300],["arms","Tour de bras","cm",10,100],["thighs","Tour de cuisse","cm",20,120]];
  function measurements(s){
    const map=new Map();
    for(const entry of s.weigh) if(Number.isFinite(entry.weight)) map.set(entry.day,{day:entry.day,weight:entry.weight});
    const rows=[...(window.EliteBodyMeasurements?.list()||[])].reverse();
    for(const row of rows){
      const combined=map.get(row.day)||{day:row.day};
      for(const [key] of measures) if(Number.isFinite(row[key])) combined[key]=row[key];
      map.set(row.day,combined);
    }
    return [...map.values()].sort((a,b)=>b.day.localeCompare(a.day));
  }
  function dashboard(s){
    const today=dateKey(), selected=day||today;
    const meals=s.meals.filter(m=>m.day===selected);
    const total=totals(meals.flatMap(m=>m.entries));
    const last=measurements(s).find(x=>Number.isFinite(x.weight))?.day;
    const due=s.frequency && (!last || days(today,last)>=s.frequency);
    return `<div class="nt-stack nt-dashboard">
      <div class="nt-dashboard-brand" aria-label="Elite Train">ELITE<span>TRAIN</span></div>
      <div class="nt-dashboard-header"><h2>Nutrition</h2><button class="nt-btn nt-target-button" type="button" data-nt="editTargets">${targetIcon} Mes objectifs</button></div>
      ${weekCalendar(s,selected,today)}
      ${ring(0,total.values[0],s.goals[0],total.missing[0])}
      <div class="nt-rings">${[1,2,3].map(i=>ring(i,total.values[i],s.goals[i],total.missing[i])).join("")}</div>
      ${mealJournal(meals)}
      <div class="nt-footer nt-dashboard-actions"><div class="nt-sticky-action">${button("＋ Ajouter un repas","newMeal","nt-main")}</div>${s.meals.length?button("Reprendre un repas","reuse","nt-quiet"):""}</div>
      <div class="nt-card nt-stack"><div class="nt-between"><h3>Poids et mensurations</h3>${button("Voir le bilan","review")}</div><p class="nt-sub">${due?"C’est le moment de noter ton poids.":last?"Dernière pesée : "+dateLabel(last)+".":"Tu peux noter ton poids si tu le souhaites."}</p>${button("Noter une mesure","weigh")}</div>${foot}</div>`;
  }
  function mealEditor(){
    return heading(mealDraft.id?"Modifier le repas":"Ajouter un repas","Choisis l’aliment cru ou cuit selon la façon dont tu l’as pesé.")+
      form("nt-meal",`<div class="nt-card nt-grid"><label>Repas<select name="kind">${options(mealNames.map((x,i)=>[i,x]),mealDraft.kind)}</select></label><label>Nom du repas<input name="name" maxlength="60" placeholder="Facultatif" value="${esc(mealDraft.name)}"></label></div>
      <div class="nt-card nt-stack"><label>Chercher un aliment<input id="nt-food-search" type="search" placeholder="Ex. pâtes cuites, steak haché…" autocomplete="off"></label><div id="nt-results" class="nt-search-results"></div>
      <p class="nt-sub">Ou ajoute un produit à partir de son étiquette.</p>${button("Ajouter un aliment manuel","customFood")}</div>
      <div class="nt-card nt-portions">${mealDraft.entries.map((e,i)=>`<div class="nt-line"><strong>${esc(e.name)}</strong><div class="nt-portion-control"><span>Grammes</span><div class="nt-stepper"><button class="nt-btn" type="button" data-nt="portionStep" data-index="${i}" data-value="-10" aria-label="Retirer 10 grammes de ${esc(e.name)}">−</button><input required aria-label="Quantité de ${esc(e.name)} en grammes" type="number" inputmode="decimal" min="0.1" max="5000" step="any" name="grams${i}" value="${esc(e.grams)}"><button class="nt-btn" type="button" data-nt="portionStep" data-index="${i}" data-value="10" aria-label="Ajouter 10 grammes de ${esc(e.name)}">+</button></div></div><button class="nt-btn" type="button" data-nt="removeFood" data-value="${i}" aria-label="Retirer ${esc(e.name)}">×</button></div>`).join("")||'<p class="nt-sub">Ajoute un aliment pour voir les totaux.</p>'}
      <p id="nt-total" class="nt-sub" aria-live="polite">${mealTotal()}</p></div>
      <button class="nt-btn nt-main" ${mealDraft.entries.length?"":"disabled"}>Enregistrer le repas</button>${mealDraft.id?button("Supprimer ce repas","deleteMeal","nt-danger"):""}${button("Annuler","home","nt-quiet")}${foot}`);
  }
  function mealTotal(){
    const t=totals(mealDraft.entries);
    return t.values.map((x,i)=>(t.missing[i]?"≥ ":"")+fmt(x)+(i?" g "+labels[i].toLowerCase():" kcal")).join(" · ")+(t.missing.some(Boolean)?" · valeurs incomplètes":"");
  }
  function customFood(){
    return heading("Aliment manuel","Recopie les valeurs pour 100 g depuis l’étiquette.")+
      form("nt-custom",`<div class="nt-card nt-stack"><label>Nom<input name="name" required maxlength="100"></label><div class="nt-grid">${labels.map((v,i)=>input(v+(i?" (g)":" (kcal)"),"n"+i,"",0,i?100:1000)).join("")}</div></div>
       <button class="nt-btn nt-main">Ajouter au repas</button>${button("Retour","backMeal","nt-quiet")}`);
  }
  function recent(s){
    const seen=new Set(),recent=[...s.meals].reverse().filter(m=>{
      const key=m.name+"|"+m.entries.map(e=>e.name).sort().join("|"); if(seen.has(key))return false;seen.add(key);return true;
    }).slice(0,15);
    return heading("Reprendre un repas","Tu pourras ajuster les quantités avant d’enregistrer.")+`<div class="nt-stack">${recent.map(m=>button(m.name+" · "+dateLabel(m.day),"copyMeal","nt-result",m.id)).join("")}${button("Retour","home","nt-quiet")}</div>`;
  }
  function measurementsChart(rows){
    const choices=measures.map(([key,label,unit]) => ({
      key,label,unit,points:rows.filter(r=>Number.isFinite(r[key])).reverse().slice(-16),
    }));
    const firstReady=choices.find(x=>x.points.length>=4);
    if(!firstReady)return rows.length?`<div class="nt-card nt-sub">Les courbes s’affichent à partir de quatre relevés à des dates différentes pour une même mesure.</div>`:"";
    const metric=choices.find(x=>x.key===chartMetric)||firstReady;
    const tabs=`<div class="nt-plot-tabs">${choices.map(x=>`<button class="nt-btn" type="button" data-nt="measureChart" data-value="${x.key}" aria-pressed="${x.key===metric.key}">${x.label}</button>`).join("")}</div>`;
    if(metric.points.length<4) return `<div class="nt-card nt-stack"><h3>Évolution</h3>${tabs}<p class="nt-sub">${metric.points.length} / 4 relevés pour afficher cette courbe.</p></div>`;
    const points=metric.points, first=points[0],last=points.at(-1), key=metric.key;
    const values=points.map(p=>p[key]), min=Math.min(...values),max=Math.max(...values);
    const spread=Math.max(max-min,1), middle=(max+min)/2, low=middle-spread*.62, high=middle+spread*.62;
    const coord=p=>[12+days(p.day,first.day)/days(last.day,first.day)*296,105-(p[key]-low)/(high-low)*90];
    const net=Math.round((last[key]-first[key])*10)/10;
    return `<div class="nt-card nt-stack"><h3>Évolution</h3>${tabs}
       <div class="nt-between"><strong>${fmt(last[key])} ${metric.unit}</strong><span class="nt-sub">${net>0?"+":""}${fmt(net)} ${metric.unit} sur la période</span></div>
       <svg class="nt-plot" viewBox="0 0 320 120" role="img" aria-label="${metric.label} : ${fmt(first[key])} à ${fmt(last[key])} ${metric.unit} du ${dateLabel(first.day)} au ${dateLabel(last.day)}"><path class="nt-plot__grid" d="M12 15H308 M12 60H308 M12 105H308"></path><polyline points="${points.map(coord).map(pair=>pair.join(",")).join(" ")}"></polyline>${points.map(p=>{const [x,y]=coord(p);return `<circle cx="${x}" cy="${y}" r="3.1"><title>${dateLabel(p.day)} : ${fmt(p[key])} ${metric.unit}</title></circle>`;}).join("")}</svg>
       <div class="nt-between nt-sub"><span>${dateLabel(first.day)}</span><span>${dateLabel(last.day)}</span></div></div>`;
  }
  function weighScreen(s){
    const today=dateKey(), rows=measurements(s);
    const fields = measures.map(([key,label,unit,min,max]) =>
      `<label>${label} (${unit})<input type="number" inputmode="decimal" name="${key}" min="${min}" max="${max}" step="0.1" value="${esc(rows.find(x=>x.day===today)?.[key])}"></label>`).join("");
    return heading("Poids et mensurations","Renseigne seulement ce que tu as mesuré.")+
      form("nt-weigh",`<div class="nt-card nt-stack"><label>Date<input type="date" name="day" required value="${today}" max="${today}"></label><div class="nt-grid">${fields}</div></div>
       <button class="nt-btn nt-main">Enregistrer la mesure</button>${button("Retour","home","nt-quiet")}`)+
       measurementsChart(rows)+(rows.length?`<div class="nt-card nt-stack"><h3>Dernières mesures</h3>${rows.slice(0,8).map(x=>`<div><strong>${dateLabel(x.day)}</strong><p class="nt-sub">${measures.filter(([key])=>Number.isFinite(x[key])).map(([key,label,unit])=>`${label} : ${fmt(x[key])} ${unit}`).join(" · ")}</p></div>`).join("")}</div>`:"");
  }
  function review(s,today=dateKey()){
    const age=s.reviewFrom?days(today,s.reviewFrom):0;
    if(age<28)return {message:`Premier bilan dans ${28-age} j. Une pesée par semaine donne un repère plus fiable qu’un seul chiffre.`};
    const ws=measurements(s).filter(r=>Number.isFinite(r.weight) && days(today,r.day)>=0 && days(today,r.day)<=27).sort((a,b)=>a.day.localeCompare(b.day));
    if(ws.length<4||days(ws.at(-1).day,ws[0].day)<18)return {message:"Pas assez de recul sur les pesées pour proposer un ajustement."};
    const first=ws.filter(w=>days(today,w.day)>=14),second=ws.filter(w=>days(today,w.day)<14);
    if(first.length<2||second.length<2)return {message:"Il faut des pesées réparties sur les quatre dernières semaines."};
    const mean=a=>a.reduce((z,x)=>z+x.weight,0)/a.length;
    const change=mean(second)-mean(first);
    const logged=new Map();
    for(const m of s.meals)if(days(today,m.day)>=0&&days(today,m.day)<28) logged.set(m.day,[...(logged.get(m.day)||[]),m]);
    const full=[...logged.values()].flatMap(ms=>{if(new Set(ms.map(m=>m.kind)).size<2)return [];const t=totals(ms.flatMap(m=>m.entries));return t.missing[0]||t.values[0]<s.goals[0]*.7?[]:[t.values[0]];});
    if(full.length<18)return {change,message:"Trop peu de journées renseignées pour proposer un ajustement."};
    if(Math.abs(full.reduce((a,b)=>a+b,0)/full.length-s.goals[0])>s.goals[0]*.12)return {change,message:"Les apports notés s’écartent de la cible. Garde ton objectif pour l’instant et vérifie que ton journal est complet."};
    if(!s.profile?.sex) return {change,message:"Objectifs saisis manuellement : aucun changement automatique proposé."};
    let delta=0;
    if(s.goal==="loss"){if(change>-.25)delta=-100;else if(change< -mean(first)*.018)delta=100;}
    if(s.goal==="gain"){if(change<.05)delta=100;else if(change>mean(first)*.012)delta=-100;}
    if(s.goal==="hold"){if(change>mean(first)*.008)delta=-100;else if(change< -mean(first)*.008)delta=100;}
    const base=10*mean(second)+6.25*s.profile.height-5*s.profile.age+(s.profile.sex==="male"?5:-161);
    if(!delta||s.goals[0]+delta<Math.max(1500,base)||s.goals[0]+delta>8000||s.goals[2]+delta/4<0)return {change,message:"On garde tes objectifs pour l’instant."};
    return {change,delta,message:s.goal==="gain"?"La balance ne mesure pas le muscle. Vérifie aussi tes progrès en séance avant de décider.":"La tendance de poids et les repas notés permettent de proposer un petit ajustement."};
  }
  function reviewScreen(s){
    const x=review(s);
    return heading("Bilan nutrition","La tendance compte plus qu’une seule pesée.")+`<div class="nt-card nt-stack">${x.change===undefined?"":`<strong>Tendance : ${x.change>0?"+":""}${fmt(x.change)} kg entre les deux quinzaines.</strong>`}<p>${x.message}</p>${x.delta?`<p>${fmt(s.goals[0])} → <strong>${fmt(s.goals[0]+x.delta)} kcal par jour</strong></p><p class="nt-sub">Protéines et lipides inchangés. Glucides : ${fmt(s.goals[2])} → ${fmt(s.goals[2]+x.delta/4)} g.</p>${button("Appliquer l’ajustement","applyReview","nt-main")}`:""}${button("Retour","home","nt-quiet")}<p id="nt-error" class="nt-error" role="status">${esc(error)}</p></div>`;
  }
  function render(){
    const s=read(),current=page();
    let content=({
      goal:()=>goalScreen(),profile:()=>profileScreen(),manual:()=>targetScreen(),proposal:()=>targetScreen(),editTargets:()=>targetScreen(),
      today:()=>dashboard(s),meal:()=>mealEditor(),custom:()=>customFood(),reuse:()=>recent(s),weigh:()=>weighScreen(s),review:()=>reviewScreen(s)
    }[current]||(()=>dashboard(s)))();
    return `<section class="nt nt-stack" aria-label="Nutrition">${content}</section>`;
  }
  function capture(formEl){
    if(!formEl||!mealDraft)return;
    const f=new FormData(formEl); mealDraft.kind=Number(f.get("kind"))||0;mealDraft.name=String(f.get("name")||"").trim();
    mealDraft.entries.forEach((e,i)=>{const g=f.get("grams"+i);if(g!==null&&g!=="")e.grams=Number(g)});
  }
  function queryWords(value){return norm(value).replace(/[^a-z0-9]+/g," ").trim().split(/\s+/).filter(Boolean);}
  const knownFoods = [
    [/^skyr(?: nature)?$/,["19724"]],
    [/^(?:pomme(?:s)?(?: de terre)? noisette(?:s)?)(?: surgelees?)?$/,["4035","4013"]],
    [/^(?:pomme(?:s)?(?: de terre)? noisette(?:s)?) cuites?$/,["4035"]],
    [/^(?:pomme(?:s)?(?: de terre)? noisette(?:s)?) (?:crues?|a cuire)$/,["4013"]],
    [/^(?:blanc|filet)(?:s)? (?:de )?poulet$/,["36017","36018","28963"]],
    [/^(?:blanc|filet)(?:s)? (?:de )?poulet crus?$/,["36017"]],
    [/^(?:blanc|filet)(?:s)? (?:de )?poulet (?:cuits?|grilles?|poeles?)$/,["36018"]],
    [/^(?:pates?|pates? seches?) (?:crues?|non cuites?)$/,["9810"]],
    [/^(?:pates?|pates? seches?) (?:cuites?)$/,["9811"]],
    [/^(?:riz|riz blanc) cru$/,["9100"]],
    [/^(?:riz|riz blanc) cuit$/,["9104"]],
    [/^emmental$/,["12115","12118","12099"]],
    [/^oeufs? durs?$/,["22010"]]
  ];
  function findFoods(value){
    const words=queryWords(value),q=words.join(" ");
    if(!q)return [];
    const preferred=(knownFoods.find(([re])=>re.test(q))?.[1]||[]).map(id=>foodMap.get(id)).filter(Boolean);
    const fluff=new Set(["de","d","du","des","en","le","la","les","a","au","aux"]);
    const terms=words.filter(t=>!fluff.has(t));
    const forms=t=>[t,...(t.length>3&&/[sx]$/.test(t)?[t.slice(0,-1)]:[])];
    const matches=terms.length?db.filter(f=>{
      const w=f.words;
      return terms.every(t=>forms(t).some(k=>w.some(i=>i===k||(k.length>=3&&i.startsWith(k)&&!["cru","cuit","dur"].includes(k))||[k+"s",k+"e",k+"es"].includes(i))));
    }).sort((a,b)=>Number(!a.search.startsWith(terms[0]))-Number(!b.search.startsWith(terms[0]))+(a.name.length-b.name.length)/500):[];
    return [...new Map([...preferred,...matches].map(f=>[f.id,f])).values()].slice(0,12);
  }
  function searchInto(q,el){
    if(!queryWords(q).length){el.innerHTML="";return;}
    const results=findFoods(q),isSkyr=/^skyr(?: nature)?$/.test(queryWords(q).join(" "));
    el.innerHTML=results.length?results.map(f=>`<button type="button" class="nt-btn nt-result" data-nt="pickFood" data-value="${esc(f.id)}">${isSkyr&&f.id==="19724"?"Skyr nature (repère) · ":""}${esc(f.name)} <span>${f.values[0]===null?"—":fmt(f.values[0])+" kcal"}</span></button>`).join(""):'<p class="nt-sub">Aucun résultat dans Ciqual. Essaie un terme plus court ou ajoute un aliment depuis son étiquette (par ex. une whey de marque).</p>';
    if(isSkyr&&results.length)el.insertAdjacentHTML("beforeend",'<p class="nt-sub">Repère générique Ciqual. Pour ton pot, utilise l’étiquette si les valeurs diffèrent.</p>');
  }
  function bind(rerender){
    draw=rerender;
    const root=document.querySelector(".nt"); if(!root)return;
    animateMealRings(root);
    // Keep the journal action above the shared bottom nav, including its safe area.
    if(root.querySelector(".nt-sticky-action")){
      const nav=document.querySelector(".bottom-nav");
      if(nav)root.style.setProperty("--nt-nav-clearance",Math.ceil(nav.getBoundingClientRect().height+8)+"px");
    }
    root.onclick=e=>{
      const b=e.target.closest("[data-nt]");if(!b)return;
      if (b.disabled) return;
      const a=b.dataset.nt,v=b.dataset.value,s=read();
      if(a==="pickGoal"){if(goals[v]){goalDraft=v;go("goal");}return;}
      if(a==="goal"){go("goal");return;}
      if(a==="editProfile"){goalDraft=s.goal;profileDraft={...(s.profile||{})};go("goal");return;}
      if(a==="profile"){if(goalDraft)go("profile");return;}
      if(a==="manual"||a==="editTargets"){targetDraft=s.goals;go(a);return;}
      if(a==="home"){go("");return;}
      if(a==="day"){if(isDate(v)&&v<=dateKey()){day=v;go("today");}return;}
      if(a==="newMeal"){const k=v!==""&&v!==undefined?Number(v):1;mealDraft={kind:Number.isInteger(k)&&k>=0&&k<mealNames.length?k:1,name:"",entries:[]};go("meal");return;}
      if(a==="editMeal"||a==="copyMeal"){
        const m=s.meals.find(x=>x.id===v);if(!m)return;
        mealDraft=JSON.parse(JSON.stringify(m));if(a==="copyMeal")delete mealDraft.id;go("meal");return;
      }
      if(a==="portionStep"){
        const field=root.querySelector("#nt-meal")?.elements.namedItem("grams"+b.dataset.index);
        if(!field)return;
        const old=Number(field.value)||0, step=Number(v);
        if(![-10,10].includes(step) || (old<=0&&step<0))return;
        field.value=String(Math.max(1,Math.min(5000,Math.round((old+step)*10)/10)));
        field.dispatchEvent(new Event("input",{bubbles:true}));return;
      }
      if(a==="pickFood"||a==="removeFood"||a==="customFood"){
        capture(document.querySelector("#nt-meal"));
        if(a==="pickFood"){const f=foodMap.get(v);if(f)mealDraft.entries.push({id:f.id,name:f.name,values:f.values,grams:100});}
        if(a==="removeFood")mealDraft.entries.splice(Number(v),1);
        go(a==="customFood"?"custom":"meal");return;
      }
      if(a==="backMeal"){go("meal");return;}
      if(a==="deleteMeal"){
        if(window.confirm("Supprimer ce repas ?")&&write(s,{...s,meals:s.meals.filter(m=>m.id!==mealDraft.id)}))go("today");return;
      }
      if(a==="measureChart"){chartMetric=v;go("weigh");return;}
      if(a==="reuse"||a==="weigh"||a==="review"){go(a);return;}
      if(a==="applyReview"){
        const x=review(s);if(!x.delta)return;
        const t=[...s.goals];t[0]+=x.delta;t[2]+=x.delta/4;
        if(write(s,{...s,goals:t,reviewFrom:dateKey()}))go("today");
      }
    };
    root.oninput=e=>{
      if(e.target.form?.id==="nt-weigh" && e.target.name==="day"){
        const row=measurements(read()).find(x=>x.day===e.target.value);
        for(const [key] of measures) e.target.form.elements.namedItem(key).value=row?.[key]??"";
      }
      if(e.target.id==="nt-food-search")searchInto(e.target.value,root.querySelector("#nt-results"));
      if(e.target.name?.startsWith("grams")){capture(e.target.form);root.querySelector("#nt-total").textContent=mealTotal();}
      if(e.target.form?.id==="nt-profile") profileDraft={...Object.fromEntries(new FormData(e.target.form))};
    };
    root.onsubmit=e=>{
      e.preventDefault();const f=new FormData(e.target),s=read();
      if(e.target.id==="nt-profile"){
        profileDraft={weight:Number(f.get("weight")),height:Number(f.get("height")),age:Number(f.get("age")),sex:f.get("sex"),activity:f.get("activity"),sessions:Number(f.get("sessions"))};
        targetDraft=estimate(profileDraft,goalDraft);
        if(!targetDraft){notice("Impossible de proposer des cibles adaptées à ce profil. Tu peux saisir des objectifs déjà définis avec un professionnel.");return;}
        go("proposal");return;
      }
      if(e.target.id==="nt-targets"){
        const t=labels.map((_,i)=>Number(f.get("n"+i)));
        if(t[0]<1000||t.some(x=>!Number.isFinite(x)||x<0))return;
        if(Math.abs(t[0]-4*t[1]-4*t[2]-9*t[3])>Math.max(100,t[0]*.12)){notice("Les calories et les macros ne correspondent pas. Vérifie les quatre valeurs.");return;}
        if(write(s,{...s,goal:goalDraft||s.goal||"hold",profile:view==="proposal"?profileDraft:s.profile,goals:t,frequency:Number(f.get("frequency")),reviewFrom:dateKey()}))go("today");
        return;
      }
      if(e.target.id==="nt-custom"){
        const name=String(f.get("name")||"").trim();if(!name){notice("Saisis un nom pour cet aliment.");return;}
        mealDraft.entries.push({id:uid(),name,values:labels.map((_,i)=>Number(f.get("n"+i))),grams:100});go("meal");return;
      }
      if(e.target.id==="nt-meal"){
        capture(e.target);if(!mealDraft.entries.length)return;
        const m={...mealDraft,id:mealDraft.id||uid(),day:mealDraft.id?mealDraft.day:day||dateKey(),name:mealDraft.name||mealNames[mealDraft.kind]};
        const ms=s.meals.find(x=>x.id===m.id)?s.meals.map(x=>x.id===m.id?m:x):[...s.meals,m];
        if(write(s,{...s,meals:ms})){
          if(s.goals && m.day===(day||dateKey())){
            const before=totals(s.meals.filter(meal=>meal.day===m.day).flatMap(meal=>meal.entries)).values;
            mealRingMotion=before.map((used,i)=>ringPct(used,s.goals[i]));
          }
          go("today");
        }
        return;
      }
      if(e.target.id==="nt-weigh"){
        const date=String(f.get("day")||"");
        if(!date || date>dateKey()){notice("Choisis une date valide.");return;}
        const values=Object.fromEntries(measures.filter(([key]) => f.get(key)!=="").map(([key]) => [key,Number(f.get(key))]));
        if(!Object.keys(values).length){notice("Renseigne au moins une mesure.");return;}
        const body=window.EliteBodyMeasurements;
        if(!body?.save(date,values)){notice("Impossible d’enregistrer cette mesure. Vérifie la sauvegarde de l’appli.");return;}
        go("today");
      }
    };
  }
  const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
  const isDate = value => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value;
  const isNonNegative = value => Number.isFinite(value) && value >= 0;
  const isVector = (value, check) => Array.isArray(value) && value.length === 4 && value.every(check);
  const validFood = e => isObject(e) && typeof e.name === "string" && Number.isFinite(e.grams) && e.grams > 0 &&
    isVector(e.values, v => v === null || isNonNegative(v));
  const validMeal = m => isObject(m) && typeof m.id === "string" && m.id.length > 0 && isDate(m.day) &&
    Number.isInteger(m.kind) && m.kind >= 0 && m.kind < mealNames.length && typeof m.name === "string" &&
    Array.isArray(m.entries) && m.entries.length > 0 && m.entries.every(validFood);
  function validateBackup(o){
    if(!isObject(o) || !Array.isArray(o.meals) || !o.meals.every(validMeal) ||
      new Set(o.meals.map(m=>m.id)).size !== o.meals.length ||
      !Array.isArray(o.weigh) || !o.weigh.every(w=>isObject(w) && isDate(w.day) && Number.isFinite(w.weight) && w.weight > 0) ||
      !(o.goals === null || (isVector(o.goals,isNonNegative) && o.goals[0] > 0)) ||
      !(o.profile === null || (isObject(o.profile) && Number.isFinite(o.profile.weight) && Number.isFinite(o.profile.height) &&
        Number.isFinite(o.profile.age) && ["female","male"].includes(o.profile.sex) &&
        ["seated","standing","physical"].includes(o.profile.activity) && isNonNegative(o.profile.sessions))) ||
      !["","loss","gain","hold"].includes(o.goal) || ![0,7,15].includes(o.frequency) ||
      !(o.reviewFrom === null || isDate(o.reviewFrom))) throw new Error("Données Nutrition incompatibles");
    return o;
  }
  const backupRaw = () => localStorage.getItem(KEY);
  function backupSnapshot(){
    const raw=backupRaw();
    if(raw===null) return undefined;
    const parsed=JSON.parse(raw);
    if(!isObject(parsed) || !Array.isArray(parsed.meals) || !Array.isArray(parsed.weigh)) throw new Error("Données Nutrition illisibles");
    return validateBackup({...defaults(),...parsed});
  }
  function restoreRaw(raw){
    if(raw===null) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY,raw);
  }
  function resetView(){
    view="";chartMetric="";goalDraft="";profileDraft={};targetDraft=null;mealDraft=null;day="";error="";
  }
  window.EliteNutrition={render,bind,page,backupRaw,backupSnapshot,validateBackup,restoreRaw,resetView};
})();
