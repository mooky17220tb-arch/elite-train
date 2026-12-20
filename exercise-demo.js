(() => {
  "use strict";
  const demos = new Map([
    ["Développé incliné haltères", ["incline", "Pose les pieds et garde le dos en appui.", "Descends les haltères avec contrôle, puis pousse sans les cogner."]],
    ["Développé couché haltères", ["press", "Pieds stables, omoplates en appui sur le banc.", "Remonte les haltères au-dessus de la poitrine."]],
    ["Développé couché Smith", ["smithPress", "Place le banc pour que la barre descende vers la poitrine.", "Garde les pieds au sol et contrôle la descente."]],
    ["Développé épaules haltères", ["shoulder", "Évite de cambrer pour finir la répétition.", "Pousse les haltères au-dessus des épaules."]],
    ["Élévations latérales haltères", ["lateral", "Garde les coudes légèrement fléchis.", "Monte sans élan, puis redescends avec contrôle."]],
    ["Élévations latérales poulie FT2 (un bras)", ["cableLateral", "Place la poulie basse du côté opposé au bras qui travaille.", "Lève le bras sans pencher le buste."]],
    ["Écarté poulie FT2", ["fly", "Garde une légère flexion des coudes.", "Rapproche les poignées devant la poitrine sans hausser les épaules."]],
    ["Tirage vertical FT2", ["pulldown", "Garde le buste stable, sans te balancer.", "Guide les coudes vers le bas et ramène la barre devant toi."]],
    ["Tirage horizontal FT2", ["cableRow", "Garde le buste stable et les genoux légèrement pliés.", "Ramène la poignée vers le ventre sans te pencher en arrière."]],
    ["Rowing un bras haltère", ["row", "Appuie la main libre sur le banc, buste stable.", "Ramène le coude vers la hanche sans tourner le buste."]],
    ["Oiseau haltères", ["rear", "Penche le buste en gardant le dos stable.", "Écarte les bras avec une légère flexion des coudes."]],
    ["Oiseau haltères sur banc incliné", ["rearBench", "Garde la poitrine en appui sur le banc.", "Écarte les bras sans hausser les épaules."]],
    ["Squat haltères", ["squat", "Garde les pieds bien ancrés au sol.", "Fléchis hanches et genoux, puis remonte sans élan."]],
    ["Squat Smith", ["smithSquat", "Place la barre sur le haut du dos, pas sur la nuque.", "Descends avec contrôle, genoux dans l’axe des pieds."]],
    ["Fentes bulgares haltères", ["bulgarian", "Pose le pied arrière sur le banc ; l’avant reste bien ancré.", "Descends en pliant la jambe avant, puis pousse dans ce pied."]],
    ["Fentes arrière haltères", ["lunge", "Fais un pas en arrière sans décoller le talon avant.", "Reviens debout en poussant dans le pied avant."]],
    ["Hip thrust haltère", ["hip", "Appuie le haut du dos contre le banc et tiens l’haltère sur le bassin.", "Monte les hanches sans cambrer en haut."]],
    ["Mollets debout Smith", ["smithCalf", "Reste stable sous la barre, genoux souples.", "Monte sur l’avant des pieds, marque un temps et redescends."]],
    ["Mollets debout haltères", ["calf", "Garde les chevilles dans l’axe et les genoux souples.", "Monte sur l’avant des pieds, puis redescends lentement."]],
    ["Curl incliné haltères", ["curl", "Dos en appui, laisse les bras pendre sous les épaules.", "Plie les coudes sans les avancer."]],
    ["Curl marteau haltères", ["hammer", "Tourne les paumes l’une vers l’autre.", "Garde les coudes près du corps, sans balancer le buste."]],
    ["Extension triceps poulie FT2", ["pushdown", "Garde les coudes près du corps.", "Pousse la poignée vers le bas sans avancer les épaules."]],
    ["Extension triceps au-dessus de la tête FT2", ["overhead", "Tourne le dos à la poulie et stabilise-toi.", "Tends les bras sans écarter les coudes."]],
  ].map(([label, info]) => [normalize(label), [label, ...info]]));
  function normalize(label) {
    return String(label || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .trim().toLowerCase().replace(/\s+/g, " ");
  }
  window.EliteExerciseDemo = { has: exercise => demos.has(normalize(exercise)) };

  // Each illustration is an authored two-pose schematic, drawn at 260×160.
  const path = (points, color = "#dce9e5", width = 8) =>
    '<polyline points="' + points.map(p => p.join(",")).join(" ") +
    '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round"/>';
  const green = "#a3f793", muted = "#657e79", cable = "#7aaa9d";
  const circle = ([x, y], r = 9) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#dce9e5"/>';
  const dumbbell = ([x, y], vertical = false) => vertical
    ? path([[x,y-6],[x,y+6]], green, 7) : path([[x-6,y],[x+6,y]],green,8);
  const bench = (a,b) => path([a,b],muted,9) + path([[b[0]-3,b[1]+4],[b[0]-3,143]],muted,3);
  function pose(id, t) {
    const p = (a,b) => a+(b-a)*t;
    let s = "";
    const limb = (...pts) => path(pts);
    const arm = (a,b,c,load=true) => limb(a,b,c) + (load ? dumbbell(c,id==="hammer") : "");
    const bar = ([x,y]) => path([[x-13,y],[x+13,y]],green,4)
      + path([[x-12,y-5],[x-12,y+5]],green,5)+path([[x+12,y-5],[x+12,y+5]],green,5);
    const base = (shoulder, hip, head, legs) => legs.map(leg=>limb(hip,...leg)).join("")+limb(hip,shoulder)+circle(head);
    if (["incline","press","smithPress","curl"].includes(id)) {
      const inclined = id==="incline" || id==="curl";
      const sh = inclined ? [99,70] : [98,100], hip = inclined ? [145,106] : [151,102];
      const hand = id==="curl" ? [p(103,115),p(131,89)] : [p(106,98),p(sh[1]-10,sh[1]-56)];
      s += bench([inclined?77:75,inclined?65:108],[153,115]);
      if (id==="smithPress") s += path([[77,25],[77,143]],muted,3) + path([[98,28],[98,138]],muted,2);
      s += base(sh, hip, [inclined ? 87 : 82, inclined ? 59 : 97], [[[172,110],[172,140],[187,140]]]);
      const el = id==="curl" ? [105,100] : [p(108,103),p(sh[1]+10,sh[1]-29)];
      s += arm(sh,el,hand,id!=="smithPress");
      if(id==="smithPress") s += bar(hand);
      return s;
    }
    if (["squat","smithSquat","bulgarian","lunge","calf","smithCalf"].includes(id)) {
      const calf = id.endsWith("Calf")||id==="calf",smith = id.startsWith("smith");
      const split = id==="lunge"||id==="bulgarian";
      const sh = [p(128,smith||calf?128:141), p(48,calf?39:76)];
      const hip = [p(126,calf?126:split?120:105), p(91,calf?82:119)];
      const front = [[p(130,calf?130:155),p(115,calf?106:119)],[139,p(138,calf?131:138)],[152,141]];
      const back = id==="bulgarian" ? [[p(91,112),p(120,136)],[70,111],[64,113]]
        : id==="lunge" ? [[p(122,103),p(116,136)],[p(118,81),138],[p(128,88),142]] : front;
      if(smith) s+=path([[128,25],[128,142]],muted,2)+path([[96,27],[96,142]],muted,3);
      if(id==="bulgarian") s+=bench([40,115],[70,115]);
      s += base(sh,hip,[sh[0]-2,sh[1]-15],[back,front]);
      if(smith) s += arm(sh,[sh[0]+15,sh[1]+13],[128,sh[1]-4],false)+bar([128,sh[1]-4]);
      else s += arm(sh,[sh[0]+3,sh[1]+24],[sh[0]+5,sh[1]+46]);
      return s;
    }
    if(id==="hip"){
      const hip=[135,p(126,89)],sh=[83,86];
      return bench([53,99],[89,99])+base(sh,hip,[68,80],[[[168,93],[180,140],[194,140]]])
        +arm(sh,[103,100],[135,hip[1]-7],false)+dumbbell([135,hip[1]-7]);
    }
    if(id==="row"){
      const hand=[p(129,152),p(122,90)];
      return bench([67,105],[142,105])+base([113,64],[161,81],[101,56],
        [[[142,101],[94,101]],[[181,108],[185,140],[200,140]]])
        +arm([113,64],[p(119,147),p(94,71)],hand)+limb([113,64],[94,84],[85,101]);
    }
    if(id==="cableRow"){
      const hand = [p(62,115),p(94,110)];
      return path([[45,43],[45,143]],muted,4)+path([[45,106],hand],cable,2)
        +bench([123,127],[159,127])+base([143,78],[140,120],[145,62],[[[108,112],[64,134],[61,125]]])
        +arm([143,78],[p(102,147),p(89,112)],hand,false)+dumbbell(hand);
    }
    if(id==="pushdown"||id==="overhead"){
      const over=id==="overhead", sh=[129,62], hand=over?[p(124,174),p(38,25)]:[p(169,145),p(78,116)];
      const anchor=over?[73,94]:[197,27];
      return path([anchor,[anchor[0],143]],muted,4)+path([anchor,hand],cable,2)
        +base(sh,[126,101],[133,46],[[[111,122],[100,143],[112,143]],[[145,123],[151,141],[162,141]]])
        +arm(sh,over?[150,42]:[146,91],hand,false)+dumbbell(hand);
    }
    // Frontal views (except rear fly, shown schematically from the front).
    const pulldown=id==="pulldown", rear=id==="rear"||id==="rearBench";
    const shY=rear?76:65;
    let sh=[111,shY], hip=[130,pulldown?109:109];
    if (pulldown) s+=path([[52,141],[52,17],[130,17]], muted,4)+bench([111,118],[148,118]);
    else if(id==="rearBench") s+=bench([130,77],[163,122]);
    else if(id==="shoulder") s+=bench([131,68],[132,115]);
    else if(id==="fly") s+=path([[42,144],[42,64]],muted,4)+path([[218,144],[218,64]],muted,4);
    else if(id==="cableLateral") s+=path([[75,129],[75,143]],muted,4);
    const seated=pulldown||id==="shoulder";
    s+=base([130,shY],hip,[130,shY-18],[[[111,seated?121:126],[108,143]],[[149,seated?121:126],[152,143]]])
       +limb(sh,[149,shY]);
    let e,h,load=true;
    if(id==="lateral"||id==="cableLateral"||rear){
      e=[p(104,88),p(88,shY+3)];h=[p(102,67),p(110,shY-1)];
      if(id==="cableLateral"){e=[260-e[0],e[1]];h=[260-h[0],h[1]];
        return s+limb(sh,[106,90],[107,107])+path([[75,131],h],cable,2)+arm([149,shY],e,h,false)+dumbbell(h);}
    } else if(id==="fly"){
      e=[p(91,115), p(71,81)];h=[p(70,126),p(71,91)];
      s+=path([[42,67],h],cable,2)+path([[218,67],[260-h[0],h[1]]],cable,2);load=false;
    } else if(pulldown){
      e=[p(103,87),p(41,81)];h=[p(99,90),p(23,60)];load=false;
      s+=path([[130,17],[130,h[1]]],cable,2)+path([h,[260-h[0],h[1]]],green,4);
    } else if(id==="shoulder"){
      e=[p(88,110),p(67,39)];h=[p(88,112),p(47,16)];
    } else {e=[104,89];h=[p(104,106),p(113,64)];}
    return s+arm(sh,e,h,load)+arm([149,shY],[260-e[0],e[1]],[260-h[0],h[1]],load);
  }

  let raf = 0;
  document.addEventListener("click", event => {
    const opener = event.target.closest("[data-exercise-demo]");
    if (!opener || document.getElementById("exercise-demo-dialog")?.open) return;
    const demo = demos.get(normalize(opener.dataset.exerciseDemo));
    if (!demo) return;
    const [label,id,...cues] = demo;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dialog = document.createElement("dialog");
    dialog.id="exercise-demo-dialog";
    dialog.className="exercise-demo-dialog";
    dialog.setAttribute("aria-labelledby","exercise-demo-title");
    dialog.innerHTML = '<header><div><span class="label">Démo du geste</span><h2 id="exercise-demo-title"></h2></div><button type="button" class="icon-button" aria-label="Fermer la démonstration" data-close>×</button></header>'+
      '<svg viewBox="0 0 260 160" aria-hidden="true"></svg><p class="exercise-demo-note">Schéma du mouvement · amplitude indicative</p><ol></ol>'+
      '<button type="button" class="button button--ghost" data-toggle></button>';
    dialog.querySelector("h2").textContent=label;
    cues.forEach(cue=>{const li=document.createElement("li");li.textContent=cue;dialog.querySelector("ol").append(li);});
    const svg=dialog.querySelector("svg"), toggle=dialog.querySelector("[data-toggle]");
    let running=!reduced, elapsed=0, previous=0;
    const draw=()=>{
      const phase=(elapsed%3600)/3600;
      const t=phase<0.15?0:phase<0.48?(phase-0.15)/0.33:phase<0.64?1:1-(phase-0.64)/0.36;
      svg.innerHTML=path([[43,144],[217,144]],"#335048",1)+pose(id,(1-Math.cos(t*Math.PI))/2);
    };
    const tick=time=>{
      if(!running||!dialog.open)return;
      if(previous) elapsed+=Math.min(50,time-previous);
      previous=time;draw();raf=requestAnimationFrame(tick);
    };
    const sync=()=>toggle.textContent=running?"Pause":"Lire le geste";
    toggle.addEventListener("click",()=>{running=!running;previous=0;cancelAnimationFrame(raf);if(running)raf=requestAnimationFrame(tick);sync();});
    dialog.querySelector("[data-close]").addEventListener("click",()=>dialog.close());
    dialog.addEventListener("click",e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});
    dialog.addEventListener("close",()=>{cancelAnimationFrame(raf);dialog.remove();if(opener.isConnected)opener.focus();},{once:true});
    document.body.append(dialog);draw();sync();dialog.showModal();
    if(running)raf=requestAnimationFrame(tick);
  });
})();
