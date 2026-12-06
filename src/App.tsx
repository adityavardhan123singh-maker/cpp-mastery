import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { Rating, type Grade } from 'ts-fsrs';
import { Gift, Zap, X } from 'lucide-react';
import { PHASE1_LESSONS } from './data/lessons';
import { SYLLABUS_CHAPTERS } from './data/syllabusMap';
import type { BugCategory, LessonData, UserProgress } from './types/curriculum';
import {
  advanceMasteryLadder,
  applyActivityReward,
  clearMistakeForChapter,
  isWarmupDue,
  loadProgress,
  parseShareHash,
  pickNextBestAction,
  recordBugDna,
  recordChapterAttempt,
  recordCleanBugPass,
  rollMysteryCrate,
  saveProgress,
  scheduleChapterReview,
} from './engine/masteryStore';
import {
  playGentleNudgeSound,
  playMicroWinSound,
  playVictorySound,
} from './engine/dopamineAudio';
import { TopBar } from './components/TopBar';
import { LessonPane, type MainTab } from './components/LessonPane';
import { IdePane, type TestsPassedMeta } from './components/IdePane';
import type { ArenaTab } from './components/ArenaModal';

const SkillTreeModal = lazy(() =>
  import('./components/SkillTreeModal').then((m) => ({ default: m.SkillTreeModal }))
);
const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
const ArenaModal = lazy(() =>
  import('./components/ArenaModal').then((m) => ({ default: m.ArenaModal }))
);

const VALID_SHARE_IDS = new Set([
  ...PHASE1_LESSONS.map((l) => l.id),
  'playground-cpp',
  'playground-python',
]);

