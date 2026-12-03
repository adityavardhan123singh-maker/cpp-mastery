import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Crown,
  Flame,
  Lock,
  Printer,
  Star,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import { PHASE1_LESSONS } from '../data/lessons';
import { SYLLABUS_CHAPTERS, SYLLABUS_TRACKS } from '../data/syllabusMap';
import { EXAM_PROFILES } from '../data/examProfiles';
import { downloadOrPrintExamSheet } from '../engine/examSheetExport';
import type { BugCategory, UserProgress } from '../types/curriculum';
import {
  getChapterSegments,
  getDailyQuestList,
  getLevelInfo,
  getWeeklyChapterProgress,
  hasMasteryCrown,
  isWarmupDue,
  todayDateKey,
} from '../engine/masteryStore';
import { CompanionAvatar } from './CompanionAvatar';
import type { ArenaTab } from './ArenaModal';

interface SkillTreeModalProps {
  open: boolean;
  onClose: () => void;
  activeChapterId: string;
  onSelectChapter: (chapterId: string) => void;
  onOpenArena: (tab: ArenaTab) => void;
  progress: UserProgress;
}

const BADGE_NAMES: Record<string, string> = {
  'first-green': 'First Green Compile',
  'gold-clean': 'Zero-Hint Gold',
  'speed-star': 'Speedrunner (<90s)',
  'bug-slayer': 'Bug Slayer (3x Clean)',
  'streak-keeper': '3-Day Streak Keeper',
  'focus-finisher': 'Sprint Finisher',
  'combo-hot': '3x Combo Hot',
};

const TRACK_SUBJECTS = [
  { id: 'ALL', label: 'All Tracks' },
  { id: '21CSS101J', label: 'PPS' },
  { id: '21CSC101T', label: 'OODP' },
  { id: '21CSC201J', label: 'DSA' },
  { id: '21CSC204J', label: 'DAA' },
  { id: '21CSC202J', label: 'OS Lab' },
  { id: '21CSC203P', label: 'APP Python' },
  { id: 'Python Core', label: 'Core Python' },
];

