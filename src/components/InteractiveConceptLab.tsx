import { useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';

interface InteractiveConceptLabProps {
  chapterId: string;
  isDark: boolean;
}

type ToyKind =
  | 'binary'
  | 'pointer'
  | 'big-o'
  | 'python-basics'
  | 'python-slice'
  | 'fork-tree'
  | 'banker-need'
  | 'rr-sched'
  | 'page-belady'
  | 'disk-scan'
  | 'dbms-isolation'
  | 'ml-threshold';

function resolveToy(chapterId: string): ToyKind {
  if (['ch-00', 'ch-01', 'ch-02', 'ch-03', 'ch-04'].includes(chapterId)) return 'binary';
  if (['ch-05', 'ch-06', 'ch-07', 'ch-08', 'ch-09', 'ch-10', 'ch-11', 'ch-12', 'ch-13', 'ch-14', 'ch-15'].includes(chapterId)) return 'pointer';
  if (['ch-16', 'ch-17', 'ch-18', 'ch-19', 'ch-20', 'ch-21', 'ch-22', 'ch-23'].includes(chapterId)) return 'big-o';
  if (chapterId === 'ch-24' || chapterId === 'ch-42') return 'python-basics';
  if (['ch-25', 'ch-26', 'ch-27', 'ch-28', 'ch-29', 'ch-30', 'ch-31', 'ch-32', 'ch-33', 'ch-34', 'ch-35', 'ch-41', 'ch-43', 'ch-44', 'ch-52', 'ch-53', 'ch-54'].includes(chapterId)) return 'python-slice';
  if (chapterId === 'ch-36') return 'fork-tree';
  if (chapterId === 'ch-37') return 'banker-need';
  if (chapterId === 'ch-38') return 'rr-sched';
  if (chapterId === 'ch-39') return 'page-belady';
  if (chapterId === 'ch-40') return 'disk-scan';
  if (['ch-45', 'ch-46', 'ch-47', 'ch-48', 'ch-49'].includes(chapterId)) return 'dbms-isolation';
  return 'ml-threshold';
}

const BELADY_REF = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];

function calcPageFaults(F: number, mode: 'fifo' | 'lru'): number {
  const frames: number[] = [];
  const last: number[] = [];
  let ptr = 0;
  let faults = 0;
  BELADY_REF.forEach((p, t) => {
    const pos = frames.indexOf(p);
    if (pos !== -1) {
      if (mode === 'lru') last[pos] = t;
      return;
    }
    faults++;
    if (frames.length < F) {
      frames.push(p);
      last.push(t);
    } else if (mode === 'fifo') {
      frames[ptr] = p;
      ptr = (ptr + 1) % F;
    } else {
      let v = 0;
      for (let j = 1; j < F; j++) if (last[j] < last[v]) v = j;
      frames[v] = p;
      last[v] = t;
    }
  });
  return faults;
}

function calcRoundRobinAvgWt(tq: number): { avgWt: string; switches: number } {
  const bt = [10, 5, 8];
  const rem = [...bt];
  let t = 0;
  let done = 0;
  let wtSum = 0;
  let switches = 0;
  while (done < 3) {
    for (let i = 0; i < 3; i++) {
      if (rem[i] === 0) continue;
      const slice = Math.min(rem[i], tq);
      t += slice;
      rem[i] -= slice;
      switches++;
      if (rem[i] === 0) {
        wtSum += t - bt[i];
        done++;
      }
    }
  }
  return { avgWt: (wtSum / 3).toFixed(2), switches };
}

