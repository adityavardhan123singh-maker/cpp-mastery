import type { LessonData } from '../../types/curriculum';

export const PYTHON_COMPLETE_TRACK9_LESSONS: LessonData[] = [
  {
    id: 'ch-32',
    chapterNumber: 9,
    trackId: 9,
    language: 'python',
    title: 'Functions, *args/**kwargs, Scope (LEGB) & Generators',
    subtitle: 'Default arg trap, variable unpacking, LEGB scope, dict/set comprehensions & yield generators',
    mentalModel:
      'Think of `*args` as a suitcase that zips extra positional values into a tuple, `**kwargs` as a labeled filing folder packing `key=val` into a dict, and `yield` as a bookmark that pauses a function and hands you one item at a time without filling RAM.',
    keyTakeaways: [
      'NEVER use a mutable object (`[]` or `{}`) as a default parameter (`def add(x, lst=[])`) — Python creates that default object ONCE at `def` time and shares it across every call! Always default to `None`.',
      '`*args` collects extra positional arguments into a `tuple`; `**kwargs` collects extra keyword arguments into a `dict`. The same `*` and `**` also unpack collections when calling a function.',
      'Python resolves names using **LEGB**: **L**ocal -> **E**nclosing -> **G**lobal -> **B**uilt-in. Use `global` to rebind a module global or `nonlocal` to rebind an enclosing closure variable.',
      'Dict `{k: v for ...}` and Set `{x for ...}` comprehensions build collections in one pass; generator functions using `yield` compute items lazily in `O(1)` memory.',
    ],
    conceptSteps: [
      {
        title: '1. Positional, Keyword, Default Args & The Mutable Default Trap',
        analogy:
          'Using `lst=[]` as a default parameter is like reusing the same shopping cart across different customers because it was built when the store opened!',
        explanation:
          'Default values are evaluated **once** when Python executes `def`, NOT on each function call. If a default is a mutable list/dict, every call that omits it keeps mutating the exact same shared object! Fix it cleanly with `lst=None` and `if lst is None: lst = []`. Also remember positional arguments must always come before keyword arguments (`fn(1, b=2)` is valid; `fn(a=1, 2)` is a `SyntaxError`).',
        snippet: `def add_item_buggy(val, bucket=[]):   # Trap! Shared across calls
    bucket.append(val)
    return bucket

def add_item_safe(val, bucket=None):  # Classic safe Python idiom
    if bucket is None:
        bucket = []
    bucket.append(val)
    return bucket

print(add_item_safe(10))              # [10]
print(add_item_safe(20))              # [20]`,
        symbolBreakdown: [
          { symbol: 'bucket=None', meaning: 'Safe placeholder replaced inside body with a fresh `[]`' },
          { symbol: 'pos before kw', meaning: 'Positional args must precede `name=val` keyword args' },
        ],
        rememberHook: 'Never put `=[]` or `={}` in a `def` signature — write `=None` and initialize inside the function!',
      },
      {
        title: '2. *args, **kwargs Packing & Unpacking',
        analogy:
          '`*` scoops loose positional items into one tuple; `**` scoops loose `key=value` pairs into one dictionary — and on a function call, `*`/`**` pour them back out!',
        explanation:
          'Standard parameter order is `(pos, *args, kw_only=..., **kwargs)`. Inside the function, `args` is a `tuple` and `kwargs` is a `dict`. When *calling* a function, prefixing a list/tuple with `*` unpacks its items positionally, and prefixing a dict with `**` unpacks keys as keyword arguments.',
        snippet: `def report(title, *scores, **meta):
    avg = sum(scores) / len(scores) if scores else 0
    return f"{title}: avg={avg:.1f}, meta={sorted(meta.items())}"

print(report("Quiz", 80, 90, 100, term=1, curve=True))

vals = [10, 20]
cfg = {"sep": " | ", "end": "!\\n"}
print(*vals, **cfg)                   # 10 | 20!`,
        symbolBreakdown: [
          { symbol: '*args', meaning: 'Collects 0+ extra positional args into a tuple' },
          { symbol: '**kwargs', meaning: 'Collects 0+ extra keyword args into a dict' },
          { symbol: 'fn(*seq, **d)', meaning: 'Unpacks sequence and dict right into call arguments' },
        ],
        rememberHook: '`*args` = tuple of extras; `**kwargs` = dict of named extras; parameter order is `(normal, *args, **kwargs)`.',
      },
      {
        title: '3. LEGB Scope Rule (Local, Enclosing, Global, Built-in) & Modules',
        analogy:
          'Finding a variable is like looking for scissors: check your desk (**L**ocal), nearby room (**E**nclosing), house (**G**lobal), then hardware store (**B**uilt-in).',
        explanation:
          'Assigning `x = ...` inside a function creates a new Local variable by default. Trying `x += 1` inside a function when `x` only exists outside raises **`UnboundLocalError`** because Python marks `x` as local for the whole body! Use `nonlocal x` for enclosing functions or `global x` for module-level bindings. In multi-file scripts, guard runnable code with `if __name__ == "__main__":` so importing the module does not accidentally run tests.',
        snippet: `count = 0

def outer():
    step = 2
    def inner():
        nonlocal step                 # Rebinds outer's variable
        global count                  # Rebinds module-level variable
        step += 1
        count += step
    inner()
    return step

print(outer(), count)                 # 3 3

if __name__ == "__main__":
    print("Running directly as script")`,
        symbolBreakdown: [
          { symbol: 'LEGB', meaning: 'Lookup order: Local -> Enclosing -> Global -> Built-in' },
          { symbol: 'nonlocal', meaning: 'Allows modifying a variable in the nearest enclosing function' },
          { symbol: '__name__ == "__main__"', meaning: 'True only when file is run directly, False when imported' },
        ],
        rememberHook: 'Rebinding outer state without `global`/`nonlocal` triggers `UnboundLocalError` on `x += 1`!',
      },
      {
        title: '4. Dict/Set Comprehensions & Lazy Generators (yield)',
        analogy:
          'A list comprehension bakes all 1,000,000 cookies at once into RAM; a generator (`yield`) bakes one cookie whenever `next()` asks for it!',
        explanation:
          'Build dicts `{w: len(w) for w in words}` and unique sets `{x % 3 for x in nums}` cleanly (watch out: `{}` creates an empty `dict`, NOT an empty `set()`!). Replacing `return` with **`yield`** turns a function into a **Generator**: each iteration suspends at `yield` and resumes cleanly on the next step — using `O(1)` RAM even for infinite sequences. Parentheses `(x*x for x in range(n))` create lazy generator expressions.',
        snippet: `words = ["py", "cpp", "py"]
lengths = {w: len(w) for w in words}  # {'py': 2, 'cpp': 3}
unique_lens = {len(w) for w in words} # {2, 3}

def fib_gen(limit):
    a, b = 0, 1
    for _ in range(limit):
        yield a                       # Pauses here, resumes next()
        a, b = b, a + b

print(list(fib_gen(6)))               # [0, 1, 1, 2, 3, 5]`,
        symbolBreakdown: [
          { symbol: '{k: v for ...}', meaning: 'Dictionary comprehension' },
          { symbol: 'yield val', meaning: 'Emits next value lazily and suspends stack frame' },
          { symbol: '(x for x in it)', meaning: 'Lazy generator expression (single-pass iterator)' },
        ],
        rememberHook: '`[...]` builds a whole list in RAM; `yield` / `(...)` produces one element at a time on demand!',
      },
    ],
    memoryHooks: [
      { question: 'Why is `def append_to(x, a=[]):` dangerous in Python?', answer: 'Default arguments are created ONCE when `def` executes, so every call without `a` mutates the exact same shared list.' },
      { question: 'What does `LEGB` stand for?', answer: 'Local -> Enclosing -> Global -> Built-in name resolution order.' },
      { question: 'What happens if you exhaust a generator and loop over it a second time?', answer: 'It yields nothing (`[]`) because generators are single-pass iterators.' },
    ],
    predictBeforeRun: {
      prompt: 'What does this function output due to the mutable default parameter trap?',
      brokenCode: `def push(val, box=[]):
    box.append(val)
    return box

print(push(1))
print(push(2))`,
      fixedCode: `def push(val, box=None):
    if box is None: box = []`,
      options: ['[1] then [2]', '[1] then [1, 2]', 'TypeError', '[] then []'],
      correctIndex: 1,
      explanation: 'The default list `box=[]` is allocated once at function definition time, so `push(2)` appends onto the SAME `[1]` list, printing `[1, 2]`!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 3,
        caption: 'Packing `*args` / `**kwargs`: `report("Quiz", 80, 90, term=1)` binds `title="Quiz"`, tuple `scores=(80, 90)`, dict `meta={"term": 1}`.',
        codeExcerpt: 'def report(title, *scores, **meta):',
        cells: [
          { id: 'ar', name: 'scores (*args)', type: 'tuple', value: '(80, 90)', address: '0xE100', region: 'heap', note: 'Immutable tuple' },
          { id: 'kw', name: 'meta (**kwargs)', type: 'dict', value: "{'term': 1}", address: '0xE140', region: 'heap', note: 'Keyword dict' },
        ],
      },
      {
        step: 2,
        line: 7,
        caption: 'Suspended Generator Frame: `yield a` freezes local variables `(a=3, b=5)` in heap frame memory between `next()` calls.',
        codeExcerpt: 'yield a  # suspended at frame offset',
        cells: [
          { id: 'gf', name: 'fib_gen frame', type: 'generator', value: 'a=3, b=5 (SUSPENDED)', address: '0xE200', region: 'heap', note: 'O(1) RAM lazy state' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to safely avoid the mutable default argument trap and unpack `*args`:',
      lines: [
        'def collect(prefix, *items, out=None):',
        '    if out is None:',
        '        out = []',
        '    out.extend(f"{prefix}:{x}" for x in items)',
        '    return out',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Signature with out=None -> guard out is None -> create fresh list -> extend -> return.',
    },
    challenge: {
      title: 'Python Lab 9: Safe *args/**kwargs, Generator & Comprehension Engine',
      prompt:
        'Implement cleanly:\n1. Write `summarize(label, *nums, **opts)` using `*args` and `**opts`: read optional `scale=opts.get("scale", 1)` and `threshold=opts.get("threshold", 0)`. Keep numbers `>= threshold`, multiply each by `scale`, and return `(label, sum_of_scaled)`.\n2. Write a **generator function** `even_squares(limit)` that `yield`s `i * i` for even `i` from `0` up to `limit` inclusive (`0 <= i <= limit`).\nRead Line 1: `label` and `scale` and `threshold` (space-separated), Line 2: space-separated integers `nums`, Line 3: integer `limit`. Print:\n- Line 1: `"{label}:{total}"`\n- Line 2: dict comprehension `{v: v * v for v in nums}` sorted by key as list of `(k, v*v)` tuples (or `[]` if empty)\n- Line 3: `list(even_squares(limit))`',
      starterFiles: {
        'main.py': `header = input().split()
label, scale, threshold = header[0], int(header[1]), int(header[2])
raw = input().strip()
nums = list(map(int, raw.split())) if raw else []
limit = int(input())

def summarize(lbl, *args, **kwargs):
    # TODO: unpack scale & threshold from kwargs, filter >= threshold, scale & sum
    pass

def even_squares(lim):
    # TODO: yield i * i for even i in 0..lim inclusive
    pass

# TODO: print required 3 lines
`,
      },
      solutionCode: `header = input().split()
label, scale, threshold = header[0], int(header[1]), int(header[2])
raw = input().strip()
nums = list(map(int, raw.split())) if raw else []
limit = int(input())

def summarize(lbl, *args, **kwargs):
    sc = kwargs.get("scale", 1)
    th = kwargs.get("threshold", 0)
    total = sum(x * sc for x in args if x >= th)
    return f"{lbl}:{total}"

def even_squares(lim):
    for i in range(0, lim + 1, 2):
        yield i * i

print(summarize(label, *nums, scale=scale, threshold=threshold))
sq_map = {v: v * v for v in nums}
print(sorted(sq_map.items()))
print(list(even_squares(limit)))
`,
      testCases: [
        {
          id: 'tc-32-1',
          tier: 'basic',
          label: 'Args/kwargs unpacking + dict comp + generator limit=6',
          stdin: 'BatchA 2 5\n3 5 8 5\n6\n',
          expectedStdout: 'BatchA:36\n[(3, 9), (5, 25), (8, 64)]\n[0, 4, 16, 36]',
        },
        {
          id: 'tc-32-2',
          tier: 'edge',
          label: 'Empty nums + limit=0 generator',
          stdin: 'Empty 3 10\n\n0\n',
          expectedStdout: 'Empty:0\n[]\n[0]',
        },
        {
          id: 'tc-32-3',
          tier: 'stress',
          label: 'Negative threshold + duplicate keys deduped in dict comp',
          stdin: 'Neg 1 -2\n-3 -2 0 4 -2\n3\n',
          expectedStdout: 'Neg:0\n[(-3, 9), (-2, 4), (0, 0), (4, 16)]\n[0, 4]',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot *args, Mutable Default & Scope Bugs',
      context: 'Select ALL buggy lines in this module.',
      lines: [
        'total = 0',
        'def record(val, cache={}):',
        '    cache[val] = True',
        '    total += 1',
        '    return cache',
        'def bad_order(a=1, *args, b):',
      ],
      acceptedLines: [1, 3],
      explanation:
        'Line 2 uses a mutable default dict `cache={}` shared across all calls (`cache=None` fixes it); Line 4 executes `total += 1` without `global total`, raising `UnboundLocalError`! (Note: `a=1, *args, b` is actually valid keyword-only `b` after `*args` in Python 3!)',
      fixSnippet: `def record(val, cache=None):
    global total
    if cache is None: cache = {}
    cache[val] = True
    total += 1`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain the mutable default argument trap, how `*args`/`**kwargs` work in both signatures and calls, and why `yield` saves memory over returning a full list.',
      rubricKeywords: ['none', 'tuple', 'dict', 'legb', 'yield', 'lazy'],
      sampleChecklist: [
        'Default args evaluate once at def-time; mutable defaults leak state across calls unless replaced with None.',
        '*args packs extra positional args into a tuple; **kwargs packs keyword args into a dict.',
        'Generators yield one value at a time and suspend local state in O(1) memory.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Classic Python Interview Question: Trace what `def f(x, acc=[]): acc.append(x); return acc` returns across 3 separate calls (`[1]`, `[1, 2]`, `[1, 2, 3]`).',
        'Note `a, *mid, b = [1, 2, 3, 4]` extended iterable unpacking puts `[2, 3]` into `mid` cleanly!',
      ],
      underTheHood: [
        'Inspect a function\'s pre-evaluated default tuple anytime via `fn.__defaults__` — you can literally watch the mutable list grow inside `__defaults__`!',
      ],
    },
  },
  {
    id: 'ch-33',
    chapterNumber: 10,
    trackId: 9,
    language: 'python',
    title: 'Python OOP: Classes, Inheritance, super() & Dunders',
    subtitle: 'class/__init__/self, class vs instance attrs, MRO & super(), @property & __str__/__add__',
    mentalModel:
      'Think of `self` as Python making C++\'s hidden `this->` pointer completely explicit as Parameter #1, `__init__` as the constructor initializing attributes on that object, and dunder methods (`__add__`, `__str__`) as hooks that let your custom objects work seamlessly with `+`, `len()`, and `print()`!',
    keyTakeaways: [
      '`__init__(self, ...)` initializes attributes stored on `self` (instance variables). Variables declared directly inside `class:` without `self.` are Class Attributes shared across EVERY instance!',
      'Inheritance uses `class Child(Parent):` and calls `super().__init__(...)` cleanly without hardcoding `Parent` (critical for cooperative multiple inheritance & MRO visible via `Class.mro()`).',
      'Encapsulation & Decorators: single underscore `_attr` is convention-protected; double `__attr` triggers name-mangling (`_Class__attr`); `@property` gives clean getter/setter validation; `@classmethod` receives `cls`; `@staticmethod` receives neither.',
      'Dunder (double-underscore) methods power operator overloading & protocols: `__str__` (`print`/`str`), `__repr__` (debug), `__len__` (`len`), `__eq__` (`==`), `__lt__` (`<` / `sort()`), and `__add__` (`+`).',
    ],
    conceptSteps: [
      {
        title: '1. class, self, __init__ & Class vs Instance Attributes',
        analogy:
          'Instance attributes (`self.name`) are a student’s own backpack; Class attributes (`school = "Academy"`) are the shared chalkboard bolted to the classroom wall!',
        explanation:
          'In Python, `class Foo:` automatically passes the instance object as the first argument (`self`) to every normal method. Store per-object data on `self.x`. Putting a mutable list like `tags = []` at class level makes EVERY object share the exact same list! Assign immutable counters/constants at class level (`count = 0`), and keep mutable state inside `def __init__(self): self.tags = []`.',
        snippet: `class Student:
    school = "Academy"                # Class attribute shared by all

    def __init__(self, name, marks):
        self.name = name              # Instance attribute
        self.marks = list(marks)      # Safe fresh list per object

s1 = Student("Asha", [90, 95])
s2 = Student("Ravi", [85])
print(s1.school, s1.name, s2.marks)   # Academy Asha [85]`,
        symbolBreakdown: [
          { symbol: 'self', meaning: 'Explicit reference to the current object instance (like C++ this)' },
          { symbol: '__init__', meaning: 'Initializer executed automatically after object creation' },
          { symbol: 'Class attr', meaning: 'Shared on class namespace unless shadowed by self.attr' },
        ],
        rememberHook: 'Put mutable lists inside `self.` in `__init__`; class-level `items = []` is shared across ALL instances!',
      },
      {
        title: '2. Inheritance, super(), Polymorphism & MRO',
        analogy:
          '`super()` follows Python’s Method Resolution Order (`C3` linearization) so diamond inheritance calls every parent `__init__` exactly once automatically — no manual `virtual public` needed!',
        explanation:
          'Inherit via `class Derived(Base):`, override methods cleanly, and delegate parent initialization using **`super().__init__(...)`** (zero `self` argument passed to `super()`!). Python supports Multiple Inheritance (`class Hybrid(A, B):`) using C3 **MRO** (`Hybrid.mro()`), preventing diamond double-calls. Polymorphism follows **Duck Typing**: "If it has `.area()`, it works," no shared abstract interface strictly required (though `abc.ABC` + `@abstractmethod` enforces it when wanted).',
        snippet: `class Account:
    def __init__(self, owner, bal=0):
        self.owner = owner
        self._bal = bal               # Protected convention

    def info(self):
        return f"{self.owner}:{self._bal}"

class Savings(Account):
    def __init__(self, owner, bal, rate):
        super().__init__(owner, bal)  # Clean parent setup via super()
        self.rate = rate

    def info(self):                   # Method override
        return f"{super().info()}@{self.rate}%"`,
        symbolBreakdown: [
          { symbol: 'super().fn()', meaning: 'Delegates to next class in Method Resolution Order (MRO)' },
          { symbol: 'Cls.mro()', meaning: 'Inspects exact inheritance lookup chain' },
          { symbol: 'Duck Typing', meaning: 'Calls methods dynamically based on behavior, not strict base type' },
        ],
        rememberHook: 'Use `super().__init__(...)` without `self`, and override parent methods cleanly with runtime polymorphism!',
      },
      {
        title: '3. @property, @classmethod, @staticmethod & Name Mangling',
        analogy:
          '`@property` lets external code read/write `obj.age = -5` like a plain variable while secretly running a validation gatekeeper behind the scenes!',
        explanation:
          'Decorators supercharge methods cleanly: **`@property`** turns `obj.balance` into a getter (paired with `@balance.setter` to reject negatives!). **`@classmethod`** takes **`cls`** and serves as an alternative constructor (`Student.from_csv(...)`). **`@staticmethod`** takes neither `self` nor `cls` (helper bundled on class namespace). Leading single underscore `_x` signals "internal/protected", whereas double underscore `__pin` mangles the attribute to `_Class__pin` to prevent accidental subclass clashes.',
        snippet: `class User:
    def __init__(self, age, pin):
        self.age = age                # Invokes @age.setter below!
        self.__pin = pin              # Mangled to _User__pin

    @property
    def age(self):
        return self._age

    @age.setter
    def age(self, val):
        if val < 0: raise ValueError("Negative age")
        self._age = val

    @classmethod
    def guest(cls): return cls(18, "0000")`,
        symbolBreakdown: [
          { symbol: '@property', meaning: 'Makes a method readable like an attribute (`u.age`)' },
          { symbol: '@classmethod', meaning: 'Factory receiving `cls` instead of `self` (subclass-friendly)' },
          { symbol: '__pin', meaning: 'Name-mangled to `_User__pin` to prevent accidental override' },
        ],
        rememberHook: '`@property` = validated attribute access; `@classmethod` gets `cls`; `@staticmethod` gets neither!',
      },
      {
        title: '4. Magic / Dunder Methods (__str__, __add__, __lt__, __len__)',
        analogy:
          'Instead of writing `v1.add(v2)` or `.show()`, dunder methods teach built-in operators (`+`, `<`, `==`, `len()`, `print()`) how to talk to your custom class!',
        explanation:
          'Every Python built-in maps to a double-underscore ("dunder") hook: **`__str__`** formats friendly text for `print(obj)`, **`__repr__`** gives unambiguous developer representation, **`__len__`** powers `len(obj)`, **`__eq__`** powers `==`, **`__lt__`** powers `<` and `sorted()`, and **`__add__`** powers `a + b` (returning a new immutable object rather than mutating `self`).',
        snippet: `class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __lt__(self, other):
        return (self.x**2 + self.y**2) < (other.x**2 + other.y**2)

    def __str__(self):
        return f"({self.x}, {self.y})"

print(Vector(1, 2) + Vector(3, 4))   # (4, 6)`,
        symbolBreakdown: [
          { symbol: '__str__ / __repr__', meaning: 'String formatting (`print` vs debug/containers)' },
          { symbol: '__add__(self, other)', meaning: 'Implements `+` operator cleanly returning new object' },
          { symbol: '__lt__(self, other)', meaning: 'Implements `<` and enables `sorted(list_of_objs)`' },
        ],
        rememberHook: 'Compare C++ `operator+` with Python `__add__`, `operator<` with `__lt__`, and `<<` with `__str__`!',
      },
    ],
    memoryHooks: [
      { question: 'What is the difference between `self.items = []` in `__init__` vs `items = []` on `class Foo:`?', answer: '`self.items` creates a separate list per object; class-level `items = []` is shared by every instance of `Foo`.' },
      { question: 'Compare `@classmethod` vs `@staticmethod`:', answer: '`@classmethod` receives `cls` as first arg (can construct subclass instances cleanly); `@staticmethod` receives no implicit `self`/`cls`.' },
      { question: 'How does Python handle C++ operator overloading (`+`, `<`, `==`) and streaming (`<<`)?', answer: 'Via dunder methods: `__add__`, `__lt__`, `__eq__`, and `__str__` / `__repr__`.' },
    ],
    predictBeforeRun: {
      prompt: 'What gets printed by this Python OOP snippet with a class-level mutable attribute?',
      brokenCode: `class Bag:
    items = []
    def add(self, x):
        self.items.append(x)

a, b = Bag(), Bag()
a.add("pen")
print(b.items)`,
      fixedCode: `def __init__(self):
    self.items = []`,
      options: ['[]', "['pen']", 'AttributeError', 'None'],
      correctIndex: 1,
      explanation: 'Because `items = []` was defined directly under `class Bag:` instead of inside `__init__` on `self`, `a` and `b` share the exact same list! Calling `a.add("pen")` makes `b.items` equal `["pen"]`.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 4,
        caption: '`Savings("Asha", 100, 5)` invokes `super().__init__` -> stores `owner`, `_bal` inside instance `__dict__`, while `school` stays on class.',
        codeExcerpt: 'super().__init__(owner, bal)',
        cells: [
          { id: 'inst', name: 's1.__dict__', type: 'Savings', value: "{owner:'Asha', _bal:100, rate:5}", address: '0xF100', region: 'heap', note: 'Per-instance dict' },
          { id: 'mro', name: 'Savings.mro()', type: 'list[type]', value: '[Savings, Account, object]', address: '0xF140', region: 'static', note: 'Lookup chain' },
        ],
      },
      {
        step: 2,
        line: 9,
        caption: '`v1 + v2` dispatches to `v1.__add__(v2)`, allocating a fresh `Vector(4, 6)` without mutating operands.',
        codeExcerpt: 'Vector(1, 2) + Vector(3, 4) -> (4, 6)',
        cells: [
          { id: 'v3', name: 'v1 + v2', type: 'Vector', value: 'x=4, y=6', address: '0xF200', region: 'heap', note: 'Returned by __add__' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to create a `Child` class calling `super().__init__` and overriding `__str__`:',
      lines: [
        'class Person:',
        '    def __init__(self, name): self.name = name',
        'class Student(Person):',
        '    def __init__(self, name, gpa):',
        '        super().__init__(name); self.gpa = gpa',
        '    def __str__(self): return f"{self.name}:{self.gpa}"',
      ],
      correctOrder: [0, 1, 2, 3, 4, 5],
      hint: 'Define Person -> inherit Student(Person) -> call super().__init__(name) -> implement __str__.',
    },
    challenge: {
      title: 'Python Lab 10: OOP Shape Hierarchy, @property & Dunder Sorting',
      prompt:
        'Build an OOP hierarchy in Python 3:\n1. Base `Shape` with `name` and `@property def name(self):`; raises `ValueError("Empty")` if empty string.\n2. Subclass `Rectangle(Shape)` calling `super().__init__(name)` with `w, h`; implement `area()` (`w * h`), `__add__(other)` returning `Rectangle(f"{self.name}+{other.name}", self.w + other.w, self.h + other.h)`, `__lt__(other)` comparing `area()`, and `__str__` returning `"{name}:{area}"`.\nRead `n` rectangles (`name w h` per line). Print:\n- Line 1: `sorted` rectangles joined by `", "` (ordered by `area()` via `__lt__`)\n- Line 2: sum of the first and last original input rectangles using `rects[0] + rects[-1]` (`__str__`)',
      starterFiles: {
        'main.py': `class Shape:
    def __init__(self, name):
        self.name = name
    # TODO: @property name + setter rejecting empty names

class Rectangle(Shape):
    def __init__(self, name, w, h):
        # TODO: call super().__init__(name), set w, h
        pass
    def area(self):
        return 0
    # TODO: __add__, __lt__, __str__

n = int(input())
rects = []
for _ in range(n):
    nm, ws, hs = input().split()
    rects.append(Rectangle(nm, int(ws), int(hs)))

# TODO: print sorted joined by ", " and str(rects[0] + rects[-1])
`,
      },
      solutionCode: `class Shape:
    def __init__(self, name):
        self.name = name

    @property
    def name(self):
        return self._name

    @name.setter
    def name(self, val):
        if not val:
            raise ValueError("Empty")
        self._name = val

class Rectangle(Shape):
    def __init__(self, name, w, h):
        super().__init__(name)
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h

    def __add__(self, other):
        return Rectangle(f"{self.name}+{other.name}", self.w + other.w, self.h + other.h)

    def __lt__(self, other):
        return self.area() < other.area()

    def __str__(self):
        return f"{self.name}:{self.area()}"

n = int(input())
rects = []
for _ in range(n):
    nm, ws, hs = input().split()
    rects.append(Rectangle(nm, int(ws), int(hs)))

print(", ".join(str(r) for r in sorted(rects)))
print(rects[0] + rects[-1])
`,
      testCases: [
        {
          id: 'tc-33-1',
          tier: 'basic',
          label: '3 rectangles sorted by area + __add__ combine first and last',
          stdin: '3\nR1 3 4\nR2 2 2\nR3 5 2\n',
          expectedStdout: 'R2:4, R3:10, R1:12\nR1+R3:48',
        },
        {
          id: 'tc-33-2',
          tier: 'edge',
          label: 'Single rectangle (rects[0] + rects[-1] doubles dims -> 4x area)',
          stdin: '1\nBox 4 5\n',
          expectedStdout: 'Box:20\nBox+Box:80',
        },
        {
          id: 'tc-33-3',
          tier: 'stress',
          label: 'Already sorted + zero width',
          stdin: '3\nZ 0 9\nA 2 3\nB 4 5\n',
          expectedStdout: 'Z:0, A:6, B:20\nZ+B:56',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot Python OOP & super() Mistakes',
      context: 'Select ALL buggy lines in this Python OOP script.',
      lines: [
        'class Base:',
        '    def __init__(self, x): self.x = x',
        'class Sub(Base):',
        '    def __init__(self, x, y):',
        '        super().__init__(self, x)',
        '    def show():',
        '        print(self.x)',
      ],
      acceptedLines: [4, 5],
      explanation:
        'Line 5 passes `self` manually to `super().__init__(self, x)` (`super()` already binds `self`, causing `TypeError` — write `super().__init__(x)`); Line 6 omits `self` from `def show(self):` so `self.x` fails (`NameError`/`TypeError`).',
      fixSnippet: `super().__init__(x)
def show(self):
    print(self.x)`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain `self`, class vs instance attributes, `super()` + MRO, and how dunder methods (`__str__`, `__add__`, `__lt__`) integrate custom classes with Python syntax.',
      rubricKeywords: ['self', 'class attribute', 'super', 'mro', 'property', 'dunder'],
      sampleChecklist: [
        'self refers to the specific object instance; class attributes are shared across instances.',
        'super() delegates cooperatively along Class.mro() without passing self explicitly.',
        'Dunder hooks map Python operators/builtins (+, <, str, len) directly onto custom methods.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Python OOP Interview Classic: Compare `__str__` (human-readable `print`) vs `__repr__` (unambiguous developer string shown inside lists) and `@staticmethod` vs `@classmethod`.',
      ],
      underTheHood: [
        'Every `obj.method(x)` call in Python is literally syntactic sugar for `Class.method(obj, x)` — and `Class.mro()` computes C3 linearization.',
      ],
    },
  },
  {
    id: 'ch-34',
    chapterNumber: 11,
    trackId: 9,
    language: 'python',
    title: 'File I/O (TXT/CSV/JSON), Exceptions & Regex (re)',
    subtitle: 'with open() context managers, json/csv parsing, try/except/else/finally, custom errors & re patterns',
    mentalModel:
      'Think of `with open(...)` as an automatic door closer (even if an exception crashes mid-read, the file always closes!), `try/except/else/finally` as a 4-stage safety net, and `re` regex as an intelligent find-and-replace wildcard scanner.',
    keyTakeaways: [
      'Always open files with `with open(path, mode, encoding="utf-8") as f:` — the context manager closes `f` automatically even when an error occurs. File modes: `"r"` read, `"w"` overwrite/truncate, `"a"` append, `"x"` exclusive create.',
      '`json.loads(text)` / `json.dumps(obj)` converts JSON <-> Python dict/list; `csv.DictReader` reads comma-separated columns cleanly by header name (handling quoted commas!).',
      'Full exception block: `try:` (risky code) -> `except SomeError as e:` (specific before broad `Exception`!) -> `else:` (runs ONLY if zero exceptions!) -> `finally:` (ALWAYS runs cleanup). Subclass `Exception` for custom errors.',
      'Regex (`import re`): `re.search()` finds first match anywhere, `re.match()` anchors at index 0, `re.findall()` extracts all non-overlapping matches, `re.sub()` replaces matches. Use raw strings `r"..."` (`r"\\d+"`, `r"[A-Za-z_]+"`)!',
    ],
    conceptSteps: [
      {
        title: '1. File Handling with Context Managers (with open), CSV & JSON',
        analogy:
          'Calling `f = open(...)` and forgetting `f.close()` leaves OS locks dangling; `with open(...) as f:` acts like a spring-loaded door that shuts automatically on exit.',
        explanation:
          'In Python, **`with open("data.txt", "r", encoding="utf-8") as f:`** handles `__enter__` and `__exit__` so files never leak. Never write `.split(",")` blindly on real CSV files — `"Smith, John",95` breaks naive splits! Use `csv.reader` or `csv.DictReader`. For structured API payloads and configs, **`json.loads(s)`** parses JSON strings into dicts/lists and **`json.dumps(obj)`** serializes back cleanly.',
        snippet: `import json, csv, io

# Context manager file write + read:
# with open("notes.txt", "w", encoding="utf-8") as f:
#     f.write("Hello\\n")

raw_json = '{"name": "Asha", "scores": [90, 95]}'
data = json.loads(raw_json)
print(data["name"], sum(data["scores"])) # Asha 185

reader = csv.DictReader(io.StringIO('name,score\\n"Ali, K",92\\n'))
print(next(reader)["name"])           # Ali, K (commas inside quotes safe!)`,
        symbolBreakdown: [
          { symbol: 'with open(...) as f:', meaning: 'Auto-closes file even if exception interrupts block' },
          { symbol: '"r" / "w" / "a"', meaning: 'Read, Write (truncates existing!), Append at end' },
          { symbol: 'json.loads / dumps', meaning: 'JSON text <-> Python dict/list serialization' },
        ],
        rememberHook: 'Use `with open(...)` so files auto-close, `csv` for quoted CSV rows, and `json.loads()` for JSON!',
      },
      {
        title: '2. Exceptions: try / except / else / finally & Custom Exceptions',
        analogy:
          '`try` attempts the stunt, `except` catches the fall, `else` celebrates if you landed cleanly without falling, and `finally` turns off the stadium lights either way!',
        explanation:
          'Catch **specific exceptions first** (`ValueError`, `ZeroDivisionError`, `KeyError`) before general `except Exception as e:` — never swallow bugs with bare `except:`. Remember the **`else:`** branch executes ONLY when `try:` raises nothing (keeping noisy logic out of `try`), while **`finally:`** ALWAYS runs even on `return` or re-raised errors. Define domain errors via `class InvalidAgeError(Exception): pass` and trigger with `raise`.',
        snippet: `class ValidationError(Exception):
    pass

def parse_percent(txt):
    try:
        num = int(txt)
    except ValueError:
        return "BAD_INT"
    else:
        if not (0 <= num <= 100):
            raise ValidationError(f"Out of range: {num}")
        return num
    finally:
        pass                          # Always executes cleanup`,
        symbolBreakdown: [
          { symbol: 'else:', meaning: 'Runs ONLY if try completed without raising any exception' },
          { symbol: 'finally:', meaning: 'Runs unconditionally for guaranteed cleanup' },
          { symbol: 'raise CustomErr()', meaning: 'Throws an exception object up the call stack' },
        ],
        rememberHook: '`except` runs on error; `else` runs ONLY on success; `finally` ALWAYS runs!',
      },
      {
        title: '3. Regular Expressions (re): Raw Strings, Quantifiers & Extraction',
        analogy:
          'Regex is a compact pattern language: `r"\\d{4}-\\d{2}"` scans messy paragraphs to pull out dates, emails, or roll numbers in one line.',
        explanation:
          'Always prefix patterns with **`r"..."` (raw string)** so backslashes aren\'t eaten by Python string escapes. Core tokens: `\\d` (digit), `\\w` (word char `[A-Za-z0-9_]`), `\\s` (whitespace), `.` (any non-newline char), `^`/`$` (start/end), `*` (0+), `+` (1+), `?` (0 or 1, or non-greedy `*?`), `[...]` character class, `(...)` capturing groups. Functions: `re.search` (first anywhere), `re.match` (must start at index 0), `re.findall` (all matches / group captures), `re.sub` (search-and-replace).',
        snippet: `import re

log = "User u104 scored 92, u209 scored 88."
ids = re.findall(r"u(\\d+)", log)     # Group capture -> ['104', '209']
m = re.search(r"u\\d+", log)          # Match object -> m.group(0) == 'u104'
masked = re.sub(r"\\d+", "#", log)    # 'User u# scored #, u# scored #.'
print(ids, m.group(0))`,
        symbolBreakdown: [
          { symbol: 'r"\\d+\\w*"', meaning: 'Raw regex string avoiding double backslash headaches' },
          { symbol: 'search vs match', meaning: 'search() scans anywhere; match() only checks index 0!' },
          { symbol: 'findall / sub', meaning: 'Extracts all matches/groups vs replaces matches' },
        ],
        rememberHook: '`re.match()` checks ONLY the start of the string — use `re.search()` to find anywhere, and wrap capturing `(...)` carefully!',
      },
    ],
    memoryHooks: [
      { question: 'When does the `else:` block in `try / except / else / finally` execute?', answer: 'Only when the `try:` block completes with ZERO exceptions.' },
      { question: 'Why should regex patterns always use raw strings (`r"\\d+"`)?', answer: 'Without `r`, Python interprets `\\n` or `\\b` (word boundary!) as ASCII control characters before `re` ever sees them.' },
      { question: 'Difference between `re.match()` and `re.search()`?', answer: '`re.match()` matches ONLY starting at position 0 of the string; `re.search()` scans anywhere in the string.' },
    ],
    predictBeforeRun: {
      prompt: 'What does this `try / except / else / finally` function return when called with `safe_div(10, 2)` vs `safe_div(10, 0)`?',
      brokenCode: `def safe_div(a, b):
    trace = []
    try:
        res = a // b
    except ZeroDivisionError:
        trace.append("E")
    else:
        trace.append(f"OK:{res}")
    finally:
        trace.append("F")
    return "-".join(trace)

print(safe_div(10, 2), safe_div(10, 0))`,
      fixedCode: `OK:5-F E-F`,
      options: ['OK:5-E-F E-F', 'OK:5-F E-F', 'OK:5 E', 'OK:5-F OK:0-F'],
      correctIndex: 1,
      explanation: 'When `10 // 2` succeeds, `except` skips, `else` appends `OK:5`, and `finally` appends `F` (`OK:5-F`). When dividing by `0`, `except` catches and appends `E`, `else` skips, and `finally` appends `F` (`E-F`).',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 5,
        caption: '4-Branch Exception Flow: success takes `try -> else -> finally`; exception takes `try -> except -> finally` (and `with` guarantees `__exit__` runs).',
        codeExcerpt: 'try -> (except | else) -> finally',
        cells: [
          { id: 'ok', name: 'Success path', type: 'flow', value: 'try -> else -> finally', address: '0xG100', region: 'stack' },
          { id: 'err', name: 'Error path', type: 'flow', value: 'try -> except -> finally', address: '0xG140', region: 'ub' },
        ],
      },
      {
        step: 2,
        line: 10,
        caption: 'Regex Group Extraction: `re.findall(r"u(\\d+)", text)` returns captured group digits directly instead of the full `"u104"` prefix.',
        codeExcerpt: 're.findall(r"u(\\d+)", log) -> ["104", "209"]',
        cells: [
          { id: 'rx', name: 'captures', type: 'list[str]', value: "['104', '209']", address: '0xG200', region: 'heap', note: 'Capturing group (\\d+)' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to safely parse JSON inside a `try/except/else/finally` block and extract digits via `re`:',
      lines: [
        'import json, re',
        'try:',
        '    obj = json.loads(raw)',
        'except json.JSONDecodeError:',
        '    print("INVALID_JSON")',
        'else:',
        '    print(re.findall(r"\\d+", obj["msg"]))',
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6],
      hint: 'imports -> try json.loads -> except JSONDecodeError -> else regex extract.',
    },
    challenge: {
      title: 'Python Lab 11: JSON + Custom Exception + Regex Log Sanitizer',
      prompt:
        'Read one JSON string from Line 1 and an integer minimum length `min_len` from Line 2 (inside `try/except/else/finally`).\n- Attempt `data = json.loads(raw)`.\n  - If invalid JSON (`json.JSONDecodeError`), print `"JSON_ERR"`.\n  - In `else:`, inspect `text = data.get("msg", "")`. Raise a custom **`TooShortError(Exception)`** if `len(text) < min_len` (catch it and print `"TOO_SHORT"`).\n  - Otherwise extract all email usernames matching `r"([A-Za-z0-9_]+)@"` via `re.findall`, mask all phone/digit sequences with `re.sub(r"\\d+", "#", text)`, and print users comma-joined (or `"none"`) + the masked text on the next line.\n- Always append `"DONE"` via `finally:` on the very last line!',
      starterFiles: {
        'main.py': `import json, re

raw = input()
min_len = int(input())

class TooShortError(Exception):
    pass

# TODO: try json.loads(raw) -> else check TooShortError & regex extract/mask -> finally print DONE
`,
      },
      solutionCode: `import json, re

raw = input()
min_len = int(input())

class TooShortError(Exception):
    pass

try:
    try:
        data = json.loads(raw)
    except json.JSONDecodeError:
        print("JSON_ERR")
    else:
        text = data.get("msg", "")
        if len(text) < min_len:
            raise TooShortError("short")
        users = re.findall(r"([A-Za-z0-9_]+)@", text)
        masked = re.sub(r"\\d+", "#", text)
        print(",".join(users) if users else "none")
        print(masked)
except TooShortError:
    print("TOO_SHORT")
finally:
    print("DONE")
`,
      testCases: [
        {
          id: 'tc-34-1',
          tier: 'basic',
          label: 'Valid JSON -> extracts emails + masks digits + DONE',
          stdin: '{"msg": "Mail alice_1@demo.dev pin 4092 and bob@x.io"}\n5\n',
          expectedStdout: 'alice_1,bob\nMail alice_#@demo.dev pin # and bob@x.io\nDONE',
        },
        {
          id: 'tc-34-2',
          tier: 'edge',
          label: 'Broken JSON -> JSON_ERR + DONE',
          stdin: '{bad json\n3\n',
          expectedStdout: 'JSON_ERR\nDONE',
        },
        {
          id: 'tc-34-3',
          tier: 'stress',
          label: 'Custom TooShortError raised + caught + finally DONE',
          stdin: '{"msg": "hi"}\n10\n',
          expectedStdout: 'TOO_SHORT\nDONE',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot File I/O, Exception Order & Regex Bugs',
      context: 'Select ALL buggy lines in this snippet.',
      lines: [
        'import re',
        'try:',
        '    val = int("abc")',
        'except Exception:',
        '    print("General")',
        'except ValueError:',
        '    print("Specific")',
        'found = re.match(r"\\d+", "id=42")',
      ],
      acceptedLines: [3, 5, 7],
      explanation:
        'Line 4 puts broad `except Exception:` BEFORE specific `except ValueError:` (Line 6 becomes unreachable dead handler — reverse the order!); Line 8 uses `re.match()` instead of `re.search()` on `"id=42"`, returning `None` because `"42"` is not at index 0.',
      fixSnippet: `except ValueError:
    print("Specific")
except Exception:
    print("General")
found = re.search(r"\\d+", "id=42")`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain why `with open(...)` is preferred over manual `.close()`, the exact control flow of `try / except / else / finally`, and `re.match` vs `re.search`.',
      rubricKeywords: ['context manager', 'else', 'finally', 'raw string', 'match', 'search'],
      sampleChecklist: [
        'with open() closes the file automatically via __exit__ even when exceptions happen.',
        'else executes only on zero exceptions; finally executes unconditionally.',
        're.match anchors at index 0; re.search finds the first match anywhere.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Interview Classic: Why is `csv.reader` required instead of `line.split(",")`? Quoted fields like `"1,200",Academy` split wrong on raw commas!',
        'Regex Trap: Non-greedy `*?` vs greedy `*` (`r"<.*?>"` matches `"<a>"` in `"<a><b>"`, whereas `r"<.*>"` swallows the entire string!).',
      ],
      underTheHood: [
        'Under the hood, every `with expr as var:` statement runs `var = expr.__enter__()` on entry and wraps the body in `try ... finally: expr.__exit__(...)`.',
      ],
    },
  },
  {
    id: 'ch-35',
    chapterNumber: 12,
    trackId: 9,
    language: 'python',
    title: 'Python Stdlib & DSA Toolkit (collections, heapq, bisect, DP)',
    subtitle: 'Counter, defaultdict, deque O(1), heapq min/max heaps, bisect_left, itertools & lru_cache',
    mentalModel:
      'Think of Python\'s Standard Library as pre-built racing parts for coding interviews: `deque` gives C++ `std::deque` O(1) ends, `heapq` turns any list into a priority queue, `bisect` binary-searches in 1 line, and `@lru_cache` adds memoization to any recursive DP function with a single decorator!',
    keyTakeaways: [
      '`collections.Counter(seq)` counts frequencies in `O(n)` and exposes `.most_common(k)`. `collections.defaultdict(list)` auto-initializes missing adjacency lists or buckets cleanly with zero `KeyError` checks.',
      '`collections.deque` gives `O(1)` `append`, `appendleft`, `pop`, and `popleft` — NEVER use `list.pop(0)` (`O(n)`) for BFS queues!',
      '`heapq` implements a **Min-Heap** in-place on a Python `list` (`heappush`, `heappop`, `heapify` in `O(n)`). For a Max-Heap, push `-x` and negate back on pop!',
      '`bisect.bisect_left(arr, target)` = C++ `lower_bound`; `bisect_right` = `upper_bound`. `itertools` gives lazy `combinations`, `permutations`, `accumulate`, and `@functools.lru_cache(maxsize=None)` turns exponential recursion into `O(n)` DP.',
    ],
    conceptSteps: [
      {
        title: '1. collections: Counter, defaultdict & O(1) deque',
        analogy:
          '`list.pop(0)` shifts every person in line one seat left (`O(n)`); `deque.popleft()` just steps the front pointer forward in `O(1)`!',
        explanation:
          'Three interview superpowers live inside `collections`: **`Counter(items)`** tallies counts and breaks ties in `.most_common(k)` by first appearance; **`defaultdict(list)`** creates missing graph adjacency lists or group-by buckets without `if k not in d:`; **`deque`** acts as both a stack and double-ended queue with `O(1)` `appendleft()`/`popleft()` for BFS and Sliding Windows.',
        snippet: `from collections import Counter, defaultdict, deque

freq = Counter("abracadabra")
print(freq.most_common(2))            # [('a', 5), ('b', 2)]

graph = defaultdict(list)
for u, v in [(0, 1), (0, 2), (1, 3)]:
    graph[u].append(v)                # Zero KeyError on fresh keys!

q = deque([10, 20])
q.appendleft(5); print(q.popleft())   # 5 in O(1)`,
        symbolBreakdown: [
          { symbol: 'Counter.most_common(k)', meaning: 'Top-k frequent items sorted descending' },
          { symbol: 'defaultdict(list)', meaning: 'Auto-constructs empty [] on missing key access' },
          { symbol: 'deque.popleft()', meaning: 'O(1) front removal (vs O(n) for list.pop(0))' },
        ],
        rememberHook: 'Always use `deque` for BFS queues (`popleft()`), `Counter` for tallies, and `defaultdict(list)` for graphs!',
      },
      {
        title: '2. Priority Queues with heapq (Min-Heap & Negated Max-Heap)',
        analogy:
          '`heapq` isn’t a separate class — it’s a set of functions that keeps a normal Python `list` arranged as an implicit binary heap (`h[0]` is always the smallest!).',
        explanation:
          '`heapq.heapify(arr)` turns a list into a Min-Heap in `O(n)` linear time! Push with `heapq.heappush(h, val)` (`O(log n)`) and extract min with `heapq.heappop(h)`. Python has no built-in Max-Heap class, so negate numeric priorities (`heappush(h, -x)` and `-heappop(h)`) or push tuples `(priority, tie_breaker, item)`. Also check `heapq.nlargest(k, arr)` and `nsmallest(k, arr)`.',
        snippet: `import heapq

nums = [40, 10, 30, 20]
heapq.heapify(nums)                   # O(n) in-place min-heap
print(heapq.heappop(nums))            # 10

max_h = []
for x in [40, 10, 30]:
    heapq.heappush(max_h, -x)         # Negate for max-heap
print(-heapq.heappop(max_h))          # 40`,
        symbolBreakdown: [
          { symbol: 'heapify(list)', meaning: 'Builds min-heap in O(n) time in-place' },
          { symbol: 'heappush / heappop', meaning: 'O(log n) insert and extract minimum (h[0])' },
          { symbol: '-x trick', meaning: 'Standard Python idiom for Max-Heap priority' },
        ],
        rememberHook: '`heapq` is ALWAYS a Min-Heap — push `-x` and negate back on pop for a Max-Heap!',
      },
      {
        title: '3. Binary Search (bisect), itertools & @lru_cache DP Memoization',
        analogy:
          '`@lru_cache(maxsize=None)` is like slapping a sticky-note cache onto any pure recursive function — identical `(args)` never recompute twice!',
        explanation:
          '**`bisect.bisect_left(a, x)`** finds the first index `>= x` (C++ `lower_bound`); **`bisect_right(a, x)`** finds first `> x` (`upper_bound`) in `O(log n)`. **`itertools`** offers C-speed lazy generators: `permutations`, `combinations`, `product`, and `accumulate` (prefix sums). And **`@functools.lru_cache(maxsize=None)`** automatically caches pure recursive calls for top-down Dynamic Programming (remember `sys.setrecursionlimit(10**6)` for deep trees!).',
        snippet: `from bisect import bisect_left, bisect_right
from itertools import accumulate, combinations
from functools import lru_cache

arr = [10, 20, 20, 30]
print(bisect_left(arr, 20), bisect_right(arr, 20)) # 1 3
print(list(accumulate([1, 2, 3, 4])))              # [1, 3, 6, 10]
print(list(combinations("ABC", 2)))                # [('A','B'),('A','C'),('B','C')]

@lru_cache(maxsize=None)
def ways(n):
    return 1 if n <= 1 else ways(n - 1) + ways(n - 2)`,
        symbolBreakdown: [
          { symbol: 'bisect_left(a, x)', meaning: 'First index where x can be inserted keeping order (lower_bound)' },
          { symbol: 'accumulate(seq)', meaning: 'Lazy prefix-sum iterator (like C++ std::partial_sum)' },
          { symbol: '@lru_cache(None)', meaning: 'Instant top-down DP memoization decorator' },
        ],
        rememberHook: '`bisect_left` = lower_bound; `accumulate` = prefix sum; `@lru_cache(None)` = 1-line DP memoization!',
      },
    ],
    memoryHooks: [
      { question: 'Why should BFS in Python always use `collections.deque.popleft()` instead of `list.pop(0)`?', answer: '`list.pop(0)` shifts all remaining elements (`O(n)`), turning an `O(V+E)` BFS into `O(V^2)`; `deque.popleft()` is `O(1)`.' },
      { question: 'What is the time complexity of `heapq.heapify(arr)` vs `heapq.heappush`?', answer: '`heapify` builds the heap in `O(n)`; each `heappush`/`heappop` takes `O(log n)`.' },
      { question: 'Compare `bisect_left([10, 20, 20, 30], 20)` vs `bisect_right([10, 20, 20, 30], 20)`:', answer: '`bisect_left` returns `1` (first `20`); `bisect_right` returns `3` (one past the last `20`).' },
    ],
    predictBeforeRun: {
      prompt: 'What does this `heapq` + `bisect` + `Counter` snippet print?',
      brokenCode: `import heapq
from bisect import bisect_left
from collections import Counter

h = [9, 3, 7, 1]
heapq.heapify(h)
arr = [10, 20, 20, 30]
print(heapq.heappop(h), bisect_left(arr, 20), Counter("mississippi").most_common(1)[0])`,
      fixedCode: `1 1 ('i', 4)`,
      options: ["1 2 ('i', 4)", "1 1 ('i', 4)", "9 1 ('s', 4)", "1 1 ('m', 1)"],
      correctIndex: 1,
      explanation: '`heapify` puts minimum `1` at root; `bisect_left(arr, 20)` finds the first `20` at index `1`; `"i"` and `"s"` both appear `4` times, and `Counter` breaks ties cleanly by order first encountered in `"mississippi"` (`"i"` comes before `"s"` -> `("i", 4)`).',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 5,
        caption: 'Binary Heap Array `[1, 3, 7, 9]`: `heappop` swaps `1` with last leaf `9` and sifts down in `O(log n)` steps.',
        codeExcerpt: 'heapify([9, 3, 7, 1]) -> heappop -> 1',
        cells: [
          { id: 'hp', name: 'min-heap list', type: 'list[int]', value: '[3, 9, 7] (min=3)', address: '0xH100', region: 'heap', note: 'Parent h[i] <= h[2i+1], h[2i+2]' },
          { id: 'bs', name: 'bisect_left', type: 'int', value: 'idx 1 (first >= 20)', address: '0xH140', region: 'stack', note: 'Binary search O(log n)' },
        ],
      },
      {
        step: 2,
        line: 8,
        caption: '`@lru_cache(maxsize=None)` caches `(n)` in a C-level hash dict inside the wrapper so overlapping recursion branches execute in `O(1)`.',
        codeExcerpt: 'ways(n) memo dict',
        cells: [
          { id: 'dp', name: 'cache dict', type: 'dict[int, int]', value: '{0:1, 1:1, 2:2, 3:3, ...}', address: '0xH200', region: 'heap', note: 'cache_info() tracks hits' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to return the K largest items using `heapq` and memoize climbing stairs with `@lru_cache`:',
      lines: [
        'import heapq',
        'from functools import lru_cache',
        '@lru_cache(maxsize=None)',
        'def climb(n): return 1 if n <= 1 else climb(n - 1) + climb(n - 2)',
        'print(heapq.nlargest(2, [4, 9, 2, 7]), climb(5))',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Import heapq & lru_cache -> decorate climb(n) -> print nlargest & climb.',
    },
    challenge: {
      title: 'Python Lab 12: Top-K Frequent, Lower-Bound Bisect & Cached Stash Paths',
      prompt:
        'Using Python\'s standard library (`Counter`, `heapq`, `bisect_left`, `@lru_cache(maxsize=None)`):\nRead:\n- Line 1: space-separated integers `nums`\n- Line 2: integer `k` (`1 <= k <= distinct count`) and integer `target`\n- Line 3: integer `stairs` (`0 <= stairs <= 35`)\nCompute & print:\n- Line 1: top `k` most frequent numbers in `nums`, breaking frequency ties by **smaller number first** using a `heapq` key `(-count, value)` (`list[int]`)\n- Line 2: `bisect_left(sorted_unique_nums, target)` and `bisect_right(sorted_unique_nums, target)` (space-separated)\n- Line 3: number of ways to climb `stairs` steps taking `1`, `2`, or `3` steps at a time (`ways(0) = 1`) using `@lru_cache(maxsize=None)`',
      starterFiles: {
        'main.py': `import heapq
from bisect import bisect_left, bisect_right
from collections import Counter
from functools import lru_cache

nums = list(map(int, input().split()))
k, target = map(int, input().split())
stairs = int(input())

# TODO: 1) Counter + heapq with (-count, val) -> top k
# TODO: 2) bisect_left & bisect_right on sorted(set(nums))
# TODO: 3) @lru_cache Tribonacci stairs ways(0)=1, step 1/2/3
`,
      },
      solutionCode: `import heapq
from bisect import bisect_left, bisect_right
from collections import Counter
from functools import lru_cache

nums = list(map(int, input().split()))
k, target = map(int, input().split())
stairs = int(input())

counts = Counter(nums)
heap = [(-cnt, val) for val, cnt in counts.items()]
heapq.heapify(heap)
top_k = [heapq.heappop(heap)[1] for _ in range(k)]

uniq = sorted(counts.keys())
l_idx = bisect_left(uniq, target)
r_idx = bisect_right(uniq, target)

@lru_cache(maxsize=None)
def ways(n):
    if n < 0:
        return 0
    if n == 0:
        return 1
    return ways(n - 1) + ways(n - 2) + ways(n - 3)

print(top_k)
print(l_idx, r_idx)
print(ways(stairs))
`,
      testCases: [
        {
          id: 'tc-35-1',
          tier: 'basic',
          label: 'Tie-break smaller value + bisect + stairs=4 (7 ways)',
          stdin: '5 3 5 3 2 2 8\n2 4\n4\n',
          expectedStdout: '[2, 3]\n2 2\n7',
        },
        {
          id: 'tc-35-2',
          tier: 'edge',
          label: 'Exact match bisect_left vs bisect_right + stairs=0 (1 way)',
          stdin: '10 20 30\n1 20\n0\n',
          expectedStdout: '[10]\n1 2\n1',
        },
        {
          id: 'tc-35-3',
          tier: 'stress',
          label: 'Deep memoized stairs=30 (no exponential timeout!)',
          stdin: '7 7 1 1 1 9\n2 100\n30\n',
          expectedStdout: '[1, 7]\n3 3\n53798080',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot Stdlib & DSA Toolkit Bugs',
      context: 'Select ALL buggy lines in this interview script.',
      lines: [
        'import heapq',
        'from bisect import bisect_left',
        'h = [5, 1, 8]',
        'top = heapq.heappop(h)',
        'idx = bisect_left([30, 10, 20], 20)',
        'from collections import deque',
      ],
      acceptedLines: [3, 4],
      explanation:
        'Line 4 calls `heappop(h)` BEFORE `heapq.heapify(h)` (so `5` pops instead of `1` — `h` wasn\'t a heap yet!); Line 5 calls `bisect_left` on an UNSORTED list `[30, 10, 20]` (binary search requires sorted ascending input!).',
      fixSnippet: `heapq.heapify(h)
top = heapq.heappop(h)
idx = bisect_left(sorted([30, 10, 20]), 20)`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain when to use `deque` vs `list`, how `heapq` handles Max-Heaps, what `bisect_left` returns, and how `@lru_cache` prevents TLE on recursion.',
      rubricKeywords: ['deque', 'popleft', 'heapify', 'negate', 'bisect_left', 'memoization'],
      sampleChecklist: [
        'deque provides O(1) appendleft/popleft for BFS/sliding windows whereas list.pop(0) is O(n).',
        'heapq is a min-heap (O(n) heapify); negate priorities (-x) to simulate a max-heap.',
        'bisect_left returns first sorted insertion index >= target; @lru_cache caches subproblem results.',
      ],
    },
    drawers: {
      oaPatterns: [
        'LeetCode / OA Trap: Remember `bisect_left(arr, target)` returns `len(arr)` when `target` is larger than EVERY element — always check `if idx < len(arr) and arr[idx] == target:`!',
        'When pushing `(dist, node)` or `(dist, obj)` tuples into `heapq`, if two tuples tie on `dist` and `obj` isn\'t comparable (`TypeError: < not supported`), include a counter tie-breaker `(dist, uid, obj)`!',
      ],
      underTheHood: [
        'CPython `collections.deque` is implemented as a doubly linked list of fixed-size 64-pointer C blocks (`O(1)` at both ends, fast cache locality!).',
      ],
    },
  },
];