export function SkillTreeModal({
  open,
  onClose,
  activeChapterId,
  onSelectChapter,
  onOpenArena,
  progress,
}: SkillTreeModalProps) {
  const [subjectFilter, setSubjectFilter] = useState('ALL');
  if (!open) return null;

  const isDark = progress.theme === 'dark';
  const mvpTotal = SYLLABUS_CHAPTERS.filter((c) => c.availableInMvp).length;
  const mvpDone = progress.completedChapters.filter((id) =>
    SYLLABUS_CHAPTERS.some((c) => c.id === id && c.availableInMvp)
  ).length;
  const bugEntries = Object.entries(progress.bugDnaCounts).filter(
    ([, count]) => (count ?? 0) > 0
  );
  const lvl = getLevelInfo(progress.xp);
  const weekly = getWeeklyChapterProgress(progress);
  const quests = getDailyQuestList(progress);
  const srmMap = EXAM_PROFILES[0]?.chapterMappings ?? {};

  // Build 63-day (9 weeks) activity heatmap ending today
  const heatmapDays: Array<{ key: string; count: number }> = [];
  const base = new Date();
  for (let offset = 62; offset >= 0; offset--) {
    const d = new Date(base);
    d.setDate(base.getDate() - offset);
    const key = todayDateKey(d);
    heatmapDays.push({ key, count: progress.activityByDate[key] ?? 0 });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        className={`ink-card flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl ${
          isDark ? 'bg-slate-950 text-slate-100' : 'bg-[#FFFBF7] text-[#1B2028]'
        }`}
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b-2 px-5 py-3.5 ${
            isDark ? 'border-slate-800 bg-slate-900' : 'border-[#1B2028] bg-[#FFD5C8]'
          }`}
        >
          <div className="flex items-center gap-3">
            <CompanionAvatar stage={lvl.companionStage} size={44} />
            <div>
              <h2 className="text-base font-extrabold">
                Roadmap · {SYLLABUS_TRACKS.length} Tracks / {SYLLABUS_CHAPTERS.length} Chapters
              </h2>
              <p className="text-xs opacity-80">
                Companion: <strong>{lvl.companionName}</strong> · Lv.{lvl.level} ({progress.xp} XP)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenArena('flashcards');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1B2028] bg-[#00A3B8] px-3 py-1.5 text-xs font-bold text-white"
            >
              <Trophy className="h-3.5 w-3.5" /> Study Arena
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 hover:bg-black/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Daily Quests + Heatmap + Mastery Stats */}
        <div className="grid gap-3 border-b border-[#1B2028]/15 px-5 py-3 sm:grid-cols-3">
          {/* 3 Daily Quests */}
          <div
            className={`ink-card-sm rounded-xl p-3 ${
              isDark ? 'bg-slate-900' : 'bg-white'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-extrabold opacity-75">
              <span>Daily Quests</span>
              <span className="text-[#F46B45]">All 3 = +1 Shield</span>
            </div>
            <div className="mt-2 space-y-1.5">
              {quests.map((q) => (
                <div key={q.id} className="flex items-center justify-between text-[11px]">
                  <span className={q.done ? 'font-bold text-[#00A3B8] line-through' : 'font-semibold'}>
                    {q.title}
                  </span>
                  <span className="font-mono text-[10px] font-bold opacity-75">
                    {q.current}/{q.target} (+{q.rewardXp})
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 63-Day Activity Heat Grid + Streak */}
          <div
            className={`ink-card-sm rounded-xl p-3 ${
              isDark ? 'bg-slate-900' : 'bg-white'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-extrabold opacity-75">
              <span className="inline-flex items-center gap-1">
                <Flame className="h-3.5 w-3.5 text-[#F46B45]" />
                {progress.streakDays}d Streak · {progress.streakShields} Shields
              </span>
              <span>Last 9 wks</span>
            </div>
            <div className="mt-2 grid grid-cols-9 gap-1">
              {heatmapDays.map((day) => {
                const bg =
                  day.count >= 5
                    ? 'bg-[#007E90]'
                    : day.count >= 2
                      ? 'bg-[#00A3B8]'
                      : day.count >= 1
                        ? 'bg-[#7AD7E2]'
                        : isDark
                          ? 'bg-slate-800'
                          : 'bg-[#1B2028]/10';
                return (
                  <div
                    key={day.key}
                    title={`${day.key}: ${day.count} actions`}
                    className={`h-2.5 w-full rounded-sm ${bg}`}
                  />
                );
              })}
            </div>
          </div>

          {/* Live Mastery, Badges & Bug DNA Slayer */}
          <div
            className={`ink-card-sm rounded-xl p-3 ${
              isDark ? 'bg-slate-900' : 'bg-white'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-extrabold opacity-75">
              <span>
                {mvpDone}/{mvpTotal} Chapters · ★ {progress.goldStars.length}
              </span>
              <span className="text-[#00A3B8]">
                Weekly Goal: {weekly.doneThisWeek}/{weekly.goal} ({weekly.pct}%)
              </span>
            </div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#1B2028]/10">
              <div className="h-full bg-[#00A3B8] transition-all" style={{ width: `${weekly.pct}%` }} />
            </div>
            <div className="mt-2 flex items-center justify-between text-[10px] font-bold opacity-70">
              <span>⚡ {progress.speedStars.length} Speed Stars</span>
              <button
                type="button"
                onClick={() => {
                  const lessonsForSub =
                    subjectFilter === 'ALL'
                      ? PHASE1_LESSONS
                      : PHASE1_LESSONS.filter((l) =>
                          (srmMap[l.id]?.courseCode ?? '').includes(subjectFilter)
                        );
                  downloadOrPrintExamSheet(
                    TRACK_SUBJECTS.find((s) => s.id === subjectFilter)?.label ?? 'All Chapters',
                    lessonsForSub,
                    subjectFilter.toLowerCase().replace(/\s+/g, '-'),
                    true
                  );
                }}
                className="inline-flex items-center gap-1 rounded bg-[#FFD5C8] px-2 py-0.5 text-[10px] font-extrabold text-[#1B2028]"
              >
                <Printer className="h-2.5 w-2.5" /> Print Cheat Sheet
              </button>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {(progress.titlesEarned ?? []).slice(0, 2).map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-0.5 rounded bg-[#FFD5C8] px-1.5 py-0.5 text-[10px] font-extrabold text-[#1B2028]"
                >
                  <Crown className="h-2.5 w-2.5 text-[#D94E28]" />
                  {t}
                </span>
              ))}
              {progress.badgesEarned.slice(0, 3).map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-0.5 rounded bg-[#E6F8FA] px-1.5 py-0.5 text-[10px] font-bold text-[#1B2028]"
                >
                  <Award className="h-2.5 w-2.5 text-[#00A3B8]" />
                  {BADGE_NAMES[b] ?? b}
                </span>
              ))}
              {bugEntries.slice(0, 2).map(([tag, count]) => {
                const clean = progress.bugCleanStreak[tag as BugCategory] ?? 0;
                return (
                  <span
                    key={tag}
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                      clean >= 3 ? 'bg-[#E6F8FA] text-[#007E90]' : 'bg-[#FFE4DC] text-[#1B2028]'
                    }`}
                  >
                    {tag}:{count} ({clean >= 3 ? '✓' : `${clean}/3`})
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Exam Subject Filter Bar + Subject Mastery Crests */}
        <div className="space-y-2 border-b border-[#1B2028]/10 px-5 py-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {TRACK_SUBJECTS.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => setSubjectFilter(sub.id)}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                  subjectFilter === sub.id
                    ? 'bg-[#1B2028] text-white'
                    : isDark
                      ? 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                      : 'bg-white text-[#1B2028] hover:bg-[#FFE8E0]'
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {TRACK_SUBJECTS.filter((s) => s.id !== 'ALL').map((sub) => {
              const matching = SYLLABUS_CHAPTERS.filter((c) =>
                (srmMap[c.id]?.courseCode ?? '').includes(sub.id)
              );
              const doneCnt = matching.filter((c) =>
                progress.completedChapters.includes(c.id)
              ).length;
              const unlocked = matching.length > 0 && doneCnt === matching.length;
              return (
                <span
                  key={sub.id}
                  title={`${sub.label} Subject Crest: ${doneCnt}/${matching.length} chapters done`}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[10px] font-bold ${
                    unlocked
                      ? 'border-amber-500 bg-amber-300 text-[#1B2028]'
                      : doneCnt > 0
                        ? 'border-[#00A3B8]/50 bg-[#E6F8FA] text-[#007E90]'
                        : isDark
                          ? 'border-slate-800 bg-slate-900/60 opacity-50'
                          : 'border-[#1B2028]/10 bg-white opacity-55'
                  }`}
                >
                  <Trophy className="h-2.5 w-2.5" />
                  {sub.label} {doneCnt}/{matching.length}
                </span>
              );
            })}
          </div>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {SYLLABUS_TRACKS.map((track) => {
            const nodes = SYLLABUS_CHAPTERS.filter((c) => {
              if (c.trackId !== track.id) return false;
              if (subjectFilter === 'ALL') return true;
              return (srmMap[c.id]?.courseCode ?? '').includes(subjectFilter);
            });
            if (nodes.length === 0) return null;

            return (
              <div
                key={track.id}
                className={`ink-card-sm rounded-2xl p-4 ${
                  isDark ? 'bg-slate-900/70' : 'bg-white'
                }`}
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold">{track.title}</h3>
                    <p className="text-xs opacity-70">{track.subtitle}</p>
                  </div>
                  <span className="rounded-full border border-[#1B2028]/25 bg-[#FFF3EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#1B2028]">
                    Capstone: {track.miniProject}
                  </span>
                </div>

                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {nodes.map((ch) => {
                    const done = progress.completedChapters.includes(ch.id);
                    const hasGold = progress.goldStars.includes(ch.id);
                    const hasSpeed = progress.speedStars.includes(ch.id);
                    const hasCrown = hasMasteryCrown(progress, ch.id);
                    const due = isWarmupDue(progress, ch.id);
                    const isActive = ch.id === activeChapterId;
                    const seg = getChapterSegments(progress, ch.id);

                    return (
                      <button
                        key={ch.id}
                        type="button"
                        disabled={!ch.availableInMvp}
                        onClick={() => {
                          onSelectChapter(ch.id);
                          onClose();
                        }}
                        className={`rounded-xl border-2 p-3 text-left transition-all ${
                          isActive
                            ? 'border-[#1B2028] bg-[#E6F8FA] text-[#1B2028]'
                            : ch.availableInMvp
                              ? isDark
                                ? 'border-slate-700 hover:border-sky-500'
                                : 'border-[#1B2028]/20 bg-[#FFFBF7] hover:border-[#00A3B8]'
                              : 'cursor-not-allowed border-[#1B2028]/10 opacity-45'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#00A3B8]">
                            Ch {ch.chapterNumber}
                            {ch.language === 'python' ? ' · Python' : ' · C++'}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            {hasCrown && <Crown className="h-3.5 w-3.5 text-amber-600" />}
                            {hasSpeed && <Zap className="h-3.5 w-3.5 text-[#F46B45]" />}
                            {hasGold && (
                              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                            )}
                            {done ? (
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#00A3B8]" />
                            ) : !ch.availableInMvp ? (
                              <Lock className="h-3.5 w-3.5 opacity-50" />
                            ) : null}
                          </span>
                        </div>
                        <div className="mt-1 text-xs font-extrabold">{ch.title}</div>
                        <div className="mt-1 text-[11px] opacity-75">{ch.summary}</div>

                        <div className="mt-2.5 flex items-center gap-1">
                          {[seg.learn, seg.predict, seg.practice, seg.lab].map(
                            (filled, idx) => (
                              <div
                                key={idx}
                                className={`h-1.5 flex-1 rounded-full ${
                                  filled
                                    ? 'bg-[#00A3B8]'
                                    : isDark
                                      ? 'bg-slate-800'
                                      : 'bg-[#1B2028]/12'
                                }`}
                              />
                            )
                          )}
                          <span className="ml-1 font-mono text-[10px] font-bold opacity-65">
                            {seg.count}/4
                          </span>
                        </div>

                        {due && (
                          <span className="mt-2 inline-block rounded bg-[#FFD5C8] px-1.5 py-0.5 text-[10px] font-bold text-[#1B2028]">
                            3-min Refresh Due
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
