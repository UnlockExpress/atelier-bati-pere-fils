/* Assistant de chat à scénarios : voir src/data/chatbot.ts. Aucune dépendance. */
(function () {
  var root = document.querySelector("[data-chatbot]");
  if (!root) return;
  var raw = root.querySelector("[data-chat-data]");
  var D;
  try { D = JSON.parse(raw.textContent); } catch (e) { return; }
  var nodes = D.nodes, cfg = D.cfg;
  var panel = root.querySelector(".chatbot-panel");
  var launcher = root.querySelector("[data-chat-open]");
  var log = root.querySelector("[data-chat-log]");
  var form = root.querySelector("[data-chat-form]");
  var input = form.querySelector("input");
  var trail = []; // résumé du parcours, envoyé avec la demande
  var started = false;
  root.hidden = false;

  function norm(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function scroll() { log.scrollTop = log.scrollHeight; }
  function bot(text) { var m = el("div", "chat-msg bot", text); log.appendChild(m); scroll(); return m; }
  function me(text) { log.appendChild(el("div", "chat-msg me", text)); scroll(); }
  function clearChoices() { log.querySelectorAll(".chat-choices, .chat-handoff").forEach(function (n) { n.remove(); }); }

  function open() {
    panel.hidden = false; launcher.setAttribute("aria-expanded", "true"); launcher.hidden = true;
    if (!started) { started = true; go("start"); }
    setTimeout(function () { input.focus(); }, 50);
  }
  function close() { panel.hidden = true; launcher.hidden = false; launcher.setAttribute("aria-expanded", "false"); launcher.focus(); }
  function reset() { log.textContent = ""; trail = []; go("start"); }

  function link(href, cls, label, icon) {
    var a = el("a", cls); a.href = href;
    if (icon) { var i = el("i", icon); i.setAttribute("aria-hidden", "true"); a.appendChild(i); a.appendChild(document.createTextNode(" ")); }
    a.appendChild(document.createTextNode(label)); return a;
  }

  function go(id) {
    var n = nodes[id] || nodes.inconnu;
    clearChoices();
    bot(n.text);
    if (n.items) {
      var ul = el("ul", "chat-items");
      n.items.forEach(function (it) {
        var li = el("li");
        var img = el("img"); img.src = it.image; img.alt = ""; img.width = 48; img.height = 29; img.loading = "lazy";
        li.appendChild(img); li.appendChild(el("span", "l", it.label)); li.appendChild(el("span", "p", it.price));
        ul.appendChild(li);
      });
      log.appendChild(ul);
    }
    if (n.options) {
      var box = el("div", "chat-choices");
      n.options.forEach(function (o) {
        var b = el("button", "chat-choice", o.label); b.type = "button";
        b.addEventListener("click", function () { me(o.label); trail.push(o.label.replace(/^[^\wÀ-ÿ]+/, "")); go(o.next); });
        box.appendChild(b);
      });
      log.appendChild(box);
    }
    if (n.end) handoff(n);
    scroll();
  }

  function summary(n) {
    return "Bonjour, " + (n.summary || "j'ai besoin d'aide") + (trail.length ? " (" + trail.join(" > ") + ")" : "") + ". Pouvez-vous me rappeler ?";
  }

  function handoff(n) {
    var box = el("div", "chat-handoff");
    var call = link("tel:" + cfg.telLien, "chat-btn primary", "Appeler " + cfg.tel, "fa-solid fa-phone");
    var wa = link(cfg.whatsapp + "?text=" + encodeURIComponent(summary(n)), "chat-btn wa", "WhatsApp", "fa-brands fa-whatsapp");
    wa.target = "_blank"; wa.rel = "noopener";
    var cb = el("button", "chat-btn " + (n.urgent ? "ghost" : "primary"), "Être rappelé"); cb.type = "button";
    cb.addEventListener("click", function () { callbackForm(n, box); });
    var order = n.urgent ? [call, wa, cb] : [cb, wa, call];
    order.forEach(function (x) { box.appendChild(x); });
    if (n.link) box.appendChild(link(n.link.href, "chat-more", n.link.label + " →"));
    var again = el("button", "chat-more", "↺ Autre question"); again.type = "button";
    again.addEventListener("click", reset); box.appendChild(again);
    log.appendChild(box);
  }

  function callbackForm(n, box) {
    if (box.querySelector(".chat-cb")) return;
    var f = el("form", "chat-cb");
    f.innerHTML =
      '<label>Prénom<input name="prenom" required autocomplete="given-name"></label>' +
      '<label>Téléphone<input name="tel" type="tel" required autocomplete="tel" inputmode="tel"></label>' +
      '<label>Adresse ou commune<input name="adresse" required autocomplete="street-address"></label>' +
      '<p class="chat-cb-note">' + cfg.rappelInfo + ' Vos données ne servent qu\'à vous recontacter.</p>' +
      '<button class="chat-btn primary" type="submit">Envoyer</button><p class="chat-cb-status" role="status"></p>';
    box.insertBefore(f, box.firstChild);
    f.querySelector("input").focus();
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = new FormData(f), status = f.querySelector(".chat-cb-status"), btn = f.querySelector("button");
      if (String(v.get("tel")).replace(/\D/g, "").length < 9) { status.textContent = "Numéro de téléphone invalide."; return; }
      if (!D.key) { status.textContent = "Envoi indisponible : appelez-nous au " + cfg.tel + "."; return; }
      btn.disabled = true; status.textContent = "Envoi…";
      var body = new FormData();
      body.append("access_key", D.key);
      body.append("subject", "Demande de rappel (assistant) – " + (n.summary || "contact"));
      body.append("from_name", "Assistant du site");
      body.append("name", v.get("prenom"));
      body.append("phone", v.get("tel"));
      body.append("adresse", v.get("adresse"));
      body.append("situation", summary(n));
      body.append("botcheck", "");
      fetch("https://api.web3forms.com/submit", { method: "POST", body: body, headers: { Accept: "application/json" } })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (j && j.success) { f.remove(); bot("Merci " + v.get("prenom") + ", votre demande est envoyée. " + cfg.rappelInfo); }
          else throw new Error("x");
        })
        .catch(function () { btn.disabled = false; status.textContent = "L'envoi a échoué. Appelez-nous au " + cfg.tel + " ou écrivez-nous sur WhatsApp."; });
    });
  }

  function guess(text) {
    var t = " " + norm(text) + " ";
    for (var i = 0; i < D.keywords.length; i++) {
      var k = D.keywords[i];
      for (var j = 0; j < k.mots.length; j++) if (t.indexOf(k.mots[j]) !== -1) return k.next;
    }
    return "inconnu";
  }

  launcher.addEventListener("click", open);
  root.querySelector("[data-chat-close]").addEventListener("click", close);
  root.querySelector("[data-chat-reset]").addEventListener("click", reset);
  panel.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value.trim(); if (!q) return;
    input.value = ""; me(q); trail.push(q.slice(0, 80)); go(guess(q));
  });
  // Les cartes d'annonce ou la bannière cookies peuvent s'afficher en premier : on n'ouvre jamais le chat automatiquement.
})();
