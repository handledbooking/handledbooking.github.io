/* =====================================================================================
   CAR SEARCH: the list of cars and the "type and it guesses" matching for the car box.
   Each line is a make, its nicknames, then its models. Size code after each model sets
   the price size: C = car/coupe, S = SUV (minivans too), T = truck, V = van.
   Most popular first: earlier models win ties. Add a model by adding "Name:C" to its line.
   ===================================================================================== */
(function () {
  var DATA = [
    "Toyota|toyota|Camry:C,Corolla:C,RAV4:S,Tacoma:T,Tundra:T,Highlander:S,4Runner:S,Grand Highlander:S,Sienna:S,Prius:C,Corolla Cross:S,Sequoia:S,Land Cruiser:S,Avalon:C,Supra:C,GR86:C,Crown:C,Venza:S,C-HR:S,bZ4X:S,Yaris:C,FJ Cruiser:S,Matrix:C,Solara:C,Celica:C,MR2:C",
    "Ford|ford|F-150:T,F-250:T,F-350:T,Ranger:T,Maverick:T,Explorer:S,Escape:S,Bronco:S,Bronco Sport:S,Expedition:S,Edge:S,Mustang:C,Mustang Mach-E:S,F-150 Lightning:T,Transit:V,Transit Connect:V,EcoSport:S,Flex:S,Fusion:C,Focus:C,Fiesta:C,Taurus:C,Crown Victoria:C,Thunderbird:C,Excursion:S,E-Series:V,GT:C",
    "Chevrolet|chevy chevrolet chev|Silverado 1500:T,Silverado 2500HD:T,Silverado 3500HD:T,Colorado:T,Equinox:S,Tahoe:S,Suburban:S,Traverse:S,Trax:S,Trailblazer:S,Blazer:S,Malibu:C,Camaro:C,Corvette:C,Impala:C,Cruze:C,Spark:C,Sonic:C,Bolt:C,Avalanche:T,Express:V,Monte Carlo:C,Caprice:C,Chevelle:C,El Camino:T,Cutlass:C,S-10:T,Cobalt:C,HHR:S,Nova:C,Bel Air:C",
    "Honda|honda|Civic:C,Accord:C,CR-V:S,HR-V:S,Pilot:S,Odyssey:S,Passport:S,Ridgeline:T,Fit:C,Insight:C,Prologue:S,Element:S,S2000:C,Prelude:C",
    "Nissan|nissan|Altima:C,Rogue:S,Sentra:C,Pathfinder:S,Frontier:T,Titan:T,Murano:S,Kicks:S,Armada:S,Maxima:C,Versa:C,Leaf:C,Ariya:S,Juke:S,Xterra:S,Quest:S,350Z:C,370Z:C,Z:C,GT-R:C,NV200:V",
    "Jeep|jeep|Wrangler:S,Grand Cherokee:S,Cherokee:S,Compass:S,Gladiator:T,Renegade:S,Wagoneer:S,Grand Wagoneer:S,Liberty:S,Patriot:S,Commander:S",
    "Ram|ram dodge ram|1500:T,2500:T,3500:T,ProMaster:V,ProMaster City:V,Dakota:T",
    "GMC|gmc|Sierra 1500:T,Sierra 2500HD:T,Sierra 3500HD:T,Canyon:T,Yukon:S,Yukon XL:S,Acadia:S,Terrain:S,Hummer EV:T,Savana:V,Envoy:S,Jimmy:S",
    "Hyundai|hyundai|Elantra:C,Tucson:S,Santa Fe:S,Sonata:C,Palisade:S,Kona:S,Venue:S,Ioniq 5:S,Ioniq 6:C,Santa Cruz:T,Accent:C,Veloster:C,Genesis Coupe:C",
    "Kia|kia|Telluride:S,Sportage:S,Sorento:S,Forte:C,K5:C,Soul:C,Seltos:S,Carnival:S,EV6:S,EV9:S,Niro:S,Stinger:C,Optima:C,Rio:C,Sedona:S,Cadenza:C",
    "Dodge|dodge|Charger:C,Challenger:C,Durango:S,Hornet:S,Grand Caravan:S,Journey:S,Viper:C,Dart:C,Magnum:C,Neon:C,Caliber:C,Avenger:C,Nitro:S",
    "Tesla|tesla|Model 3:C,Model Y:S,Model S:C,Model X:S,Cybertruck:T,Roadster:C",
    "BMW|bmw bimmer beemer beamer|3 Series:C,5 Series:C,X3:S,X5:S,X1:S,X7:S,4 Series:C,7 Series:C,2 Series:C,8 Series:C,X2:S,X4:S,X6:S,M3:C,M4:C,M5:C,M2:C,iX:S,i4:C,i7:C,Z4:C,X5 M:S,X6 M:S,XM:S",
    "Mercedes-Benz|mercedes benz merc mb mercedes-benz|C-Class:C,E-Class:C,GLC:S,GLE:S,GLS:S,G-Class:S,S-Class:C,A-Class:C,CLA:C,GLA:S,GLB:S,CLS:C,AMG GT:C,SL:C,EQS:C,EQE:C,Maybach S-Class:C,Sprinter:V,Metris:V,G-Wagon:S",
    "Lexus|lexus|RX:S,NX:S,ES:C,IS:C,GX:S,LX:S,UX:S,TX:S,RZ:S,LS:C,LC:C,RC:C,GS:C",
    "Subaru|subaru|Outback:S,Forester:S,Crosstrek:S,Ascent:S,Impreza:C,WRX:C,Legacy:C,BRZ:C,Solterra:S,STI:C",
    "Mazda|mazda|CX-5:S,CX-50:S,CX-30:S,CX-90:S,Mazda3:C,MX-5 Miata:C,CX-9:S,Mazda6:C,CX-70:S,RX-8:C,RX-7:C",
    "Volkswagen|vw volkswagen volks|Jetta:C,Tiguan:S,Atlas:S,Atlas Cross Sport:S,Taos:S,Golf GTI:C,Golf R:C,ID.4:S,Passat:C,Arteon:C,Beetle:C,Golf:C,Touareg:S,ID. Buzz:V",
    "Audi|audi|Q5:S,A4:C,Q7:S,Q3:S,A6:C,Q8:S,A5:C,A3:C,e-tron GT:C,Q4 e-tron:S,A7:C,A8:C,S4:C,S5:C,RS 5:C,RS 6:C,RS 7:C,R8:C,TT:C,Q8 e-tron:S,SQ5:S",
    "Cadillac|cadillac caddy caddi|Escalade:S,Escalade ESV:S,XT5:S,XT4:S,XT6:S,CT5:C,CT4:C,Lyriq:S,CTS:C,ATS:C,DTS:C,Deville:C,SRX:S,Fleetwood:C,Eldorado:C,Seville:C",
    "Lincoln|lincoln|Navigator:S,Aviator:S,Nautilus:S,Corsair:S,MKZ:C,Continental:C,Town Car:C,MKX:S,MKC:S,Mark LT:T",
    "Acura|acura|MDX:S,RDX:S,Integra:C,TLX:C,ZDX:S,NSX:C,ILX:C,TL:C,TSX:C,RSX:C",
    "Infiniti|infiniti infinity|QX60:S,QX50:S,Q50:C,QX80:S,QX55:S,Q60:C,G35:C,G37:C,FX35:S,QX56:S,Q70:C",
    "Chrysler|chrysler|Pacifica:S,300:C,Voyager:S,Town & Country:S,200:C,PT Cruiser:C,Sebring:C,Crossfire:C",
    "Buick|buick|Enclave:S,Encore GX:S,Envision:S,Envista:S,Encore:S,LaCrosse:C,Regal:C,LeSabre:C,Grand National:C,Riviera:C,Park Avenue:C",
    "Genesis|genesis|GV70:S,GV80:S,G70:C,G80:C,G90:C,GV60:S",
    "Volvo|volvo|XC90:S,XC60:S,XC40:S,S60:C,S90:C,V60:C,V90:C,EX30:S,EX90:S,C40:S",
    "Land Rover|land rover landrover rover lr|Range Rover:S,Range Rover Sport:S,Range Rover Velar:S,Range Rover Evoque:S,Defender:S,Discovery:S,Discovery Sport:S,LR4:S",
    "Porsche|porsche|911:C,Cayenne:S,Macan:S,Panamera:C,Taycan:C,718 Cayman:C,718 Boxster:C,Cayenne Coupe:S",
    "Mitsubishi|mitsubishi mitsu|Outlander:S,Eclipse Cross:S,Outlander Sport:S,Mirage:C,Lancer:C,Lancer Evolution:C,Eclipse:C,Galant:C,Montero:S",
    "Mini|mini|Cooper:C,Countryman:S,Clubman:C,Cooper S:C,Paceman:C",
    "Jaguar|jaguar jag|F-Pace:S,E-Pace:S,I-Pace:S,F-Type:C,XF:C,XE:C,XJ:C,XK:C",
    "Alfa Romeo|alfa romeo alfa|Giulia:C,Stelvio:S,Tonale:S,4C:C",
    "Maserati|maserati|Ghibli:C,Levante:S,Grecale:S,Quattroporte:C,MC20:C,GranTurismo:C",
    "Bentley|bentley|Bentayga:S,Continental GT:C,Flying Spur:C,Mulsanne:C",
    "Rolls-Royce|rolls royce rolls-royce rolls rr|Cullinan:S,Ghost:C,Phantom:C,Wraith:C,Dawn:C,Spectre:C",
    "Lamborghini|lamborghini lambo|Urus:S,Huracan:C,Aventador:C,Revuelto:C,Gallardo:C,Murcielago:C",
    "Ferrari|ferrari|Roma:C,296 GTB:C,SF90:C,F8 Tributo:C,812 Superfast:C,Purosangue:S,488:C,458:C,Portofino:C,California:C",
    "McLaren|mclaren|720S:C,750S:C,Artura:C,570S:C,GT:C,600LT:C",
    "Aston Martin|aston martin aston|DBX:S,Vantage:C,DB11:C,DB12:C,DBS:C",
    "Rivian|rivian|R1T:T,R1S:S,R2:S",
    "Lucid|lucid|Air:C,Gravity:S",
    "Polestar|polestar|Polestar 2:C,Polestar 3:S,Polestar 4:S",
    "Pontiac|pontiac|Grand Prix:C,G6:C,Firebird:C,Trans Am:C,GTO:C,Bonneville:C,Grand Am:C,Vibe:C,Aztek:S,G8:C,Solstice:C",
    "Oldsmobile|oldsmobile olds|Cutlass Supreme:C,Delta 88:C,98:C,Alero:C,Intrigue:C,Bravada:S,442:C",
    "Hummer|hummer|H2:S,H3:S,H1:S",
    "Saturn|saturn|Vue:S,Ion:C,Aura:C,Outlook:S,Sky:C",
    "Scion|scion|tC:C,xB:C,FR-S:C,xD:C,iM:C",
    "Mercury|mercury|Grand Marquis:C,Mountaineer:S,Milan:C,Mariner:S,Cougar:C",
    "Fiat|fiat|500:C,500X:S,500L:C,124 Spider:C"
  ];
  var BODY = { C: "Car", S: "SUV", T: "Truck", V: "Van" };
  var LIST = [];

  function norm(s) { return String(s || "").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9.]+/g, " ").replace(/\./g, "").trim() }
  function tokens(s) { return norm(s).split(" ").filter(Boolean) }
  function compact(s) { return norm(s).replace(/ /g, "") }

  DATA.forEach(function (line, mi) {
    var p = line.split("|"), make = p[0], nick = tokens(p[1]);
    p[2].split(",").forEach(function (m, i) {
      var kv = m.split(":"), model = kv[0];
      var mt = tokens(model);
      LIST.push({
        make: make, model: model, body: BODY[kv[1]] || "Car",
        words: nick.concat(tokens(make), mt),
        compacts: [compact(model), compact(make + model)].concat(nick.map(function (n) { return n + compact(model) })),
        modelWords: mt.length, rank: LIST.length,
      });
    });
  });

  /* Edit distance, for forgiving typos ("camary" → camry). */
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] == b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }
  /* How well one typed word matches one word of a car: exact 3, start of it 2.5, typo 1.5 (or 1 for long words), else 0. */
  function wordScore(t, w) {
    if (t == w) return 3;
    if (w.indexOf(t) == 0) return 2.5;
    if (t.length >= 4) {
      var d = Math.min(lev(t, w), lev(t, w.slice(0, t.length)));
      if (d <= 1) return 1.5;
      if (t.length >= 7 && d <= 2) return 1;
    }
    return 0;
  }

  var YEAR = /\b(19[5-9]\d|20[0-3]\d)\b/;
  /* suggest("2021 ram", 6) → [{ label: "2021 Ram 1500", make, model, body, year }, ...] best first. */
  function suggest(query, limit) {
    var q = norm(query), ym = q.match(YEAR), year = ym ? ym[1] : "";
    if (year) q = q.replace(YEAR, " ").trim();
    var qt = tokens(q), qc = qt.join("");
    if (!qt.length) return [];
    var hits = [];
    LIST.forEach(function (v) {
      var total = 0, ok = true;
      // The whole query squashed together can match a squashed model name ("f150" → F-150).
      var whole = 0;
      v.compacts.forEach(function (c) { if (qc.length >= 2 && c.indexOf(qc) == 0) whole = Math.max(whole, c == qc ? 3 : 2.5) });
      // Words after the model ("RX 350", "Camry SE", "F-150 XLT") are usually a trim or engine size the list
      // doesn't have. Up to 2 such words are allowed, but only once a model word matched and the matched words
      // outnumber or equal them, so "toyota zzqx" or a stray number can't pull in random cars.
      var unmatched = 0, matched = 0, modelHit = false, firstModelWord = v.words.length - v.modelWords;
      qt.forEach(function (t) {
        var best = 0;
        v.words.forEach(function (w, wi) { var s = wordScore(t, w); if (s > best) best = s; if (s && wi >= firstModelWord) modelHit = true });
        v.compacts.forEach(function (c) {
          // Squashed forms are "<make or nickname><model>": it's a model hit only if the typed word reaches into the model part.
          if (t.length >= 2 && c.indexOf(t) == 0) { best = Math.max(best, 2.5); if (t.length > c.length - compact(v.model).length) modelHit = true }
          else if (c.length >= 2 && t.length > c.length && t.indexOf(c) == 0 && c == compact(v.model)) { best = Math.max(best, 2); modelHit = true } // "rx350" starts with "rx"
        });
        if (!best) unmatched++; else { matched++; total += best }
      });
      if (unmatched) ok = modelHit && unmatched <= 2 && matched >= unmatched;
      total -= 1.5 * unmatched;
      if (!ok && whole) { ok = true; total = whole * qt.length }
      if (!ok) return;
      // Fewer leftover words in the model name = closer match ("Range Rover" before "Range Rover Sport").
      hits.push({ v: v, score: total - 0.05 * v.modelWords - v.rank * 0.00001 });
    });
    hits.sort(function (a, b) { return b.score - a.score });
    return hits.slice(0, limit || 6).map(function (h) {
      var v = h.v;
      return { label: (year ? year + " " : "") + v.make + " " + v.model, make: v.make, model: v.model, body: v.body, year: year };
    });
  }

  globalThis.VehicleSearch = { suggest: suggest, count: function () { return LIST.length } };
})();