export function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [activeId, setActiveId] = useState<string>(PHASE1_LESSONS[0].id);
  const [playgroundActive, setPlaygroundActive] = useState(false);
  const [playgroundLang, setPlaygroundLang] = useState<'cpp' | 'python'>('cpp');
  const [pendingShare, setPendingShare] = useState<{
    chapterId: string;
    files: Record<string, string>;
    noticeOnly?: boolean;
  } | null>(null);
  const [treeOpen, setTreeOpen] = useState(false);
  const [arenaOpen, setArenaOpen] = useState(false);
  const [arenaTab, setArenaTab] = useState<ArenaTab>('flashcards');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeDismissed, setResumeDismissed] = useState(false);
  const [mobileTab, setMobileTab] = useState<'lesson' | 'ide'>('lesson');
  const [compilerOutput, setCompilerOutput] = useState('');
  const [tabOverride, setTabOverride] = useState<MainTab | undefined>(undefined);

  useEffect(() => {
    const shared = parseShareHash(window.location.hash, VALID_SHARE_IDS);
    if (!shared) return;
    window.history.replaceState(
      null,
      '',
      window.location.pathname + window.location.search
    );
    const { chapterId, files } = shared;
    const isPyShare =
      chapterId === 'playground-python' ||
      Object.keys(files).some((k) => k.endsWith('.py'));

    if (chapterId === 'playground-cpp' || chapterId === 'playground-python') {
      setPlaygroundLang(isPyShare ? 'python' : 'cpp');
      setPlaygroundActive(true);
    } else {
      setActiveId(chapterId);
    }

    const existing = progress.savedCode[chapterId];
    if (!existing) {
      setProgress((prev) => ({
        ...prev,
        savedCode: { ...prev.savedCode, [chapterId]: files },
      }));
      setPendingShare({ chapterId, files, noticeOnly: true });
    } else {
      setPendingShare({ chapterId, files, noticeOnly: false });
    }
    // Run once on initial mount for incoming #share= URLs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    saveProgress(progress);
    document.documentElement.classList.toggle('dark', progress.theme === 'dark');
    document.documentElement.classList.toggle('light', progress.theme === 'light');
  }, [progress]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
        setTreeOpen(false);
        setArenaOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const lesson = useMemo(
    () => PHASE1_LESSONS.find((l) => l.id === activeId) ?? PHASE1_LESSONS[0],
    [activeId]
  );

  const playgroundLesson: LessonData = useMemo(() => {
    const starterFiles: Record<string, string> =
      playgroundLang === 'python'
        ? {
            'main.py':
              '# Free-Play Python 3 Sandbox\nname = "Coder"\nprint(f"Hello, {name}!")\n',
          }
        : {
            'main.cpp':
              '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    cout << "Hello from C++20 Playground!" << endl;\n    return 0;\n}\n',
          };
    return {
      ...lesson,
      id: playgroundLang === 'python' ? 'playground-python' : 'playground-cpp',
      language: playgroundLang,
      challenge: {
        ...lesson.challenge,
        title: playgroundLang === 'python' ? 'Python 3 Playground' : 'C++20 Playground',
        prompt: 'Free-play sandbox workspace.',
        starterFiles,
        testCases: [],
      },
    };
  }, [lesson, playgroundLang]);

  const ideLesson = playgroundActive ? playgroundLesson : lesson;
  const primaryFileName =
    Object.keys(ideLesson.challenge.starterFiles)[0] ??
    (ideLesson.language === 'python' ? 'main.py' : 'main.cpp');

  const activeFiles = progress.savedCode[ideLesson.id] ?? ideLesson.challenge.starterFiles;

  const warmupCount = useMemo(
    () => SYLLABUS_CHAPTERS.filter((c) => isWarmupDue(progress, c.id)).length,
    [progress]
  );

  const nextAction = useMemo(
    () => pickNextBestAction(progress, PHASE1_LESSONS, lesson.id),
    [progress, lesson.id]
  );

  const isDark = progress.theme === 'dark';
  const isDeepFocus = Boolean(progress.focusMode);

  const selectChapter = (chapterId: string) => {
    setPlaygroundActive(false);
    setTabOverride(undefined);
    setActiveId(chapterId);
  };

  const openArena = (tab: ArenaTab) => {
    setArenaTab(tab);
    setArenaOpen(true);
  };

  const updateFile = (filename: string, content: string) => {
    setProgress((prev) => ({
      ...prev,
      savedCode: {
        ...prev.savedCode,
        [ideLesson.id]: {
          ...(prev.savedCode[ideLesson.id] ?? ideLesson.challenge.starterFiles),
          [filename]: content,
        },
      },
    }));
  };

  const resetFiles = () => {
    setProgress((prev) => {
      const nextSaved = { ...prev.savedCode };
      delete nextSaved[ideLesson.id];
      return { ...prev, savedCode: nextSaved };
    });
  };

  const loadBrokenIntoIde = (brokenCode: string) => {
    updateFile(primaryFileName, brokenCode);
    setMobileTab('ide');
  };

  const handleConceptViewed = () => {
    setProgress((prev) => {
      if (prev.conceptViewed[lesson.id]) return prev;
      playMicroWinSound(prev.soundEnabled);
      const next = applyActivityReward(prev, 10, [], { incrementCombo: true });
      return {
        ...next,
        conceptViewed: { ...next.conceptViewed, [lesson.id]: true },
      };
    });
  };

  const handlePredictPassed = (correct: boolean) => {
    setProgress((prev) => {
      if (!correct) {
        playGentleNudgeSound(prev.soundEnabled);
        return recordBugDna(prev, lesson.challenge.bugTag, {
          chapterId: lesson.id,
          kind: 'predict',
          label: `Predict: ${lesson.title}`,
        });
      }
      const firstTime = !prev.predictAnswered[lesson.id];
      if (firstTime) playMicroWinSound(prev.soundEnabled);
      let next = firstTime
        ? applyActivityReward(prev, 15, [], { incrementCombo: true, questTick: 'bug' })
        : prev;
      next = advanceMasteryLadder(next, lesson.id, 'pass1Guided');
      next = clearMistakeForChapter(next, lesson.id, 'predict');
      return {
        ...next,
        predictAnswered: { ...next.predictAnswered, [lesson.id]: true },
      };
    });
  };

  const handleMythResult = (correct: boolean) => {
    setProgress((prev) => {
      if (!correct) {
        playGentleNudgeSound(prev.soundEnabled);
        return recordBugDna(prev, lesson.challenge.bugTag, {
          chapterId: lesson.id,
          kind: 'myth',
          label: `Myth Trap: ${lesson.title}`,
        });
      }
      const firstTime = !prev.mythAnswered?.[lesson.id];
      if (firstTime) playMicroWinSound(prev.soundEnabled);
      const next = firstTime
        ? applyActivityReward(prev, 10, [], { incrementCombo: true })
        : prev;
      return {
        ...next,
        mythAnswered: { ...(next.mythAnswered ?? {}), [lesson.id]: true },
      };
    });
  };

  const handleDryRunResult = (passed: boolean) => {
    setProgress((prev) => {
      if (!passed) {
        playGentleNudgeSound(prev.soundEnabled);
        return recordBugDna(prev, lesson.challenge.bugTag, {
          chapterId: lesson.id,
          kind: 'dryrun',
          label: `Dry-Run Trace: ${lesson.title}`,
        });
      }
      const firstTime = !prev.dryRunSolved?.[lesson.id];
      if (firstTime) playMicroWinSound(prev.soundEnabled);
      const next = firstTime
        ? applyActivityReward(prev, 15, [], { incrementCombo: true })
        : prev;
      return {
        ...next,
        dryRunSolved: { ...(next.dryRunSolved ?? {}), [lesson.id]: true },
      };
    });
  };

  const handleBrainDumpDone = () => {
    setProgress((prev) => {
      const firstTime = !prev.brainDumpDone?.[lesson.id];
      if (firstTime) playMicroWinSound(prev.soundEnabled);
      const next = firstTime
        ? applyActivityReward(prev, 20, [], { incrementCombo: true })
        : prev;
      return {
        ...next,
        brainDumpDone: { ...(next.brainDumpDone ?? {}), [lesson.id]: true },
      };
    });
  };

  const handleParsonsSolved = () => {
    setProgress((prev) => {
      const firstTime = !prev.parsonsSolved[lesson.id];
      if (firstTime) playMicroWinSound(prev.soundEnabled);
      let next = firstTime
        ? applyActivityReward(prev, 20, [], { incrementCombo: true })
        : prev;
      next = advanceMasteryLadder(next, lesson.id, 'pass2Shuffled');
      return {
        ...next,
        parsonsSolved: { ...next.parsonsSolved, [lesson.id]: true },
      };
    });
  };

  const handleAuditResult = (passed: boolean, tag: BugCategory) => {
    setProgress((prev) => {
      if (!passed) {
        playGentleNudgeSound(prev.soundEnabled);
        return recordBugDna(prev, tag, {
          chapterId: lesson.id,
          kind: 'audit',
          label: `Bug Hunt: ${lesson.title}`,
        });
      }
      const firstTime = !prev.auditSolved[lesson.id];
      if (firstTime) playMicroWinSound(prev.soundEnabled);
      let base = firstTime
        ? applyActivityReward(prev, 20, [], { incrementCombo: true, questTick: 'bug' })
        : prev;
      base = clearMistakeForChapter(base, lesson.id, 'audit');
      return {
        ...base,
        auditSolved: {
          ...base.auditSolved,
          [lesson.id]: true,
        },
      };
    });
  };

  const handleFeynmanChecked = () => {
    setProgress((prev) => {
      const firstTime = !prev.feynmanChecked[lesson.id];
      if (firstTime) playMicroWinSound(prev.soundEnabled);
      const next = firstTime
        ? applyActivityReward(prev, 20, [], { incrementCombo: true })
        : prev;
      return {
        ...next,
        feynmanChecked: { ...next.feynmanChecked, [lesson.id]: true },
      };
    });
  };

  const handleTestsPassed = (meta: TestsPassedMeta): string => {
    let message = 'All Tests Passed! +40 XP';
    if (!meta.usedSolutionPreview && meta.cleanFirstTry) {
      message = '★ Clean First-Try Gold! +65 XP';
    } else if (meta.bugRedemption) {
      message = '✓ Bug Redemption Win! +55 XP';
    } else if (!meta.usedSolutionPreview) {
      message = '★ Zero-Hint Gold Solve! +55 XP';
    }

    setProgress((prev) => {
      playVictorySound(prev.soundEnabled);
      const alreadyPassed = Boolean(prev.labsPassed[lesson.id]);
      const baseXp = alreadyPassed
        ? 10
        : !meta.usedSolutionPreview && meta.cleanFirstTry
          ? 65
          : meta.bugRedemption || !meta.usedSolutionPreview
            ? 55
            : 40;

      const unlockedBadges = ['first-green'];
      if (!meta.usedSolutionPreview) unlockedBadges.push('gold-clean');

      let next = applyActivityReward(prev, baseXp, unlockedBadges, {
        incrementCombo: true,
        questTick: alreadyPassed ? undefined : 'lab',
      });
      next = recordCleanBugPass(next, lesson.challenge.bugTag);
      next = clearMistakeForChapter(next, lesson.id, 'lab');
      if (meta.usedCloze) {
        next = advanceMasteryLadder(next, lesson.id, 'pass1Guided');
      } else if (!meta.usedSolutionPreview) {
        next = advanceMasteryLadder(next, lesson.id, 'pass3Blank');
      }

      const nextCleanCount =
        !meta.usedSolutionPreview ? (next.cleanPassCount ?? 0) + 1 : (next.cleanPassCount ?? 0);
      next.cleanPassCount = nextCleanCount;

      if (!meta.usedSolutionPreview && nextCleanCount > 0 && nextCleanCount % 3 === 0) {
        next = rollMysteryCrate(next).nextProgress;
      }

      const completed = next.completedChapters.includes(lesson.id)
        ? next.completedChapters
        : [...next.completedChapters, lesson.id];

      const goldStars =
        !meta.usedSolutionPreview && !next.goldStars.includes(lesson.id)
          ? [...next.goldStars, lesson.id]
          : next.goldStars;

      const prevBest = next.bestLabTimesMs[lesson.id];
      const bestLabTimesMs = {
        ...next.bestLabTimesMs,
        [lesson.id]:
          prevBest === undefined ? meta.elapsedMs : Math.min(prevBest, meta.elapsedMs),
      };

      const nextCard = scheduleChapterReview(
        next.fsrsCards[lesson.id],
        Rating.Good as Grade
      );

      const starsEarned: 1 | 2 | 3 = !meta.usedSolutionPreview
        ? meta.cleanFirstTry
          ? 3
          : 2
        : 1;
      next = recordChapterAttempt(next, lesson.id, {
        ts: Date.now(),
        elapsedMs: meta.elapsedMs,
        stars: starsEarned,
        hadFailure: !meta.cleanFirstTry,
      });

      return {
        ...next,
        labsPassed: { ...next.labsPassed, [lesson.id]: true },
        completedChapters: completed,
        goldStars,
        bestLabTimesMs,
        fsrsCards: { ...next.fsrsCards, [lesson.id]: nextCard },
      };
    });

    return message;
  };

  const handleCompleteChapter = () => {
    setProgress((prev) => {
      playVictorySound(prev.soundEnabled);
      const firstComplete = !prev.completedChapters.includes(lesson.id);
      const completed = firstComplete
        ? [...prev.completedChapters, lesson.id]
        : prev.completedChapters;
      const next = applyActivityReward(prev, firstComplete ? 25 : 5);
      const nextCard = scheduleChapterReview(
        next.fsrsCards[lesson.id],
        Rating.Good as Grade
      );
      return {
        ...next,
        completedChapters: completed,
        fsrsCards: { ...next.fsrsCards, [lesson.id]: nextCard },
      };
    });
  };

  const handleRecordFlashcard = (cardId: string, known: boolean) => {
    setProgress((prev) => {
      const nextCard = scheduleChapterReview(
        prev.flashcardReviews[cardId],
        (known ? Rating.Good : Rating.Again) as Grade
      );
      const next = applyActivityReward(prev, known ? 10 : 3, [], {
        incrementCombo: known,
        questTick: known ? 'flashcard' : undefined,
      });
      return {
        ...next,
        flashcardReviews: { ...next.flashcardReviews, [cardId]: nextCard },
      };
    });
  };

  return (
    <div
      className={`flex h-screen flex-col overflow-hidden ${
        isDark ? 'bg-slate-950 text-slate-100' : 'bg-[#FFFBF7] text-[#1B2028]'
      }`}
    >
      <TopBar
        progress={progress}
        activeChapterId={lesson.id}
        playgroundActive={playgroundActive}
        onSelectChapter={selectChapter}
        onTogglePlayground={() => setPlaygroundActive((v) => !v)}
        warmupCount={warmupCount}
        onToggleTheme={() =>
          setProgress((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' }))
        }
        onToggleFocusMode={() =>
          setProgress((p) => ({ ...p, focusMode: !p.focusMode }))
        }
        onToggleSound={() =>
          setProgress((p) => ({ ...p, soundEnabled: !p.soundEnabled }))
        }
        onOpenTree={() => setTreeOpen(true)}
        onOpenArena={openArena}
        onOpenPalette={() => setPaletteOpen(true)}
        onImportProgress={(imported) => setProgress(imported)}
        onSprintComplete={() =>
          setProgress((p) => applyActivityReward(p, 30, ['focus-finisher']))
        }
      />

      {/* Incoming #share= Safety Guard Banner */}
      {pendingShare && (
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2 text-xs ${
            isDark
              ? 'border-amber-700/40 bg-amber-950/50 text-amber-100'
              : 'border-amber-300 bg-amber-50 text-[#1B2028]'
          }`}
        >
          <span className="font-semibold">
            {pendingShare.noticeOnly
              ? `Loaded shared snippet into ${pendingShare.chapterId} (validated).`
              : `Shared snippet received for ${pendingShare.chapterId} — your existing code was kept safe.`}
          </span>
          <div className="flex items-center gap-1.5">
            {!pendingShare.noticeOnly && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    const isPy = Object.keys(pendingShare.files).some((k) =>
                      k.endsWith('.py')
                    );
                    const targetPgId = isPy ? 'playground-python' : 'playground-cpp';
                    setPlaygroundLang(isPy ? 'python' : 'cpp');
                    setPlaygroundActive(true);
                    setProgress((prev) => ({
                      ...prev,
                      savedCode: {
                        ...prev.savedCode,
                        [targetPgId]: pendingShare.files,
                      },
                    }));
                    setPendingShare(null);
                  }}
                  className="rounded-lg bg-[#00A3B8] px-2.5 py-1 text-[11px] font-bold text-white"
                >
                  Open in Playground
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const { chapterId, files } = pendingShare;
                    if (
                      chapterId === 'playground-cpp' ||
                      chapterId === 'playground-python'
                    ) {
                      setPlaygroundLang(
                        chapterId === 'playground-python' ? 'python' : 'cpp'
                      );
                      setPlaygroundActive(true);
                    } else {
                      setPlaygroundActive(false);
                      setActiveId(chapterId);
                    }
                    setProgress((prev) => ({
                      ...prev,
                      savedCode: { ...prev.savedCode, [chapterId]: files },
                    }));
                    setPendingShare(null);
                  }}
                  className="rounded-lg border border-[#1B2028]/25 bg-white px-2.5 py-1 text-[11px] font-bold text-[#1B2028]"
                >
                  Replace Existing Code
                </button>
              </>
            )}
            <button
              type="button"
              aria-label="Dismiss shared code notice"
              onClick={() => setPendingShare(null)}
              className="rounded p-1 opacity-70 hover:opacity-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Frictionless 5-Second Resume Momentum Bar */}
      {!playgroundActive && !resumeDismissed && !isDeepFocus && nextAction.chapterId !== lesson.id && (
        <div
          className={`flex items-center justify-between gap-2 border-b px-4 py-1.5 text-xs ${
            isDark
              ? 'border-slate-800 bg-slate-900 text-sky-200'
              : 'border-[#1B2028]/10 bg-[#E6F8FA] text-[#1B2028]'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              setTabOverride(nextAction.targetTab);
              setActiveId(nextAction.chapterId);
            }}
            className="flex min-w-0 items-center gap-1.5 text-left font-bold hover:underline"
          >
            <Zap className="h-3.5 w-3.5 shrink-0 text-[#F46B45]" />
            <span className="truncate">
              5-Sec Resume: <strong>{nextAction.label}</strong> ({nextAction.hint}) →
            </span>
          </button>
          <button
            type="button"
            aria-label="Dismiss resume bar"
            onClick={() => setResumeDismissed(true)}
            className="rounded p-0.5 opacity-60 hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Mobile Tab Switcher only */}
      {!playgroundActive && (
        <div className="flex items-center justify-center gap-2 px-4 pt-2.5 md:hidden">
          <button
            type="button"
            onClick={() => setMobileTab('lesson')}
            className={`flex-1 rounded-xl border-2 border-[#1B2028] py-1.5 text-xs font-bold ${
              mobileTab === 'lesson' ? 'bg-[#00A3B8] text-white' : 'bg-white text-[#1B2028]'
            }`}
          >
            Lesson
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('ide')}
            className={`flex-1 rounded-xl border-2 border-[#1B2028] py-1.5 text-xs font-bold ${
              mobileTab === 'ide' ? 'bg-[#F46B45] text-white' : 'bg-white text-[#1B2028]'
            }`}
          >
            Code Editor
          </button>
        </div>
      )}

      {/* Spacious 2-Card Workspace (or Full-Width Playground) */}
      <main className="mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 flex-col gap-4 p-3 sm:p-5 md:flex-row">
        {!playgroundActive && (
          <section
            className={`min-h-0 transition-all ${
              isDeepFocus ? 'md:w-[34%]' : 'md:w-[46%]'
            } ${
              mobileTab === 'lesson' ? 'flex flex-1 flex-col' : 'hidden md:flex md:flex-col'
            }`}
          >
            <LessonPane
              key={`${lesson.id}-${tabOverride ?? 'def'}`}
              lesson={lesson}
              progress={progress}
              nextAction={nextAction}
              currentCode={activeFiles[primaryFileName] ?? ''}
              userFiles={activeFiles}
              compilerOutput={compilerOutput}
              initialTabOverride={tabOverride}
              onJumpNextAction={(action) => {
                setTabOverride(action.targetTab);
                setActiveId(action.chapterId);
              }}
              onOpenArena={openArena}
              onSaveNote={(text) =>
                setProgress((p) => ({
                  ...p,
                  chapterNotes: { ...p.chapterNotes, [lesson.id]: text },
                }))
              }
              onConceptViewed={handleConceptViewed}
              onPredictPassed={handlePredictPassed}
              onMythResult={handleMythResult}
              onDryRunResult={handleDryRunResult}
              onBrainDumpDone={handleBrainDumpDone}
              onLoadBrokenIntoIde={loadBrokenIntoIde}
              onParsonsSolved={handleParsonsSolved}
              onAuditResult={handleAuditResult}
              onFeynmanChecked={handleFeynmanChecked}
              onCompleteChapter={handleCompleteChapter}
            />
          </section>
        )}

        <section
          className={`min-h-0 transition-all ${
            playgroundActive
              ? 'flex flex-1 flex-col md:w-full'
              : `${isDeepFocus ? 'md:w-[66%]' : 'md:w-[54%]'} ${
                  mobileTab === 'ide' ? 'flex flex-1 flex-col' : 'hidden md:flex md:flex-col'
                }`
          }`}
        >
          <IdePane
            lesson={ideLesson}
            files={activeFiles}
            attemptHistory={playgroundActive ? [] : progress.attemptHistory?.[lesson.id]}
            customTests={playgroundActive ? [] : progress.customTests?.[lesson.id]}
            isPlayground={playgroundActive}
            onChangePlaygroundLang={(lang) => setPlaygroundLang(lang)}
            strictWarnings={Boolean(progress.strictWarnings)}
            onToggleStrictWarnings={() =>
              setProgress((p) => ({ ...p, strictWarnings: !p.strictWarnings }))
            }
            isDark={isDark}
            ligatures={progress.ligatures}
            onToggleLigatures={() =>
              setProgress((p) => ({ ...p, ligatures: !p.ligatures }))
            }
            onChangeFile={updateFile}
            onResetFiles={resetFiles}
            onAddCustomTest={(tc) =>
              setProgress((p) => ({
                ...p,
                customTests: {
                  ...(p.customTests ?? {}),
                  [lesson.id]: [...(p.customTests?.[lesson.id] ?? []), tc],
                },
              }))
            }
            onRemoveCustomTest={(id) =>
              setProgress((p) => ({
                ...p,
                customTests: {
                  ...(p.customTests ?? {}),
                  [lesson.id]: (p.customTests?.[lesson.id] ?? []).filter((t) => t.id !== id),
                },
              }))
            }
            onCompilerOutputChange={setCompilerOutput}
            onTestsFailed={() =>
              setProgress((p) => {
                playGentleNudgeSound(p.soundEnabled);
                return recordBugDna(p, lesson.challenge.bugTag, {
                  chapterId: lesson.id,
                  kind: 'lab',
                  label: lesson.challenge.title,
                });
              })
            }
            onTestsPassed={handleTestsPassed}
          />
        </section>
      </main>

      <Suspense fallback={null}>
        <SkillTreeModal
          open={treeOpen}
          onClose={() => setTreeOpen(false)}
          activeChapterId={lesson.id}
          onSelectChapter={selectChapter}
          onOpenArena={openArena}
          progress={progress}
        />

        <ArenaModal
          open={arenaOpen}
          initialTab={arenaTab}
          onClose={() => setArenaOpen(false)}
          progress={progress}
          onRecordFlashcard={handleRecordFlashcard}
          onBlitzAnswer={(ok) =>
            setProgress((p) =>
              ok
                ? applyActivityReward(p, 10, [], { incrementCombo: true, questTick: 'bug' })
                : { ...p, comboCount: 0 }
            )
          }
          onFinishBlitzRun={(score) =>
            setProgress((p) => ({
              ...p,
              blitzHighScore: Math.max(p.blitzHighScore, score),
            }))
          }
          onMockComplete={(pct) =>
            setProgress((p) => {
              const rewarded = applyActivityReward(p, pct >= 80 ? 50 : 25, [], {
                incrementCombo: pct >= 50,
              });
              return {
                ...rewarded,
                mockBestScore: Math.max(rewarded.mockBestScore ?? 0, pct),
              };
            })
          }
          onSelectChapter={selectChapter}
          onClearMistake={(id) =>
            setProgress((p) => ({
              ...p,
              mistakeVault: p.mistakeVault.filter((m) => m.id !== id),
            }))
          }
        />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onSelectChapter={selectChapter}
          isDark={isDark}
        />
      </Suspense>

      {/* Variable-Ratio Mystery Code Crate Popup */}
      {progress.lastCrateReward && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="ink-card w-full max-w-sm rounded-2xl bg-[#FFFBF7] p-5 text-center text-[#1B2028]">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#1B2028] bg-[#FFD5C8] text-[#F46B45]">
              <Gift className="h-6 w-6" />
            </div>
            <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#E6F8FA] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#00A3B8]">
              Mystery Code Crate!
            </div>
            <h3 className="mt-2 text-lg font-extrabold">{progress.lastCrateReward.headline}</h3>
            <p className="mt-1 text-xs opacity-80">{progress.lastCrateReward.detail}</p>
            <button
              type="button"
              onClick={() => setProgress((p) => ({ ...p, lastCrateReward: null }))}
              className="mt-4 w-full rounded-xl border-2 border-[#1B2028] bg-[#F46B45] py-2 text-xs font-extrabold text-white"
            >
              Claim Reward →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export default App;
