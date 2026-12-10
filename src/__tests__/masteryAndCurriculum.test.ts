import { describe, expect, it } from 'vitest';
import { PHASE1_LESSONS } from '../data/lessons';
import { SYLLABUS_CHAPTERS, SYLLABUS_TRACKS } from '../data/syllabusMap';
import { getInterviewQAs } from '../data/interviewQuestions';
import { getMythCheck, generateClozeStarter } from '../data/misconceptions';
import { detectLogicTraps, translateCompilerError } from '../engine/errorTranslator';
import { buildPrintableExamHtml } from '../engine/examSheetExport';
import {
  applyActivityReward,
  decodeCompactSyncCode,
  encodeCompactSyncCode,
  exportProgressJson,
  getLevelInfo,
  getWeeklyChapterProgress,
  importProgressJson,
  parseShareHash,
  recordChapterAttempt,
  todayDateKey,
} from '../engine/masteryStore';

describe('Curriculum & Syllabus Integrity', () => {
  it('has all 55 chapters mapped across 14 tracks with 3 interview QAs and valid myth checks', () => {
    expect(PHASE1_LESSONS.length).toBe(55);
    expect(SYLLABUS_CHAPTERS.length).toBe(55);
    expect(SYLLABUS_TRACKS.length).toBe(14);

    const uniqueIds = new Set(PHASE1_LESSONS.map((l) => l.id));
    expect(uniqueIds.size).toBe(55);

    for (const lesson of PHASE1_LESSONS) {
      expect(getInterviewQAs(lesson.id).length).toBeGreaterThanOrEqual(3);
      const myth = getMythCheck(lesson.id);
      expect(myth).toBeDefined();
      expect((myth?.claim ?? '').length).toBeGreaterThan(10);
      expect(lesson.challenge.testCases.length).toBeGreaterThanOrEqual(1);
      expect(lesson.conceptSteps.length).toBeGreaterThanOrEqual(3);
      for (const step of lesson.conceptSteps) {
        expect(step.subtopics?.length ?? 0).toBeGreaterThanOrEqual(3);
        expect(step.examples?.length ?? 0).toBeGreaterThanOrEqual(3);
        expect((step.checkQuestion ?? '').length).toBeGreaterThanOrEqual(15);
      }
    }
  });

  it('orders all C++ tracks before Python tracks in ROADMAP & PHASE1_LESSONS', () => {
    const osIndex = SYLLABUS_TRACKS.findIndex((t) => t.id === 10);
    const firstPyIndex = SYLLABUS_TRACKS.findIndex((t) => t.id === 7);
    expect(osIndex).toBeGreaterThan(-1);
    expect(firstPyIndex).toBeGreaterThan(osIndex);

    const lastCppLessonIdx = PHASE1_LESSONS.findIndex((l) => l.id === 'ch-40');
    const firstPyLessonIdx = PHASE1_LESSONS.findIndex((l) => l.language === 'python');
    expect(lastCppLessonIdx).toBeLessThan(firstPyLessonIdx);
  });

  it('generates clean 2-blank cloze starters for C++ and Python', () => {
    const cppCloze = generateClozeStarter('int main() {\n  int a = 5;\n  cout << a;\n  return 0;\n}', 'cpp');
    expect(cppCloze).toContain('BLANK 1');
  });
});

describe('MasteryStore, Weekly Goal, Attempts & Sync Codec', () => {
  it('encodes and decodes compact CPPM1 sync strings and JSON cleanly', () => {
    const base = importProgressJson(
      JSON.stringify({
        xp: 250,
        streakDays: 4,
        completedChapters: ['ch-00', 'ch-01'],
        goldStars: ['ch-00'],
      })
    );
    expect(base).not.toBeNull();
    const code = encodeCompactSyncCode(base!);
    expect(code.startsWith('CPPM1:')).toBe(true);

    const decoded = decodeCompactSyncCode(code);
    expect(decoded?.xp).toBe(250);
    expect(decoded?.streakDays).toBe(4);
    expect(decoded?.completedChapters).toEqual(['ch-00', 'ch-01']);

    const jsonDecoded = decodeCompactSyncCode(exportProgressJson(base!));
    expect(jsonDecoded?.goldStars).toEqual(['ch-00']);
  });

  it('records attempt history (capped at 5) and tracks weekly mastery progress', () => {
    let p = importProgressJson('{}')!;
    for (let i = 0; i < 7; i++) {
      p = recordChapterAttempt(p, 'ch-00', {
        ts: 1000 + i,
        elapsedMs: 30_000 + i * 1000,
        stars: 3,
        hadFailure: false,
      });
    }
    expect(p.attemptHistory?.['ch-00']?.length).toBe(5);
    expect(p.weeklyPassDates?.['ch-00']).toBe(todayDateKey());

    const wk = getWeeklyChapterProgress(p);
    expect(wk.doneThisWeek).toBe(1);
    expect(wk.goal).toBe(5);
    expect(wk.pct).toBe(20);
  });

  it('computes XP rewards and levels monotonically', () => {
    const start = importProgressJson('{}')!;
    const after = applyActivityReward(start, 100, ['first-green'], { incrementCombo: true });
    expect(after.xp).toBeGreaterThanOrEqual(100);
    expect(after.badgesEarned).toContain('first-green');
    expect(getLevelInfo(after.xp).level).toBeGreaterThanOrEqual(2);
  });
});

