/* Simulateur de prix : vanilla JS. Les prix viennent de #sim-data (généré depuis pricing.ts). */
(function () {
  var root = document.getElementById("simulateur"); if (!root) return;
  var app = root.querySelector(".sim-app"), D = JSON.parse(document.getElementById("sim-data").textContent);
  var key = root.dataset.key, tel = root.dataset.tel, telLien = root.dataset.tellien, wa = root.dataset.wa;
  var st = { sit: null, opt: null, when: "jour" };
  function fmt(n) { return new Intl.NumberFormat("fr-FR").format(n); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function steps() { return st.sit && st.sit.noTime ? 2 : 3; }
  function head(n, title) {
    var h = el("div", "sim-head");
    h.innerHTML = '<p class="sim-step">Étape ' + n + " sur " + (n === "✓" ? "" : "") + "</p><h2>" + title + "</h2>";
    return h;
  }
  function top(n, total, title, back) {
    var h = el("div", "sim-head");
    h.innerHTML = '<p class="sim-step">Étape ' + n + " sur " + total + '</p><div class="sim-bar"><span style="width:' + Math.round((n / total) * 100) + '%"></span></div><h2>' + title + "</h2>";
    if (back) { var b = el("button", "sim-back", "← Retour"); b.type = "button"; b.addEventListener("click", back); h.insertBefore(b, h.firstChild); }
    return h;
  }
  function show(node) { app.innerHTML = ""; app.appendChild(node); var h = node.querySelector("h2"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); } }
  function choices(list, onPick) {
    var g = el("div", "sim-grid");
    list.forEach(function (c) {
      var b = el("button", "sim-card", (c.icon ? '<span class="sim-ico" aria-hidden="true">' + c.icon + "</span>" : "") + "<strong>" + esc(c.label) + "</strong>" + (c.hint ? "<small>" + esc(c.hint) + "</small>" : ""));
      b.type = "button"; b.addEventListener("click", function () { onPick(c); }); g.appendChild(b);
    });
    return g;
  }
  function step1() {
    var w = el("div"); w.appendChild(top(1, 3, "Quelle est votre situation ?"));
    w.appendChild(choices(D.situations, function (s) { st.sit = s; st.opt = null; if (s.options) step1b(); else (s.noTime ? result() : step2()); }));
    show(w);
  }
  function step1b() {
    var s = st.sit, w = el("div"); w.appendChild(top(1, steps(), s.question, step1));
    w.appendChild(choices(s.options, function (o) { st.opt = o; s.noTime ? result() : step2(); }));
    show(w);
  }
  function step2() {
    var w = el("div"); w.appendChild(top(2, 3, "Quand avez-vous besoin de nous ?", function () { st.sit.options ? step1b() : step1(); }));
    w.appendChild(choices([
      { id: "jour", icon: "☀️", label: "En journée", hint: "Du lundi au samedi, " + D.dayHours },
      { id: "nuit", icon: "🌙", label: "Nuit, week-end ou jour férié", hint: "Majoration de " + D.surcharge + " %" },
    ], function (c) { st.when = c.id; result(); }));
    show(w);
  }
  function priceId() { return st.sit.price || (st.opt && st.opt.price); }
  function estimation() {
    if (st.opt && st.opt.fixedFrom != null) return { text: "à partir de " + fmt(st.opt.fixedFrom) + " €", label: st.opt.label, from: true };
    var p = D.prices[priceId()], r = st.when === "nuit" ? p.night : p.day;
    return { text: "entre " + fmt(r[0]) + " et " + fmt(r[1]) + " €", label: p.label, from: false };
  }
  function result() {
    var e = estimation(), total = steps(), w = el("div");
    w.appendChild(top(total, total, "Votre estimation", function () { st.sit.noTime ? step1b() : step2(); }));
    var box = el("div", "sim-result");
    box.innerHTML = '<p class="sim-label">' + esc(st.sit.label) + (st.opt ? " · " + esc(st.opt.label) : "") + (st.sit.noTime ? "" : " · " + (st.when === "nuit" ? "nuit / week-end" : "en journée")) +
      '</p><p class="sim-price">' + esc(e.text) + ' <span>TTC</span></p>' +
      "<p class=\"sim-note\">" + (e.from ? "Tarif « à partir de » : le prix exact dépend du modèle et vous est annoncé avant la copie." : "Déplacement et main-d'œuvre compris. Le prix exact dépend du matériel et vous est annoncé avant l'intervention.") + "</p>";
    w.appendChild(box);
    var act = el("div", "sim-actions");
    var send = el("button", "sim-btn primary", "Envoyer ma demande"); send.type = "button"; send.addEventListener("click", form);
    var call = el("a", "sim-btn", "Appeler " + esc(tel)); call.href = "tel:" + telLien;
    var again = el("button", "sim-btn ghost", "Refaire une simulation"); again.type = "button"; again.addEventListener("click", function () { st = { sit: null, opt: null, when: "jour" }; step1(); });
    [send, call, again].forEach(function (x) { act.appendChild(x); }); w.appendChild(act);
    show(w);
  }
  function summaryText() {
    var e = estimation();
    return "Simulateur : " + st.sit.label + (st.opt ? " / " + st.opt.label : "") + (st.sit.noTime ? "" : " / " + (st.when === "nuit" ? "nuit-week-end" : "journée")) + " → estimation " + e.text + " TTC (non contractuelle)";
  }
  function form() {
    var w = el("div"); w.appendChild(top(steps(), steps(), "Envoyer ma demande", result));
    var f = el("form", "sim-form");
    f.innerHTML = '<p class="sim-recap">' + esc(summaryText()) + "</p>" +
      '<label>Prénom<input name="prenom" required autocomplete="given-name"></label>' +
      '<label>Téléphone<input name="tel" type="tel" required autocomplete="tel" inputmode="tel"></label>' +
      '<label>Adresse ou commune<input name="adresse" required autocomplete="street-address"></label>' +
      '<label>Précisions (facultatif)<textarea name="message" rows="3" placeholder="Type de porte, étage, accès, urgence…"></textarea></label>' +
      '<label class="sim-consent"><input type="checkbox" name="consent" required> <span>J\'accepte que ces informations soient utilisées pour traiter ma demande (<a href="/pages/confidentialite">confidentialité</a>).</span></label>' +
      '<button class="sim-btn primary" type="submit">Envoyer</button><p class="sim-status" role="status"></p>';
    w.appendChild(f); show(w);
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var v = new FormData(f), status = f.querySelector(".sim-status"), btn = f.querySelector("button");
      if (String(v.get("tel")).replace(/\D/g, "").length < 9) { status.textContent = "Numéro de téléphone invalide."; return; }
      if (!key) { status.textContent = "Envoi indisponible : appelez-nous au " + tel + "."; return; }
      btn.disabled = true; btn.textContent = "Envoi en cours…"; status.textContent = "";
      var body = new FormData();
      body.append("access_key", key); body.append("subject", "Demande via le simulateur de prix"); body.append("from_name", "Simulateur du site");
      body.append("name", v.get("prenom")); body.append("phone", v.get("tel")); body.append("adresse", v.get("adresse"));
      body.append("simulation", summaryText()); body.append("message", v.get("message") || ""); body.append("botcheck", "");
      fetch("https://api.web3forms.com/submit", { method: "POST", body: body, headers: { Accept: "application/json" } })
        .then(function (r) { return r.json(); })
        .then(function (a) { if (!a || !a.success) throw new Error("x"); done(String(v.get("prenom"))); })
        .catch(function () { btn.disabled = false; btn.textContent = "Envoyer"; status.textContent = "L'envoi a échoué. Appelez-nous au " + tel + " ou écrivez-nous sur WhatsApp."; });
    });
  }
  function done(prenom) {
    var w = el("div", "sim-done");
    w.innerHTML = "<h2>Merci " + esc(prenom) + ", votre demande est envoyée ✅</h2><p>Nous vous rappelons rapidement. En urgence, appelez-nous : <a href=\"tel:" + telLien + "\">" + esc(tel) + "</a>.</p><p>Une photo de la serrure ou de la porte accélère le devis :</p>";
    var ph = el("a", "sim-btn wa", "Envoyer la photo sur WhatsApp"); ph.href = wa + "?text=" + encodeURIComponent("Bonjour, voici une photo pour ma demande (" + summaryText() + ")."); ph.target = "_blank"; ph.rel = "noopener";
    w.appendChild(ph); show(w);
  }
  step1();
})();
