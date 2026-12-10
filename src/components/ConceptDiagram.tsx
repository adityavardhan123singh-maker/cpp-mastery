interface ConceptDiagramProps {
  chapterId: string;
  conceptIndex: number;
  isDark: boolean;
}

type DiagramKind =
  | 'arch-ram'
  | 'flowchart'
  | 'branch-loop'
  | 'array-stack'
  | 'pointer-heap'
  | 'oop-diamond'
  | 'stl-pillars'
  | 'linked-queue'
  | 'bst-graph'
  | 'daa-dp'
  | 'python-sticky'
  | 'numpy-pandas'
  | 'sockets-lock'
  | 'dfa-sympy'
  | 'tkinter-events'
  | 'os-sync-banker'
  | 'os-sched-disk'
  | 'dbms-acid'
  | 'ds-ml';

function resolveDiagram(chapterId: string, conceptIndex: number): DiagramKind {
  if (chapterId === 'ch-00') return conceptIndex === 3 ? 'branch-loop' : conceptIndex === 1 ? 'flowchart' : 'arch-ram';
  if (chapterId === 'ch-01') return 'flowchart';
  if (chapterId === 'ch-02') return 'arch-ram';
  if (chapterId === 'ch-03' || chapterId === 'ch-04') return 'branch-loop';
  if (chapterId === 'ch-05' || chapterId === 'ch-06') return 'array-stack';
  if (chapterId === 'ch-07' || chapterId === 'ch-08') return 'pointer-heap';
  if (['ch-09', 'ch-10', 'ch-11', 'ch-12'].includes(chapterId)) return 'oop-diamond';
  if (['ch-13', 'ch-14', 'ch-15'].includes(chapterId)) return 'stl-pillars';
  if (chapterId === 'ch-16' || chapterId === 'ch-17') return 'linked-queue';
  if (chapterId === 'ch-18' || chapterId === 'ch-19') return 'bst-graph';
  if (['ch-20', 'ch-21', 'ch-22', 'ch-23'].includes(chapterId)) return 'daa-dp';
  if (['ch-24', 'ch-25', 'ch-28', 'ch-32', 'ch-52', 'ch-53'].includes(chapterId)) return 'python-sticky';
  if (chapterId === 'ch-26' || chapterId === 'ch-27') return 'numpy-pandas';
  if (chapterId === 'ch-29') return 'sockets-lock';
  if (chapterId === 'ch-30') return 'dfa-sympy';
  if (chapterId === 'ch-31' || chapterId === 'ch-34') return 'tkinter-events';
  if (chapterId === 'ch-33' || chapterId === 'ch-54') return 'oop-diamond';
  if (chapterId === 'ch-36' || chapterId === 'ch-37') return 'os-sync-banker';
  if (chapterId === 'ch-38' || chapterId === 'ch-39' || chapterId === 'ch-40') return 'os-sched-disk';
  if (['ch-41', 'ch-42', 'ch-43', 'ch-44', 'ch-50', 'ch-51'].includes(chapterId)) return 'ds-ml';
  if (['ch-45', 'ch-46', 'ch-47', 'ch-48', 'ch-49'].includes(chapterId)) return 'dbms-acid';
  return 'stl-pillars';
}

