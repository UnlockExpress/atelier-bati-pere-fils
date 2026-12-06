/**
 * Génère public/img/qr-avis.svg à partir du lien d'avis de src/data/review-request.ts.
 *   npm i --no-save qrcode && npm run qr
 * (ou REVIEW_URL=https://g.page/r/xxx/review npm run qr)
 */
import fs from "node:fs";
import QRCode from "qrcode";

const src = fs.readFileSync("src/data/review-request.ts", "utf8");
const own = /googleReviewUrl\s*=\s*"([^"]+)"/.exec(src)?.[1];
const social = /googleMaps:\s*\n?\s*"([^"]+)"/.exec(fs.readFileSync("src/data/social.ts", "utf8"))?.[1];
const url = process.env.REVIEW_URL || own || social;
if (!url) throw new Error("Aucun lien d'avis trouvé.");
const svg = await QRCode.toString(url, { type: "svg", margin: 2, errorCorrectionLevel: "M", color: { dark: "#1A3A6B", light: "#ffffff" } });
fs.writeFileSync("public/img/qr-avis.svg", svg);
console.log("QR code écrit pour :", url);
