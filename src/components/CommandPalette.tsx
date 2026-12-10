import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PHASE1_LESSONS } from '../data/lessons';
import { GLOSSARY_TERMS } from '../data/glossaryTerms';
import { INTERVIEW_QA_BY_CHAPTER } from '../data/interviewQuestions';
import { RichText } from './RichText';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectChapter: (chapterId: string) => void;
  isDark: boolean;
}

type FilterScope = 'all' | 'chapters' | 'glossary' | 'viva' | 'cheats';

const STL_CHEAT_ITEMS = [
  { label: 'Classic C++ I/O & <cstring>', detail: 'cout << ... << endl; cin >> x; strcmp(a, b) == 0 means equal strings ending in \\0.' },
  { label: 'Pointer Math & Functions', detail: '*(arr + i) == arr[i]; *(*(m + i) + j) == m[i][j]; swap(int& a, int& b) uses call by reference.' },
  { label: 'OOP: Copy Ctor, Static, Friend & UML', detail: 'Class(const Class& o) avoids double-free; static has no this; Aggregation ◇ vs Composition ◆.' },
  { label: 'OOP: Overloading, Diamond & Virtual', detail: 'Cannot overload :: . .* ?: sizeof; member-only = () [] ->; virtual public Base solves Diamond; virtual ~Base() {}.' },
  { label: 'OOP: Templates, Exceptions & <fstream>', detail: 'template <class T> creates separate static per type; catch(...) last; while (fin >> x) & seekg/tellg.' },
  { label: 'OOP: Classic STL & Functors', detail: 'vector/deque/list/set/map; sort(b,e,greater<int>()); accumulate() in <numeric>; struct with operator().' },
  { label: 'DSA: Lists, Stacks & Circular Queue', detail: 'SLL/DLL/CLL (do..while cur != head); Postfix pop opnd2 then opnd1; Circular Queue (rear+1)%CAP == front.' },
  { label: 'DSA: BST, AVL, Heap, Hash & Graphs', detail: 'BST 2-child delete -> inorder succ; AVL LL/RR/LR/RL; Heap 2i+1/2i+2; Double Hash R-(k%R); Kahn DAG & Dijkstra.' },
  { label: 'Algorithms: Master Theorem, D&C & Greedy', detail: 'T(n)=aT(n/b)+f(n) Cases 1-3; MaxMin (3n/2)-2; Strassen 7 mult O(n^2.81); Fractional Knapsack v/w; Huffman prefix-free; Prim/Kruskal.' },
  { label: 'Algorithms: DP, Backtracking, Rabin-Karp & P/NP', detail: '0/1 Knapsack dp[n][W]+traceback; LCS O(mn); MCM diagonal; N-Queens O(N!); LCBB TSP; Rabin-Karp rolling hash; P/NP/NP-Complete.' },
  { label: 'Python Collections', detail: 'List [] (mutable), Tuple () (immutable, (1,) single), Set set() (unique), Dict {} (key: val).' },
  { label: 'NumPy ndarray & Slices', detail: 'np.array / np.arange; .shape .ndim .dtype; slices return live Views (.copy() to detach); np.percentile / np.var.' },
  { label: 'Pandas Series & DataFrame', detail: '.loc[label] vs .iloc[int]; df.isnull(); df.query("age > 35"); df.apply(fn, axis=0 cols / axis=1 rows).' },
  { label: 'Python Paradigms: Functional, Logic, Locks & Sockets', detail: 'Pure fns + Closures; map/filter/reduce/partial; pyDatalog Facts/Rules; Lock vs RLock; TCP bind/listen/accept vs UDP sendto/recvfrom.' },
  { label: 'Python Paradigms: DFA/NFA, SymPy & Tkinter GUI', detail: 'DFA vs NFA (P(Q), eps); SymPy Symbol/Rational/limit/diff/integrate/solve; Tkinter pack/grid/place & command=fn (no parentheses).' },
  { label: 'Core Python: Functions, OOP, Exceptions & Regex', detail: 'Never mutable default =[]; *args/**kwargs; super().__init__; @property/__add__/__lt__; with open(); try/except/else/finally; re r"...".' },
  { label: 'Python Stdlib DSA Toolkit', detail: 'Counter.most_common(); defaultdict(list); deque.popleft() O(1); heapq (-x max-heap); bisect_left; @lru_cache(maxsize=None).' },
];

