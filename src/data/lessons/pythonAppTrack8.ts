import type { LessonData } from '../../types/curriculum';

export const PYTHON_APP_TRACK8_LESSONS: LessonData[] = [
  {
    id: 'ch-28',
    chapterNumber: 5,
    trackId: 8,
    language: 'python',
    title: 'Functional & Logic Programming Paradigms',
    subtitle: 'Pure functions, immutability, lambda/map/filter/reduce/partial, closures & pyDatalog logic rules',
    mentalModel:
      'Imperative code gives Python a step-by-step recipe mutating variables (`x = x + 1`). Functional programming is an assembly line of math expressions where nothing mutates in place; Logic programming flips it again — you state Facts and Rules, then ask queries and let inference deduce the answer!',
    keyTakeaways: [
      'Pure Functions always return the same output for identical inputs and cause ZERO side effects (no global mutation, no random numbers, no file/network writes). Together with immutable data, this gives Referential Transparency.',
      'Functions in Python are First-Class (assignable, passable, returnable, storable). Closures capture enclosing variables (remember `def counter()`), while recursion replaces `for`/`while` loops in pure FP.',
      'Higher-Order Functions (`map`, `filter`, `functools.reduce`, `functools.partial`) combine with single-expression `lambda args: expr` functions; Python `and`, `or`, `if-else` use Non-Strict (short-circuit/lazy) evaluation.',
      'Logic Programming builds predicates from Clauses = Facts (`+male("adam")`, `+parent(...)`) and Rules (`son(X, Y) <= male(X) & parent(Y, X)`), including recursive inference (`indirect_manager`), solved by Queries.',
    ],
    conceptSteps: [
      {
        title: '1. Pure Functions, Immutability & Referential Transparency',
        analogy:
          'A pure function is like a sealed vending machine: press `B2` with `$2`, get the same snack without secretly changing the bank balance outside.',
        explanation:
          'Functional programming focuses on *what* to compute using expressions rather than statements mutating shared state. A pure function depends strictly on its arguments (no `global` writes, no I/O, no `random`). Because **pure function + immutable data = referential transparency**, `add(3, 5)` can always be replaced directly by `8` without changing program behavior.',
        snippet: `def multiply_2_pure(numbers):
    new_numbers = []              # Builds new list instead of mutating input
    for n in numbers:
        new_numbers.append(n * 2)
    return new_numbers

A = 5
def impure_sum(b):                # Impure! Reads external global A
    return b + A

orig = [1, 3, 5, 10]
changed = multiply_2_pure(orig)   # orig stays [1, 3, 5, 10]`,
        symbolBreakdown: [
          { symbol: 'Pure function', meaning: 'Deterministic output + zero observable side effects' },
          { symbol: 'Referential Transparency', meaning: 'Call can be swapped with its returned value safely' },
          { symbol: 'FP vs Procedural/OOP', meaning: 'FP uses immutable data + expressions; OOP mutates state via methods' },
        ],
        rememberHook: 'Pure + Immutable = Referentially Transparent. Reading files, random(), or `global` makes a function impure!',
      },
      {
        title: '2. First-Class Functions, Recursion, Closures & Lazy Evaluation',
        analogy:
          'A closure is a backpack worn by an inner function — even after the outer factory finishes, the inner function still carries those enclosing variables inside.',
        explanation:
          'Python functions are First-Class objects: assign `greet = say_hello`, pass `len` to `map`, or return an inner function (`Closure`) that remembers enclosing variables (`counter(start, step)` or `twice` -> `square`). In pure FP, loops are replaced with recursion (`sum_list(lst)`). Python logical operators `and`, `or`, and ternary `if-else` are **Non-Strict (lazy / short-circuit)**: `0 and print("right")` never evaluates the right side!',
        snippet: `def counter(start=0, step=1):
    x = [start]                   # Mutable cell captured in closure
    def _inc():
        x[0] += step
        return x[0]
    return _inc

c1 = counter()
c2 = counter(100, -10)
print(c1(), c2())                 # 1 90

def sum_list(lst):                # Recursion replaces loops
    return lst[0] if len(lst) == 1 else lst[0] + sum_list(lst[1:])

# Short-circuit (non-strict) evaluation:
0 and print("never runs")`,
        symbolBreakdown: [
          { symbol: 'Closure', meaning: 'Inner function remembering enclosing scope bindings' },
          { symbol: 'Non-strict / Lazy', meaning: 'Arguments/branches only evaluated when actually needed (`and`, `or`)' },
          { symbol: 'sum_list(lst[1:])', meaning: 'Head + tail recursion replacing imperative iteration' },
        ],
        rememberHook: 'Closures remember enclosing scope; `0 and expr` skips `expr` (non-strict evaluation)!',
      },
      {
        title: '3. Lambda, map(), filter(), reduce(), partial() & Comprehensions',
        analogy:
          'Think of `filter` as the bouncer picking valid items, `map` as the painter transforming each item, and `reduce` as the compressor folding everything into one value.',
        explanation:
          'Anonymous `lambda arguments: expression` functions hold only a single expression (no multi-line statements). Built-in Higher-Order tools: `map(fn, iter1, iter2)` applies `fn` element-wise (returning a lazy iterator in Python 3 — wrap in `list(...)`), `filter(pred, iter)` keeps elements where `pred(x)` is `True`, `functools.reduce(fn, iter, init)` folds pairs left-to-right, and `functools.partial(fn, fixed_args)` freezes leading parameters. Pythonic **List Comprehensions** `[x*x for x in seq if x >= 3]` express `map + filter` cleanly.',
        snippet: `from functools import reduce, partial

nums = [1, 2, 3, 4]
# Chaining filter -> map -> reduce:
total = reduce(lambda x, y: x + y,
               map(lambda x: x + x, filter(lambda x: x >= 3, nums)))
print(total)                      # 14 (i.e. 6 + 8)

def s_total(a, b, c):
    return a * b + c

fixed = partial(s_total, 5, 15)   # Fixes a=5, b=15; only c remains
print([fixed(c) for c in [13, 10]]) # [88, 65]`,
        symbolBreakdown: [
          { symbol: 'map(fn, a, b)', meaning: 'Applies fn pairwise across one or more iterables (lazy iterator)' },
          { symbol: 'filter(pred, it)', meaning: 'Keeps elements where predicate returns True (1 iterable only)' },
          { symbol: 'reduce(fn, it, init)', meaning: 'Cumulatively reduces sequence from left to right' },
          { symbol: 'partial(fn, ...)', meaning: 'Pre-fills arguments and returns a simpler specialized callable' },
        ],
        rememberHook: 'Python 3 `map` and `filter` return lazy iterators — wrap with `list(...)` or pass directly to `reduce(...)`!',
      },
      {
        title: '4. Logic Programming Paradigm: Facts, Rules & Queries (pyDatalog)',
        analogy:
          'SQL queries tables; Logic Programming (`pyDatalog` / Prolog) queries a family tree of Facts and Rules using resolution & inference.',
        explanation:
          'In Logic Programming, a program is a set of predicates with Syntax, Semantics, and Inference Rules. A Clause is either a **Fact** (axiom assumed true, e.g. `+male("adam")`, `+parent("barney", "adam")`) or a **Rule** (`son(X, Y) <= male(X) & parent(Y, X)` — equivalent to Prolog `:-` with `,` for AND and `;` for OR). **Recursive rules** resolve chains like `indirect_manager(X, Y) <= (manager[X] == Z) & indirect_manager(Z, Y)` or `factorial[N] = N * factorial[N-1]`, answered via **Queries** (`pyDatalog.ask(...)`).',
        snippet: `# Conceptual pyDatalog syntax from APP Unit 4:
# pyDatalog.create_atoms('parent,male,female,son,X,Y')
# +male('adam')
# +parent('barney', 'adam')
# son(X, Y) <= male(X) & parent(Y, X)
# print(pyDatalog.ask('son(adam, Y)'))  # {('barney',)}

# Pure Python equivalent of recursive Logic Inference:
direct = {'Mary': 'John', 'Sam': 'Mary', 'Tom': 'Mary'}
def reaches_managers(emp):
    mgr = direct.get(emp)
    return [] if mgr is None else [mgr] + reaches_managers(mgr)
print(reaches_managers('Sam'))          # ['Mary', 'John']`,
        symbolBreakdown: [
          { symbol: "+pred('a')", meaning: 'Asserts an axiom Fact into the pyDatalog knowledge base' },
          { symbol: 'A <= B & C', meaning: 'Rule (implication): A holds if both B AND C hold' },
          { symbol: 'ask(query)', meaning: 'Evaluates goal against facts + rules via resolution inference' },
        ],
        rememberHook: 'Clause = Fact (base axiom) OR Rule (`Head <= Body`). Combine `&` (AND) with recursive rules for transitive queries!',
      },
    ],
    memoryHooks: [
      { question: 'Why is `map(fn, seq)` in Python 3 wrapped in `list(...)` when printing?', answer: 'In Python 3, `map()` and `filter()` return lazy iterator objects, so printing directly shows `<map object at ...>` instead of elements.' },
      { question: 'Name 3 differences between Functional Programming and OOP (Unit 4 Table):', answer: 'FP uses immutable data, declarative model ("what"), and pure recursion with zero side effects; OOP uses mutable data, imperative model ("how"), loops/conditionals, and methods with state side effects.' },
      { question: 'What is a Clause in Logic Programming?', answer: 'Either a Fact (axiom like `+black("cat")`) or a Rule (inference like `dark(X) <= black(X)`).' },
    ],
    predictBeforeRun: {
      prompt: 'What does this pure Python functional + lazy evaluation snippet output?',
      brokenCode: `from functools import reduce
nums = [1, 2, 3, 4]
res = reduce(lambda a, b: a + b, map(lambda x: x * 2, filter(lambda x: x >= 3, nums)))
print(0 and print("hit"))
print(res)`,
      fixedCode: `0
14`,
      options: ['hit then 0 then 14', '0 then 14', 'False then 20', 'TypeError'],
      correctIndex: 1,
      explanation: '`0 and print("hit")` short-circuits immediately and returns `0` without calling `print("hit")`. Filter keeps `[3, 4]`, map doubles to `[6, 8]`, reduce sums to `14`.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 3,
        caption: 'Pure `filter` -> `map` -> `reduce` transforms `[1, 2, 3, 4]` without mutating the original list.',
        codeExcerpt: 'reduce(+, map(*2, filter(>=3, [1,2,3,4])))',
        cells: [
          { id: 'orig', name: 'nums (untouched)', type: 'list[int]', value: '[1, 2, 3, 4]', address: '0xA100', region: 'heap', note: 'Immutability preserved' },
          { id: 'flt', name: 'filter >= 3', type: 'iterator', value: '3 -> 4', address: '0xA120', region: 'heap', note: 'Lazy stream' },
          { id: 'red', name: 'reduce sum', type: 'int', value: '14 (6 + 8)', address: '0xA140', region: 'stack' },
        ],
      },
      {
        step: 2,
        line: 5,
        caption: 'Closure counter & Logic Inference: `counter(100, -10)` keeps its private enclosing state; rule `indirect_manager` unwinds recursion.',
        codeExcerpt: 'c2() -> 90 | reaches_managers("Sam") -> ["Mary", "John"]',
        cells: [
          { id: 'clo', name: 'c2.__closure__', type: 'cell[int]', value: '[90]', address: '0xA200', region: 'heap', note: 'Remembers enclosing scope' },
          { id: 'kb', name: 'direct facts', type: 'dict', value: 'Sam->Mary, Mary->John', address: '0xA240', region: 'heap', note: 'Base axioms + recursive rule' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the Functional Python lines to compute the sum of doubled even numbers using `filter`, `map`, and `reduce`:',
      lines: [
        'from functools import reduce',
        'nums = [1, 2, 3, 4, 5]',
        'evens = filter(lambda x: x % 2 == 0, nums)',
        'doubled = map(lambda x: x * 2, evens)',
        'print(reduce(lambda a, b: a + b, doubled, 0))',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Import reduce -> define data -> filter evens -> map * 2 -> reduce with sum.',
    },
    challenge: {
      title: 'Python Lab 5: Pure Functional Pipeline & Recursive Logic Inference',
      prompt:
        'Implement two Unit-4 paradigms in Python 3:\n1. Read `n` integers on Line 1 (space-separated) and integer `k` on Line 2. Using **`filter`**, **`map`**, **`functools.reduce`**, and **`functools.partial`** with pure functions, keep numbers `>= k`, double each via `partial(scale, 2)`, and sum them (printing `0` if none qualify).\n2. Read `m` manager facts (`emp,mgr` lines), then a target employee name `target` on the last line. Resolve all **direct & indirect managers** of `target` in order (or `"none"` if `target` has no manager; stop if a cycle occurs). Print:\n- Line 1: functional sum integer\n- Line 2: comma-separated manager chain (or `"none"`)',
      starterFiles: {
        'main.py': `from functools import reduce, partial

nums = list(map(int, input().split()))
k = int(input())
m = int(input())
manager_of = {}
for _ in range(m):
    emp, mgr = input().strip().split(",")
    manager_of[emp] = mgr
target = input().strip()

def scale(factor, x):
    return factor * x

# TODO: 1) Use filter, map, partial(scale, 2), and reduce(..., 0)
# TODO: 2) Recursively resolve all indirect managers of target
`,
      },
      solutionCode: `from functools import reduce, partial

nums = list(map(int, input().split()))
k = int(input())
m = int(input())
manager_of = {}
for _ in range(m):
    emp, mgr = input().strip().split(",")
    manager_of[emp] = mgr
target = input().strip()

def scale(factor, x):
    return factor * x

doubler = partial(scale, 2)
total = reduce(
    lambda a, b: a + b,
    map(doubler, filter(lambda x: x >= k, nums)),
    0,
)

def infer_managers(emp, seen):
    mgr = manager_of.get(emp)
    if mgr is None or mgr in seen:
        return []
    return [mgr] + infer_managers(mgr, seen | {mgr})

chain = infer_managers(target, {target})
print(total)
print(",".join(chain) if chain else "none")
`,
      testCases: [
        {
          id: 'tc-28-1',
          tier: 'basic',
          label: 'Slide pipeline + Sam -> Mary -> John chain',
          stdin: '1 2 3 4\n3\n3\nMary,John\nSam,Mary\nTom,Mary\nSam\n',
          expectedStdout: '14\nMary,John',
        },
        {
          id: 'tc-28-2',
          tier: 'edge',
          label: 'Empty filter (initial=0) & top boss with no manager',
          stdin: '1 2\n10\n2\nMary,John\nSam,Mary\nJohn\n',
          expectedStdout: '0\nnone',
        },
        {
          id: 'tc-28-3',
          tier: 'stress',
          label: 'Negative filter threshold + 3-hop chain',
          stdin: '-5 0 4 6\n0\n3\nA,B\nB,C\nC,D\nA\n',
          expectedStdout: '20\nB,C,D',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot Unit-4 Functional & Legacy Slide Bugs',
      context: 'Select ALL buggy lines in this snippet adapted from the APP slides.',
      lines: [
        'from functools import reduce, partial',
        'double = lambda x: return x * 2',
        'vals = map(lambda x: x + 1, [1, 2, 3])',
        'print(vals[0])',
        'print(reduce(lambda a, b: a + b, []))',
        'f = partial(lambda a, b, c: a * b + c, 5, 15)',
      ],
      acceptedLines: [1, 3, 4],
      explanation:
        'Line 2 puts `return` inside `lambda` (`SyntaxError` — lambdas hold a single expression); Line 4 indexes `vals[0]` directly on a Python 3 lazy `map` iterator (`TypeError`); Line 5 calls `reduce` on an empty list without an initializer (`TypeError`).',
      fixSnippet: `double = lambda x: x * 2
vals = list(map(lambda x: x + 1, [1, 2, 3]))
print(reduce(lambda a, b: a + b, [], 0))`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain Pure Functions, Referential Transparency, Closures, and how Logic Programming (`pyDatalog`) differs from Imperative Python.',
      rubricKeywords: ['pure', 'side effect', 'immutable', 'closure', 'fact', 'rule'],
      sampleChecklist: [
        'Pure functions depend solely on arguments and cause zero side effects.',
        'Pure function + immutable data guarantees referential transparency.',
        'Closures retain enclosing scope bindings even after the outer function returns.',
        'Logic programming defines Facts + Rules and derives answers declaratively via Queries.',
      ],
    },
    drawers: {
      oaPatterns: [
        '21CSC203P Unit 4 Lecture Trap: On Slide 16 `team_names = map(...)` is followed by `print(names)` (printing the original list!), and on Slide 26 `input.split` lacks parentheses `input().split()`. Write `list(map(...))` in Python 3!',
        'APP 10-Mark Favorite: Compare Functional vs Procedural vs Object-Oriented paradigms (Immutability, State/Side Effects, Loops vs Recursion, Abstraction over Data + Behavior).',
      ],
      underTheHood: [
        'Every Python closure stores captured outer variables inside `fn.__closure__` cell objects, keeping them alive after the outer stack frame pops.',
      ],
    },
  },
  {
    id: 'ch-29',
    chapterNumber: 6,
    trackId: 8,
    language: 'python',
    title: 'Parallel, Concurrent & Socket Programming',
    subtitle: 'Shared vs message passing, Work Pool, Threads/Locks/Semaphores & TCP/UDP Client-Server sockets',
    mentalModel:
      'Parallel models split one big job across workers (either sharing one whiteboard with a `Lock` key, or mailing envelopes in Message Passing). Network sockets work like two telephones: TCP dials a continuous connected stream (`SOCK_STREAM`), while UDP mails standalone postcards (`SOCK_DGRAM`).',
    keyTakeaways: [
      'Parallel architectures split into Shared Memory (threads sharing address space) and Message Passing (separate local memories communicating via send/receive). Decomposition can be Functional (split by task) or Domain (split by data).',
      '5 Parallel Models (Unit 4): Phase-Parallel (supersteps = computation + barrier), Divide & Conquer, Pipeline, Process Farm (Master-Slave), and Work Pool (dynamic load balancing).',
      'Shared threads cause Race Conditions on non-atomic steps (`x += 1`). Protect critical sections with `Lock` (`acquire`/`release`), `RLock` (same thread re-entry), `Semaphore(count)`, `Event`, `Condition`, or `queue.Queue` (Producer-Consumer).',
      'TCP Server (`SOCK_STREAM`): `socket() -> bind() -> listen() -> accept() -> recv()/send() -> close()`. UDP (`SOCK_DGRAM`) is connectionless and skips `listen()`/`accept()`, using `recvfrom()` and `sendto()`.',
    ],
    conceptSteps: [
      {
        title: '1. Parallel Architectures, Decomposition & 5 Parallel Models',
        analogy:
          'Shared Memory is five chefs cooking in one shared kitchen; Message Passing is five separate kitchens texting each other over a network.',
        explanation:
          'Parallelism can be **Explicit** (`fork/join`, threads, semaphores coded manually) or **Implicit** (declarative languages letting the runtime parallelize safely). Two main decompositions exist: **Functional Decomposition** (split tasks across machines) and **Domain Decomposition** (partition data slices). Unit 4 covers 5 classic models: **Phase-Parallel** (supersteps alternating independent compute + synchronous interaction barrier), **Divide & Conquer**, **Pipeline** (overlapped stream stages `P -> Q -> R`), **Process Farm** (Master-Slave), and **Work Pool** (idle workers fetch jobs from a shared pool until empty — automatic load balancing!).',
        snippet: `# Process Farm / Work Pool conceptual workflow:
# 1. Master or pool holds pending tasks [T1, T2, T3, ...]
# 2. Free worker P fetches next task, computes, optionally adds subtasks
# 3. Terminates when the Work Pool is empty!

# Phase-Parallel superstep pattern:
# Superstep 1: [C1, C2, C3 compute in parallel] -> Synchronous Barrier
# Superstep 2: [C1, C2, C3 compute next step] -> Synchronous Barrier`,
        symbolBreakdown: [
          { symbol: 'Shared Memory', meaning: 'CPUs share global RAM; requires synchronization against races' },
          { symbol: 'Message Passing', meaning: 'Isolated node memories; communicate via explicit send/receive' },
          { symbol: 'Work Pool', meaning: 'Shared task queue pulling dynamically -> automatic load balancing' },
        ],
        rememberHook: 'Shared Memory = one RAM + locks; Message Passing = separate RAM + network send/recv; Work Pool = dynamic load balance!',
      },
      {
        title: '2. Python Threads, Processes, Race Conditions & Lock/RLock',
        analogy:
          'Without a bathroom key (`Lock`), two threads reading `x = 0` at the same instant both think they updated `0 -> 1` and overwrite each other (`Race Condition`).',
        explanation:
          'Create threads via `threading.Thread(target=fn, args=(...,))` or subclass `Thread` and override `def run(self):`, then call `.start()` and `.join()`. Use `multiprocessing.Process` to bypass the GIL across CPU cores. When multiple threads mutate shared `global x` (`x += 1` and `x -= 1`), interleaved scheduling triggers a **Race Condition**. A **`Lock`** has 4 rules: unlocked -> `acquire()` locks; locked -> `acquire()` blocks; unlocked -> `release()` raises **`RuntimeError`**; locked -> `release()` unlocks. **`RLock`** lets the *same* owning thread re-acquire without deadlocking itself (`incr()` calling `add(1)`).',
        snippet: `import threading

x = 0
lock = threading.Lock()

def incr(count):
    global x
    with lock:                    # Equivalent to acquire() ... release() cleanly
        for _ in range(count):
            x += 1

class SafeCounter:
    def __init__(self):
        self.rlock = threading.RLock()
        self.val = 0
    def add(self, n):
        with self.rlock: self.val += n
    def inc(self):
        with self.rlock: self.add(1) # Safe re-entry via RLock!`,
        symbolBreakdown: [
          { symbol: 't.start() / t.join()', meaning: 'Spawns concurrent execution and waits for thread completion' },
          { symbol: 'threading.Lock()', meaning: 'Binary mutex (calling release() when unlocked -> RuntimeError!)' },
          { symbol: 'threading.RLock()', meaning: 'Re-entrant lock allowing nested acquisition by the same owner thread' },
        ],
        rememberHook: 'Normal `Lock` deadlocks if the same thread acquires it twice; use `RLock` for nested `self.incr() -> self.add()`!',
      },
      {
        title: '3. Semaphores, Events, Conditions & Producer-Consumer Queue',
        analogy:
          '`Semaphore(k)` is a parking lot with `k` spaces; `Event` is a green traffic flag (`set`/`wait`); `queue.Queue` is a thread-safe conveyor belt!',
        explanation:
          'Beyond binary locks: **`Semaphore(N)`** tracks an internal counter (`Semaphore(0)` makes consumer wait on `acquire()` until producer calls `release()`). **`Event`** signals state (`clear()`, `set()`, `wait()`). **`Condition`** lets threads `wait()` for `not items` and wake up on `notify()` while holding the lock. For classic Producer-Consumer in Python 3, **`import queue`** (`queue.Queue()`) gives a built-in thread-safe FIFO buffer (note: slides show legacy Python 2 `Queue.Queue()` and `setDaemon(True)` — Python 3 uses lowercase `queue.Queue()` and `daemon=True`).',
        snippet: `# Modern Python 3 Producer-Consumer with queue.Queue:
import threading, queue

items = queue.Queue()

def producer():
    for i in range(5):
        items.put(i)              # Thread-safe enqueue
    items.put(None)               # Sentinel stops consumer cleanly

def consumer():
    while True:
        val = items.get()
        if val is None: break
        print("Got:", val)`,
        symbolBreakdown: [
          { symbol: 'Semaphore(0)', meaning: 'Signaling barrier: wait (`acquire`) until producer calls `release`' },
          { symbol: 'Event / Condition', meaning: 'Cross-thread signaling (`wait()`, `set()`, `notify()`)' },
          { symbol: 'queue.Queue()', meaning: 'Python 3 thread-safe FIFO queue (`Queue` was renamed lowercase!)' },
        ],
        rememberHook: 'Unit 4 slides print Python 2 `Queue.Queue` — always write lowercase `import queue` in Python 3!',
      },
      {
        title: '4. Python Network Programming: TCP vs UDP Sockets',
        analogy:
          'TCP (`SOCK_STREAM`) is a phone call (`listen`, `accept`, continuous conversation); UDP (`SOCK_DGRAM`) is sending postcards (`sendto`, `recvfrom`, no connection setup).',
        explanation:
          'A **Socket** is a software endpoint identified by `(IP_address, port)`. Create one with `socket.socket(family, type)`: `AF_INET` (IPv4) with **`SOCK_STREAM`** (connection-oriented TCP) or **`SOCK_DGRAM`** (connectionless, unreliable UDP). **Client/Server Symmetry (TCP):** Server runs `socket() -> bind((host, port)) -> listen(backlog) -> accept() -> recv()/send() -> close()`, while Client runs `socket() -> connect((host, port)) -> send()/recv() -> close()`. In Python 3, socket payloads must be **`bytes`** (`msg.encode()` / `data.decode()`).',
        snippet: `# Modern Python 3 TCP Server vs UDP Client:
import socket

# TCP Server skeleton:
srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
srv.bind((socket.gethostname(), 9999))
srv.listen(5)
# conn, addr = srv.accept()       # Blocks until client connects
# conn.send(b"Server Saying Hi")  # Python 3 requires bytes (b"...")
# conn.close()

# UDP Client snippet (connectionless):
udp = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
# udp.sendto(b"Hello Python!", (socket.gethostname(), 12345))`,
        symbolBreakdown: [
          { symbol: 'SOCK_STREAM', meaning: 'Connected, reliable byte stream (TCP: send/recv)' },
          { symbol: 'SOCK_DGRAM', meaning: 'Connectionless datagrams (UDP: sendto/recvfrom)' },
          { symbol: 'bind/listen/accept', meaning: 'Server lifecycle trio before reading TCP data' },
        ],
        rememberHook: 'TCP = `SOCK_STREAM` (`bind->listen->accept` + `send`/`recv`); UDP = `SOCK_DGRAM` (`sendto`/`recvfrom`).',
      },
    ],
    memoryHooks: [
      { question: 'What happens if you call `release()` on an already unlocked `threading.Lock`?', answer: 'Python raises a `RuntimeError: release unlocked lock` exception.' },
      { question: 'List the exact 6 steps of a TCP Server socket lifecycle in order:', answer: '`socket()` -> `bind((host, port))` -> `listen(backlog)` -> `accept()` -> `recv()/send()` -> `close()`.' },
      { question: 'Compare `SOCK_STREAM` (TCP) vs `SOCK_DGRAM` (UDP) methods:', answer: 'TCP is connection-oriented and uses `send()`/`recv()` after `connect()`/`accept()`; UDP is connectionless and uses `sendto()`/`recvfrom()` directly.' },
    ],
    predictBeforeRun: {
      prompt: 'Look at this Lock + Threading snippet. Why does `release()` crash on Line 4?',
      brokenCode: `import threading
lock = threading.Lock()
# forgot lock.acquire()!
lock.release()
print("Done")`,
      fixedCode: `lock.acquire()
lock.release()`,
      options: ['Prints Done safely', 'Deadlocks forever', 'Raises RuntimeError: release unlocked lock', 'Resets lock to locked'],
      correctIndex: 2,
      explanation: 'Rule 3 from APP Unit 4 (`LOCK in python`): calling `release()` when the lock is already in the unlocked state raises `RuntimeError`!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 4,
        caption: 'Mutex State Machine: `Lock` starts `unlocked`; `acquire()` switches it to `locked`, blocking Thread-2 until `release()`.',
        codeExcerpt: 'lock.acquire() -> write critical section -> lock.release()',
        cells: [
          { id: 'lk', name: 'lock state', type: 'threading.Lock', value: 'LOCKED (owner=T1)', address: '0xB100', region: 'heap', note: 'T2 blocked waiting' },
          { id: 'sh', name: 'shared x', type: 'int (global)', value: '100', address: '0xB120', region: 'static', note: 'Protected by Lock' },
        ],
      },
      {
        step: 2,
        line: 8,
        caption: 'TCP Server-Client Symmetry: `bind((host, 9999))` + `listen(5)` + `accept()` opens a dedicated `conn` socket per client.',
        codeExcerpt: 'conn, addr = s.accept() | client.connect((host, 9999))',
        cells: [
          { id: 'srv', name: 'server socket', type: 'SOCK_STREAM', value: 'LISTENING :9999', address: '0xB200', region: 'heap', note: 'backlog=5' },
          { id: 'cli', name: 'client endpoint', type: '(IP, port)', value: 'CONNECTED -> conn', address: '0xB240', region: 'heap', note: 'Bidirectional TCP' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to start a Python 3 TCP Server socket on port `9999` and accept one client:',
      lines: [
        'import socket',
        's = socket.socket(socket.AF_INET, socket.SOCK_STREAM)',
        's.bind(("localhost", 9999))',
        's.listen(5)',
        'conn, addr = s.accept()',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Create SOCK_STREAM socket -> bind -> listen -> accept.',
    },
    challenge: {
      title: 'Python Lab 6: Work-Pool Mutex & TCP/UDP Socket State Simulator',
      prompt:
        'Because browser WASM cannot open real OS threads or network ports, implement a deterministic Python 3 simulator for Unit 4 concurrency & sockets!\nRead integer `n` commands:\n- `ADD worker v`: simulated lock-protected increment (`x += v`)\n- `LOCK_REL`: if `locked` is `False`, record `"RuntimeError"`; else unlock\n- `LOCK_ACQ`: set `locked = True`\n- `WORK_ENQ job`: append `job` to Work Pool queue\n- `WORK_POP worker`: pop next job (FIFO) or record `"EMPTY"`\n- `TCP_STEP op`: track TCP server state transitions `INIT -> BOUND -> LISTENING -> CONNECTED -> CLOSED` (`ACCEPT` only succeeds from `LISTENING` and records `"ACCEPT_OK"`, otherwise `"ERR"`)\nOutput **Line 1:** final `x`, **Line 2:** comma-separated event log (or `"none"` if empty) for `LOCK_REL` errors, `WORK_POP` results, and `TCP_STEP ACCEPT` outcomes.',
      starterFiles: {
        'main.py': `from collections import deque

n = int(input())
x = 0
locked = False
pool = deque()
tcp_state = "INIT"
events = []

for _ in range(n):
    parts = input().strip().split()
    cmd = parts[0]
    # TODO: handle ADD, LOCK_ACQ, LOCK_REL, WORK_ENQ, WORK_POP, TCP_STEP
`,
      },
      solutionCode: `from collections import deque

n = int(input())
x = 0
locked = False
pool = deque()
tcp_state = "INIT"
events = []

for _ in range(n):
    parts = input().strip().split()
    cmd = parts[0]
    if cmd == "ADD":
        x += int(parts[2])
    elif cmd == "LOCK_ACQ":
        locked = True
    elif cmd == "LOCK_REL":
        if not locked:
            events.append("RuntimeError")
        else:
            locked = False
    elif cmd == "WORK_ENQ":
        pool.append(parts[1])
    elif cmd == "WORK_POP":
        events.append(pool.popleft() if pool else "EMPTY")
    elif cmd == "TCP_STEP":
        op = parts[1]
        if op == "BIND" and tcp_state == "INIT":
            tcp_state = "BOUND"
        elif op == "LISTEN" and tcp_state == "BOUND":
            tcp_state = "LISTENING"
        elif op == "ACCEPT":
            if tcp_state == "LISTENING":
                tcp_state = "CONNECTED"
                events.append("ACCEPT_OK")
            else:
                events.append("ERR")
        elif op == "CLOSE":
            tcp_state = "CLOSED"

print(x)
print(",".join(events) if events else "none")
`,
      testCases: [
        {
          id: 'tc-29-1',
          tier: 'basic',
          label: 'Work Pool dispatch + unlocked release + full TCP lifecycle',
          stdin: '9\nADD T1 5\nLOCK_REL\nWORK_ENQ J1\nWORK_POP W1\nWORK_POP W2\nTCP_STEP BIND\nTCP_STEP LISTEN\nTCP_STEP ACCEPT\nTCP_STEP CLOSE\n',
          expectedStdout: '5\nRuntimeError,J1,EMPTY,ACCEPT_OK',
        },
        {
          id: 'tc-29-2',
          tier: 'edge',
          label: 'Accept before listen fails + valid Lock cycle',
          stdin: '5\nLOCK_ACQ\nLOCK_REL\nTCP_STEP BIND\nTCP_STEP ACCEPT\nADD T2 -3\n',
          expectedStdout: '-3\nERR',
        },
        {
          id: 'tc-29-3',
          tier: 'stress',
          label: 'Only ADD commands -> no logged events',
          stdin: '2\nADD A 10\nADD B 20\n',
          expectedStdout: '30\nnone',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot Unit-4 Python 2/3 Socket & Concurrency Bugs',
      context: 'Select ALL buggy lines in this Python 3 TCP/Queue code.',
      lines: [
        'import socket, queue',
        's = socket.socket(socket.AF_INET, socket.SOCK_STREAM)',
        's.bind("localhost", 9999)',
        's.send("Hello")',
        'q = Queue.Queue()',
        'print "Socket Ready"',
      ],
      acceptedLines: [2, 3, 4, 5],
      explanation:
        'Line 3 misses the tuple around address `s.bind(("localhost", 9999))`; Line 4 passes a `str` instead of `bytes` (`b"Hello"`) and calls `send` on an unbound listening socket; Line 5 uses removed Python 2 `Queue` instead of `queue.Queue()`; Line 6 uses Python 2 `print` without parentheses.',
      fixSnippet: `s.bind(("localhost", 9999))
# after accept(): conn.send(b"Hello")
q = queue.Queue()
print("Socket Ready")`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain Shared Memory vs Message Passing, `Lock` vs `RLock`, and the exact steps distinguishing a TCP (`SOCK_STREAM`) server from a UDP (`SOCK_DGRAM`) endpoint.',
      rubricKeywords: ['shared', 'message', 'lock', 'rlock', 'listen', 'datagram'],
      sampleChecklist: [
        'Shared memory shares one RAM space with locks/semaphores; message passing uses isolated RAM + send/receive.',
        'Lock blocks re-entry by the same thread; RLock permits nested re-entry by the owning thread.',
        'TCP binds, listens, accepts, and uses send/recv; UDP skips listen/accept and uses sendto/recvfrom.',
      ],
    },
    drawers: {
      oaPatterns: [
        'APP Unit 4 OA Question: Distinguish **Process Farm (Master-Slave)** vs **Work Pool** (coordinator assigns vs dynamic shared pool) and **Functional Decomposition** vs **Domain Decomposition**.',
        'APP Exam Diagram: Draw Client/Server Symmetry for TCP sockets (`socket -> bind -> listen -> accept -> recv/send -> close`).',
      ],
      underTheHood: [
        'In CPython, CPU-bound `threading.Thread` workers share a single core lock (the **GIL**), which is why Unit 4 pairs `threading` with `multiprocessing.Process` for true multi-core parallelism!',
      ],
    },
  },
  {
    id: 'ch-30',
    chapterNumber: 7,
    trackId: 8,
    language: 'python',
    title: 'Automata-Based & Symbolic Programming (DFA, NFA & SymPy)',
    subtitle: '5-tuple DFA/NFA, epsilon transitions, Regex-to-FA, automata library & SymPy calculus/algebra/matrices',
    mentalModel:
      'Automata programming treats your code as a board game with circles (states) and arrows (inputs) deciding YES/NO acceptance. Symbolic programming (SymPy) keeps `pi`, `x`, and `1/2` exact like algebra on paper instead of rounding to `0.5` or `3.14159`!',
    keyTakeaways: [
      'A DFA is a 5-tuple `(Q, Σ, δ, q0, F)` where `δ: Q × Σ -> Q` maps each `(state, symbol)` to exactly ONE next state; an NFA (`NDFA`) maps `δ: Q × Σ -> P(Q)` (set of states) and allows `ε`-transitions.',
      'Convert any Regex to an NFA structurally using `R + S` (parallel branches), `R S` (chaining), and `R*` (loop with `ε` entry/exit). Python `automata.fa` checks inputs via `read_input()`, `read_input_stepwise()`, and `accepts_input()`.',
      'SymPy handles exact symbolic math: `Rational(1, 2)`, `Symbol("x")`, exact constants (`pi`, `E`, `oo`), and converts to decimals only when you call `.evalf()`.',
      'SymPy Calculus & Algebra: `limit(f, x, a)`, `diff(f, x, n)`, `integrate(f, x)` or definite `(x, a, b)`, `.series()`, `expand()`, `simplify()`, `trigsimp()`, `factor()`, `Eq` + `solve()` / `solveset()`, `satisfiable()`, and `Matrix`.',
    ],
    conceptSteps: [
      {
        title: '1. Formal Languages, 3 Automata Types & DFA 5-Tuple',
        analogy:
          'A light switch DFA only needs 1 bit of memory (`off` or `on`). An odd number of flips stops on the double-circled accepting state `on`!',
        explanation:
          'Computational machines fall into 3 levels: **Finite Automata** (finite memory — small controllers), **Push-Down Automata** (infinite stack — parsers), and **Turing Machines** (unrestricted tape — any computer). An **Alphabet (`Σ`)** is a finite symbol set, a **String** is a sequence over `Σ` (`ε` = empty string), and a **Language (`L`)** is a set of accepted strings. A **DFA** is `(Q, Σ, δ, q0, F)` with `δ: Q × Σ -> Q` deterministic transitions and accepting states `F` drawn with double loops.',
        snippet: `# Pure Python DFA transition table (accepts binary ending in '0'):
delta = {
    'q0': {'0': 'q1', '1': 'q0'},
    'q1': {'0': 'q1', '1': 'q0'},
}
state = 'q0'
for ch in "1010":
    state = delta[state][ch]
print(state in {'q1'})            # True (ends with '0')`,
        symbolBreakdown: [
          { symbol: '(Q, Σ, δ, q0, F)', meaning: 'States, Alphabet, Transition fn, Start state, Accepting set' },
          { symbol: 'ε (epsilon)', meaning: 'The empty string of length 0' },
          { symbol: 'Double circle', meaning: 'Visual marker for an accepting/final state in `F`' },
        ],
        rememberHook: 'DFA = 5-tuple `(Q, Σ, δ, q0, F)` with ONE deterministic next state per `(state, symbol)`!',
      },
      {
        title: '2. NFA (NDFA), Regex-to-FA & Python `automata` Library',
        analogy:
          'A DFA must follow one rail track; an NFA can split into multiple clones simultaneously (`{q0, q1}`) and jump across `ε` bridges for free!',
        explanation:
          'An **NFA** extends DFA so `δ: Q × Σ -> P(Q)` returns a *set* of possible next states and allows `ε` (empty-string `""`) transitions. You can compile any regular expression into an NFA with 3 rules: **Union (`R + S`)** = parallel edges, **Concatenation (`R S`)** = intermediate node, **Kleene Star (`R*`)** = `ε`-loop. In Python `automata-lib`, build `DFA(...)` or `NFA(...)` with dictionaries and query `.read_input()`, `.read_input_stepwise()`, `.accepts_input()`, and `.validate()`.',
        snippet: `# From APP Unit 5 (automata-lib syntax):
# from automata.fa.dfa import DFA
# from automata.fa.nfa import NFA
# dfa = DFA(
#     states={'q0', 'q1', 'q2'},
#     input_symbols={'0', '1'},
#     transitions={
#         'q0': {'0': 'q0', '1': 'q1'},
#         'q1': {'0': 'q0', '1': 'q2'},
#         'q2': {'0': 'q2', '1': 'q1'},
#     },
#     initial_state='q0',
#     final_states={'q1'},
# )
# print(dfa.accepts_input('01'))   # True  (odd number of '1's after '0')`,
        symbolBreakdown: [
          { symbol: 'δ -> P(Q)', meaning: 'NFA transition returns a subset of states (Power Set)' },
          { symbol: "'' (empty key)", meaning: 'Represents `ε` / lambda jump in `automata.fa.nfa.NFA`' },
          { symbol: 'read_input_stepwise', meaning: 'Yields the exact sequence of visited states for debugging' },
        ],
        rememberHook: 'NFA differs from DFA in 3 ways: `ε`-edges allowed, zero/missing transitions allowed, multiple edges with the same symbol allowed!',
      },
      {
        title: '3. SymPy Foundations: Symbols, Rational & .evalf()',
        analogy:
          'Normal Python `1 / 2 + 1 / 3` immediately smashes numbers into `0.8333333333333333`. SymPy keeps `5/6` exact until you explicitly ask for `.evalf()`.',
        explanation:
          'SymPy is a pure-Python **Computer Algebra System (CAS)**. Declare algebraic unknowns explicitly with `x = sym.Symbol("x")` or `x, y = sym.symbols("x y")`. Construct exact fractions via `sym.Rational(1, 2)` and use exact constants `sym.pi`, `sym.E` / `sym.exp(1)`, and infinity `sym.oo`. Call `.evalf()` whenever you want a floating-point decimal approximation.',
        snippet: `import sympy as sym

a = sym.Rational(1, 2)
b = sym.Rational(1, 3)
print(a + b)                      # 5/6 (exact!)

x, y = sym.symbols('x y')
print(x + y + x - y)              # 2*x
print(round(float(sym.pi.evalf()), 4)) # 3.1416`,
        symbolBreakdown: [
          { symbol: "symbols('x y')", meaning: 'Declares symbolic variables for algebraic manipulation' },
          { symbol: 'Rational(p, q)', meaning: 'Exact fraction p/q with zero float rounding loss' },
          { symbol: 'expr.evalf()', meaning: 'Evaluates symbolic constant/expression into floating-point' },
        ],
        rememberHook: 'Always declare unknowns via `symbols()` first; keep fractions exact with `Rational(p, q)`!',
      },
      {
        title: '4. SymPy Calculus, Algebra, Solvers & Symbolic Matrices',
        analogy:
          'SymPy is like having a pocket mathematician inside Python who knows derivatives, integrals, Taylor series, trig identities, and symbolic matrices.',
        explanation:
          'Unit 5 SymPy toolkit spans 4 operations: **Calculus**: `limit(expr, x, 0)`, `diff(expr, x[, n])`, `integrate(expr, x)` (indefinite) or `integrate(expr, (x, a, b))` (definite), and `.series()`. **Algebra**: `expand((x+y)**2)`, `simplify(expr)`, `trigsimp(sin(x)**2 + cos(x)**2)`, `factor()`. **Equations & Logic**: `solve(Eq(x + 1, 3), x)`, `solveset(x**4 - 1, x)`, `satisfiable(x & y)`. **Linear Algebra**: `Matrix([[1, x], [y, 1]]) ** 2` multiplies matrices symbolically!',
        snippet: `import sympy as sym
x = sym.Symbol('x')

print(sym.limit(sym.sin(x) / x, x, 0))        # 1
print(sym.diff(3 * x**2 + 1, x))              # 6*x
print(sym.integrate(6*x**3 + 2*x**2 + 3*x, (x, 0, 1))) # 11/3
print(sym.simplify(sym.sin(x)**2 + sym.cos(x)**2))     # 1
print(sym.solve(sym.Eq(x + 1, 3), x))         # [2]
print(sym.Matrix([[1, 2], [3, 4], [0, 3]]) * sym.Matrix([2, 2]))`,
        symbolBreakdown: [
          { symbol: 'diff(f, x, n)', meaning: 'nth derivative of symbolic expression f with respect to x' },
          { symbol: 'integrate(f, (x,a,b))', meaning: 'Definite integral from a to b (omit bounds for antiderivative)' },
          { symbol: 'Eq(lhs, rhs)', meaning: 'Symbolic equation lhs = rhs passed into solve() / solveset()' },
        ],
        rememberHook: '`limit`, `diff`, `integrate`, `series`, `expand`, `simplify`, `solve`, `Matrix` — the complete Unit-5 SymPy toolkit!',
      },
    ],
    memoryHooks: [
      { question: 'What is `sym.integrate(6*x**3 + 2*x**2 + 3*x, (x, 0, 1))` (Unit 5 Slide 39)?', answer: '`3/2 + 2/3 + 3/2 = 11/3` (exact `Rational`, never rounded to `3.6666...`).' },
      { question: 'Name the 3 Automata types ordered by memory power (Slide 6):', answer: '1. Finite Automata (finite memory) -> 2. Push-Down Automata (stack memory) -> 3. Turing Machines (unrestricted memory).' },
      { question: 'What does `sym.expand((x + y)**2)` vs `sym.simplify(sin(x)**2 + cos(x)**2)` produce?', answer: '`x**2 + 2*x*y + y**2` and `1` respectively.' },
    ],
    predictBeforeRun: {
      prompt: 'What does this SymPy calculus + algebra block print?',
      brokenCode: `import sympy as sym
x = sym.symbols('x')
print(sym.limit(sym.sin(x) / x, x, 0))
print(sym.diff(sym.sin(2 * x), x))`,
      fixedCode: `1
2*cos(2*x)`,
      options: ['0 then cos(2*x)', '1 then 2*cos(2*x)', 'ZeroDivisionError', 'oo then 2*sin(x)'],
      correctIndex: 1,
      explanation: 'Classic limit `lim(sin(x)/x, x->0) = 1`, and chain-rule derivative `d/dx(sin(2x)) = 2*cos(2*x)`.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 3,
        caption: 'DFA Slide 16 trace: reading `"01"` transitions `q0 -(0)-> q0 -(1)-> q1` (final_states = `{q1}`) -> ACCEPTED!',
        codeExcerpt: "q0 -> q0 -> q1 (final={'q1'})",
        cells: [
          { id: 'st', name: 'current state', type: 'str', value: 'q1 (ACCEPT)', address: '0xC100', region: 'stack', note: 'In final_states' },
          { id: 'path', name: 'stepwise trace', type: 'list[str]', value: '["q0", "q0", "q1"]', address: '0xC140', region: 'heap' },
        ],
      },
      {
        step: 2,
        line: 6,
        caption: 'SymPy Expression Tree stores `6*x**3 + 2*x**2 + 3*x` symbolically so `integrate(..., (x, 0, 1))` yields exact `11/3`.',
        codeExcerpt: 'sym.integrate((6*x**3 + 2*x**2 + 3*x), (x, 0, 1))',
        cells: [
          { id: 'symx', name: 'x', type: 'sym.Symbol', value: "Symbol('x')", address: '0xC200', region: 'heap', note: 'Algebraic indeterminate' },
          { id: 'res', name: 'integral result', type: 'sym.Rational', value: '11/3', address: '0xC240', region: 'heap', note: 'Zero float precision loss' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to declare `x`, compute the definite integral of `sin(x)` from `0` to `sym.pi/2`, and solve `Eq(x + 1, 3)`:',
      lines: [
        'import sympy as sym',
        "x = sym.Symbol('x')",
        'area = sym.integrate(sym.sin(x), (x, 0, sym.pi / 2))',
        'sol = sym.solve(sym.Eq(x + 1, 3), x)',
        'print(area, sol)',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Import sympy -> declare Symbol x -> integrate -> solve Eq -> print.',
    },
    challenge: {
      title: 'Python Lab 7: DFA Trace + Real SymPy Calculus & Equation Solver',
      prompt:
        'Using real **`import sympy as sym`** plus the Slide 16 DFA transition table (`q0: {0:q0, 1:q1}`, `q1: {0:q0, 1:q2}`, `q2: {0:q2, 1:q1}`, `initial="q0"`, `final={"q1"}`), read 2 lines from stdin:\n- Line 1: binary string `bits` for the DFA\n- Line 2: one of `DIFF <expr>`, `INT <expr> <a> <b>`, `EXPAND <expr>`, `SOLVE <lhs> <rhs>` using symbol `x` (parsed safely with `sym.sympify(...)`)\nPrint:\n- Line 1: `"ACCEPT"` or `"REJECT"` followed by `->` path joined by `"-"` (e.g. `ACCEPT q0-q0-q1`)\n- Line 2: `str(...)` of the exact SymPy result (`sym.solve(sym.Eq(lhs, rhs), x)` for `SOLVE`)',
      starterFiles: {
        'main.py': `import sympy as sym

bits = input().strip()
parts = input().strip().split()
cmd = parts[0]

transitions = {
    'q0': {'0': 'q0', '1': 'q1'},
    'q1': {'0': 'q0', '1': 'q2'},
    'q2': {'0': 'q2', '1': 'q1'},
}
x = sym.Symbol('x')

# TODO: 1) Trace bits on DFA starting at q0, check final_states={'q1'}
# TODO: 2) Run DIFF / INT / EXPAND / SOLVE with sympy and print result
`,
      },
      solutionCode: `import sympy as sym

bits = input().strip()
parts = input().strip().split()
cmd = parts[0]

transitions = {
    'q0': {'0': 'q0', '1': 'q1'},
    'q1': {'0': 'q0', '1': 'q2'},
    'q2': {'0': 'q2', '1': 'q1'},
}
x = sym.Symbol('x')
locals_map = {'x': x, 'sin': sym.sin, 'cos': sym.cos, 'exp': sym.exp, 'pi': sym.pi}

state = 'q0'
path = [state]
for ch in bits:
    state = transitions[state][ch]
    path.append(state)

status = 'ACCEPT' if state == 'q1' else 'REJECT'
print(status, "-".join(path))

if cmd == 'DIFF':
    expr = sym.sympify(parts[1], locals=locals_map)
    print(sym.diff(expr, x))
elif cmd == 'INT':
    expr = sym.sympify(parts[1], locals=locals_map)
    a = sym.sympify(parts[2], locals=locals_map)
    b = sym.sympify(parts[3], locals=locals_map)
    print(sym.integrate(expr, (x, a, b)))
elif cmd == 'EXPAND':
    expr = sym.sympify(parts[1], locals=locals_map)
    print(sym.expand(expr))
elif cmd == 'SOLVE':
    lhs = sym.sympify(parts[1], locals=locals_map)
    rhs = sym.sympify(parts[2], locals=locals_map)
    print(sym.solve(sym.Eq(lhs, rhs), x))
`,
      testCases: [
        {
          id: 'tc-30-1',
          tier: 'basic',
          label: 'Slide 16 DFA "01" ACCEPT + Slide 39 definite integral (11/3)',
          stdin: '01\nINT 6*x**3+2*x**2+3*x 0 1\n',
          expectedStdout: 'ACCEPT q0-q0-q1\n11/3',
        },
        {
          id: 'tc-30-2',
          tier: 'edge',
          label: 'Slide 16 DFA "011" REJECT + DIFF 3*x**2+1 -> 6*x',
          stdin: '011\nDIFF 3*x**2+1\n',
          expectedStdout: 'REJECT q0-q0-q1-q2\n6*x',
        },
        {
          id: 'tc-30-3',
          tier: 'stress',
          label: 'Empty input epsilon + SOLVE x+1 = 3 -> [2]',
          stdin: '\nSOLVE x+1 3\n',
          expectedStdout: 'REJECT q0\n[2]',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot SymPy & Automata Mistakes',
      context: 'Select ALL buggy lines in this Unit-5 script.',
      lines: [
        'import sympy as sym',
        'print(x + x)',
        'print(sym.diff(sin(x), x, x))',
        'frac = 1 / 2',
        'ans = sym.solve(sym.Eq(sym.Symbol("t") + 1, 3), sym.Symbol("t"))',
      ],
      acceptedLines: [1, 2, 3],
      explanation:
        'Line 2 uses `x` without declaring `x = sym.Symbol("x")` (`NameError`); Line 3 calls `sin(x)` unqualified without `sym.sin` and passes `x, x` (second arg can be symbol, optional int order — `sym.diff(sym.sin(x), x, 2)` uses an integer order); Line 4 creates Python float `0.5` instead of `sym.Rational(1, 2)`.',
      fixSnippet: `x = sym.Symbol('x')
print(sym.diff(sym.sin(x), x, 2))
frac = sym.Rational(1, 2)`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain the 5-tuple `(Q, Σ, δ, q0, F)` for DFA vs NFA, and why SymPy uses `Symbol` and `Rational` instead of standard floats.',
      rubricKeywords: ['5-tuple', 'power set', 'epsilon', 'symbol', 'rational', 'exact'],
      sampleChecklist: [
        'DFA maps (state, symbol) -> single next state; NFA maps -> subset in P(Q) and allows ε transitions.',
        'SymPy uses Symbol objects to build algebraic trees for exact diff/integrate/solve.',
        'Rational prevents binary float approximation (preserving 11/3 or pi until .evalf()).',
      ],
    },
    drawers: {
      oaPatterns: [
        'APP Unit 5 Exam Question: Convert a Regex like `(ab)* + ba` into an NFA using `R + S`, `RS`, `R*` rules (Slide 25).',
        'APP SymPy Cheat Sheet: `limit()`, `diff()`, `integrate()`, `series()`, `expand()`, `simplify()`, `trigsimp()`, `Eq() + solve()`, `Matrix()`.',
      ],
      underTheHood: [
        'In `automata-lib`, `nfa` evaluates inputs by maintaining a reachable-state set updated through `ε`-closure at every character step.',
      ],
    },
  },
  {
    id: 'ch-31',
    chapterNumber: 8,
    trackId: 8,
    language: 'python',
    title: 'Event-Driven Programming & Tkinter GUI',
    subtitle: 'Event loop, callbacks/triggers, pack/grid/place geometry managers, widgets & IntVar/DoubleVar',
    mentalModel:
      'Normal scripts run top-to-bottom until finished. A GUI app flips upside down: you wire buttons, sliders, and menu callbacks onto a canvas, then call `root.mainloop()` to wait infinitely for mouse clicks and key presses!',
    keyTakeaways: [
      'Event-Driven programs center on an Event Loop checking: "Any event?" -> "Is there an event handler?" -> "Run callback (`command=fn`)". Trigger functions map user events to handlers.',
      'Every Tkinter app follows 4 steps: `import tkinter as tk` -> `root = tk.Tk()` -> add widgets & position them -> `root.mainloop()`. Other Python GUIs include `wxPython`, `PyQt`, and `JPython`.',
      '3 Geometry Managers: `pack(expand, fill, side)`, `grid(row, column, columnspan, rowspan, padx, pady)`, and `place(x, y, relx, rely, anchor)`. Rule: NEVER mix `pack()` and `grid()` inside the same parent container!',
      'Core Widgets & State Vars: `Label`, `Button` (`command=fn`), `Entry` (`.get()`), `Canvas` (`create_line`, `create_arc`), `Checkbutton` (`IntVar` toggle), `Radiobutton` (shared `IntVar` mutually exclusive), `Scale` (`DoubleVar`), `Spinbox`, `Menubutton` + `Menu`, and `messagebox.showinfo()`.',
    ],
    conceptSteps: [
      {
        title: '1. Event-Driven Architecture & Tkinter 4-Step Lifecycle',
        analogy:
          'A waiter in a restaurant (`mainloop()`) stands ready until a customer clicks a bell (`Event`), then runs that table’s assigned handler (`command=fn`).',
        explanation:
          'Unlike linear batch scripts, Event-Driven GUIs have no fixed step sequence — the user controls execution order via mouse clicks, key presses, and widget interactions. Python ships with **`tkinter`** (wrapper around Tk/Tcl; alternatives: `wxPython`, `PyQt`, `JPython`). Always follow 4 lifecycle steps: (1) `import tkinter as tk`, (2) `root = tk.Tk()`, (3) create & lay out widgets, (4) `root.mainloop()`. Pass functions **without parentheses** as callbacks (`command=hello`, NOT `command=hello()`).',
        snippet: `import tkinter as tk
from tkinter import messagebox

def hello():
    messagebox.showinfo("GUI Event Demo", "Button Demo")

root = tk.Tk()                    # Step 2: Create window
root.geometry("200x200")
btn = tk.Button(root, text="Fire Me", command=hello) # Pass fn ref, no ()!
btn.pack()                        # Step 3: Geometry manager
# root.mainloop()                 # Step 4: Start infinite event loop`,
        symbolBreakdown: [
          { symbol: 'tk.Tk()', meaning: 'Creates the main top-level GUI window object' },
          { symbol: 'command=hello', meaning: 'Event callback reference (never `command=hello()`!)' },
          { symbol: 'root.mainloop()', meaning: 'Infinite event dispatcher polling user mouse/keyboard input' },
        ],
        rememberHook: 'Import -> `Tk()` -> widgets + layout -> `mainloop()`. Never write `()` in `command=fn` or it fires once at startup!',
      },
      {
        title: '2. Geometry Managers: pack(), grid() & place()',
        analogy:
          '`pack()` stacks boxes against a wall, `grid()` drops items into Excel spreadsheet cells (`row`/`column`), and `place()` pins items at exact `(x, y)` coordinates.',
        explanation:
          'Tkinter uses 3 geometry managers (never mix `pack` and `grid` in the same parent window!): **`pack()`** (`side=TOP/BOTTOM/LEFT/RIGHT`, `fill=NONE/X/Y/BOTH`, `expand=True/False`); **`grid()`** (`row`, `column`, `columnspan`, `rowspan`, `padx`/`pady` outer padding, `ipadx`/`ipady` inner padding); **`place()`** (`x`, `y` pixels or `relx`/`rely`, `relwidth`/`relheight` `0.0–1.0`, `anchor=NW/CENTER`, `bordermode=INSIDE/OUTSIDE`).',
        snippet: `import tkinter as tk
root = tk.Tk()

# Grid form layout (never call .pack() on root if using .grid() on root!):
tk.Label(root, text="Name:").grid(row=0, column=0, padx=6, pady=4)
entry = tk.Entry(root)
entry.grid(row=0, column=1, padx=6, pady=4)
tk.Button(root, text="Submit").grid(row=1, column=0, columnspan=2)`,
        symbolBreakdown: [
          { symbol: 'pack(fill=BOTH)', meaning: 'Stretches widget horizontally and vertically to fill slack' },
          { symbol: 'grid(row, column)', meaning: '2D table layout with `columnspan` & `padx/ipadx`' },
          { symbol: 'place(relx=0.5)', meaning: 'Fractional/pixel positioning with compass `anchor`' },
        ],
        rememberHook: 'Pick ONE of `pack()` or `grid()` per parent container — mixing both in the same frame freezes/errors Tkinter!',
      },
      {
        title: '3. Interactive Form & Drawing Widgets (Entry, Check/Radio, Scale, Spinbox, Canvas)',
        analogy:
          '`Checkbutton` holds independent checkboxes (each gets its own `IntVar`); `Radiobutton` shares ONE `IntVar` across siblings so only one radio dot stays lit!',
        explanation:
          'Match the widget to the data: **`Entry`** (`entry.get()`) for single-line text; **`Checkbutton`** uses separate `IntVar()` variables (`onvalue=1, offvalue=0`); **`Radiobutton`** links multiple choices (`Red`, `Blue`, `Green`) to ONE shared `IntVar()` with distinct `value=1,2,3`; **`Scale`** binds a slider (`from_=1, to=50`) to `DoubleVar()`; **`Spinbox`** cycles bounded discrete values; **`Canvas`** draws vector graphics via `create_line(x1, y1, x2, y2)` and `create_arc(...)`.',
        snippet: `import tkinter as tk
root = tk.Tk()

choice = tk.IntVar(value=1)       # Shared IntVar makes radios mutually exclusive
tk.Radiobutton(root, text="Red", variable=choice, value=1).grid(row=0)
tk.Radiobutton(root, text="Blue", variable=choice, value=2).grid(row=1)

c = tk.Canvas(root, bg="blue", height=250, width=300)
c.create_arc(10, 50, 240, 210, start=0, extent=150, fill="red")
c.create_line(10, 10, 200, 200, fill="white")`,
        symbolBreakdown: [
          { symbol: 'IntVar / DoubleVar', meaning: 'Observable Tkinter state variables read via `.get()` / `.set()`' },
          { symbol: 'Radiobutton', meaning: 'Mutually exclusive group sharing one `variable=`' },
          { symbol: 'Canvas.create_arc', meaning: 'Draws geometric shapes inside a pixel bounding box' },
        ],
        rememberHook: 'Separate `IntVar` per `Checkbutton`; ONE shared `IntVar` across all `Radiobutton`s in a group!',
      },
      {
        title: '4. Menus, Separators & Slide Exam Gotchas',
        analogy:
          '`Menubutton` is the "File" header button on a toolbar, while `Menu` holds the dropdown items (`New`, `Open`, separator bar, `Exit`).',
        explanation:
          'Build dropdown menus using `menubutton = Menubutton(root, text="File")`, attach `menu = Menu(menubutton, tearoff=0)`, link `menubutton["menu"] = menu`, and populate with `.add_command(label=..., command=...)`, `.add_checkbutton(...)`, and `.add_separator()`. Watch for common APP slide typos when writing real Python 3 code: Slide 56 wrote `Import tKinter` (must be lowercase `import tkinter as tk`), and Slide 82 left `command=` empty without a function name (`command=` raises `SyntaxError`!).',
        snippet: `import tkinter as tk
root = tk.Tk()

mb = tk.Menubutton(root, text="File")
mb.grid(row=0, column=0)
menu = tk.Menu(mb, tearoff=0)     # tearoff=0 disables dashed tear-off line
mb["menu"] = menu
menu.add_command(label="Create new", command=lambda: print("New!"))
menu.add_separator()
menu.add_command(label="Exit", command=root.quit)`,
        symbolBreakdown: [
          { symbol: 'Menu(..., tearoff=0)', meaning: 'Removes dashed floating menu bar in Tk dropdowns' },
          { symbol: 'add_separator()', meaning: 'Draws a horizontal divider line inside a Menu' },
          { symbol: 'add_command', meaning: 'Binds a menu item label to a callback handler' },
        ],
        rememberHook: 'Always lowercase `import tkinter`, disable dashed lines with `tearoff=0`, and never leave `command=` empty!',
      },
    ],
    memoryHooks: [
      { question: 'Why should you write `command=hello` instead of `command=hello()` on a Button?', answer: '`hello()` invokes the function immediately when creating the Button instead of registering it as a callback for later clicks.' },
      { question: 'What happens if you `.pack()` one widget and `.grid()` another inside the same parent `root`?', answer: 'Tkinter raises `TclError: cannot use geometry manager grid inside . which already has slaves managed by pack`.' },
      { question: 'How do `ipadx`/`ipady` differ from `padx`/`pady` in `grid()` (Slide 60)?', answer: '`padx`/`pady` add external margin outside the widget border; `ipadx`/`ipady` add internal padding inside the widget border.' },
    ],
    predictBeforeRun: {
      prompt: 'Look closely at how this Tkinter `Button` and `geometry` manager are configured. What happens on startup?',
      brokenCode: `import tkinter as tk
def clicked():
    print("Clicked!")
root = tk.Tk()
tk.Label(root, text="Hi").pack()
tk.Button(root, text="Go", command=clicked()).grid(row=1)`,
      fixedCode: `tk.Button(root, text="Go", command=clicked).pack()`,
      options: [
        'Window opens cleanly and waits for click',
        'clicked() runs early AND grid() clashes with pack() in the same parent',
        'SyntaxError on grid(row=1)',
        'Only creates a blank window',
      ],
      correctIndex: 1,
      explanation: 'Two classic traps: `command=clicked()` fires immediately at widget construction (passing `None` as the callback), AND mixing `.pack()` and `.grid()` inside `root` raises `TclError`!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 5,
        caption: 'Widget Tree & Shared Variables: `Radiobutton`s bind to one shared `IntVar(value=1)`, while `Scale` binds to `DoubleVar`.',
        codeExcerpt: 'rb1, rb2 -> variable=radio | scale -> variable=v',
        cells: [
          { id: 'rad', name: 'radio (IntVar)', type: 'IntVar', value: '1 (Red)', address: '0xD100', region: 'heap', note: 'Mutually exclusive' },
          { id: 'scl', name: 'v (DoubleVar)', type: 'DoubleVar', value: '36.0', address: '0xD140', region: 'heap', note: 'Clamped 1..50' },
        ],
      },
      {
        step: 2,
        line: 8,
        caption: 'Event Loop Queue dispatches mouse click -> triggers registered callback `command=slide` -> updates widget state.',
        codeExcerpt: 'while mainloop: event = poll(); handler(event)',
        cells: [
          { id: 'evq', name: 'Event Queue', type: 'FIFO', value: '[Click("Value")]', address: '0xD200', region: 'heap', note: 'Triggers slide()' },
          { id: 'mgr', name: 'Geometry Mgr', type: 'grid()', value: 'row=0..1', address: '0xD240', region: 'stack', note: 'Consistent in root' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to build a minimal Tkinter window with a Label inside `grid()` and start the event loop:',
      lines: [
        'import tkinter as tk',
        'root = tk.Tk()',
        'lbl = tk.Label(root, text="Hello World!")',
        'lbl.grid(row=0, column=0)',
        'root.mainloop()',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'import tkinter -> Tk() window -> create Label -> position via grid() -> mainloop().',
    },
    challenge: {
      title: 'Python Lab 8: Tkinter Event-Loop, Geometry & Widget State Simulator',
      prompt:
        'Browser WASM cannot open desktop GUI windows, so simulate Tkinter\'s exact state & layout rules in pure Python 3!\nRead integer `n` commands:\n- `LAYOUT mgr`: checks root layout consistency (`PACK` or `GRID`); if switching between `PACK` and `GRID` in the same container, log `"TclError"` (and keep original manager)\n- `RADIO val`: updates shared `radio_var = val` (mutually exclusive IntVar)\n- `CHECK name`: toggles boolean checkbox `checks[name]` (`0 <-> 1`)\n- `SCALE val`: sets slider `DoubleVar` clamped to `[1.0, 50.0]` (`max(1.0, min(50.0, float(val)))`)\n- `CLICK btn`: triggers event handler — prints callback `"{btn}:{radio_var}:{checks.get(\\"Male\\",0)}:{scale:.1f}"` into log\nPrint **Line 1:** final `radio_var` and `scale:.1f` (space-separated), **Line 2:** `" | ".join(log)` (or `"none"` if log empty).',
      starterFiles: {
        'main.py': `n = int(input())
active_mgr = None
radio_var = 0
checks = {}
scale_val = 1.0
log = []

for _ in range(n):
    parts = input().strip().split()
    cmd = parts[0]
    # TODO: handle LAYOUT, RADIO, CHECK, SCALE, CLICK
`,
      },
      solutionCode: `n = int(input())
active_mgr = None
radio_var = 0
checks = {}
scale_val = 1.0
log = []

for _ in range(n):
    parts = input().strip().split()
    cmd = parts[0]
    if cmd == "LAYOUT":
        mgr = parts[1]
        if active_mgr is None:
            active_mgr = mgr
        elif active_mgr != mgr:
            log.append("TclError")
    elif cmd == "RADIO":
        radio_var = int(parts[1])
    elif cmd == "CHECK":
        name = parts[1]
        checks[name] = 1 - checks.get(name, 0)
    elif cmd == "SCALE":
        v = float(parts[1])
        scale_val = max(1.0, min(50.0, v))
    elif cmd == "CLICK":
        btn = parts[1]
        log.append(f"{btn}:{radio_var}:{checks.get('Male', 0)}:{scale_val:.1f}")

print(f"{radio_var} {scale_val:.1f}")
print(" | ".join(log) if log else "none")
`,
      testCases: [
        {
          id: 'tc-31-1',
          tier: 'basic',
          label: 'Check/Radio toggle, Scale clamp & Button event trigger',
          stdin: '6\nLAYOUT GRID\nRADIO 2\nCHECK Male\nSCALE 36\nCLICK Value\nLAYOUT PACK\n',
          expectedStdout: '2 36.0\nValue:2:1:36.0 | TclError',
        },
        {
          id: 'tc-31-2',
          tier: 'edge',
          label: 'Radio overwrites previous + Check toggles off + Scale clamp >50',
          stdin: '6\nRADIO 1\nRADIO 3\nCHECK Male\nCHECK Male\nSCALE 99\nCLICK Go\n',
          expectedStdout: '3 50.0\nGo:3:0:50.0',
        },
        {
          id: 'tc-31-3',
          tier: 'stress',
          label: 'Consistent PACK + lower bound clamp -> no log events',
          stdin: '4\nLAYOUT PACK\nLAYOUT PACK\nRADIO 1\nSCALE -5\n',
          expectedStdout: '1 1.0\nnone',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot Unit-5 Tkinter & Event-Handler Bugs',
      context: 'Select ALL buggy lines in this Tkinter GUI snippet.',
      lines: [
        'import tKinter as tk',
        'root = tk.Tk()',
        'tk.Label(root, text="Hi").pack()',
        'btn = tk.Button(root, text="Go", command=submit())',
        'btn.grid(row=1, column=0)',
        'root.mainloop()',
      ],
      acceptedLines: [0, 3, 4],
      explanation:
        'Line 1 has wrong capitalization (`tKinter` -> `tkinter`); Line 4 writes `command=submit()` which runs immediately at creation instead of `command=submit`; Line 5 calls `.grid()` inside `root` after `.pack()` was already used on Line 3 (`TclError`).',
      fixSnippet: `import tkinter as tk
btn = tk.Button(root, text="Go", command=submit)
btn.pack()`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain the 4 steps of a Tkinter Event-Driven app, compare `pack()`, `grid()`, and `place()`, and describe how `Checkbutton` vs `Radiobutton` manage state variables.',
      rubricKeywords: ['mainloop', 'callback', 'pack', 'grid', 'place', 'intvar'],
      sampleChecklist: [
        'Lifecycle: import tkinter -> create Tk() window -> mount widgets -> run root.mainloop() event loop.',
        'pack() blocks by side/fill; grid() uses rows/columns/spans; place() uses pixel or relative x/y coordinates.',
        'Checkbutton uses separate IntVars for multi-select; Radiobutton shares one IntVar for mutually exclusive choice.',
      ],
    },
    drawers: {
      oaPatterns: [
        'APP Unit 5 Exam Favorite: List any 6 Tkinter widgets (`Label`, `Button`, `Entry`, `Canvas`, `Checkbutton`, `Radiobutton`, `Scale`, `Spinbox`, `Menubutton`) and explain the 3 geometry managers (`pack`, `grid`, `place`).',
        'APP Unit 5 Slide Typo Check: Slide 56 shows `Import tKinter as tk` and Slide 82 leaves `command=` blank — always write lowercase `import tkinter as tk` and supply a callable!',
      ],
      underTheHood: [
        'Every Tkinter call crosses from Python into an embedded Tcl/Tk C interpreter loop; `root.mainloop()` yields to OS window events without spinning 100% CPU.',
      ],
    },
  },
];
