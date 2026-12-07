(function () {
  var root = document.getElementById("demande-avis"); if (!root) return;
  var lien = root.dataset.lien, tpl = root.dataset.msg;
  var $ = function (id) { return document.getElementById(id); };
  function intl(raw) {
    var d = String(raw).replace(/\D/g, "");
    if (d.indexOf("33") === 0) return d;
    if (d.charAt(0) === "0") return "33" + d.slice(1);
    return d;
  }
  function message() {
    var p = $("da-prenom").value.trim();
    return tpl.replace("Bonjour {prenom}", p ? "Bonjour " + p : "Bonjour").replace("{lien}", lien);
  }
  function refresh() {
    var m = message(), n = intl($("da-tel").value), ok = n.length >= 11;
    $("da-preview").textContent = m;
    $("da-sms").href = ok ? "sms:+" + n + "?&body=" + encodeURIComponent(m) : "#";
    $("da-wa").href = ok ? "https://wa.me/" + n + "?text=" + encodeURIComponent(m) : "#";
    [$("da-sms"), $("da-wa")].forEach(function (a) { a.setAttribute("aria-disabled", ok ? "false" : "true"); a.classList.toggle("is-off", !ok); });
  }
  ["da-prenom", "da-tel"].forEach(function (id) { $(id).addEventListener("input", refresh); });
  [$("da-sms"), $("da-wa")].forEach(function (a) { a.addEventListener("click", function (e) { if (a.classList.contains("is-off")) { e.preventDefault(); $("da-status").textContent = "Saisissez d'abord un numéro de mobile valide."; } }); });
  $("da-copy").addEventListener("click", function () {
    var m = message();
    (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).then(function () { $("da-status").textContent = "Message copié ✅"; }, function () { $("da-status").textContent = "Copie impossible : sélectionnez le texte ci-dessus."; });
  });
  refresh();
})();