export function InteractiveConceptLab({ chapterId, isDark }: InteractiveConceptLabProps) {
  const kind = resolveToy(chapterId);
  const [val, setVal] = useState(
    kind === 'binary'
      ? 72
      : kind === 'pointer'
        ? 2
        : kind === 'big-o'
          ? 100
          : kind === 'python-basics'
            ? -11
            : kind === 'python-slice'
              ? 4
              : kind === 'fork-tree'
                ? 3
                : kind === 'banker-need'
                  ? 3
                  : kind === 'rr-sched'
                    ? 4
                    : kind === 'page-belady'
                      ? 3
                      : kind === 'dbms-isolation'
                        ? 2
                        : kind === 'ml-threshold'
                          ? 50
                          : 53
  );

  const beladyStats = useMemo(() => {
    if (kind !== 'page-belady') return null;
    return {
      fifo: calcPageFaults(val, 'fifo'),
      lru: calcPageFaults(val, 'lru'),
    };
  }, [kind, val]);

  const rrStats = useMemo(() => {
    if (kind !== 'rr-sched') return null;
    return calcRoundRobinAvgWt(val);
  }, [kind, val]);

  const diskStats = useMemo(() => {
    if (kind !== 'disk-scan') return null;
    const reqs = [98, 183, 37, 122, 14, 124, 65, 67];
    let fcfs = 0;
    let cur = val;
    for (const r of reqs) {
      fcfs += Math.abs(r - cur);
      cur = r;
    }
    const left = reqs.filter((r) => r < val).sort((a, b) => a - b);
    const right = reqs.filter((r) => r >= val).sort((a, b) => a - b);
    const scan = left.length === 0 ? right[right.length - 1] - val : (199 - val) + (199 - left[0]);
    const cscan = left.length === 0 ? right[right.length - 1] - val : (199 - val) + 199 + left[left.length - 1];
    return { fcfs, scan, cscan };
  }, [kind, val]);

  return (
    <div
      className={`mt-3 rounded-xl border p-3 text-xs ${
        isDark ? 'border-slate-800 bg-slate-900/90 text-slate-200' : 'border-[#1B2028]/12 bg-white text-[#1B2028]'
      }`}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#00A3B8]">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Try It Live · What Happens If?
        </span>
        <span className="rounded-full bg-[#FFE8E0] px-2 py-0.5 font-mono text-[10px] font-bold text-[#1B2028]">
          Interactive Toy
        </span>
      </div>

      {kind === 'binary' && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span>Decimal: <strong>{val}</strong> ({String.fromCharCode(val >= 32 && val <= 126 ? val : 63)})</span>
            <span className="text-[#00A3B8]">8-bit Binary: <strong>{val.toString(2).padStart(8, '0')}</strong></span>
          </div>
          <input
            type="range"
            min={0}
            max={127}
            value={val}
            onChange={(e) => setVal(Number(e.target.value))}
            className="w-full accent-[#00A3B8]"
          />
          <p className="text-[11px] opacity-75">
            Slide to <code className="font-mono font-bold">72</code> (<code className="font-mono font-bold">01001000</code> = &apos;H&apos;) or move the slider to watch bits flip!
          </p>
        </div>
      )}

      {kind === 'pointer' && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span>Offset <code className="font-bold">p + {val}</code></span>
            <span className="text-[#00A3B8]">Address: <strong>0x{(0x1000 + val * 4).toString(16).toUpperCase()}</strong> · *(p+{val}) = {[10, 20, 30, 40, 50][val]}</span>
          </div>
          <input
            type="range"
            min={0}
            max={4}
            value={val}
            onChange={(e) => setVal(Number(e.target.value))}
            className="w-full accent-[#00A3B8]"
          />
          <p className="text-[11px] opacity-75">
            Pointer arithmetic jumps by <code className="font-mono font-bold">sizeof(int) = 4 bytes</code> per step, never +1 byte!
          </p>
        </div>
      )}

      {kind === 'big-o' && (
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <span>Input Size N = <strong>{val}</strong></span>
            <span>log2(N): <strong>{Math.ceil(Math.log2(val))}</strong></span>
            <span className="text-[#00A3B8]">N log N: <strong>{(val * Math.ceil(Math.log2(val))).toLocaleString()}</strong></span>
            <span className="text-[#F46B45]">N^2: <strong>{(val * val).toLocaleString()}</strong></span>
          </div>
          <input
            type="range"
            min={10}
            max={1000}
            step={10}
            value={val}
            onChange={(e) => setVal(Number(e.target.value))}
            className="w-full accent-[#F46B45]"
          />
          <p className="text-[11px] opacity-75">
            Drag N toward 1,000: O(N log N) stays ~10,000 ops while O(N^2) explodes to 1,000,000 ops (100x slower!).
          </p>
        </div>
      )}

      {kind === 'python-basics' && (
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <span>x = <strong>{val}</strong></span>
            <span>x / 3 = <strong>{(val / 3).toFixed(2)}</strong></span>
            <span className="text-[#00A3B8]">x // 3 = <strong>{Math.floor(val / 3)}</strong></span>
            <span className="text-[#F46B45]">x % 3 = <strong>{((val % 3) + 3) % 3}</strong></span>
          </div>
          <input
            type="range"
            min={-15}
            max={15}
            value={val}
            onChange={(e) => setVal(Number(e.target.value))}
            className="w-full accent-[#00A3B8]"
          />
          <p className="text-[11px] opacity-75">
            In Python, <code className="font-mono font-bold">/</code> ALWAYS returns a float, whereas <code className="font-mono font-bold">//</code> floors toward negative infinity (e.g. <code className="font-mono font-bold">-11 // 3 == -4</code>, unlike C++ <code className="font-mono font-bold">-11 / 3 == -3</code>!).
          </p>
        </div>
      )}

      {kind === 'python-slice' && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span>Slice <code className="font-bold">nums[1:{val}]</code> on [10,20,30,40,50,60]</span>
            <span className="text-[#00A3B8]">Result: <strong>[{[10, 20, 30, 40, 50, 60].slice(1, val).join(', ')}]</strong></span>
          </div>
          <input
            type="range"
            min={1}
            max={6}
            value={val}
            onChange={(e) => setVal(Number(e.target.value))}
            className="w-full accent-[#00A3B8]"
          />
          <p className="text-[11px] opacity-75">
            Notice stop index <code className="font-mono font-bold">{val}</code> is ALWAYS excluded (<code className="font-mono font-bold">stop - 1</code> is last kept item).
          </p>
        </div>
      )}

      {kind === 'fork-tree' && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span>Consecutive <code className="font-bold">fork()</code> count n = <strong>{val}</strong></span>
            <span className="text-[#00A3B8]">Total: <strong>{1 << val}</strong> · New Children: <strong>{(1 << val) - 1}</strong></span>
          </div>
          <input
            type="range"
            min={0}
            max={6}
            value={val}
            onChange={(e) => setVal(Number(e.target.value))}
            className="w-full accent-[#00A3B8]"
          />
          <p className="text-[11px] opacity-75">
            Every <code className="font-mono font-bold">fork()</code> doubles active processes exponentially (2^n total, 2^n - 1 children).
          </p>
        </div>
      )}

      {kind === 'banker-need' && (() => {
        const alloc = [2, 3, 1];
        const maxNeed = [5, 4, 3];
        const needs = maxNeed.map((m, i) => m - alloc[i]); // [3, 1, 2]
        const canRun = needs.map((n, i) => ({
          p: `P${i}`,
          need: n,
          alloc: alloc[i],
          ok: n <= val,
        }));
        const anySafe = canRun.some((x) => x.ok);
        return (
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
              <span>Available = <strong>{val}</strong></span>
              <span className={anySafe ? 'text-[#00A3B8]' : 'text-[#F46B45]'}>
                {anySafe
                  ? `Safe start: ${canRun.filter((x) => x.ok).map((x) => x.p).join(', ')} (Need <= ${val})`
                  : `UNSAFE / Deadlock Risk! No process has Need <= ${val}`}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={4}
              value={val}
              onChange={(e) => setVal(Number(e.target.value))}
              className="w-full accent-[#00A3B8]"
            />
            <div className="flex gap-1.5 font-mono text-[10px]">
              {canRun.map((x) => (
                <span
                  key={x.p}
                  className={`flex-1 rounded-md border px-2 py-1 text-center font-bold ${
                    x.ok
                      ? 'border-[#00A3B8] bg-[#E6F8FA] text-[#1B2028]'
                      : 'border-red-300 bg-[#FFE4DC] text-red-900'
                  }`}
                >
                  {x.p}: Need={x.need} {x.ok ? `(<= ${val} ✓)` : `(> ${val} ✗)`}
                </span>
              ))}
            </div>
          </div>
        );
      })()}

      {kind === 'rr-sched' && rrStats && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span>Time Quantum tq = <strong>{val}</strong></span>
            <span className="text-[#00A3B8]">Avg WT: <strong>{rrStats.avgWt}</strong> · Context Switches: <strong>{rrStats.switches}</strong></span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={val}
            onChange={(e) => setVal(Number(e.target.value))}
            className="w-full accent-[#00A3B8]"
          />
          <p className="text-[11px] opacity-75">
            Tiny <code className="font-mono font-bold">tq = 1</code> spikes context switches ({calcRoundRobinAvgWt(1).switches} swaps!); huge <code className="font-mono font-bold">tq = 10</code> acts like FCFS.
          </p>
        </div>
      )}

      {kind === 'page-belady' && beladyStats && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span>RAM Frames F = <strong>{val}</strong></span>
            <span className={val === 4 ? 'text-[#F46B45]' : 'text-[#00A3B8]'}>
              FIFO Faults: <strong>{beladyStats.fifo}</strong> {val === 4 ? '(Belady jump 9 -> 10!)' : ''}
            </span>
            <span className="text-[#00A3B8]">LRU Faults: <strong>{beladyStats.lru}</strong></span>
          </div>
          <input
            type="range"
            min={2}
            max={5}
            value={val}
            onChange={(e) => setVal(Number(e.target.value))}
            className="w-full accent-[#F46B45]"
          />
          <p className="text-[11px] opacity-75">
            Slide F from <strong>3 → 4</strong> on Belady&apos;s string to watch FIFO fault MORE while LRU improves cleanly!
          </p>
        </div>
      )}

      {kind === 'disk-scan' && diskStats && (
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <span>Start Head = <strong>{val}</strong></span>
            <span>FCFS: <strong>{diskStats.fcfs}</strong></span>
            <span className="text-[#00A3B8]">SCAN: <strong>{diskStats.scan}</strong></span>
            <span className="text-[#F46B45]">C-SCAN: <strong>{diskStats.cscan}</strong></span>
          </div>
          <input
            type="range"
            min={10}
            max={180}
            value={val}
            onChange={(e) => setVal(Number(e.target.value))}
            className="w-full accent-[#00A3B8]"
          />
          <p className="text-[11px] opacity-75">
            Move initial disk head across cylinders 0..199 to see FCFS zig-zag vs SCAN elevator efficiency!
          </p>
        </div>
      )}

      {kind === 'dbms-isolation' && (() => {
        const levels = [
          { name: 'Read Uncommitted', dirty: 'Possible', nonRep: 'Possible', phantom: 'Possible' },
          { name: 'Read Committed', dirty: 'Blocked', nonRep: 'Possible', phantom: 'Possible' },
          { name: 'Repeatable Read', dirty: 'Blocked', nonRep: 'Blocked', phantom: 'Possible*' },
          { name: 'Serializable', dirty: 'Blocked', nonRep: 'Blocked', phantom: 'Blocked' },
        ];
        const idx = Math.max(0, Math.min(3, val));
        const cur = levels[idx];
        return (
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
              <span>SQL Isolation: <strong className="text-[#00A3B8]">{cur.name}</strong></span>
              <span>Dirty: <strong>{cur.dirty}</strong></span>
              <span>Non-Rep: <strong>{cur.nonRep}</strong></span>
              <span>Phantom: <strong>{cur.phantom}</strong></span>
            </div>
            <input
              type="range"
              min={0}
              max={3}
              value={idx}
              onChange={(e) => setVal(Number(e.target.value))}
              className="w-full accent-[#00A3B8]"
            />
            <p className="text-[11px] opacity-75">
              Slide from 0 (Read Uncommitted) to 3 (Serializable) to see which concurrency anomalies SQL isolation levels block!
            </p>
          </div>
        );
      })()}

      {kind === 'ml-threshold' && (() => {
        const clamped = Math.max(15, Math.min(95, val));
        const th = clamped / 100;
        const probs = [0.92, 0.78, 0.61, 0.52, 0.44, 0.25];
        const truths = [1, 1, 0, 1, 0, 0];
        let tp = 0, fp = 0, fn = 0;
        probs.forEach((p, i) => {
          const pred = p >= th ? 1 : 0;
          if (truths[i] === 1 && pred === 1) tp++;
          if (truths[i] === 0 && pred === 1) fp++;
          if (truths[i] === 1 && pred === 0) fn++;
        });
        const prec = tp + fp > 0 ? tp / (tp + fp) : 0;
        const rec = tp + fn > 0 ? tp / (tp + fn) : 0;
        const f1 = prec + rec > 0 ? (2 * prec * rec) / (prec + rec) : 0;
        return (
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
              <span>Threshold = <strong>{th.toFixed(2)}</strong></span>
              <span className="text-[#00A3B8]">Precision: <strong>{prec.toFixed(2)}</strong></span>
              <span className="text-[#F46B45]">Recall: <strong>{rec.toFixed(2)}</strong></span>
              <span>F1: <strong>{f1.toFixed(2)}</strong></span>
            </div>
            <input
              type="range"
              min={15}
              max={95}
              value={clamped}
              onChange={(e) => setVal(Number(e.target.value))}
              className="w-full accent-[#F46B45]"
            />
            <p className="text-[11px] opacity-75">
              Raising classifier threshold raises <strong>Precision</strong> (fewer false alarms) while lowering <strong>Recall</strong>!
            </p>
          </div>
        );
      })()}
    </div>
  );
}
