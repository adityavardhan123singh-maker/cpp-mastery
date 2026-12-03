import { useMemo, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';

export type AlgoMode = 'bubble' | 'bsearch' | 'bst' | 'bfs-dfs' | 'cpu-rr' | 'page-grid' | 'banker';

interface SortStep {
  arr: number[];
  compare: [number, number] | null;
  sortedFrom: number;
  note: string;
}

function buildBubbleSteps(initial: number[]): SortStep[] {
  const a = [...initial];
  const steps: SortStep[] = [
    { arr: [...a], compare: null, sortedFrom: a.length, note: 'Initial array' },
  ];
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      const swap = a[j] > a[j + 1];
      steps.push({
        arr: [...a],
        compare: [j, j + 1],
        sortedFrom: a.length - i,
        note: `Compare ${a[j]} and ${a[j + 1]} -> ${swap ? 'Swap!' : 'Keep'}`,
      });
      if (swap) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        steps.push({
          arr: [...a],
          compare: [j, j + 1],
          sortedFrom: a.length - i,
          note: `Swapped -> [${a.join(', ')}]`,
        });
      }
    }
  }
  steps.push({ arr: [...a], compare: null, sortedFrom: 0, note: 'Array Sorted!' });
  return steps;
}

function buildBinarySearchSteps(
  initial: number[],
  target: number
): Array<{ arr: number[]; l: number; m: number; r: number; note: string }> {
  const arr = [...initial].sort((x, y) => x - y);
  const steps: Array<{ arr: number[]; l: number; m: number; r: number; note: string }> = [];
  let l = 0;
  let r = arr.length - 1;
  while (l <= r) {
    const m = Math.floor((l + r) / 2);
    if (arr[m] === target) {
      steps.push({ arr, l, m, r, note: `Found ${target} at index ${m}!` });
      return steps;
    }
    if (arr[m] < target) {
      steps.push({ arr, l, m, r, note: `${arr[m]} < ${target} -> search right [${m + 1}..${r}]` });
      l = m + 1;
    } else {
      steps.push({ arr, l, m, r, note: `${arr[m]} > ${target} -> search left [${l}..${m - 1}]` });
      r = m - 1;
    }
  }
  steps.push({ arr, l, m: -1, r, note: `${target} not in array.` });
  return steps;
}

interface BstNode {
  val: number;
  x: number;
  y: number;
  px?: number;
  py?: number;
}

function buildBstSteps(vals: number[]) {
  interface RawNode {
    val: number;
    left?: RawNode;
    right?: RawNode;
  }
  const steps: Array<{ nodes: BstNode[]; activeVal: number; inorder: number[]; note: string }> = [];
  let root: RawNode | undefined;

  const insert = (node: RawNode | undefined, v: number): RawNode => {
    if (!node) return { val: v };
    if (v < node.val) node.left = insert(node.left, v);
    else if (v > node.val) node.right = insert(node.right, v);
    return node;
  };

  const flatten = (
    node: RawNode | undefined,
    x: number,
    y: number,
    dx: number,
    px?: number,
    py?: number,
    out: BstNode[] = []
  ): BstNode[] => {
    if (!node) return out;
    out.push({ val: node.val, x, y, px, py });
    flatten(node.left, x - dx, y + 48, dx * 0.56, x, y, out);
    flatten(node.right, x + dx, y + 48, dx * 0.56, x, y, out);
    return out;
  };

  const inorderFn = (node: RawNode | undefined, acc: number[] = []): number[] => {
    if (!node) return acc;
    inorderFn(node.left, acc);
    acc.push(node.val);
    inorderFn(node.right, acc);
    return acc;
  };

  for (const v of vals) {
    root = insert(root, v);
    steps.push({
      nodes: flatten(root, 180, 26, 72),
      activeVal: v,
      inorder: inorderFn(root),
      note: `Inserted ${v} · Sorted Inorder: [${inorderFn(root).join(', ')}]`,
    });
  }
  return steps;
}

