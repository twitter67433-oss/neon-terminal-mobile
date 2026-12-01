/* MERMER TERMİNAL — HABER page wiring. Mounts the shared HABER module when the HABER tab is opened. Read-only news + price reactions; no orders, no keys, no MEME hooks.
   Storage prefix "neon." (→ neon.haber.*). Highlighted coins: the SHORT/LONG watch list, the selected scalp / analysis coin, plus BTC. */
"use strict";
(function (){
if (typeof window === "undefined" || typeof document === "undefined" || !window.HABER) return;
const el = document.getElementById("haber"); if (!el) return; let H = null;
function coins(){ const o = [];
  try { const w = JSON.parse(localStorage.getItem("neon.sinyal.watch") || "{}"); (Array.isArray(w.list) ? w.list : []).forEach(x => o.push(x)); } catch(e){}
  ["neon.scalp.sym", "neon.can.sym"].forEach(k => { try { const v = localStorage.getItem(k); if (v) o.push(v); } catch(e){} });
  return o.map(x => String(x).toUpperCase().replace(/USDT$/, "")).filter(Boolean); }
function on(){ if (document.body.dataset.pg !== "haber") return; if (!H) H = window.HABER.mount(el, { storage: localStorage, prefix: "neon.", coins }); else H.refresh(false); }
new MutationObserver(on).observe(document.body, { attributes: true, attributeFilter: ["data-pg"] }); on();
})();
