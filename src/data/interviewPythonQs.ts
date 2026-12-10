import type { InterviewQA } from './interviewCppQs';

export const INTERVIEW_PYTHON_QA: Record<string, InterviewQA[]> = {
  'ch-24': [
    {
      tag: 'Tech Interview',
      question: 'What is the real difference between `is` and `==` in Python, and why does `a = 256; b = 256; a is b` sometimes trick people?',
      answer: '`==` checks **value equality**, while `is` checks **memory identity** (`id(a) == id(b)`). CPython interns small ints (`-5` to `256`), so `256` may share one object while `1000 is 1000` across separate statements can be `False`! Always compare values with `==` and `None` with `is None`.',
    },
    {
      tag: 'Placement OA',
      question: 'What is the exact output of `-11 // 3` vs `int(-11 / 3)` in Python?',
      answer: '`-11 // 3` is **`-4`** (floor division rounds toward negative infinity!), whereas `int(-11 / 3)` truncates `-3.666` toward zero to **`-3`**.',
    },
    {
      tag: 'Tech Interview',
      question: 'Explain Python\'s Compiler vs Interpreter execution model (`.py` → `.pyc` → PVM).',
      answer: 'CPython first compiles source `.py` into platform-independent bytecode (`.pyc` cached in `__pycache__`), and then the Python Virtual Machine (PVM) interprets bytecode instructions step-by-step.',
    },
  ],
  'ch-25': [
    {
      tag: 'Tech Interview',
      question: 'Contrast **List vs Tuple vs Set vs Dict** (mutability, ordering, lookup speed).',
      answer: '`list`: mutable dynamic array (`O(n)` membership). `tuple`: **immutable** fixed record (`(1,)` trailing comma for 1-tuples!). `set`: unique **hash table** (`O(1)` lookup, unordered). `dict`: key-value hash table preserving insertion order (`O(1)` key lookup).',
    },
    {
      tag: 'Placement OA',
      question: 'When does the `else:` block attached to a Python `for` or `while` loop execute?',
      answer: 'Only when the loop finishes **normally without hitting `break`**! Often used in linear search to run a "Not found" block cleanly without a separate flag.',
    },
    {
      tag: 'Placement OA',
      question: 'Why does `a = [1, 2]; b = a; b.append(3)` modify `a`, and how do you make an independent copy?',
      answer: '`b = a` only copies the reference name tag to the **same list object** in heap RAM! Use `b = a.copy()` / `a[:]` for shallow copy, or `copy.deepcopy(a)` for nested lists.',
    },
  ],
  'ch-26': [
    {
      tag: 'Tech Interview',
      question: 'Why is a **NumPy `ndarray`** 10–100x faster than a Python `list` for numerical math?',
      answer: 'A Python `list` stores scattered pointers to boxed `PyObject`s and checks types on every loop iteration. A NumPy `ndarray` packs **homogeneous primitive bytes** (`int64`/`float64`) contiguously in RAM so C/SIMD vectorized loops run directly without Python per-element overhead.',
    },
    {
      tag: 'Placement OA',
      question: 'What happens to `a = np.array([10, 20, 30]); s = a[1:3]; s[0] = 999` — does `a` change?',
      answer: '**Yes (`a` becomes `[10, 999, 30]`)!** Unlike Python list slicing (which allocates a shallow copy), NumPy basic slices return a zero-copy **view** sharing the same memory buffer. Call `a[1:3].copy()` to detach.',
    },
    {
      tag: 'Tech Interview',
      question: 'How does **NumPy Broadcasting** add a `(3,)` 1D array to a `(4, 3)` 2D matrix?',
      answer: 'NumPy aligns shapes from right to left (`(4, 3)` vs `(1, 3)`); any dimension of size `1` (or missing) is virtually stretched across without copying memory when the shapes match or equal `1`.',
    },
  ],
  'ch-27': [
    {
      tag: 'Tech Interview',
      question: 'Contrast **`loc[]` vs `iloc[]`** in Pandas DataFrames.',
      answer: '`loc` uses **label names** and slices **inclusively** (`df.loc[0:2]` includes row label `2`!). `iloc` uses integer **0-based positions** and slices **exclusively** (`df.iloc[0:2]` gives rows `0` and `1` only).',
    },
    {
      tag: 'Placement OA',
      question: 'In `df.apply(fn, axis=...)`, what is the difference between `axis=0` and `axis=1`?',
      answer: '`axis=0` runs `fn` **down each column** (index direction); `axis=1` runs `fn` **across each row** (column direction). For arithmetic across columns, prefer vectorized `df["a"] + df["b"]` over slow `apply(axis=1)`.',
    },
    {
      tag: 'Tech Interview',
      question: 'How do you filter rows with multiple conditions in Pandas without throwing `ValueError: truth value is ambiguous`?',
      answer: 'Use bitwise `&`, `|`, `~` with **parentheses around every condition** (`df[(df["age"] > 20) & (df["city"] == "Chennai")]`), NOT Python keywords `and`/`or` — or write `df.query("age > 20 and city == \'Chennai\'")`.',
    },
  ],
  'ch-28': [
    {
      tag: 'Tech Interview',
      question: 'What defines a **Pure Function**, and why does functional programming favor immutability?',
      answer: 'A Pure Function (1) always returns the exact same output for the same inputs, and (2) causes **zero side effects** (no modifying globals, lists, files, or I/O). Combined with immutable data, functions become trivially parallelizable, cacheable, and bug-free.',
    },
    {
      tag: 'Placement OA',
      question: 'In Python 3, why does `print(map(lambda x: x*2, [1, 2, 3]))` print `<map object at 0x...>` instead of `[2, 4, 6]`?',
      answer: '`map()` and `filter()` return **lazy iterators** that compute items on demand rather than building a list upfront. Wrap in `list(map(...))` or iterate over it directly.',
    },
    {
      tag: 'Tech Interview',
      question: 'Contrast Declarative **Logic Programming (`pyDatalog`)** vs Imperative code.',
      answer: 'Imperative code writes *how* step-by-step loops run; Logic programming declares **Facts** (`parent(x, y)`) and **Rules** (`ancestor(x, z) <= ...`) and lets the unification/backtracking engine deduce answers to **Queries** automatically.',
    },
  ],
  'ch-29': [
    {
      tag: 'Tech Interview',
      question: 'What is Python\'s **GIL (Global Interpreter Lock)**, and when should you use `threading` vs `multiprocessing`?',
      answer: 'In CPython, the GIL lets only one thread execute Python bytecode at once per process. Use **`threading` / `asyncio`** for **I/O-bound** tasks (network sockets, disk, APIs where threads release the GIL while waiting); use **`multiprocessing`** for **CPU-bound** number crunching across multiple cores.',
    },
    {
      tag: 'Tech Interview',
      question: 'Contrast **TCP vs UDP** sockets and `Lock` vs `RLock` vs `Semaphore`.',
      answer: '**TCP (`SOCK_STREAM`)**: connection-oriented, reliable, ordered (`socket → bind → listen → accept`); **UDP (`SOCK_DGRAM`)**: connectionless datagrams (`sendto`/`recvfrom`, fast, lossy). `Lock` blocks even the same owning thread if re-acquired; **`RLock`** lets the owning thread re-enter; **`Semaphore(k)`** allows `k` concurrent holders.',
    },
    {
      tag: 'Coding Twist',
      question: 'Why must a multi-threaded server always wrap shared state updates in `with lock:` rather than calling `lock.acquire(); ...; lock.release()` manually?',
      answer: 'If an exception occurs between `acquire()` and `release()`, manual release is skipped and every waiting thread **deadlocks forever**. `with lock:` guarantees automatic release even on errors.',
    },
  ],
  'ch-30': [
    {
      tag: 'Tech Interview',
      question: 'Define the 5-tuple of a **DFA vs NFA**, and can an NFA recognize languages a DFA cannot?',
      answer: 'Both use `(Q, Sigma, delta, q0, F)`, differing only in `delta`: DFA `Q x Sigma → Q` (exactly 1 deterministic transition per symbol), NFA `Q x (Sigma U {epsilon}) → 2^Q` (multiple choices or epsilon jumps). **Equivalent power** (only Regular Languages) — every NFA converts to an equivalent DFA via Subset Construction!',
    },
    {
      tag: 'Placement OA',
      question: 'Why does **SymPy** compute `integrate(x**2, (x, 1, 2))` as exact `7/3` (`Rational`) instead of float `2.3333333`?',
      answer: 'SymPy performs **symbolic Computer Algebra (CAS)** on `Symbol` expression trees using exact integer/rational arithmetic rather than floating-point approximation.',
    },
    {
      tag: 'Coding Twist',
      question: 'How do you simulate a DFA cleanly in `O(|word|)` time in Python?',
      answer: 'Store transitions in a nested dict `delta[state][char] = next_state`. Start `state = q0`, loop `for ch in word: state = delta[state][ch]`, and return `state in accept_states`.',
    },
  ],
  'ch-31': [
    {
      tag: 'Tech Interview',
      question: 'How does Tkinter\'s **Event Loop (`mainloop()`)** work, and why does calling `time.sleep(5)` inside a button callback freeze the UI?',
      answer: '`mainloop()` sits on the main GUI thread polling mouse clicks/keystrokes and redrawing windows continuously. Running `time.sleep()` blocks that single loop, freezing all clicks and repaints! Use `root.after(ms, fn)` or background worker threads instead.',
    },
    {
      tag: 'Placement OA',
      question: 'What happens if you mix `.pack()` and `.grid()` on widgets inside the exact same parent container in Tkinter?',
      answer: '**`TclError` crash!** Each parent Frame/root can use ONLY ONE geometry manager (`pack` OR `grid` OR `place`). To use both in one window, place them inside separate child `Frame`s.',
    },
    {
      tag: 'Placement OA',
      question: 'Why write `command=handle_click` instead of `command=handle_click()` when wiring a Tkinter Button?',
      answer: 'Writing `()` invokes the function **immediately at UI setup time** and passes its `None` return value as the callback! Pass the function object (`handle_click` or `lambda: ...`) without `()`.',
    },
  ],
  'ch-32': [
    {
      tag: 'Placement OA',
      question: 'Classic Python Interview Trap: What does `def add_item(x, lst=[]): lst.append(x); return lst` print on consecutive calls `add_item(1)` and `add_item(2)`?',
      answer: 'First returns `[1]`, second returns **`[1, 2]`**! Default arguments evaluate **ONCE at function definition time**, so `lst=[]` is shared across all calls. Fix: `def add_item(x, lst=None): lst = [] if lst is None else lst`.',
    },
    {
      tag: 'Tech Interview',
      question: 'Explain Python\'s **LEGB scope resolution** and **`yield` Generators**.',
      answer: 'Python resolves names in **Local → Enclosing → Global → Built-in** order (`global`/`nonlocal` needed to rebind outer scopes). A `yield` generator suspends execution state and yields one item at a time with **`O(1)` memory** instead of materializing a giant `O(n)` list.',
    },
    {
      tag: 'Coding Twist',
      question: 'How do `*args` and `**kwargs` pass forward in a wrapper/decorator function?',
      answer: '`def wrapper(*args, **kwargs): return fn(*args, **kwargs)`. `*args` packs extra positional args into a **tuple**; `**kwargs` packs keyword args into a **dict** and unpacks them back into `fn`.',
    },
  ],
  'ch-33': [
    {
      tag: 'Tech Interview',
      question: 'Why does mutating a **Class Attribute** list vs setting `self.items = []` inside `__init__` behave differently across instances?',
      answer: 'A list defined directly on `class Bag: items = []` is **shared by every Bag instance**! Putting `self.items = []` inside `__init__` binds a fresh independent list onto each object.',
    },
    {
      tag: 'Tech Interview',
      question: 'How does Python\'s **`super()`** work with Multiple Inheritance (**C3 MRO**)?',
      answer: '`super()` calls the next class in `ClassName.__mro__` (C3 Linearization), NOT strictly the static direct parent! Cooperative subclasses calling `super().__init__(**kwargs)` ensure shared Diamond base classes initialize cleanly **once**.',
    },
    {
      tag: 'Placement OA',
      question: 'Compare `__str__` vs `__repr__`, and why use `@property`?',
      answer: '`__str__` formats human-friendly text (`print(obj)`), while `__repr__` targets unambiguous developer/debugger output (`repr(obj)` / container elements). `@property` lets callers read `obj.area` cleanly like a field while running getter/validation logic behind the scenes.',
    },
  ],
  'ch-34': [
    {
      tag: 'Tech Interview',
      question: 'Why use `with open(...) as f:`, and what is the difference between `else:` and `finally:` in `try/except`?',
      answer: 'Context manager `with` runs `f.__exit__()` to **guarantee file closure** even if an exception mid-write aborts the block. `else:` runs **ONLY when NO exception occurred**; `finally:` **ALWAYS runs** (cleanup) whether an exception succeeded, failed, or returned!',
    },
    {
      tag: 'Placement OA',
      question: 'In Regex (`re`), compare greedy `r"<.*>"` vs lazy `r"<.*?>"` on `"<a>hi</a>"`.',
      answer: 'Greedy `.*` stretches from the first `<` to the **very last** `>` matching `"<a>hi</a>"`; lazy `.*?` stops at the **earliest** `>` matching `"<a>"`. Always use raw strings `r"..."` so backslashes (`\\d`, `\\b`) aren\'t eaten by Python string escapes!',
    },
    {
      tag: 'Placement OA',
      question: 'Differentiate `re.match()` vs `re.search()` vs `re.findall()`.',
      answer: '`re.match()` checks ONLY at **index 0** (start of string); `re.search()` scans the **entire string** for the first match; `re.findall()` returns a list of **all non-overlapping matches**.',
    },
  ],
  'ch-35': [
    {
      tag: 'Coding Twist',
      question: 'Why prefer `collections.deque` over a Python `list` for BFS Queues and Sliding Windows?',
      answer: '`list.pop(0)` shifts every remaining element left, costing **`O(n)`** (`O(n^2)` BFS trap!). `deque.popleft()` pops from the front in strict **`O(1)`** time.',
    },
    {
      tag: 'Coding Twist',
      question: 'Python\'s `heapq` only builds a **Min-Heap**. How do you run Top-K Largest / Max-Heap problems cleanly in `O(n log k)`?',
      answer: 'Either maintain a **Min-Heap of size `k`** (evict `heappop()` whenever `len > k`, keeping top `k` largest in `O(n log k)`!) or push negated keys `(-val, item)` into `heapq`.',
    },
    {
      tag: 'Placement OA',
      question: 'Compare `bisect_left(a, x)` vs `bisect_right(a, x)` and how `@lru_cache(None)` turns exponential DP into polynomial time.',
      answer: '`bisect_left` returns the **first index `>= x`** (C++ `lower_bound`); `bisect_right` returns the **first index `> x`** (C++ `upper_bound`). `@lru_cache(None)` memoizes recursive results by arguments so overlapping subproblems like Fibonacci (`O(2^n)` → `O(n)`) compute each state once.',
    },
  ],
  'ch-41': [
    {
      tag: 'Tech Interview',
      question: 'Why does `np.linalg.solve(A, b)` beat computing `np.linalg.inv(A) @ b` directly?',
      answer: 'Matrix inversion (`inv`) performs extra floating-point operations that amplify rounding errors and fail on near-singular matrices. `solve(A, b)` uses LU decomposition directly (`O(n^3)`), making it faster and far more numerically stable.',
    },
    {
      tag: 'Placement OA',
      question: 'What is the difference between `np.split(arr, k)` and `np.array_split(arr, k)`?',
      answer: '`np.split` throws `ValueError` unless `len(arr)` divides evenly by `k`; `np.array_split` distributes extra remainder elements cleanly into the leading chunks without failing.',
    },
    {
      tag: 'Tech Interview',
      question: 'How do **strides** allow `arr.T` and `arr[::2]` to run in `O(1)` without copying RAM?',
      answer: '`strides` stores byte step distances along each axis. Transposing or strided slicing simply updates `shape` and `strides` in a lightweight view header while pointing at the exact same heap buffer.',
    },
  ],
  'ch-42': [
    {
      tag: 'Tech Interview',
      question: 'In `pdb`, compare **`n` (next)** vs **`s` (step)** vs **`w` (where)** vs **`pdb.pm()`**.',
      answer: '`n` executes the current line stepping *over* function calls; `s` steps *into* the called function; `w` prints the active call stack frames; `pdb.pm()` launches post-mortem debugging right at the last uncaught exception frame.',
    },
    {
      tag: 'Placement OA',
      question: 'Why does `(0.1 + 0.2) == 0.3` evaluate to **`False`** in Python, and how do you fix money calculations?',
      answer: 'IEEE-754 binary floating-point cannot represent `0.1` cleanly in base-2 (`0.1 + 0.2 == 0.30000000000000004`). Use `math.isclose(a, b)` for tolerance checks, or `decimal.Decimal("0.1")` initialized from strings for exact accounting.',
    },
    {
      tag: 'Tech Interview',
      question: 'Why must JSON integer schema validators check `not isinstance(x, bool)` alongside `isinstance(x, int)`?',
      answer: 'Because in Python `bool` subclasses `int` (`isinstance(True, int) == True`), so an attacker or malformed JSON sending `{"qty": true}` silently passes `isinstance(q, int)` unless booleans are explicitly rejected!',
    },
  ],
  'ch-43': [
    {
      tag: 'Tech Interview',
      question: 'Contrast **Nominal vs Ordinal** features and explain the **Dummy Variable Trap**.',
      answer: 'Ordinal values carry meaningful rank (`Low < Med < High` → `0, 1, 2`). Nominal categories (`Chennai`, `Delhi`, `Mumbai`) have no order and must be One-Hot Encoded; dropping one column (`drop_first=True`, keeping `K-1`) avoids exact linear dependence (`c1 + c2 + c3 = 1`) known as the Dummy Variable Trap.',
    },
    {
      tag: 'Tech Interview',
      question: 'How do you process datasets larger than physical RAM in Python Data Science?',
      answer: 'Stream files in **chunks** (`chunksize=...`), train **online/mini-batch** estimators (`partial_fit`), use out-of-core frameworks (`Dask` / compressed `bcolz`), store mostly-zero features as **Sparse Matrices**, or distribute via **MapReduce**.',
    },
    {
      tag: 'Placement OA',
      question: 'Classify **Univariate**, **Bivariate**, and **Multivariate** EDA charts.',
      answer: '**Univariate** (`hist`, `boxplot` — 1 variable distribution/outliers); **Bivariate** (`scatter`, `bar` — relationship between 2 variables); **Multivariate** (hue-colored scatter, pairplots, correlation heatmaps across 3+ variables).',
    },
  ],
  'ch-44': [
    {
      tag: 'Tech Interview',
      question: 'Contrast Django\'s **MVT** pattern against classic **MVC**, and explain `startproject` vs `startapp`.',
      answer: '**Model** manages DB/ORM, **Template** renders auto-escaped HTML UI, and **View** runs Python request logic (`HttpRequest -> HttpResponse`) — Django\'s URL dispatcher & framework act as the Controller. `startproject` creates global settings/root routing; `startapp` creates a modular feature plugged into `INSTALLED_APPS`.',
    },
    {
      tag: 'Tech Interview',
      question: 'Why does a Django POST form missing `{% csrf_token %}` fail with **403 Forbidden**?',
      answer: '`CsrfViewMiddleware` verifies a session-bound secret token on state-changing requests (`POST`/`PUT`/`DELETE`). Without `{% csrf_token %}`, malicious external sites could forge requests using a victim\'s logged-in cookies (**CSRF**).',
    },
    {
      tag: 'Placement OA',
      question: 'Why must you run BOTH `makemigrations` and `migrate` after editing `models.py`?',
      answer: '`makemigrations` inspects `models.py` diffs and writes versioned Python migration files; `migrate` actually executes pending migration SQL against the database.',
    },
  ],
  'ch-45': [
    {
      tag: 'Tech Interview',
      question: 'Contrast **Physical vs Logical Data Independence** in the ANSI/SPARC 3-Schema Architecture.',
      answer: '**Physical Data Independence** changes disk storage, partitioning, or B+ Tree indexes at the Internal level without changing logical table schemas. **Logical Data Independence** changes conceptual tables/columns without breaking External user views.',
    },
    {
      tag: 'Tech Interview',
      question: 'How do you convert `1:M`, `M:M`, and **Weak Entities** from an ER Diagram into Relational Tables?',
      answer: '`1:M` adds the `1`-side Primary Key as a Foreign Key in the `M`-side table; `M:M` creates a new junction table `(PK_A, PK_B)`; a Weak Entity merges its owner\'s PK + its own partial key into a composite Primary Key.',
    },
    {
      tag: 'Placement OA',
      question: 'What is the difference between a **Superkey**, **Candidate Key**, **Primary Key**, and **Foreign Key**?',
      answer: '**Superkey**: any column set uniquely identifying rows. **Candidate Key**: minimal Superkey (removing any column breaks uniqueness). **Primary Key**: chosen non-null Candidate Key. **Foreign Key**: links to a parent PK enforcing Referential Integrity (`PRAGMA foreign_keys = ON` in SQLite).',
    },
  ],
  'ch-46': [
    {
      tag: 'Tech Interview',
      question: 'Why does pure Relational Algebra **Projection (`π`)** differ from plain SQL `SELECT`, and when does `NATURAL JOIN` degrade into Cross Product?',
      answer: 'Relational Algebra operates on mathematical **Sets**, so `π` automatically deduplicates rows (matching SQL `SELECT DISTINCT`). If two tables share **zero column names**, `NATURAL JOIN` equates no columns and emits all `|R| × |S|` Cartesian pairs!',
    },
    {
      tag: 'Coding Twist',
      question: 'How do you translate **Relational Division (`R ÷ S`)** ("Find students enrolled in ALL required courses") into standard SQL?',
      answer: 'Use **double `NOT EXISTS`**: select students `s` where there does NOT exist a required course `r` that lacks a matching `(s, r)` row in `enroll` (or `GROUP BY student HAVING COUNT(DISTINCT course) = (SELECT COUNT(*) FROM req)`).',
    },
    {
      tag: 'Tech Interview',
      question: 'Compare **Relational Algebra**, **TRC**, and **DRC** — what makes a calculus query **Unsafe**?',
      answer: 'RA is procedural (step operators `σ`, `π`, `⋈`); TRC (`{t | P(t)}`) and DRC (`{<x,y> | P}`) are declarative set specs. An **unsafe query** like `{t | ¬Student(t)}` matches infinitely many tuples outside the database and must be disallowed.',
    },
  ],
  'ch-47': [
    {
      tag: 'Tech Interview',
      question: 'What is SQL\'s exact logical execution order, and why does `WHERE COUNT(*) > 2` fail?',
      answer: 'Order: `FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT`. Because `WHERE` filters raw rows *before* `GROUP BY` forms buckets, aggregate conditions belong exclusively in **`HAVING`**.',
    },
    {
      tag: 'Placement OA',
      question: 'Why can `WHERE id NOT IN (SELECT mgr_id FROM dept)` return **ZERO rows**, and how do `COUNT(*)` vs `COUNT(col)` behave with `NULL`?',
      answer: 'If `mgr_id` has even ONE `NULL`, `id != NULL` evaluates to `UNKNOWN`, rejecting all rows — replace with **`NOT EXISTS`**! Similarly, `COUNT(*)` counts `NULL` rows, while `COUNT(col)` and `AVG(col)` skip `NULL`s completely.',
    },
    {
      tag: 'Tech Interview',
      question: 'Contrast a **Trigger (`BEFORE`/`AFTER` `:OLD`/`:NEW`)** vs a **Stored Procedure**, and **Soft Parse vs Hard Parse**.',
      answer: 'Procedures are invoked explicitly (`IN`/`OUT`/`IN OUT`); **Triggers** fire automatically inside the DB engine on `INSERT`/`UPDATE`/`DELETE` (`:OLD` pre-image, `:NEW` post-image). A **Soft Parse** reuses a cached execution plan from the Shared Pool; a **Hard Parse** re-runs full query optimization.',
    },
  ],
  'ch-48': [
    {
      tag: 'Tech Interview',
      question: 'Contrast **`2NF`**, **`3NF`**, **`BCNF`**, and **`4NF`**, and explain how **Attribute Closure (`X+`)** finds Candidate Keys.',
      answer: '`2NF` bans partial dependencies on Candidate Keys; `3NF` bans non-prime transitive dependencies; **`BCNF`** requires the LHS of *every* non-trivial FD to be a **Superkey**; `4NF` removes multivalued dependencies. Expand `X+` iteratively via FDs — `X` is a Superkey iff `X+ == R`.',
    },
    {
      tag: 'Tech Interview',
      question: 'What is the **Lossless Join** test, and does **BCNF** always preserve all dependencies?',
      answer: 'Splitting `R` into `R1, R2` is Lossless iff `(R1 ∩ R2)+` contains `R1` or `R2`. **`3NF`** always guarantees *both* Lossless Join and Dependency Preservation, whereas **`BCNF`** guarantees Lossless Join + zero FD redundancy but can occasionally break dependency preservation.',
    },
    {
      tag: 'Tech Interview',
      question: 'Why do real databases default to **B+ Trees** over classic B-Trees or Hash Indexes?',
      answer: 'B+ Trees store record pointers ONLY in leaves, packing far more routing keys per internal disk page (shallower height ~3–4 hops), AND doubly-link leaf pages so range queries (`BETWEEN`, `>=`, `ORDER BY`) scan sequentially in `O(log_B N + K)`. Hash indexes fail completely on range scans.',
    },
  ],
  'ch-49': [
    {
      tag: 'Tech Interview',
      question: 'How do you test **Conflict Serializability** using a **Precedence Graph**, and why is View Serializability broader?',
      answer: 'Draw `Ti → Tj` whenever two ops from different TXs touch the same item and **at least one is a Write (`W`)** (`Read-Read` never conflicts). Acyclic graph ⇔ Conflict Serializable! Schedules with **Blind Writes** can be View-Serializable even with precedence cycles.',
    },
    {
      tag: 'Tech Interview',
      question: 'Contrast **Strict 2PL**, **Wait-Die vs Wound-Wait**, and **Snapshot Isolation / MVCC**.',
      answer: '**Strict 2PL** holds exclusive locks until `COMMIT/ABORT` preventing Dirty Reads & Cascading Aborts. **Wait-Die** makes young transactions abort (`Die`) rather than block older locks; **Wound-Wait** lets older transactions preempt younger holders. **MVCC** serves readers consistent past versions without blocking concurrent writers.',
    },
    {
      tag: 'Tech Interview',
      question: 'Walk through **WAL** and **ARIES 3-Pass Crash Recovery**, plus the 4 **NoSQL** families.',
      answer: '**WAL** flushes log records to disk BEFORE dirty data pages. ARIES executes: **(1) Analysis** (rebuild Transaction & Dirty Page Tables from Checkpoint), **(2) Redo** (repeat history forward checking `PageLSN < LSN`), **(3) Undo** (rollback active losers backwards logging **CLRs**). NoSQL families: Key-Value (`Redis`), Columnar (`Cassandra`), Document (`MongoDB`), Graph (`Neo4j`).',
    },
  ],
  'ch-50': [
    {
      tag: 'Tech Interview',
      question: 'What causes preprocessing **Data Leakage**, and how do you fix it?',
      answer: 'Fitting a scaler (`StandardScaler`), PCA, or missing-value mean on the *combined* Train+Test dataset leaks Test distribution statistics into training. Always call `train_test_split` FIRST, fit ONLY on `X_train`, and call `.transform()` on `X_test`.',
    },
    {
      tag: 'Tech Interview',
      question: 'Explain the **Accuracy Paradox** and contrast **Precision**, **Recall**, and **$F_1$**.',
      answer: 'On 99% negative classes (fraud/disease), predicting `0` everywhere achieves 99% Accuracy with 0% utility. **Precision** (`TP/(TP+FP)`) curbs false alarms (spam filters); **Recall** (`TP/(TP+FN)`) catches real positives (cancer screening); **$F_1$** is their harmonic mean.',
    },
    {
      tag: 'Placement OA',
      question: 'Which ML algorithms require Feature Scaling and which are scale-invariant?',
      answer: '**Must Scale**: KNN, K-Means, PCA, SVM, Gradient Descent Linear/Logistic Regression, Neural Nets (sensitive to distances/gradients). **Scale-Invariant**: Decision Trees, Random Forests, XGBoost (split thresholds depend only on rank order).',
    },
  ],
  'ch-51': [
    {
      tag: 'Tech Interview',
      question: 'Compare **L1 (Lasso)** vs **L2 (Ridge)** regularization and why **k-Fold CV** stays strictly inside Training data.',
      answer: 'L1 adds `λ∑|w_i|` driving noisy weights to exact `0` (**feature selection**); L2 adds `λ∑w_i^2` shrinking correlated weights smoothly. Running k-Fold CV strictly inside `X_train` prevents tuning hyperparameters on `X_test` (**test leakage**).',
    },
    {
      tag: 'Tech Interview',
      question: 'Trace one **K-Means** iteration and explain why **Inertia (WCSS)** alone cannot pick $K$.',
      answer: 'K-Means alternates assigning points to nearest centroids (`argmin ||p - c||^2`) and moving centroids to cluster means (`new_C`). Because Inertia monotonically drops toward `0` as $K \\to N$, pick $K$ at the diminishing-returns **Elbow**.',
    },
    {
      tag: 'Tech Interview',
      question: 'Contrast **Bagging (Random Forest)** vs **Boosting (Gradient Boosting / XGBoost)** on Bias and Variance.',
      answer: 'Random Forest trains deep bootstrapped trees + random feature subsets in **parallel**, averaging them to slash **Variance**; Gradient Boosting trains shallow trees **sequentially**, fitting each tree to residual errors to slash **Bias**.',
    },
  ],
  'ch-52': [
    {
      tag: 'Tech Interview',
      question: 'Why must custom decorators always use **`@functools.wraps(fn)`**, and how is a parameterized decorator like `@retry(3)` structured?',
      answer: 'Without `@wraps(fn)`, decorating overwrites `__name__`, `__doc__`, and signature inspection with `wrapper`. A parameterized decorator uses **3 nested functions**: `retry(k)` returns `decorator(fn)` which returns `@wraps(fn) wrapper(*args, **kwargs)`.',
    },
    {
      tag: 'Tech Interview',
      question: 'Differentiate an **Iterable** vs an **Iterator** (`__iter__` vs `__next__`).',
      answer: 'An **Iterable** implements `__iter__()` returning a fresh iterator (`list`, `dict`). An **Iterator** implements BOTH `__iter__()` (returning `self`) AND `__next__()` (returning next item or raising `StopIteration`).',
    },
    {
      tag: 'Placement OA',
      question: 'In a class Context Manager, what happens when `__exit__(self, exc_type, exc_val, tb)` returns `True` vs `False`?',
      answer: 'Returning **`True`** tells Python to suppress/swallow the raised exception so execution continues right after the `with` block; returning `False` (or `None`) runs cleanup and lets the exception propagate normally.',
    },
  ],
  'ch-53': [
    {
      tag: 'Tech Interview',
      question: 'How does **`__slots__`** save memory in Python, and what happens if you set an undeclared attribute on a slotted instance?',
      answer: 'Standard objects allocate a dynamic hash-table `__dict__` per instance (~100+ extra bytes). Declaring `__slots__ = ("x", "y")` stores fields in a compact fixed array, removing `__dict__` and raising `AttributeError` on unknown attribute assignments.',
    },
    {
      tag: 'Tech Interview',
      question: 'Contrast **`typing.Protocol`** vs `abc.ABC`, and why `@dataclass` bans `items: list = []`.',
      answer: '`ABC` requires explicit inheritance (**nominal** subtyping); `Protocol` gives static **structural duck typing** — any class matching the method signatures satisfies `mypy` without inheriting. `@dataclass` requires `field(default_factory=list)` so instances never accidentally share one list.',
    },
    {
      tag: 'Placement OA',
      question: 'What is the silent capture trap in Python 3.10+ **`match`/`case`**?',
      answer: 'Writing `case STATUS_OK:` (a bare identifier without a dot) does NOT compare against variable `STATUS_OK` — it creates a wildcard variable binding ANY input! Use Enum dotted names (`case Status.OK:`) or `if` guards.',
    },
  ],
  'ch-54': [
    {
      tag: 'Tech Interview',
      question: 'Compare **`asyncio`**, **`threading`**, and **`multiprocessing`** in CPython.',
      answer: '**`asyncio`** handles massive high-concurrency I/O cleanly on **one single thread** via cooperative `await` yields (zero thread overhead). **`threading`** runs blocking I/O libraries cleanly across OS threads (sharing GIL). **`multiprocessing`** spawns separate processes with independent GILs for true multi-core CPU work.',
    },
    {
      tag: 'Tech Interview',
      question: 'Explain Python **Descriptors (`__get__`, `__set__`)** and **Metaclasses (`type`)**.',
      answer: 'A **Descriptor** placed on a class intercepts attribute lookup/assignment across instances (storing per-instance data in `inst.__dict__` — powering `@property`, ORM fields, and bound methods). A **Metaclass** (`class Meta(type)`) subclasses `type` to customize class creation itself via `__new__`.',
    },
    {
      tag: 'Tech Interview',
      question: 'How does CPython garbage collection combine **Reference Counting** and cyclic **`gc`**?',
      answer: 'Primary **Reference Counting** frees objects immediately when `refcount == 0`. However, two objects referencing each other (`a.next = b; b.next = a`) keep `refcount >= 1` forever, so CPython runs a **generational cyclic Garbage Collector (`gc`)** to reclaim unreachable cycles.',
    },
  ],
};