function buildGraphSteps(traversal: 'BFS' | 'DFS') {
  const adj: Record<number, number[]> = {
    0: [1, 2],
    1: [0, 3, 4],
    2: [0, 5],
    3: [1],
    4: [1, 5],
    5: [2, 4],
  };
  const visited = new Set<number>();
  const frontier: number[] = [0];
  const order: number[] = [];
  const steps: Array<{ current: number; visited: number[]; frontier: number[]; order: number[]; note: string }> = [];

  while (frontier.length > 0) {
    const u = traversal === 'BFS' ? frontier.shift()! : frontier.pop()!;
    if (visited.has(u)) continue;
    visited.add(u);
    order.push(u);
    const neighbors = traversal === 'BFS' ? adj[u] : [...adj[u]].reverse();
    for (const v of neighbors) {
      if (!visited.has(v)) frontier.push(v);
    }
    steps.push({
      current: u,
      visited: [...visited],
      frontier: [...frontier],
      order: [...order],
      note: `${traversal} visit Node ${u} -> Order: [${order.join(' → ')}]`,
    });
  }
  return steps;
}

function buildCpuGantt(policy: 'FCFS' | 'SJF' | 'RR', tq: number) {
  const procs = [
    { id: 'P1', bt: 8, color: '#00A3B8' },
    { id: 'P2', bt: 4, color: '#F46B45' },
    { id: 'P3', bt: 5, color: '#6366F1' },
  ];
  const blocks: Array<{ id: string; start: number; end: number; color: string }> = [];
  const finish: Record<string, number> = {};

  if (policy === 'FCFS' || policy === 'SJF') {
    const ordered = policy === 'SJF' ? [...procs].sort((a, b) => a.bt - b.bt) : procs;
    let t = 0;
    for (const p of ordered) {
      blocks.push({ id: p.id, start: t, end: t + p.bt, color: p.color });
      t += p.bt;
      finish[p.id] = t;
    }
  } else {
    const rem = procs.map((p) => ({ ...p, rem: p.bt }));
    let t = 0;
    let done = 0;
    while (done < rem.length) {
      for (const p of rem) {
        if (p.rem === 0) continue;
        const slice = Math.min(p.rem, tq);
        blocks.push({ id: p.id, start: t, end: t + slice, color: p.color });
        t += slice;
        p.rem -= slice;
        if (p.rem === 0) {
          finish[p.id] = t;
          done++;
        }
      }
    }
  }

  const avgWt = (
    procs.reduce((s, p) => s + (finish[p.id] - p.bt), 0) / procs.length
  ).toFixed(2);
  const avgTat = (
    procs.reduce((s, p) => s + finish[p.id], 0) / procs.length
  ).toFixed(2);
  const totalT = blocks[blocks.length - 1]?.end ?? 1;
  return { blocks, avgWt, avgTat, totalT };
}

function buildPageSteps(policy: 'FIFO' | 'LRU', capacity: number) {
  const refs = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];
  const frames: number[] = [];
  const lastUsed: number[] = [];
  let ptr = 0;
  let faults = 0;
  return refs.map((page, t) => {
    const hitIdx = frames.indexOf(page);
    if (hitIdx !== -1) {
      if (policy === 'LRU') lastUsed[hitIdx] = t;
      return { page, frames: [...frames], hit: true, faults };
    }
    faults++;
    if (frames.length < capacity) {
      frames.push(page);
      lastUsed.push(t);
    } else if (policy === 'FIFO') {
      frames[ptr] = page;
      ptr = (ptr + 1) % capacity;
    } else {
      let victim = 0;
      for (let i = 1; i < frames.length; i++) {
        if (lastUsed[i] < lastUsed[victim]) victim = i;
      }
      frames[victim] = page;
      lastUsed[victim] = t;
    }
    return { page, frames: [...frames], hit: false, faults };
  });
}

