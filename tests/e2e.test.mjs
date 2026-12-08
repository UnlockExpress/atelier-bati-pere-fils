/**
 * Tests de parcours dans un vrai navigateur (Chromium via Playwright). Build d'abord.
 *   npm i --no-save playwright && npx playwright install chromium && npm run test:e2e
 */
import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { serve } from "./helpers.mjs";

let srv, browser, base;
before(async () => { ({ server: srv, url: base } = await serve()); browser = await chromium.launch(); });
after(async () => { await browser?.close(); srv?.close(); });

async function page(width = 1500, height = 900) {
  const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
  await ctx.route("https://api.web3forms.com/**", (r) => r.fulfill({ status: 200, contentType: "application/json", body: '{"success":true}' }));
  const p = await ctx.newPage();
  const errors = [];
  p.on("pageerror", (e) => errors.push(String(e)));
  await p.addInitScript(() => { try { sessionStorage.setItem("atelier-bati-announcement-shown", "true"); } catch {} });
  return { p, errors, ctx };
}

test("le menu s'ouvre au survol et reste utilisable", async () => {
  const { p, errors, ctx } = await page();
  await p.goto(`${base}/articles/combien-coute-serrurier`);
  await p.hover(".mn-item:nth-child(2) > .mn-trigger");
  await p.waitForSelector("#mn-tarifs .mn-group a", { state: "visible" });
  const w = await p.locator("#mn-tarifs").evaluate((e) => e.getBoundingClientRect().width);
  assert.ok(w > 600, `panneau trop étroit (${w}px)`);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("le simulateur donne une fourchette puis envoie la demande", async () => {
  const { p, errors, ctx } = await page(390, 800);
  await p.goto(`${base}/pages/simulateur`);
  await p.locator(".sim-app").getByRole("button", { name: /^Porte claquée/ }).click();
  await p.locator(".sim-app").getByRole("button", { name: /^En journée/ }).click();
  const price = await p.locator(".sim-price").textContent();
  assert.match(price, /entre \d[\d\s  ]* et \d/);
  await p.locator(".sim-app").getByRole("button", { name: "Envoyer ma demande" }).click();
  await p.fill("input[name=prenom]", "Test");
  await p.fill("input[name=tel]", "0600000000");
  await p.fill("input[name=adresse]", "Paris 11");
  await p.check("input[name=consent]");
  await p.locator(".sim-form button[type=submit]").click();
  await p.locator(".sim-app").getByText("Envoyer la photo sur WhatsApp").waitFor();
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("le chatbot répond à une question libre et à une commune à confirmer", async () => {
  const { p, ctx } = await page(1100, 820);
  await p.goto(`${base}/pages/faq`);
  await p.getByText("Tout refuser").first().click().catch(() => {});
  await p.click("[data-chat-open]");
  await p.fill("#chatbot-text", "intervenez-vous à Reims ?");
  await p.keyboard.press("Enter");
  await p.waitForSelector("text=destinations à confirmer", { timeout: 8000 });
  await ctx.close();
});

test("pas de défilement horizontal sur mobile", async () => {
  const { p, ctx } = await page(390, 800);
  for (const u of ["/", "/pages/tarifs", "/pages/simulateur", "/pages/intervention", "/zones/beauvais", "/double-de-cle/montreuil"]) {
    await p.goto(base + u);
    const over = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(over <= 1, `${u} déborde de ${over}px`);
  }
  await ctx.close();
});

test("chatbot mobile : pas de clavier à l'ouverture, début de réponse visible", async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true });
  await ctx.route("https://api.web3forms.com/**", (r) => r.fulfill({ status: 200, contentType: "application/json", body: '{"success":true}' }));
  const p = await ctx.newPage();
  await p.addInitScript(() => { try { sessionStorage.setItem("atelier-bati-announcement-shown", "true"); } catch {} });
  await p.goto(`${base}/pages/faq`);
  await p.getByText("Tout refuser").first().click().catch(() => {});
  await p.click("[data-chat-open]");
  await p.waitForTimeout(600);
  const focusInInput = await p.evaluate(() => !!document.activeElement?.closest(".chatbot-input"));
  assert.equal(focusInInput, false, "le champ ne doit pas prendre le focus (clavier) à l'ouverture sur mobile");
  const top = await p.evaluate(() => document.querySelector(".chatbot-log").scrollTop);
  assert.equal(top, 0, "le message d'accueil doit rester visible");
  await p.fill("#chatbot-text", "je peux payer par cb ?");
  await p.keyboard.press("Enter");
  await p.waitForFunction(() => document.querySelector(".chatbot-log")?.textContent.includes("carte bancaire, espèces ou virement"), null, { timeout: 8000 });
  await ctx.close();
});
