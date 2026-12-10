import type { LessonLanguage } from '../types/curriculum';

export interface MythCheck {
  claim: string;
  isTrue: boolean;
  why: string;
}

export const MYTH_CHECKS: Record<string, MythCheck> = {
  'ch-00': {
    claim: 'In C++, `if (x = 5)` checks whether `x` is equal to `5`.',
    isTrue: false,
    why: 'MYTH! Single `=` assigns `5` into `x` and evaluates true! Use double `==` (`if (x == 5)`) to compare.',
  },
  'ch-01': {
    claim: 'Declaring a function `void helper();` without writing its body causes a **Linker** error when called.',
    isTrue: true,
    why: 'TRUE! The compiler accepts the prototype, and the Linker fails with `undefined reference to helper()` because no body exists.',
  },
  'ch-02': {
    claim: 'Writing `long long x = 100000 * 100000;` safely prevents integer overflow.',
    isTrue: false,
    why: 'MYTH! `100000 * 100000` multiplies as two `int`s FIRST (overflowing 32-bit `int`) before saving to `long long`. Write `1LL * a * b`!',
  },
  'ch-03': {
    claim: 'In C++, `i++ + ++i` has a guaranteed standard output order.',
    isTrue: false,
    why: 'MYTH! Modifying `i` twice in one unsequenced expression is Undefined Behavior (differs across compilers!).',
  },
  'ch-04': {
    claim: 'Inside a `while` loop, hitting `continue` jumps straight to the loop condition check without running lines below `continue`.',
    isTrue: true,
    why: 'TRUE! If `i++` sits below `continue`, a `while` loop gets stuck forever! `for` loops run their update step cleanly.',
  },
  'ch-05': {
    claim: 'A `char name[5]` array can safely hold `"Hello"` as a valid C-string.',
    isTrue: false,
    why: 'MYTH! C-strings need a trailing `\\0` null byte (`5 + 1 = 6` bytes minimum). Missing `\\0` causes out-of-bounds reads!',
  },
  'ch-06': {
    claim: 'Passing `std::vector<int>& v` by `const &` avoids copying the entire array while blocking accidental edits.',
    isTrue: true,
    why: 'TRUE! `const T&` aliases the caller vector in `O(1)` time with read-only compiler protection.',
  },
  'ch-07': {
    claim: 'After calling `delete ptr;`, `ptr` automatically resets to `nullptr`.',
    isTrue: false,
    why: 'MYTH! `ptr` keeps holding the freed dead address (a **Dangling Pointer**)! Always write `ptr = nullptr;` right after `delete`.',
  },
  'ch-08': {
    claim: 'Allocating with `new int[100]` MUST always be paired with `delete[]`, never scalar `delete`.',
    isTrue: true,
    why: 'TRUE! Mismatching `new[]` with scalar `delete` is Undefined Behavior.',
  },
  'ch-09': {
    claim: 'If your class holds a raw heap `int*` pointer, the compiler-generated default copy constructor performs a safe deep copy.',
    isTrue: false,
    why: 'MYTH! Compiler default copy does a **Shallow Copy** of the pointer address, causing double-free crashes!',
  },
  'ch-10': {
    claim: 'You can overload every C++ operator, including `.` and `::` and `sizeof`.',
    isTrue: false,
    why: 'MYTH! `.`, `.*`, `::`, `?:`, and `sizeof` can NEVER be overloaded in C++.',
  },
  'ch-11': {
    claim: 'Inheriting `virtual public Base` prevents duplicate `Base` subobjects in a Diamond hierarchy.',
    isTrue: true,
    why: 'TRUE! Virtual base inheritance shares one single `Base` instance at the bottom class `D`.',
  },
  'ch-12': {
    claim: 'Constructors in C++ can be marked `virtual` just like destructors.',
    isTrue: false,
    why: 'MYTH! Constructors can NEVER be `virtual` (the object and vtable pointer do not exist yet!). Destructors SHOULD be `virtual` on polymorphic bases.',
  },
  'ch-13': {
    claim: 'Every template type specialization (`Stack<int>` vs `Stack<double>`) shares the same `static` class counter.',
    isTrue: false,
    why: 'MYTH! The compiler generates completely independent classes per type, so each gets its own `static` copy.',
  },
  'ch-14': {
    claim: 'Catch-all `catch (...)` must always come AFTER specific catch handlers like `catch (const runtime_error&)`.',
    isTrue: true,
    why: 'TRUE! Placing `catch (...)` first catches everything and makes later handlers unreachable.',
  },
  'ch-15': {
    claim: 'Calling `v.push_back(x)` on `std::vector` can invalidate pointers and iterators pointing into `v`.',
    isTrue: true,
    why: 'TRUE! When size hits capacity, `vector` allocates a bigger buffer and moves all elements, leaving old iterators dangling.',
  },
  'ch-16': {
    claim: 'Checking `if (slow == fast)` at the start of Floyd\'s cycle loop before moving handles cycle detection.',
    isTrue: false,
    why: 'MYTH! Both start at `head`! Move `slow` 1 step and `fast` 2 steps BEFORE checking `slow == fast`.',
  },
  'ch-17': {
    claim: 'When evaluating Postfix `5 2 -`, the FIRST popped value is the left operand (`2 - 5`).',
    isTrue: false,
    why: 'MYTH! On a LIFO stack, the FIRST pop is `opnd2` (`2`) and the SECOND pop is `opnd1` (`5`), giving `5 - 2 = 3`!',
  },
  'ch-18': {
    claim: 'Building a Binary Heap bottom-up (`buildHeap`) takes `O(n)` time, faster than inserting `n` items one by one (`O(n log n)`).',
    isTrue: true,
    why: 'TRUE! Half the nodes are leaves needing `0` swaps, summing to strict linear `O(n)` work.',
  },
  'ch-19': {
    claim: 'Dijkstra\'s greedy shortest-path algorithm works accurately on graphs with negative edge weights.',
    isTrue: false,
    why: 'MYTH! Once Dijkstra settles a vertex, it assumes future paths cannot shrink distance — negative weights break that! Use Bellman-Ford.',
  },
  'ch-20': {
    claim: 'QuickSort ALWAYS runs in `O(n log n)` time even on an already-sorted array with first-element pivot.',
    isTrue: false,
    why: 'MYTH! Sorted input with unrandomized end pivot splits `(0, n-1)`, degrading to **`O(n^2)`**!',
  },
  'ch-21': {
    claim: 'Greedy ratio sorting (`value / weight`) solves Fractional Knapsack optimally AND solves 0/1 Knapsack optimally.',
    isTrue: false,
    why: 'MYTH! It solves Fractional Knapsack optimally, but FAILS on 0/1 Knapsack when whole items leave unusable gap capacity.',
  },
  'ch-22': {
    claim: 'In 1D space-optimized 0/1 Knapsack, running weight `w` forward `w = wt[i]..W` computes 0/1 Knapsack cleanly.',
    isTrue: false,
    why: 'MYTH! Forward traversal reuses the same item multiple times (**Unbounded Knapsack**)! 0/1 Knapsack MUST loop **backward** `w = W down to wt[i]`.',
  },
  'ch-23': {
    claim: 'If an optimization problem is NP-Complete, a polynomial `O(n^2)` exact algorithm is currently known for it.',
    isTrue: false,
    why: 'MYTH! No polynomial exact algorithm is known (`P != NP` conjectured); we use Backtracking, Branch & Bound, or Approximation.',
  },
  'ch-24': {
    claim: 'In Python 3, `-11 // 3` evaluates to `-4` rather than `-3`.',
    isTrue: true,
    why: 'TRUE! `//` performs **floor division** rounding down toward negative infinity (`-3.66` floors to `-4`).',
  },
  'ch-25': {
    claim: 'In Python, writing `t = (5)` creates a 1-element `tuple`.',
    isTrue: false,
    why: 'MYTH! `(5)` is just integer `5`! A 1-element tuple requires a trailing comma: `(5,)`.',
  },
  'ch-26': {
    claim: 'Slicing a NumPy array (`sub = arr[1:4]`) shares the exact same underlying RAM buffer as `arr`.',
    isTrue: true,
    why: 'TRUE! Editing `sub[0]` mutates `arr[1]` unless you call `.copy()` first (unlike Python lists!).',
  },
  'ch-27': {
    claim: '`df.loc[0:2]` selects rows `0` and `1` only (excluding `2`), just like `df.iloc[0:2]`.',
    isTrue: false,
    why: 'MYTH! Label-based `.loc[0:2]` is **inclusive** of both endpoints! Positional `.iloc[0:2]` excludes index `2`.',
  },
  'ch-28': {
    claim: 'Calling `map(fn, nums)` in Python 3 immediately runs `fn` on all elements and returns a `list`.',
    isTrue: false,
    why: 'MYTH! `map` returns a **lazy iterator** — wrap in `list(...)` or iterate over it to consume values.',
  },
  'ch-29': {
    claim: 'Due to CPython\'s GIL, `multiprocessing` (not `threading`) gives true parallel speedup for heavy CPU math across cores.',
    isTrue: true,
    why: 'TRUE! `threading` shines for I/O waiting; `multiprocessing` spawns separate processes each with its own Python interpreter and GIL.',
  },
  'ch-30': {
    claim: 'Non-deterministic Finite Automata (NFAs) recognize strictly more languages than DFAs.',
    isTrue: false,
    why: 'MYTH! NFAs and DFAs have the **exact same recognition power** (Regular Languages) — any NFA can convert to a DFA!',
  },
  'ch-31': {
    claim: 'Calling `.pack()` on Label 1 and `.grid()` on Label 2 inside the exact same Tkinter parent window works smoothly.',
    isTrue: false,
    why: 'MYTH! Mixing `pack()` and `grid()` in the same parent container throws a `TclError` crash! Separate them into child `Frame`s.',
  },
  'ch-32': {
    claim: 'Writing `def add(x, bag=[]):` shares that same `bag` list across EVERY future call without passing `bag`.',
    isTrue: true,
    why: 'TRUE! Default arguments are evaluated ONCE at `def` time! Always default mutable params to `None`.',
  },
  'ch-33': {
    claim: 'In Python, `super()` statically jumps strictly to your direct parent class, bypassing sibling classes in Multiple Inheritance.',
    isTrue: false,
    why: 'MYTH! `super()` follows the dynamic **C3 MRO (`__mro__`)** chain across sibling classes so Diamond roots init once.',
  },
  'ch-34': {
    claim: 'In Python `try / except / else / finally`, the `else:` block runs even if an exception WAS caught.',
    isTrue: false,
    why: 'MYTH! `else:` runs **ONLY when NO exception occurred**, whereas `finally:` ALWAYS runs.',
  },
  'ch-35': {
    claim: '`collections.deque.popleft()` removes from the left in `O(1)` time, while `list.pop(0)` takes `O(n)`.',
    isTrue: true,
    why: 'TRUE! `list.pop(0)` shifts every remaining element left, making BFS `O(V^2)` instead of `O(V + E)`!',
  },
  'ch-36': {
    claim: 'Writing 3 consecutive `fork();` calls creates `3` child processes.',
    isTrue: false,
    why: 'MYTH! Each `fork()` doubles active processes (`1 -> 2 -> 4 -> 8`), creating **`2^3 - 1 = 7`** child processes!',
  },
  'ch-37': {
    claim: 'If Banker\'s Algorithm declares a state UNSAFE, the system is guaranteed to be deadlocked right now.',
    isTrue: false,
    why: 'MYTH! Unsafe merely means the OS cannot prevent deadlock if every process demands its remaining `Max`. It may still finish safely!',
  },
  'ch-38': {
    claim: 'Preemptive / Non-preemptive SJF provably achieves lower average waiting time than FCFS on mixed CPU bursts.',
    isTrue: true,
    why: 'TRUE! Putting short jobs first eliminates FCFS\'s Convoy Effect and shrinks waiting times downstream.',
  },
  'ch-39': {
    claim: 'Increasing RAM page frames from `3` to `4` ALWAYS decreases or preserves page faults under FIFO.',
    isTrue: false,
    why: 'MYTH! Under FIFO, **Belady\'s Anomaly** can actually CAUSE *more* page faults when adding frames (try the interactive slider above)!',
  },
  'ch-40': {
    claim: 'Single-Level Directories solve filename collisions when two users save `report.txt`.',
    isTrue: false,
    why: 'MYTH! All files share one root directory, causing immediate clashes — Two-Level Directories (`MFD` → per-user `UFD`) fix this.',
  },
  'ch-41': {
    claim: 'If `np.linalg.det(A) == 0`, calling `np.linalg.solve(A, b)` returns the closest least-squares solution automatically.',
    isTrue: false,
    why: 'MYTH! Zero determinant means `A` is **Singular**, throwing `LinAlgError` (use `np.linalg.lstsq` if you want least-squares fallback!).',
  },
  'ch-42': {
    claim: 'In Python, `0.1 + 0.2 == 0.3` evaluates to `True` because both sides have one decimal digit.',
    isTrue: false,
    why: 'MYTH! Binary IEEE-754 stores `0.1 + 0.2` as `0.30000000000000004` (`False`!). Use `math.isclose()` or `Decimal("0.1")`.',
  },
  'ch-43': {
    claim: 'Passing `drop_first=True` in `pd.get_dummies()` removes 1 of $K$ One-Hot columns to avoid the Dummy Variable Trap.',
    isTrue: true,
    why: 'TRUE! Dropping 1 redundant dummy column prevents exact collinearity (`sum == 1`) in regression models without losing any category information.',
  },
  'ch-44': {
    claim: 'Editing `models.py` and running ONLY `python manage.py migrate` updates your database schema immediately.',
    isTrue: false,
    why: 'MYTH! You MUST run `python manage.py makemigrations` first to record the model diff, THEN run `migrate` to apply the SQL.',
  },
  'ch-45': {
    claim: 'In SQLite (`sqlite3`), declaring `REFERENCES parent(id)` enforces Foreign Keys automatically without any extra command.',
    isTrue: false,
    why: 'MYTH! SQLite ignores Foreign Keys and `ON DELETE CASCADE` unless you run `PRAGMA foreign_keys = ON;` on the connection!',
  },
  'ch-46': {
    claim: 'If tables `R` and `S` share ZERO column names, `R NATURAL JOIN S` produces `|R| * |S|` rows.',
    isTrue: true,
    why: 'TRUE! Natural Join with zero shared attributes degenerates directly into a full Cartesian Product `R × S`.',
  },
  'ch-47': {
    claim: '`SELECT COUNT(bonus) FROM emp` counts rows where `bonus` is `NULL` just like `COUNT(*)`.',
    isTrue: false,
    why: 'MYTH! `COUNT(*)` counts every row including `NULL`s, whereas `COUNT(col)` skips all `NULL` entries!',
  },
  'ch-48': {
    claim: 'A **B+ Tree** keeps data pointers inside internal routing nodes just like a classic B-Tree.',
    isTrue: false,
    why: 'MYTH! B+ Trees push ALL data pointers into doubly-linked **leaf nodes**, maximizing internal fanout and making range queries (`BETWEEN`) blazing fast.',
  },
  'ch-49': {
    claim: 'Two concurrent Read operations `R1(X)` and `R2(X)` create a conflict edge `T1 -> T2` in a Precedence Graph.',
    isTrue: false,
    why: 'MYTH! Reads commute harmlessly — a conflict exists ONLY when two different transactions touch the same item and **at least one is a Write (`W`)**!',
  },
  'ch-50': {
    claim: 'Computing `StandardScaler().fit(X)` BEFORE calling `train_test_split(X, y)` causes Test **Data Leakage**.',
    isTrue: true,
    why: 'TRUE! Split first, fit scalers ONLY on `X_train`, then `.transform(X_test)` so unseen test distribution info never leaks into training.',
  },
  'ch-51': {
    claim: 'Increasing `K` in K-Means Clustering always reduces WCSS Inertia until `K == N`, so minimizing Inertia alone picks the best `K`.',
    isTrue: false,
    why: 'MYTH! `K == N` trivially gives `Inertia == 0` with zero grouping power — use the **Elbow Method** or Silhouette Score instead!',
  },
  'ch-52': {
    claim: 'Inside `@contextmanager`, writing `setup(); yield resource; cleanup()` without `try/finally` guarantees `cleanup()` still runs if an exception occurs in the `with` block.',
    isTrue: false,
    why: 'MYTH! If caller code throws inside the `with` body, Python propagates the exception at `yield` and SKIPS lines after `yield` unless wrapped in `try: yield ... finally: cleanup()`!',
  },
  'ch-53': {
    claim: 'In Python 3.10+ `match val:`, writing `case MY_CONST:` compares `val == MY_CONST`.',
    isTrue: false,
    why: 'MYTH! Bare names in `case` act as wildcard capture variables matching EVERY value! Use dotted names (`case Enum.CONST:`) instead.',
  },
  'ch-54': {
    claim: 'Reference Counting alone frees circular reference cycles (`a.ref = b; b.ref = a`) automatically as soon as you `del a, b`.',
    isTrue: false,
    why: 'MYTH! Mutual references keep `refcount == 1` forever — CPython relies on its **generational cyclic Garbage Collector (`gc`)** to break cycles.',
  },
};