export function CommandPalette({
  open,
  onClose,
  onSelectChapter,
  isDark,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<FilterScope>('all');

  const q = query.trim().toLowerCase();

  const filteredLessons = useMemo(
    () =>
      PHASE1_LESSONS.filter((l) =>
        `${l.chapterNumber} ${l.title} ${l.subtitle}`.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredGlossary = useMemo(
    () =>
      GLOSSARY_TERMS.filter((g) =>
        `${g.term} ${g.short}`.toLowerCase().includes(q)
      ).slice(0, 12),
    [q]
  );

  const filteredViva = useMemo(() => {
    const out: Array<{ chapterId: string; chapterTitle: string; q: string; a: string; tag: string }> = [];
    for (const l of PHASE1_LESSONS) {
      for (const qa of INTERVIEW_QA_BY_CHAPTER[l.id] ?? []) {
        if (`${qa.question} ${qa.answer} ${qa.tag} ${l.title}`.toLowerCase().includes(q)) {
          out.push({
            chapterId: l.id,
            chapterTitle: `Ch ${l.chapterNumber}`,
            q: qa.question,
            a: qa.answer,
            tag: qa.tag,
          });
        }
      }
    }
    return out.slice(0, 12);
  }, [q]);

  const filteredCheat = useMemo(
    () =>
      STL_CHEAT_ITEMS.filter((item) =>
        `${item.label} ${item.detail}`.toLowerCase().includes(q)
      ),
    [q]
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-16"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`ink-card w-full max-w-2xl overflow-hidden rounded-2xl ${
          isDark
            ? 'bg-slate-900 text-slate-100'
            : 'bg-[#FFFBF7] text-[#1B2028]'
        }`}
      >
        <div className="flex items-center gap-2 border-b-2 border-[#1B2028] bg-[#00A3B8] px-4 py-3 text-white">
          <Search className="h-4 w-4" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 41 chapters, glossary terms, 123 Viva Q&As, or STL/Python cheats..."
            className="flex-1 bg-transparent text-sm font-medium placeholder:text-white/75 focus:outline-none"
          />
          <button type="button" onClick={onClose} className="rounded p-1 hover:bg-black/15">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 border-b border-[#1B2028]/10 px-4 py-2 text-[11px] font-bold">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'chapters', label: `Chapters (${filteredLessons.length})` },
              { id: 'glossary', label: `Glossary (${filteredGlossary.length})` },
              { id: 'viva', label: `Viva Q&A (${filteredViva.length})` },
              { id: 'cheats', label: `Cheats (${filteredCheat.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScope(tab.id)}
              className={`rounded-full px-2.5 py-0.5 ${
                scope === tab.id
                  ? 'bg-[#1B2028] text-white'
                  : isDark
                    ? 'bg-slate-800 text-slate-300'
                    : 'bg-white text-[#1B2028]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="max-h-96 space-y-4 overflow-y-auto p-4">
          {(scope === 'all' || scope === 'chapters') && filteredLessons.length > 0 && (
            <div>
              <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider opacity-60">
                Chapters
              </div>
              <div className="space-y-1.5">
                {filteredLessons.slice(0, scope === 'chapters' ? 41 : 8).map((lesson) => (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => {
                      onSelectChapter(lesson.id);
                      onClose();
                    }}
                    className={`flex w-full items-center justify-between rounded-xl border-2 px-3 py-2 text-left text-xs transition-colors ${
                      isDark
                        ? 'border-slate-800 hover:border-sky-500'
                        : 'border-[#1B2028]/15 bg-white hover:border-[#00A3B8]'
                    }`}
                  >
                    <span className="font-bold">
                      [{lesson.language === 'python' ? 'Py' : 'C++'}] Ch {lesson.chapterNumber}: {lesson.title}
                    </span>
                    <span className="font-semibold text-[#00A3B8]">Open</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {(scope === 'all' || scope === 'glossary') && filteredGlossary.length > 0 && (
            <div>
              <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider opacity-60">
                Beginner-Friendly Glossary
              </div>
              <div className="grid gap-1.5 sm:grid-cols-2">
                {filteredGlossary.map((g) => (
                  <div
                    key={g.term}
                    className={`rounded-xl border px-3 py-2 text-xs ${
                      isDark ? 'border-slate-800 bg-slate-950' : 'border-[#1B2028]/15 bg-white'
                    }`}
                  >
                    <div className="font-extrabold text-[#00A3B8]">{g.term}</div>
                    <div className="mt-0.5 text-[11px] opacity-80">{g.short}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(scope === 'all' || scope === 'viva') && filteredViva.length > 0 && (
            <div>
              <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider opacity-60">
                Interview &amp; Lab Viva Q&amp;As
              </div>
              <div className="space-y-1.5">
                {filteredViva.map((item, idx) => (
                  <button
                    key={`${item.chapterId}-${idx}`}
                    type="button"
                    onClick={() => {
                      onSelectChapter(item.chapterId);
                      onClose();
                    }}
                    className={`w-full rounded-xl border px-3 py-2 text-left text-xs ${
                      isDark
                        ? 'border-slate-800 bg-slate-950 hover:border-sky-500'
                        : 'border-[#1B2028]/15 bg-white hover:border-[#00A3B8]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-[#F46B45]">
                      <span>{item.chapterTitle} · {item.tag}</span>
                      <span className="text-[10px] text-[#00A3B8]">Go to Chapter →</span>
                    </div>
                    <div className="mt-0.5 font-semibold">
                      <RichText text={item.q} isDark={isDark} enableGlossary={false} />
                    </div>
                    <div className="mt-0.5 text-[11px] opacity-75">
                      <RichText text={item.a} isDark={isDark} enableGlossary={false} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {(scope === 'all' || scope === 'cheats') && filteredCheat.length > 0 && (
            <div>
              <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider opacity-60">
                Quick Reference · STL, Python &amp; OS Cheats
              </div>
              <div className="space-y-1.5">
                {filteredCheat.map((item) => (
                  <div
                    key={item.label}
                    className={`rounded-xl border-2 px-3 py-2 text-xs ${
                      isDark
                        ? 'border-slate-800 bg-slate-950'
                        : 'border-[#1B2028]/15 bg-white'
                    }`}
                  >
                    <div className="font-mono font-bold text-[#F46B45]">{item.label}</div>
                    <div className="mt-0.5 opacity-75">{item.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
