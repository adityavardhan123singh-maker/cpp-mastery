import type { LessonData } from '../../types/curriculum';

export const PYTHON_MASTERY_TRACK14_LESSONS: LessonData[] = [
  {
    id: 'ch-52',
    chapterNumber: 24,
    trackId: 14,
    language: 'python',
    title: 'Python Mastery: Decorators (@wraps), Iterators & Context Managers',
    subtitle: '3-layer decorators, functools.wraps, __iter__/__next__, yield from & __enter__/__exit__',
    mentalModel:
      'Think of a **Decorator** as wrapping a gift box without erasing its shipping label (`@functools.wraps`), an **Iterator** as a vending machine handing one item per `next()` until `StopIteration` rings empty, and a **Context Manager** (`__enter__`/`__exit__`) as an automatic safety harness that unlocks/closes resources even mid-crash!',
    keyTakeaways: [
      'Write clean decorators with `def deco(fn): @functools.wraps(fn) def wrapper(*a, **kw): ... return wrapper`. Without **`@wraps(fn)`**, `fn.__name__`, `fn.__doc__`, and stack traces are overwritten with `"wrapper"`!',
      'A **Parameterized Decorator** like `@cap_calls(3)` adds ONE outer factory layer (`def cap_calls(limit): def deco(fn): def wrapper(*a, **kw): ...`) returning a decorator.',
      '**Iterable vs Iterator**: An **Iterable** implements `__iter__()` returning an **Iterator** (which implements BOTH `__iter__() -> self` and `__next__()`, raising `StopIteration` when exhausted). `yield from sub_iter` delegates cleanly to nested iterables.',
      'Custom Context Managers implement `__enter__(self)` and `__exit__(self, exc_type, exc_val, tb)` (or `@contextlib.contextmanager` with `try / yield / finally`). Returning **`True`** from `__exit__` **suppresses** the raised exception!',
    ],
    conceptSteps: [
      {
        title: '1. Custom Decorators, @functools.wraps & 3-Layer Parameterized Decorators',
        analogy:
          '`@deco` is pure syntactic sugar for `fn = deco(fn)`. Add arguments `@limit_calls(3)` and Python first calls `limit_calls(3)` to obtain a decorator `deco`, THEN calls `deco(fn)`!',
        explanation:
          'Always attach **`@functools.wraps(fn)`** inside `wrapper` so metadata (`__name__`, `__doc__`, `__wrapped__`) survives wrapping intact (critical for unit tests, FastAPI routes, and `inspect.signature`). In a **3-layer parameterized decorator**, the outer factory captures configuration (`limit`, `retries`), the middle function takes `fn`, and the inner `wrapper(*args, **kwargs)` enforces behavior per call.',
        snippet: `from functools import wraps

def tag_result(prefix):                 # Layer 1: config factory
    def decorator(fn):                  # Layer 2: captures target fn
        @wraps(fn)
        def wrapper(*args, **kwargs):   # Layer 3: runs per call
            return f"{prefix}:{fn(*args, **kwargs)}"
        return wrapper
    return decorator

@tag_result("API")
def greet(user):
    """Say hi."""
    return f"Hello {user}"

print(greet("Asha"), "| __name__ =", greet.__name__)`,
        symbolBreakdown: [
          { symbol: '@wraps(fn)', meaning: 'Copies __name__, __doc__, and sets __wrapped__ = fn cleanly' },
          { symbol: '3-layer decorator', meaning: 'Required whenever @deco(...) accepts arguments' },
          { symbol: 'wrapper(*a, **kw)', meaning: 'Preserves full positional & keyword signatures seamlessly' },
        ],
        rememberHook: 'No args (`@deco`) = **2 functions**; With args (`@deco(k)`) = **3 nested functions** + `@wraps(fn)`!',
      },
      {
        title: '2. Iterator Protocol (__iter__ / __next__), StopIteration & yield from',
        analogy:
          'A `list` is a full bookshelf (**Iterable**); an **Iterator** is your bookmark keeping state (`pos`) and handing back one page per `next()` until `StopIteration`!',
        explanation:
          'Every Python `for x in obj:` loop calls `it = iter(obj)` (`obj.__iter__()`) once, then calls `next(it)` (`it.__next__()`) repeatedly until `StopIteration` stops the loop silently. Notice calling `iter(it)` on an Iterator MUST return `self` so iterators work in both `for` loops and `next()`! Inside generators, **`yield from nested_iter`** flattens nested streams cleanly without manual loops.',
        snippet: `class Countdown:
    def __init__(self, start):
        self.cur = start
    def __iter__(self):
        return self
    def __next__(self):
        if self.cur <= 0:
            raise StopIteration
        val = self.cur
        self.cur -= 1
        return val

print(list(Countdown(3)))  # [3, 2, 1]`,
        symbolBreakdown: [
          { symbol: '__iter__(self)', meaning: 'Returns an iterator object (usually self on custom iterators)' },
          { symbol: '__next__(self)', meaning: 'Returns next item OR raises StopIteration when exhausted' },
          { symbol: 'yield from sub', meaning: 'Delegates generator yield/send cleanly into nested sub-iterable' },
        ],
        rememberHook: 'Every Iterator IS an Iterable (`__iter__` returns `self`), NOT every Iterable is an Iterator (`list` has no `__next__`)!',
      },
      {
        title: '3. Class-Based Context Managers (__enter__ & __exit__ Return Rules)',
        analogy:
          'When an exception blows up inside a `with` block, Python hands the blast report `(exc_type, exc_val, tb)` directly to `__exit__` BEFORE deciding whether to crash the caller!',
        explanation:
          'When running `with Manager() as handle:`, Python calls `handle = mgr.__enter__()`. When leaving the `with` block (normally OR via exception/return!), Python guarantees running `mgr.__exit__(exc_type, exc_val, tb)`. If no exception occurred, all 3 parameters are `None`. If an exception DID occur: returning `False`/`None` propagates the crash cleanly after cleanup, whereas returning **`True`** swallows/suppresses the exception!',
        snippet: `class SuppressZeroDiv:
    def __enter__(self):
        return self
    def __exit__(self, exc_type, exc_val, tb):
        if exc_type is ZeroDivisionError:
            print("Suppressed safely:", exc_val)
            return True   # Swallows ONLY ZeroDivisionError!
        return False      # Re-raises any other unexpected exception

with SuppressZeroDiv():
    _ = 10 / 0
print("Program continues cleanly!")`,
        symbolBreakdown: [
          { symbol: '__enter__(self)', meaning: 'Setup hook whose return value binds to `as var`' },
          { symbol: '__exit__(..., tb)', meaning: 'Teardown guaranteed on normal exit AND exceptions' },
          { symbol: 'return True in __exit__', meaning: 'Suppresses the raised exception (return False to propagate!)' },
        ],
        rememberHook: 'Returning `True` from `__exit__` swallows exceptions; returning `False`/`None` cleans up then lets them bubble!',
      },
      {
        title: '4. Quick Context Managers via @contextlib.contextmanager',
        analogy:
          'Instead of writing a full 2-method class, `@contextmanager` lets one generator function pause at `yield`: everything **before `yield`** is `__enter__`, everything **after `yield`** is `__exit__`!',
        explanation:
          'For 90% of resource managers (timers, temporary files, DB locks), decorate a generator with `@contextlib.contextmanager`. CRITICAL TRAP: always wrap `yield` inside `try: yield res finally: cleanup()`! Without `try/finally`, an exception thrown inside the caller\'s `with` body aborts at `yield`, skipping your cleanup lines after `yield`!',
        snippet: `from contextlib import contextmanager

@contextmanager
def open_section(label):
    print("START", label)
    try:
        yield label.upper()
    finally:
        print("CLEANUP", label)

with open_section("db") as tag:
    print("INSIDE", tag)`,
        symbolBreakdown: [
          { symbol: '@contextmanager', meaning: 'Turns a try/yield/finally generator into a full with-statement manager' },
          { symbol: 'try / yield / finally', meaning: 'Ensures cleanup runs even when caller code raises inside with-block' },
        ],
        rememberHook: 'Inside `@contextmanager`, NEVER omit `try: ... yield ... finally:` — otherwise crashes skip teardown!',
      },
    ],
    memoryHooks: [
      { question: 'What breaks if a decorator omits `@functools.wraps(fn)`?', answer: '`fn.__name__`, `__doc__`, and inspection tools falsely see `"wrapper"` instead of the original function.' },
      { question: 'What happens when `__exit__` returns `True` vs `False` on exception?', answer: '`True` suppresses the exception cleanly; `False` (or returning `None`) lets the exception propagate after cleanup.' },
      { question: 'How does Python know a `for` loop is finished without checking `len()`?', answer: '`next(it)` raises built-in `StopIteration`, which `for` catches silently to exit.' },
    ],
    predictBeforeRun: {
      prompt: 'What does `double.__name__` print if `@my_deco` does NOT use `@functools.wraps(fn)`?',
      brokenCode: `def my_deco(fn):
    def wrapper(*args, **kwargs):
        return fn(*args, **kwargs)
    return wrapper

@my_deco
def double(x):
    return x * 2

print(double.__name__)`,
      fixedCode: 'Use @wraps(fn) above def wrapper to keep "double".',
      options: ['double', 'wrapper', 'my_deco', 'AttributeError'],
      correctIndex: 1,
      explanation: 'Because `double = my_deco(double)` replaces `double` with the returned `wrapper` object, omitting `@functools.wraps(fn)` overwrites `__name__` to `"wrapper"`!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 4,
        caption: '`@cap_calls(2)` builds Layer 1 (`limit=2`), receives `fn=double_positive` in Layer 2, and copies metadata onto `wrapper` via `@wraps`.',
        codeExcerpt: '@wraps(fn) -> wrapper.__name__ == "double_positive"',
        cells: [
          { id: 'wr', name: '__wrapped__', type: 'function', value: 'double_positive', address: '0xK100', region: 'heap', note: 'Metadata preserved' },
        ],
      },
      {
        step: 2,
        line: 8,
        caption: 'Inside `with SafeCollector(errors):`, `ValueError` triggers `__exit__` which records error message and returns `True` to suppress cleanly.',
        codeExcerpt: 'if exc_type is ValueError: return True',
        cells: [
          { id: 'ex', name: '__exit__ return', type: 'bool', value: 'True (Suppressed)', address: '0xK140', region: 'stack', note: 'Loop continues safely' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines of a clean 3-layer parameterized decorator preserving metadata:',
      lines: [
        'def cap_calls(limit):',
        '    def decorator(fn):',
        '        calls = 0',
        '        @wraps(fn)',
        '        def wrapper(*args, **kwargs):',
        '            nonlocal calls; calls += 1; return "LIMIT_EXCEEDED" if calls > limit else fn(*args, **kwargs)',
        '        return wrapper',
        '    return decorator',
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6, 7],
      hint: 'Factory(limit) -> decorator(fn) -> counter state -> @wraps(fn) -> wrapper(*a, **kw) -> nonlocal update -> return wrapper -> return decorator.',
    },
    challenge: {
      title: 'Python Mastery Lab 1: @wraps Parameterized Decorator, Iterator & Context Manager',
      prompt:
        'Implement cleanly:\n1. `@cap_calls(limit)`: 3-layer parameterized decorator using `@functools.wraps(fn)` tracking calls to `fn`; for call `# <= limit`, execute `fn(*args, **kwargs)`; for call `# > limit`, return `"LIMIT_EXCEEDED"` without calling `fn`.\n2. `class SafeCollector`: context manager taking `errors: list[str]`; `__exit__` suppresses ONLY `ValueError` (appending `str(exc_val)` to `errors` and returning `True`), letting other errors propagate.\n3. `class StepRange`: custom Iterator (`__iter__`, `__next__`) yielding integers from `start` up to `< stop` by `step` (`StopIteration` when done).\n4. Decorate `double_positive(x)` with `@cap_calls(limit)`: raise `ValueError("non-positive")` if `x <= 0`, else return `f"VAL:{x * 2}"`.\nRead Line 1: `limit`, Line 2: `n`, next `n` lines: ints `v`.\nPrint:\n- `name=<double_positive.__name__>`\n- `iter=<comma-joined values from StepRange(1, limit + 4, 2)>`\n- Run each `v` inside `with SafeCollector(errors): print(double_positive(v))`\n- Final line: `errors=<count>:<comma-joined errors or NONE>`',
      starterFiles: {
        'main.py': `from functools import wraps

def cap_calls(limit):
    # TODO: 3-layer parameterized decorator preserving metadata via @wraps(fn)
    pass

class SafeCollector:
    # TODO: __enter__ and __exit__ suppressing ValueError and recording str(exc_val)
    pass

class StepRange:
    # TODO: __iter__ returning self, __next__ yielding values < stop else raising StopIteration
    pass

limit = int(input())
n = int(input())

@cap_calls(limit)
def double_positive(x):
    if x <= 0:
        raise ValueError("non-positive")
    return f"VAL:{x * 2}"

print(f"name={double_positive.__name__}")
print("iter=" + ",".join(str(x) for x in StepRange(1, limit + 4, 2)))
errors = []
for _ in range(n):
    v = int(input())
    with SafeCollector(errors):
        print(double_positive(v))
print(f"errors={len(errors)}:" + (",".join(errors) if errors else "NONE"))
`,
      },
      solutionCode: `from functools import wraps

def cap_calls(limit):
    def decorator(fn):
        count = 0
        @wraps(fn)
        def wrapper(*args, **kwargs):
            nonlocal count
            count += 1
            if count > limit:
                return "LIMIT_EXCEEDED"
            return fn(*args, **kwargs)
        return wrapper
    return decorator

class SafeCollector:
    def __init__(self, errors):
        self.errors = errors
    def __enter__(self):
        return self
    def __exit__(self, exc_type, exc_val, tb):
        if exc_type is ValueError:
            self.errors.append(str(exc_val))
            return True
        return False

class StepRange:
    def __init__(self, start, stop, step=1):
        self.cur = start
        self.stop = stop
        self.step = step
    def __iter__(self):
        return self
    def __next__(self):
        if self.cur >= self.stop:
            raise StopIteration
        val = self.cur
        self.cur += self.step
        return val

limit = int(input())
n = int(input())

@cap_calls(limit)
def double_positive(x):
    if x <= 0:
        raise ValueError("non-positive")
    return f"VAL:{x * 2}"

print(f"name={double_positive.__name__}")
print("iter=" + ",".join(str(x) for x in StepRange(1, limit + 4, 2)))
errors = []
for _ in range(n):
    v = int(input())
    with SafeCollector(errors):
        print(double_positive(v))
print(f"errors={len(errors)}:" + (",".join(errors) if errors else "NONE"))
`,
      testCases: [
        {
          id: 'tc-52-1',
          tier: 'basic',
          label: '@wraps name kept, StepRange, ValueError suppression & cap limit=3',
          stdin: '3\n4\n5\n-2\n7\n9\n',
          expectedStdout: 'name=double_positive\niter=1,3,5\nVAL:10\nVAL:14\nLIMIT_EXCEEDED\nerrors=1:non-positive',
        },
        {
          id: 'tc-52-2',
          tier: 'edge',
          label: 'Zero errors recorded -> errors=0:NONE',
          stdin: '2\n2\n3\n4\n',
          expectedStdout: 'name=double_positive\niter=1,3,5\nVAL:6\nVAL:8\nerrors=0:NONE',
        },
        {
          id: 'tc-52-3',
          tier: 'stress',
          label: 'Limit=0 immediately returns LIMIT_EXCEEDED without raising ValueError on <= 0',
          stdin: '0\n2\n-1\n10\n',
          expectedStdout: 'name=double_positive\niter=1,3\nLIMIT_EXCEEDED\nLIMIT_EXCEEDED\nerrors=0:NONE',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot Decorator, Context Manager & Iterator Bugs',
      context: 'Select ALL buggy lines below.',
      lines: [
        'from contextlib import contextmanager',
        '@contextmanager',
        'def lock_guard(res):',
        '    acquire(res)',
        '    yield res',
        '    release(res)  # skipped if caller raises inside with-block!',
        'def deco(fn): return lambda *a, **kw: fn(*a, **kw)  # loses __name__',
      ],
      acceptedLines: [4, 5, 6],
      explanation:
        'Lines 5–6 inside `@contextmanager` omit `try: yield res finally: release(res)` — any exception inside the `with` body causes `release(res)` to be completely skipped! Line 7 returns a bare lambda without `@functools.wraps(fn)`, overwriting `fn.__name__` with `"<lambda>"`.',
      fixSnippet: `    try: yield res
    finally: release(res)`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain how `@functools.wraps` protects decorated functions, the Iterator protocol (`__iter__`/`__next__`), and how `__exit__` decides whether to suppress exceptions.',
      rubricKeywords: ['wraps', 'wrapper', 'iter', 'next', 'stopiteration', 'exit'],
      sampleChecklist: [
        '@wraps(fn) copies __name__, __doc__, and sets __wrapped__ onto the decorator wrapper.',
        'Iterators implement __iter__ -> self and __next__ raising StopIteration on exhaustion.',
        'Returning True from __exit__(exc_type, exc_val, tb) suppresses the exception; False propagates it.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Note `functools.wraps` attaches `fn.__wrapped__`, letting debuggers & `inspect.unwrap(fn)` inspect the original undecorated function!',
      ],
      underTheHood: [
        'Every `for x in seq:` loop creates a brand new iterator from `seq.__iter__()`, whereas calling `next()` directly on a generator advances the *single* iterator instance.',
      ],
    },
  },
  {
    id: 'ch-53',
    chapterNumber: 25,
    trackId: 14,
    language: 'python',
    title: 'Modern Python: dataclasses, __slots__, typing/Protocol, := & match/case',
    subtitle: 'field(default_factory), frozen=True, __slots__ memory win, Protocol duck typing & structural match',
    mentalModel:
      'Think of **`@dataclass`** as eliminating class boilerplate (`__init__`, `__repr__`, `__eq__`), **`__slots__`** as replacing every object\'s bloated dynamic dictionary (`__dict__`) with a tight fixed-size shelf, and **`match`/`case`** as structured X-ray vision over tuple shapes, types, and guards!',
    keyTakeaways: [
      '`@dataclass` auto-writes `__init__`, `__repr__`, `__eq__` (add `frozen=True` for immutability + hashing, `order=True` for sorting, and `slots=True` in 3.10+ for compact RAM!). NEVER write `tags: list = []` directly — Python blocks mutable class defaults; always use `field(default_factory=list)` and validate invariants in `__post_init__`.',
      '**`__slots__ = ("x", "y")`** strips each instance\'s hidden `__dict__` hash table, cutting memory footprint on millions of objects by 2x–4x while blocking typo attributes (`AttributeError`).',
      'Modern **`typing`** uses `list[int]`, `str | None` (3.10+), `TypeVar`/`Generic[T]`, `Enum`, and **`typing.Protocol`** — enabling static structural **Duck Typing** (`mypy`/`pyright`) without forcing inheritance!',
      '**Walrus (`:=`)** assigns & tests expressions inline (`if (m := pat.search(s)):`); **Structural Pattern Matching (`match`/`case`)** unpacks shapes cleanly (`case (p, _) if p >= 4:`), matching classes/dicts/sequences safely.',
    ],
    conceptSteps: [
      {
        title: '1. @dataclass, field(default_factory=...), __post_init__ & frozen',
        analogy:
          'Writing `__init__`, `__repr__`, and `__eq__` manually for every DTO model wastes time; `@dataclass` writes all three cleanly in one line while flagging `tags: list = []` mistakes!',
        explanation:
          'Unlike raw Python classes (which let you write `tags=[]` and accidentally share it!), `@dataclass` explicitly throws `ValueError: mutable default ... use default_factory`! Use `field(default_factory=list)`, add `__post_init__(self)` to validate fields right after auto-generated `__init__`, or set `frozen=True` when objects must act as `dict` keys / `set` elements.',
        snippet: `from dataclasses import dataclass, field

@dataclass(frozen=False, slots=True)
class Job:
    id: str
    priority: int = 1
    tags: list[str] = field(default_factory=list)

    def __post_init__(self):
        if not 1 <= self.priority <= 5:
            raise ValueError("priority out of 1..5")

j = Job("J1", 3)
print(j)  # clean auto __repr__!`,
        symbolBreakdown: [
          { symbol: 'field(default_factory=list)', meaning: 'Calls list() fresh per instance — zero shared state!' },
          { symbol: '__post_init__(self)', meaning: 'Runs automatically right after dataclass-generated __init__' },
          { symbol: 'frozen=True', meaning: 'Makes attributes read-only and auto-generates __hash__' },
        ],
        rememberHook: 'Dataclasses ban `= []` automatically — use `field(default_factory=list)` and validate in `__post_init__`!',
      },
      {
        title: '2. __slots__ Memory Optimization & Enum / NamedTuple',
        analogy:
          'Every normal Python object carries a full flexible dictionary (`obj.__dict__`) costing ~100+ bytes just to hold 2 numbers; `__slots__` nails fixed drawers directly into the C struct!',
        explanation:
          'Declaring `__slots__ = ("x", "y")` inside a class (or `@dataclass(slots=True)`) skips creating per-instance `__dict__` entirely. Two instant wins: (1) massive RAM reduction & faster attribute lookup when spawning millions of objects, and (2) catching typo assignments (`pt.z = 5` -> `AttributeError`) immediately! Use `enum.Enum` (`auto()`) for clean constants instead of magic strings.',
        snippet: `from enum import Enum, auto

class Status(Enum):
    PENDING = auto()
    DONE = auto()

class Point:
    __slots__ = ("x", "y")
    def __init__(self, x, y):
        self.x, self.y = x, y

p = Point(3, 4)
print(hasattr(p, "__dict__"), Status.DONE.name)  # False DONE`,
        symbolBreakdown: [
          { symbol: '__slots__', meaning: 'Eliminates per-instance __dict__, shrinking RAM & blocking dynamic attrs' },
          { symbol: 'Enum / auto()', meaning: 'Type-safe named constants replacing brittle magic strings/ints' },
        ],
        rememberHook: '`__slots__` deletes `__dict__` -> saves RAM AND stops typo fields (`p.xs = 1` crashes fast)!',
      },
      {
        title: '3. Static Type Hints (typing) & Structural Subtyping (Protocol)',
        analogy:
          '**ABC inheritance** checks ID cards ("Did you inherit `Drawable`?"); **`typing.Protocol`** checks abilities ("Does your class have `.draw() -> str`? Great, it fits!")!',
        explanation:
          'Python stays dynamically typed at runtime unless tools like **`mypy` / `pyright`** check annotations statically. Prefer clean Python 3.10+ syntax (`list[str]`, `int | None`, `Callable[[int], str]`) + `TypeVar`/`Generic`. **`Protocol`** brings static **Duck Typing** — unrelated third-party classes match your interface purely by method signatures without coupling inheritance!',
        snippet: `from typing import Protocol, TypeVar

T = TypeVar("T")

class Summarizable(Protocol):
    def summary(self) -> str: ...

def render_item(item: Summarizable) -> str:
    return f"[{item.summary()}]"

class Note:
    def summary(self) -> str:
        return "Learn typing.Protocol"

print(render_item(Note()))  # Note never inherited Summarizable!`,
        symbolBreakdown: [
          { symbol: 'int | None', meaning: 'Python 3.10+ clean union type replacing Optional[int]' },
          { symbol: 'Protocol', meaning: 'Static duck-typing interface checked by mypy without subclassing' },
          { symbol: 'TypeVar / Generic', meaning: 'Preserves exact element types across generic helpers/containers' },
        ],
        rememberHook: 'Python ignores type hints at runtime — run `mypy`/`pyright` in CI to enforce them; use `Protocol` for duck interfaces!',
      },
      {
        title: '4. Walrus Operator (:=) & Structural Pattern Matching (match/case)',
        analogy:
          '`match`/`case` is NOT just a C++ `switch`! It destructures nested lists, tuples, dicts, AND binds variables with `if` guards in one readable sweep!',
        explanation:
          'The **Walrus Operator (`:=`)** binds AND returns a value inside `if`/`while` (`while (chunk := read()):`), cutting duplicate lookups cleanly. **`match`/`case`** (Python 3.10+) matches structural patterns top-to-bottom until the first match succeeds: bind names (`case [cmd, arg]:`), guard with `if` (`case (p, _) if p >= 4:`), and catch fallbacks with wildcard `_` (remember literal `case x:` without `.` captures ANYTHING into variable `x`!).',
        snippet: `events = [("OPEN", "/api"), ("RETRY", 5), ("PING",)]
for ev in events:
    match ev:
        case ("OPEN", path):
            print("Route:", path)
        case ("RETRY", n) if n >= 3:
            print("Max retries:", n)
        case _:
            print("Other event")`,
        symbolBreakdown: [
          { symbol: 'x := expr', meaning: 'Assigns expr into x inline inside if/while/comprehension conditions' },
          { symbol: 'match / case ... if', meaning: 'Destructures shape + checks optional guard condition' },
          { symbol: 'case _:', meaning: 'Wildcard default branch matching anything remaining' },
        ],
        rememberHook: 'Beware in `match`: `case STATUS_OK:` WITHOUT a dot treats `STATUS_OK` as a wildcard variable name (`Status.OK` needs a dot!).',
      },
    ],
    memoryHooks: [
      { question: 'Why does `@dataclass` crash if you write `items: list = []`?', answer: 'To prevent the classic shared mutable default trap — you MUST use `field(default_factory=list)` instead.' },
      { question: 'What are the two effects of adding `__slots__ = ("a", "b")` to a class?', answer: '(1) Eliminates `__dict__` per instance saving significant RAM, and (2) rejects adding arbitrary undeclared attributes.' },
      { question: 'In `match val: case CONST:`, why is writing bare `CONST` dangerous if you meant a constant?', answer: 'Bare identifiers in `case` are **capture variables** (matching anything!); constants MUST be dotted attributes like `Enum.CONST`.' },
    ],
    predictBeforeRun: {
      prompt: 'What happens when assigning `p.z = 99` on an instance of `class Pt: __slots__ = ("x", "y")`?',
      brokenCode: `class Pt:
    __slots__ = ("x", "y")
    def __init__(self, x, y):
        self.x, self.y = x, y

p = Pt(1, 2)
p.z = 99`,
      fixedCode: 'AttributeError: Pt object has no attribute z.',
      options: ['Sets p.z = 99 cleanly', 'Creates p.__dict__', 'Raises AttributeError', 'Silently ignores p.z'],
      correctIndex: 2,
      explanation: 'Because `__slots__` removes the per-instance `__dict__`, assigning any attribute outside `("x", "y")` immediately raises `AttributeError`!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 5,
        caption: '`@dataclass(slots=True)` packs `(id, priority, tags)` into fixed slots with zero `__dict__` overhead, and `__post_init__` validates `1 <= priority <= 5`.',
        codeExcerpt: 'Job("J1", 4) -> __post_init__ OK (no __dict__)',
        cells: [
          { id: 'dc', name: 'Job Slots', type: '@dataclass(slots)', value: 'id="J1", prio=4, tags=[]', address: '0xL100', region: 'heap', note: 'Fresh list via default_factory' },
        ],
      },
      {
        step: 2,
        line: 9,
        caption: 'Structural `match (job.priority, len(job.tags))` binds tuple components and evaluates the `if p >= 4` guard cleanly.',
        codeExcerpt: 'case (p, _) if p >= 4:',
        cells: [
          { id: 'mt', name: 'match tuple', type: '(int, int)', value: '(4, 2) -> HIGH', address: '0xL140', region: 'stack', note: 'Structural + guard match' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines of a safe validated dataclass using slots and fresh mutable defaults:',
      lines: [
        'from dataclasses import dataclass, field',
        '@dataclass(slots=True)',
        'class Job:',
        '    id: str',
        '    priority: int = 1',
        '    tags: list[str] = field(default_factory=list)',
        '    def __post_init__(self):',
        '        if not 1 <= self.priority <= 5: raise ValueError("bad")',
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6, 7],
      hint: 'Import -> @dataclass(slots=True) -> class -> fields (default_factory for list) -> __post_init__ invariant check.',
    },
    challenge: {
      title: 'Python Mastery Lab 2: Validated @dataclass(slots=True), Walrus & match/case Router',
      prompt:
        'Implement cleanly:\n1. `@dataclass(slots=True) class Job`: fields `id: str`, `priority: int = 1`, `tags: list[str] = field(default_factory=list)`, plus `__post_init__` raising `ValueError` if `not (1 <= self.priority <= 5)`.\n2. Read integer `n`, then `n` lines (`CMD|...`):\n   - `CREATE|<id>|<prio>`: construct `Job(id, int(prio))` and save in `jobs[id]`; on `ValueError`, print `BAD_PRIORITY:<id>`.\n   - `TAG|<id>|<tag>`: use walrus **`if (job := jobs.get(jid)) is not None:`** to append `<tag>` if missing (`else` print `MISSING:<id>`).\n   - `SUMMARY|<id>`: if missing (`:=`), print `MISSING:<id>`; otherwise use **`match (job.priority, len(job.tags)):`**\n     - `case (p, _) if p >= 4:` -> print `HIGH:<id>:` + `",".join(job.tags)` (or `none` if empty)\n     - `case (_, 0):` -> print `NORMAL_UNTAGGED:<id>`\n     - `case (_, cnt):` -> print `NORMAL:<id>:tags=<cnt>`\n3. Finally verify slots work cleanly by printing `has_dict={any(hasattr(j, "__dict__") for j in jobs.values())}`.',
      starterFiles: {
        'main.py': `from dataclasses import dataclass, field

# TODO: define @dataclass(slots=True) class Job with field(default_factory=list) & __post_init__

jobs = {}
n = int(input())
for _ in range(n):
    parts = input().strip().split("|")
    cmd = parts[0]
    # TODO: handle CREATE, TAG (using walrus :=), and SUMMARY (using match/case)

print(f"has_dict={any(hasattr(j, '__dict__') for j in jobs.values())}")
`,
      },
      solutionCode: `from dataclasses import dataclass, field

@dataclass(slots=True)
class Job:
    id: str
    priority: int = 1
    tags: list[str] = field(default_factory=list)

    def __post_init__(self):
        if not (1 <= self.priority <= 5):
            raise ValueError("priority out of bounds")

jobs: dict[str, Job] = {}
n = int(input())
for _ in range(n):
    parts = input().strip().split("|")
    cmd = parts[0]
    if cmd == "CREATE":
        jid, prio = parts[1], int(parts[2])
        try:
            jobs[jid] = Job(jid, prio)
        except ValueError:
            print(f"BAD_PRIORITY:{jid}")
    elif cmd == "TAG":
        jid, tag = parts[1], parts[2]
        if (job := jobs.get(jid)) is not None:
            if tag not in job.tags:
                job.tags.append(tag)
        else:
            print(f"MISSING:{jid}")
    elif cmd == "SUMMARY":
        jid = parts[1]
        if (job := jobs.get(jid)) is None:
            print(f"MISSING:{jid}")
            continue
        match (job.priority, len(job.tags)):
            case (p, _) if p >= 4:
                tag_str = ",".join(job.tags) if job.tags else "none"
                print(f"HIGH:{jid}:{tag_str}")
            case (_, 0):
                print(f"NORMAL_UNTAGGED:{jid}")
            case (_, cnt):
                print(f"NORMAL:{jid}:tags={cnt}")

print(f"has_dict={any(hasattr(j, '__dict__') for j in jobs.values())}")
`,
      testCases: [
        {
          id: 'tc-53-1',
          tier: 'basic',
          label: 'Validated @dataclass, fresh tag lists, walrus := & match/case guards',
          stdin: '6\nCREATE|J1|5\nCREATE|J2|2\nTAG|J1|urgent\nTAG|J1|backend\nSUMMARY|J1\nSUMMARY|J2\n',
          expectedStdout: 'HIGH:J1:urgent,backend\nNORMAL_UNTAGGED:J2\nhas_dict=False',
        },
        {
          id: 'tc-53-2',
          tier: 'edge',
          label: 'Invalid priority caught cleanly + MISSING tag/summary handling',
          stdin: '4\nCREATE|BAD|9\nTAG|BAD|x\nCREATE|J3|3\nTAG|J3|ml\n',
          expectedStdout: 'BAD_PRIORITY:BAD\nMISSING:BAD\nhas_dict=False',
        },
        {
          id: 'tc-53-3',
          tier: 'stress',
          label: 'Duplicate tag ignored, NORMAL tagged & HIGH untagged branches',
          stdin: '6\nCREATE|A|4\nCREATE|B|3\nTAG|B|sql\nTAG|B|sql\nSUMMARY|A\nSUMMARY|B\n',
          expectedStdout: 'HIGH:A:none\nNORMAL:B:tags=1\nhas_dict=False',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot @dataclass, match/case & Walrus Bugs',
      context: 'Select ALL buggy lines below.',
      lines: [
        'from dataclasses import dataclass',
        '@dataclass',
        'class Config:',
        '    items: list[str] = []',
        'OK = 200',
        'def check(code):',
        '    match code:',
        '        case OK: return "ok"  # BUG: bare OK binds ANY code!',
      ],
      acceptedLines: [3, 7],
      explanation:
        'Line 4 uses mutable `= []` directly inside `@dataclass` (throws `ValueError`, use `field(default_factory=list)`!). Line 8 writes bare `case OK:`, which Python `match` treats as a **capture variable** matching EVERY value — use dotted Enum `Status.OK` or an `if` guard!',
      fixSnippet: `    items: list[str] = field(default_factory=list)
    # Use Enum dotted constant in match: case HttpStatus.OK:`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain why `@dataclass` uses `field(default_factory=...)`, how `__slots__` reduces RAM per object, how `typing.Protocol` differs from ABCs, and the bare-name pitfall in `match`/`case`.',
      rubricKeywords: ['default_factory', 'slots', 'dict', 'protocol', 'match', 'capture'],
      sampleChecklist: [
        'field(default_factory=list) prevents shared mutable class defaults across instances.',
        '__slots__ eliminates __dict__ per instance, saving RAM and catching typo attributes.',
        'Protocol enables static structural duck typing without requiring inheritance.',
        'Bare names in case x: capture any value rather than comparing against variables.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Check `mypy` tip: annotate `def f(x: list[int] | None = None)` cleanly in Python 3.10+ without importing `Optional` or `List`!',
      ],
      underTheHood: [
        '`@dataclass(frozen=True)` uses `object.__setattr__(self, ...)` inside generated `__init__`, then overrides `__setattr__` to raise `FrozenInstanceError` afterward.',
      ],
    },
  },
  {
    id: 'ch-54',
    chapterNumber: 26,
    trackId: 14,
    language: 'python',
    title: 'Python Internals: asyncio, Descriptors, Metaclasses, Memory & Mocking',
    subtitle: 'Async event loop, __get__/__set__, type metaclasses, refcount + gc, dis bytecode & unittest.mock',
    mentalModel:
      'Think of **Descriptors** (`__get__`/`__set__`) as hidden smart guards sitting inside every attribute dot (`obj.x`), **Metaclasses** (`class Foo` is an object built by `type`!) as factories that manufacture classes themselves, and **`asyncio`** as one lightning-fast waiter juggling 10,000 tables at `await` pauses instead of spawning 10,000 threads!',
    keyTakeaways: [
      '**Concurrency Trio**: **`threading`** fits small I/O-bound pools (GIL switches threads during I/O); **`multiprocessing`** fits heavy CPU-bound math (true multi-core, separate RAM/GILs); **`asyncio`** runs single-threaded cooperative multitasking via `async def` / `await` / `asyncio.gather()`, scaling effortlessly to 10,000+ sockets.',
      '**Descriptors (`__get__`, `__set__`, `__set_name__`)**: Putting an object with `__get__`/`__set__` as a class attribute intercepts dot access (`obj.attr`) across all instances — this is literally how `@property`, `@classmethod`, functions binding `self`, and Django/SQLAlchemy ORM fields work!',
      '**Metaclasses & `__new__`**: In Python, classes are objects whose class is `type`. Override `__new__(mcs, name, bases, ns)` in a Metaclass (`class Meta(type):`) to validate schemas or auto-register subclasses at import time! On regular classes, `__new__` allocates the instance before `__init__` sets attributes.',
      '**Memory, Bytecode & Testing**: CPython frees objects immediately via **Reference Counting** (`sys.getrefcount`) + clears reference cycles (`a.ref = b; b.ref = a`) via generational **`gc`**; inspect VM opcodes with **`dis.dis(fn)`**; mock external DB/APIs cleanly in tests via **`unittest.mock.patch` / `MagicMock`** + `pytest`.',
    ],
    conceptSteps: [
      {
        title: '1. Concurrency Mastery: threading vs multiprocessing vs asyncio',
        analogy:
          '**Threads** swap cooks preemptively; **Multiprocessing** builds separate kitchens; **`asyncio`** uses ONE hyper-efficient chef who starts boiling pasta, hits `await` to hand off I/O, and immediately chops onions for Table 2!',
        explanation:
          'Never call blocking `time.sleep(5)` or blocking `requests.get()` inside an `async def` coroutine — that freezes the entire single-threaded **Event Loop**! Use non-blocking `await asyncio.sleep(...)` / `httpx` + `await asyncio.gather(t1, t2)` (or `asyncio.Semaphore(k)` for rate limiting).',
        snippet: `import asyncio

async def fetch(name, delay):
    await asyncio.sleep(delay)
    return f"done:{name}"

async def run_all():
    return await asyncio.gather(fetch("A", 0.01), fetch("B", 0.01))

print("Coroutine factory:", callable(run_all))`,
        symbolBreakdown: [
          { symbol: 'async def / await', meaning: 'Pauses ONLY the current coroutine while Event Loop runs other tasks' },
          { symbol: 'asyncio.gather(...)', meaning: 'Schedules multiple coroutines concurrently and collects results' },
          { symbol: 'asyncio.Semaphore(k)', meaning: 'Caps max concurrent async workers cleanly (e.g., 10 HTTP calls)' },
        ],
        rememberHook: 'I/O with 10k sockets -> `asyncio`; Legacy blocking I/O -> `threading`; Heavy CPU crunch -> `multiprocessing`!',
      },
      {
        title: '2. Descriptors (__set_name__, __get__, __set__) — Inside @property & ORMs',
        analogy:
          'Writing 10 identical `@property` getters/setters repeats code; a **Descriptor** extracts validation (`BoundedInt(1, 16)`) into ONE reusable attribute guard shared across any class!',
        explanation:
          'A **Data Descriptor** implements `__get__(self, instance, owner)` AND `__set__(self, instance, value)`. When Python evaluates `class Svc: workers = BoundedInt(1, 16)`, Python automatically invokes `BoundedInt.__set_name__(self, Svc, "workers")` so it knows its attribute name (`_workers`) to store values cleanly in `instance.__dict__` (preventing cross-instance collisions!). When accessed on the class itself (`Svc.workers`), `instance` is `None` -> return `self`!',
        snippet: `class BoundedInt:
    def __init__(self, lo, hi):
        self.lo, self.hi = lo, hi
    def __set_name__(self, owner, name):
        self.key = "_" + name
    def __get__(self, inst, owner):
        return self if inst is None else inst.__dict__.get(self.key, self.lo)
    def __set__(self, inst, val):
        if not (self.lo <= val <= self.hi):
            raise ValueError("out of bounds")
        inst.__dict__[self.key] = val

class Server:
    port = BoundedInt(1024, 65535)

s = Server(); s.port = 8080; print(s.port)`,
        symbolBreakdown: [
          { symbol: '__set_name__', meaning: 'Tells descriptor its exact declared attribute name automatically' },
          { symbol: 'inst is None', meaning: 'Class-level access (Server.port) returns descriptor itself' },
          { symbol: 'inst.__dict__', meaning: 'Stores per-instance value safely without polluting shared descriptor' },
        ],
        rememberHook: 'Every `@property`, method binding (`self`), and ORM `Column()` is powered by Descriptors (`__get__`/`__set__`)!',
      },
      {
        title: '3. Metaclasses (type, __new__ vs __init__) & Class Factories',
        analogy:
          'An instance is stamped by its **Class**; a **Class** itself (`class Foo:`) is stamped by its **Metaclass (`type`)**! Override `Meta.__new__` to inspect or auto-register plugins the moment a subclass is defined.',
        explanation:
          'Writing `class Dog: pass` executes `Dog = type("Dog", (), {})` at import time! Subclassing `type` lets you intercept every subclass definition via `__new__(mcs, name, bases, namespace)` — ideal for plugin auto-registries, enforcing naming/method rules, or ORMs. Note on ordinary classes: `__new__(cls)` runs BEFORE `__init__(self)` and actually allocates & returns the object!',
        snippet: `class PluginMeta(type):
    registry = {}
    def __new__(mcs, name, bases, ns):
        cls = super().__new__(mcs, name, bases, ns)
        if not ns.get("_abstract"):
            mcs.registry[name] = cls
        return cls

class BasePlugin(metaclass=PluginMeta):
    _abstract = True

class PdfPlugin(BasePlugin):
    pass

print("Registered plugins:", list(PluginMeta.registry.keys()))  # ['PdfPlugin']`,
        symbolBreakdown: [
          { symbol: 'type(name, bases, dict)', meaning: 'Built-in root metaclass constructing EVERY class in Python' },
          { symbol: '__new__ vs __init__', meaning: '__new__ allocates & returns the object; __init__ mutates/initializes it' },
          { symbol: 'Auto-Registry Meta', meaning: 'Collects concrete subclasses automatically at class-definition time' },
        ],
        rememberHook: 'Always prefer class decorators or `__init_subclass__` for simple hooks; use **Metaclasses** when enforcing full inheritance hierarchies!',
      },
      {
        title: '4. CPython Memory (Refcount + gc), dis Bytecode & unittest.mock',
        analogy:
          'Reference counting frees `a = [1]; a = None` the exact millisecond refcount hits `0`, while generational **`gc`** sweeps circular islands (`a.next = a`)! And **`unittest.mock`** swaps real credit-card APIs with fast fake doubles during tests.',
        explanation:
          'CPython uses primary **Reference Counting** (`sys.getrefcount(obj)` — note calling `getrefcount` adds +1 temp arg ref!) plus a **Cyclic Garbage Collector (`gc.collect()`)** for self-referencing cycles. Inspect compiled PVM stack instructions with `dis.dis(fn)`. In production test suites (`pytest` / `unittest`), replace slow/risky network calls with `unittest.mock.MagicMock` or `@patch("module.api_call", return_value=...)` and manage modern packages cleanly via `pyproject.toml` / `uv`.',
        snippet: `import dis, gc
from unittest.mock import MagicMock

def add(a, b):
    return a + b

mock_api = MagicMock(return_value={"status": "ok"})
print("Mock:", mock_api("/pay"), "| GC thresholds:", gc.get_threshold())`,
        symbolBreakdown: [
          { symbol: 'sys.getrefcount', meaning: 'Returns live CPython ref count (+1 from argument pass itself!)' },
          { symbol: 'gc module', meaning: 'Generational cycle detector breaking circular object graphs' },
          { symbol: 'dis.dis(fn)', meaning: 'Prints Python Virtual Machine stack bytecode instructions' },
          { symbol: 'MagicMock / @patch', meaning: 'Replaces external I/O dependencies cleanly in unit tests' },
        ],
        rememberHook: 'Refcount frees immediately; `gc` breaks **reference cycles** (`a <-> b`); `mock` isolates tests from real network/DB!',
      },
    ],
    memoryHooks: [
      { question: 'Why does calling `time.sleep(2)` inside an `async def` coroutine hurt throughput?', answer: 'Because `asyncio` runs on a single thread — synchronous blocking calls freeze the Event Loop for EVERY concurrent task (`await asyncio.sleep(2)` yields properly).' },
      { question: 'What happens if a Descriptor stores values on `self.val = value` instead of `instance.__dict__`?', answer: 'Every instance of the class shares ONE value on the class-level descriptor object, overwriting each other!' },
      { question: 'What objects can CPython Reference Counting NOT free alone?', answer: '**Reference Cycles** (`a.other = b; b.other = a`), which require Python\'s generational cyclic Garbage Collector (`gc`).' },
    ],
    predictBeforeRun: {
      prompt: 'If `class Box: val = 0`, what does `type(Box)` return in Python?',
      brokenCode: `class Box:
    val = 0

print(type(Box).__name__, type(Box()).__name__)`,
      fixedCode: 'type and Box.',
      options: ['object and Box', 'Box and Box', 'type and Box', 'class and object'],
      correctIndex: 2,
      explanation: 'Every user-defined class (`Box`) is itself an instance created by the root metaclass **`type`**, while `Box()` is an instance of **`Box`**!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 5,
        caption: 'Metaclass `AutoRegistryMeta.__new__` intercepts `class CacheService(Service):` at class-creation time, skipping `_abstract = True` base.',
        codeExcerpt: 'AutoRegistryMeta.__new__ -> registers CacheService',
        cells: [
          { id: 'reg', name: 'registry', type: 'dict', value: "{'CacheService', 'WorkerService'}", address: '0xM100', region: 'heap', note: 'Populated automatically' },
        ],
      },
      {
        step: 2,
        line: 9,
        caption: 'Descriptor `BoundedInt.__set__` intercepts `inst.workers = val` -> checks `lo <= val <= hi` and stores privately in `inst.__dict__["_workers"]`.',
        codeExcerpt: 'inst.__dict__[self.key] = val',
        cells: [
          { id: 'desc', name: 'inst.__dict__', type: 'dict', value: "{'_workers': 8}", address: '0xM140', region: 'heap', note: 'Per-instance safe slot' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the Descriptor lines so values stay per-instance and bounds-checked:',
      lines: [
        'class BoundedInt:',
        '    def __init__(self, lo, hi): self.lo, self.hi = lo, hi',
        '    def __set_name__(self, owner, name): self.key = "_" + name',
        '    def __get__(self, inst, owner):',
        '        return self if inst is None else inst.__dict__.get(self.key, self.lo)',
        '    def __set__(self, inst, val):',
        '        if not (self.lo <= val <= self.hi): raise ValueError("out")',
        '        inst.__dict__[self.key] = val',
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6, 7],
      hint: 'Class -> __init__ bounds -> __set_name__ key -> __get__ handle inst is None -> __set__ validate -> store on inst.__dict__.',
    },
    challenge: {
      title: 'Python Mastery Lab 3: Descriptor Guard + Metaclass Auto-Registry',
      prompt:
        'Build Python\'s two core internal patterns cleanly:\n1. `class BoundedInt` Descriptor:\n   - `__init__(self, lo, hi)`\n   - `__set_name__(self, owner, name)` storing private key `"_" + name`\n   - `__get__(self, inst, owner)` returning `self` if `inst is None`, else `inst.__dict__.get(self.key, self.lo)`\n   - `__set__(self, inst, val)` raising `ValueError` unless `self.lo <= val <= self.hi`, then writing `inst.__dict__[self.key] = val`\n2. `class AutoRegistryMeta(type)` Metaclass:\n   - Maintain `registry: dict[str, type] = {}`\n   - In `__new__(mcs, name, bases, ns)`: build `cls = super().__new__(mcs, name, bases, ns)`, and ONLY if `not ns.get("_abstract", False)`, save `mcs.registry[name] = cls`.\n3. Define `class Service(metaclass=AutoRegistryMeta): _abstract = True`, plus subclasses `CacheService(Service)` (`workers = BoundedInt(1, 16)`) and `WorkerService(Service)` (`workers = BoundedInt(2, 32)`).\nRead Line 1: `n` commands, then `n` lines `SET|<ServiceName>|<val>`.\nPrint:\n- Line 1: `registered=` + `",".join(sorted(AutoRegistryMeta.registry.keys()))`\n- For each command: instantiate `cls()`, set `inst.workers = int(val)`; print `OK:<svc>:<inst.workers>` or `ERR:<svc>:<val>` if `ValueError` raised.',
      starterFiles: {
        'main.py': `class BoundedInt:
    # TODO: __init__, __set_name__, __get__, __set__ storing per-instance in inst.__dict__
    pass

class AutoRegistryMeta(type):
    registry = {}
    # TODO: __new__(mcs, name, bases, ns) skipping _abstract classes
    pass

class Service(metaclass=AutoRegistryMeta):
    _abstract = True

class CacheService(Service):
    workers = BoundedInt(1, 16)

class WorkerService(Service):
    workers = BoundedInt(2, 32)

print("registered=" + ",".join(sorted(AutoRegistryMeta.registry.keys())))
n = int(input())
for _ in range(n):
    _, svc, val = input().strip().split("|")
    cls = AutoRegistryMeta.registry[svc]
    inst = cls()
    try:
        inst.workers = int(val)
        print(f"OK:{svc}:{inst.workers}")
    except ValueError:
        print(f"ERR:{svc}:{val}")
`,
      },
      solutionCode: `class BoundedInt:
    def __init__(self, lo, hi):
        self.lo = lo
        self.hi = hi
    def __set_name__(self, owner, name):
        self.key = "_" + name
    def __get__(self, inst, owner):
        if inst is None:
            return self
        return inst.__dict__.get(self.key, self.lo)
    def __set__(self, inst, val):
        if not (self.lo <= val <= self.hi):
            raise ValueError("out of bounds")
        inst.__dict__[self.key] = val

class AutoRegistryMeta(type):
    registry = {}
    def __new__(mcs, name, bases, ns):
        cls = super().__new__(mcs, name, bases, ns)
        if not ns.get("_abstract", False):
            mcs.registry[name] = cls
        return cls

class Service(metaclass=AutoRegistryMeta):
    _abstract = True

class CacheService(Service):
    workers = BoundedInt(1, 16)

class WorkerService(Service):
    workers = BoundedInt(2, 32)

print("registered=" + ",".join(sorted(AutoRegistryMeta.registry.keys())))
n = int(input())
for _ in range(n):
    _, svc, val = input().strip().split("|")
    cls = AutoRegistryMeta.registry[svc]
    inst = cls()
    try:
        inst.workers = int(val)
        print(f"OK:{svc}:{inst.workers}")
    except ValueError:
        print(f"ERR:{svc}:{val}")
`,
      testCases: [
        {
          id: 'tc-54-1',
          tier: 'basic',
          label: 'Metaclass skips abstract base & Descriptor validates range',
          stdin: '3\nSET|CacheService|8\nSET|CacheService|20\nSET|WorkerService|16\n',
          expectedStdout: 'registered=CacheService,WorkerService\nOK:CacheService:8\nERR:CacheService:20\nOK:WorkerService:16',
        },
        {
          id: 'tc-54-2',
          tier: 'edge',
          label: 'Lower boundary checks: WorkerService min=2 rejects 1, accepts 2',
          stdin: '2\nSET|WorkerService|1\nSET|WorkerService|2\n',
          expectedStdout: 'registered=CacheService,WorkerService\nERR:WorkerService:1\nOK:WorkerService:2',
        },
        {
          id: 'tc-54-3',
          tier: 'stress',
          label: 'Independent instances isolate descriptor values without leaking',
          stdin: '3\nSET|CacheService|1\nSET|CacheService|16\nSET|WorkerService|33\n',
          expectedStdout: 'registered=CacheService,WorkerService\nOK:CacheService:1\nOK:CacheService:16\nERR:WorkerService:33',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot Descriptor & Async Event Loop Bugs',
      context: 'Select ALL buggy lines below.',
      lines: [
        'import asyncio, time',
        'async def handler():',
        '    time.sleep(5)  # blocks single-threaded event loop!',
        'class SharedBugDescriptor:',
        '    def __get__(self, inst, owner): return self.val',
        '    def __set__(self, inst, v): self.val = v  # overwrites across ALL instances!',
      ],
      acceptedLines: [2, 4, 5],
      explanation:
        'Line 3 calls synchronous `time.sleep(5)` inside an `async def`, blocking every other coroutine in the Event Loop (`await asyncio.sleep(5)` fixes it!). Lines 5–6 store `.val` on `self` (the shared class-level descriptor object) instead of `inst.__dict__`, causing every instance to overwrite each other!',
      fixSnippet: `async def handler():
    await asyncio.sleep(5)
# Store per-instance data in inst.__dict__[self.key] inside Descriptor!`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain when to choose `asyncio` vs `threading` vs `multiprocessing`, how Descriptors work under the hood (`__get__`/`__set__`), what Metaclasses do (`type`), and why CPython needs `gc` alongside Refcounting.',
      rubricKeywords: ['asyncio', 'gil', 'descriptor', 'metaclass', 'type', 'cycle'],
      sampleChecklist: [
        'asyncio handles massive concurrent I/O on one event loop; threading fits smaller blocking I/O; multiprocessing bypasses the GIL for CPU tasks.',
        'Descriptors intercept dot access on class attributes via __get__ and __set__, powering @property and ORMs.',
        'Metaclasses subclass type to customize class creation itself.',
        'Refcounting cannot break reference cycles (a <-> b), so generational gc collects cycles.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Python 3.6+ bonus: for simple subclass auto-registration without a full Metaclass, Python added `__init_subclass__(cls, **kwargs)` cleanly on ordinary base classes!',
      ],
      underTheHood: [
        'Python functions themselves are Non-Data Descriptors (`def foo(self): ...` implements `__get__`)! Accessing `obj.foo` calls `foo.__get__(obj, ObjCls)` returning a bound method with `self` pre-filled!',
      ],
    },
  },
];
