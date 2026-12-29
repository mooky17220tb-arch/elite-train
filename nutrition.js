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
  // Manufacturer labels (per 100 g), not part of Ciqual. The flavour and measured scoop are specified.
  const supplementProducts = [
    {id:"sup-on-isolate-choc",name:"Whey isolate ON Gold Standard – chocolat",values:[366,83,4.5,1.4],dose:30,source:"https://www.optimumnutrition.com/fr-fr/products/gold-standard-100-isolate-whey-protein-powder-eu",keywords:"isolate whey isolat lactoserum protein optimum nutrition gold standard chocolat"},
    {id:"sup-on-whey-choc",name:"Whey ON Gold Standard – Extreme Milk Chocolate",values:[371,74,6.8,4.5],dose:32,source:"https://www.optimumnutrition.com/fr-fr/products/gold-standard-100-whey-protein-powder-eu?variant=52105832268043",keywords:"whey protein poudre proteine lactoserum optimum nutrition gold standard chocolat"},
    {id:"sup-on-whey-banana",name:"Whey ON Gold Standard – Banana Cream",values:[373,79,5.2,4],dose:30,source:"https://www.optimumnutrition.com/fr-fr/products/gold-standard-100-whey-protein-powder-eu?variant=52105832726795",keywords:"whey protein poudre proteine lactoserum optimum nutrition gold standard banane"},
    {id:"sup-on-casein",name:"Caséine ON Gold Standard – Cookies & Cream",values:[355,73,9.6,2.5],dose:33,source:"https://www.optimumnutrition.com/fr-fr/products/gold-standard-100-casein-protein-powder-eu?variant=52105828237579",keywords:"caseine casein proteine poudre optimum nutrition gold standard cookie"},
    {id:"sup-on-gainer",name:"Gainer ON Serious Mass – chocolat",values:[376,15,74,2.1],dose:168,source:"https://www.optimumnutrition.com/fr-fr/products/serious-mass-weight-gainer-protein-powder-eu?variant=52105829056779",keywords:"gainer mass prise masse poudre proteine optimum nutrition serious mass chocolat"}
  ];
  const supplementById=new Map(supplementProducts.map(x=>[x.id,x]));
  // Templates don't invent a composition or a dosage; the consumer enters the value from their own label.
  const supplementTemplates=[
    ["whey","Whey (autre marque)","dosette","whey concentree protein lactoserum poudre",true],
    ["isolate","Whey isolate (autre marque)","dosette","isolat isolate whey clear hydrolysee proteine",true],
    ["caseine","Caséine (autre marque)","dosette","casein proteine poudre",true],
    ["vegan","Protéines végétales", "dosette","vegan vegetal pois soja riz plant protein",true],
    ["gainer","Gainer (autre marque)","dosette","mass prise de masse",true],
    ["creatine","Créatine monohydrate","g","creatine monohydrate creapure micronisee",false],
    ["bcaa","BCAA","dosette","acides amines leucine isoleucine valine",true],
    ["eaa","EAA","dosette","acides amines essentiels",true],
    ["glutamine","L-glutamine","g","glutamine",true],
    ["collagene","Collagène","dosette","collagen peptides hydrolyse",true],
    ["omega","Oméga-3","gélule","omega 3 epa dha epax huile poisson",true],
    ["magnesium","Magnésium bisglycinate","gélule","magnesium bisglycinate citrate",false],
    ["zinc","Zinc","gélule","zinc",false],
    ["zma","ZMA","gélule","zma zinc magnesium b6",false],
    ["d3k2","Vitamine D3 + K2","gélule","vit d vitamine d3 k2",false],
    ["d3","Vitamine D3","goutte","vit d vitamine d3",false],
    ["vitc","Vitamine C","comprimé","vit c acide ascorbique",false],
    ["multi","Multivitamines","comprimé","vitamines mineraux multivitamine",false],
    ["ashwa","Ashwagandha","gélule","ashwagandha ksm 66",false],
    ["preworkout","Pré-workout","dosette","pre workout booster caffeine",true],
    ["electrolytes","Électrolytes","dosette","electrolyte hydratation sels mineraux",true],
    ["citrulline","L-citrulline","g","citrulline malate",true],
    ["betaalanine","Bêta-alanine","g","beta alanine",true],
    ["probiotic","Probiotiques","gélule","probiotique probiotic",false],
    ["other","Autre complément alimentaire","portion","supplement complement alimentaire",true]
  ].map(([id,name,unit,keywords,macroRelevant])=>({id:"template-"+id,name,unit,keywords,macroRelevant}));
  const supplementUnits=[["dosette","Dosette"],["gélule","Gélule / capsule"],["comprimé","Comprimé"],["goutte","Goutte"],["g","Gramme"],["ml","Millilitre"],["portion","Portion"],["sachet","Sachet"]];
  const catalogRows = () => (Array.isArray(window.EliteCiqual)?window.EliteCiqual:[]).filter(row=>Array.isArray(row)&&row.length===6&&typeof row[1]==="string"&&row.slice(2).every(v=>v===null||(Number.isFinite(v)&&v>=0)));
  const catalogFoods = () => catalogRows().map(([id,name,...values])=>({id:String(id),name,values,search:norm(name),words:queryWords(name)}));
  let ciqualCount=catalogRows().length;
  let db = [...catalogFoods(),...supplementProducts];
  let foodMap = new Map(db.map(food=>[food.id,food]));
  const defaults = () => ({goals:null,profile:null,goal:"",meals:[],weigh:[],favorites:[],frequency:7,reviewFrom:null});
  const read = () => {
    try {
      const o=JSON.parse(localStorage.getItem(KEY)||"null");
      if(o && Array.isArray(o.meals) && Array.isArray(o.weigh)) return {...defaults(),...o,favorites:Array.isArray(o.favorites)?o.favorites.filter(validFood):[]};
    } catch {}
    return defaults();
  };
  let supplementDraft=null;
  let chartMetric="",chartRange="all",measureDate="",view="",goalDraft="",profileDraft={},targetDraft=null,mealDraft=null,day="",draw=()=>{},error="";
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
  const foot = `<p class="nt-sub">Aliments : <a href="https://doi.org/10.57745/RDMHWY" target="_blank" rel="noopener noreferrer">Anses, Ciqual 2025</a>. Portions usuelles estimées : <a href="https://fdc.nal.usda.gov/" target="_blank" rel="noopener noreferrer">USDA</a> et <a href="https://www.mangerbouger.fr/" target="_blank" rel="noopener noreferrer">Manger Bouger</a>. Poids réel et étiquette prioritaires. Les références ON sont issues des fiches fabricant correspondantes. Les autres compléments sont à renseigner selon leur étiquette. Données enregistrées sur cet appareil.</p>`;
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
    const values=[0,0,0,0],missing=[false,false,false,false];let trackedOnly=0;
    for(const entry of entries){
      if(entry.supplement?.trackOnly){trackedOnly++;if(entry.supplement.macroRelevant)missing.fill(true);continue;}
      const factor=entry.supplement?entry.supplement.quantity:entry.grams/100;
      entry.values.forEach((v,i)=>{ if(v===null) missing[i]=true;else values[i]+=v*factor; });
    }
    return {values,missing,trackedOnly};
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
        const t=totals(m.entries),foods=m.entries.map(e=>e.supplement?portionText(e.supplement.quantity,e.supplement.unit)+" · "+foodTitle(e)+(e.supplement.trackOnly?" (suivi seul)":""):e.portion?portionText(amountFor(e),e.portion.short)+" · "+foodTitle(e):foodTitle(e)).join(", ");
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
    return `<div class="nt-stack nt-dashboard">
      <div class="nt-dashboard-brand" aria-label="Elite Train">ELITE<span>TRAIN</span></div>
      <div class="nt-dashboard-header"><h2>Nutrition</h2><button class="nt-btn nt-target-button" type="button" data-nt="editTargets">${targetIcon} Mes objectifs</button></div>
      ${weekCalendar(s,selected,today)}
      ${ring(0,total.values[0],s.goals[0],total.missing[0])}
      <div class="nt-rings">${[1,2,3].map(i=>ring(i,total.values[i],s.goals[i],total.missing[i])).join("")}</div>
      ${total.trackedOnly?`<p class="nt-sub">${total.trackedOnly} complément(s) suivi(s) sans valeurs, non inclus dans les macros.</p>`:""}
      ${mealJournal(meals)}
      <div class="nt-footer nt-dashboard-actions"><div class="nt-sticky-action">${button("＋ Ajouter un repas","newMeal","nt-main")}</div>${s.meals.length?button("Reprendre un repas","reuse","nt-quiet"):""}</div>
      ${progressCompact(s)}${foot}</div>`;
  }
    // Each food keeps its Ciqual values per 100 g; useful household equivalents are approximate.
  // Source for eggs and oil: USDA FoodData Central and SR nutrient lists; dairy sizes: Manger Bouger.
  const gramUnit={key:"g",label:"Grammes",short:"g",factor:1,step:10,initial:100};
  const u=(key,label,short,factor,initial=1,step=1)=>({key,label,short,factor,initial,step});
  const piece=(label,factor)=>u("piece",label,"pièce",factor);
  const spoon=(factor,small)=>[u("tbsp","Cuillère à soupe","c. à s.",factor),u("tsp","Cuillère à café","c. à c.",small)];
  const portionsById=new Map();
  function setPortions(ids,...units){for(const id of ids.split(" "))portionsById.set(id,units);}
  setPortions("22000 22010 22011 22014 22505",u("piece","Œuf entier","œuf",50));
  setPortions("22001 22008",u("piece","Blanc d’œuf","blanc",33));
  setPortions("22002 22009",u("piece","Jaune d’œuf","jaune",17));
  setPortions("22050",u("piece","Œuf de caille","œuf",9));
  setPortions("17001 17020 17030 17040 17100 17110 17130 17170 17180 17190 17210 17220 17270 17325 17350 17390 17400 17420 17440 17700 17701 17800 17850 17900 16128",...spoon(13.5,4.5),u("ml","Millilitres","ml",0.9,15,5));
  setPortions("31008",...spoon(21,7));
  setPortions("31016",...spoon(12.5,4.2));
  setPortions("30990 30992 30993 30994 30995 30996 30997 30999 31006 31024 31037 31038 31040 31053 31062 31068 31083",...spoon(20,7));
  setPortions("11054 11079",...spoon(14,4.7));
  setPortions("16400 16402 16403 16404",u("knob","Noisette de beurre","noisette",10),...spoon(14,4.7));
  setPortions("19593 19594 19596 19598 19599 19600 19550 19860 19554 19556",u("pot","Pot standard","pot",125));
  setPortions("19724 19501 19644 19645 19646 19648 19711 19712 19713 19716",gramUnit,u("pot","Pot (repère)","pot",125));
  setPortions("19010 19016 19023 19024 19033 19037 19038 19041 19042 19050 19051 19060 19200 19201 19202",u("ml","Millilitres","ml",1.03,150,25),u("glass","Verre moyen (150 ml)","verre",154.5));
  setPortions("2012 2013 2070 2377",u("ml","Millilitres","ml",1.04,150,25),u("glass","Verre (150 ml)","verre",156));
  setPortions("13005",piece("Banane moyenne (chair)",118));
  setPortions("13021",piece("Kiwi moyen (chair)",75));
  setPortions("13034",piece("Orange moyenne (chair)",130));
  setPortions("13037 13397",piece("Poire moyenne (chair)",170));
  setPortions("13039 13396",piece("Pomme moyenne (chair)",150));
  setPortions("13004",piece("Avocat moyen (chair)",150));
  setPortions("20835",piece("Tomate moyenne",120));
  setPortions("20009",piece("Carotte moyenne",60));
  setPortions("7000 7001 7002 7007 7010 7100 7110 7255",u("slice","Tranche (repère)","tranche",30));
  setPortions("7200 7201 7109 7111 7113 7117 7210",u("slice","Tranche de pain de mie","tranche",25));
  setPortions("7620 7615 7603 7619 7621 7616",piece("Croissant (repère)",60));
  setPortions("7730 7733",piece("Pain au chocolat (repère)",70));
  setPortions("6250 6251 6252 6253 6254 6255 6256 6257 6259",piece("Steak haché (repère)",100));
  setPortions("28900 28901 28902 28906 28907 28910 28912 28913 28925",u("slice","Tranche de jambon","tranche",40));
  setPortions("12115 12099",u("portion","Portion de fromage","portion",30));
  setPortions("15000 15041 15005 15054 15055",u("handful","Poignée (repère)","poignée",30));
  setPortions("13038 13151 13212",u("pot","Pot de compote (repère)","pot",100));
  for(const product of supplementProducts)setPortions(product.id,u("scoop","Dosette (étiquette)","dosette",product.dose));
  const customUnit=u("custom","Portion personnalisée","portion",100);
  function portionOptions(e){
    let suggested=portionsById.get(String(e.id));
    if(!suggested && foodMap.has(String(e.id))){
      const n=norm(e.name);
      if(/^eau (minerale|de source|du robinet)|^eau,/.test(n))suggested=[u("ml","Millilitres","ml",1,200,25),u("glass","Verre (200 ml)","verre",200)];
      else if(/^(the|cafe|infusion),.*(?:boisson|prepare|infuse)/.test(n))suggested=[u("ml","Millilitres","ml",1,150,25),u("cup","Tasse (150 ml)","tasse",150)];
      else if(/^jus (?:de |d')/.test(n))suggested=[u("ml","Millilitres","ml",1.04,150,25),u("glass","Verre (150 ml)","verre",156)];
      else if(/^yaourt (?:ou lait fermente|a la grecque|au lait)/.test(n)&&!n.includes("a boire"))suggested=[u("pot","Pot (repère)","pot",125)];
    }
    suggested=suggested||[];
    return [...new Map([...suggested,gramUnit,{...customUnit,factor:e.portion?.key==="custom"?e.portion.factor:100}].map(x=>[x.key,x])).values()];
  }
  function defaultEntry(f){
    const e={id:foodKey(f),name:f.name,values:[...f.values],grams:100};
    const option=portionOptions(e)[0];
    e.grams=option.initial*option.factor;
    if(option.key!=="g")e.portion={key:option.key,label:option.label,short:option.short,factor:option.factor,amount:option.initial};
    return e;
  }
  const foodKey=e=>String(e.id||"manual:"+norm(e.name)+":"+JSON.stringify(e.values));
  const copyFood=e=>e.supplement?{id:foodKey(e),name:e.name,values:[...e.values],supplement:{...e.supplement}}:{id:foodKey(e),name:e.name,values:[...e.values],grams:e.grams,...(e.portion?{portion:{...e.portion}}:{})};
  const savedFood=e=>!!e.supplement||Number.isFinite(e.grams);
  const roundAmount=n=>Math.round(n*10000)/10000;
  function foodUnit(e){return e.portion?{...e.portion,step:portionOptions(e).find(x=>x.key===e.portion.key)?.step||1}:gramUnit;}
  function amountFor(e){return e.portion?roundAmount(e.grams/e.portion.factor):e.grams;}
  function setFoodUnit(e,key){
    const next=portionOptions(e).find(x=>x.key===key);if(!next)return;
    if(next.key==="g"){delete e.portion;return;}
    e.portion={key:next.key,label:next.label,short:next.short,factor:next.factor,amount:roundAmount(e.grams/next.factor)};
  }
  function recentFoods(s){
    const seen=new Set(),out=[];
    for(const m of s.meals.filter(m=>m&&Array.isArray(m.entries)).slice().reverse().sort((a,b)=>String(b.day||"").localeCompare(String(a.day||"")))){
      for(const e of [...m.entries].reverse()){
        if(!validFood(e))continue;
        const k=foodKey(e);if(!seen.has(k)){seen.add(k);out.push(copyFood(e));}
      }
    }
    return out;
  }
  const commonFoodIds=["22010","22000","17270","17440","36017","36018","6250","6251","9810","9811","9100","9104","19724","12115","19041","19593","32140","7007","28902","16400","13005"];
  let foodQuery="",foodTab="all",foodLimit=24,catalogLoading=false,catalogError=false;
  function resetFoodPicker(s){foodQuery="";foodLimit=24;foodTab=s.favorites.length?"favorites":recentFoods(s).length?"recent":"all";}
  function findReusableFood(key,s){
    const favored=s.favorites.find(e=>foodKey(e)===key),recent=recentFoods(s).find(e=>foodKey(e)===key),catalog=foodMap.get(key);
    return foodTab==="favorites"?favored||catalog||recent:foodTab==="recent"?recent||catalog||favored:catalog||favored||recent;
  }
  const starIcon=monoIcon("M12 3.5l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z");
  const portionText=(amount,short)=>fmt(amount)+" "+(amount>1&&["œuf","pièce","pot","tranche","portion","poignée","verre","noisette","blanc","jaune","dosette","gélule","comprimé","goutte","sachet"].includes(short)?short+"s":short);
  const isFavorite=(s,e)=>s.favorites.some(f=>foodKey(f)===foodKey(e));
  function starButton(s,e,index=null){
    const active=isFavorite(s,e);
    return `<button type="button" class="nt-favorite ${active?"is-favorite":""}" data-nt="toggleFavorite" data-value="${esc(foodKey(e))}" ${index!==null?`data-index="${index}"`:""} aria-pressed="${active}" aria-label="${active?"Retirer des favoris":"Ajouter aux favoris"} : ${esc(e.name)}">${starIcon}</button>`;
  }
  const foodTitle=f=>String(f.id)==="19724"?"Skyr nature (repère Ciqual)":f.name;
  function foodRow(f,s){
    if(f.supplement){const sp=f.supplement,kcal=sp.trackOnly?"Suivi seul · non inclus dans les macros":fmt(f.values[0])+" kcal / "+sp.unit;return `<div class="nt-food-result"><button type="button" class="nt-food-pick" data-nt="pickFood" data-value="${esc(foodKey(f))}" aria-label="Ajouter ${esc(f.name)}"><span><strong>${esc(f.name)}</strong><small>${esc(kcal)} · ${esc(portionText(sp.quantity,sp.unit))}</small></span><i aria-hidden="true">＋</i></button>${starButton(s,f)}</div>`;}
    const e=Number.isFinite(f.grams)?f:defaultEntry(f),unit=foodUnit(e);
    const portionLabel=Number.isFinite(f.grams)?`${portionText(amountFor(e),unit.short)} · ${fmt(e.grams)} g`:unit.key==="g"?"":`1 ${unit.short} ≈ ${fmt(unit.factor)} g`;
    const kcal=f.values[0]===null?"—":fmt(f.values[0])+" kcal / 100 g";
    const label=supplementById.has(foodKey(f))?" · Étiquette fabricant":"";
    return `<div class="nt-food-result"><button type="button" class="nt-food-pick" data-nt="pickFood" data-value="${esc(foodKey(f))}" aria-label="Ajouter ${esc(foodTitle(f))}"><span><strong>${esc(foodTitle(f))}</strong><small>${esc(kcal)}${portionLabel?" · "+esc(portionLabel):""}${label}</small></span><i aria-hidden="true">＋</i></button>${starButton(s,f)}</div>`;
  }
  function foodPicker(s){
    return `<div class="nt-card nt-stack nt-food-picker"><label>Rechercher un aliment<input id="nt-food-search" type="search" placeholder="Ex. œuf, huile olive, steak…" value="${esc(foodQuery)}" autocomplete="off" spellcheck="false"></label>
      <div class="nt-food-tabs" aria-label="Filtres aliments">${[["all","Tous"],["favorites","★ Favoris"],["recent","Récents"],["supplements","Compléments"]].map(([key,title])=>`<button type="button" class="nt-btn" data-nt="foodTab" data-value="${key}" aria-pressed="${foodTab===key}">${title}${key==="favorites"&&s.favorites.length?` · ${s.favorites.length}`:""}</button>`).join("")}</div>
      <div id="nt-results" class="nt-search-results" aria-live="polite">${foodResults(foodQuery,s)}</div>
      <p class="nt-sub">Une étoile et l’aliment reste dans tes favoris.</p>${button("Ajouter un aliment manuel","customFood","nt-quiet")}</div>`;
  }
  function templateRow(t){return `<div class="nt-food-result"><button type="button" class="nt-food-pick" data-nt="pickSupplement" data-value="${esc(t.id)}" aria-label="Ajouter ${esc(t.name)}"><span><strong>${esc(t.name)}</strong><small>À personnaliser · ${esc(t.unit)} / étiquette</small></span><i aria-hidden="true">＋</i></button></div>`;}
  function matchingTemplates(q){if(!queryWords(q).length)return supplementTemplates;return rankFoods(q,supplementTemplates.map(t=>({...t,name:t.name+" "+t.keywords}))).map(f=>supplementTemplates.find(t=>t.id===f.id));}
  function foodResults(q,s){
    const searched=queryWords(q).length>0;
    const source=foodTab==="favorites"?s.favorites:foodTab==="recent"?recentFoods(s):foodTab==="supplements"?[...supplementProducts,...s.favorites.filter(f=>f.supplement&&!supplementById.has(foodKey(f)))]:null;
    const common=commonFoodIds.map(id=>foodMap.get(id)).filter(Boolean);
    const results=source?(searched?rankFoods(q,source):source):searched?findFoods(q,s):common;
    const templates=foodTab==="supplements"||foodTab==="all"&&searched?matchingTemplates(q):[];
    const title=foodTab==="supplements"?"Compléments alimentaires":foodTab==="favorites"?"Mes favoris":foodTab==="recent"?"Derniers aliments":searched?`${results.length+templates.length} résultat${results.length+templates.length===1?"":"s"}`:"Aliments courants";
    const unavailable=!ciqualCount&&foodTab==="all"?`<p class="nt-sub nt-food-empty">${catalogLoading?"Chargement du catalogue…":catalogError?"Catalogue indisponible. Réessaie lorsque ta connexion est rétablie.":"Le catalogue n’est pas chargé."}</p>${catalogLoading?"":button("Recharger le catalogue","reloadCatalog","nt-quiet")}`:"";
    let content=results.length?results.slice(0,foodLimit).map(f=>foodRow(f,s)).join("")+(results.length>foodLimit?button("Voir plus de résultats","moreFood","nt-quiet"):""):"";
    if(!results.length&&!templates.length&&!unavailable){
      const empty=foodTab==="favorites"?"Aucun favori correspondant.":foodTab==="recent"?"Aucun aliment récent correspondant.":"Aucun résultat exact. Vérifie le nom, ou saisis un terme plus court.";
      content=`<p class="nt-sub nt-food-empty">${empty}</p>`+(searched?button("Effacer la recherche","clearFoodSearch","nt-quiet"):source?button("Rechercher dans tous les aliments","showAllFood","nt-quiet"):"");
      if(searched&&foodTab==="all"){
        const nearby=nearbyFoods(q,s);
        if(nearby.length)content+=`<div class="nt-food-result-title">Suggestions proches · vérifie la référence</div>`+nearby.slice(0,8).map(f=>foodRow(f,s)).join("");
      }
    }
    if(templates.length)content+=`<div class="nt-food-result-title">Compléments à personnaliser</div>`+templates.map(templateRow).join("");
    return `<div class="nt-food-result-title">${title}</div>`+unavailable+content;

  }
  function portionRow(e,i,s){
    if(e.supplement){const sp=e.supplement;return `<div class="nt-food-entry"><div class="nt-entry-head"><div><strong>${esc(e.name)}</strong><small class="nt-entry-energy" data-index="${i}">${sp.trackOnly?"Suivi seul":fmt(e.values[0]*sp.quantity)+" kcal"}</small></div>${starButton(s,e,i)}<button class="nt-btn nt-entry-remove" type="button" data-nt="removeFood" data-value="${i}" aria-label="Retirer ${esc(e.name)}">×</button></div><div class="nt-entry-controls"><span>Unité : ${esc(sp.unit)}</span><div class="nt-portion-control"><span>Quantité</span><div class="nt-stepper"><button class="nt-btn" type="button" data-nt="supplementStep" data-index="${i}" data-value="-1" aria-label="Diminuer ${esc(e.name)}">−</button><input required aria-label="Quantité de ${esc(e.name)}" name="supplementQty${i}" type="number" min="0.0001" max="10000" step="any" inputmode="decimal" value="${sp.quantity}"><button class="nt-btn" type="button" data-nt="supplementStep" data-index="${i}" data-value="1" aria-label="Augmenter ${esc(e.name)}">+</button></div></div></div><p class="nt-sub nt-portion-hint" data-index="${i}">${sp.trackOnly?"Non inclus dans les calories et macros":esc(fmt(e.values[0])+" kcal par "+sp.unit+" · valeurs de ton étiquette")}</p></div>`;}
    const unit=foodUnit(e),amount=amountFor(e),energy=e.values[0]===null?"—":fmt(e.values[0]*e.grams/100)+" kcal";
    const source=supplementById.get(foodKey(e));
    return `<div class="nt-food-entry"><div class="nt-entry-head"><div><strong>${esc(foodTitle(e))}</strong><small class="nt-entry-energy" data-index="${i}">${energy}</small></div>${starButton(s,e,i)}<button class="nt-btn nt-entry-remove" type="button" data-nt="removeFood" data-value="${i}" aria-label="Retirer ${esc(e.name)}">×</button></div>
      <div class="nt-entry-controls"><label>Unité<select name="unit${i}" data-portion-index="${i}">${portionOptions(e).map(o=>`<option value="${o.key}" ${o.key===unit.key?"selected":""}>${esc(o.label)}</option>`).join("")}</select></label>
      <div class="nt-portion-control"><span>Quantité</span><div class="nt-stepper"><button class="nt-btn" type="button" data-nt="portionStep" data-index="${i}" data-value="-1" aria-label="Diminuer ${esc(e.name)}">−</button><input required aria-label="Quantité de ${esc(e.name)} en ${esc(unit.label)}" type="number" inputmode="decimal" min="0.0001" max="${5000/unit.factor}" step="any" name="grams${i}" value="${amount}"><button class="nt-btn" type="button" data-nt="portionStep" data-index="${i}" data-value="1" aria-label="Augmenter ${esc(e.name)}">+</button></div></div></div>
      ${unit.key==="custom"?`<label class="nt-custom-portion">Poids d’une portion (g)<input required type="number" min="0.1" max="5000" step="any" name="factor${i}" inputmode="decimal" value="${unit.factor}"></label>`:""}
      <p class="nt-sub nt-portion-hint" data-index="${i}">${unit.key==="g"?"Pesé en grammes":`1 ${esc(unit.short)} ≈ ${fmt(unit.factor)} g · Total : ${fmt(e.grams)} g`}</p>${source?`<p class="nt-sub"><a href="${esc(source.source)}" target="_blank" rel="noopener noreferrer">Étiquette fabricant</a> · vérifie la saveur et la dose sur ton pot.</p>`:""}</div>`;
  }
  function mealEditor(){
    const s=read();
    return heading(mealDraft.id?"Modifier le repas":"Ajouter un repas","Recherche, choisis tes portions et retrouve tes favoris. Sélectionne cru ou cuit selon ce que tu as pesé.")+
      form("nt-meal",`<div class="nt-card nt-grid"><label>Repas<select name="kind">${options(mealNames.map((x,i)=>[i,x]),mealDraft.kind)}</select></label><label>Nom du repas<input name="name" maxlength="60" placeholder="Facultatif" value="${esc(mealDraft.name)}"></label></div>
      ${foodPicker(s)}
      <div class="nt-card nt-portions"><div class="nt-food-result-title">Dans ce repas · ${mealDraft.entries.length} aliment${mealDraft.entries.length===1?"":"s"}</div>${mealDraft.entries.map((e,i)=>portionRow(e,i,s)).join("")||'<p class="nt-sub">Ajoute un aliment pour voir les totaux.</p>'}
      <p id="nt-total" class="nt-sub" aria-live="polite">${mealTotal()}</p></div>
      <button class="nt-btn nt-main" ${mealDraft.entries.length?"":"disabled"}>Enregistrer le repas</button>${mealDraft.id?button("Supprimer ce repas","deleteMeal","nt-danger"):""}${button("Annuler","home","nt-quiet")}${foot}`);
  }
  function mealTotal(){
    const t=totals(mealDraft.entries);
    return t.values.map((x,i)=>(t.missing[i]?"≥ ":"")+fmt(x)+(i?" g "+labels[i].toLowerCase():" kcal")).join(" · ")+(t.missing.some(Boolean)?" · valeurs incomplètes":"")+(t.trackedOnly?" · "+t.trackedOnly+" complément(s) suivi(s) seul(s)":"");
  }
  function customFood(){
    return heading("Aliment manuel","Recopie les valeurs pour 100 g depuis l’étiquette.")+
      form("nt-custom",`<div class="nt-card nt-stack"><label>Nom<input name="name" required maxlength="100"></label><div class="nt-grid">${labels.map((v,i)=>input(v+(i?" (g)":" (kcal)"),"n"+i,"",0,i?100:1000)).join("")}</div></div>
       <button class="nt-btn nt-main">Ajouter au repas</button>${button("Retour","backMeal","nt-quiet")}`);
  }
  function supplementEditor(){
    const t=supplementDraft;
    return heading("Ajouter un complément","Renseigne ton produit et la quantité réellement prise. Aucune dose recommandée n’est calculée.")+form("nt-supplement",`<div class="nt-card nt-stack"><label>Nom du produit (marque, saveur…)<input name="name" maxlength="100" required value="${esc(t.name)}"></label><div class="nt-grid"><label>Unité<select name="unit">${options(supplementUnits,t.unit)}</select></label>${input("Quantité prise","quantity",1,0.0001,10000)}</div><p class="nt-sub">Recopie les valeurs de ton étiquette. Choisis leur base de calcul.</p><label>Valeurs de l’étiquette<select name="basis"><option value="unit">Pour une unité (dosette, gélule…)</option><option value="100g">Pour 100 g</option></select></label><label>Poids d’une unité en g (si valeurs pour 100 g)<input type="number" name="unitWeight" inputmode="decimal" min="0.0001" max="5000" step="any" placeholder="Indiqué sur ton produit"></label><div class="nt-grid">${labels.map((v,i)=>`<label>${v}${i?" (g)":" (kcal)"}<input name="n${i}" type="number" inputmode="decimal" step="any" min="0" max="${i?1000:10000}" placeholder="Valeur de l’étiquette"></label>`).join("")}</div></div><button class="nt-btn nt-main" type="submit" name="mode" value="macros">Ajouter avec les valeurs</button><button class="nt-btn nt-quiet" type="submit" name="mode" value="track">Suivre la prise uniquement (sans valeurs)</button><p class="nt-sub">Le suivi seul ne compte pas les calories et macros. Pour une poudre protéinée ou une huile, renseigne les valeurs du produit.</p>${button("Retour","backMeal","nt-quiet")}`);
  }
  function recent(s){
    const seen=new Set(),recent=[...s.meals].reverse().filter(m=>{
      const key=m.name+"|"+m.entries.map(e=>e.name).sort().join("|"); if(seen.has(key))return false;seen.add(key);return true;
    }).slice(0,15);
    return heading("Reprendre un repas","Tu pourras ajuster les quantités avant d’enregistrer.")+`<div class="nt-stack">${recent.map(m=>button(m.name+" · "+dateLabel(m.day),"copyMeal","nt-result",m.id)).join("")}${button("Retour","home","nt-quiet")}</div>`;
  }
  // Visual progress is independent from the conservative 4-week nutrition adjustment.
  // Never synthesize measurements, dates, trends or target weight.
  const ranges=[["28","4 sem."],["90","3 mois"],["all","Tout"]];
  const measureSymbols={weight:monoIcon("M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm3 6a4 4 0 0 1 8 0m-4 0 2-2"),waist:monoIcon("M4 8h16v8H4zM7 8v4m4-4v3m4-3v4m3-4v3"),arms:monoIcon("M4 17c0-4 2-6 4-8l2-4 3 2-2 5c4-3 9-1 9 3 0 4-4 6-10 6-3 0-5-1-6-4Z"),thighs:monoIcon("M8 3h8l2 7-3 11h-3l1-9-2 1-1 8H7L6 10Z")};
  const trendIcon=monoIcon("M3 17l6-6 4 4 8-9m-6 0h6v6");
  const checkIcon=monoIcon("M5 12l4 4L19 6");
  const signed=(n,unit)=> (n>0?"+":n<0?"−":"")+fmt(Math.abs(n))+" "+unit;
  // Dates from both existing storage locations are merged by date, without changing either store.
  function metricPoints(rows,key){
    return rows.filter(r=>isDate(r.day)&&r.day<=dateKey()&&Number.isFinite(r[key])&&r[key]>0).sort((a,b)=>a.day.localeCompare(b.day));
  }
  const roundedDelta=(a,b)=>Math.round((a-b)*10)/10;
  function graph(points,key,unit,hasAny=false){
    const W=320,H=152,xL=37,xR=306,yT=17,yB=125;
    const label=measures.find(x=>x[0]===key)?.[1]||"Mesure";
    if(!points.length)return `<div class="nt-measure-empty-chart" role="img" aria-label="Aucun relevé dans cette période"><svg viewBox="0 0 320 144" aria-hidden="true"><path d="M37 18H306M37 72H306M37 126H306" class="nt-measure-gridline"/><path d="M37 126V18" class="nt-measure-axis"/><circle cx="171" cy="72" r="13" class="nt-empty-mark"/><path d="M171 66v12m-6-6h12" class="nt-empty-plus"/></svg><div>${hasAny?"Aucun relevé dans cette période":"Ton premier point de repère"}<br><small>${hasAny?"Essaie une période plus large.":"La courbe se construit avec tes mesures."}</small></div></div>`;
    const first=points[0],last=points.at(-1),values=points.map(p=>p[key]);
    const vmin=Math.min(...values),vmax=Math.max(...values);
    // Axis has units and explicit bounds; keep a sensible minimum range even with tiny fluctuations.
    const minSpan=key==="weight"?2:3;
    const span=Math.max(vmax-vmin,minSpan),center=(vmin+vmax)/2;
    const low=points.length===1?center-span*.75:Math.floor((center-span*.67)*2)/2,high=points.length===1?center+span*.75:Math.ceil((center+span*.67)*2)/2;
    const duration=Math.max(1,days(last.day,first.day));
    const coord=p=>[points.length===1?(xL+xR)/2:xL+days(p.day,first.day)/duration*(xR-xL),yB-(p[key]-low)/(high-low)*(yB-yT)];
    const locations=points.map(coord), path=locations.map(([x,y],i)=>(i?"L":"M")+x.toFixed(2)+" "+y.toFixed(2)).join(" ");
    const area=points.length>1?`<path class="nt-measure-area" d="${path} L${locations.at(-1)[0].toFixed(2)} ${yB} L${locations[0][0].toFixed(2)} ${yB} Z" fill="url(#ntMeasureFade)"/>`:"";
    const ticks=[high,(high+low)/2,low].map((n,i)=>{const y=yT+(yB-yT)*i/2;return `<path class="nt-measure-gridline" d="M${xL} ${y}H${xR}"/><text class="nt-measure-axislabel" x="30" y="${y+3}" text-anchor="end">${fmt(n)}</text>`;}).join("");
    const [lx,ly]=locations.at(-1);
    const valueLabel=fmt(last[key]),labelWidth=Math.max(29,valueLabel.length*6.5+10),labelX=Math.min(xR-labelWidth/2,Math.max(xL+labelWidth/2,lx)),labelY=Math.max(13,ly-17);
    const dots=(points.length<=18?locations:locations.filter((_,i)=>i===0||i===locations.length-1||i%Math.ceil(locations.length/18)===0)).map(([x,y])=>`<circle class="nt-measure-dot" cx="${x}" cy="${y}" r="3.1"/>`).join("");
    const chartDate=d=>dateLabel(d)+(first.day.slice(0,4)!==last.day.slice(0,4)||d.slice(0,4)!==dateKey().slice(0,4)?" "+d.slice(0,4):"");
    const dates=points.length===1?`<span>${chartDate(first.day)}</span>`:`<span>${chartDate(first.day)}</span><span>${chartDate(last.day)}</span>`;
    return `<div class="nt-measure-plot"><svg class="nt-measure-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)} : ${fmt(first[key])} ${unit} le ${dateLabel(first.day)}${points.length>1?", puis "+fmt(last[key])+" "+unit+" le "+dateLabel(last.day):", premier relevé"}"><defs><linearGradient id="ntMeasureFade" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#54cc8b" stop-opacity=".24"/><stop offset="100%" stop-color="#54cc8b" stop-opacity="0"/></linearGradient></defs>
      ${ticks}<path class="nt-measure-axis" d="M${xL} ${yT}V${yB}H${xR}"/>${area}
      ${points.length>1?`<path class="nt-measure-path" d="${path}"/>`:`<path class="nt-measure-reference" d="M${xL} ${ly}H${xR}"/>`}
      ${dots}<circle class="nt-measure-last-halo" cx="${lx}" cy="${ly}" r="9"/><circle class="nt-measure-last" cx="${lx}" cy="${ly}" r="4.7"/>
      <rect class="nt-measure-label-bg" x="${labelX-labelWidth/2}" y="${labelY-10}" width="${labelWidth}" height="15" rx="5"/><text class="nt-measure-last-label" x="${labelX}" y="${labelY}" text-anchor="middle">${valueLabel}</text></svg><div class="nt-measure-period ${points.length===1?"is-single":""}">${dates}</div></div>`;
  }
  function metricCard(rows){
    const selected=measures.find(x=>x[0]===chartMetric)||measures.find(x=>metricPoints(rows,x[0]).length)||measures[0];
    const [key,label,unit]=selected,all=metricPoints(rows,key);
    const points=chartRange==="all"?all:all.filter(p=>days(dateKey(),p.day)<Number(chartRange));
    const current=all.at(-1),first=all[0],last=points.at(-1),previous=points[0],variation=points.length>1?roundedDelta(last[key],previous[key]):null;
    const count=points.length,allDelta=all.length>1?signed(roundedDelta(current[key],first[key]),unit):"—";
    const previousDelta=all.length>1?signed(roundedDelta(current[key],all.at(-2)[key]),unit):"—";
    const stat1=count===1?"Point de départ":chartRange==="all"?"Depuis le début":"Variation sur la période";
    const stat2=chartRange==="all"&&all.length>1?"Depuis le précédent":"Depuis le début";
    return `<article class="nt-card nt-progress-hero" aria-label="Courbe de progression">
      <div class="nt-progress-kicker"><span>${measureSymbols[key]} ${esc(label)} actuel</span><span class="nt-progress-pill">${all.length?all.length+" relevé"+(all.length===1?"":"s"):"À commencer"}</span></div>
      <div class="nt-progress-value">${current?fmt(current[key]):"—"} <small>${unit}</small></div>
      <div class="nt-progress-caption">${current?"Dernier relevé le "+dateLabel(current.day):"Ajoute ta première mesure pour démarrer."}</div>
      <div class="nt-metric-tabs" aria-label="Mesure affichée">${measures.map(([k,l])=>`<button type="button" class="nt-btn" data-nt="measureChart" data-value="${k}" aria-pressed="${k===key}">${k==="waist"?"Taille":k==="arms"?"Bras":k==="thighs"?"Cuisses":l}</button>`).join("")}</div>
      <div class="nt-range-tabs" aria-label="Période de la courbe">${ranges.map(([k,l])=>`<button type="button" data-nt="measureRange" data-value="${k}" aria-pressed="${chartRange===k}">${l}</button>`).join("")}</div>
      ${graph(points,key,unit,all.length>0)}
      <div class="nt-progress-statline"><div><small>${stat1}</small><strong>${variation!==null?signed(variation,unit):count===1?fmt(points[0][key])+" "+unit:"—"}</strong></div><div><small>${stat2}</small><strong>${chartRange==="all"?previousDelta:allDelta}</strong></div></div>
      ${count===1?'<p class="nt-progress-footnote">Le prochain relevé montrera la première variation. Aucun écart n’est estimé.</p>':!count&&all.length?'<p class="nt-progress-footnote">Aucun relevé sur cette période. Choisis « Tout » pour retrouver tes données.</p>':""}
    </article>`;
  }
  function consistencyCard(s,rows){
    const points=metricPoints(rows,"weight"),count=points.length,last=points.at(-1);
    const next=last&&s.frequency?shift(last.day,s.frequency):null;
    const today=dateKey(),remaining=next?Math.max(0,days(next,today)):null;
    const milestones=Math.min(count,4);
    const message=count===0?"Une première pesée suffit pour créer ton point de départ.":count===1?"Ton suivi est lancé. Garde des conditions de mesure similaires.":count<4?"Chaque pesée ajoute un nouveau point à ton parcours.":"Tes repères s’accumulent. Continue à observer la tendance, pas le chiffre du jour.";
    const nextText=!s.frequency?"À ton rythme":!last?"Dès que tu es prêt":remaining===0?"À noter aujourd’hui":remaining===1?"Demain, "+dateLabel(next):"Dans "+remaining+" j · "+dateLabel(next);
    return `<article class="nt-card nt-progress-consistency"><div class="nt-progress-kicker"><span>${trendIcon} Ton parcours</span><span class="nt-progress-pill">${count} pesée${count===1?"":"s"}</span></div>
       <div class="nt-milestones" aria-label="${milestones} des quatre premiers repères enregistrés">${[1,2,3,4].map(n=>`<div class="nt-milestone ${n<=milestones?"is-done":n===milestones+1?"is-next":""}"><span>${n<=milestones?checkIcon:n}</span><small>Pesée ${n}</small></div>`).join("")}</div>
       <p class="nt-progress-caption">${message}</p><div class="nt-next-measure"><div><small>Prochaine pesée</small><strong>${nextText}</strong></div><span>${s.frequency===7?"Chaque semaine":s.frequency===15?"Tous les 15 jours":"Rappel désactivé"}</span></div>
    </article>`;
  }
  function measurementsOverview(rows){
    return `<section class="nt-stack nt-measure-overview"><div class="nt-between"><h3>Mes mensurations</h3><span class="nt-sub">Depuis le début</span></div><div class="nt-measure-tiles">${measures.filter(([key])=>key!=="weight").map(([key,label,unit])=>{
      const points=metricPoints(rows,key),last=points.at(-1),first=points[0];
      return `<button type="button" class="nt-measure-tile" data-nt="measureChart" data-value="${key}" aria-label="Afficher l’évolution : ${label}"><span class="nt-measure-tile-icon">${measureSymbols[key]}</span><span class="nt-measure-tile-name">${label}</span><strong>${last?fmt(last[key]):"—"} <small>${unit}</small></strong><span class="nt-measure-tile-delta">${points.length>1?signed(roundedDelta(last[key],first[key]),unit):last?"Point de départ":"À mesurer"}</span></button>`;
    }).join("")}</div></section>`;
  }
  function progressCompact(s){
    const rows=measurements(s),points=metricPoints(rows,"weight"),last=points.at(-1),first=points[0];
    const due=s.frequency&&(!last||days(dateKey(),last.day)>=s.frequency);
    const miniPoints=points.slice(-9),min=miniPoints.length?Math.min(...miniPoints.map(p=>p.weight)):0,max=miniPoints.length?Math.max(...miniPoints.map(p=>p.weight)):0,span=Math.max(2,max-min),mid=(min+max)/2;
    const xy=miniPoints.map((p,i)=>[miniPoints.length===1?46:6+days(p.day,miniPoints[0].day)/Math.max(1,days(miniPoints.at(-1).day,miniPoints[0].day))*80,25-(p.weight-mid)/span*36]);
    const mini=`<svg viewBox="0 0 92 50" class="nt-mini-weight" aria-hidden="true"><path d="M6 9H86M6 25H86M6 41H86" class="nt-measure-gridline"/>${xy.length>1?`<polyline points="${xy.map(x=>x.join(",")).join(" ")}" class="nt-measure-path"/>`:""}${xy.length?`<circle cx="${xy.at(-1)[0]}" cy="${xy.at(-1)[1]}" r="4" class="nt-measure-last"/>`:'<circle cx="46" cy="25" r="4" class="nt-empty-mark"/>'}</svg>`;
    return `<article class="nt-card nt-progress-compact"><div class="nt-progress-kicker"><span>${measureSymbols.weight} Suivi du poids</span><span class="nt-progress-pill">${due?"Pesée à noter":"Mon suivi"}</span></div>
      <button type="button" class="nt-progress-compact-link" data-nt="review" aria-label="Voir mon suivi du poids"><div><div class="nt-progress-compact-value">${last?fmt(last.weight):"—"} <small>kg</small></div><small>${points.length>1?signed(roundedDelta(last.weight,first.weight),"kg")+" depuis le début":last?"Premier repère enregistré":"Prêt pour ton premier relevé"}</small></div>${mini}<i aria-hidden="true">›</i></button>
      <div class="nt-progress-compact-actions">${button("Voir mon suivi","review")}${button("+ Noter une mesure","weigh","nt-main")}</div></article>`;
  }
  function historyMeasures(rows){
    if(!rows.length)return "";
    return `<section class="nt-card nt-stack nt-measure-history"><div class="nt-between"><h3>Historique</h3><span class="nt-sub">${rows.length} relevé${rows.length===1?"":"s"}</span></div>${rows.slice(0,10).map(row=>`<button type="button" class="nt-measure-history-row" data-nt="editMeasure" data-value="${row.day}" aria-label="Modifier le relevé du ${dateLabel(row.day)}"><span class="nt-history-date"><strong>${dateLabel(row.day)}</strong><small>${row.day.slice(0,4)}</small></span><span>${Number.isFinite(row.weight)?`<strong>${fmt(row.weight)} kg</strong>`:"<strong>Mensurations</strong>"}<small>${measures.filter(([key])=>key!=="weight"&&Number.isFinite(row[key])).map(([key,label,unit])=>`${label} ${fmt(row[key])} ${unit}`).join(" · ")||"Pesée"}</small></span><i aria-hidden="true">›</i></button>`).join("")}${rows.length>10?`<details class="nt-older-measures"><summary>Relevés plus anciens (${rows.length-10})</summary>${rows.slice(10).map(row=>button(dateLabel(row.day)+" "+row.day.slice(0,4)+(row.weight?" · "+fmt(row.weight)+" kg":""),"editMeasure","nt-result",row.day)).join("")}</details>`:""}</section>`;
  }
  function weighScreen(s){
    const today=dateKey(),selected=measureDate||today,rows=measurements(s);
    const row=rows.find(x=>x.day===selected);
    const fields=measures.map(([key,label,unit,min,max])=>
      `<label class="nt-measure-input"><span>${measureSymbols[key]}${label}</span><div><input type="number" inputmode="decimal" name="${key}" min="${min}" max="${max}" step="0.1" placeholder="—" value="${esc(row?.[key])}"><small>${unit}</small></div></label>`).join("");
    return heading(row?"Modifier le relevé":"Nouvelle mesure","Note seulement les mesures que tu as prises.")+
      form("nt-weigh",`<div class="nt-card nt-stack nt-measure-form"><label>Date<input type="date" name="day" required value="${selected}" max="${today}"></label><div class="nt-grid">${fields}</div><p class="nt-sub">Compare tes mesures dans des conditions similaires. Une variation ponctuelle ne définit pas ta progression.</p></div>
        <button class="nt-btn nt-main">Enregistrer la mesure</button>${button("Retour au suivi","review","nt-quiet")}`);
  }
  function review(s,today=dateKey()){
    const age=s.reviewFrom?days(today,s.reviewFrom):0;
    if(age<28)return {message:`Ajustement des objectifs dans ${28-age} j au plus tôt. Tes mesures sont déjà visibles dans le suivi.`};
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
    const rows=measurements(s),x=review(s);
    return heading("Ma progression","Poids, mensurations et régularité. Chaque relevé compte.","Nutrition · Suivi")+
      `<div class="nt-stack nt-progress-screen">
      ${metricCard(rows)}
      ${button("+ Noter une mesure","weigh","nt-main")}
      ${consistencyCard(s,rows)}
      ${measurementsOverview(rows)}
      ${historyMeasures(rows)}
      <div class="nt-card nt-stack nt-coaching-review"><div class="nt-progress-kicker"><span>${targetIcon} Bilan nutrition</span><span class="nt-progress-pill">4 semaines</span></div>
      ${x.change===undefined?"":`<strong>Variation moyenne : ${signed(x.change,"kg")} entre les deux quinzaines.</strong>`}<p>${x.message}</p>
      ${x.delta?`<p>${fmt(s.goals[0])} → <strong>${fmt(s.goals[0]+x.delta)} kcal par jour</strong></p><p class="nt-sub">Protéines et lipides inchangés. Glucides : ${fmt(s.goals[2])} → ${fmt(s.goals[2]+x.delta/4)} g.</p>${button("Appliquer l’ajustement","applyReview","nt-main")}`:""}
      <p class="nt-sub">Les objectifs ne changent pas automatiquement. Le poids seul ne permet pas de mesurer la masse musculaire.</p><p id="nt-error" class="nt-error" role="status">${esc(error)}</p></div>
      ${button("Retour à Nutrition","home","nt-quiet")}</div>`;
  }
  function render(){
    const s=read(),current=page();
    let content=({
      goal:()=>goalScreen(),profile:()=>profileScreen(),manual:()=>targetScreen(),proposal:()=>targetScreen(),editTargets:()=>targetScreen(),
      today:()=>dashboard(s),meal:()=>mealEditor(),custom:()=>customFood(),supplement:()=>supplementEditor(),reuse:()=>recent(s),weigh:()=>weighScreen(s),review:()=>reviewScreen(s)
    }[current]||(()=>dashboard(s)))();
    return `<section class="nt nt-stack" aria-label="Nutrition">${content}</section>`;
  }
  function capture(formEl){
    if(!formEl||!mealDraft)return;
    const f=new FormData(formEl); mealDraft.kind=Number(f.get("kind"))||0;mealDraft.name=String(f.get("name")||"").trim();
    mealDraft.entries.forEach((e,i)=>{
      if(e.supplement){const raw=f.get("supplementQty"+i),amount=Number(raw);if(raw!==null&&raw!==""&&Number.isFinite(amount)&&amount>0&&amount<=10000)e.supplement.quantity=amount;return;}
      const amount=Number(f.get("grams"+i)),raw=f.get("grams"+i);
      if(raw===null||raw===""||!Number.isFinite(amount)||amount<=0)return;
      const prevAmount=amountFor(e),unit=foodUnit(e);
      if(e.portion?.key==="custom"){
        const factor=Number(f.get("factor"+i));
        if(Number.isFinite(factor)&&factor>0&&factor<=5000)e.portion.factor=factor;
      }
      const factor=e.portion?.factor||1,grams=amount*factor;
      if(grams>5000||grams<=0)return;
      if(amount!==prevAmount||factor!==unit.factor)e.grams=Math.round(grams*10000)/10000;
      if(e.portion)e.portion.amount=amountFor(e);
    });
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
    [/^oeufs? durs?$/,["22010"]],
    [/^oeufs?$/,["22000","22010","22011","22014","22505"]],
    [/^huile$/,["17270","17440","17130","17001"]],
    [/^huile (?:d )?olive(?: vierge extra| extra vierge)?$/,["17270"]],
    [/^huile (?:de )?tournesol$/,["17440"]],
    [/^pates?$/,["9810","9811"]],
    [/^riz$/,["9100","9104"]],
    [/^poulet$/,["36017","36018"]],
    [/^(?:stea?ck|steak)(?:s)? haches?$/,["6250","6251","6252","6253","6254","6255"]],
    [/^yaourt(?: nature)?$/,["19593","19594"]],
    [/^baguette(?: tradition)?$/,["7007","7001"]]
  ];
  // Friendly names supplement the official Ciqual descriptions; they never replace actual nutrient data.
  const aliases = new Map([
    ["19724","skyr skir yaourt skyr nature fromage blanc protéiné"],
    ["22010","oeufs durs oeuf dur œufs cuits"],
    ["22000","oeuf œufs entier cru"],
    ["22011","œuf poché poche"],["22014","oeuf coque"],["22505","oeuf plat oeuf au plat"],
    ["17270","huile olive extra vierge"],["17440","huile tournesol"],["17001","huile végétale"],
    ["36017","blanc poulet filet poitrine escalope poulet cru"],
    ["36018","blanc poulet filet poitrine escalope poulet cuit grillé poêlé"],
    ["28963","blanc poulet tranche charcuterie poulet"],
    ["9810","pates pasta spaghetti macaroni penne tagliatelles coquillettes sec cru"],
    ["9811","pates pasta spaghetti macaroni penne tagliatelles coquillettes cuit"],
    ["9100","riz blanc sec cru"],["9104","riz blanc cuit"],
    ["12115","emmental emmenthal"],["12118","emmental râpé fromage râpé"],
    ["6250","steak haché boeuf 5 pourcent cru"],["6251","steak haché boeuf 5 pourcent cuit"],
    ["6252","steak haché boeuf 10 pourcent cru"],["6253","steak haché boeuf 10 pourcent cuit"],
    ["6254","steak haché boeuf 15 pourcent cru"],["6255","steak haché boeuf 15 pourcent cuit"],
    ["6256","steak haché boeuf 20 pourcent cru"],["6257","steak haché boeuf 20 pourcent cuit"],
    ["4035","pommes noisettes pdt noisettes cuites"],["4013","pommes noisettes pdt noisettes surgelées crues"],
    ["4008","patate pomme de terre pdt crue"],["4003","patate pomme de terre pdt cuite vapeur eau"],
    ["7007","baguette tradition trad pain"],["7001","baguette pain blanc"],["7200","pain mie toast"],
    ["19593","yaourt nature yogourt yogurt"],["19594","yaourt nature zéro 0 pourcent"],
    ["19644","fromage blanc zéro 0 pourcent"],["19646","fromage blanc nature"],
    ["19041","lait demi ecreme demi écrémé"],["19023","lait entier"],["19050","lait écrémé"],
    ["32140","flocon avoine oatmeal porridge sec"],["9313","porridge flocons avoine cuit"],
    ["28902","jambon blanc jambon cuit tranche"],["16400","beurre doux"],
    ["13005","banane"],["7730","chocolatine pain chocolat"],["7620","croissant beurre"],
    ["13038","compote pomme"],["26039","thon conserve nature"],["15000","amandes nature"],
    ["31074","chocolat noir 70"],["31008","miel"],["11054","mayo mayonnaise"]
  ]);
  const aliasWords=new Map([...aliases].map(([id,name])=>[id,queryWords(name)]));
  const stopWords=new Set(["de","d","du","des","en","le","la","les","a","au","aux","et","un","une"]);
  const synonyms=new Map([["steack","steak"],["steacks","steak"],["yogourt","yaourt"],["yogurt","yaourt"],["yoghurt","yaourt"],["huille","huile"],["oef","oeuf"],["oeufs","oeuf"],["pasta","pate"],["pates","pate"],["pdt","patate"],["porcentage","pourcent"]]);
  function tokenForm(t){
    t=synonyms.get(t)||t;
    if(/^cru(?:e|es|s)?$/.test(t))return "cru";
    if(/^cuit(?:e|es|s)?$/.test(t))return "cuit";
    if(/^dur(?:e|es|s)?$/.test(t))return "dur";
    return t.length>3&&/[sx]$/.test(t)?t.slice(0,-1):t;
  }
  function searchTokens(value){return queryWords(value).filter(t=>!stopWords.has(t)).map(tokenForm);}
  const prepareSearch=foods=>new Map(foods.map(food=>[food.id,{main:searchTokens(food.name),extra:[...(aliasWords.get(food.id)||[]),...queryWords(food.keywords||"")].filter(t=>!stopWords.has(t)).map(tokenForm)}]));
  let preparedSearch=prepareSearch(db);
  function refreshCatalog(){
    const next=catalogFoods();
    if(!next.length)return false;
    ciqualCount=next.length;db=[...next,...supplementProducts];foodMap=new Map(db.map(food=>[food.id,food]));preparedSearch=prepareSearch(db);return true;
  }
  function reloadCatalog(root){
    if(catalogLoading)return;
    const redraw=()=>searchInto(foodQuery,document.querySelector(".nt #nt-results"),true);
    if(refreshCatalog()){catalogError=false;redraw();return;}
    catalogLoading=true;catalogError=false;redraw();
    const script=document.createElement("script");let finished=false;
    const finish=()=>{if(finished)return;finished=true;clearTimeout(timer);catalogLoading=false;catalogError=!refreshCatalog();script.remove();redraw();};
    script.onload=finish;script.onerror=finish;
    const timer=setTimeout(finish,12000);
    script.src="./ciqual.js?v=161&retry="+Date.now();
    document.head.appendChild(script);
  }
  function closeToken(a,b){
    if(a===b)return 0;
    if(/^\d/.test(a)||/^\d/.test(b))return Infinity;
    if(a.length>=1&&b.startsWith(a)&&!["cru","cuit","dur"].includes(a))return a.length===1?3.5:a.length===2?3:1.2;
    if(["cru","cuit","dur"].includes(a)||["cru","cuit","dur"].includes(b))return Infinity;
    if(a.length<4||b.length<3||Math.abs(a.length-b.length)>1)return Infinity;
    if(a.length===b.length){
      let differences=[];for(let i=0;i<a.length;i++)if(a[i]!==b[i])differences.push(i);
      if(differences.length===1)return 4;
      if(differences.length===2&&differences[1]===differences[0]+1&&a[differences[0]]===b[differences[1]]&&a[differences[1]]===b[differences[0]])return 4;
      return Infinity;
    }
    const longer=a.length>b.length?a:b, shorter=a.length>b.length?b:a;
    let i=0,j=0,miss=0;while(i<longer.length&&j<shorter.length){if(longer[i]===shorter[j]){i++;j++;}else{if(++miss>1)return Infinity;i++;}}
    return 4;
  }
  function rankFoods(value,foods){
    const terms=searchTokens(value);if(!terms.length)return foods;
    const ranked=[];
    for(const food of foods){
      const id=foodKey(food),index=preparedSearch.get(id)||{main:searchTokens(food.name),extra:[]};
      let total=0,miss=false;
      for(const token of terms){
        let best=Infinity;
        for(const word of index.main){const cost=closeToken(token,word);if(cost<best)best=cost;if(best===0)break;}
        if(best!==0)for(const word of index.extra){const cost=closeToken(token,word)+.2;if(cost<best)best=cost;}
        if(!Number.isFinite(best)){miss=true;break;}
        total+=best;
      }
      if(miss)continue;
      // Do not blur raw/cooked, percentage or number variants. A specifically stated preparation must be present.
      if(terms.includes("cru")&&!index.main.includes("cru")&&!index.extra.includes("cru"))continue;
      if(terms.includes("cuit")&&!index.main.includes("cuit")&&!index.extra.includes("cuit"))continue;
      const begins=index.main[0]===terms[0]?-.5:0;
      const simple=commonFoodIds.includes(id)?-.6:0;
      const lengthPenalty=Math.min(100,food.name.length)*.012;
      ranked.push([food,total+begins+simple+lengthPenalty]);
    }
    ranked.sort((a,b)=>a[1]-b[1]||a[0].name.localeCompare(b[0].name,"fr"));
    if(!ranked.length)return [];
    const cutoff=ranked[0][1]+3.25;
    return ranked.filter(([,score])=>score<=cutoff).map(([food])=>food);
  }
  function findFoods(value,s){
    const terms=queryWords(value),q=terms.join(" ");
    if(!q)return [];
    const preferred=(knownFoods.find(([re])=>re.test(q))?.[1]||[]).map(id=>foodMap.get(id)).filter(Boolean);
    const own=[...s.favorites,...recentFoods(s)].filter(f=>!foodMap.has(foodKey(f)));
    const all=[...new Map([...own,...db].map(f=>[foodKey(f),f])).values()];
    return [...new Map([...preferred,...rankFoods(value,all)].map(f=>[foodKey(f),f])).values()];
  }
  function nearbyFoods(value,s){
    const terms=searchTokens(value);
    if(terms.length<2)return [];
    // Preserve explicit preparation and numeric values; do not imply that a generic food matches a specified variant.
    const all=[...new Map([...s.favorites,...recentFoods(s),...db].map(f=>[foodKey(f),f])).values()];
    const candidates=terms.flatMap((t,i)=>{
      if(/^\d/.test(t)||["cru","cuit","dur"].includes(t))return [];
      const remaining=terms.filter((_,j)=>i!==j);
      if(!remaining.some(t=>t.length>=3&&!/^\d/.test(t)&&!["cru","cuit","dur"].includes(t)))return [];
      return rankFoods(remaining.join(" "),all).slice(0,8);
    });
    return [...new Map(candidates.map(f=>[foodKey(f),f])).values()];
  }
  function searchInto(q,el,resetScroll=false){
    if(!el)return;
    el.innerHTML=foodResults(q,read());
    if(resetScroll)el.scrollTop=0;
    const tabs=el.closest(".nt-food-picker")?.querySelectorAll('[data-nt="foodTab"]')||[];
    for(const tab of tabs)tab.setAttribute("aria-pressed",String(tab.dataset.value===foodTab));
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
      if(a==="newMeal"){const k=v!==""&&v!==undefined?Number(v):1;mealDraft={kind:Number.isInteger(k)&&k>=0&&k<mealNames.length?k:1,name:"",entries:[]};resetFoodPicker(s);go("meal");return;}
      if(a==="editMeal"||a==="copyMeal"){
        const m=s.meals.find(x=>x.id===v);if(!m)return;
        mealDraft=JSON.parse(JSON.stringify(m));if(a==="copyMeal")delete mealDraft.id;resetFoodPicker(s);go("meal");return;
      }
      if(a==="reloadCatalog"){reloadCatalog(root);return;}
      if(["foodTab","moreFood","clearFoodSearch","showAllFood"].includes(a)){
        if(a==="moreFood")foodLimit+=24;
        else{
          if(a==="foodTab"&&["all","favorites","recent","supplements"].includes(v))foodTab=v;
          if(a==="showAllFood")foodTab="all";
          foodQuery="";foodLimit=24;
          const search=root.querySelector("#nt-food-search");if(search)search.value="";
        }
        searchInto(foodQuery,root.querySelector("#nt-results"),a!=="moreFood");return;
      }
      if(a==="toggleFavorite"){
        capture(root.querySelector("#nt-meal"));
        const existing=s.favorites.find(x=>foodKey(x)===v);
        const e=b.dataset.index!==undefined?mealDraft.entries[Number(b.dataset.index)]:findReusableFood(v,s);
        if(!existing&&!e)return;
        const favorites=existing?s.favorites.filter(x=>foodKey(x)!==v):[savedFood(e)?copyFood(e):defaultEntry(e),...s.favorites];
        if(write(s,{...s,favorites})){error="";draw();}
        return;
      }
      if(a==="pickSupplement"){
        capture(root.querySelector("#nt-meal"));const t=supplementTemplates.find(t=>t.id===v);if(!t)return;supplementDraft=t;go("supplement");return;
      }
      if(a==="supplementStep"){
        capture(root.querySelector("#nt-meal"));const i=Number(b.dataset.index),e=mealDraft.entries[i],field=root.querySelector("#nt-meal")?.elements.namedItem("supplementQty"+i);if(!field||!e?.supplement)return;const next=Math.max(Math.min(e.supplement.quantity,1),Math.min(10000,e.supplement.quantity+Number(v)));field.value=String(next);field.dispatchEvent(new Event("input",{bubbles:true}));return;
      }
      if(a==="portionStep"){
        capture(root.querySelector("#nt-meal"));
        const i=Number(b.dataset.index),entry=mealDraft.entries[i];
        const field=root.querySelector("#nt-meal")?.elements.namedItem("grams"+i);
        if(!field||!entry||![-1,1].includes(Number(v)))return;
        const unit=foodUnit(entry),old=Number(field.value)||0,delta=Number(v)*unit.step;
        if(old<=0&&delta<0)return;
        const floor=Math.min(old>0?old:1,unit.key==="g"?1:Math.min(.5,unit.step));
        const next=Math.max(floor,Math.min(5000/unit.factor,roundAmount(old+delta)));
        field.value=String(next);field.dispatchEvent(new Event("input",{bubbles:true}));return;
      }
      if(a==="pickFood"||a==="removeFood"||a==="customFood"){
        capture(root.querySelector("#nt-meal"));
        if(a==="pickFood"){
          const f=findReusableFood(v,s);
          if(f){
            const entry=savedFood(f)?copyFood(f):defaultEntry(f);
            mealDraft.entries.push(entry);
          }
          foodQuery="";foodLimit=24;
        }
        if(a==="removeFood")mealDraft.entries.splice(Number(v),1);
        go(a==="customFood"?"custom":"meal");
        if(a==="pickFood")requestAnimationFrame(()=>document.querySelector(".nt-food-entry:last-of-type")?.scrollIntoView({block:"nearest",behavior:"instant"}));
        return;
      }
      if(a==="backMeal"){go("meal");return;}
      if(a==="deleteMeal"){
        if(window.confirm("Supprimer ce repas ?")&&write(s,{...s,meals:s.meals.filter(m=>m.id!==mealDraft.id)}))go("today");return;
      }
      if(a==="measureChart"){if(measures.some(([key])=>key===v)){chartMetric=v;go("review");requestAnimationFrame(()=>document.querySelector(".nt-progress-hero")?.scrollIntoView({block:"start"}));}return;}
      if(a==="measureRange"){if(ranges.some(([key])=>key===v)){chartRange=v;go("review");}return;}
      if(a==="editMeasure"){if(isDate(v)&&v<=dateKey()){measureDate=v;go("weigh");}return;}
      if(a==="weigh"){measureDate=dateKey();go("weigh");return;}
      if(a==="reuse"||a==="review"){go(a);return;}
      if(a==="applyReview"){
        const x=review(s);if(!x.delta)return;
        const t=[...s.goals];t[0]+=x.delta;t[2]+=x.delta/4;
        if(write(s,{...s,goals:t,reviewFrom:dateKey()}))go("today");
      }
    };
    root.oninput=e=>{
      if(e.target.form?.id==="nt-weigh" && e.target.name==="day"){
        const row=measurements(read()).find(x=>x.day===e.target.value);
        measureDate=e.target.value;
        for(const [key] of measures) e.target.form.elements.namedItem(key).value=row?.[key]??"";
      }
      if(e.target.id==="nt-food-search"){
        foodQuery=e.target.value;foodTab="all";foodLimit=24;searchInto(foodQuery,root.querySelector("#nt-results"),true);
      }
      if(/^(?:grams|factor|supplementQty)\d+$/.test(e.target.name||"")){
        capture(e.target.form);root.querySelector("#nt-total").textContent=mealTotal();
        mealDraft.entries.forEach((entry,i)=>{
          if(entry.supplement){const energy=root.querySelector('.nt-entry-energy[data-index="'+i+'"]');if(energy)energy.textContent=entry.supplement.trackOnly?"Suivi seul":fmt(entry.values[0]*entry.supplement.quantity)+" kcal";return;}
          const unit=foodUnit(entry),hint=root.querySelector('.nt-portion-hint[data-index="'+i+'"]'),energy=root.querySelector('.nt-entry-energy[data-index="'+i+'"]');
          if(hint)hint.textContent=unit.key==="g"?"Pesé en grammes":"1 "+unit.short+" ≈ "+fmt(unit.factor)+" g · Total : "+fmt(entry.grams)+" g";
          if(energy)energy.textContent=entry.values[0]===null?"—":fmt(entry.values[0]*entry.grams/100)+" kcal";
          const field=e.target.form.elements.namedItem("grams"+i);if(field)field.max=5000/unit.factor;
        });
      }
      if(e.target.form?.id==="nt-profile") profileDraft={...Object.fromEntries(new FormData(e.target.form))};
    };
    root.onkeydown=e=>{if(e.target.id==="nt-food-search"&&e.key==="Enter")e.preventDefault();};
    root.onsearch=e=>{
      if(e.target.id==="nt-food-search"&&foodQuery!==e.target.value){
        foodQuery=e.target.value;foodTab="all";foodLimit=24;searchInto(foodQuery,root.querySelector("#nt-results"),true);
      }
    };
    root.onchange=e=>{
      if(e.target.matches('select[data-portion-index]')){
        capture(root.querySelector("#nt-meal"));
        const entry=mealDraft.entries[Number(e.target.dataset.portionIndex)];if(!entry)return;
        setFoodUnit(entry,e.target.value);draw();
      }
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
      if(e.target.id==="nt-supplement"){
        const name=String(f.get("name")||"").trim(),unit=String(f.get("unit")),quantity=Number(f.get("quantity")),trackOnly=e.submitter?.value==="track";
        if(!name||!supplementUnits.some(([key])=>key===unit)||!Number.isFinite(quantity)||quantity<=0||quantity>10000){notice("Vérifie le nom, l’unité et la quantité.");return;}
        const raw=labels.map((_,i)=>f.get("n"+i));let values=trackOnly?[null,null,null,null]:raw.map(Number);
        if(!trackOnly&&(raw.some(v=>v===null||String(v).trim()==="")||values.some(v=>!Number.isFinite(v)||v<0))){notice("Renseigne les quatre valeurs par unité, ou choisis le suivi seul.");return;}
        if(!trackOnly&&f.get("basis")==="100g"){
          const weight=unit==="g"?1:Number(f.get("unitWeight"));
          if(!Number.isFinite(weight)||weight<=0||weight>5000){notice("Indique le poids réel d’une unité pour convertir les valeurs pour 100 g.");return;}
          values=values.map(v=>Math.round(v*weight*100)/10000);
        }
        mealDraft.entries.push({id:uid(),name,values,supplement:{unit,quantity,trackOnly,macroRelevant:supplementDraft.macroRelevant}});foodQuery="";foodLimit=24;foodTab="supplements";go("meal");return;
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
        chartMetric=Object.keys(values).includes("weight")?"weight":Object.keys(values)[0];chartRange="all";go("review");
      }
    };
  }
  const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
  const isDate = value => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value;
  const isNonNegative = value => Number.isFinite(value) && value >= 0;
  const isVector = (value, check) => Array.isArray(value) && value.length === 4 && value.every(check);
  const validFood = e => isObject(e) && typeof e.name === "string" && isVector(e.values, v => v === null || isNonNegative(v)) &&
    (e.supplement!==undefined?(isObject(e.supplement)&&supplementUnits.some(([key])=>key===e.supplement.unit)&&Number.isFinite(e.supplement.quantity)&&e.supplement.quantity>0&&e.supplement.quantity<=10000&&typeof e.supplement.trackOnly==="boolean"&&typeof e.supplement.macroRelevant==="boolean"&&(e.supplement.trackOnly?e.values.every(v=>v===null):e.values.every(isNonNegative))):
    (Number.isFinite(e.grams) && e.grams > 0 && (e.portion===undefined || (isObject(e.portion) && typeof e.portion.key==="string" && typeof e.portion.label==="string" &&
      typeof e.portion.short==="string" && Number.isFinite(e.portion.factor) && e.portion.factor>0 &&
      Number.isFinite(e.portion.amount) && e.portion.amount>0))));
  const validMeal = m => isObject(m) && typeof m.id === "string" && m.id.length > 0 && isDate(m.day) &&
    Number.isInteger(m.kind) && m.kind >= 0 && m.kind < mealNames.length && typeof m.name === "string" &&
    Array.isArray(m.entries) && m.entries.length > 0 && m.entries.every(validFood);
  function validateBackup(o){
    if(!isObject(o) || !Array.isArray(o.meals) || !o.meals.every(validMeal) ||
      new Set(o.meals.map(m=>m.id)).size !== o.meals.length ||
      (o.favorites!==undefined && (!Array.isArray(o.favorites)||!o.favorites.every(validFood)||new Set(o.favorites.map(foodKey)).size!==o.favorites.length)) ||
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
    view="";supplementDraft=null;chartMetric="";chartRange="all";measureDate="";goalDraft="";profileDraft={};targetDraft=null;mealDraft=null;day="";error="";foodQuery="";foodTab="all";foodLimit=24;
  }
  window.EliteNutrition={render,bind,page,backupRaw,backupSnapshot,validateBackup,restoreRaw,resetView};
})();