export function ConceptDiagram({
  chapterId,
  conceptIndex,
  isDark,
}: ConceptDiagramProps) {
  const kind = resolveDiagram(chapterId, conceptIndex);
  const ink = isDark ? '#E2E8F0' : '#1B2028';
  const cardBg = isDark ? '#0F172A' : '#FFFFFF';
  const peach = isDark ? '#3B231D' : '#FFD5C8';
  const tealBg = isDark ? '#10353D' : '#E6F8FA';
  const coral = '#F46B45';
  const teal = '#00A3B8';

  return (
    <div
      className={`mt-3 overflow-hidden rounded-xl border p-2.5 ${
        isDark ? 'border-slate-800 bg-slate-950/60' : 'border-[#1B2028]/12 bg-white'
      }`}
    >
      <div className="mb-1 flex items-center justify-between px-1 text-[10px] font-extrabold uppercase tracking-wider opacity-60">
        <span>Visual Mental Picture</span>
        <span>Diagram</span>
      </div>

      <svg
        viewBox="0 0 460 132"
        className="h-auto w-full select-none"
        role="img"
        aria-label={`Visual diagram for ${kind}`}
      >
        <defs>
          <marker
            id="arrow-ink"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill={ink} />
          </marker>
          <marker
            id="arrow-teal"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill={teal} />
          </marker>
        </defs>

        {kind === 'arch-ram' && (
          <g fontFamily="sans-serif" fontSize="11" fontWeight="700">
            <rect x="14" y="26" width="96" height="76" rx="10" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="62" y="50" textAnchor="middle" fill={coral}>Keyboard</text>
            <text x="62" y="70" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="10">cin &gt;&gt; x</text>
            <text x="62" y="88" textAnchor="middle" fill={ink} fontSize="9" opacity="0.7">Input</text>

            <line x1="112" y1="64" x2="152" y2="64" stroke={ink} strokeWidth="2" markerEnd="url(#arrow-ink)" />

            <rect x="156" y="16" width="148" height="96" rx="12" fill={tealBg} stroke={ink} strokeWidth="2" />
            <text x="230" y="36" textAnchor="middle" fill={teal}>RAM (Desk Boxes)</text>
            <rect x="174" y="46" width="112" height="52" rx="8" fill={cardBg} stroke={teal} strokeWidth="1.8" />
            <text x="230" y="66" textAnchor="middle" fill={ink} fontFamily="monospace">int coins = 8;</text>
            <text x="230" y="86" textAnchor="middle" fill={coral} fontSize="10">CPU adds 5 + 3 -&gt; 8</text>

            <line x1="306" y1="64" x2="346" y2="64" stroke={ink} strokeWidth="2" markerEnd="url(#arrow-ink)" />

            <rect x="350" y="26" width="96" height="76" rx="10" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="398" y="50" textAnchor="middle" fill={coral}>Screen</text>
            <text x="398" y="70" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="10">cout &lt;&lt; x</text>
            <text x="398" y="88" textAnchor="middle" fill={ink} fontSize="9" opacity="0.7">Output</text>
          </g>
        )}

        {kind === 'flowchart' && (
          <g fontFamily="sans-serif" fontSize="10" fontWeight="700">
            <rect x="14" y="44" width="66" height="40" rx="20" fill={teal} stroke={ink} strokeWidth="2" />
            <text x="47" y="68" textAnchor="middle" fill="#fff">START</text>
            <line x1="82" y1="64" x2="104" y2="64" stroke={ink} strokeWidth="2" markerEnd="url(#arrow-ink)" />

            <polygon points="114,44 190,44 176,84 100,84" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="146" y="68" textAnchor="middle" fill={ink}>Input a, b</text>
            <line x1="186" y1="64" x2="208" y2="64" stroke={ink} strokeWidth="2" markerEnd="url(#arrow-ink)" />

            <rect x="212" y="42" width="88" height="44" rx="6" fill={tealBg} stroke={ink} strokeWidth="2" />
            <text x="256" y="68" textAnchor="middle" fill={ink}>sum = a + b</text>
            <line x1="302" y1="64" x2="324" y2="64" stroke={ink} strokeWidth="2" markerEnd="url(#arrow-ink)" />

            <polygon points="364,34 402,64 364,94 326,64" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="364" y="68" textAnchor="middle" fill={ink} fontSize="9">sum&gt;0?</text>
            <line x1="404" y1="64" x2="420" y2="64" stroke={ink} strokeWidth="2" markerEnd="url(#arrow-ink)" />

            <circle cx="436" cy="64" r="16" fill={coral} stroke={ink} strokeWidth="2" />
            <text x="436" y="67" textAnchor="middle" fill="#fff" fontSize="8">END</text>
          </g>
        )}

        {kind === 'branch-loop' && (
          <g fontFamily="sans-serif" fontSize="10" fontWeight="700">
            <polygon points="90,26 146,64 90,102 34,64" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="90" y="67" textAnchor="middle" fill={ink}>cond?</text>

            <path d="M 148 56 L 198 34" stroke={teal} strokeWidth="2" fill="none" markerEnd="url(#arrow-teal)" />
            <text x="166" y="38" fill={teal} fontSize="9">True</text>
            <rect x="202" y="16" width="108" height="36" rx="8" fill={tealBg} stroke={ink} strokeWidth="1.8" />
            <text x="256" y="38" textAnchor="middle" fill={ink}>Run if-block</text>

            <path d="M 148 72 L 198 96" stroke={coral} strokeWidth="2" fill="none" markerEnd="url(#arrow-ink)" />
            <text x="150" y="96" fill={coral} fontSize="9">False</text>
            <rect x="202" y="80" width="108" height="36" rx="8" fill={cardBg} stroke={ink} strokeWidth="1.8" />
            <text x="256" y="102" textAnchor="middle" fill={ink}>Run else / exit</text>

            <path d="M 312 34 C 348 34, 348 6, 90 10 L 90 22" stroke={teal} strokeWidth="1.8" strokeDasharray="4 3" fill="none" markerEnd="url(#arrow-teal)" />
            <text x="398" y="34" textAnchor="middle" fill={teal} fontSize="10">Loop repeats</text>
            <text x="398" y="48" textAnchor="middle" fill={ink} fontSize="9" opacity="0.7">until False</text>
          </g>
        )}

        {kind === 'array-stack' && (
          <g fontFamily="monospace" fontSize="11" fontWeight="700">
            <text x="20" y="24" fill={teal} fontFamily="sans-serif">Contiguous Array Blocks (1D Memory + Stack Call)</text>
            {['10', '20', '30', '40', '\\0'].map((val, i) => (
              <g key={i} transform={`translate(${24 + i * 82}, 36)`}>
                <rect width="74" height="44" rx="8" fill={i === 4 ? peach : tealBg} stroke={ink} strokeWidth="2" />
                <text x="37" y="27" textAnchor="middle" fill={ink}>{val}</text>
                <text x="37" y="59" textAnchor="middle" fill={ink} fontSize="9" opacity="0.7">
                  idx [{i}]
                </text>
                <text x="37" y="72" textAnchor="middle" fill={coral} fontSize="8">
                  0x{100 + i * 4}
                </text>
              </g>
            ))}
          </g>
        )}

        {kind === 'pointer-heap' && (
          <g fontFamily="monospace" fontSize="11" fontWeight="700">
            <rect x="26" y="34" width="144" height="66" rx="10" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="98" y="54" textAnchor="middle" fill={coral} fontFamily="sans-serif" fontSize="10">STACK · Pointer</text>
            <text x="98" y="74" textAnchor="middle" fill={ink}>int* p = 0x4A00</text>

            <path d="M 172 67 C 215 67, 225 67, 268 67" stroke={teal} strokeWidth="2.5" fill="none" markerEnd="url(#arrow-teal)" />
            <text x="220" y="54" textAnchor="middle" fill={teal} fontFamily="sans-serif" fontSize="10">*p dereference</text>

            <rect x="274" y="34" width="160" height="66" rx="10" fill={tealBg} stroke={ink} strokeWidth="2" />
            <text x="354" y="54" textAnchor="middle" fill={teal} fontFamily="sans-serif" fontSize="10">HEAP · new int(99)</text>
            <text x="354" y="74" textAnchor="middle" fill={ink}>value: 99 @ 0x4A00</text>
            <text x="354" y="90" textAnchor="middle" fill={coral} fontSize="9" fontFamily="sans-serif">Pair with delete p!</text>
          </g>
        )}

        {kind === 'oop-diamond' && (
          <g fontFamily="sans-serif" fontSize="10" fontWeight="700">
            <rect x="176" y="10" width="108" height="28" rx="8" fill={teal} stroke={ink} strokeWidth="2" />
            <text x="230" y="28" textAnchor="middle" fill="#fff">Base (virtual)</text>

            <line x1="205" y1="38" x2="145" y2="54" stroke={ink} strokeWidth="1.8" />
            <line x1="255" y1="38" x2="315" y2="54" stroke={ink} strokeWidth="1.8" />

            <rect x="86" y="54" width="110" height="28" rx="8" fill={tealBg} stroke={ink} strokeWidth="1.8" />
            <text x="141" y="72" textAnchor="middle" fill={ink}>Derived A</text>
            <rect x="264" y="54" width="110" height="28" rx="8" fill={tealBg} stroke={ink} strokeWidth="1.8" />
            <text x="319" y="72" textAnchor="middle" fill={ink}>Derived B</text>

            <line x1="145" y1="82" x2="205" y2="96" stroke={ink} strokeWidth="1.8" />
            <line x1="315" y1="82" x2="255" y2="96" stroke={ink} strokeWidth="1.8" />

            <rect x="166" y="96" width="128" height="28" rx="8" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="230" y="114" textAnchor="middle" fill={ink}>Child (1 Base copy)</text>
          </g>
        )}

        {kind === 'stl-pillars' && (
          <g fontFamily="sans-serif" fontSize="10" fontWeight="700">
            <rect x="16" y="34" width="96" height="62" rx="10" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="64" y="60" textAnchor="middle" fill={coral}>Containers</text>
            <text x="64" y="78" textAnchor="middle" fill={ink} fontSize="9">vector / deque / map</text>

            <line x1="114" y1="65" x2="136" y2="65" stroke={ink} strokeWidth="2" markerEnd="url(#arrow-ink)" />

            <rect x="140" y="34" width="88" height="62" rx="10" fill={tealBg} stroke={ink} strokeWidth="2" />
            <text x="184" y="60" textAnchor="middle" fill={teal}>Iterators</text>
            <text x="184" y="78" textAnchor="middle" fill={ink} fontSize="9">begin()..end()</text>

            <line x1="230" y1="65" x2="252" y2="65" stroke={ink} strokeWidth="2" markerEnd="url(#arrow-ink)" />

            <rect x="256" y="34" width="96" height="62" rx="10" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="304" y="60" textAnchor="middle" fill={coral}>Algorithms</text>
            <text x="304" y="78" textAnchor="middle" fill={ink} fontSize="9">sort / bisect / heap</text>

            <line x1="354" y1="65" x2="376" y2="65" stroke={ink} strokeWidth="2" markerEnd="url(#arrow-ink)" />

            <rect x="380" y="34" width="66" height="62" rx="10" fill={teal} stroke={ink} strokeWidth="2" />
            <text x="413" y="68" textAnchor="middle" fill="#fff">Output</text>
          </g>
        )}

        {kind === 'linked-queue' && (
          <g fontFamily="monospace" fontSize="11" fontWeight="700">
            <text x="20" y="24" fill={teal} fontFamily="sans-serif">Linked Nodes &amp; LIFO Stack / FIFO Queue</text>
            {[10, 20, 30].map((v, i) => (
              <g key={v} transform={`translate(${24 + i * 130}, 44)`}>
                <rect width="52" height="42" rx="6" fill={tealBg} stroke={ink} strokeWidth="2" />
                <text x="26" y="26" textAnchor="middle" fill={ink}>{v}</text>
                <rect x="52" width="38" height="42" rx="6" fill={peach} stroke={ink} strokeWidth="2" />
                <text x="71" y="26" textAnchor="middle" fill={coral} fontSize="9">next</text>
                <line x1="92" y1="21" x2="124" y2="21" stroke={ink} strokeWidth="2" markerEnd="url(#arrow-ink)" />
              </g>
            ))}
            <text x="424" y="69" textAnchor="middle" fill={coral}>NULL</text>
          </g>
        )}

        {kind === 'bst-graph' && (
          <g fontFamily="monospace" fontSize="11" fontWeight="700">
            <circle cx="230" cy="28" r="18" fill={teal} stroke={ink} strokeWidth="2" />
            <text x="230" y="32" textAnchor="middle" fill="#fff">50</text>

            <line x1="214" y1="40" x2="152" y2="68" stroke={ink} strokeWidth="2" />
            <line x1="246" y1="40" x2="308" y2="68" stroke={ink} strokeWidth="2" />

            <circle cx="140" cy="76" r="17" fill={tealBg} stroke={ink} strokeWidth="2" />
            <text x="140" y="80" textAnchor="middle" fill={ink}>30</text>
            <circle cx="320" cy="76" r="17" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="320" y="80" textAnchor="middle" fill={ink}>70</text>

            <text x="140" y="114" textAnchor="middle" fill={teal} fontFamily="sans-serif" fontSize="9">Left &lt; Root</text>
            <text x="320" y="114" textAnchor="middle" fill={coral} fontFamily="sans-serif" fontSize="9">Right &gt; Root (AVL balanced)</text>
          </g>
        )}

        {kind === 'daa-dp' && (
          <g fontFamily="sans-serif" fontSize="10" fontWeight="700">
            <rect x="176" y="12" width="108" height="26" rx="8" fill={teal} stroke={ink} strokeWidth="2" />
            <text x="230" y="29" textAnchor="middle" fill="#fff">Problem T(n)</text>

            <line x1="205" y1="38" x2="128" y2="56" stroke={ink} strokeWidth="1.8" />
            <line x1="255" y1="38" x2="332" y2="56" stroke={ink} strokeWidth="1.8" />

            <rect x="66" y="56" width="110" height="26" rx="8" fill={peach} stroke={ink} strokeWidth="1.8" />
            <text x="121" y="73" textAnchor="middle" fill={ink}>Sub T(n/2)</text>
            <rect x="284" y="56" width="110" height="26" rx="8" fill={peach} stroke={ink} strokeWidth="1.8" />
            <text x="339" y="73" textAnchor="middle" fill={ink}>Sub T(n/2)</text>

            <rect x="142" y="96" width="176" height="26" rx="8" fill={tealBg} stroke={ink} strokeWidth="1.8" />
            <text x="230" y="113" textAnchor="middle" fill={ink}>Combine / DP Table Memoize</text>
          </g>
        )}

        {kind === 'python-sticky' && (
          <g fontFamily="sans-serif" fontSize="11" fontWeight="700">
            <rect x="24" y="32" width="90" height="68" rx="10" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="69" y="58" textAnchor="middle" fill={coral}>Name Tag</text>
            <text x="69" y="78" textAnchor="middle" fill={ink} fontFamily="monospace">x = 10</text>

            <line x1="116" y1="66" x2="162" y2="66" stroke={teal} strokeWidth="2.2" markerEnd="url(#arrow-teal)" />

            <rect x="168" y="24" width="116" height="84" rx="12" fill={tealBg} stroke={ink} strokeWidth="2" />
            <text x="226" y="52" textAnchor="middle" fill={teal}>Heap Object</text>
            <text x="226" y="74" textAnchor="middle" fill={ink} fontFamily="monospace">int(10)</text>
            <text x="226" y="94" textAnchor="middle" fill={ink} fontSize="9" opacity="0.7">dynamic type!</text>

            <rect x="314" y="32" width="124" height="68" rx="10" fill={cardBg} stroke={teal} strokeWidth="1.8" />
            <text x="376" y="56" textAnchor="middle" fill={teal} fontSize="10">Pure Pipeline</text>
            <text x="376" y="76" textAnchor="middle" fill={ink} fontSize="9" fontFamily="monospace">filter-&gt;map-&gt;sum</text>
          </g>
        )}

        {kind === 'numpy-pandas' && (
          <g fontFamily="sans-serif" fontSize="10" fontWeight="700">
            <rect x="30" y="28" width="166" height="78" rx="10" fill={tealBg} stroke={ink} strokeWidth="2" />
            <text x="113" y="48" textAnchor="middle" fill={teal}>Pandas DataFrame Grid</text>
            <rect x="46" y="56" width="60" height="36" rx="6" fill={cardBg} stroke={teal} strokeWidth="1.5" />
            <text x="76" y="78" textAnchor="middle" fill={ink} fontSize="9">axis=0 ↓</text>
            <rect x="116" y="56" width="64" height="36" rx="6" fill={peach} stroke={coral} strokeWidth="1.5" />
            <text x="148" y="78" textAnchor="middle" fill={ink} fontSize="9">axis=1 →</text>

            <rect x="234" y="28" width="196" height="78" rx="10" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="332" y="52" textAnchor="middle" fill={coral}>NumPy Slice View</text>
            <text x="332" y="72" textAnchor="middle" fill={ink} fontFamily="monospace">arr[1:3] shares RAM</text>
            <text x="332" y="90" textAnchor="middle" fill={ink} fontSize="9" opacity="0.75">Use .copy() to detach</text>
          </g>
        )}

        {kind === 'sockets-lock' && (
          <g fontFamily="sans-serif" fontSize="10" fontWeight="700">
            <rect x="22" y="28" width="136" height="76" rx="10" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="90" y="50" textAnchor="middle" fill={coral}>TCP Client</text>
            <text x="90" y="70" textAnchor="middle" fill={ink} fontFamily="monospace">socket -&gt; connect</text>
            <text x="90" y="88" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">send() / recv()</text>

            <line x1="162" y1="54" x2="288" y2="54" stroke={teal} strokeWidth="2.2" markerEnd="url(#arrow-teal)" />
            <line x1="288" y1="78" x2="162" y2="78" stroke={ink} strokeWidth="2" markerEnd="url(#arrow-ink)" />
            <text x="225" y="44" textAnchor="middle" fill={teal} fontSize="9">SOCK_STREAM :9999</text>

            <rect x="292" y="22" width="146" height="88" rx="10" fill={tealBg} stroke={ink} strokeWidth="2" />
            <text x="365" y="44" textAnchor="middle" fill={teal}>TCP Server</text>
            <text x="365" y="64" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">bind -&gt; listen</text>
            <text x="365" y="82" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">accept() + Lock</text>
          </g>
        )}

        {kind === 'dfa-sympy' && (
          <g fontFamily="monospace" fontSize="11" fontWeight="700">
            <line x1="18" y1="64" x2="54" y2="64" stroke={ink} strokeWidth="2" markerEnd="url(#arrow-ink)" />
            <circle cx="80" cy="64" r="22" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="80" y="68" textAnchor="middle" fill={ink}>q0</text>
            <line x1="104" y1="64" x2="168" y2="64" stroke={teal} strokeWidth="2.2" markerEnd="url(#arrow-teal)" />
            <text x="136" y="54" textAnchor="middle" fill={teal}>1</text>

            <circle cx="196" cy="64" r="24" fill={tealBg} stroke={ink} strokeWidth="2" />
            <circle cx="196" cy="64" r="18" fill="none" stroke={teal} strokeWidth="2" />
            <text x="196" y="68" textAnchor="middle" fill={ink}>q1</text>

            <rect x="250" y="28" width="190" height="72" rx="10" fill={tealBg} stroke={ink} strokeWidth="2" />
            <text x="345" y="52" textAnchor="middle" fill={teal} fontFamily="sans-serif">SymPy Exact CAS</text>
            <text x="345" y="74" textAnchor="middle" fill={ink} fontSize="10">integrate -&gt; 11/3</text>
          </g>
        )}

        {kind === 'tkinter-events' && (
          <g fontFamily="sans-serif" fontSize="10" fontWeight="700">
            <rect x="20" y="26" width="128" height="78" rx="10" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="84" y="48" textAnchor="middle" fill={coral}>Click / Event</text>
            <text x="84" y="68" textAnchor="middle" fill={ink} fontFamily="monospace">command=fn</text>
            <text x="84" y="88" textAnchor="middle" fill={ink} fontSize="9">mainloop() polls</text>

            <line x1="152" y1="65" x2="200" y2="65" stroke={teal} strokeWidth="2.2" markerEnd="url(#arrow-teal)" />

            <rect x="204" y="24" width="234" height="82" rx="10" fill={tealBg} stroke={ink} strokeWidth="2" />
            <text x="321" y="44" textAnchor="middle" fill={teal}>Tkinter Grid(row, col)</text>
            <rect x="220" y="54" width="90" height="36" rx="6" fill={cardBg} stroke={ink} strokeWidth="1.5" />
            <text x="265" y="76" textAnchor="middle" fill={ink} fontSize="9">row=0, col=0</text>
            <rect x="322" y="54" width="98" height="36" rx="6" fill={peach} stroke={ink} strokeWidth="1.5" />
            <text x="371" y="76" textAnchor="middle" fill={ink} fontSize="9">IntVar / Scale</text>
          </g>
        )}

        {kind === 'os-sync-banker' && (
          <g fontFamily="sans-serif" fontSize="10" fontWeight="700">
            <rect x="18" y="22" width="176" height="88" rx="10" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="106" y="42" textAnchor="middle" fill={coral}>fork() Tree &amp; Semaphores</text>
            <text x="106" y="64" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">Parent -&gt; Child (2^n procs)</text>
            <text x="106" y="84" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">sem_wait(&amp;wrt) ... sem_post</text>

            <line x1="198" y1="66" x2="236" y2="66" stroke={teal} strokeWidth="2.2" markerEnd="url(#arrow-teal)" />

            <rect x="242" y="22" width="200" height="88" rx="10" fill={tealBg} stroke={ink} strokeWidth="2" />
            <text x="342" y="42" textAnchor="middle" fill={teal}>Banker&apos;s Safe Loop</text>
            <text x="342" y="64" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">Need = Max - Alloc &lt;= Work?</text>
            <text x="342" y="84" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">Work += Alloc[i] -&gt; SafeSeq!</text>
          </g>
        )}

        {kind === 'os-sched-disk' && (
          <g fontFamily="sans-serif" fontSize="10" fontWeight="700">
            <rect x="18" y="22" width="202" height="88" rx="10" fill={tealBg} stroke={ink} strokeWidth="2" />
            <text x="119" y="42" textAnchor="middle" fill={teal}>CPU Gantt &amp; RAM Frames</text>
            <rect x="30" y="54" width="54" height="24" rx="4" fill={cardBg} stroke={ink} strokeWidth="1.5" />
            <text x="57" y="70" textAnchor="middle" fill={ink} fontSize="9">P0 (tq)</text>
            <rect x="90" y="54" width="54" height="24" rx="4" fill={peach} stroke={coral} strokeWidth="1.5" />
            <text x="117" y="70" textAnchor="middle" fill={ink} fontSize="9">P1 (tq)</text>
            <rect x="150" y="54" width="56" height="24" rx="4" fill={cardBg} stroke={teal} strokeWidth="1.5" />
            <text x="178" y="70" textAnchor="middle" fill={ink} fontSize="9">LRU/LFU</text>
            <text x="119" y="96" textAnchor="middle" fill={ink} fontSize="8">WT = CT - AT - BT · Best-Fit</text>

            <rect x="234" y="22" width="208" height="88" rx="10" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="338" y="42" textAnchor="middle" fill={coral}>Disk Arm SCAN / C-SCAN</text>
            <line x1="252" y1="68" x2="424" y2="68" stroke={ink} strokeWidth="2" markerEnd="url(#arrow-ink)" />
            <circle cx="290" cy="68" r="5" fill={teal} />
            <circle cx="355" cy="68" r="5" fill={coral} />
            <circle cx="404" cy="68" r="5" fill={teal} />
            <text x="338" y="94" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">0 ... head ... diskSize-1</text>
          </g>
        )}

        {kind === 'dbms-acid' && (
          <g fontFamily="sans-serif" fontSize="10" fontWeight="700">
            <rect x="16" y="20" width="132" height="92" rx="10" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="82" y="40" textAnchor="middle" fill={coral}>Relational Schema</text>
            <text x="82" y="60" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">PK -&gt; FK Cascade</text>
            <text x="82" y="78" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">1NF-&gt;2NF-&gt;3NF-&gt;BCNF</text>
            <text x="82" y="96" textAnchor="middle" fill={ink} fontSize="8">X+ == R Superkey</text>

            <line x1="152" y1="66" x2="180" y2="66" stroke={teal} strokeWidth="2.2" markerEnd="url(#arrow-teal)" />

            <rect x="184" y="20" width="128" height="92" rx="10" fill={tealBg} stroke={ink} strokeWidth="2" />
            <text x="248" y="40" textAnchor="middle" fill={teal}>SQL + Algebra</text>
            <text x="248" y="60" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">WHERE -&gt; GROUP BY</text>
            <text x="248" y="78" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">HAVING -&gt; SELECT</text>
            <text x="248" y="96" textAnchor="middle" fill={ink} fontSize="8">B+ Tree Leaf Links</text>

            <line x1="316" y1="66" x2="342" y2="66" stroke={teal} strokeWidth="2.2" markerEnd="url(#arrow-teal)" />

            <rect x="346" y="20" width="98" height="92" rx="10" fill={cardBg} stroke={ink} strokeWidth="2" />
            <text x="395" y="40" textAnchor="middle" fill={coral}>ACID / WAL</text>
            <text x="395" y="62" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">Strict 2PL</text>
            <text x="395" y="80" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">ARIES Redo</text>
            <text x="395" y="98" textAnchor="middle" fill={ink} fontSize="8">No Cycle = DAG</text>
          </g>
        )}

        {kind === 'ds-ml' && (
          <g fontFamily="sans-serif" fontSize="10" fontWeight="700">
            <rect x="16" y="22" width="130" height="88" rx="10" fill={tealBg} stroke={ink} strokeWidth="2" />
            <text x="81" y="42" textAnchor="middle" fill={teal}>Prepare &amp; Split</text>
            <text x="81" y="62" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">Train / Test FIRST</text>
            <text x="81" y="80" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">OHE(drop_first=T)</text>
            <text x="81" y="98" textAnchor="middle" fill={ink} fontSize="8">Zero Data Leakage</text>

            <line x1="150" y1="66" x2="178" y2="66" stroke={teal} strokeWidth="2.2" markerEnd="url(#arrow-teal)" />

            <rect x="182" y="22" width="128" height="88" rx="10" fill={cardBg} stroke={ink} strokeWidth="2" />
            <text x="246" y="42" textAnchor="middle" fill={coral}>Fit &amp; Regularize</text>
            <text x="246" y="62" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">L1 Sparse | L2 Ridge</text>
            <text x="246" y="80" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">RF vs Boosting</text>
            <text x="246" y="98" textAnchor="middle" fill={ink} fontSize="8">k-Fold CV + K-Means</text>

            <line x1="314" y1="66" x2="342" y2="66" stroke={teal} strokeWidth="2.2" markerEnd="url(#arrow-teal)" />

            <rect x="346" y="22" width="98" height="88" rx="10" fill={peach} stroke={ink} strokeWidth="2" />
            <text x="395" y="42" textAnchor="middle" fill={coral}>Evaluate</text>
            <text x="395" y="62" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">Precision vs</text>
            <text x="395" y="80" textAnchor="middle" fill={ink} fontFamily="monospace" fontSize="9">Recall &amp; F1</text>
            <text x="395" y="98" textAnchor="middle" fill={ink} fontSize="8">Decimal / unittest</text>
          </g>
        )}
      </svg>
    </div>
  );
}
