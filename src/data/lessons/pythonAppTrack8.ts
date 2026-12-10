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
        subtopics: ['Declarative vs Imperative Style', 'Zero Side Effects Rule', 'Immutable Data Copies vs In-Place Mutation', 'Referential Transparency', 'FP vs Procedural vs OOP Trade-offs'],
        analogy:
          'A pure function is like a sealed vending machine: press `B2` with 2 coins, get the same snack every single time without secretly altering the bank balance outside.',
        explanation:
          'Functional Programming (FP) focuses on *what* to compute via expressions rather than step-by-step statements mutating shared state. A **Pure Function** obeys two strict rules: given identical inputs it ALWAYS returns the identical output, and it causes **zero observable side effects** (no modifying global variables, no mutating input lists, no `random()`, no file or network I/O). Because **pure function + immutable data = Referential Transparency**, any call like `add(3, 5)` can safely be replaced directly by its result `8` anywhere in the program! Instead of mutating a caller\'s list with `.append()`, pure Python builds and returns a fresh list or tuple, preventing hidden bugs across modules.',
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
        examples: [
          {
            label: 'Normal Case: Pure List Transform Preserving Original Input',
            code: `def add_bonus(scores, bonus):
    return [s + bonus for s in scores]

raw = [70, 80, 90]
boosted = add_bonus(raw, 5)
print("raw:", raw, "| boosted:", boosted)`,
            expectedOutput: 'raw: [70, 80, 90] | boosted: [75, 85, 95]',
            whyItWorks: '`add_bonus` creates a new list instead of mutating `scores` in place, so `raw` stays untouched and repeated calls always give the same result.',
          },
          {
            label: 'Edge/Trap Case: Hidden Impurity (Mutating Input vs Returning Fresh Tuple)',
            code: `def impure_push(lst, item):
    lst.append(item)
    return lst

def pure_push(tup, item):
    return tup + (item,)

a = [1, 2]
b = impure_push(a, 3)
t1 = (1, 2)
t2 = pure_push(t1, 3)
print("impure a:", a, "| pure t1:", t1, "t2:", t2)`,
            expectedOutput: 'impure a: [1, 2, 3] | pure t1: (1, 2) t2: (1, 2, 3)',
            whyItWorks: '`impure_push` silently changed caller variable `a`, whereas `pure_push` used an immutable tuple and left `t1` intact.',
          },
          {
            label: 'Real Mini-Scenario: Referential Transparency in Discount Pricing',
            code: `def apply_discount(price, pct):
    return round(price * (1 - pct / 100), 2)

p1 = apply_discount(200, 10) + apply_discount(200, 10)
p2 = 180.0 + 180.0
print(p1 == p2, p1)`,
            expectedOutput: 'True 360.0',
            whyItWorks: 'Because `apply_discount` has no side effects and reads only its parameters, substituting `180.0` for each call produces identical program behavior.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Pure function', meaning: 'Deterministic output + zero observable side effects' },
          { symbol: 'Referential Transparency', meaning: 'Function call can be swapped with its returned value safely' },
          { symbol: 'FP vs Procedural/OOP', meaning: 'FP uses immutable data + expressions; OOP mutates state via methods' },
        ],
        rememberHook: 'Pure + Immutable = Referentially Transparent. Reading files, `random()`, or `global` makes a function impure!',
        checkQuestion: 'What two conditions make a function pure, and what does Referential Transparency let you do safely? Ready for Topic 2?',
      },
      {
        title: '2. First-Class Functions, Recursion, Closures & Lazy Evaluation',
        subtopics: ['First-Class Functions (Assign, Pass, Return)', 'Tail/Head Recursion Replacing Loops', 'Lexical Closures & Captured State', 'Non-Strict Short-Circuit Evaluation (and, or, if-else)', 'Preventing Early Evaluation Traps'],
        analogy:
          'A closure is a backpack worn by an inner function — even after the outer factory finishes, the inner function still carries those enclosing variables inside.',
        explanation:
          'In Python, functions are **First-Class objects**: you can assign `greet = say_hello` (without `()`), pass `len` as an argument, store functions in lists, or return an inner function from an outer factory. When an inner function remembers variables from its finished outer function, that bundle is a **Closure** (like `counter(start, step)` or `twice(square)`). In pure functional style, loops are replaced by **Recursion** (a base case plus a smaller self-call). Furthermore, Python\'s `and`, `or`, and ternary `a if cond else b` use **Non-Strict (lazy / short-circuit) evaluation**: `0 and print("right")` stops at `0` and never evaluates the right operand!',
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
        examples: [
          {
            label: 'Normal Case: First-Class Function Pipeline & Closure Factory',
            code: `def make_multiplier(k):
    def mult(x):
        return x * k
    return mult

double = make_multiplier(2)
triple = make_multiplier(3)
print(double(7), triple(7))`,
            expectedOutput: '14 21',
            whyItWorks: 'Even after `make_multiplier` returns, `double` and `triple` keep their own captured `k` values (`2` and `3`) inside closure cells.',
          },
          {
            label: 'Edge/Trap Case: Short-Circuit Lazy Guard Avoiding ZeroDivisionError',
            code: `for denom in [0, 4]:
    ok = denom != 0 and (100 / denom) > 10
    print(denom, "->", ok)`,
            expectedOutput: '0 -> False\n4 -> True',
            whyItWorks: 'Because `and` is non-strict, when `denom == 0` makes the left side `False`, Python skips evaluating `100 / 0` completely — zero crash!',
          },
          {
            label: 'Real Mini-Scenario: Pure Recursive List Sum & Function Dispatch Table',
            code: `def sum_rec(nums):
    if not nums:
        return 0
    return nums[0] + sum_rec(nums[1:])

ops = {"add1": lambda x: x + 1, "sq": lambda x: x * x}
print(sum_rec([2, 4, 6]), ops["sq"](sum_rec([1, 2])))`,
            expectedOutput: '12 9',
            whyItWorks: '`sum_rec` handles the empty base case `[] -> 0` recursively without loops, and `ops` stores first-class callables in a dictionary.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Closure', meaning: 'Inner function remembering enclosing scope bindings after outer returns' },
          { symbol: 'Non-strict / Lazy', meaning: 'Operands/branches evaluated only when needed (`and`, `or`, ternary)' },
          { symbol: 'sum_list(lst[1:])', meaning: 'Head + tail recursion replacing imperative iteration' },
        ],
        rememberHook: 'Closures remember enclosing scope; `0 and expr` skips `expr` (non-strict evaluation)!',
        checkQuestion: 'How does a closure retain `k` after `make_multiplier(k)` returns, and why doesn\'t `0 and (1/0)` raise `ZeroDivisionError`? Ready for Topic 3?',
      },
      {
        title: '3. Lambda, map(), filter(), reduce(), partial() & Comprehensions',
        subtopics: ['Single-Expression lambda Rules', 'Lazy map() & Multi-Iterable Mapping', 'Predicate filter()', 'functools.reduce() & Empty Initializer', 'functools.partial() Argument Freezing', 'Pythonic List Comprehensions'],
        analogy:
          'Think of `filter` as the bouncer picking valid items, `map` as the painter transforming each item, and `reduce` as the compressor folding everything into one value.',
        explanation:
          'Anonymous `lambda args: expr` functions evaluate a single expression cleanly inline (no `return` keyword or multi-line statements allowed!). Built-in Higher-Order tools compose data pipelines without mutations: **`map(fn, iter1, ...)`** transforms items element-wise, **`filter(pred, iter)`** keeps items where `pred(x)` is `True`, **`functools.reduce(fn, iter, init)`** folds pairs left-to-right into a single summary value, and **`functools.partial(fn, fixed_args)`** pre-fills leading arguments into a simpler callable. Remember a huge Python 3 rule: `map` and `filter` return **lazy iterators** (not lists!), so wrap them in `list(...)` when printing or indexing — or pass them straight into `reduce(...)`. Always pass a third initializer argument to `reduce(..., 0)` so empty sequences don\'t crash with `TypeError`!',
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
        examples: [
          {
            label: 'Normal Case: filter -> map -> reduce Pipeline & Comprehension Equivalent',
            code: `from functools import reduce

nums = [1, 2, 3, 4]
pipe = reduce(lambda a, b: a + b, map(lambda x: x * 2, filter(lambda x: x >= 3, nums)), 0)
comp = sum(x * 2 for x in nums if x >= 3)
print(pipe, comp)`,
            expectedOutput: '14 14',
            whyItWorks: '`filter` keeps `[3, 4]`, `map` doubles to `[6, 8]`, and `reduce` folds with `+` from `0` to `14` — identical to the generator expression `sum(...)`.',
          },
          {
            label: 'Edge/Trap Case: Single-Use Lazy map() Iterator & Empty reduce() Initializer',
            code: `from functools import reduce

m = map(lambda x: x + 1, [10, 20])
first_pass = list(m)
second_pass = list(m)
safe_empty = reduce(lambda a, b: a + b, [], 0)
print(first_pass, second_pass, safe_empty)`,
            expectedOutput: '[11, 21] [] 0',
            whyItWorks: 'Python 3 `map` objects exhaust after one pass (`second_pass` is `[]`), and providing initializer `0` prevents `reduce(..., [])` from raising `TypeError`.',
          },
          {
            label: 'Real Mini-Scenario: Specializing Tax Calculator with functools.partial()',
            code: `from functools import partial

def final_price(tax_rate, discount, price):
    return round(price * (1 - discount) * (1 + tax_rate), 2)

vip_bill = partial(final_price, 0.18, 0.10)
print(list(map(vip_bill, [100, 250])))`,
            expectedOutput: '[106.2, 265.5]',
            whyItWorks: '`partial(final_price, 0.18, 0.10)` freezes `tax_rate` and `discount`, turning a 3-arg function into a 1-arg callable ready for `map()`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'map(fn, a, b)', meaning: 'Applies `fn` pairwise across one or more iterables (lazy iterator)' },
          { symbol: 'filter(pred, it)', meaning: 'Keeps elements where predicate returns `True` (1 iterable only)' },
          { symbol: 'reduce(fn, it, init)', meaning: 'Cumulatively reduces sequence from left to right starting from `init`' },
          { symbol: 'partial(fn, ...)', meaning: 'Pre-fills arguments and returns a specialized callable' },
        ],
        rememberHook: 'Python 3 `map` and `filter` return lazy iterators — wrap with `list(...)` or pass directly to `reduce(..., init)`!',
        checkQuestion: 'Why does `list(m)` return `[]` on a second pass over a `map()` object, and why should `reduce` include an initializer? Ready for Topic 4?',
      },
      {
        title: '4. Logic Programming Paradigm: Facts, Rules & Queries (pyDatalog)',
        subtopics: ['Declarative Logic: Facts, Rules & Queries', 'Prolog vs pyDatalog Syntax (+fact, Head <= Body)', 'Logical Variables & Unification', 'Recursive Inference (Transitive Closure)', 'Cycle Guarding in Pure Python Inference'],
        analogy:
          'SQL queries tables; Logic Programming (`pyDatalog` / Prolog) queries a family tree of Facts and Rules using resolution & inference.',
        explanation:
          'In **Logic Programming**, you do NOT write step-by-step `for` loops telling the computer *how* to search — instead you declare **Clauses** (a knowledge base of **Facts** and **Rules**) and ask **Queries**! A **Fact** is an unconditional axiom assumed true (in `pyDatalog`, `+male("adam")` and `+parent("barney", "adam")`). A **Rule** defines logical implication using `<=` with `&` for AND (`son(X, Y) <= male(X) & parent(Y, X)` — matching Prolog `:-` with `,`). Capitalized names (`X`, `Y`) act as logic variables solved by **Unification** and **Resolution**. **Recursive rules** let you infer multi-hop chains automatically — like `indirect_manager(X, Y)` tracing who reports to whom, or `factorial[N] = N * factorial[N - 1]`.',
        snippet: `# Conceptual pyDatalog syntax:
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
        examples: [
          {
            label: 'Normal Case: Querying Facts + Rules in Pure Python Knowledge Base',
            code: `males = {"adam", "barney"}
parents = {("barney", "adam"), ("john", "mary")}

def is_son(x, y):
    return x in males and (y, x) in parents

matches = [(x, y) for (y, x) in parents if is_son(x, y)]
print("son(X, Y) matches:", matches)`,
            expectedOutput: "son(X, Y) matches: [('adam', 'barney')]",
            whyItWorks: 'Just like `son(X, Y) <= male(X) & parent(Y, X)`, the query binds `(X, Y)` pairs satisfying both the `males` fact set and `parents` relation.',
          },
          {
            label: 'Edge/Trap Case: Recursive Rule Base Case & Cycle Guard',
            code: `direct = {"A": "B", "B": "A"}   # Cycle trap!
def chain(node, seen=None):
    if seen is None:
        seen = {node}
    nxt = direct.get(node)
    if nxt is None or nxt in seen:
        return []
    return [nxt] + chain(nxt, seen | {nxt})

print(chain("A"))`,
            expectedOutput: "['B']",
            whyItWorks: 'Without tracking `seen`, cyclic facts `A -> B -> A` would recurse forever; checking `nxt in seen` terminates cleanly.',
          },
          {
            label: 'Real Mini-Scenario: Transitive Ancestor / Manager Resolution',
            code: `direct = {"Sam": "Mary", "Mary": "John", "John": None}
def managers(emp):
    mgr = direct.get(emp)
    return [] if mgr is None else [mgr] + managers(mgr)

for person in ["Sam", "John"]:
    print(person, "->", managers(person))`,
            expectedOutput: "Sam -> ['Mary', 'John']\nJohn -> []",
            whyItWorks: 'The recursive rule walks `Sam -> Mary -> John` and stops cleanly at the base case `None`.',
          },
        ],
        symbolBreakdown: [
          { symbol: "+pred('a')", meaning: 'Asserts an axiom Fact into the `pyDatalog` knowledge base' },
          { symbol: 'A <= B & C', meaning: 'Rule (implication): `A` holds if both `B` AND `C` hold' },
          { symbol: 'ask(query)', meaning: 'Evaluates goal against facts + rules via resolution inference' },
        ],
        rememberHook: 'Clause = Fact (base axiom) OR Rule (`Head <= Body`). Combine `&` (AND) with recursive rules for transitive queries!',
        checkQuestion: 'How does a Fact differ from a Rule in Logic Programming, and why do recursive inference rules need a base case or cycle guard? Ready for Memory Trace & Python Lab 5?',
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
      title: 'Spot Functional & Python 3 Trap Bugs',
      context: 'Select ALL buggy lines in this snippet.',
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
        'Functional Python Lecture Trap: Calling `team_names = map(...)` then `print(names)` prints the untouched list, and writing `input.split` misses `()`. Wrap with `list(map(...))` in Python 3!',
        'Paradigm Comparison Favorite: Compare Functional vs Procedural vs Object-Oriented paradigms (Immutability, State/Side Effects, Loops vs Recursion, Abstraction over Data + Behavior).',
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
        subtopics: ['Explicit vs Implicit Parallelism', 'Shared Memory vs Message Passing', 'Functional vs Domain Decomposition', 'Phase-Parallel & Divide-and-Conquer', 'Pipeline & Process Farm (Master-Slave)', 'Work Pool Dynamic Load Balancing'],
        analogy:
          'Shared Memory is five chefs cooking in one shared kitchen; Message Passing is five separate kitchens texting each other over a network.',
        explanation:
          'Parallelism splits work across multiple execution units either **Explicitly** (`fork`/`join`, threads, locks written manually) or **Implicitly** (declarative runtimes parallelizing safely). Architectures fall into **Shared Memory** (workers share global RAM, requiring synchronization) and **Message Passing** (isolated memories communicating via `send`/`receive`). Problems break down via **Functional Decomposition** (splitting distinct tasks/stages) or **Domain Decomposition** (partitioning data arrays across workers). Five classic parallel models capture most real systems: **Phase-Parallel** (supersteps alternating parallel compute + synchronous barrier), **Divide & Conquer** (recursive split-and-merge), **Pipeline** (overlapped stream stages `P -> Q -> R`), **Process Farm** (Master-Slave assignment), and **Work Pool** (idle workers pull jobs dynamically from a shared pool for automatic load balancing).',
        snippet: `# Process Farm / Work Pool conceptual workflow:
# 1. Master or pool holds pending tasks [T1, T2, T3, ...]
# 2. Free worker P fetches next task, computes, optionally adds subtasks
# 3. Terminates when the Work Pool is empty!

# Phase-Parallel superstep pattern:
# Superstep 1: [C1, C2, C3 compute in parallel] -> Synchronous Barrier
# Superstep 2: [C1, C2, C3 compute next step] -> Synchronous Barrier`,
        examples: [
          {
            label: 'Normal Case: Domain Decomposition & Pipeline Stage Simulation',
            code: `data = [1, 2, 3, 4, 5, 6]
chunks = [data[:3], data[3:]]          # Domain decomposition
stage1 = [sum(c) for c in chunks]       # Parallel map per chunk
final_sum = sum(stage1)                 # Merge / Reduce barrier
print("Chunks:", chunks, "| Total:", final_sum)`,
            expectedOutput: 'Chunks: [[1, 2, 3], [4, 5, 6]] | Total: 21',
            whyItWorks: 'Domain decomposition splits the input list into independent slices so each worker computes a partial sum before the final merge.',
          },
          {
            label: 'Edge/Trap Case: Static Master-Slave Skew vs Dynamic Work Pool Balance',
            code: `from collections import deque

tasks = deque([50, 5, 5, 5])
worker_load = {"W1": 0, "W2": 0}
while tasks:
    idle = min(worker_load, key=worker_load.get)
    worker_load[idle] += tasks.popleft()
print("Balanced loads:", worker_load)`,
            expectedOutput: "Balanced loads: {'W1': 50, 'W2': 15}",
            whyItWorks: 'Because `W1` is busy with the heavy `50` task, a Work Pool automatically feeds the remaining small tasks to idle `W2` instead of blocking.',
          },
          {
            label: 'Real Mini-Scenario: Functional Pipeline (Parse -> Square -> Filter)',
            code: `raw = ["2", "5", "8", "3"]
parsed = (int(s) for s in raw)          # Stage 1
squared = (x * x for x in parsed)       # Stage 2
big = [v for v in squared if v >= 20]   # Stage 3
print(big)`,
            expectedOutput: '[25, 64]',
            whyItWorks: 'Functional decomposition chains three distinct operations where each stage streams items into the next without materializing intermediate lists.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Shared Memory', meaning: 'CPUs share global RAM; requires synchronization against races' },
          { symbol: 'Message Passing', meaning: 'Isolated node memories; communicate via explicit `send`/`receive`' },
          { symbol: 'Work Pool', meaning: 'Shared task queue pulling dynamically -> automatic load balancing' },
          { symbol: 'Domain vs Functional', meaning: 'Split data chunks vs split distinct processing stages' },
        ],
        rememberHook: 'Shared Memory = one RAM + locks; Message Passing = separate RAM + network send/recv; Work Pool = dynamic load balance!',
        checkQuestion: 'How does Domain Decomposition differ from Functional Decomposition, and why does a Work Pool balance load better than static chunking? Ready for Topic 2?',
      },
      {
        title: '2. Python Threads, Processes, Race Conditions & Lock/RLock',
        subtopics: ['threading.Thread (.start / .join)', 'GIL & multiprocessing.Process for CPU Cores', 'Race Conditions on Non-Atomic x += 1', 'Lock 4-State Rules & RuntimeError', 'Context Manager with lock:', 'RLock Re-Entrant Same-Thread Locking'],
        analogy:
          'Without a bathroom key (`Lock`), two threads reading `x = 0` at the same instant both think they updated `0 -> 1` and overwrite each other (`Race Condition`).',
        explanation:
          'Create concurrent threads with `threading.Thread(target=fn, args=(...,))` or by subclassing `Thread` and overriding `run(self)`, then start with `.start()` and wait via `.join()`. For CPU-bound math that needs true multi-core execution past CPython\'s **GIL**, use `multiprocessing.Process`. Whenever threads share mutable state (`x += 1` involves read -> add -> write, which is NOT atomic!), interleaved scheduling creates a **Race Condition**. Protect critical sections with **`threading.Lock()`**: unlocked -> `acquire()` locks; locked -> `acquire()` blocks; unlocked -> `release()` raises **`RuntimeError`**; locked -> `release()` unlocks (always prefer `with lock:` so exceptions still release!). If a locked method calls another helper that acquires the same lock on the *same* thread, a plain `Lock` deadlocks itself — use **`threading.RLock()`** (re-entrant lock) instead.',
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
        examples: [
          {
            label: 'Normal Case: Coordinating Worker Threads Safely with Lock & join()',
            code: `import threading

total = 0
lock = threading.Lock()

def add_range(n):
    global total
    for _ in range(n):
        with lock:
            total += 1

threads = [threading.Thread(target=add_range, args=(500,)) for _ in range(3)]
for t in threads: t.start()
for t in threads: t.join()
print("Safe total:", total)`,
            expectedOutput: 'Safe total: 1500',
            whyItWorks: '`with lock:` serializes the non-atomic `total += 1` update across all 3 threads, and `.join()` waits until every thread finishes.',
          },
          {
            label: 'Edge/Trap Case: Releasing Unlocked Lock (RuntimeError) & RLock Nested Entry',
            code: `import threading

lk = threading.Lock()
try:
    lk.release()
except RuntimeError as e:
    print("Lock error:", e)

rlk = threading.RLock()
with rlk:
    with rlk:
        print("RLock re-entry succeeded!")`,
            expectedOutput: 'Lock error: release unlocked lock\nRLock re-entry succeeded!',
            whyItWorks: 'Calling `release()` on an unlocked `Lock` throws `RuntimeError`, whereas `RLock` tracks ownership depth so the same thread can re-acquire safely.',
          },
          {
            label: 'Real Mini-Scenario: Thread-Safe Bank Account Transfer Object',
            code: `import threading

class Account:
    def __init__(self, bal):
        self.bal = bal
        self._rlock = threading.RLock()
    def deposit(self, amt):
        with self._rlock:
            self.bal += amt
    def bonus_deposit(self, amt):
        with self._rlock:
            self.deposit(amt + 10)

acc = Account(100)
t = threading.Thread(target=acc.bonus_deposit, args=(40,))
t.start(); t.join()
print("Balance:", acc.bal)`,
            expectedOutput: 'Balance: 150',
            whyItWorks: '`bonus_deposit` holds `_rlock` and calls `deposit` which acquires `_rlock` again on the same thread — only `RLock` prevents self-deadlock here.',
          },
        ],
        symbolBreakdown: [
          { symbol: 't.start() / t.join()', meaning: 'Spawns concurrent execution and waits for thread completion' },
          { symbol: 'threading.Lock()', meaning: 'Binary mutex (calling `release()` when unlocked -> `RuntimeError`!)' },
          { symbol: 'threading.RLock()', meaning: 'Re-entrant lock allowing nested acquisition by the same owner thread' },
          { symbol: 'with lock:', meaning: 'Acquires on entry and guarantees `release()` even if an error occurs' },
        ],
        rememberHook: 'Normal `Lock` deadlocks if the same thread acquires it twice; use `RLock` for nested `self.incr() -> self.add()`!',
        checkQuestion: 'Why is `x += 1` unsafe without a lock, and when must you pick `RLock` over `Lock`? Ready for Topic 3?',
      },
      {
        title: '3. Semaphores, Events, Conditions & Producer-Consumer Queue',
        subtopics: ['Counting Semaphore(N) & Signaling Semaphore(0)', 'threading.Event (set, clear, wait)', 'Condition Variables (wait, notify)', 'Thread-Safe queue.Queue FIFO', 'Sentinel Stop Pattern (None)', 'Python 2 vs Python 3 Thread/Queue Renames'],
        analogy:
          '`Semaphore(k)` is a parking lot with `k` spaces; `Event` is a green traffic flag (`set`/`wait`); `queue.Queue` is a thread-safe conveyor belt!',
        explanation:
          'Beyond binary locks, Python offers specialized synchronization tools. **`threading.Semaphore(N)`** tracks up to `N` concurrent permits (`acquire()` decrements, `release()` increments; `Semaphore(0)` makes a consumer wait until a producer calls `release()`). **`threading.Event`** acts as a reusable boolean flag (`set()`, `clear()`, `wait()`). **`threading.Condition`** lets threads `wait()` for a state change (`not items`) and wake up via `notify()` under a lock. For real Producer-Consumer pipelines in Python 3, **`queue.Queue()`** provides a built-in thread-safe FIFO buffer using `put()`, `get()`, and a `None` sentinel to stop cleanly (note: older Python 2 examples wrote `Queue.Queue()` and `setDaemon(True)` — Python 3 uses lowercase `import queue` and `daemon=True`!).',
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
        examples: [
          {
            label: 'Normal Case: Producer-Consumer Thread Pipeline via queue.Queue',
            code: `import threading, queue

q = queue.Queue()
out = []

def producer():
    for item in ["A", "B", "C"]:
        q.put(item)
    q.put(None)

def consumer():
    while (val := q.get()) is not None:
        out.append(val)

t1 = threading.Thread(target=producer)
t2 = threading.Thread(target=consumer)
t1.start(); t2.start(); t1.join(); t2.join()
print("Consumed:", out)`,
            expectedOutput: "Consumed: ['A', 'B', 'C']",
            whyItWorks: '`queue.Queue` handles locking and blocking internally, and pushing `None` signals the consumer to exit cleanly.',
          },
          {
            label: 'Edge/Trap Case: Bounded Semaphore(2) & Semaphore(0) Signal Ordering',
            code: `import threading

sem = threading.Semaphore(0)
log = []

def step_b():
    sem.acquire()
    log.append("B_after_A")

def step_a():
    log.append("A_first")
    sem.release()

tb = threading.Thread(target=step_b)
ta = threading.Thread(target=step_a)
tb.start(); ta.start(); tb.join(); ta.join()
print(log)`,
            expectedOutput: "['A_first', 'B_after_A']",
            whyItWorks: 'Initializing `Semaphore(0)` forces `step_b` to wait on `sem.acquire()` regardless of OS thread scheduling until `step_a` calls `sem.release()`.',
          },
          {
            label: 'Real Mini-Scenario: Readiness Gate Using threading.Event',
            code: `import threading

ready = threading.Event()
status = []

def worker():
    ready.wait()
    status.append("RUNNING")

t = threading.Thread(target=worker)
t.start()
status.append("BOOTED")
ready.set()
t.join()
print(status)`,
            expectedOutput: "['BOOTED', 'RUNNING']",
            whyItWorks: '`ready.wait()` blocks `worker` until the main thread finishes setup and flips the green flag with `ready.set()`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Semaphore(0)', meaning: 'Signaling barrier: wait (`acquire`) until producer calls `release`' },
          { symbol: 'Event / Condition', meaning: 'Cross-thread signaling (`wait()`, `set()`, `notify()`)' },
          { symbol: 'queue.Queue()', meaning: 'Python 3 thread-safe FIFO queue (`Queue` was renamed lowercase!)' },
          { symbol: 'daemon=True', meaning: 'Python 3 attribute marking background thread (replaces `setDaemon(True)`)' },
        ],
        rememberHook: 'Always write lowercase `import queue` and `daemon=True` in Python 3, and use `None` sentinels to stop consumers cleanly!',
        checkQuestion: 'How does `Semaphore(0)` enforce ordering between two threads, and why is `queue.Queue` preferred over a raw `list` between threads? Ready for Topic 4?',
      },
      {
        title: '4. Python Network Programming: TCP vs UDP Sockets',
        subtopics: ['Socket Endpoints (IP, Port) & AF_INET', 'TCP SOCK_STREAM vs UDP SOCK_DGRAM', '6-Step TCP Server Lifecycle', 'TCP Client connect() Symmetry', 'Connectionless UDP sendto() / recvfrom()', 'Python 3 bytes Payloads (.encode / .decode)'],
        analogy:
          'TCP (`SOCK_STREAM`) is a phone call (`listen`, `accept`, continuous conversation); UDP (`SOCK_DGRAM`) is sending postcards (`sendto`, `recvfrom`, no connection setup).',
        explanation:
          'A **Socket** is a network communication endpoint identified by `(IP_address, port)`. Create one with `socket.socket(family, type)`: `AF_INET` (IPv4) paired with **`SOCK_STREAM`** (connection-oriented, reliable TCP) or **`SOCK_DGRAM`** (connectionless, lightweight UDP). **TCP Server** follows 6 exact steps: `socket() -> bind((host, port)) -> listen(backlog) -> accept() -> recv()/send() -> close()`, while **TCP Client** runs `socket() -> connect((host, port)) -> send()/recv() -> close()`. In contrast, **UDP** skips `listen()` and `accept()` completely, exchanging independent datagrams with `sendto(data, addr)` and `recvfrom(bufsize)`. Remember in Python 3, socket calls require **`bytes`** (`msg.encode("utf-8")` and `data.decode("utf-8")`), NOT raw `str`!',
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
        examples: [
          {
            label: 'Normal Case: Full Local TCP Loopback Client-Server Exchange',
            code: `import socket, threading

srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
srv.bind(("127.0.0.1", 0))
port = srv.getsockname()[1]
srv.listen(1)

def handle():
    conn, _ = srv.accept()
    msg = conn.recv(1024).decode()
    conn.sendall(("ACK:" + msg).encode())
    conn.close()

t = threading.Thread(target=handle)
t.start()
cli = socket.create_connection(("127.0.0.1", port))
cli.sendall(b"PING")
print(cli.recv(1024).decode())
cli.close(); t.join(); srv.close()`,
            expectedOutput: 'ACK:PING',
            whyItWorks: '`bind(("127.0.0.1", 0))` lets the OS pick a free port, the server accepts and replies in `bytes`, and the client decodes `ACK:PING`.',
          },
          {
            label: 'Edge/Trap Case: Connectionless UDP Datagrams (No listen/accept)',
            code: `import socket

rx = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
rx.bind(("127.0.0.1", 0))
port = rx.getsockname()[1]

tx = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
tx.sendto("Sensor=42".encode("utf-8"), ("127.0.0.1", port))
payload, _ = rx.recvfrom(1024)
print(payload.decode("utf-8"))
tx.close(); rx.close()`,
            expectedOutput: 'Sensor=42',
            whyItWorks: 'UDP `SOCK_DGRAM` skips `listen()` and `accept()` entirely, sending self-contained encoded `bytes` packets via `sendto()` and reading via `recvfrom()`.',
          },
          {
            label: 'Real Mini-Scenario: Encoding / Decoding Structured Socket Messages',
            code: `msg = "USER:Asha|SCORE:98"
wire_bytes = msg.encode("utf-8")
decoded = wire_bytes.decode("utf-8")
print(type(wire_bytes).__name__, len(wire_bytes), decoded.split("|"))`,
            expectedOutput: "bytes 18 ['USER:Asha', 'SCORE:98']",
            whyItWorks: 'Python 3 enforces explicit `str <-> bytes` conversion at the socket boundary so text encoding never breaks across machines.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'SOCK_STREAM', meaning: 'Connected, reliable byte stream (TCP: `send`/`recv`)' },
          { symbol: 'SOCK_DGRAM', meaning: 'Connectionless datagrams (UDP: `sendto`/`recvfrom`)' },
          { symbol: 'bind/listen/accept', meaning: 'Server lifecycle trio before reading TCP data' },
          { symbol: '.encode() / .decode()', meaning: 'Converts Python 3 `str` <-> `bytes` for socket transmission' },
        ],
        rememberHook: 'TCP = `SOCK_STREAM` (`bind->listen->accept` + `send`/`recv`); UDP = `SOCK_DGRAM` (`sendto`/`recvfrom`).',
        checkQuestion: 'What are the 6 TCP server steps in order, how does UDP skip connection setup, and why does Python 3 require `.encode()`? Ready for Memory Trace & Python Lab 6?',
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
      explanation: 'Python threading Lock rule: calling `release()` when the lock is already in the unlocked state raises `RuntimeError`!',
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
        'Concurrency Question: Distinguish **Process Farm (Master-Slave)** vs **Work Pool** (coordinator assigns vs dynamic shared pool) and **Functional Decomposition** vs **Domain Decomposition**.',
        'Socket Diagram: Draw Client/Server Symmetry for TCP sockets (`socket -> bind -> listen -> accept -> recv/send -> close`).',
      ],
      underTheHood: [
        'In CPython, CPU-bound `threading.Thread` workers share a single core lock (the **GIL**), which is why CPU-heavy Python pairs `threading` with `multiprocessing.Process` for true multi-core parallelism!',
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
        subtopics: ['Finite Automata vs Push-Down vs Turing Machines', 'Alphabet (Σ), Strings & Empty ε', 'DFA 5-Tuple (Q, Σ, δ, q0, F)', 'Deterministic Transition Function δ', 'Accepting States F & State Trace'],
        analogy:
          'A light switch DFA only needs 1 bit of memory (`off` or `on`). An odd number of flips stops on the double-circled accepting state `on`!',
        explanation:
          'Automata theory classifies machines into three tiers of memory power: **Finite Automata** (finite states only — protocol controllers and lexers), **Push-Down Automata** (infinite stack — syntax parsers), and **Turing Machines** (unrestricted read/write tape — general computers). An **Alphabet (`Σ`)** is a finite set of symbols, a **String** is a finite sequence over `Σ` (`ε` denotes the empty length-0 string), and a **Language (`L`)** is a set of accepted strings. A **DFA (Deterministic Finite Automaton)** is a 5-tuple `(Q, Σ, δ, q0, F)`: finite states `Q`, alphabet `Σ`, transition function `δ: Q × Σ -> Q` mapping every `(state, symbol)` to **exactly one** next state, start state `q0`, and accepting states `F`.',
        snippet: `# Pure Python DFA transition table (accepts binary ending in '0'):
delta = {
    'q0': {'0': 'q1', '1': 'q0'},
    'q1': {'0': 'q1', '1': 'q0'},
}
state = 'q0'
for ch in "1010":
    state = delta[state][ch]
print(state in {'q1'})            # True (ends with '0')`,
        examples: [
          {
            label: 'Normal Case: Tracing a DFA That Accepts Even Number of 1s',
            code: `delta = {'even': {'0': 'even', '1': 'odd'}, 'odd': {'0': 'odd', '1': 'even'}}
for bits in ["1010", "111"]:
    st = 'even'
    for b in bits:
        st = delta[st][b]
    print(bits, "-> final:", st, "accept:", st in {'even'})`,
            expectedOutput: '1010 -> final: even accept: True\n111 -> final: odd accept: False',
            whyItWorks: 'Each `1` toggles between `even` and `odd`, while `0` keeps the current parity state unchanged.',
          },
          {
            label: 'Edge/Trap Case: Empty String ε (Length 0) Evaluated at q0',
            code: `final_states = {'q0'}
state = 'q0'
for ch in "":
    state = {'q0': {'a': 'q1'}}[state][ch]
print("Empty string accepted:", state in final_states)`,
            expectedOutput: 'Empty string accepted: True',
            whyItWorks: 'The empty string `ε` performs zero transitions, so acceptance depends purely on whether start state `q0` belongs to `F`.',
          },
          {
            label: 'Real Mini-Scenario: Divisibility-by-3 Binary Remainder DFA',
            code: `delta = {0: {'0': 0, '1': 1}, 1: {'0': 2, '1': 0}, 2: {'0': 1, '1': 2}}
for s in ["110", "101"]:
    st = 0
    for b in s: st = delta[st][b]
    print(s, "dec=", int(s, 2), "div3=", st == 0)`,
            expectedOutput: '110 dec= 6 div3= True\n101 dec= 5 div3= False',
            whyItWorks: 'Reading bit `b` shifts remainder `r -> (2*r + b) % 3`, so ending in state `0` proves binary divisibility by 3.',
          },
        ],
        symbolBreakdown: [
          { symbol: '(Q, Σ, δ, q0, F)', meaning: 'States, Alphabet, Transition fn, Start state, Accepting set' },
          { symbol: 'ε (epsilon)', meaning: 'The empty string of length `0`' },
          { symbol: 'Double circle', meaning: 'Visual marker for an accepting/final state in `F`' },
        ],
        rememberHook: 'DFA = 5-tuple `(Q, Σ, δ, q0, F)` with ONE deterministic next state per `(state, symbol)`!',
        checkQuestion: 'What do the 5 components of `(Q, Σ, δ, q0, F)` stand for, and how is empty string `ε` evaluated? Ready for Topic 2?',
      },
      {
        title: '2. NFA (NDFA), Regex-to-FA & Python `automata` Library',
        subtopics: ['NFA Power Set Transitions δ -> P(Q)', 'Epsilon (ε) Jump Transitions', 'Thompson Regex Rules (R+S, RS, R*)', 'automata.fa DFA/NFA API', 'Stepwise State Tracing & Validation'],
        analogy:
          'A DFA must follow one rail track; an NFA can split into multiple clones simultaneously (`{q0, q1}`) and jump across `ε` bridges for free!',
        explanation:
          'An **NFA (Non-Deterministic Finite Automaton)** relaxes DFA strictness so `δ: Q × (Σ ∪ {ε}) -> P(Q)` returns a **set of possible next states** and permits free **`ε` (empty-string `""`)** transitions, dead ends (missing transitions), or multiple outgoing edges for the same symbol. Any regular expression compiles into an NFA via three structural rules: **Union (`R + S`)** builds parallel branches, **Concatenation (`R S`)** chains end-to-start, and **Kleene Star (`R*`)** wraps a loop with `ε` bypass/repeat arrows. In Python\'s `automata-lib`, `DFA(...)` and `NFA(...)` expose `.accepts_input()`, `.read_input()`, `.read_input_stepwise()`, and `.validate()`.',
        snippet: `# Classic automata-lib syntax:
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
        examples: [
          {
            label: 'Normal Case: Pure Python NFA Simulation with Power-Set States',
            code: `nfa = {
    'q0': {'0': {'q0'}, '1': {'q0', 'q1'}},
    'q1': {'0': {'q2'}},
    'q2': {},
}
active = {'q0'}
for ch in "110":
    active = {nxt for st in active for nxt in nfa[st].get(ch, set())}
print("Active:", sorted(active), "| Accept '10' suffix:", 'q2' in active)`,
            expectedOutput: "Active: ['q0', 'q2'] | Accept '10' suffix: True",
            whyItWorks: 'On each symbol, every active state fans out to all target states in `P(Q)`; reaching `q2` in `active` accepts strings ending in `"10"`.',
          },
          {
            label: 'Edge/Trap Case: Epsilon (ε) Closure Allowing Zero-Input Skip',
            code: `nfa_eps = {'q0': {'': {'q1'}, 'a': {'q0'}}, 'q1': {'b': {'q2'}}, 'q2': {}}

def eps_closure(states):
    stack, res = list(states), set(states)
    while stack:
        for nxt in nfa_eps[stack.pop()].get('', set()):
            if nxt not in res:
                res.add(nxt); stack.append(nxt)
    return res

cur = eps_closure({'q0'})
for ch in "b":
    cur = eps_closure({n for s in cur for n in nfa_eps[s].get(ch, set())})
print("After 'b':", sorted(cur), "Accept:", 'q2' in cur)`,
            expectedOutput: "After 'b': ['q2'] Accept: True",
            whyItWorks: '`eps_closure({q0})` hops across the free `""` edge to `{q0, q1}` before reading `"b"`, letting `"b"` reach accepting `q2`.',
          },
          {
            label: 'Real Mini-Scenario: Stepwise DFA Audit (Like read_input_stepwise)',
            code: `delta = {'q0': {'0': 'q0', '1': 'q1'}, 'q1': {'0': 'q0', '1': 'q2'}, 'q2': {'0': 'q2', '1': 'q1'}}
st = 'q0'
trace = [st]
for ch in "01":
    st = delta[st][ch]
    trace.append(st)
print("Path:", " -> ".join(trace), "| Final ok:", st in {'q1'})`,
            expectedOutput: 'Path: q0 -> q0 -> q1 | Final ok: True',
            whyItWorks: 'Recording each transition yields the exact state trajectory `q0 -> q0 -> q1` for debugging state machines.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'δ -> P(Q)', meaning: 'NFA transition returns a subset of states (Power Set)' },
          { symbol: "'' (empty key)", meaning: 'Represents `ε` jump in `automata.fa.nfa.NFA`' },
          { symbol: 'read_input_stepwise', meaning: 'Yields the exact sequence of visited states for debugging' },
        ],
        rememberHook: 'NFA differs from DFA in 3 ways: `ε`-edges allowed, zero/missing transitions allowed, multiple edges with the same symbol allowed!',
        checkQuestion: 'How do NFA transitions differ from DFA transitions, and what do `R + S`, `R S`, and `R*` mean in Regex-to-NFA? Ready for Topic 3?',
      },
      {
        title: '3. SymPy Foundations: Symbols, Rational & .evalf()',
        subtopics: ['Computer Algebra System (CAS) Exactness', 'Symbol() & symbols("x y")', 'Exact Fractions via Rational(p, q)', 'Exact Constants (pi, E, oo)', 'Numerical Approximation via .evalf()'],
        analogy:
          'Normal Python `1 / 2 + 1 / 3` immediately smashes numbers into `0.8333333333333333`. SymPy keeps `5/6` exact until you explicitly ask for `.evalf()`.',
        explanation:
          '**SymPy** is a pure-Python **Computer Algebra System (CAS)** that manipulates math symbols algebraically without losing precision to binary floats. Always declare algebraic variables first via `x = sym.Symbol("x")` or `x, y = sym.symbols("x y")`. Construct exact fractions using **`sym.Rational(p, q)`** (because bare `1 / 2` evaluates as a Python float `0.5` before SymPy ever sees it!). SymPy also provides exact constants **`sym.pi`**, **`sym.E`** (`sym.exp(1)`), and infinity **`sym.oo`**. Only when you finally want a decimal approximation, call **`.evalf()`** (optionally passing digit count like `.evalf(6)`).',
        snippet: `import sympy as sym

a = sym.Rational(1, 2)
b = sym.Rational(1, 3)
print(a + b)                      # 5/6 (exact!)

x, y = sym.symbols('x y')
print(x + y + x - y)              # 2*x
print(round(float(sym.pi.evalf()), 4)) # 3.1416`,
        examples: [
          {
            label: 'Normal Case: Exact Rational Arithmetic & Algebraic Cancellation',
            code: `import sympy as sym

x, y = sym.symbols('x y')
frac = sym.Rational(1, 2) + sym.Rational(1, 3)
expr = (x + 2*y) + (3*x - 2*y)
print(frac, "|", expr)`,
            expectedOutput: '5/6 | 4*x',
            whyItWorks: '`Rational` avoids `0.833333...` float rounding, and `symbols` lets SymPy cancel `+2*y` and `-2*y` symbolically.',
          },
          {
            label: 'Edge/Trap Case: Python Float 1/2 vs sym.Rational(1, 2)',
            code: `import sympy as sym

x = sym.Symbol('x')
float_trap = (1 / 2) * x
exact_expr = sym.Rational(1, 2) * x
print(float_trap, "|", exact_expr)`,
            expectedOutput: '0.5*x | x/2',
            whyItWorks: 'Python evaluates `1 / 2` to `0.5` before multiplying `x`; `sym.Rational(1, 2)` keeps exact `x/2` fraction form.',
          },
          {
            label: 'Real Mini-Scenario: Exact Pi Radians & .evalf() Precision Control',
            code: `import sympy as sym

area = sym.pi * sym.Rational(3, 2) ** 2
print("Exact:", area, "| Approx:", area.evalf(5))`,
            expectedOutput: 'Exact: 9*pi/4 | Approx: 7.0686',
            whyItWorks: 'SymPy keeps `9*pi/4` symbol-exact through algebraic steps and computes 5 significant digits only when `.evalf(5)` is called.',
          },
        ],
        symbolBreakdown: [
          { symbol: "symbols('x y')", meaning: 'Declares symbolic variables for algebraic manipulation' },
          { symbol: 'Rational(p, q)', meaning: 'Exact fraction `p/q` with zero float rounding loss' },
          { symbol: 'expr.evalf()', meaning: 'Evaluates symbolic constant/expression into floating-point' },
          { symbol: 'sym.pi / sym.oo', meaning: 'Exact symbolic `pi` and mathematical infinity' },
        ],
        rememberHook: 'Always declare unknowns via `symbols()` first; keep fractions exact with `Rational(p, q)`!',
        checkQuestion: 'Why does `(1/2) * x` produce `0.5*x` while `sym.Rational(1, 2) * x` produces `x/2`? Ready for Topic 4?',
      },
      {
        title: '4. SymPy Calculus, Algebra, Solvers & Symbolic Matrices',
        subtopics: ['Limits (limit(f, x, a))', 'Derivatives (diff(f, x, n))', 'Indefinite & Definite Integrals & .series()', 'expand, simplify, trigsimp & factor', 'Eq() + solve() / solveset() / satisfiable()', 'Symbolic Matrix Operations'],
        analogy:
          'SymPy is like having a pocket mathematician inside Python who knows derivatives, integrals, Taylor series, trig identities, and symbolic matrices.',
        explanation:
          'SymPy\'s core scientific toolkit spans four areas. In **Calculus**, compute **`limit(expr, x, a)`**, **`diff(expr, x, n)`** (nth derivative), **`integrate(expr, x)`** (antiderivative) or definite **`integrate(expr, (x, a, b))`**, and Taylor expansions via **`.series(x, 0, n)`**. In **Algebra**, manipulate expressions using **`expand()`**, **`simplify()`**, **`trigsimp()`**, and **`factor()`**. For **Equations & Logic**, write **`Eq(lhs, rhs)`** inside **`solve()`** or **`solveset()`** (never `=` inside `solve`!), and check boolean logic via `satisfiable()`. Finally, **`sym.Matrix`** multiplies, inverts, and computes determinants even when entries contain symbolic variables like `x` and `y`!',
        snippet: `import sympy as sym
x = sym.Symbol('x')

print(sym.limit(sym.sin(x) / x, x, 0))        # 1
print(sym.diff(3 * x**2 + 1, x))              # 6*x
print(sym.integrate(6*x**3 + 2*x**2 + 3*x, (x, 0, 1))) # 11/3
print(sym.simplify(sym.sin(x)**2 + sym.cos(x)**2))     # 1
print(sym.solve(sym.Eq(x + 1, 3), x))         # [2]
print(sym.Matrix([[1, 2], [3, 4], [0, 3]]) * sym.Matrix([2, 2]))`,
        examples: [
          {
            label: 'Normal Case: Limit, Derivative & Definite Integral',
            code: `import sympy as sym

x = sym.Symbol('x')
print("lim:", sym.limit(sym.sin(x) / x, x, 0))
print("d/dx:", sym.diff(3 * x**2 + 1, x))
print("int:", sym.integrate(6*x**3 + 2*x**2 + 3*x, (x, 0, 1)))`,
            expectedOutput: 'lim: 1\nd/dx: 6*x\nint: 11/3',
            whyItWorks: 'SymPy evaluates the classic `sin(x)/x` limit to `1`, differentiates symbolically to `6*x`, and returns exact rational `11/3`.',
          },
          {
            label: 'Edge/Trap Case: Higher-Order Derivative diff(f, x, n) & Eq() Solver',
            code: `import sympy as sym

x = sym.Symbol('x')
d2 = sym.diff(x**4, x, 2)
roots = sym.solve(sym.Eq(x**2 - 9, 0), x)
print("2nd deriv:", d2, "| roots:", roots)`,
            expectedOutput: '2nd deriv: 12*x**2 | roots: [-3, 3]',
            whyItWorks: 'Passing integer `2` as the third argument to `diff` computes the 2nd derivative (`12*x**2`), and `Eq(lhs, rhs)` cleanly represents `x**2 - 9 = 0`.',
          },
          {
            label: 'Real Mini-Scenario: Symbolic Matrix Determinant & Trig Simplification',
            code: `import sympy as sym

x = sym.Symbol('x')
M = sym.Matrix([[sym.cos(x), -sym.sin(x)], [sym.sin(x), sym.cos(x)]])
print("det:", sym.simplify(M.det()))`,
            expectedOutput: 'det: 1',
            whyItWorks: 'The 2D rotation matrix determinant is `cos(x)**2 + sin(x)**2`, which `sym.simplify()` collapses to `1` for any angle `x`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'diff(f, x, n)', meaning: 'nth derivative of symbolic expression `f` with respect to `x`' },
          { symbol: 'integrate(f, (x, a, b))', meaning: 'Definite integral from `a` to `b` (omit bounds for antiderivative)' },
          { symbol: 'Eq(lhs, rhs)', meaning: 'Symbolic equation `lhs = rhs` passed into `solve()` / `solveset()`' },
          { symbol: 'sym.Matrix([...])', meaning: 'Matrix supporting exact symbolic arithmetic and determinants' },
        ],
        rememberHook: '`limit`, `diff`, `integrate`, `series`, `expand`, `simplify`, `solve`, `Matrix` — the complete SymPy toolkit!',
        checkQuestion: 'How do you compute a definite integral from `0` to `1` vs an indefinite integral in SymPy, and why wrap equations in `sym.Eq(...)`? Ready for Memory Trace & Python Lab 7?',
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
        'Automata Exam Question: Convert a Regex like `(ab)* + ba` into an NFA using `R + S`, `RS`, `R*` rules.',
        'SymPy Cheat Sheet: `limit()`, `diff()`, `integrate()`, `series()`, `expand()`, `simplify()`, `trigsimp()`, `Eq() + solve()`, `Matrix()`.',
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
        subtopics: ['Event Loop vs Linear Scripts', 'Python GUI Options (tkinter, PyQt, wxPython)', '4-Step Tkinter App Lifecycle', 'Callback Registration (command=fn vs fn())', 'messagebox Dialogs & root.geometry()'],
        analogy:
          'A waiter in a restaurant (`mainloop()`) stands ready until a customer clicks a bell (`Event`), then runs that table’s assigned handler (`command=fn`).',
        explanation:
          'Unlike linear batch scripts that run top-to-bottom and exit, **Event-Driven** GUIs wait inside an infinite **Event Loop** where user clicks, key presses, and timer triggers dictate what runs next. Python bundles **`tkinter`** (wrapping Tk/Tcl; alternatives include `wxPython`, `PyQt`, and `JPython`). Every Tkinter app follows four exact steps: first `import tkinter as tk`, second create the root window `root = tk.Tk()`, third instantiate widgets and position them, and fourth call `root.mainloop()` to start listening for events. When wiring button handlers, pass the function reference **without parentheses** (`command=hello`), because writing `command=hello()` calls the function once at startup and passes `None` as the callback!',
        snippet: `import tkinter as tk
from tkinter import messagebox

def hello():
    messagebox.showinfo("GUI Event Demo", "Button Demo")

root = tk.Tk()                    # Step 2: Create window
root.geometry("200x200")
btn = tk.Button(root, text="Fire Me", command=hello) # Pass fn ref, no ()!
btn.pack()                        # Step 3: Geometry manager
# root.mainloop()                 # Step 4: Start infinite event loop`,
        examples: [
          {
            label: 'Normal Case: Registering & Firing a Button Callback Handler',
            code: `events = []
def on_submit():
    events.append("Submitted!")

button_cfg = {"text": "Save", "command": on_submit}
button_cfg["command"]()
print("Callback fired:", events)`,
            expectedOutput: "Callback fired: ['Submitted!']",
            whyItWorks: 'Storing `on_submit` without `()` binds the callable object so the event loop invokes it only when the click occurs.',
          },
          {
            label: 'Edge/Trap Case: command=fn() Fires Immediately at Widget Creation',
            code: `log = []
def clicked():
    log.append("RUN")
    return None

cb = clicked()     # Trap: simulates command=clicked()!
print("Before click:", log, "| Stored callback:", cb)`,
            expectedOutput: "Before click: ['RUN'] | Stored callback: None",
            whyItWorks: 'Adding `()` runs `clicked()` immediately before any user clicks and binds `command=None`, leaving future clicks dead.',
          },
          {
            label: 'Real Mini-Scenario: Event Loop Dispatch Queue (Click & Quit)',
            code: `queue = ["CLICK:btn1", "KEY:Enter", "QUIT"]
handlers = {"CLICK:btn1": lambda: "Opened", "KEY:Enter": lambda: "Saved"}
for ev in queue:
    if ev == "QUIT":
        print("Loop exited")
        break
    print(handlers[ev]())`,
            expectedOutput: 'Opened\nSaved\nLoop exited',
            whyItWorks: 'This mirrors `root.mainloop()` polling incoming events and dispatching matching callbacks until a quit event closes the window.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'tk.Tk()', meaning: 'Creates the main top-level GUI window object' },
          { symbol: 'command=hello', meaning: 'Event callback reference (never `command=hello()`!)' },
          { symbol: 'root.mainloop()', meaning: 'Infinite event dispatcher polling user mouse/keyboard input' },
        ],
        rememberHook: 'Import -> `Tk()` -> widgets + layout -> `mainloop()`. Never write `()` in `command=fn` or it fires once at startup!',
        checkQuestion: 'What are the 4 steps of a Tkinter app, and what happens if you accidentally write `command=hello()`? Ready for Topic 2?',
      },
      {
        title: '2. Geometry Managers: pack(), grid() & place()',
        subtopics: ['pack(side, fill, expand)', 'grid(row, column, columnspan, rowspan)', 'padx/pady vs ipadx/ipady Padding', 'place(x, y, relx, rely, anchor)', 'Never Mix pack() & grid() in Same Parent'],
        analogy:
          '`pack()` stacks boxes against a wall, `grid()` drops items into Excel spreadsheet cells (`row`/`column`), and `place()` pins items at exact `(x, y)` coordinates.',
        explanation:
          'Tkinter positions widgets using three geometry managers. **`pack()`** stacks widgets along edges (`side=TOP/BOTTOM/LEFT/RIGHT`, `fill=NONE/X/Y/BOTH`, `expand=True/False`). **`grid()`** aligns widgets in a 2D table (`row`, `column`, `columnspan`, `rowspan`), adding outer margins with `padx`/`pady` and inner border padding with `ipadx`/`ipady`. **`place()`** sets exact pixels (`x`, `y`) or fractional proportions (`relx`, `rely`, `relwidth`, `relheight` in `0.0..1.0`) anchored via `anchor=NW/CENTER`. **Critical Rule:** NEVER mix `pack()` and `grid()` inside the same parent container — Tkinter raises a `TclError` (use separate `tk.Frame` containers if you want both)!',
        snippet: `import tkinter as tk
root = tk.Tk()

# Grid form layout (never call .pack() on root if using .grid() on root!):
tk.Label(root, text="Name:").grid(row=0, column=0, padx=6, pady=4)
entry = tk.Entry(root)
entry.grid(row=0, column=1, padx=6, pady=4)
tk.Button(root, text="Submit").grid(row=1, column=0, columnspan=2)`,
        examples: [
          {
            label: 'Normal Case: 2D Grid Form Coordinates & Columnspan Calculation',
            code: `layout = [
    ("Label", 0, 0, 1),
    ("Entry", 0, 1, 1),
    ("Submit", 1, 0, 2),
]
for name, r, c, span in layout:
    print(f"{name}: row={r} cols={c}..{c + span - 1}")`,
            expectedOutput: 'Label: row=0 cols=0..0\nEntry: row=0 cols=1..1\nSubmit: row=1 cols=0..1',
            whyItWorks: '`columnspan=2` lets the Submit button span columns `0` and `1` cleanly below the Label/Entry pair.',
          },
          {
            label: 'Edge/Trap Case: Guarding Against Mixing pack() & grid() in Same Parent',
            code: `managers = {}
def place_widget(parent, mgr):
    if parent in managers and managers[parent] != mgr:
        return f"TclError: {parent} already uses {managers[parent]}"
    managers[parent] = mgr
    return f"OK: {mgr} on {parent}"

print(place_widget("root", "pack"))
print(place_widget("root", "grid"))
print(place_widget("subframe", "grid"))`,
            expectedOutput: 'OK: pack on root\nTclError: root already uses pack\nOK: grid on subframe',
            whyItWorks: 'Mixing `pack` and `grid` directly in `"root"` fails with `TclError`, whereas placing `"grid"` inside a child `"subframe"` succeeds cleanly.',
          },
          {
            label: 'Real Mini-Scenario: Responsive Centering with place(relx, rely)',
            code: `win_w, win_h = 400, 300
relx, rely = 0.5, 0.25
px, py = int(win_w * relx), int(win_h * rely)
print(f"Center-top anchor placed at ({px}, {py})")`,
            expectedOutput: 'Center-top anchor placed at (200, 75)',
            whyItWorks: 'Relative coordinates (`relx=0.5, rely=0.25`) automatically rescale widget positions whenever the window dimensions change.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'pack(fill=BOTH)', meaning: 'Stretches widget horizontally and vertically to fill available space' },
          { symbol: 'grid(row, column)', meaning: '2D table layout with `columnspan` & `padx/ipadx`' },
          { symbol: 'place(relx=0.5)', meaning: 'Fractional/pixel positioning with compass `anchor`' },
          { symbol: 'padx vs ipadx', meaning: 'External margin outside widget vs internal padding inside border' },
        ],
        rememberHook: 'Pick ONE of `pack()` or `grid()` per parent container — mixing both in the same frame errors Tkinter!',
        checkQuestion: 'How do `padx`/`pady` differ from `ipadx`/`ipady`, and how can you safely use `pack()` and `grid()` in the same app? Ready for Topic 3?',
      },
      {
        title: '3. Interactive Form & Drawing Widgets (Entry, Check/Radio, Scale, Spinbox, Canvas)',
        subtopics: ['Label, Button & Entry (.get())', 'Independent Checkbuttons (Own IntVar)', 'Mutually Exclusive Radiobuttons (Shared IntVar)', 'Scale Slider & DoubleVar (from_, to)', 'Spinbox Discrete Bounds', 'Vector Drawing on Canvas (create_line, create_arc)'],
        analogy:
          '`Checkbutton` holds independent checkboxes (each gets its own `IntVar`); `Radiobutton` shares ONE `IntVar` across siblings so only one radio dot stays lit!',
        explanation:
          'Tkinter provides specialized widgets backed by observable state variables (`IntVar`, `DoubleVar`, `StringVar`). Use **`Entry`** (`entry.get()`) for single-line text input, **`Checkbutton`** with a **separate `IntVar()`** per option (`onvalue=1, offvalue=0`), and **`Radiobutton`** linking sibling options (`Red`, `Blue`, `Green`) to **ONE shared `IntVar()`** with distinct `value=1, 2, 3` so selecting one automatically unselects the others. Use **`Scale`** (`from_=1, to=50`) with `DoubleVar()` for smooth numeric sliders, **`Spinbox`** for stepped numeric/list choices, and **`Canvas`** (`create_line(x1, y1, x2, y2)`, `create_arc(...)`) for custom 2D vector drawing.',
        snippet: `import tkinter as tk
root = tk.Tk()

choice = tk.IntVar(value=1)       # Shared IntVar makes radios mutually exclusive
tk.Radiobutton(root, text="Red", variable=choice, value=1).grid(row=0)
tk.Radiobutton(root, text="Blue", variable=choice, value=2).grid(row=1)

c = tk.Canvas(root, bg="blue", height=250, width=300)
c.create_arc(10, 50, 240, 210, start=0, extent=150, fill="red")
c.create_line(10, 10, 200, 200, fill="white")`,
        examples: [
          {
            label: 'Normal Case: Shared IntVar Radiobutton vs Independent Checkbuttons',
            code: `radio_var = 1
checks = {"Python": 0, "CPP": 0}
radio_var = 2                      # Selecting option 2 replaces 1
checks["Python"] = 1               # Toggle Python on
checks["CPP"] = 1                  # Toggle CPP on independently
print("Radio:", radio_var, "| Checks:", checks)`,
            expectedOutput: "Radio: 2 | Checks: {'Python': 1, 'CPP': 1}",
            whyItWorks: 'Because all Radiobuttons share one `IntVar`, selecting `2` overwrites `1`, whereas independent Checkbuttons can both hold `1`.',
          },
          {
            label: 'Edge/Trap Case: Clamping Scale / Spinbox Out-of-Range Values',
            code: `def set_scale(val, low=1.0, high=50.0):
    return max(low, min(high, float(val)))

print(set_scale(36), set_scale(-10), set_scale(99))`,
            expectedOutput: '36.0 1.0 50.0',
            whyItWorks: 'A Tkinter `Scale(from_=1, to=50)` clamps values within its configured `[low, high]` bounds automatically.',
          },
          {
            label: 'Real Mini-Scenario: Canvas Bounding-Box Arc & Line Coordinates',
            code: `x1, y1, x2, y2 = 10, 50, 240, 210
width = x2 - x1
height = y2 - y1
center = ((x1 + x2) // 2, (y1 + y2) // 2)
print(f"Arc box {width}x{height} centered at {center}")`,
            expectedOutput: 'Arc box 230x160 centered at (125, 130)',
            whyItWorks: '`Canvas.create_arc(x1, y1, x2, y2, ...)` inscribes the ellipse inside the top-left `(10, 50)` to bottom-right `(240, 210)` rectangle.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'IntVar / DoubleVar', meaning: 'Observable Tkinter state variables read via `.get()` / `.set()`' },
          { symbol: 'Radiobutton', meaning: 'Mutually exclusive group sharing one `variable=`' },
          { symbol: 'Canvas.create_arc', meaning: 'Draws geometric shapes inside a pixel bounding box' },
          { symbol: 'Entry.get()', meaning: 'Reads current text string typed into single-line input box' },
        ],
        rememberHook: 'Separate `IntVar` per `Checkbutton`; ONE shared `IntVar` across all `Radiobutton`s in a group!',
        checkQuestion: 'Why must sibling `Radiobutton` widgets share one `IntVar`, whereas `Checkbutton` widgets use separate `IntVar`s? Ready for Topic 4?',
      },
      {
        title: '4. Menus, Separators & Slide Exam Gotchas',
        subtopics: ['Menubutton & Menu Attachment', 'tearoff=0 Floating Menu Fix', 'add_command, add_checkbutton & add_separator', 'Lowercase import tkinter Gotcha', 'Empty command= SyntaxError Trap'],
        analogy:
          '`Menubutton` is the "File" header button on a toolbar, while `Menu` holds the dropdown items (`New`, `Open`, separator bar, `Exit`).',
        explanation:
          'Build dropdown toolbars using `mb = tk.Menubutton(root, text="File")`, attach `menu = tk.Menu(mb, tearoff=0)` (`tearoff=0` hides the legacy dashed tear-off line!), link them via `mb["menu"] = menu`, and populate entries with `.add_command(label=..., command=...)`, `.add_checkbutton(...)`, and `.add_separator()`. Watch for two classic Python 3 Tkinter syntax traps: module names are strictly lowercase (`import tkinter as tk`, NEVER `Import tKinter`), and leaving a keyword argument blank (`command=`) triggers an immediate `SyntaxError`!',
        snippet: `import tkinter as tk
root = tk.Tk()

mb = tk.Menubutton(root, text="File")
mb.grid(row=0, column=0)
menu = tk.Menu(mb, tearoff=0)     # tearoff=0 disables dashed tear-off line
mb["menu"] = menu
menu.add_command(label="Create new", command=lambda: print("New!"))
menu.add_separator()
menu.add_command(label="Exit", command=root.quit)`,
        examples: [
          {
            label: 'Normal Case: Building & Invoking a Menu Command Table',
            code: `menu_items = [
    ("Create new", lambda: "NEW_DOC"),
    ("---", None),
    ("Exit", lambda: "QUIT"),
]
for label, cmd in menu_items:
    print(label, "->", cmd() if cmd else "SEPARATOR")`,
            expectedOutput: 'Create new -> NEW_DOC\n--- -> SEPARATOR\nExit -> QUIT',
            whyItWorks: 'Commands map menu labels to callback functions while separators act as non-clickable visual dividers.',
          },
          {
            label: 'Edge/Trap Case: Checking Valid Lowercase tkinter Module & Callables',
            code: `bad_imports = ["Import tKinter", "import Tkinter", "import tkinter as tk"]
valid = [line for line in bad_imports if line.startswith("import tkinter")]
print("Valid Python 3:", valid)`,
            expectedOutput: "Valid Python 3: ['import tkinter as tk']",
            whyItWorks: 'Python is case-sensitive and renamed Python 2 `Tkinter` to lowercase `tkinter` in Python 3.',
          },
          {
            label: 'Real Mini-Scenario: Menu Checkbutton Toggle State Model',
            code: `view_opts = {"Status Bar": True, "Line Numbers": False}
view_opts["Line Numbers"] = not view_opts["Line Numbers"]
print(sorted(view_opts.items()))`,
            expectedOutput: "[('Line Numbers', True), ('Status Bar', True)]",
            whyItWorks: 'Menu checkbuttons maintain toggleable boolean flags just like standalone Checkbuttons inside a dropdown menu.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Menu(..., tearoff=0)', meaning: 'Removes dashed floating menu bar in Tk dropdowns' },
          { symbol: 'add_separator()', meaning: 'Draws a horizontal divider line inside a `Menu`' },
          { symbol: 'add_command', meaning: 'Binds a menu item label to a callback handler' },
        ],
        rememberHook: 'Always lowercase `import tkinter`, disable dashed lines with `tearoff=0`, and never leave `command=` empty!',
        checkQuestion: 'What does `tearoff=0` do on a Tkinter `Menu`, and why do `Import tKinter` and `command=` fail? Ready for Memory Trace & Python Lab 8?',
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
        'Tkinter Exam Favorite: List any 6 Tkinter widgets (`Label`, `Button`, `Entry`, `Canvas`, `Checkbutton`, `Radiobutton`, `Scale`, `Spinbox`, `Menubutton`) and explain the 3 geometry managers (`pack`, `grid`, `place`).',
        'Tkinter Common Typo Check: Never write mixed-case `Import tKinter` or leave `command=` blank — always write lowercase `import tkinter as tk` and supply a callable!',
      ],
      underTheHood: [
        'Every Tkinter call crosses from Python into an embedded Tcl/Tk C interpreter loop; `root.mainloop()` yields to OS window events without spinning 100% CPU.',
      ],
    },
  },
];
