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
        subtopics: [
          '@deco Desugaring (fn = deco(fn))',
          '@functools.wraps(fn) Metadata Preservation',
          'wrapper(*args, **kwargs) Forwarding',
          '3-Layer Parameterized Decorator Factory',
          '__name__, __doc__ & __wrapped__',
        ],
        analogy:
          '`@deco` is pure syntactic sugar for `fn = deco(fn)`. Add arguments like `@limit_calls(3)` and Python first calls `limit_calls(3)` to obtain a decorator `deco`, THEN calls `deco(fn)`!',
        explanation:
          'A **Decorator** wraps an existing function to add cross-cutting behavior (logging, timing, retries, auth) without modifying its body. Writing `@deco` above `def greet():` is identical to `greet = deco(greet)`. Always place **`@functools.wraps(fn)`** directly above `def wrapper(*args, **kwargs):` so the original `__name__`, `__doc__`, type annotations, and `__wrapped__` pointer are preserved instead of being overwritten by `"wrapper"`. When a decorator itself takes arguments (such as `@tag_result("API")`), add a third outer factory layer: the outer factory receives the configuration argument, the middle layer receives `fn`, and the inner `wrapper(*args, **kwargs)` executes on each call.',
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
        examples: [
          {
            label: 'Normal: Preserving __name__ & __doc__ With @wraps',
            code: `from functools import wraps

def log_call(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        return fn(*args, **kwargs)
    return wrapper

@log_call
def square(n):
    """Return n squared."""
    return n * n

print(square(5), square.__name__, square.__doc__)`,
            expectedOutput: '25 square Return n squared.',
            whyItWorks: '`@wraps(fn)` copies `__name__` (`"square"`) and `__doc__` onto `wrapper` and sets `square.__wrapped__` to the original function.',
          },
          {
            label: 'Edge/Trap: Omitting @wraps Overwrites Identity With "wrapper"',
            code: `def bad_deco(fn):
    def wrapper(*args, **kwargs):
        return fn(*args, **kwargs)
    return wrapper

@bad_deco
def compute():
    """Real doc."""
    return 42

print("Name:", compute.__name__, "| Doc:", compute.__doc__)`,
            expectedOutput: 'Name: wrapper | Doc: None',
            whyItWorks: 'Without `@wraps(fn)`, Python inspects `wrapper` directly, breaking debugging, `help()`, and frameworks like pytest or FastAPI that rely on function metadata.',
          },
          {
            label: 'Real Mini-Scenario: 3-Layer Call-Limit Decorator',
            code: `from functools import wraps

def limit_calls(max_n):
    def deco(fn):
        calls = 0
        @wraps(fn)
        def wrapper(*args, **kwargs):
            nonlocal calls
            if calls >= max_n:
                return "RATE_LIMITED"
            calls += 1
            return fn(*args, **kwargs)
        return wrapper
    return deco

@limit_calls(2)
def ping(): return "OK"

print([ping(), ping(), ping()])`,
            expectedOutput: "['OK', 'OK', 'RATE_LIMITED']",
            whyItWorks: 'Layer 1 captures `max_n=2`, Layer 2 captures `fn`, and Layer 3 maintains closure counter `calls` via `nonlocal` across invocations.',
          },
        ],
        symbolBreakdown: [
          { symbol: '@wraps(fn)', meaning: 'Copies __name__, __doc__, and sets __wrapped__ = fn cleanly' },
          { symbol: '3-layer decorator', meaning: 'Required whenever @deco(...) accepts configuration arguments' },
          { symbol: 'wrapper(*args, **kwargs)', meaning: 'Preserves full positional & keyword signatures seamlessly' },
        ],
        rememberHook: 'No args (`@deco`) = **2 nested functions**; With args (`@deco(k)`) = **3 nested functions** + `@wraps(fn)`!',
        checkQuestion: 'Why does `@deco(3)` need 3 nested functions while `@deco` needs only 2, and what breaks if you forget `@wraps(fn)`? Ready for Topic 2?',
      },
      {
        title: '2. Iterator Protocol (__iter__ / __next__), StopIteration & yield from',
        subtopics: [
          'Iterable (__iter__) vs Iterator (__iter__ + __next__)',
          'Why iter(it) Must Return self',
          'StopIteration Exhaustion Signal',
          'Lazy Generators & yield',
          'yield from Sub-Iterable Delegation',
        ],
        analogy:
          'A `list` is a full bookshelf (**Iterable**); an **Iterator** is your bookmark keeping state (`pos`) and handing back one page per `next()` until `StopIteration`!',
        explanation:
          'Every Python `for x in obj:` loop runs a two-method protocol under the hood: it calls `it = iter(obj)` (`obj.__iter__()`) once, then calls `next(it)` (`it.__next__()`) repeatedly until **`StopIteration`** is raised, which exits the loop cleanly. An **Iterable** (like `list`) implements `__iter__()` returning a fresh Iterator each time so it can be looped over repeatedly. An **Iterator** implements BOTH `__iter__()` (returning `self`) and `__next__()`, so it is consumed in a single pass! For simpler lazy streams, generator functions use `yield`, and **`yield from sub_iter`** delegates directly to nested iterables without manual inner loops.',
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
        examples: [
          {
            label: 'Normal: Custom Iterator Protocol & Manual next()',
            code: `class StepRange:
    def __init__(self, stop):
        self.i, self.stop = 0, stop
    def __iter__(self):
        return self
    def __next__(self):
        if self.i >= self.stop:
            raise StopIteration
        val = self.i
        self.i += 1
        return val

it = StepRange(3)
print(next(it), list(it))`,
            expectedOutput: '0 [1, 2]',
            whyItWorks: 'Because `StepRange.__iter__` returns `self`, `list(it)` picks up right where `next(it)` left off (`1, 2`) until `StopIteration`.',
          },
          {
            label: 'Edge/Trap: Single-Use Iterator Exhaustion vs Reusable Iterable',
            code: `nums = [1, 2, 3]          # Iterable: reusable!
gen = (x * 10 for x in nums)  # Iterator: single-pass!
print("Pass 1:", list(gen), "| Pass 2:", list(gen))
print("List twice:", sum(nums), sum(nums))`,
            expectedOutput: 'Pass 1: [10, 20, 30] | Pass 2: []\nList twice: 6 6',
            whyItWorks: 'A generator iterator stays exhausted once `StopIteration` fires, returning `[]` on a second pass, whereas `nums.__iter__()` creates a fresh iterator every time.',
          },
          {
            label: 'Real Mini-Scenario: Flattening Nested Batches With yield from',
            code: `def flatten(chunks):
    for chunk in chunks:
        yield from chunk

stream = [[1, 2], (3, 4), range(5, 7)]
print(list(flatten(stream)))`,
            expectedOutput: '[1, 2, 3, 4, 5, 6]',
            whyItWorks: '`yield from chunk` delegates yielding every item inside each inner iterable directly to the outer generator cleanly.',
          },
        ],
        symbolBreakdown: [
          { symbol: '__iter__(self)', meaning: 'Returns an iterator object (always self on custom iterators)' },
          { symbol: '__next__(self)', meaning: 'Returns next item OR raises StopIteration when exhausted' },
          { symbol: 'yield from sub', meaning: 'Delegates generator yield/send cleanly into nested sub-iterable' },
        ],
        rememberHook: 'Every Iterator IS an Iterable (`__iter__` returns `self`), NOT every Iterable is an Iterator (`list` has no `__next__`)!',
        checkQuestion: 'Why does looping twice over a generator yield empty on the second pass while looping twice over a `list` works? Ready for Topic 3?',
      },
      {
        title: '3. Class-Based Context Managers (__enter__ & __exit__ Return Rules)',
        subtopics: [
          'with Manager() as handle Protocol',
          '__enter__(self) Setup & Binding',
          '__exit__(self, exc_type, exc_val, tb)',
          'return True (Suppress) vs False (Propagate)',
        ],
        analogy:
          'When an exception blows up inside a `with` block, Python hands the blast report `(exc_type, exc_val, tb)` directly to `__exit__` BEFORE deciding whether to crash the caller!',
        explanation:
          'Context Managers guarantee resource acquisition and teardown (closing files, releasing locks, rolling back transactions) even when exceptions occur inside the `with` body. Entering `with Manager() as h:` calls `h = mgr.__enter__()`. Exiting the `with` block — whether normally, via `return`, or via an exception — ALWAYS invokes `mgr.__exit__(exc_type, exc_val, tb)`. When no error occurred, all three arguments are `None`. When an exception DID occur inside the block, returning `False` or `None` lets the exception propagate after cleanup, whereas returning **`True`** suppresses the exception completely!',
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
        examples: [
          {
            label: 'Normal: Guaranteed Teardown on Normal Exit & Exception',
            code: `class Guard:
    def __enter__(self):
        print("LOCK")
        return "conn"
    def __exit__(self, exc_type, exc_val, tb):
        print("UNLOCK exc=", exc_type.__name__ if exc_type else None)
        return False

with Guard() as c:
    print("USING", c)`,
            expectedOutput: 'LOCK\nUSING conn\nUNLOCK exc= None',
            whyItWorks: '`__enter__` returns `"conn"` bound to `c`, and on clean exit `__exit__` receives `(None, None, None)`.',
          },
          {
            label: 'Edge/Trap: Returning True Suppresses Matching Exception Only',
            code: `class CatchKeyError:
    def __enter__(self): return self
    def __exit__(self, exc_type, exc_val, tb):
        return exc_type is KeyError

with CatchKeyError():
    _ = {}["missing"]
print("Survived KeyError cleanly!")`,
            expectedOutput: 'Survived KeyError cleanly!',
            whyItWorks: 'Because `__exit__` checks `exc_type is KeyError` and returns `True`, `KeyError` is swallowed while any other exception like `ValueError` still propagates.',
          },
          {
            label: 'Real Mini-Scenario: Auto-Commit / Auto-Rollback DB Transaction',
            code: `class Tx:
    def __init__(self, log): self.log = log
    def __enter__(self): self.log.append("BEGIN"); return self
    def __exit__(self, exc_type, exc_val, tb):
        self.log.append("ROLLBACK" if exc_type else "COMMIT")
        return False

events = []
try:
    with Tx(events):
        raise RuntimeError("boom")
except RuntimeError:
    pass
print(events)`,
            expectedOutput: "['BEGIN', 'ROLLBACK']",
            whyItWorks: '`__exit__` sees `exc_type` is non-None, logs `"ROLLBACK"`, and returns `False` so the caller still hears about `RuntimeError`.',
          },
        ],
        symbolBreakdown: [
          { symbol: '__enter__(self)', meaning: 'Setup hook whose return value binds to `as var`' },
          { symbol: '__exit__(..., tb)', meaning: 'Teardown guaranteed on normal exit AND exceptions' },
          { symbol: 'return True in __exit__', meaning: 'Suppresses the raised exception (return False to propagate!)' },
        ],
        rememberHook: 'Returning `True` from `__exit__` swallows exceptions; returning `False` or `None` cleans up then lets them bubble!',
        checkQuestion: 'What are the 3 exception arguments passed to `__exit__`, and when does `__exit__` suppress vs propagate an exception? Ready for Topic 4?',
      },
      {
        title: '4. Quick Context Managers via @contextlib.contextmanager',
        subtopics: [
          '@contextlib.contextmanager Generator Sugar',
          'Code Before yield (__enter__) vs After yield (__exit__)',
          'Mandatory try / yield / finally Cleanup',
          'Catching Caller Exceptions Inside Generator',
        ],
        analogy:
          'Instead of writing a full 2-method class, `@contextmanager` lets one generator function pause at `yield`: everything **before `yield`** is `__enter__`, everything **after `yield`** is `__exit__`!',
        explanation:
          'For 90% of resource managers (timers, temporary files, temp config overrides), decorate a single-yield generator with `@contextlib.contextmanager`. Lines before `yield value` act as `__enter__`, `value` becomes the `as var` target, and lines after `yield` act as `__exit__`. Watch out for the number one bug: always wrap `yield` in `try: yield value finally: cleanup()`! Without `try`/`finally`, an exception inside the caller\'s `with` block is re-thrown right at the `yield` line, skipping any unguarded cleanup code below it.',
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
        examples: [
          {
            label: 'Normal: Concise @contextmanager Resource Wrapper',
            code: `from contextlib import contextmanager

@contextmanager
def temp_tag(name):
    print("OPEN", name)
    try:
        yield f"[{name}]"
    finally:
        print("CLOSE", name)

with temp_tag("job") as t:
    print("RUN", t)`,
            expectedOutput: 'OPEN job\nRUN [job]\nCLOSE job',
            whyItWorks: '`yield` hands `"[job]"` to `t`, pauses while the `with` body runs, then resumes into the `finally` block on exit.',
          },
          {
            label: 'Edge/Trap: Missing try/finally Skips Cleanup on Crash',
            code: `from contextlib import contextmanager

@contextmanager
def safe_ctx(log):
    try:
        yield
    finally:
        log.append("cleaned")

log = []
try:
    with safe_ctx(log):
        raise ValueError("fail")
except ValueError:
    pass
print("Cleanup ran despite ValueError:", log)`,
            expectedOutput: "Cleanup ran despite ValueError: ['cleaned']",
            whyItWorks: 'Because Python injects `ValueError` back at `yield`, wrapping `yield` inside `try ... finally` guarantees `"cleaned"` still runs.',
          },
          {
            label: 'Real Mini-Scenario: Temporary Config Override Restored Automatically',
            code: `from contextlib import contextmanager

cfg = {"debug": False}

@contextmanager
def override_debug(flag):
    old = cfg["debug"]
    cfg["debug"] = flag
    try:
        yield cfg
    finally:
        cfg["debug"] = old

with override_debug(True):
    print("Inside with:", cfg["debug"])
print("After with:", cfg["debug"])`,
            expectedOutput: 'Inside with: True\nAfter with: False',
            whyItWorks: 'Saving `old` before `yield` and restoring `cfg["debug"] = old` in `finally` guarantees global config never leaks state across tests.',
          },
        ],
        symbolBreakdown: [
          { symbol: '@contextmanager', meaning: 'Turns a try/yield/finally generator into a full with-statement manager' },
          { symbol: 'try / yield / finally', meaning: 'Ensures cleanup runs even when caller code raises inside with-block' },
          { symbol: 'yield value', meaning: 'Passes value to `as var` and pauses until with-block exits' },
        ],
        rememberHook: 'Inside `@contextmanager`, NEVER omit `try: ... yield ... finally:` — otherwise caller crashes skip teardown!',
        checkQuestion: 'Why does skipping `try / finally` around `yield` in `@contextmanager` break cleanup when the `with` block raises an error? Ready for Memory Trace & Lab 52?',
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
        subtopics: [
          'Auto __init__, __repr__ & __eq__',
          'field(default_factory=list) Mutable Guard',
          '__post_init__(self) Validation Hook',
          'frozen=True Immutability & __hash__',
          'order=True & slots=True Options',
        ],
        analogy:
          'Writing `__init__`, `__repr__`, and `__eq__` manually for every DTO model wastes time; `@dataclass` writes all three cleanly in one line while blocking `tags: list = []` bugs!',
        explanation:
          '`@dataclass` inspects annotated class attributes and auto-generates `__init__`, readable `__repr__`, and value-based `__eq__`. Unlike plain classes (where `tags = []` silently creates a shared mutable default across all instances!), `@dataclass` raises `ValueError` on mutable defaults and requires **`field(default_factory=list)`** so every instance gets a brand-new list. Add **`__post_init__(self)`** to normalize or validate invariants right after `__init__` runs, pass `order=True` for `<`/`>` sorting, and set **`frozen=True`** to make instances immutable and hashable (usable as `dict` keys or inside `set`s!).',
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
        examples: [
          {
            label: 'Normal: Default Factory Isolation Across Instances',
            code: `from dataclasses import dataclass, field

@dataclass
class Bag:
    items: list[str] = field(default_factory=list)

a, b = Bag(), Bag()
a.items.append("pen")
print("a:", a.items, "| b:", b.items)`,
            expectedOutput: "a: ['pen'] | b: []",
            whyItWorks: '`default_factory=list` calls `list()` fresh per instance, so mutating `a.items` never leaks into `b.items`.',
          },
          {
            label: 'Edge/Trap: frozen=True Blocks Mutation & Enables Set/Dict Keys',
            code: `from dataclasses import dataclass

@dataclass(frozen=True)
class Coord:
    x: int
    y: int

pts = {Coord(1, 2), Coord(1, 2)}
try:
    Coord(1, 2).x = 9
except Exception as err:
    print("Set size:", len(pts), "| Mutation:", type(err).__name__)`,
            expectedOutput: 'Set size: 1 | Mutation: FrozenInstanceError',
            whyItWorks: '`frozen=True` generates `__hash__` for set deduplication and blocks attribute reassignment with `FrozenInstanceError`.',
          },
          {
            label: 'Real Mini-Scenario: Post-Init Normalization & Bounds Guard',
            code: `from dataclasses import dataclass

@dataclass
class User:
    name: str
    age: int
    def __post_init__(self):
        self.name = self.name.strip().title()
        if self.age < 0:
            raise ValueError("age < 0")

print(User("  asha rao ", 22))`,
            expectedOutput: "User(name='Asha Rao', age=22)",
            whyItWorks: '`__post_init__` runs immediately after the generated `__init__`, normalizing `name` and guarding `age` cleanly.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'field(default_factory=list)', meaning: 'Calls list() fresh per instance — zero shared state!' },
          { symbol: '__post_init__(self)', meaning: 'Runs automatically right after dataclass-generated __init__' },
          { symbol: 'frozen=True', meaning: 'Makes attributes read-only and auto-generates __hash__' },
        ],
        rememberHook: 'Dataclasses ban `= []` automatically — use `field(default_factory=list)`, validate in `__post_init__`, and use `frozen=True` for hashable values!',
        checkQuestion: 'Why does `@dataclass` reject `tags: list = []`, and what two abilities does `frozen=True` give a dataclass? Ready for Topic 2?',
      },
      {
        title: '2. __slots__ Memory Optimization & Enum / NamedTuple',
        subtopics: [
          'Per-Instance __dict__ Memory Overhead',
          '__slots__ Fixed C-Struct Storage',
          'Catching Typo Attributes Immediately',
          'enum.Enum & auto() Named Constants',
        ],
        analogy:
          'Every normal Python object carries a full flexible dictionary (`obj.__dict__`) costing ~100+ bytes just to hold 2 numbers; `__slots__` nails fixed drawers directly into the C struct!',
        explanation:
          'By default, every Python instance stores attributes in a per-instance hash table (`obj.__dict__`). Declaring **`__slots__ = ("x", "y")`** (or `@dataclass(slots=True)`) replaces `__dict__` with compact fixed slots directly on the object struct. That delivers two big wins: it cuts memory usage by 2x to 4x when creating millions of objects (plus speeds up attribute access), and it immediately catches typo attribute writes (`pt.z = 5` raises `AttributeError` instead of silently creating a new dict key!). For fixed sets of constants, use `enum.Enum` with `auto()` rather than error-prone magic strings.',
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
        examples: [
          {
            label: 'Normal: __slots__ Removes __dict__ & Tracks Fixed Fields',
            code: `class Vec2:
    __slots__ = ("x", "y")
    def __init__(self, x, y):
        self.x, self.y = x, y

v = Vec2(3, 4)
print("Has __dict__?", hasattr(v, "__dict__"), "| Slots:", v.__slots__, "| Sum:", v.x + v.y)`,
            expectedOutput: "Has __dict__? False | Slots: ('x', 'y') | Sum: 7",
            whyItWorks: 'With `__slots__`, `Vec2` allocates no per-instance `__dict__` hash table, storing `x` and `y` in fixed C-level descriptor slots.',
          },
          {
            label: 'Edge/Trap: Typo Assignment Raises AttributeError Under __slots__',
            code: `class User:
    __slots__ = ("name",)
    def __init__(self, name):
        self.name = name

u = User("Asha")
try:
    u.nmae = "Typo"   # Silent bug without __slots__, instant crash WITH __slots__!
except AttributeError as err:
    print("Caught typo:", err)`,
            expectedOutput: "Caught typo: 'User' object has no attribute 'nmae'",
            whyItWorks: 'Without `__dict__`, arbitrary new attributes cannot be attached dynamically, turning silent typo bugs into immediate `AttributeError`s.',
          },
          {
            label: 'Real Mini-Scenario: Type-Safe Enum Replacing Magic Strings',
            code: `from enum import Enum, auto

class Role(Enum):
    VIEWER = auto()
    ADMIN = auto()

def can_delete(role):
    return role is Role.ADMIN

print(can_delete(Role.VIEWER), can_delete(Role.ADMIN), Role.ADMIN.value)`,
            expectedOutput: 'False True 2',
            whyItWorks: 'Comparing `Role` members with `is` prevents silent typos like `"amdin"` that plain string comparisons would miss.',
          },
        ],
        symbolBreakdown: [
          { symbol: '__slots__', meaning: 'Eliminates per-instance __dict__, shrinking RAM & blocking dynamic attrs' },
          { symbol: 'Enum / auto()', meaning: 'Type-safe named constants replacing brittle magic strings/ints' },
        ],
        rememberHook: '`__slots__` deletes `__dict__` -> saves 2x-4x RAM AND stops typo fields (`u.nmae = ...` crashes fast)!',
        checkQuestion: 'What happens to `obj.__dict__` when a class defines `__slots__`, and why does that prevent silent typo attribute bugs? Ready for Topic 3?',
      },
      {
        title: '3. Static Type Hints (typing) & Structural Subtyping (Protocol)',
        subtopics: [
          'Python 3.10+ Hints (list[str], int | None)',
          'Runtime Ignorance vs mypy / pyright Checks',
          'TypeVar & Generic[T] Preservation',
          'ABC Nominal Inheritance vs typing.Protocol',
          'Static Structural Duck Typing',
        ],
        analogy:
          '**ABC inheritance** checks ID cards ("Did you inherit `Drawable`?"); **`typing.Protocol`** checks abilities ("Does your class have `.draw() -> str`? Great, it fits!")!',
        explanation:
          'Python stays dynamically typed at runtime — type annotations do NOT raise runtime errors on mismatch — while static checkers like **`mypy`** and **`pyright`** verify types ahead of time in your editor and CI. Prefer clean Python 3.10+ built-in syntax (`list[str]`, `dict[str, int]`, `int | None`, `Callable[[int], str]`) along with `TypeVar` for generic helpers. Unlike `abc.ABC` (which forces classes to explicitly inherit a base class), **`typing.Protocol`** gives you static **Duck Typing**: any unrelated third-party class that implements the matching method signatures satisfies the `Protocol` automatically!',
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
        examples: [
          {
            label: 'Normal: Unrelated Classes Satisfying One typing.Protocol',
            code: `from typing import Protocol

class Printable(Protocol):
    def render(self) -> str: ...

class Invoice:
    def render(self) -> str: return "INV-101"

class Ticket:
    def render(self) -> str: return "TKT-9"

def show(obj: Printable) -> None:
    print(obj.render())

show(Invoice()); show(Ticket())`,
            expectedOutput: 'INV-101\nTKT-9',
            whyItWorks: 'Neither `Invoice` nor `Ticket` subclasses `Printable`, yet both satisfy its structural contract statically (`mypy`) and dynamically at runtime.',
          },
          {
            label: 'Edge/Trap: Type Hints Are Not Enforced at Runtime by CPython',
            code: `def add_ints(a: int, b: int) -> int:
    return a + b

# Static checker (mypy) flags this, but Python runtime executes it anyway!
print("Runtime result:", add_ints("Py", "thon"))
print("Annotations:", add_ints.__annotations__)`,
            expectedOutput: "Runtime result: Python\nAnnotations: {'a': <class 'int'>, 'b': <class 'int'>, 'return': <class 'int'>}",
            whyItWorks: 'CPython stores hints in `__annotations__` without runtime type enforcement — CI static analysis (`mypy`/`pyright`) catches the mismatch.',
          },
          {
            label: 'Real Mini-Scenario: Generic First-Item Helper Preserving TypeVar T',
            code: `from typing import TypeVar

T = TypeVar("T")

def first_or_none(items: list[T]) -> T | None:
    return items[0] if items else None

print(first_or_none([10, 20]), first_or_none([]))`,
            expectedOutput: '10 None',
            whyItWorks: '`TypeVar("T")` tells type checkers that passing `list[int]` returns `int | None` instead of losing element type information (`Any`).',
          },
        ],
        symbolBreakdown: [
          { symbol: 'int | None', meaning: 'Python 3.10+ clean union type replacing Optional[int]' },
          { symbol: 'Protocol', meaning: 'Static duck-typing interface checked by mypy without subclassing' },
          { symbol: 'TypeVar / Generic', meaning: 'Preserves exact element types across generic helpers/containers' },
        ],
        rememberHook: 'Python ignores type hints at runtime — run `mypy` or `pyright` to enforce them; use `Protocol` for duck-typed interfaces!',
        checkQuestion: 'How does `typing.Protocol` differ from `abc.ABC`, and why does `add_ints("Py", "thon")` still run at runtime? Ready for Topic 4?',
      },
      {
        title: '4. Walrus Operator (:=) & Structural Pattern Matching (match/case)',
        subtopics: [
          'Walrus Operator (:=) Inline Binding',
          'match / case Structural Destructuring',
          'Pattern Guards (case ... if cond:)',
          'Wildcard _ vs Bare Variable Capture Trap',
          'Dotted Enum Constants (Status.OK)',
        ],
        analogy:
          '`match`/`case` is NOT just a C++ `switch`! It destructures nested lists, tuples, dicts, AND binds variables with `if` guards in one readable sweep!',
        explanation:
          'The **Walrus Operator (`:=`)** assigns and returns a value inside an expression, eliminating duplicate calls inside `if` or `while` conditions (`while (chunk := read()):`). **Structural Pattern Matching (`match`/`case`)**, introduced in Python 3.10, checks shapes top-to-bottom until the first match succeeds: you can unpack sequences (`case ("OPEN", path):`), match mappings, add boolean `if` guards (`case ("RETRY", n) if n >= 3:`), and catch leftovers with wildcard `case _:`. Watch out for the biggest `match` trap: writing a bare name without a dot (`case STATUS_OK:`) treats `STATUS_OK` as a **capture variable** matching ANYTHING — always use dotted constants like `case Status.OK:`!',
        snippet: `events = [("OPEN", "/api"), ("RETRY", 5), ("PING",)]
for ev in events:
    match ev:
        case ("OPEN", path):
            print("Route:", path)
        case ("RETRY", n) if n >= 3:
            print("Max retries:", n)
        case _:
            print("Other event")`,
        examples: [
          {
            label: 'Normal: Walrus (:=) Avoiding Duplicate Computation in Comprehensions',
            code: `raw = ["  ok ", "", "  done", " "]
cleaned = [s for item in raw if (s := item.strip())]
print("Non-empty:", cleaned)`,
            expectedOutput: "Non-empty: ['ok', 'done']",
            whyItWorks: '`s := item.strip()` computes `.strip()` once per item, checks truthiness in `if`, and reuses `s` as the output value.',
          },
          {
            label: 'Edge/Trap: Bare Identifier Captures Everything vs Dotted Enum Match',
            code: `from enum import Enum

class Code(Enum):
    OK = 200
    ERR = 500

def handle(c):
    match c:
        case Code.OK:   # Dotted! Matches value Code.OK, does NOT bind!
            return "Healthy"
        case Code.ERR:
            return "Failed"

print(handle(Code.ERR))`,
            expectedOutput: 'Failed',
            whyItWorks: 'Because `Code.OK` has a dot, Python compares by equality instead of binding a new local variable named `OK`.',
          },
          {
            label: 'Real Mini-Scenario: Matching Dict API Commands With Guard Clauses',
            code: `def route(cmd):
    match cmd:
        case {"op": "pay", "amt": amt} if amt > 0:
            return f"Charged {amt}"
        case {"op": "pay", "amt": _}:
            return "Invalid amount"
        case _:
            return "Unknown command"

print(route({"op": "pay", "amt": 50}), "|", route({"op": "pay", "amt": -5}))`,
            expectedOutput: 'Charged 50 | Invalid amount',
            whyItWorks: 'Dict patterns match required keys even if extra keys exist, and the `if amt > 0` guard rejects non-positive amounts cleanly.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'x := expr', meaning: 'Assigns expr into x inline inside if/while/comprehension conditions' },
          { symbol: 'match / case ... if', meaning: 'Destructures shape + checks optional guard condition' },
          { symbol: 'case _:', meaning: 'Wildcard default branch matching anything remaining' },
        ],
        rememberHook: 'Beware in `match`: `case STATUS_OK:` WITHOUT a dot treats `STATUS_OK` as a wildcard variable (`Code.OK` needs a dot!).',
        checkQuestion: 'Why does `case OK:` match every input in `match/case` while `case Code.OK:` matches only that constant? Ready for Memory Trace & Lab 53?',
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
        subtopics: [
          'GIL Impact on threading vs multiprocessing',
          'Single-Threaded Cooperative asyncio Event Loop',
          'async def, await & asyncio.gather()',
          'Blocking Call Trap (time.sleep vs asyncio.sleep)',
          'asyncio.Semaphore(k) Concurrency Cap',
        ],
        analogy:
          '**Threads** swap cooks preemptively; **Multiprocessing** builds separate kitchens; **`asyncio`** uses ONE hyper-efficient chef who starts boiling pasta, hits `await` to hand off I/O, and immediately chops onions for Table 2!',
        explanation:
          'Choosing the right Python concurrency model starts with the **GIL (Global Interpreter Lock)**, which lets only one thread execute Python bytecode at a time. For CPU-heavy math, use **`multiprocessing`** (separate processes with separate GILs across CPU cores). For legacy blocking I/O pools, **`threading`** releases the GIL while waiting on sockets or disk. For high-concurrency networking (10,000+ sockets), **`asyncio`** runs cooperative single-threaded multitasking via `async def`, `await`, `asyncio.gather()`, and `asyncio.Semaphore(k)` for rate limiting. Never call blocking `time.sleep()` or synchronous `requests.get()` inside an `async def` coroutine — that freezes the entire Event Loop for every task!',
        snippet: `import asyncio

async def fetch(name, delay):
    await asyncio.sleep(delay)
    return f"done:{name}"

async def run_all():
    return await asyncio.gather(fetch("A", 0.01), fetch("B", 0.01))

print("Coroutine factory:", callable(run_all))`,
        examples: [
          {
            label: 'Normal: Concurrent Coroutines via asyncio.run & gather',
            code: `import asyncio

async def task(name):
    await asyncio.sleep(0.001)
    return f"ok:{name}"

async def main():
    return await asyncio.gather(task("A"), task("B"), task("C"))

print(asyncio.run(main()))`,
            expectedOutput: "['ok:A', 'ok:B', 'ok:C']",
            whyItWorks: '`asyncio.gather` schedules all three coroutines concurrently on the Event Loop and returns their results in the original argument order.',
          },
          {
            label: 'Edge/Trap: Forgetting await Returns an Unawaited Coroutine Object',
            code: `import asyncio

async def fetch_id():
    return 99

coro = fetch_id()  # Did NOT await!
print("Is coroutine?", asyncio.iscoroutine(coro))
print("Awaited result:", asyncio.run(coro))`,
            expectedOutput: 'Is coroutine? True\nAwaited result: 99',
            whyItWorks: 'Calling an `async def` function only creates a coroutine object without running its body until it is awaited or passed to `asyncio.run()`.',
          },
          {
            label: 'Real Mini-Scenario: Capping Max Concurrent Workers With Semaphore',
            code: `import asyncio

async def bounded_work():
    sem = asyncio.Semaphore(2)
    active, peak = 0, 0
    async def job():
        nonlocal active, peak
        async with sem:
            active += 1
            peak = max(peak, active)
            await asyncio.sleep(0.001)
            active -= 1
    await asyncio.gather(*(job() for _ in range(5)))
    return peak

print("Max concurrent inside semaphore:", asyncio.run(bounded_work()))`,
            expectedOutput: 'Max concurrent inside semaphore: 2',
            whyItWorks: 'Even with 5 queued tasks, `asyncio.Semaphore(2)` guarantees at most 2 coroutines enter the critical section simultaneously.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'async def / await', meaning: 'Pauses ONLY the current coroutine while Event Loop runs other tasks' },
          { symbol: 'asyncio.gather(...)', meaning: 'Schedules multiple coroutines concurrently and collects results' },
          { symbol: 'asyncio.Semaphore(k)', meaning: 'Caps max concurrent async workers cleanly (e.g., 10 HTTP calls)' },
        ],
        rememberHook: 'High-concurrency I/O -> `asyncio`; Blocking I/O -> `threading`; Heavy CPU crunch -> `multiprocessing`; never block the Event Loop!',
        checkQuestion: 'Why does `time.sleep(2)` freeze every coroutine in `asyncio` while `await asyncio.sleep(2)` does not? Ready for Topic 2?',
      },
      {
        title: '2. Descriptors (__set_name__, __get__, __set__) — Inside @property & ORMs',
        subtopics: [
          'Data Descriptor (__get__ + __set__)',
          '__set_name__(self, owner, name) Auto-Naming',
          'Class Access (inst is None) Handling',
          'Storing Values in instance.__dict__',
          'How @property, Methods & ORM Fields Work',
        ],
        analogy:
          'Writing 10 identical `@property` getters/setters repeats code; a **Descriptor** extracts validation (`BoundedInt(1, 16)`) into ONE reusable attribute guard shared across any class!',
        explanation:
          'A **Data Descriptor** is an object placed on a class attribute that defines `__get__(self, inst, owner)` and `__set__(self, inst, value)` to intercept dot access (`obj.attr`) across every instance. When Python builds `class Server: port = BoundedInt(1024, 65535)`, it automatically calls `__set_name__(self, Server, "port")` so the descriptor learns its attribute name without repeating strings. Inside `__get__`, if `inst is None` (class-level lookup like `Server.port`), return `self`! Crucially, store each instance\'s value inside `inst.__dict__` (not on `self`), otherwise all `Server` instances overwrite one shared descriptor variable! This exact protocol powers `@property`, `@classmethod`, method `self` binding, and Django/SQLAlchemy ORM columns.',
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
        examples: [
          {
            label: 'Normal: Reusable Descriptor Validating Bounds Across Instances',
            code: `class Positive:
    def __set_name__(self, owner, name): self.key = "_" + name
    def __get__(self, inst, owner):
        return self if inst is None else inst.__dict__.get(self.key, 0)
    def __set__(self, inst, val):
        if val <= 0: raise ValueError("must be > 0")
        inst.__dict__[self.key] = val

class Order:
    qty = Positive(); price = Positive()

o1, o2 = Order(), Order()
o1.qty = 3; o2.qty = 7
print("o1:", o1.qty, "| o2:", o2.qty, "| Class attr:", type(Order.qty).__name__)`,
            expectedOutput: 'o1: 3 | o2: 7 | Class attr: Positive',
            whyItWorks: 'Storing values in `inst.__dict__[self.key]` keeps `o1` and `o2` isolated, and `inst is None` returns the descriptor cleanly on `Order.qty`.',
          },
          {
            label: 'Edge/Trap: Storing Value on Descriptor self Leaks Across Instances',
            code: `class LeakyDesc:
    def __init__(self): self.val = 0
    def __get__(self, inst, owner): return self.val
    def __set__(self, inst, val): self.val = val  # BUG: shared across ALL instances!

class Box:
    x = LeakyDesc()

a, b = Box(), Box()
a.x = 10; b.x = 99
print("a.x silently overwritten:", a.x)`,
            expectedOutput: 'a.x silently overwritten: 99',
            whyItWorks: 'Because `Box.x` is a single class-level `LeakyDesc` instance, writing `self.val = val` causes `b.x = 99` to clobber `a.x`!',
          },
          {
            label: 'Real Mini-Scenario: Functions Are Non-Data Descriptors Binding self',
            code: `class Greeter:
    def hi(self, name):
        return f"Hi {name}"

g = Greeter()
# Greeter.hi.__get__(g, Greeter) produces the bound method!
bound = Greeter.hi.__get__(g, Greeter)
print("Same behavior:", bound("Asha") == g.hi("Asha"))`,
            expectedOutput: 'Same behavior: True',
            whyItWorks: 'Every Python function implements `__get__`, which automatically binds `g` as the first argument (`self`) whenever accessed via an instance.',
          },
        ],
        symbolBreakdown: [
          { symbol: '__set_name__', meaning: 'Tells descriptor its exact declared attribute name automatically' },
          { symbol: 'inst is None', meaning: 'Class-level access (Server.port) returns descriptor itself' },
          { symbol: 'inst.__dict__', meaning: 'Stores per-instance value safely without polluting shared descriptor' },
        ],
        rememberHook: 'Every `@property`, method binding (`self`), and ORM `Column()` is powered by Descriptors (`__get__`/`__set__`) storing state on `inst.__dict__`!',
        checkQuestion: 'What breaks if a Descriptor stores its value on `self` instead of `instance.__dict__`, and what should `__get__` return when `instance is None`? Ready for Topic 3?',
      },
      {
        title: '3. Metaclasses (type, __new__ vs __init__) & Class Factories',
        subtopics: [
          'Classes as Instances of type',
          'Dynamic Class Creation type(name, bases, ns)',
          'Metaclass __new__(mcs, name, bases, ns)',
          'Instance __new__(cls) vs __init__(self)',
          'When to Prefer __init_subclass__ or Class Decorators',
        ],
        analogy:
          'An instance is stamped by its **Class**; a **Class** itself (`class Foo:`) is stamped by its **Metaclass (`type`)**! Override `Meta.__new__` to inspect or auto-register plugins the moment a subclass is defined.',
        explanation:
          'In Python, classes themselves are runtime objects manufactured by the root metaclass **`type`**: writing `class Dog: pass` executes `Dog = type("Dog", (), {})` at import time! Subclassing `type` (`class PluginMeta(type):`) lets you intercept every class definition in `__new__(mcs, name, bases, namespace)` — useful for plugin auto-registries, enforcing schema contracts, or ORM model construction. On ordinary classes, remember **`__new__(cls)`** allocates and returns the new instance BEFORE **`__init__(self)`** initializes its attributes. For simpler subclass hooks, prefer `__init_subclass__` or class decorators before reaching for full Metaclasses.',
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
        examples: [
          {
            label: 'Normal: Creating a Class Dynamically With 3-Arg type()',
            code: `Point = type("Point", (), {"dims": 2, "describe": lambda self: f"{self.dims}D"})
p = Point()
print("Class of Point:", type(Point).__name__, "| Describe:", p.describe())`,
            expectedOutput: 'Class of Point: type | Describe: 2D',
            whyItWorks: 'Three-argument `type(name, bases, namespace)` is literally what Python\'s `class` statement executes under the hood.',
          },
          {
            label: 'Edge/Trap: Forgetting to Return Instance From __new__ Returns None',
            code: `class BrokenNew:
    def __new__(cls):
        _ = super().__new__(cls)
        # Forgot 'return obj' -> returns None, so __init__ NEVER runs!
    def __init__(self):
        print("Init ran!")

obj = BrokenNew()
print("Result:", obj)`,
            expectedOutput: 'Result: None',
            whyItWorks: 'Python only invokes `__init__(self)` if `__new__(cls)` returns an instance of `cls`; omitting `return` yields `None`.',
          },
          {
            label: 'Real Mini-Scenario: Enforcing Required Method via Metaclass',
            code: `class EnforceRunMeta(type):
    def __new__(mcs, name, bases, ns):
        if bases and "run" not in ns:
            raise TypeError(f"{name} must implement run()")
        return super().__new__(mcs, name, bases, ns)

class BaseTask(metaclass=EnforceRunMeta):
    pass

try:
    class BadTask(BaseTask): pass
except TypeError as err:
    print("Blocked at class definition:", err)`,
            expectedOutput: 'Blocked at class definition: BadTask must implement run()',
            whyItWorks: '`EnforceRunMeta.__new__` validates concrete subclasses immediately at class definition time before any instance is ever created.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'type(name, bases, dict)', meaning: 'Built-in root metaclass constructing EVERY class in Python' },
          { symbol: '__new__ vs __init__', meaning: '__new__ allocates & returns the object; __init__ mutates/initializes it' },
          { symbol: 'Auto-Registry Meta', meaning: 'Collects concrete subclasses automatically at class-definition time' },
        ],
        rememberHook: 'Always prefer class decorators or `__init_subclass__` for simple hooks; use **Metaclasses** when enforcing full class hierarchies!',
        checkQuestion: 'What is the difference between `__new__` and `__init__`, and what happens if `__new__` forgets to return the new instance? Ready for Topic 4?',
      },
      {
        title: '4. CPython Memory (Refcount + gc), dis Bytecode & unittest.mock',
        subtopics: [
          'CPython Reference Counting & sys.getrefcount',
          'Reference Cycles & Generational gc',
          'dis.dis(fn) PVM Bytecode Inspection',
          'unittest.mock.MagicMock & @patch',
          'Modern Packaging (pyproject.toml / uv)',
        ],
        analogy:
          'Reference counting frees `a = [1]; a = None` the exact millisecond refcount hits `0`, while generational **`gc`** sweeps circular islands (`a.next = a`)! And **`unittest.mock`** swaps real credit-card APIs with fast fake doubles during tests.',
        explanation:
          'CPython manages memory in two layers. Primary **Reference Counting** immediately deallocates an object the instant its count hits `0` (inspect via `sys.getrefcount(obj)`, noting that passing `obj` as an argument adds `+1` temporary reference!). Because reference counting cannot reclaim circular **reference cycles** (`a.other = b; b.other = a`), Python runs a generational cyclic **Garbage Collector (`gc`)** across generations 0, 1, and 2. You can inspect any function\'s PVM stack instructions with **`dis.dis(fn)`**. In automated tests (`pytest` or `unittest`), isolate external APIs and databases using **`unittest.mock.MagicMock`** or **`@patch`**, and manage modern dependencies via `pyproject.toml` and `uv`.',
        snippet: `import dis, gc
from unittest.mock import MagicMock

def add(a, b):
    return a + b

mock_api = MagicMock(return_value={"status": "ok"})
print("Mock:", mock_api("/pay"), "| GC thresholds:", gc.get_threshold())`,
        examples: [
          {
            label: 'Normal: Inspecting Refcount (+1 Temp Arg) & dis Bytecode',
            code: `import dis, sys

obj = [1, 2, 3]
print("Refcount (1 var + 1 arg):", sys.getrefcount(obj))
def double(x): return x * 2
ops = [ins.opname for ins in dis.get_instructions(double)]
print("Opcodes:", ops[:3])`,
            expectedOutput: "Refcount (1 var + 1 arg): 2\nOpcodes: ['RESUME', 'LOAD_FAST_BORROW', 'LOAD_CONST']",
            whyItWorks: '`obj` has 1 reference in the local frame plus 1 temporary reference inside `getrefcount(obj)`, and `dis.get_instructions` exposes the PVM opcodes.',
          },
          {
            label: 'Edge/Trap: Reference Cycle Needs gc.collect() to Reclaim',
            code: `import gc, weakref

class Node:
    pass

a, b = Node(), Node()
a.peer, b.peer = b, a          # Cycle! Refcounts stay > 0!
ref = weakref.ref(a)
del a, b
print("Before gc.collect:", ref() is not None)
gc.collect()
print("After gc.collect :", ref() is not None)`,
            expectedOutput: 'Before gc.collect: True\nAfter gc.collect : False',
            whyItWorks: 'Even after `del a, b`, each `Node` holds a reference to the other (`refcount == 1`), so only `gc.collect()` detects the unreachable cycle and frees both.',
          },
          {
            label: 'Real Mini-Scenario: Mocking External Payment Gateway in Tests',
            code: `from unittest.mock import MagicMock

def process_order(gateway, amt):
    res = gateway.charge(amt)
    return res["ok"]

fake_gw = MagicMock()
fake_gw.charge.return_value = {"ok": True}
print("Paid:", process_order(fake_gw, 499))
fake_gw.charge.assert_called_once_with(499)`,
            expectedOutput: 'Paid: True',
            whyItWorks: '`MagicMock` stubs `.charge(499)` without hitting a real network API, and `.assert_called_once_with(499)` verifies the exact outgoing call argument.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'sys.getrefcount', meaning: 'Returns live CPython ref count (+1 from argument pass itself!)' },
          { symbol: 'gc module', meaning: 'Generational cycle detector breaking circular object graphs' },
          { symbol: 'dis.dis(fn)', meaning: 'Prints Python Virtual Machine stack bytecode instructions' },
          { symbol: 'MagicMock / @patch', meaning: 'Replaces external I/O dependencies cleanly in unit tests' },
        ],
        rememberHook: 'Refcount frees non-cyclic objects immediately; `gc` breaks **reference cycles** (`a <-> b`); `mock` isolates tests from real network/DB!',
        checkQuestion: 'Why does `sys.getrefcount(x)` report at least `2`, and what kind of objects require `gc` instead of pure reference counting? Ready for Memory Trace & Lab 54?',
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