function buildBankerSteps() {
  const alloc = [
    [0, 1, 0],
    [2, 0, 0],
    [3, 0, 2],
    [2, 1, 1],
    [0, 0, 2],
  ];
  const max = [
    [7, 5, 3],
    [3, 2, 2],
    [9, 0, 2],
    [2, 2, 2],
    [4, 3, 3],
  ];
  const need = max.map((row, i) => row.map((v, j) => v - alloc[i][j]));
  const work = [3, 3, 2];
  const finish = [false, false, false, false, false];
  const seq: string[] = [];
  const steps: Array<{
    picked: number | null;
    work: number[];
    finish: boolean[];
    seq: string[];
    note: string;
  }> = [
    {
      picked: null,
      work: [...work],
      finish: [...finish],
      seq: [],
      note: `Start Work = [${work.join(', ')}]. Scan P0..P4 where Need <= Work.`,
    },
  ];

  for (let pass = 0; pass < 5; pass++) {
    for (let i = 0; i < 5; i++) {
      if (!finish[i] && need[i].every((n, j) => n <= work[j])) {
        const prevW = [...work];
        for (let j = 0; j < 3; j++) work[j] += alloc[i][j];
        finish[i] = true;
        seq.push(`P${i}`);
        steps.push({
          picked: i,
          work: [...work],
          finish: [...finish],
          seq: [...seq],
          note: `Pick P${i} (Need [${need[i].join(',')}] <= [${prevW.join(',')}]) -> Work += Alloc -> [${work.join(', ')}]`,
        });
      }
    }
  }
  return { alloc, max, need, steps };
}

const MODE_OPTIONS: Array<{ id: AlgoMode; label: string }> = [
  { id: 'bubble', label: 'Bubble Sort' },
  { id: 'bsearch', label: 'Binary Search' },
  { id: 'bst', label: 'BST Tree' },
  { id: 'bfs-dfs', label: 'Graph BFS/DFS' },
  { id: 'cpu-rr', label: 'CPU Gantt (OS)' },
  { id: 'page-grid', label: 'Page Frames (OS)' },
  { id: 'banker', label: "Banker's Safety (OS)" },
];

