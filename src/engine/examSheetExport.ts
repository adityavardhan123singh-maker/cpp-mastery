import { EXAM_PROFILES } from '../data/examProfiles';
import { getInterviewQAs } from '../data/interviewQuestions';
import type { LessonData } from '../types/curriculum';

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildPrintableExamHtml(title: string, lessons: LessonData[]): string {
  const topicMap = EXAM_PROFILES[0]?.chapterMappings ?? {};
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>Exam Cheatsheet &amp; Interview Guide - ${escapeHtml(title)}</title>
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
  <h1>${escapeHtml(title)} · Exam Cheat Sheet &amp; Interview Guide (${lessons.length} Chapters)</h1>
  ${lessons
    .map((l) => {
      const topic = topicMap[l.id];
      const qas = getInterviewQAs(l.id);
      return `<div class="card">
        <div class="meta">Ch ${l.chapterNumber} (${l.language === 'python' ? 'Python' : 'C++'}) ${topic ? `· ${escapeHtml(topic.courseName)} · ${escapeHtml(topic.unit)}` : ''}</div>
        <h3>${escapeHtml(l.title)}</h3>
        <p style="margin:4px 0"><strong>Study Strategy:</strong> ${escapeHtml(topic?.examTip ?? l.mentalModel)}</p>
        <ul>${l.keyTakeaways.map((k) => `<li>${escapeHtml(k)}</li>`).join('')}</ul>
        ${l.drawers.oaPatterns.length ? `<p style="font-size:12px"><strong>Common Exam Traps:</strong> ${l.drawers.oaPatterns.map(escapeHtml).join(' | ')}</p>` : ''}
        <pre>${escapeHtml(l.challenge.solutionCode)}</pre>
        ${
          qas.length
            ? `<div style="margin-top:8px"><strong style="font-size:12px">Likely Viva / Interview Q&amp;As:</strong>${qas
                .map(
                  (qa) =>
                    `<div class="qa"><strong>Q (${escapeHtml(qa.tag)}):</strong> ${escapeHtml(qa.question)}<br><strong>Ans:</strong> ${escapeHtml(qa.answer)}</div>`
                )
                .join('')}</div>`
            : ''
        }
      </div>`;
    })
    .join('')}
</body>
</html>`;
}

export function downloadOrPrintExamSheet(
  title: string,
  lessons: LessonData[],
  slug: string,
  openPrintWindow = false
): void {
  const html = buildPrintableExamHtml(title, lessons);
  if (openPrintWindow) {
    const win = window.open('', '_blank', 'noopener,noreferrer');
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
      return;
    }
  }
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `exam-viva-sheet-${slug}.html`;
  a.click();
  URL.revokeObjectURL(url);
}