export function getMythCheck(chapterId: string): MythCheck | undefined {
  return MYTH_CHECKS[chapterId];
}

/** Builds a clean 2-blank fill-in-the-blank starter from any solutionCode without altering starterFiles. */
export function generateClozeStarter(solutionCode: string, lang: LessonLanguage): string {
  const lines = solutionCode.split('\n');
  const comment = lang === 'python' ? '#' : '//';
  const candidateIdx: number[] = [];

  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t) continue;
    if (
      t.startsWith('#') ||
      t.startsWith('//') ||
      t.startsWith('import ') ||
      t.startsWith('from ') ||
      t.startsWith('using ') ||
      t === '{' ||
      t === '}' ||
      t.startsWith('int main') ||
      t.startsWith('def main') ||
      t === 'return 0;'
    ) {
      continue;
    }
    if (
      t.includes('=') ||
      t.startsWith('if ') ||
      t.startsWith('if(') ||
      t.startsWith('while') ||
      t.startsWith('for') ||
      t.startsWith('return ')
    ) {
      candidateIdx.push(i);
    }
  }

  if (candidateIdx.length === 0) return solutionCode;
  const pickA = candidateIdx[Math.floor(candidateIdx.length * 0.45)];
  const pickB = candidateIdx[Math.floor(candidateIdx.length * 0.78)];
  const picks = new Set([pickA, pickB]);
  let blankNum = 1;

  return lines
    .map((line, i) => {
      if (!picks.has(i)) return line;
      const indent = line.match(/^\s*/)?.[0] ?? '';
      const hintPreview = line.trim().slice(0, 14);
      return `${indent}${comment} ___ BLANK ${blankNum++} (starts with: ${hintPreview}...) ___`;
    })
    .join('\n');
}
