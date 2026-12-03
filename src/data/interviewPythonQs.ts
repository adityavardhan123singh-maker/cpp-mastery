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
};
