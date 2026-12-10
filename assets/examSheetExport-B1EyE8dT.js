import{E as m}from"./index-Byy3YEEe.js";import{g as l}from"./data-viva-VzDCUMXp.js";function t(r){return r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function c(r,i){var p;const d=((p=m[0])==null?void 0:p.chapterMappings)??{};return`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>Exam Cheatsheet &amp; Interview Guide - ${t(r)}</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; max-width: 900px; margin: 24px auto; padding: 0 18px; color: #1b2028; line-height: 1.45; }
  h1 { border-bottom: 3px solid #1b2028; padding-bottom: 10px; font-size: 22px; }
  .card { border: 1.5px solid #cbd5e1; border-radius: 12px; padding: 14px 18px; margin-bottom: 14px; page-break-inside: avoid; }
  .meta { color: #00A3B8; font-weight: 800; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; }
  h3 { margin: 4px 0 8px; font-size: 16px; }
  ul { margin: 6px 0 8px 18px; padding: 0; }
  pre { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px; font-size: 11px; overflow-x: auto; white-space: pre-wrap; }
  .qa { background: #fff7ed; border-left: 3px solid #f46b45; padding: 6px 10px; margin-top: 6px; font-size: 12px; }
  @media print { .no-print { display: none; } body { margin: 8px; } }
</style>
</head>
<body>
  <button class="no-print" onclick="window.print()" style="padding:9px 16px;background:#F46B45;color:#fff;border:0;border-radius:8px;font-weight:800;cursor:pointer;margin-bottom:14px">Print / Save as PDF</button>
  <h1>${t(r)} · Exam Cheat Sheet &amp; Interview Guide (${i.length} Chapters)</h1>
  ${i.map(e=>{const n=d[e.id],a=l(e.id);return`<div class="card">
        <div class="meta">Ch ${e.chapterNumber} (${e.language==="python"?"Python":"C++"}) ${n?`· ${t(n.courseName)} · ${t(n.unit)}`:""}</div>
        <h3>${t(e.title)}</h3>
        <p style="margin:4px 0"><strong>Study Strategy:</strong> ${t((n==null?void 0:n.examTip)??e.mentalModel)}</p>
        <ul>${e.keyTakeaways.map(o=>`<li>${t(o)}</li>`).join("")}</ul>
        ${e.drawers.oaPatterns.length?`<p style="font-size:12px"><strong>Common Exam Traps:</strong> ${e.drawers.oaPatterns.map(t).join(" | ")}</p>`:""}
        <pre>${t(e.challenge.solutionCode)}</pre>
        ${a.length?`<div style="margin-top:8px"><strong style="font-size:12px">Likely Viva / Interview Q&amp;As:</strong>${a.map(o=>`<div class="qa"><strong>Q (${t(o.tag)}):</strong> ${t(o.question)}<br><strong>Ans:</strong> ${t(o.answer)}</div>`).join("")}</div>`:""}
      </div>`}).join("")}
</body>
</html>`}function u(r,i,d,p=!1){const e=c(r,i);if(p){const s=window.open("","_blank","noopener,noreferrer");if(s){s.document.open(),s.document.write(e),s.document.close();return}}const n=new Blob([e],{type:"text/html"}),a=URL.createObjectURL(n),o=document.createElement("a");o.href=a,o.download=`exam-viva-sheet-${d}.html`,o.click(),URL.revokeObjectURL(a)}export{u as d};