export function AlgoLabVisualizer({ isDark }: { isDark: boolean }) {
  const [algoKind, setAlgoKind] = useState<AlgoMode>('bubble');
  const [algoInput, setAlgoInput] = useState('7, 2, 9, 1, 5, 3');
  const [searchTarget, setSearchTarget] = useState('5');
  const [bstInput, setBstInput] = useState('50, 30, 70, 20, 40, 60');
  const [graphMode, setGraphMode] = useState<'BFS' | 'DFS'>('BFS');
  const [cpuPolicy, setCpuPolicy] = useState<'FCFS' | 'SJF' | 'RR'>('RR');
  const [cpuTq, setCpuTq] = useState(3);
  const [pagePolicy, setPagePolicy] = useState<'FIFO' | 'LRU'>('FIFO');
  const [pageFrames, setPageFrames] = useState(3);
  const [algoStep, setAlgoStep] = useState(0);

  const parsedNums = useMemo(() => {
    const arr = algoInput
      .split(/[\s,]+/)
      .map((s) => Number.parseInt(s.trim(), 10))
      .filter((n) => !Number.isNaN(n))
      .slice(0, 10);
    return arr.length >= 2 ? arr : [7, 2, 9, 1, 5, 3];
  }, [algoInput]);

  const parsedBst = useMemo(() => {
    const arr = bstInput
      .split(/[\s,]+/)
      .map((s) => Number.parseInt(s.trim(), 10))
      .filter((n) => !Number.isNaN(n))
      .slice(0, 7);
    return arr.length >= 2 ? arr : [50, 30, 70, 20, 40, 60];
  }, [bstInput]);

  const bubbleSteps = useMemo(() => buildBubbleSteps(parsedNums), [parsedNums]);
  const bsearchSteps = useMemo(
    () => buildBinarySearchSteps(parsedNums, Number.parseInt(searchTarget, 10) || 5),
    [parsedNums, searchTarget]
  );
  const bstSteps = useMemo(() => buildBstSteps(parsedBst), [parsedBst]);
  const graphSteps = useMemo(() => buildGraphSteps(graphMode), [graphMode]);
  const cpuGantt = useMemo(() => buildCpuGantt(cpuPolicy, cpuTq), [cpuPolicy, cpuTq]);
  const pageSteps = useMemo(() => buildPageSteps(pagePolicy, pageFrames), [pagePolicy, pageFrames]);
  const bankerData = useMemo(() => buildBankerSteps(), []);

  const maxSteps =
    algoKind === 'bubble'
      ? bubbleSteps.length
      : algoKind === 'bsearch'
        ? bsearchSteps.length
        : algoKind === 'bst'
          ? bstSteps.length
          : algoKind === 'bfs-dfs'
            ? graphSteps.length
            : algoKind === 'banker'
              ? bankerData.steps.length
              : 1;

  const stepIndex = Math.min(algoStep, Math.max(0, maxSteps - 1));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5">
        {MODE_OPTIONS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setAlgoKind(m.id);
              setAlgoStep(0);
            }}
            className={`rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold ${
              algoKind === m.id
                ? 'border-[#1B2028] bg-[#F46B45] text-white'
                : isDark
                  ? 'border-slate-700 bg-slate-900'
                  : 'border-[#1B2028]/15 bg-white'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {(algoKind === 'bubble' || algoKind === 'bsearch') && (
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={algoInput}
            onChange={(e) => {
              setAlgoInput(e.target.value);
              setAlgoStep(0);
            }}
            className={`flex-1 rounded-xl border px-3 py-1.5 font-mono text-xs ${
              isDark ? 'border-slate-700 bg-slate-900' : 'border-[#1B2028]/20 bg-white'
            }`}
          />
          {algoKind === 'bsearch' && (
            <input
              value={searchTarget}
              onChange={(e) => {
                setSearchTarget(e.target.value);
                setAlgoStep(0);
              }}
              placeholder="Target"
              className={`w-24 rounded-xl border px-3 py-1.5 font-mono text-xs ${
                isDark ? 'border-slate-700 bg-slate-900' : 'border-[#1B2028]/20 bg-white'
              }`}
            />
          )}
        </div>
      )}

      {algoKind === 'bst' && (
        <input
          value={bstInput}
          onChange={(e) => {
            setBstInput(e.target.value);
            setAlgoStep(0);
          }}
          placeholder="Insert keys e.g. 50, 30, 70, 20, 40"
          className={`w-full rounded-xl border px-3 py-1.5 font-mono text-xs ${
            isDark ? 'border-slate-700 bg-slate-900' : 'border-[#1B2028]/20 bg-white'
          }`}
        />
      )}

      {algoKind === 'bfs-dfs' && (
        <div className="flex gap-2">
          {(['BFS', 'DFS'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setGraphMode(m);
                setAlgoStep(0);
              }}
              className={`rounded-lg border px-3 py-1 text-xs font-extrabold ${
                graphMode === m ? 'border-[#1B2028] bg-[#00A3B8] text-white' : ''
              }`}
            >
              {m} ({m === 'BFS' ? 'Queue' : 'Stack'})
            </button>
          ))}
        </div>
      )}

      <div
        className={`rounded-2xl border p-4 ${
          isDark ? 'border-slate-800 bg-slate-900' : 'border-[#1B2028]/15 bg-white'
        }`}
      >
        {algoKind === 'bubble' && (() => {
          const s = bubbleSteps[stepIndex];
          return (
            <>
              <div className="flex flex-wrap justify-center gap-2">
                {s.arr.map((val, idx) => {
                  const isCmp = s.compare?.[0] === idx || s.compare?.[1] === idx;
                  const isSorted = idx >= s.sortedFrom;
                  return (
                    <div key={idx} className="flex flex-col items-center gap-1">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#1B2028] font-mono text-sm font-extrabold ${
                          isCmp
                            ? 'bg-[#FFD5C8] text-[#1B2028]'
                            : isSorted
                              ? 'bg-[#00A3B8] text-white'
                              : 'bg-[#FFFBF7] text-[#1B2028]'
                        }`}
                      >
                        {val}
                      </div>
                      <span className="font-mono text-[10px] opacity-60">[{idx}]</span>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-center text-xs font-bold text-[#00A3B8]">{s.note}</p>
            </>
          );
        })()}

        {algoKind === 'bsearch' && (() => {
          const s = bsearchSteps[stepIndex];
          return (
            <>
              <div className="flex flex-wrap justify-center gap-2">
                {s.arr.map((val, idx) => {
                  const inRange = idx >= s.l && idx <= s.r;
                  const isMid = idx === s.m;
                  return (
                    <div key={idx} className="flex flex-col items-center gap-1">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#1B2028] font-mono text-sm font-extrabold ${
                          isMid
                            ? 'bg-[#F46B45] text-white'
                            : inRange
                              ? 'bg-[#E6F8FA] text-[#1B2028]'
                              : 'opacity-30'
                        }`}
                      >
                        {val}
                      </div>
                      <span className="font-mono text-[10px]">
                        {isMid ? 'MID' : idx === s.l ? 'L' : idx === s.r ? 'R' : idx}
                      </span>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-center text-xs font-bold text-[#00A3B8]">{s.note}</p>
            </>
          );
        })()}

        {algoKind === 'bst' && (() => {
          const s = bstSteps[stepIndex];
          return (
            <>
              <svg viewBox="0 0 360 190" className="mx-auto w-full max-w-md">
                {s.nodes.map((n) =>
                  n.px !== undefined && n.py !== undefined ? (
                    <line
                      key={`e-${n.val}`}
                      x1={n.px}
                      y1={n.py}
                      x2={n.x}
                      y2={n.y}
                      stroke="#94A3B8"
                      strokeWidth={2}
                    />
                  ) : null
                )}
                {s.nodes.map((n) => (
                  <g key={n.val}>
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={16}
                      fill={n.val === s.activeVal ? '#F46B45' : '#00A3B8'}
                      stroke="#1B2028"
                      strokeWidth={2}
                    />
                    <text
                      x={n.x}
                      y={n.y + 4}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize={12}
                      fontWeight={800}
                    >
                      {n.val}
                    </text>
                  </g>
                ))}
              </svg>
              <p className="mt-2 text-center text-xs font-bold text-[#00A3B8]">{s.note}</p>
            </>
          );
        })()}

        {algoKind === 'bfs-dfs' && (() => {
          const s = graphSteps[stepIndex];
          const coords: Record<number, [number, number]> = {
            0: [180, 26],
            1: [100, 82],
            2: [260, 82],
            3: [55, 145],
            4: [165, 145],
            5: [260, 145],
          };
          const edges: Array<[number, number]> = [
            [0, 1],
            [0, 2],
            [1, 3],
            [1, 4],
            [2, 5],
            [4, 5],
          ];
          return (
            <>
              <svg viewBox="0 0 360 175" className="mx-auto w-full max-w-md">
                {edges.map(([u, v]) => (
                  <line
                    key={`${u}-${v}`}
                    x1={coords[u][0]}
                    y1={coords[u][1]}
                    x2={coords[v][0]}
                    y2={coords[v][1]}
                    stroke="#94A3B8"
                    strokeWidth={2}
                  />
                ))}
                {[0, 1, 2, 3, 4, 5].map((u) => {
                  const isCur = s.current === u;
                  const isVis = s.visited.includes(u);
                  return (
                    <g key={u}>
                      <circle
                        cx={coords[u][0]}
                        cy={coords[u][1]}
                        r={17}
                        fill={isCur ? '#F46B45' : isVis ? '#00A3B8' : '#E2E8F0'}
                        stroke="#1B2028"
                        strokeWidth={2}
                      />
                      <text
                        x={coords[u][0]}
                        y={coords[u][1] + 4}
                        textAnchor="middle"
                        fill={isCur || isVis ? '#FFFFFF' : '#1B2028'}
                        fontSize={12}
                        fontWeight={800}
                      >
                        {u}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <p className="mt-2 text-center text-xs font-bold text-[#00A3B8]">{s.note}</p>
            </>
          );
        })()}

        {algoKind === 'cpu-rr' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex gap-1.5">
                {(['FCFS', 'SJF', 'RR'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setCpuPolicy(p)}
                    className={`rounded-lg border px-2.5 py-1 font-extrabold ${
                      cpuPolicy === p ? 'border-[#1B2028] bg-[#00A3B8] text-white' : ''
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              {cpuPolicy === 'RR' && (
                <label className="flex items-center gap-2 font-mono font-bold">
                  TQ={cpuTq}
                  <input
                    type="range"
                    min={1}
                    max={8}
                    value={cpuTq}
                    onChange={(e) => setCpuTq(Number(e.target.value))}
                    className="accent-[#F46B45]"
                  />
                </label>
              )}
            </div>
            <div className="flex h-11 w-full overflow-hidden rounded-xl border-2 border-[#1B2028]">
              {cpuGantt.blocks.map((b, i) => (
                <div
                  key={`${b.id}-${i}`}
                  style={{
                    width: `${((b.end - b.start) / cpuGantt.totalT) * 100}%`,
                    backgroundColor: b.color,
                  }}
                  className="flex flex-col items-center justify-center border-r border-black/25 text-[10px] font-extrabold text-white last:border-r-0"
                >
                  <span>{b.id}</span>
                  <span className="font-mono text-[9px] opacity-85">
                    {b.start}–{b.end}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between font-mono text-xs font-bold text-[#00A3B8]">
              <span>Processes: P1(8), P2(4), P3(5)</span>
              <span>
                Avg WT: {cpuGantt.avgWt} · Avg TAT: {cpuGantt.avgTat}
              </span>
            </div>
          </div>
        )}

        {algoKind === 'page-grid' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex gap-1.5">
                {(['FIFO', 'LRU'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPagePolicy(p)}
                    className={`rounded-lg border px-2.5 py-1 font-extrabold ${
                      pagePolicy === p ? 'border-[#1B2028] bg-[#00A3B8] text-white' : ''
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <div className="flex gap-1.5 font-mono">
                {[3, 4].map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setPageFrames(f)}
                    className={`rounded-lg border px-2.5 py-1 font-bold ${
                      pageFrames === f ? 'border-[#1B2028] bg-[#F46B45] text-white' : ''
                    }`}
                  >
                    {f} Frames
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-12">
              {pageSteps.map((st, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg border p-1.5 text-center font-mono text-[10px] ${
                    st.hit
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                      : 'border-[#F46B45]/40 bg-[#FFF3EE] text-[#1B2028]'
                  }`}
                >
                  <div className="font-extrabold">Ref {st.page}</div>
                  <div className="my-1 space-y-0.5">
                    {Array.from({ length: pageFrames }).map((_, r) => (
                      <div key={r} className="rounded bg-white/80 px-1">
                        {st.frames[r] ?? '-'}
                      </div>
                    ))}
                  </div>
                  <div className="font-extrabold">{st.hit ? 'HIT' : 'FAULT'}</div>
                </div>
              ))}
            </div>
            <p className="text-center font-mono text-xs font-bold text-[#F46B45]">
              Total Page Faults ({pagePolicy}, F={pageFrames}):{' '}
              {pageSteps[pageSteps.length - 1]?.faults ?? 0}
              {pagePolicy === 'FIFO' && pageFrames === 4 ? " (Belady's Anomaly!)" : ''}
            </p>
          </div>
        )}

        {algoKind === 'banker' && (() => {
          const s = bankerData.steps[stepIndex];
          return (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span>
                  Work = <strong>[{s.work.join(', ')}]</strong>
                </span>
                <span className="text-[#00A3B8]">
                  Safe Sequence: <strong>{s.seq.length ? s.seq.join(' → ') : '...'}</strong>
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5 font-mono text-[11px]">
                {bankerData.need.map((nd, i) => (
                  <div
                    key={i}
                    className={`rounded-xl border-2 p-2 text-center ${
                      s.picked === i
                        ? 'border-[#1B2028] bg-[#FFD5C8] text-[#1B2028]'
                        : s.finish[i]
                          ? 'border-[#00A3B8] bg-[#E6F8FA] text-[#1B2028]'
                          : 'border-[#1B2028]/15'
                    }`}
                  >
                    <div className="font-extrabold">P{i}</div>
                    <div className="text-[10px]">Alloc [{bankerData.alloc[i].join(',')}]</div>
                    <div className="text-[10px] font-bold">Need [{nd.join(',')}]</div>
                    <div className="mt-1 text-[10px]">{s.finish[i] ? 'Done ✓' : 'Waiting'}</div>
                  </div>
                ))}
              </div>
              <p className="text-center text-xs font-bold text-[#00A3B8]">{s.note}</p>
            </div>
          );
        })()}

        {maxSteps > 1 && (
          <div className="mt-4 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setAlgoStep(0)}
              className="inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
            <button
              type="button"
              onClick={() => setAlgoStep((s) => Math.min(maxSteps - 1, s + 1))}
              className="inline-flex items-center gap-1 rounded-xl border-2 border-[#1B2028] bg-[#00A3B8] px-4 py-1.5 text-xs font-bold text-white"
            >
              <Play className="h-3.5 w-3.5" /> Step Forward ({stepIndex + 1}/{maxSteps})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
