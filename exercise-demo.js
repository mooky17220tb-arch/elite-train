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
  // Alternate spellings share only the same gesture, not a generic muscle image.
  const aliases = [
    ["Incline halteres","Développé incliné haltères"], ["Developpe epaules","Développé épaules haltères"],
    ["Ecarte poulie","Écarté poulie FT2"], ["Elevations laterales","Élévations latérales haltères"],
    ["Tirage vertical","Tirage vertical FT2"], ["Tirage horizontal","Tirage horizontal FT2"],
    ["Rowing poulie","Tirage horizontal FT2"], ["Rowing haltere","Rowing un bras haltère"],
    ["Oiseau","Oiseau haltères"], ["Bulgarian split squat","Fentes bulgares haltères"],
    ["Fentes arriere","Fentes arrière haltères"], ["Mollets","Mollets debout haltères"],
    ["Curl incline","Curl incliné haltères"], ["Curl marteau","Curl marteau haltères"],
    ["Triceps poulie","Extension triceps poulie FT2"], ["Triceps bras","Extension triceps poulie FT2"],
  ];
  aliases.forEach(([label, original]) => demos.set(normalize(label), [label,...demos.get(normalize(original)).slice(1)]));
  const additional = [
    [["Developpe couche"],"benchBar","Garde les pieds stables et les omoplates en appui.","Descends la barre avec contrôle, puis repousse-la."],
    [["Développé incliné Smith"],"inclineSmith","Place le banc incliné dans l’axe du rail.","Descends la barre vers le haut des pectoraux."],
    [["Developpe incline machine"],"inclineMachine","Place les poignées à hauteur du haut de la poitrine.","Pousse en diagonale en gardant le dos en appui."],
    [["Chest press","Presse poitrine"],"chestMachine","Ajuste le siège pour placer les poignées à hauteur de poitrine.","Pousse devant toi sans décoller le dos du dossier."],
    [["Pec deck"],"pecDeck","Garde le dos calé et les épaules basses.","Rapproche les bras devant toi, puis contrôle le retour."],
    [["Tirage vertical prise neutre"],"neutralPull","Garde les paumes face à face et le buste stable.","Descends les coudes le long des côtes."],
    [["Rowing chest support"],"supportedRow","Appuie la poitrine sur le banc incliné.","Tire les coudes vers l’arrière sans décoller du banc."],
    [["Face pull"],"facePull","Règle la poulie autour de la hauteur du visage.","Tire la corde vers ton visage, en séparant les mains."],
    [["Pullover poulie"],"pullover","Garde les coudes légèrement fléchis.","Ramène la poignée vers les cuisses sans transformer le geste en tirage."],
    [["Curl bras","Curl haltères"],"standingCurl","Garde les coudes près des côtes.","Plie les bras sans prendre d’élan."],
    [["Curl poulie"],"cableCurl","Pars de la poulie basse, le buste immobile.","Plie les coudes sans les pousser en avant."],
    [["Extension triceps corde"],"overhead","Stabilise ton buste, coudes orientés vers l’avant.","Tends les bras et contrôle le retour derrière la tête."],
    [["Extension triceps haltere"],"overheadDB","Garde l’haltère stable au-dessus de la tête.","Fléchis puis tends les coudes sans creuser le dos."],
    [["Fentes"],"forwardLunge","Fais un pas en avant et garde le pied avant bien posé.","Descends entre les deux appuis, puis repousse pour revenir."],
    [["Split squat assiste"],"assistedSplit","Garde les pieds décalés et tiens l’appui légèrement.","Descends puis remonte sans déplacer les pieds."],
    [["Goblet squat a box"],"gobletBox","Tiens la charge contre le haut du buste.","Frôle le banc sans t’y laisser tomber, puis remonte."],
    [["Step-up bas"],"stepUp","Pose tout le pied sur une marche basse et stable.","Monte en poussant surtout avec la jambe sur la marche."],
    [["Hip thrust"],"hipBar","Appuie le haut du dos sur le banc.","Monte les hanches sans cambrer en haut."],
    [["Leg curl FT2","Leg curl"],"legCurl","Aligne le genou avec le pivot si tu utilises un accessoire à rouleau.","Ramène les talons en pliant les genoux ; la position assise ou allongée dépend du matériel."],
    [["Leg extension"],"legExtension","Aligne les genoux avec le pivot de la machine.","Redresse les jambes sans donner d’élan."],
    [["Presse a cuisses"],"legPress","Garde tout le pied sur la plateforme.","Pousse sans décoller le bassin du dossier."],
    [["Abduction machine"],"abduction","Reste assis, le bassin stable.","Ouvre les genoux contre les appuis puis reviens lentement."],
    [["Romanian deadlift","Souleve de terre roumain"],"rdlBar","Déverrouille légèrement les genoux.","Recule les hanches, charge près des jambes, puis redresse-toi."],
    [["Soulevé de terre roumain Smith"],"rdlSmith","Place-toi de façon à garder la barre proche des jambes.","Recule les hanches en contrôlant la descente."],
    [["Soulevé de terre roumain haltères"],"rdlDB","Garde les haltères près des cuisses.","Recule les hanches puis remonte sans transformer le geste en squat."],
    [["Landmine press"],"landmine","Garde le buste stable et la poignée près de l’épaule.","Pousse la barre en diagonale vers l’avant et le haut."],
  ];
  additional.forEach(([labels, ...info]) => labels.forEach(label => demos.set(normalize(label), [label, ...info])));
  window.EliteExerciseDemo = {
    has: exercise => demos.has(normalize(exercise)),
    preview(exercise) {
      const match = demos.get(normalize(exercise));
      return match ? '<svg class="focus-exercise-demo__preview" viewBox="32 6 196 143" aria-hidden="true">'
        + pose(match[1], .45) + '</svg>' : "";
    },
  };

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
    if (["incline","press","smithPress","benchBar","inclineSmith","curl"].includes(id)) {
      const inclined = ["incline","inclineSmith","curl"].includes(id);
      const smith = id==="smithPress" || id==="inclineSmith";
      const usesBar = smith || id==="benchBar";
      const sh = inclined ? [99,70] : [98,100], hip = inclined ? [145,106] : [151,102];
      const hand = id==="curl" ? [p(103,115),p(131,89)] : [smith ? 98 : p(106,98),p(sh[1]-10,sh[1]-50)];
      s += bench([inclined?77:75,inclined?65:108],[153,115]);
      if (smith) s += path([[77,25],[77,143]],muted,3) + path([[98,28],[98,138]],muted,2);
      s += base(sh, hip, [inclined ? 87 : 82, inclined ? 59 : 97], [[[172,110],[172,140],[187,140]]]);
      const el = id==="curl" ? [105,100] : [p(108,103),p(sh[1]+10,sh[1]-29)];
      s += arm(sh,el,hand,!usesBar);
      if(usesBar) s += bar(hand);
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
    if(id==="hip" || id==="hipBar"){
      const hip=[135,p(126,89)],sh=[83,86];
      return bench([53,99],[89,99])+base(sh,hip,[68,80],[[[168,93],[180,140],[194,140]]])
        +arm(sh,[103,100],[135,hip[1]-7],false)+(id==="hipBar"?bar([135,hip[1]-7]):dumbbell([135,hip[1]-7]));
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
    if (["chestMachine","inclineMachine"].includes(id)) {
      const incline = id==="inclineMachine", sh=[117,65], hip=[107,108];
      const hand=[p(151,192),p(72,incline?33:70)];
      return path([[95,47],[95,141],[213,141],[213,44]],muted,4)+bench([92,115],[124,115])
        +base(sh,hip,[114,48],[[[141,111],[149,140],[163,140]]])
        +path([[213,60],hand],muted,4)+arm(sh,[p(125,155),p(92,incline?51:74)],hand,false)+dumbbell(hand,true);
    }
    if (id==="pecDeck" || id==="abduction") {
      const ab=id==="abduction", sh=[130,63], hip=[130,108];
      const k=[p(114,83),p(120,115)], f=[k[0]-4,140], mirror=([x,y])=>[260-x,y];
      let out=path([[130,102],[130,143]],muted,5)+bench([111,113],[149,113])
        +base(sh,hip,[130,45],ab?[[k,f],[mirror(k),mirror(f)]]:[[[111,123],[108,143]],[[149,123],[152,143]]])
        +limb([111,64],[149,64]);
      if(ab) return out+path([[k[0]-6,108],[k[0]-6,121]],green,8)+path([[266-k[0],108],[266-k[0],121]],green,8);
      const hand=[p(67,124),p(71,90)], el=[p(86,112),p(80,92)];
      return out+arm([111,64],el,hand,false)+arm([149,64],mirror(el),mirror(hand),false)
        +path([[53,104],hand],muted,3)+path([[207,104],mirror(hand)],muted,3);
    }
    if (id==="supportedRow") {
      const sh=[105,64], hip=[153,111], hand=[p(107,121),p(91,83)];
      return bench([88,70],[152,120])+base(sh,hip,[97,47],[[[170,121],[176,141],[191,141]]])
        +arm(sh,[p(108,144),p(90,67)],hand);
    }
    if (["facePull","pullover","standingCurl","cableCurl","overheadDB","landmine"].includes(id)) {
      const sh=[126,61], hip=[126,103], foot=[[111,125],[104,142],[117,142]], rearFoot=[[143,125],[150,142],[163,142]];
      let out=base(sh,hip,[126,44],[foot,rearFoot]), el, hand, anchor;
      switch (id) {
        case "facePull": el=[p(161,132),p(65,49)];hand=[p(190,147),p(63,49)];anchor=[218,48];break;
        case "pullover": el=[p(162,140),p(67,86)];hand=[p(188,151),p(64,112)];anchor=[218,25];break;
        case "cableCurl": el=[133,90];hand=[p(139,151),p(114,69)];anchor=[201,136];break;
        case "standingCurl": el=[132,90];hand=[p(136,151),p(116,69)];break;
        case "overheadDB": el=[141,30];hand=[p(118,141),p(43,14)];break;
        case "landmine":el=[p(142,154),p(82,49)];hand=[p(143,177),p(60,28)];anchor=[225,141];break;
      }
      if(anchor) {
        out+=path([anchor,hand],id==="landmine"?green:cable,id==="landmine"?4:2);
        if(id!=="landmine") out+=path([[anchor[0],20],[anchor[0],141]],muted,4);
      }
      return out+arm(sh,el,hand,!anchor)+ (anchor?dumbbell(hand,true):"");
    }
    if (["forwardLunge","assistedSplit","gobletBox","stepUp"].includes(id)) {
      const goblet=id==="gobletBox", step=id==="stepUp", assisted=id==="assistedSplit";
      const hip=[p(step?101:123,step?160:goblet?113:133),p(94,step?68:116)];
      const sh=[hip[0]+(goblet?11:3),hip[1]-44], frontFoot=[p(step?158:assisted?165:139,step?162:165),step?115:141];
      const frontK=[p(step?145:148,step?159:171),p(step?111:118,step?94:119)];
      const backFoot=[p(step?99:102,step?147:102),p(141,step?125:141)];
      let out=base(sh,hip,[sh[0],sh[1]-17],[[frontK,frontFoot,[frontFoot[0]+13,frontFoot[1]]],
        [[p(112,step?135:119),p(116,step?99:133)],backFoot,[backFoot[0]+10,backFoot[1]]]]);
      if(step) out+=path([[142,142],[142,118],[194,118],[194,142]],muted,6);
      if(goblet) out+=bench([75,119],[110,119]);
      if(assisted) out+=path([[193,47],[193,142]],muted,4);
      return out+(goblet?arm(sh,[sh[0]+15,sh[1]+20],[sh[0]+24,sh[1]+2])
        : assisted?arm(sh,[sh[0]+26,sh[1]+15],[193,73],false):arm(sh,[sh[0]+5,sh[1]+25],[sh[0]+7,sh[1]+48],!step));
    }
    if (["legCurl","legExtension","legPress"].includes(id)) {
      const press=id==="legPress", curl=id==="legCurl";
      const hip=press?[112,108]:[128,96], sh=press?[79,81]:[108,54];
      const k=press?[p(147,154),p(68,88)]:[159,99];
      const ankle=press?[p(172,203),p(91,72)]:[p(169,curl?143:204),p(100,curl?136:107)];
      const toe=[ankle[0]+11,ankle[1]-(press?7:2)];
      let out=bench(press?[69,84]:[102,59],press?[112,121]:[161,107])
        +base(sh,hip,[sh[0]-6,sh[1]-15],[[k,ankle,toe]])
        +limb(sh,[sh[0]+19,sh[1]+26],[hip[0]+13,hip[1]-6]);
      if(press) return out+path([[148,129],[220,66]],muted,3)+path([[ankle[0]+7,ankle[1]+7],[toe[0]+2,toe[1]-11]],green,7);
      return out+path([[159,103],ankle],muted,3)+path([[ankle[0]-4,ankle[1]+(curl?3:-3)],[ankle[0]+5,ankle[1]+(curl?3:-3)]],green,7);
    }
    if (["rdlBar","rdlSmith","rdlDB"].includes(id)) {
      const smith=id==="rdlSmith", hip=[p(128,101),p(90,95)], sh=[p(130,152),p(52,80)];
      const hand=[smith?153:p(143,162),p(92,126)];
      let out=base(sh,hip,[sh[0]+p(0,14),sh[1]-p(16,3)],[[[135,117],[134,141],[148,141]]])
        +arm(sh,[p(137,154),p(71,103)],hand,id==="rdlDB");
      if(smith) out=path([[153,28],[153,143],[184,143]],muted,3)+out;
      return out+(id==="rdlDB"?"":bar(hand));
    }
    // Frontal views (except rear fly, shown schematically from the front).
    const pulldown=id==="pulldown" || id==="neutralPull", rear=id==="rear"||id==="rearBench";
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
      if(id==="neutralPull") s+=path([[h[0],h[1]-4],[h[0],h[1]+4]],green,5)+path([[260-h[0],h[1]-4],[260-h[0],h[1]+4]],green,5);
    } else if(id==="shoulder"){
      e=[p(88,110),p(67,39)];h=[p(88,112),p(47,16)];
    } else {e=[104,89];h=[p(104,106),p(113,64)];}
    return s+arm(sh,e,h,load)+arm([149,shY],[260-e[0],e[1]],[260-h[0],h[1]],load);
  }

  document.addEventListener("click", event => {
    const opener = event.target.closest("[data-exercise-demo]");
    if (!opener) return;
    const previousDialog = document.getElementById("exercise-demo-dialog");
    if (previousDialog?.open) return;
    previousDialog?.remove();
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
    dialog.querySelector("h2").textContent=opener.dataset.exerciseDemo || label;
    cues.forEach(cue=>{const li=document.createElement("li");li.textContent=cue;dialog.querySelector("ol").append(li);});
    const svg=dialog.querySelector("svg"), toggle=dialog.querySelector("[data-toggle]");
    let running=!reduced, elapsed=0, previous=0, raf=0;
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
    dialog.addEventListener("close",()=>{cancelAnimationFrame(raf);dialog.remove();if(opener.isConnected && !document.getElementById("exercise-demo-dialog")?.open)opener.focus();},{once:true});
    document.body.append(dialog);draw();sync();dialog.showModal();
    if(running)raf=requestAnimationFrame(tick);
  });
})();