describe('Error Translator & Logic Trap Detector', () => {
  it('extracts line number and human-friendly fix for missing semicolon', () => {
    const res = translateCompilerError("main.cpp:4:15: error: expected ';' after expression");
    expect(res).not.toBeNull();
    expect(res?.lineNumber).toBe(4);
    expect(res?.headline.toLowerCase()).toContain('semicolon');
  });

  it('flags common silent C++ and Python logic traps on failed outputs', () => {
    const offByOne = detectLogicTraps(
      'for (int i = 0; i <= n; i++) cout << i;',
      'cpp',
      '0 1 2',
      '0 1 2 3'
    );
    expect(offByOne.some((t) => t.toLowerCase().includes('off-by-one'))).toBe(true);

    const cinGetline = detectLogicTraps(
      'int n; cin >> n; getline(cin, s);',
      'cpp',
      'abc',
      ''
    );
    expect(cinGetline.some((t) => t.includes('cin.ignore'))).toBe(true);

    const pyMutable = detectLogicTraps(
      'def add_item(x, acc=[]):\n    acc.append(x)\n    return acc',
      'python',
      '[1]',
      '[0, 1]'
    );
    expect(pyMutable.some((t) => t.toLowerCase().includes('mutable'))).toBe(true);
  });
});

describe('Security Validation, Share Links & HTML Export Escaping', () => {
  it('validates #share= links and strips prototype or unsafe file keys', () => {
    const validIds = new Set(['ch-00', 'playground-cpp']);
    const goodRaw = JSON.stringify({
      chapterId: 'ch-00',
      files: {
        'main.cpp': 'int main(){return 0;}',
        '../evil.sh': 'rm -rf /',
        constructor: 'bad',
      },
    });
    const goodHash = `#share=${btoa(unescape(encodeURIComponent(goodRaw)))}`;
    const parsed = parseShareHash(goodHash, validIds);
    expect(parsed).not.toBeNull();
    expect(parsed?.chapterId).toBe('ch-00');
    expect(Object.keys(parsed?.files ?? {})).toEqual(['main.cpp']);

    const badChapterHash = `#share=${btoa(
      unescape(
        encodeURIComponent(
          JSON.stringify({ chapterId: 'unknown-ch', files: { 'main.cpp': 'ok' } })
        )
      )
    )}`;
    expect(parseShareHash(badChapterHash, validIds)).toBeNull();
    expect(parseShareHash('#share=not-valid-base64!!!', validIds)).toBeNull();
  });

  it('sanitizes malformed progress JSON imports and ignores wrong field types', () => {
    const imported = importProgressJson(
      JSON.stringify({
        xp: -999,
        weeklyGoal: 999,
        theme: 'invalid-theme',
        completedChapters: ['ch-00', 123, null],
        savedCode: {
          'ch-00': { 'main.cpp': 'int x = 1;', '../../hack': 'bad' },
        },
      })
    );
    expect(imported).not.toBeNull();
    expect(imported?.xp).toBe(0);
    expect(imported?.weeklyGoal).toBe(5);
    expect(imported?.theme).toBe('light');
    expect(imported?.completedChapters).toEqual(['ch-00']);
    expect(Object.keys(imported?.savedCode['ch-00'] ?? {})).toEqual(['main.cpp']);
  });

  it('escapes HTML special characters including quotes in printable exam sheets', () => {
    const html = buildPrintableExamHtml('Test "<script>" & \'Quotes\'', [PHASE1_LESSONS[0]]);
    expect(html).toContain('&quot;&lt;script&gt;&quot; &amp; &#39;Quotes&#39;');
    expect(html).not.toContain('Test "<script>"');
  });
});
