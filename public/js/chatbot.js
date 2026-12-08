/* Assistant à scénarios + saisie libre (sans IA). Base de connaissances : /chatbot-data.json (src/data/chatbot.ts). */
(function () {
  var root = document.querySelector("[data-chatbot]");
  if (!root) return;
  var panel = root.querySelector(".chatbot-panel");
  var launcher = root.querySelector("[data-chat-open]");
  var log = root.querySelector("[data-chat-log]");
  var live = root.querySelector("[data-chat-live]");
  var form = root.querySelector("[data-chat-form]");
  var input = form.querySelector("input");
  var TEL = root.dataset.tel, TELLIEN = root.dataset.telLien;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var D = null, dataPromise = null;
  var token = 0, skip = false, started = false, awaiting = null, trail = [];
  root.hidden = false;

  /* ───────── utilitaires ───────── */
  function norm(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  /* Défilement « début de réponse » : on garde en haut de la zone le début du message en cours
     (la question de l'utilisateur, sinon la 1re bulle du bot) ; on ne descend jamais plus bas que ça. */
  var anchor = null, pendingMe = false;
  var coarse = window.matchMedia && matchMedia("(pointer: coarse)").matches;
  function bottom() {
    if (!anchor || !anchor.isConnected) { log.scrollTop = log.scrollHeight; return; }
    var d = anchor.getBoundingClientRect().top - log.getBoundingClientRect().top - 8;
    if (d > 0) log.scrollTop += d;
  }
  function wait(ms, t) {
    return new Promise(function (res) { setTimeout(res, (reduce || skip) ? Math.min(ms, 60) : ms); }).then(function () { return t === token; });
  }
  function load() {
    if (!dataPromise) dataPromise = fetch("/chatbot-data.json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { D = j; return j; });
    return dataPromise;
  }

  /* ───────── bulles, saisie progressive ───────── */
  function dots(label) {
    var d = el("div", "chat-msg bot typing");
    d.setAttribute("aria-hidden", "true");
    if (label) { d.appendChild(el("span", "tlabel", label)); }
    for (var i = 0; i < 3; i++) d.appendChild(el("span", "dot"));
    if (!anchor) anchor = d;
    log.appendChild(d); bottom(); return d;
  }
  function typeInto(node, text, t) {
    return new Promise(function (res) {
      if (reduce) { node.textContent = text; return res(); }
      var n = text.length, dur = Math.min(2800, Math.max(500, n * 24)), start = performance.now();
      node.classList.add("is-typing");
      function frame(now) {
        if (t !== token || skip) { node.textContent = text; node.classList.remove("is-typing"); return res(); }
        var k = Math.min(n, Math.floor(((now - start) / dur) * n));
        while (k < n && k > 0 && text.charAt(k) !== " " && text.charAt(k - 1) !== " " && k - Math.floor(((now - start) / dur) * n) < 6) k++; // finit le mot
        node.textContent = text.slice(0, k); bottom();
        if (k >= n) { node.classList.remove("is-typing"); return res(); }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }
  function botSay(text, t) {
    var d = dots();
    var delay = 380 + Math.min(1000, text.length * 6);
    return wait(delay, t).then(function (ok) {
      if (!ok) { d.remove(); return false; }
      var b = el("div", "chat-msg bot"); log.replaceChild(b, d); if (anchor === d) anchor = b;
      return typeInto(b, text, t).then(function () { live.textContent = text; return t === token; });
    });
  }
  function me(text) { var m = el("div", "chat-msg me", text); log.appendChild(m); anchor = m; pendingMe = true; bottom(); }
  function clearChoices() { log.querySelectorAll(".chat-choices, .chat-handoff, .chat-links").forEach(function (n) { n.remove(); }); }
  function fadeIn(nodes) { nodes.forEach(function (n, i) { n.style.setProperty("--i", i); }); }

  function link(href, cls, label, icon) {
    var a = el("a", cls); a.href = href;
    if (icon) { var i = el("i", icon); i.setAttribute("aria-hidden", "true"); a.appendChild(i); a.appendChild(document.createTextNode(" ")); }
    a.appendChild(document.createTextNode(label)); return a;
  }

  /* ───────── parcours ───────── */
  function toLines(n) { return Array.isArray(n.say) ? n.say : [n.say]; }

  function run(nodeOrId) {
    var t = ++token; skip = false; clearChoices();
    if (!pendingMe) anchor = null; pendingMe = false;
    return ensure().then(function (ok) {
      if (t !== token) return;
      var n = typeof nodeOrId === "string" ? (D && D.nodes[nodeOrId]) || (D && D.nodes.inconnu) : nodeOrId;
      if (!ok || !n) { return fallbackDown(t); }
      var lines = toLines(n), chain = Promise.resolve(true);
      lines.forEach(function (l) { chain = chain.then(function (ok2) { return ok2 ? botSay(l, t) : false; }); });
      return chain.then(function (ok2) {
        if (!ok2 || t !== token) return;
        if (n.items) renderItems(n.items);
        if (n.links) renderLinks(n.links);
        return wait(120, t).then(function (ok3) {
          if (!ok3) return;
          if (n.options) renderChoices(n.options, false);
          else if (n.end) handoff(n);
          else if (!n.ask) renderChoices([{ label: "↺ Menu principal", next: "start" }], false);
          if (n.ask) { awaiting = n.ask; input.placeholder = "Votre commune ou code postal…"; if (!coarse) input.focus(); }
          else { awaiting = null; input.placeholder = "Décrivez votre problème…"; }
          bottom();
        });
      });
    });
  }
  function ensure() { return load().then(function () { return true; }, function () { return false; }); }
  function fallbackDown(t) {
    var n = { say: "Je n'arrive pas à charger mes réponses. Appelez-nous, c'est le plus simple : " + TEL + ".", end: true, urgent: true, summary: "Assistant indisponible" };
    D = D || { cfg: { tel: TEL, telLien: TELLIEN, whatsapp: "", rappelInfo: "" }, nodes: {}, key: "" };
    return botSay(n.say, t).then(function () { var b = el("div", "chat-handoff"); b.appendChild(link("tel:" + TELLIEN, "chat-btn primary", "Appeler " + TEL, "fa-solid fa-phone")); log.appendChild(b); bottom(); });
  }

  function renderItems(items) {
    var ul = el("ul", "chat-items");
    items.forEach(function (it) {
      var li = el("li"), img = el("img");
      img.src = it.image; img.alt = ""; img.width = 48; img.height = 29; img.loading = "lazy";
      li.appendChild(img); li.appendChild(el("span", "l", it.label)); li.appendChild(el("span", "p", it.price)); ul.appendChild(li);
    });
    log.appendChild(ul); fadeIn([].slice.call(ul.children)); bottom();
  }
  function renderLinks(links) {
    var box = el("div", "chat-links");
    links.forEach(function (l) { box.appendChild(link(l.href, "chat-chip", l.label + " →")); });
    log.appendChild(box); fadeIn([].slice.call(box.children));
  }
  function renderChoices(options) {
    var box = el("div", "chat-choices");
    options.forEach(function (o) {
      var b = el("button", "chat-choice", o.label); b.type = "button";
      b.addEventListener("click", function () { me(o.label); if (o.next !== "start") trail.push(o.label.replace(/^[^\wÀ-ÿ]+/, "")); else trail = []; run(o.next); });
      box.appendChild(b);
    });
    log.appendChild(box); fadeIn([].slice.call(box.children));
  }

  function summary(n) {
    return "Bonjour, " + (n.summary || "j'ai besoin d'aide") + (trail.length ? " (" + trail.slice(-4).join(" > ") + ")" : "") + ". Pouvez-vous me rappeler ?";
  }
  function handoff(n) {
    var cfg = D.cfg, box = el("div", "chat-handoff");
    var call = link("tel:" + cfg.telLien, "chat-btn primary", "Appeler " + cfg.tel, "fa-solid fa-phone");
    var wa = link(cfg.whatsapp + "?text=" + encodeURIComponent(summary(n)), "chat-btn wa", "WhatsApp", "fa-brands fa-whatsapp");
    wa.target = "_blank"; wa.rel = "noopener";
    var cb = el("button", "chat-btn " + (n.urgent ? "ghost" : "primary"), "Être rappelé"); cb.type = "button";
    cb.addEventListener("click", function () { callbackForm(n, box); });
    (n.urgent ? [call, wa, cb] : [cb, wa, call]).forEach(function (x) { box.appendChild(x); });
    var again = el("button", "chat-more", "↺ Autre question"); again.type = "button";
    again.addEventListener("click", function () { me("Autre question"); trail = []; run("start"); });
    box.appendChild(again);
    log.appendChild(box); fadeIn([].slice.call(box.children)); bottom();
  }
  function callbackForm(n, box) {
    if (box.querySelector(".chat-cb")) return;
    var cfg = D.cfg, f = el("form", "chat-cb");
    f.innerHTML =
      '<label>Prénom<input name="prenom" required autocomplete="given-name"></label>' +
      '<label>Téléphone<input name="tel" type="tel" required autocomplete="tel" inputmode="tel"></label>' +
      '<label>Adresse ou commune<input name="adresse" required autocomplete="street-address"></label>' +
      '<p class="chat-cb-note">' + cfg.rappelInfo + " Vos données ne servent qu'à vous recontacter.</p>" +
      '<button class="chat-btn primary" type="submit">Envoyer</button><p class="chat-cb-status" role="status"></p>';
    box.insertBefore(f, box.firstChild); f.querySelector("input").focus();
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = new FormData(f), status = f.querySelector(".chat-cb-status"), btn = f.querySelector("button");
      if (String(v.get("tel")).replace(/\D/g, "").length < 9) { status.textContent = "Numéro de téléphone invalide."; return; }
      if (!D.key) { status.textContent = "Envoi indisponible : appelez-nous au " + cfg.tel + "."; return; }
      btn.disabled = true; status.textContent = ""; btn.classList.add("is-loading"); btn.textContent = "Envoi en cours…";
      var body = new FormData();
      body.append("access_key", D.key); body.append("subject", "Demande de rappel (assistant) – " + (n.summary || "contact"));
      body.append("from_name", "Assistant du site"); body.append("name", v.get("prenom")); body.append("phone", v.get("tel"));
      body.append("adresse", v.get("adresse")); body.append("situation", summary(n)); body.append("botcheck", "");
      var minWait = new Promise(function (r) { setTimeout(r, reduce ? 0 : 900); });
      Promise.all([fetch("https://api.web3forms.com/submit", { method: "POST", body: body, headers: { Accept: "application/json" } }).then(function (r) { return r.json(); }), minWait])
        .then(function (a) {
          if (!a[0] || !a[0].success) throw new Error("x");
          f.remove(); var t = ++token; skip = false;
          botSay("Merci " + v.get("prenom") + ", votre demande est envoyée ✅", t).then(function (ok) { return ok && botSay(cfg.rappelInfo, t); }).then(function (ok) {
            if (!ok) return;
            var ph = link(cfg.whatsapp + "?text=" + encodeURIComponent("Bonjour, voici une photo de ma serrure / porte (demande de rappel de " + v.get("prenom") + ")."), "chat-btn wa", "Envoyer une photo sur WhatsApp", "fa-brands fa-whatsapp");
            ph.target = "_blank"; ph.rel = "noopener";
            var pb = el("div", "chat-handoff"); pb.appendChild(ph); log.appendChild(pb); fadeIn([ph]); bottom();
          });
        })
        .catch(function () { btn.disabled = false; btn.classList.remove("is-loading"); btn.textContent = "Envoyer"; status.textContent = "L'envoi a échoué. Appelez-nous au " + cfg.tel + " ou écrivez-nous sur WhatsApp."; });
    });
  }

  /* ───────── question non comprise : signalement facultatif (aucune donnée personnelle) ───────── */
  function addReport(q) {
    if (!D || !D.key || log.querySelector(".chat-report[data-q=\"" + token + "\"]")) return;
    var box = el("div", "chat-report"); box.setAttribute("data-q", String(token));
    box.innerHTML = '<p>Cette question n\'a pas de réponse prête. Voulez-vous la transmettre à l\'équipe pour améliorer l\'assistant ? Seul le texte de votre question est envoyé : ni nom, ni numéro.</p>';
    var yes = el("button", "chat-btn ghost", "Oui, transmettre ma question"); yes.type = "button";
    yes.addEventListener("click", function () {
      yes.disabled = true; yes.textContent = "Envoi…";
      var body = new FormData();
      body.append("access_key", D.key); body.append("subject", "Assistant : question non comprise"); body.append("from_name", "Assistant du site");
      body.append("question", q.slice(0, 300)); body.append("page", location.pathname); body.append("parcours", trail.slice(-4).join(" > ")); body.append("botcheck", "");
      fetch("https://api.web3forms.com/submit", { method: "POST", body: body, headers: { Accept: "application/json" } })
        .then(function (r) { return r.json(); })
        .then(function (a) { if (!a || !a.success) throw new Error("x"); box.innerHTML = "<p>Merci, votre question a été transmise ✅</p>"; })
        .catch(function () { yes.disabled = false; yes.textContent = "Oui, transmettre ma question"; });
    });
    box.appendChild(yes); log.appendChild(box); fadeIn([box]); bottom();
  }

  /* ───────── saisie libre ───────── */
  var STOP = " le la les un une des du de d l et ou a au aux en dans sur pour par avec sans je j ai jai suis est ce c qui que quoi mon ma mes me moi vous votre vos y il elle on ne pas plus se sa son ses ca cest comment quel quelle quelles quels ";
  function intentScores(t) {
    var padded = " " + t + " ", best = {};
    D.intents.forEach(function (it) {
      var s = 0;
      it.mots.forEach(function (m) { if (padded.indexOf(" " + m) !== -1) s += m.indexOf(" ") !== -1 ? 2 : 1; });
      if (s) { s *= it.w || 1; if (!best[it.next] || best[it.next] < s) best[it.next] = s; }
    });
    return Object.keys(best).map(function (k) { return { next: k, s: best[k] }; }).sort(function (a, b) { return b.s - a.s; });
  }
  function zoneMatch(t) {
    var padded = " " + t + " ";
    var m = padded.match(/ (75|77|78|91|92|93|94|95|60|02|10|27|28|45|51|89)(\d{3}) /);
    if (m) {
      var cp = m[1] + m[2], z = D.zones.filter(function (x) { return !x.d && x.p.indexOf(cp) !== -1; })[0];
      if (!z && m[1] === "75") z = D.zones.filter(function (x) { return x.s === "paris-" + parseInt(m[2], 10); })[0];
      if (!z) z = D.zones.filter(function (x) { return x.d && x.s.slice(-2) === m[1]; })[0] || D.zones.filter(function (x) { return m[1] === "75" && x.s === "paris"; })[0];
      if (z) return z;
      var cd = (D.confirm || []).filter(function (x) { return x.c === m[1]; })[0];
      if (cd) return { confirm: cd.n, code: cd.c };
      return { unknown: cp };
    }
    var pm = padded.match(/ paris (\d{1,2})( ?(e|eme|er))? /);
    if (pm) { var pz = D.zones.filter(function (x) { return x.s === "paris-" + parseInt(pm[1], 10); })[0]; if (pz) return pz; return { unknown: "Paris " + pm[1] }; }
    var best = null;
    D.zones.forEach(function (z) {
      var n = " " + norm(z.n) + " ";
      if (padded.indexOf(n) !== -1 && (!best || n.length > best.len)) best = { z: z, len: n.length };
    });
    if (best) return best.z;
    var cf = null;
    (D.confirm || []).forEach(function (d) {
      d.v.forEach(function (v) {
        var n = " " + norm(v) + " ";
        if (padded.indexOf(n) !== -1 && (!cf || n.length > cf.len)) cf = { len: n.length, r: { confirm: v, dep: d.n, code: d.c } };
      });
    });
    return cf ? cf.r : null;
  }
  function lexMatch(t, strict) {
    var padded = " " + t + " ", best = null;
    (D.lexique || []).forEach(function (e) {
      var base = norm(e.t.replace(/\(.*?\)/g, ""));
      if (base.length < 3) return;
      if (padded.indexOf(" " + base + " ") !== -1 && (!best || base.length > best.len)) best = { e: e, len: base.length };
    });
    return best ? best.e : null;
  }
  function pageSearch(t) {
    var toks = t.split(" ").filter(function (w) { return w.length > 2 && STOP.indexOf(" " + w + " ") === -1; });
    if (!toks.length) return [];
    var res = D.pages.map(function (p) {
      var s = 0; toks.forEach(function (w) { var st = w.length > 5 ? w.slice(0, 5) : w; if (p.k.indexOf(st) !== -1) s++; });
      return { p: p, s: s };
    }).filter(function (x) { return x.s >= (toks.length > 1 ? 2 : 1); }).sort(function (a, b) { return b.s - a.s; });
    return res.slice(0, 3).map(function (x) { return x.p; });
  }

  function handleText(q) {
    me(q); trail.push(q.slice(0, 60));
    var t0 = ++token; skip = false; clearChoices();
    var status = null;
    return ensure().then(function (ok) {
      if (t0 !== token) return;
      if (!ok) return fallbackDown(t0);
      status = dots("Je cherche");
      return wait(650 + Math.min(500, q.length * 8), t0);
    }).then(function (ok) {
      if (status) { status.remove(); status = null; }
      if (!ok || !D) return;
      var t = norm(q), mode = awaiting; awaiting = null;
      var zm = zoneMatch(t), sc = intentScores(t), top = sc[0];
      // 1. commune / code postal
      if (zm && (mode === "zone" || !top || top.s < 2.5 || /interven|zone|ville|commune|secteur|couvr|habite|suis a|suis au|suis en/.test(t))) return run(zoneNode(zm, q));
      if (mode === "zone") return run({ say: ["Je n'ai pas reconnu de commune. Essayez avec le nom de la ville ou le code postal.", "Vous pouvez aussi consulter la liste complète."], links: [{ label: "Toutes les zones", href: "/pages/intervention" }], options: [{ label: "Réessayer", next: "zone-ask" }, { label: "↺ Menu principal", next: "start" }] });
      // 2. définition
      var lx = lexMatch(t);
      if (lx && (/cest quoi|c est quoi|definition|signifie|veut dire|qu est ce|expliqu|difference/.test(t) || !top)) return run(lexNode(lx));
      // 3. sujets connus
      if (top && top.s >= 1) {
        var second = sc[1];
        if (second && second.s >= top.s * 0.85 && top.next !== "humain" && second.next !== "humain") {
          return run({ say: "Je peux vous aider sur plusieurs sujets. Lequel vous concerne ?", options: [top, second].map(function (x) { return { label: labelOf(x.next), next: x.next }; }).concat([{ label: "↺ Menu principal", next: "start" }]) });
        }
        return run(top.next);
      }
      // 4. recherche dans le site
      var found = pageSearch(t);
      if (found.length) return run({ say: ["Je n'ai pas de réponse toute prête, mais ces pages peuvent vous aider :"], links: found.map(function (p) { return { label: p.t, href: p.h }; }), options: [{ label: "Parler à quelqu'un", next: "humain" }, { label: "↺ Menu principal", next: "start" }] }).then(function () { addReport(q); });
      return run("inconnu").then(function () { addReport(q); });
    });
  }
  function labelOf(id) { return (D.labels && D.labels[id]) || "Voir ce sujet"; }
  function zoneNode(zm, q) {
    var cfg = D.cfg;
    if (zm.confirm) return { say: ["« " + zm.confirm + " » fait partie de nos destinations à confirmer" + (zm.dep ? " (" + zm.dep + ", " + zm.code + ")" : "") + " : nous n'avons pas de page dédiée, mais nous pouvons nous y déplacer sur demande.", "Appelez-nous : nous confirmons ensemble la disponibilité, le délai et le prix avant tout déplacement."], links: [{ label: "Voir les destinations", href: "/pages/intervention" }], end: true, urgent: true, summary: "Destination à confirmer : " + zm.confirm };
    if (zm.unknown || !zm.n) return { say: ["Je ne trouve pas « " + (zm.unknown || q) + " » dans notre liste de pages, mais nous intervenons dans toute l'Île-de-France.", "Appelez-nous pour confirmer la disponibilité à votre adresse."], links: [{ label: "Toutes les zones", href: "/pages/intervention" }], end: true, urgent: true, summary: "Vérifier une commune : " + (zm.unknown || q) };
    var intro = zm.d ? "Oui, nous couvrons " + zm.n + "." : "Oui, nous intervenons à " + zm.n + ".";
    return { say: [intro, zm.f ? "Cette zone est plus éloignée de notre atelier : le délai d'arrivée vous est indiqué dès l'appel, avant tout déplacement." : "En urgence, l'arrivée est généralement de " + cfg.arrivee + ", selon la circulation et le nombre de demandes en cours."], links: [{ label: "Page " + zm.n, href: "/zones/" + zm.s }], options: [{ label: "🚨 J'ai une urgence", next: "urgence" }, { label: "💶 Prix et devis", next: "prix" }, { label: "↺ Menu principal", next: "start" }] };
  }
  function lexNode(e) {
    return { say: [e.t + " : " + e.d], links: [{ label: "Lexique : " + e.t, href: "/pages/lexique#" + e.id }], options: [{ label: "Un autre terme ?", next: "lexique-ask" }, { label: "↺ Menu principal", next: "start" }] };
  }

  /* ───────── mobile : le panneau suit la zone réellement visible (clavier ouvert) ───────── */
  var vv = window.visualViewport, small = window.matchMedia && matchMedia("(max-width: 480px)");
  function fitViewport() {
    if (!vv || !small || !small.matches || panel.hidden) return;
    if (vv.height > window.innerHeight * 0.85) { unfit(); return; } // pas de clavier : mise en page normale
    root.style.top = vv.offsetTop + 6 + "px"; root.style.bottom = "auto";
    panel.style.height = Math.max(240, vv.height - 12) + "px";
  }
  function unfit() { root.style.top = ""; root.style.bottom = ""; panel.style.height = ""; }
  if (vv) { vv.addEventListener("resize", fitViewport); vv.addEventListener("scroll", fitViewport); }
  input.addEventListener("focus", function () { setTimeout(fitViewport, 250); });

  /* ───────── ouverture / fermeture ───────── */
  function open() {
    panel.hidden = false; launcher.setAttribute("aria-expanded", "true"); launcher.hidden = true; document.body.classList.add("chat-open");
    load().catch(function () {}); // préchargement
    if (!started) { started = true; run("start"); }
    if (!coarse) setTimeout(function () { input.focus(); }, 60); // mobile : pas de clavier à l'ouverture
    fitViewport(); log.scrollTop = 0;
  }
  function close() { token++; unfit(); document.body.classList.remove("chat-open"); panel.hidden = true; launcher.hidden = false; launcher.setAttribute("aria-expanded", "false"); launcher.focus(); }
  function reset() { token++; log.textContent = ""; trail = []; anchor = null; pendingMe = false; awaiting = null; run("start"); }

  launcher.addEventListener("click", open);
  root.querySelector("[data-chat-close]").addEventListener("click", close);
  root.querySelector("[data-chat-reset]").addEventListener("click", reset);
  panel.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  log.addEventListener("click", function (e) { if (!e.target.closest("button, a, input")) skip = true; }); // clic sur une bulle : affichage immédiat
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value.trim(); if (!q) return;
    input.value = ""; handleText(q);
  });
  // Ajoute le terme « lexique-ask » côté client (invite de saisie) sans toucher aux données.
  var _run = run;
  run = function (n) {
    if (n === "lexique-ask") { return _run({ say: "Quel terme voulez-vous comprendre ? (ex. « cylindre », « A2P », « multipoints »)" }); }
    return _run(n);
  };
})();
