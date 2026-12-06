import type { LessonData } from '../../types/curriculum';

export const PYTHON_TRACK_LESSONS: LessonData[] = [
  {
    id: 'ch-24',
    chapterNumber: 1,
    trackId: 7,
    language: 'python',
    title: 'Python Basics, Types & Operators',
    subtitle: 'Interpreter, comments/docstrings, dynamic typing, input/print, // vs /, in & bitwise',
    mentalModel:
      'Unlike C++ where you declare a fixed box type BEFORE putting a value inside, Python works like sticky notes: `x = 10` sticks the name tag `x` onto an object in memory — you can move the sticky note to `"India"` anytime!',
    keyTakeaways: [
      'Python is Interpreted (executes line-by-line without an ahead-of-time binary), Dynamically Typed, and runs cleanly in Interactive mode, `.py` scripts, or Google Colab.',
      'Comments use `#` for single lines and triple quotes `"""..."""` immediately inside functions/modules as documentation strings (Docstrings).',
      '`input()` ALWAYS returns a `str` — wrap with `int(input())` or `float(input())` for math! Use `print(..., sep=" ", end="\\n")` and `"Hi" * 3`.',
      'Math gotchas: `/` ALWAYS gives float (`23 / 2 == 11.5`), `//` floors toward negative infinity (`-11 // 3 == -4`), `**` is exponent (`2 ** 3 == 8`), and use English keywords `and`, `or`, `not`, `in`.',
    ],
    conceptSteps: [
      {
        title: '1. Interpreter, Colab, Comments (#) & Docstrings (""")',
        analogy:
          'A C++ compiler translates the whole book before printing; Python acts like a live simultaneous interpreter reading one sentence at a time.',
        explanation:
          'Created by Guido van Rossum (first released 1991), Python runs source code line-by-line using an interpreter (great in Google Colab notebooks or `.py` script mode). Syntax errors stop execution immediately when a rule is broken (missing `:`); Runtime errors crash mid-run (dividing by zero). Write `#` for comments and `"""What this function does."""` for Docstrings.',
        snippet: `def add(a, b):
    """Return the sum of two values."""
    # Single-line comment ignored by Python
    return a + b

print("Python" * 2)      # Repeats string: PythonPython
print("I", "Love", "Py") # Comma inserts space automatically`,
        symbolBreakdown: [
          { symbol: '# comment', meaning: 'Single-line comment ignored by Python' },
          { symbol: '"""Docstring"""', meaning: 'Triple-quoted documentation string stored on a function/module' },
          { symbol: '"ABC" * 3', meaning: 'String repetition -> "ABCABCABC"' },
        ],
        rememberHook: 'C++ compiles whole file first; Python interprets line-by-line. `#` = comment, `"""..."""` = docstring.',
      },
      {
        title: '2. Dynamic Typing, Binding, int/float/complex & Strings',
        analogy:
          'In C++, variables are welded metal boxes (`int x`). In Python, variables are luggage tags tied to objects — rebinding `a = "India"` just moves the tag!',
        explanation:
          'Identifiers use letters, digits, or `_` (never start with a digit, never a keyword like `def`, `elif`, `lambda`, `None`). Python numbers never overflow `int` (arbitrary precision!), use `float` for decimals, and `2 + 3j` (NO space before `j`!) for `complex`. Strings are Unicode sequences supporting negative indexes: `s[-1]` is the LAST letter!',
        snippet: `a = 100
b = 90.5
c = 2 + 3j
name = "Python"

x = y = z = 10          # Chained assignment
v1, v2, v3 = 1, 2.5, "Ram" # Multiple assignment

print(type(c), name[0], name[-1]) # <class 'complex'> P n`,
        symbolBreakdown: [
          { symbol: 'type(x)', meaning: 'Reveals the runtime class of the object tagged by x' },
          { symbol: 's[-1]', meaning: 'Negative indexing counts backward from the end (-1 = last char)' },
          { symbol: '2 + 3j', meaning: 'Built-in complex number (note: j, not i, and no space!)' },
        ],
        rememberHook: 'Python `int` has unlimited digits; `s[-1]` always grabs the last character!',
      },
      {
        title: '3. Input/Output Functions & Formatting',
        analogy:
          '`input()` hands you text inside a sealed envelope (even if the user typed `42`, Python hands you `"42"`). Open the math value with `int(...)`!',
        explanation:
          'Always remember `input()` returns `str`. Adding `"4" + "2"` gives `"42"`, NOT `6`! Wrap it: `age = int(input())`. `print(v1, v2, sep="-", end="!")` customizes the glue (`sep`) and trailing ending (`end`, default newline). Python supports classic `%` formatting (`"%.2f" % val`) and clean f-strings (`f"{val:.2f}"`).',
        snippet: `# Reading typed input & formatting:
marks = int("85") # int(input()) converts string to integer
avg = 87.456

print("A", "B", "C", sep="-", end=" | ")
print("Avg=%.2f" % avg) # Avg=87.46`,
        symbolBreakdown: [
          { symbol: 'int(input())', meaning: 'Converts typed text into an integer for arithmetic' },
          { symbol: 'sep="..." / end="..."', meaning: 'Controls separator between items and character at line end' },
          { symbol: '"%.2f" % x', meaning: 'Formats float to 2 decimal places (or f"{x:.2f}")' },
        ],
        rememberHook: '`input()` ALWAYS returns text (`str`). Forget `int(...)` and `"5" + "5"` becomes `"55"`!',
      },
      {
        title: '4. Python Operators: // vs /, **, and/or/not, in & Bitwise',
        analogy:
          'Single slash `/` is exact decimal pizza sharing; double slash `//` rounds DOWN to the floor below (even on negative numbers, `-11 // 3` floors to `-4`!).',
        explanation:
          'Unlike C++, `/` ALWAYS returns a `float` (`23 / 2 == 11.5`), while `//` does floor division (`23 // 2 == 11`, `-11 // 3 == -4`). Power uses `**` (`2 ** 3 == 8`), NOT `^` (`^` is Bitwise XOR just like C++!). Logical operators are words (`and`, `or`, `not`), NOT `&&`/`||`/`!`. Membership operators `in` / `not in` check if an item exists inside a string or collection.',
        snippet: `print(23 / 2, 23 // 2, -11 // 3) # 11.5 11 -4
print(2 ** 4, 5 ^ 3)             # 16 6 (power vs XOR!)
print("am" in "I am working")    # True
print(ord("A"), (12 << 2))       # 65 48`,
        symbolBreakdown: [
          { symbol: '/ vs //', meaning: '/ is true float division; // is floor division (rounds toward -infinity)' },
          { symbol: '** vs ^', meaning: '** is exponentiation (2**3=8); ^ is Bitwise XOR!' },
          { symbol: 'in / not in', meaning: 'Tests membership inside a string, list, tuple, set, or dict' },
          { symbol: 'ord(ch)', meaning: 'Returns integer Unicode/ASCII code point (e.g. ord("A") == 65)' },
        ],
        rememberHook: 'In Python: `^` is XOR (NOT power — use `**`!), and `-11 // 3` floors DOWN to `-4`!',
      },
    ],
    memoryHooks: [
      {
        question: 'What is the difference between `23 / 2`, `23 // 2`, and `-11 // 3` in Python?',
        answer: '`23 / 2 = 11.5` (float), `23 // 2 = 11` (floor), `-11 // 3 = -4` (floors toward -infinity, NOT -3!).',
      },
      {
        question: 'What does `"5" * 3` produce vs `int("5") * 3`?',
        answer: '`"5" * 3` repeats the string `"555"`; `int("5") * 3` multiplies numerically to `15`.',
      },
      {
        question: 'Why does `2 ^ 3` evaluate to `1` instead of `8` in Python?',
        answer: '`^` is Bitwise XOR (`010 ^ 011 = 001`), NOT power! Exponentiation uses `2 ** 3 == 8`.',
      },
    ],
    predictBeforeRun: {
      prompt: 'Look closely at this beginner bug. What happens when the user types `5` and `3` into `input()` without `int(...)`?',
      brokenCode: `a = input()
b = input()
print(a + b) # Expects 8, what does it print?!`,
      fixedCode: `a = int(input())
b = int(input())
print(a + b)`,
      options: [
        '8',
        '"53" (string concatenation because input() always returns str!)',
        'TypeError crash',
        '5.3',
      ],
      correctIndex: 1,
      explanation:
        '`input()` ALWAYS returns a `str`. The `+` operator joins strings (`"5" + "3" -> "53"`). Wrap with `int(input())` before doing math!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 1,
        caption: '`x = 10` creates an `int(10)` object on the Heap and binds name `x` to it.',
        codeExcerpt: 'x = 10; y = x',
        cells: [
          { id: 'nx', name: 'x (name ref)', type: 'ref', value: '-> Heap 0x5010', address: 'Frame', region: 'stack', pointsTo: 'h10' },
          { id: 'ny', name: 'y (name ref)', type: 'ref', value: '-> Heap 0x5010', address: 'Frame', region: 'stack', pointsTo: 'h10' },
          { id: 'h10', name: 'int object', type: 'int', value: '10', address: '0x5010', region: 'heap', note: 'Shared immutable object' },
        ],
      },
      {
        step: 2,
        line: 2,
        caption: 'Rebinding `x = "Py"` moves ONLY `x`’s tag to a new `str` object — `y` stays pointing to `10`!',
        codeExcerpt: 'x = "Py"',
        cells: [
          { id: 'nx', name: 'x (name ref)', type: 'ref', value: '-> Heap 0x5080', address: 'Frame', region: 'stack', pointsTo: 'hpy' },
          { id: 'ny', name: 'y (name ref)', type: 'ref', value: '-> Heap 0x5010', address: 'Frame', region: 'stack', pointsTo: 'h10' },
          { id: 'h10', name: 'int object', type: 'int', value: '10', address: '0x5010', region: 'heap' },
          { id: 'hpy', name: 'str object', type: 'str', value: '"Py"', address: '0x5080', region: 'heap', note: 'Dynamic typing swapped the tag target!' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to read two integers `a`, `b`, print exact `/` ratio (`%.2f`), floor division `//`, and power `**`:',
      lines: [
        'a = int(input())',
        'b = int(input())',
        'print("%.2f" % (a / b), a // b, a ** 2)',
      ],
      correctOrder: [0, 1, 2],
      hint: 'Convert both inputs to int first, then compute /, //, and **.',
    },
    challenge: {
      title: 'Python Lab 1: Input, Division, Power & Membership',
      prompt:
        'Read three lines from stdin: integer `a`, integer `b` (`b != 0`), and a text word `w`. On line 1 print `a / b` rounded to 2 decimal places (`"%.2f" % (a / b)`), `a // b`, and `a ** 2` separated by spaces. On line 2 print `True` or `False` for `"py" in w.lower()` followed by a space and `ord(w[0])`.',
      starterFiles: {
        'main.py': `a = int(input())
b = int(input())
w = input().strip()

# TODO: line 1 -> a/b (2 decimals), a//b, a**2
# TODO: line 2 -> ("py" in w.lower()) and ord(w[0])
`,
      },
      solutionCode: `a = int(input())
b = int(input())
w = input().strip()

print("%.2f" % (a / b), a // b, a ** 2)
print("py" in w.lower(), ord(w[0]))
`,
      testCases: [
        { id: 't1', tier: 'basic', label: 'Positive floor + contains py', stdin: '23\n2\nPython\n', expectedStdout: '11.50 11 529\nTrue 80' },
        { id: 't2', tier: 'edge', label: 'Negative floor division (-11 // 3)', stdin: '-11\n3\nCode\n', expectedStdout: '-3.67 -4 121\nFalse 67' },
        { id: 't3', tier: 'stress', label: 'Negative power + lowercase', stdin: '-4\n2\npy\n', expectedStdout: '-2.00 -2 16\nTrue 112', isHidden: true },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot Python Syntax & Operator Traps',
      context: 'Select ALL lines that fail or do the wrong math in Python 3.',
      lines: [
        '1_score = 95',
        'c = 2 + 3 j',
        'power_val = 2 ^ 3',
        'msg = "Hello" + 5',
        'ok = "a" in "cat"',
      ],
      acceptedLines: [0, 1, 2, 3],
      explanation:
        'Line 1 starts identifier with a digit (`1_score`); Line 2 puts a space between `3` and `j` in complex literal (`2 + 3j`); Line 3 uses XOR `^` instead of `**`; Line 4 adds `str + int` (TypeError—use `str(5)`!). Only Line 5 is valid.',
      fixSnippet: `score_1 = 95
c = 2 + 3j
power_val = 2 ** 3
msg = "Hello" + str(5)
ok = "a" in "cat"`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Contrast a Compiler vs an Interpreter (like C++ vs Python), and explain why `input()` needs `int(...)` and how `/` differs from `//`.',
      rubricKeywords: ['interpreter', 'line', 'string', 'int', 'float', 'floor'],
      sampleChecklist: [
        'Compiler translates the whole program first; Interpreter executes statement-by-statement.',
        'input() returns str, so arithmetic requires int() or float() conversion.',
        '/ returns a float, whereas // floors toward negative infinity.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Python Floor-Division MCQ Favorite: `-11 // 3 == -4` (NOT `-3`!), because Python floors toward `-infinity`.',
        'Exam Question: Compiler vs Interpreter table + Docstring vs `#` comment rules.',
      ],
      underTheHood: [
        'This app executes your code natively inside WebAssembly CPython 3.12 (Pyodide) with zero server calls.',
      ],
    },
  },
  {
    id: 'ch-25',
    chapterNumber: 2,
    trackId: 7,
    language: 'python',
    title: 'Control Flow, Strings, Lists, Sets & Dicts',
    subtitle: 'Indentation if/elif, for/while else:, slicing, tuples (1,), unique sets & dictionaries',
    mentalModel:
      'Think of Python’s 4 containers like organizing tools: List `[ ]` = editable shelf in order; Tuple `( )` = laminated sealed menu; Set `{1, 2}` = unique badge bin (no duplicates!); Dictionary `{k: v}` = fast phonebook lookup by unique key!',
    keyTakeaways: [
      'Python uses INDENTATION (4 spaces) + colons `:` instead of `{ }` braces. `else` on `for`/`while` runs ONLY if the loop finished normally without `break`!',
      '`slice[start:stop:step]`: `stop` is excluded (`a[1:4]` gives indices 1, 2, 3), and `a[::-1]` reverses a string or list cleanly.',
      'List `[]` is Mutable (can change); Tuple `()` is Immutable (write-protected, single item needs a comma `(1,)`, valid dict key!).',
      'Set `{...}` stores UNIQUE immutable items (`set()` for empty set, because `{}` creates an empty Dict!). `.discard()` avoids KeyError; `.remove()` raises KeyError if missing.',
    ],
    conceptSteps: [
      {
        title: '1. if/elif/else, Indentation & Loop-else',
        analogy:
          'Instead of `{ }` braces, Python draws invisible fence walls using indentation — move one tab left, and you stepped outside the `if` or loop!',
        explanation:
          'Check ranges with `if ... elif ... else:`. Truthiness treats `0`, `""`, `[]`, `{}`, `None`, and `False` as false. Loop through ranges with `for i in range(start, stop, step):` (`stop` excluded!). Uniquely in Python, a `for` or `while` can have an `else:` block that runs ONLY when NO `break` fired (super clean for search loops!). Use `pass` as an empty placeholder.',
        snippet: `nums = [4, 7, 9]
for x in nums:
    if x == 5:
        print("Found 5")
        break
else:
    print("No Break: 5 missing") # Runs because break never happened!`,
        symbolBreakdown: [
          { symbol: 'elif', meaning: 'Short for "else if" in Python condition chains' },
          { symbol: 'range(1, 6)', meaning: 'Generates 1, 2, 3, 4, 5 (stops BEFORE 6!)' },
          { symbol: 'for ... else:', meaning: 'Runs ONLY if loop finished naturally without hitting break' },
        ],
        rememberHook: 'Loop `else:` = "NO-BREAK clause" — it runs ONLY if `break` was skipped!',
      },
      {
        title: '2. Strings & Mutable Lists + Slicing [start:stop:step]',
        analogy:
          'Slicing `[start:stop:step]` cuts a ribbon between scissors marks `start` and `stop` (never including `stop`). Writing `b = a` only ties another string to the SAME balloon (`a.copy()` buys a new balloon)!',
        explanation:
          'Lists `[10, "India", 3.5]` can mix types, grow/shrink (`.append()`, `.pop()`), and slice (`a[1:4]`, `a[::-1]` reverses, `a[-3:]` last 3). Built-ins: `len`, `sum`, `min`, `max`, `sorted` (returns a NEW sorted list without altering original), `enumerate`, `all`, `any`. Warning: `b = a` aliases the SAME list — mutating `b[0]` mutates `a[0]`! Use `b = a.copy()` or `b = a[:]`.',
        snippet: `a = [9, 8, 7, 6, 5, 4]
print(a[0:3], a[::-1]) # [9, 8, 7]  [4, 5, 6, 7, 8, 9]

orig = [5, 1, 9]
s_copy = sorted(orig)  # orig stays [5, 1, 9]!
alias = orig
clone = orig.copy()
print(s_copy, clone)`,
        symbolBreakdown: [
          { symbol: 'a[start:stop:step]', meaning: 'Slice from start up to stop-1 stepping by step' },
          { symbol: 'sorted(lst)', meaning: 'Returns a new sorted list while keeping lst unchanged' },
          { symbol: 'a.copy() vs b = a', meaning: 'copy() makes an independent shallow clone; = shares the same list' },
        ],
        rememberHook: '`sorted(a)` leaves `a` untouched. Slice `a[start:stop]` stops ONE BEFORE `stop`!',
      },
      {
        title: '3. Immutable Tuples () & the Single-Item (1,) Trap',
        analogy:
          'A List is a whiteboard you can erase; a Tuple is printed under laminated plastic — faster, write-protected, and allowed as a Dictionary key!',
        explanation:
          'Tuples use parentheses `t = (10, 20, 30)`. Once created, you cannot add or reassign elements (`t[0] = 9` -> TypeError). CRITICAL: a 1-element tuple MUST end with a comma `t1 = (5,)` — without the comma, `(5)` is just the integer `5`! If a tuple contains a mutable list `t = (1, [4, 5])`, the inner list items can still change (`t[1][0] = 42`).',
        snippet: `not_a_tuple = (5)
real_tuple = (5,)
print(type(not_a_tuple), type(real_tuple)) # <class 'int'> <class 'tuple'>

t = (1, 2, [4, 5])
t[2][0] = 42 # Valid because t[2] is a mutable list!
print(t)`,
        symbolBreakdown: [
          { symbol: '(x,)', meaning: 'Single-element tuple MUST include trailing comma' },
          { symbol: 'list() / tuple()', meaning: 'Convert cleanly back and forth between mutable list and tuple' },
        ],
        rememberHook: 'Empty? `()`. One item? `(x,)` with trailing comma! Tuple = immutable -> safe Dict key!',
      },
      {
        title: '4. Unique Sets & Key-Value Dictionaries',
        analogy:
          'A Set is a bouncer who drops duplicates at the door; a Dictionary is a coat check giving each unique ticket (`key`) its matching coat (`value`).',
        explanation:
          'Create an empty set with `set()` (NOT `{}` — `{}` is an empty `dict`!). Sets eliminate duplicates, disallow mutable items (`list`), and support `.add()`, `.discard(x)` (no crash if missing) vs `.remove(x)` (crashes if missing), `s1 | s2` (union), `s1 & s2` (intersection), `issubset`/`isdisjoint`, and `frozenset` (completely immutable set). Dictionaries `d = {"day1": 420}` require immutable unique keys (`str`, `int`, `tuple`), with `.get(k)` and `.pop(k)`.',
        snippet: `s = {1, 2, 2, 3}
s.discard(99)          # Safe: no error even though 99 absent
empty_set = set()      # NEVER {} (that's dict!)

d = {"A": 90, "B": 80}
d["C"] = 95            # Insert or update
print(sorted(s), d.get("Z", -1)) # [1, 2, 3] -1`,
        symbolBreakdown: [
          { symbol: 'set() vs {}', meaning: 'set() creates empty set; {} creates empty dictionary!' },
          { symbol: 'discard vs remove', meaning: 'discard(x) ignores missing items; remove(x) raises KeyError' },
          { symbol: 'd.get(k, default)', meaning: 'Safe lookup returning default instead of crashing with KeyError' },
        ],
        rememberHook: '`{}` is a DICT! Use `set()` for empty set. `discard()` never crashes on missing items!',
      },
    ],
    memoryHooks: [
      {
        question: 'What creates an empty Set vs an empty Dictionary in Python?',
        answer: '`set()` creates an empty Set; `{}` creates an empty Dictionary!',
      },
      {
        question: 'Why does `(10)` have type `int` while `(10,)` has type `tuple`?',
        answer: 'Python needs the trailing comma `,` inside single-element parentheses to distinguish a 1-item tuple from grouping parentheses.',
      },
      {
        question: 'What is the difference between `s.discard(x)` and `s.remove(x)` on a Set?',
        answer: 'Both remove `x` if present; if `x` is missing, `discard(x)` does nothing while `remove(x)` raises a `KeyError`.',
      },
    ],
    predictBeforeRun: {
      prompt: 'Trace `for-else` AND list aliasing (`b = a`): what gets printed?',
      brokenCode: `a = [1, 2, 3]
b = a
b[0] = 99
for x in a:
    if x == 50:
        break
else:
    print("A:", a[0], "LoopDone")`,
      fixedCode: `a = [1, 2, 3]
b = a.copy() # Separate copy so edits to b leave a intact!
b[0] = 99
print("A:", a[0], "B:", b[0])`,
      options: [
        'Nothing prints because else is skipped',
        'A: 99 LoopDone (b modified shared list a, and break never fired so else ran!)',
        'A: 1 LoopDone',
        'SyntaxError on for-else',
      ],
      correctIndex: 1,
      explanation:
        '`b = a` binds both names to the SAME list object (`a[0]` becomes `99`). And since `50` was never found, `break` never ran — triggering the `else:` block!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 1,
        caption: '`a = [1, 2, 3]; b = a` ties TWO labels to ONE mutable Heap list.',
        codeExcerpt: 'a = [1, 2, 3]\nb = a',
        cells: [
          { id: 'va', name: 'a', type: 'ref', value: '-> List @ 0x6100', address: 'Frame', region: 'stack', pointsTo: 'hlst' },
          { id: 'vb', name: 'b', type: 'ref', value: '-> List @ 0x6100', address: 'Frame', region: 'stack', pointsTo: 'hlst' },
          { id: 'hlst', name: 'list object', type: 'list', value: '[1, 2, 3]', address: '0x6100', region: 'heap', note: 'Mutating through b hits a too!' },
        ],
      },
      {
        step: 2,
        line: 3,
        caption: 'After `c = a.copy()`, `c` gets its OWN independent list on the Heap.',
        codeExcerpt: 'b[0] = 99; c = a.copy(); c[0] = 7',
        cells: [
          { id: 'va', name: 'a', type: 'ref', value: '-> 0x6100', address: 'Frame', region: 'stack', pointsTo: 'hlst' },
          { id: 'vb', name: 'b', type: 'ref', value: '-> 0x6100', address: 'Frame', region: 'stack', pointsTo: 'hlst' },
          { id: 'vc', name: 'c', type: 'ref', value: '-> 0x6240', address: 'Frame', region: 'stack', pointsTo: 'hc' },
          { id: 'hlst', name: 'shared list', type: 'list', value: '[99, 2, 3]', address: '0x6100', region: 'heap' },
          { id: 'hc', name: 'copied list', type: 'list', value: '[7, 2, 3]', address: '0x6240', region: 'heap', note: 'Independent shallow copy' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to parse comma-separated words into a deduplicated sorted list and count vowels in each word:',
      lines: [
        'words = input().strip().split(",")',
        'unique_sorted = sorted(set(words))',
        'counts = {}',
        'for w in unique_sorted:',
        '    counts[w] = len(w)',
        'print(unique_sorted)',
      ],
      correctOrder: [0, 1, 2, 3, 4, 5],
      hint: 'Split string on comma -> deduplicate with set() + sorted() -> build dict in loop -> print.',
    },
    challenge: {
      title: 'Python Lab 2: List Slice, Set Union & Word-Length Dictionary',
      prompt:
        'Read 3 lines from stdin:\nLine 1: comma-separated integers (e.g. `4,1,2,2,9`).\nLine 2: comma-separated integers for a second set (e.g. `2,5`).\nLine 3: comma-separated unique keys + lookup key separated by `|`? Even simpler: comma-separated `k:v` pairs like `a:10,b:20` AND on line 4 a lookup key `k`.\nPrint:\n- Line 1: reversed slice of list 1 (`lst1[::-1]`)\n- Line 2: sorted union of set1 | set2 (`sorted(set1 | set2)`)\n- Line 3: `d.get(k, "MISSING")`',
      starterFiles: {
        'main.py': `lst1 = [int(x) for x in input().strip().split(",")]
lst2 = [int(x) for x in input().strip().split(",")]
pairs = input().strip().split(",")
lookup = input().strip()

# TODO: build set1, set2, dictionary d, then print the 3 outputs
`,
      },
      solutionCode: `lst1 = [int(x) for x in input().strip().split(",")]
lst2 = [int(x) for x in input().strip().split(",")]
pairs = input().strip().split(",")
lookup = input().strip()

set1 = set(lst1)
set2 = set(lst2)
d = {}
for p in pairs:
    k, v = p.split(":")
    d[k] = int(v)

print(lst1[::-1])
print(sorted(set1 | set2))
print(d.get(lookup, "MISSING"))
`,
      testCases: [
        { id: 't1', tier: 'basic', label: 'Reverse + Set union + Found key', stdin: '4,1,2,2,9\n2,5\na:10,b:20\nb\n', expectedStdout: '[9, 2, 2, 1, 4]\n[1, 2, 4, 5, 9]\n20' },
        { id: 't2', tier: 'edge', label: 'Missing dict key', stdin: '7,7\n7\nred:1\nblue\n', expectedStdout: '[7, 7]\n[7]\nMISSING' },
        { id: 't3', tier: 'stress', label: 'Disjoint sets + negative ints', stdin: '-3,0,5\n10,2\nx:99,y:-1\ny\n', expectedStdout: '[5, 0, -3]\n[-3, 0, 2, 5, 10]\n-1', isHidden: true },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot Python Collection & Tuple/Set Traps',
      context: 'Select ALL lines that crash with a TypeError/KeyError or fail to create what the comment expects.',
      lines: [
        'empty = {} # intends to create an empty set',
        'single = (42) # intends to create a 1-item tuple',
        'bad_set = {[1, 2], [3, 4]}',
        'tup = (10, 20)',
        'tup[0] = 99',
        'ok_dict = {(1, 2): "origin"}',
      ],
      acceptedLines: [0, 1, 2, 4],
      explanation:
        'Line 1 creates an empty dict `{}` instead of `set()`; Line 2 creates an `int` `(42)` instead of `(42,)`; Line 3 puts unhashable mutable lists inside a set (`TypeError`); Line 5 tries to mutate an immutable tuple (`TypeError`). Line 6 is valid because tuples can be dict keys!',
      fixSnippet: `empty = set()
single = (42,)
good_set = {(1, 2), (3, 4)}
tup = (10, 20)
ok_dict = {(1, 2): "origin"}`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Compare List, Tuple, Set, and Dictionary (mutability, ordering, duplicates, and valid keys/elements), and explain Python’s loop `else:` clause.',
      rubricKeywords: ['mutable', 'immutable', 'unique', 'duplicate', 'key', 'break'],
      sampleChecklist: [
        'List [] is ordered & mutable; Tuple () is ordered & immutable.',
        'Set {} stores unique immutable items; Dict {k:v} maps unique immutable keys to values.',
        'for/while else: runs only when the loop completes normally without break.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Classic Exam Comparison: List vs Tuple vs Set vs Dictionary table.',
        'Why can a Tuple be a Dictionary key (`{(1, 2): "ok"}`) while a List cannot (`{[1, 2]: "err"}`)? Lists are mutable (unhashable)!',
      ],
      underTheHood: [
        'Python Sets and Dictionaries use O(1) hash tables underneath — which is why `x in my_set` is nearly instant compared to O(N) scanning a list!',
      ],
    },
  },
  {
    id: 'ch-26',
    chapterNumber: 3,
    trackId: 7,
    language: 'python',
    title: 'NumPy Arrays, Slicing & Statistics',
    subtitle: 'ndarray vs list, shape/ndim/dtype/astype, slice views, vectorization, percentile & variance',
    mentalModel:
      'A Python list is a chain of pointers scattered across RAM (each item wearing a heavy type-label jacket); a NumPy `ndarray` packs identical items shoulder-to-shoulder in one flat block so math happens at C-speed without `for` loops!',
    keyTakeaways: [
      'NumPy arrays (`import numpy as np`) store **homogeneous** data in contiguous RAM -> **vectorization** computes `arr * 2` or `arr ** 0.5` across millions of values with zero Python loops.',
      'Inspect shape & type with `.ndim` (dimensions), `.shape` (rows, cols tuple), `.dtype` (element type), and convert safely with `.astype(np.int32)` or `.astype(float)`.',
      '**CRITICAL VIEW TRAP:** Unlike Python lists where `s = a[1:3]` creates a copy, NumPy slices are **VIEWS** sharing the SAME memory — changing `s[0] = 99` mutates the original `arr` unless you write `.copy()`!',
      'Descriptive Stats: `np.percentile(arr, q)` uses `q` in `[0, 100]` (`np.quantile` uses `[0, 1]`), `iqr = p75 - p25`, and variance `np.var(a)` computes mean of squared deviations (`ddof=0`).',
    ],
    conceptSteps: [
      {
        title: '1. Python List vs NumPy ndarray & Creation Functions',
        analogy:
          'A Python list is 1,000 individual gift-wrapped boxes with address tags; a NumPy array is an egg carton storing identical raw numbers side-by-side.',
        explanation:
          'Create `ndarray`s using `np.array(...)`, `np.asarray(...)` (avoids copying if already ndarray), `np.arange(start, stop, step)`, `np.zeros((r, c))`, `np.ones((r, c))`, `np.zeros_like(a)`, and `np.ones_like(a)`. Vectorized math operates element-by-element (`arr * arr`, `1 / arr`, `arr ** 0.5`) — 10x to 100x faster than Python `for` loops!',
        snippet: `import numpy as np

a = np.array([1.0, 4.0, 9.0])
m = np.array([[1, 2, 3], [4, 5, 6]])
print(m.ndim, m.shape, m.dtype) # 2 (2, 3) int64
print(np.sqrt(a))               # [1. 2. 3.] vectorized!`,
        symbolBreakdown: [
          { symbol: '.ndim / .shape', meaning: 'Number of axes (2 for matrix) and tuple of axis lengths ((rows, cols))' },
          { symbol: '.dtype', meaning: 'Single uniform element type (e.g., int64, float64)' },
          { symbol: '.astype(np.int32)', meaning: 'Returns converted array (float -> int truncates decimals!)' },
        ],
        rememberHook: 'Uniform box (`dtype`) + Contiguous RAM = Vectorized math at C speed with NO `for` loop!',
      },
      {
        title: '2. Indexing, 2D Slicing & The Critical Slice-View Rule',
        analogy:
          'A Python list slice prints a photocopy; a NumPy array slice cuts a live skylight window right into the original array — paint through the window and you paint the original wall!',
        explanation:
          'NumPy supports 1D (`arr[2:7:2]` or `slice(2, 7, 2)`) and 2D slicing (`arr2d[row_slice, col_slice]`). Broadcasting fills slices: `arr[5:8] = 12`. To grab the last column as a 2D column vector (from your Unit 5 slide activity!), write `arr2d[:, -1:]`. To avoid accidental edits to the original array, call `arr[1:3].copy()`!',
        snippet: `import numpy as np

arr = np.arange(6)        # [0 1 2 3 4 5]
sub = arr[2:4]            # VIEW (not a copy!)
sub[0] = 999
print(arr)                # [0 1 999 3 4 5] -> ORIGINAL CHANGED!

mat = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
print(mat[:, -1:])        # Last column [[3], [6], [9]]`,
        symbolBreakdown: [
          { symbol: 'mat[r_slice, c_slice]', meaning: 'Comma separates row slice from column slice in 2D arrays' },
          { symbol: 'sub = arr[2:4]', meaning: 'View sharing RAM with arr! Use .copy() for an independent copy' },
          { symbol: 'mat[:, -1:]', meaning: 'All rows `:`, last column kept 2D `-1:`' },
        ],
        rememberHook: 'Python list slice = COPY. NumPy slice = LIVE VIEW into original RAM (`.copy()` to detach)!',
      },
      {
        title: '3. Type Casting with .astype() & Vectorized Scalars',
        analogy:
          'Think of `.astype()` like pouring water (`float64`) into integer ice-cube trays (`np.int32`) — decimals get chopped off cleanly.',
        explanation:
          'Calling `arr.astype(np.int32)` truncates floats toward zero (`3.7 -> 3`, `-2.6 -> -2`). You can also parse string arrays into numbers with `str_arr.astype(float)`. Remember: `.astype()` ALWAYS creates a new array copy rather than editing in place.',
        snippet: `import numpy as np

nums = np.array([3.7, -1.2, -2.6])
print(nums.astype(np.int32)) # [3 -1 -2] truncated

s = np.array(["1.25", "-9.5", "42"])
print(s.astype(float))       # [ 1.25 -9.5  42.  ]`,
        symbolBreakdown: [
          { symbol: 'arr.astype(dtype)', meaning: 'Casts all elements to a new array with target dtype' },
        ],
        rememberHook: '`.astype()` returns a brand-new casted array; floats truncate toward zero (`-2.6 -> -2`).',
      },
      {
        title: '4. Descriptive Statistics: Mean, Percentile, IQR & Variance',
        analogy:
          'Mean & Median find the center of your exam scores; Percentile, IQR (`p75 - p25`), and Variance tell you how widely scores spread out!',
        explanation:
          'NumPy calculates whole-array or axis-wise stats in one call (`axis=0` works down each column; `axis=1` works across each row!). `np.percentile(a, q)` takes `q` from `0` to `100` (`np.percentile(a, 50)` == median!), whereas `np.quantile(a, q)` takes `0.0` to `1.0` (`0.5`). `np.var(a)` computes $\\sigma^2 = \\frac{\\sum (x_i - \\mu)^2}{N}$ (`ddof=0` default).',
        snippet: `import numpy as np

data = np.array([2, 4, 4, 4, 5, 5, 7, 9])
p25 = np.percentile(data, 25)
p75 = np.percentile(data, 75)
print("Med:", np.median(data), "IQR:", p75 - p25, "Var:", np.var(data))`,
        symbolBreakdown: [
          { symbol: 'np.percentile(a, 75)', meaning: '75th percentile (q in 0..100); quantile uses 0..1' },
          { symbol: 'axis=0 vs axis=1', meaning: '0 = collapse down rows (per column); 1 = collapse across columns (per row)' },
          { symbol: 'np.var(a)', meaning: 'Population variance by default (ddof=0); pass ddof=1 for sample variance' },
        ],
        rememberHook: 'Axis rule: `axis=0` goes DOWN columns (v); `axis=1` goes ACROSS rows (->).',
      },
    ],
    memoryHooks: [
      {
        question: 'Why are NumPy arrays 10x–100x faster than Python lists for math?',
        answer: 'NumPy stores uniform-type elements in one contiguous C-style RAM block, avoiding per-element Python object/pointer indirection and enabling vectorized math.',
      },
      {
        question: 'If `s = arr[1:4]` on a NumPy array and you run `s[0] = 999`, what happens to `arr[1]`?',
        answer: '`arr[1]` ALSO becomes `999` because NumPy slicing returns a View, not a copy!',
      },
      {
        question: 'In `np.percentile(mat, 50, axis=0)`, does `axis=0` summarize each row or each column?',
        answer: '`axis=0` summarizes down each COLUMN; `axis=1` summarizes across each ROW.',
      },
    ],
    predictBeforeRun: {
      prompt: 'Predict what `print(arr)` outputs after modifying `slice_view` in NumPy!',
      brokenCode: `import numpy as np
arr = np.arange(5)      # [0, 1, 2, 3, 4]
slice_view = arr[1:4]   # [1, 2, 3]
slice_view[:] = 77
print(arr)`,
      fixedCode: `import numpy as np
arr = np.arange(5)
safe_copy = arr[1:4].copy()
safe_copy[:] = 77
print(arr) # Original stays [0 1 2 3 4]!`,
      options: [
        '[0 1 2 3 4] (unchanged, just like Python lists)',
        '[0 77 77 77 4] (NumPy slices are live Views into original memory!)',
        '[77 77 77]',
        'TypeError: slices cannot be assigned scalars',
      ],
      correctIndex: 1,
      explanation:
        'Unlike Python lists, NumPy basic slicing returns a **View** sharing the exact same buffer! Assigning scalar `77` broadcasts across indices 1, 2, 3 in `arr`.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 2,
        caption: '`arr = np.arange(5)` allocates one flat contiguous buffer `[0, 1, 2, 3, 4]` on the Heap.',
        codeExcerpt: 'arr = np.arange(5)',
        cells: [
          { id: 'varr', name: 'arr', type: 'ndarray(5,)', value: '-> Buffer 0x8000', address: 'Frame', region: 'stack', pointsTo: 'buf' },
          { id: 'buf', name: 'C Buffer [0..4]', type: 'int64[5]', value: '[0, 1, 2, 3, 4]', address: '0x8000', region: 'heap', note: 'Contiguous homogeneous block!' },
        ],
      },
      {
        step: 2,
        line: 3,
        caption: '`s = arr[1:4]` points INSIDE the SAME buffer at offset +8 bytes (`0x8008`) — ZERO copy created!',
        codeExcerpt: 's = arr[1:4]; s[:] = 77',
        cells: [
          { id: 'varr', name: 'arr', type: 'ndarray(5,)', value: '-> 0x8000', address: 'Frame', region: 'stack', pointsTo: 'buf2' },
          { id: 'vs', name: 's (slice View)', type: 'ndarray(3,)', value: '-> 0x8008 (shared!)', address: 'Frame', region: 'stack', pointsTo: 'buf2' },
          { id: 'buf2', name: 'Shared Buffer', type: 'int64[5]', value: '[0, 77, 77, 77, 4]', address: '0x8000', region: 'heap', note: 'Write through view updated indices 1..3' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to create a `3x3` NumPy array, slice the last 2 elements of the middle row, and print the variance of the whole array:',
      lines: [
        'import numpy as np',
        'arr2d = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])',
        'mid_tail = arr2d[1, 1:]',
        'print(mid_tail)',
        'print("%.2f" % np.var(arr2d))',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'import numpy as np -> create 3x3 array -> slice row index 1 cols 1: -> print slice -> print variance.',
    },
    challenge: {
      title: 'Python Lab 3: NumPy 2D Slicing & Descriptive Stats',
      prompt:
        'Read two integers `r` and `c`, followed by `r` space-separated lines of `c` integers each.\nBuild a 2D `np.array` `mat` (dtype `int`). Print:\n- Line 1: `"shape=" + str(mat.shape)`\n- Line 2: the last row sliced (`mat[-1, :].tolist()` or `list(mat[-1, :])`)\n- Line 3: column-wise means rounded to 2 decimals formatted cleanly (`" ".join("%.2f" % x for x in np.mean(mat, axis=0))`)\n- Line 4: `"p50=%.2f var=%.2f" % (np.percentile(mat, 50), np.var(mat))`',
      starterFiles: {
        'main.py': `import numpy as np

r = int(input())
c = int(input())
rows = []
for _ in range(r):
    rows.append([int(x) for x in input().split()])

mat = np.array(rows)
# TODO: print shape, last row list, axis=0 column means, and overall p50 + var
`,
      },
      solutionCode: `import numpy as np

r = int(input())
c = int(input())
rows = []
for _ in range(r):
    rows.append([int(x) for x in input().split()])

mat = np.array(rows)
print("shape=" + str(mat.shape))
print(mat[-1, :].tolist())
print(" ".join("%.2f" % x for x in np.mean(mat, axis=0)))
print("p50=%.2f var=%.2f" % (np.percentile(mat, 50), np.var(mat)))
`,
      testCases: [
        { id: 't1', tier: 'basic', label: '2x3 matrix from Unit 5', stdin: '2\n3\n1 2 3\n4 5 6\n', expectedStdout: 'shape=(2, 3)\n[4, 5, 6]\n2.50 3.50 4.50\np50=3.50 var=2.92' },
        { id: 't2', tier: 'edge', label: 'Uniform 2x2 matrix', stdin: '2\n2\n5 5\n5 5\n', expectedStdout: 'shape=(2, 2)\n[5, 5]\n5.00 5.00\np50=5.00 var=0.00' },
        { id: 't3', tier: 'stress', label: '3x2 negative & positive', stdin: '3\n2\n2 4\n4 4\n5 5\n', expectedStdout: 'shape=(3, 2)\n[5, 5]\n3.67 4.33\np50=4.00 var=1.00', isHidden: true },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot NumPy Axis & Slice-View Mistakes',
      context: 'Select ALL lines that cause unintended mutation or Type/Axis mistakes.',
      lines: [
        'import numpy as np',
        'a = np.array([10, 20, 30, 40])',
        'b = a[1:3]',
        'b[0] = 999 # developer assumes a[1] stays 20!',
        'm = np.array([[1, 2], [3, 4]])',
        'col_means = np.mean(m, axis=2)',
      ],
      acceptedLines: [3, 5],
      explanation:
        'Line 4 mutates `a[1]` to `999` because `b = a[1:3]` is a View (should use `b = a[1:3].copy()`). Line 6 crashes with `AxisError: axis 2 is out of bounds for array of dimension 2` (`m` only has `axis=0` and `axis=1`).',
      fixSnippet: `import numpy as np
a = np.array([10, 20, 30, 40])
b = a[1:3].copy()
b[0] = 999 # a stays intact!
m = np.array([[1, 2], [3, 4]])
col_means = np.mean(m, axis=0)`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain why NumPy `ndarray` beats Python lists on large numerical datasets, why NumPy slices can mutate the original array, and what `axis=0` vs `axis=1` means.',
      rubricKeywords: ['homogeneous', 'contiguous', 'view', 'copy', 'column', 'row'],
      sampleChecklist: [
        'ndarray packs uniform dtype items contiguously in RAM for vectorized C-speed ops.',
        'Slicing a NumPy array returns a View sharing memory unless .copy() is called.',
        'axis=0 computes down each column; axis=1 computes across each row.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Slide Activity: Given `arr2d = np.array([[1,2,3],[4,5,6],[7,8,9]])`, last column as 2D is `arr2d[:, -1:]` -> `[[3],[6],[9]]`; last 2 elements of middle row is `arr2d[1, 1:]` -> `[5, 6]`.',
        'Remember: `np.percentile(arr, 75)` == `np.quantile(arr, 0.75)`.',
      ],
      underTheHood: [
        'Pyodide loads compiled WebAssembly wheels for `numpy` right into your browser RAM on first import — zero backend server needed.',
      ],
    },
  },
  {
    id: 'ch-27',
    chapterNumber: 4,
    trackId: 7,
    language: 'python',
    title: 'Pandas Series, DataFrames, Query & Apply',
    subtitle: 'Series & DataFrame, loc/iloc, isnull/notnull, query(), apply(axis=0 vs 1) & NumPy vs Pandas',
    mentalModel:
      'Think of a spreadsheet in Excel: one named column is a **Pandas Series**, and the whole sheet with labeled rows & columns (possibly mixing text names and float ages!) is a **Pandas DataFrame**.',
    keyTakeaways: [
      'Pandas builds on NumPy for **tabular/labeled data**: `Series` = 1D column with index labels; `DataFrame` = 2D table of rows and columns.',
      'Select columns via `df["Age"]` or `df[["Name", "Age"]]`; select rows via `.loc[label]` (by row label!) vs `.iloc[pos]` (by integer index `0, 1, ...`).',
      'Inspect missing `np.nan` gaps with `df.isnull()` / `df.notnull()`. Filter rows cleanly with `df.query("age > 35")`.',
      '`df.apply(fn, axis=0)` passes each **column** (down index); `df.apply(fn, axis=1)` passes each **row** (across columns)! Pandas shines on heterogeneous tables; NumPy shines on pure numeric matrix math.',
    ],
    conceptSteps: [
      {
        title: '1. Series & DataFrame Creation (with Named Indexes)',
        analogy:
          'A `Series` is like a single column sticky-noted with row labels (`day1 -> 420`); a `DataFrame` glues multiple columns together into a full Excel table.',
        explanation:
          'Build a `Series` from a list (`pd.Series([1, 7, 2], index=["x", "y", "z"])`) or dictionary (`pd.Series({"day1": 420, "day2": 380})`). Build a `DataFrame` from a dictionary of equal-length lists (`pd.DataFrame(data)`), a list of lists, or `pd.read_csv("file.csv")`. Pass `index=[...]` to name your rows.',
        snippet: `import pandas as pd

cal = pd.Series([420, 380], index=["day1", "day2"])
df = pd.DataFrame({
    "name": ["Sally", "Mary", "John"],
    "age": [50, 40, 30]
}, index=["r1", "r2", "r3"])

print(cal["day2"], df["age"].tolist()) # 380 [50, 40, 30]`,
        symbolBreakdown: [
          { symbol: 'pd.Series(list, index=...)', meaning: '1D labeled array like one table column' },
          { symbol: 'pd.DataFrame(dict)', meaning: '2D table where dict keys become column headers' },
          { symbol: 'pd.read_csv(path)', meaning: 'Reads CSV file directly into a DataFrame' },
        ],
        rememberHook: 'Series = 1 Column (`dict` keys = row index). DataFrame = Full Table (`dict` keys = column names)!',
      },
      {
        title: '2. Selecting Columns, .loc[] vs .iloc[], and isnull()',
        analogy:
          '`.loc["day2"]` asks the librarian by **NAME label**; `.iloc[1]` asks by **shelf NUMBER** (`i` = integer position)!',
        explanation:
          'Select one column as a Series with `df["age"]`, or multiple columns as a smaller DataFrame with double brackets `df[["name", "age"]]`. Use `df.loc["r2"]` for row labels (or a list `df.loc[["r1", "r2"]]`), and `df.iloc[1]` for 0-based integer positions. Missing values (`np.nan`) are flagged `True`/`False` using `df.isnull()` or `df.notnull()`.',
        snippet: `import pandas as pd
import numpy as np

df = pd.DataFrame({"score": [100, np.nan, 95]}, index=["a", "b", "c"])
print(df.loc["a", "score"]) # 100.0 (by label)
print(df.iloc[2, 0])        # 95.0 (by 0-based integer pos)
print(df["score"].isnull().sum()) # 1 missing value`,
        symbolBreakdown: [
          { symbol: 'df[["c1", "c2"]]', meaning: 'Double brackets select multiple columns as a DataFrame' },
          { symbol: '.loc[label]', meaning: 'Selects rows/cols by label name' },
          { symbol: '.iloc[int_idx]', meaning: 'Selects rows/cols by 0-based integer position' },
          { symbol: 'isnull() / notnull()', meaning: 'Boolean mask spotting NaN missing values' },
        ],
        rememberHook: 'Remember `i` in `iloc` stands for **integer position** (`df.iloc[0]`); `loc` looks up **labels**!',
      },
      {
        title: '3. Querying Rows with .query() & Applying with .apply()',
        analogy:
          '`df.query("age > 35")` asks a plain-English SQL filter question; `df.apply(fn, axis=...)` runs a machine across every column (`axis=0`) or every row (`axis=1`)!',
        explanation:
          '`df.query("age > 35")` returns a new filtered DataFrame (default `inplace=False`). `df.apply(np.sqrt)` transforms every element. When using reductions like `np.sum`, `axis=0` (default) sums down each column, returning one result per column (`P: 27, Q: 75`), while `axis=1` sums across columns for each row (`0: 34, 1: 34, ...`). Optional `result_type="expand"` turns returned lists into columns!',
        snippet: `import numpy as np
import pandas as pd

df = pd.DataFrame([[9, 25], [9, 25], [9, 25]], columns=["P", "Q"])
print(df.apply(np.sum, axis=0).to_dict()) # {'P': 27, 'Q': 75}
print(df.apply(np.sum, axis=1).tolist())  # [34, 34, 34]`,
        symbolBreakdown: [
          { symbol: 'df.query("age > 35")', meaning: 'Filters rows matching the boolean string expression' },
          { symbol: 'apply(fn, axis=0)', meaning: 'Applies fn to each COLUMN down row index (0=index)' },
          { symbol: 'apply(fn, axis=1)', meaning: 'Applies fn to each ROW across columns (1=columns)' },
        ],
        rememberHook: 'In `apply`: `axis=0` outputs 1 value per COLUMN; `axis=1` outputs 1 value per ROW!',
      },
      {
        title: '4. Pandas vs NumPy & the Python Data Ecosystem',
        analogy:
          'NumPy is a Formula-1 engine for raw grids of numbers; Pandas is a full pickup truck built ON TOP of NumPy to haul messy labeled tables.',
        explanation:
          'Core Python Data Science: NumPy focuses on homogeneous numerical arrays (`ndarray`), uses less memory, and indexes faster for pure math (`<= 50K` ops); Pandas provides heterogeneous `Series`/`DataFrame` tables (great for 500K+ rows of business/CSV analytics) using more memory. Other key libraries in the ecosystem: **SciPy** (scientific math), **Matplotlib** (plots/charts), **Scikit-learn** (ML), **TensorFlow / PyTorch** (deep learning), **Scrapy** (web crawling).',
        snippet: `# Quick ecosystem cheat sheet:
# - NumPy: fast numerical ndarrays (vectors/matrices)
# - Pandas: tabular Series & DataFrames (CSV/Excel cleanup)
# - Matplotlib: charts & graphs | Scikit-learn: ML models`,
        symbolBreakdown: [
          { symbol: 'NumPy vs Pandas', meaning: 'NumPy = numerical homogeneous arrays (low RAM, fast indexing); Pandas = tabular DataFrames' },
        ],
        rememberHook: 'Pure homogeneous math grids -> **NumPy**. Labeled/mixed columns, missing NaNs, CSV queries -> **Pandas**!',
      },
    ],
    memoryHooks: [
      {
        question: 'In Pandas, when does `df.loc[0]` fail while `df.iloc[0]` still works?',
        answer: 'When your DataFrame has string row labels (e.g. `index=["day1", "day2"]`), `loc[0]` looks for label `0` (KeyError), whereas `iloc[0]` grabs the first row by position!',
      },
      {
        question: 'For a 3x2 DataFrame (`columns=["P", "Q"]`), what shape/labels does `df.apply(np.sum, axis=0)` vs `axis=1` return?',
        answer: '`axis=0` sums down columns returning labels `P, Q`; `axis=1` sums across rows returning labels `0, 1, 2`.',
      },
      {
        question: 'How do you check which cells in a DataFrame contain `np.nan`?',
        answer: '`df.isnull()` (returns `True` where missing; `df.isnull().sum()` counts missing values per column).',
      },
    ],
    predictBeforeRun: {
      prompt: 'Inspect `df = pd.DataFrame({"val": [10, 20]}, index=["x", "y"])`. What happens on `print(df.loc[0])`?',
      brokenCode: `import pandas as pd
df = pd.DataFrame({"val": [10, 20]}, index=["x", "y"])
print(df.loc[0])`,
      fixedCode: `import pandas as pd
df = pd.DataFrame({"val": [10, 20]}, index=["x", "y"])
print(df.iloc[0]) # or df.loc["x"]`,
      options: [
        'Prints val 10 cleanly',
        'KeyError: 0 is not a row label (the labels are "x" and "y" — use iloc[0] or loc["x"]!)',
        'Prints None',
        'Returns column 0',
      ],
      correctIndex: 1,
      explanation:
        '`.loc[]` strictly searches **row labels**! Because the index labels were set to `["x", "y"]`, integer `0` raises `KeyError`. Use `.iloc[0]` for 0-based position.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 3,
        caption: '`df` holds 2 columns `["P", "Q"]` backed by contiguous NumPy blocks under labeled axes.',
        codeExcerpt: 'df = pd.DataFrame([[9, 25], [9, 25]], columns=["P", "Q"])',
        cells: [
          { id: 'cidx', name: 'Row Index', type: 'Index', value: '[0, 1]', address: 'Meta', region: 'static' },
          { id: 'cp', name: 'Series P', type: 'int64[2]', value: '[9, 9]', address: '0x9010', region: 'heap' },
          { id: 'cq', name: 'Series Q', type: 'int64[2]', value: '[25, 25]', address: '0x9030', region: 'heap' },
        ],
      },
      {
        step: 2,
        line: 5,
        caption: '`apply(np.sum, axis=0)` aggregates each column (`P->18, Q->50`); `axis=1` aggregates each row (`0->34, 1->34`).',
        codeExcerpt: 'df.apply(np.sum, axis=0) vs axis=1',
        cells: [
          { id: 'ax0', name: 'axis=0 result', type: 'Series(cols)', value: 'P: 18, Q: 50', address: '0x9100', region: 'heap', note: 'Collapsed rows -> per-column' },
          { id: 'ax1', name: 'axis=1 result', type: 'Series(rows)', value: '0: 34, 1: 34', address: '0x9140', region: 'heap', note: 'Collapsed cols -> per-row' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to build a DataFrame, filter rows where `age > 35` using `.query()`, and print matching names as a list:',
      lines: [
        'import pandas as pd',
        'df = pd.DataFrame({"name": ["Sally", "Mary", "John"], "age": [50, 40, 30]})',
        'filtered = df.query("age > 35")',
        'print(filtered["name"].tolist())',
      ],
      correctOrder: [0, 1, 2, 3],
      hint: 'import pandas -> build DataFrame -> query("age > 35") -> print name list.',
    },
    challenge: {
      title: 'Python Lab 4: DataFrame Query, Missing NaNs & Apply',
      prompt:
        'Read `n` rows from stdin. Each line has `name,age,score` where `score` may be `"NA"` (convert `"NA"` to `np.nan`, otherwise `int`). Build a Pandas `DataFrame` with columns `["name", "age", "score"]`. Print:\n- Line 1: list of names where `age >= 25` using `df.query("age >= 25")["name"].tolist()`\n- Line 2: count of missing scores `int(df["score"].isnull().sum())`\n- Line 3: row-wise sum of `age` and `score` (`score` filled with `0` via `.fillna(0)` inside `[ ["age", "score"] ].apply(np.sum, axis=1).astype(int).tolist()`)',
      starterFiles: {
        'main.py': `import numpy as np
import pandas as pd

n = int(input())
rows = []
for _ in range(n):
    name, age_s, score_s = input().strip().split(",")
    score = np.nan if score_s == "NA" else float(score_s)
    rows.append([name, int(age_s), score])

df = pd.DataFrame(rows, columns=["name", "age", "score"])
# TODO: print queried names list, null count, and axis=1 sum with fillna(0)
`,
      },
      solutionCode: `import numpy as np
import pandas as pd

n = int(input())
rows = []
for _ in range(n):
    name, age_s, score_s = input().strip().split(",")
    score = np.nan if score_s == "NA" else float(score_s)
    rows.append([name, int(age_s), score])

df = pd.DataFrame(rows, columns=["name", "age", "score"])
print(df.query("age >= 25")["name"].tolist())
print(int(df["score"].isnull().sum()))
print(df[["age", "score"]].fillna(0).apply(np.sum, axis=1).astype(int).tolist())
`,
      testCases: [
        { id: 't1', tier: 'basic', label: '3 students with 1 NA score', stdin: '3\nSally,50,100\nMary,40,NA\nJohn,20,80\n', expectedStdout: "['Sally', 'Mary']\n1\n[150, 40, 100]" },
        { id: 't2', tier: 'edge', label: 'None match query + all NA', stdin: '2\nAmy,18,NA\nBob,22,NA\n', expectedStdout: '[]\n2\n[18, 22]' },
        { id: 't3', tier: 'stress', label: 'Boundary age=25 exact', stdin: '2\nJai,25,50\nAnuj,32,75\n', expectedStdout: "['Jai', 'Anuj']\n0\n[75, 107]", isHidden: true },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot Pandas Selection & Axis Mistakes',
      context: 'Select ALL buggy lines in this Pandas script.',
      lines: [
        'import pandas as pd',
        'df = pd.DataFrame({"name": ["A", "B"], "age": [10, 20]}, index=["r1", "r2"])',
        'two_cols = df["name", "age"]',
        'first_row = df.loc[0]',
        'df.query("age > 15") # assumes df itself was modified in place!',
        'col_totals = df[["age"]].apply(sum, axis=0)',
      ],
      acceptedLines: [2, 3, 4],
      explanation:
        'Line 3 misses inner brackets `df[["name", "age"]]` (`KeyError` tuple); Line 4 calls `.loc[0]` instead of `.iloc[0]` or `.loc["r1"]` (`KeyError`); Line 5 forgets `inplace=True` or reassignment `df = df.query(...)`, leaving `df` unchanged!',
      fixSnippet: `two_cols = df[["name", "age"]]
first_row = df.iloc[0]
older = df.query("age > 15")`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain the difference between a Pandas `Series` and `DataFrame`, `.loc` vs `.iloc`, and when you should pick NumPy vs Pandas.',
      rubricKeywords: ['series', 'dataframe', 'label', 'integer', 'tabular', 'numerical'],
      sampleChecklist: [
        'Series is a 1D labeled column; DataFrame is a 2D labeled table.',
        '.loc selects by label name; .iloc selects by 0-based integer position.',
        'Pick NumPy for fast homogeneous numerical math; pick Pandas for labeled/mixed tabular data and CSV cleanup.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Long-Answer Classic: Write the comparison table between **Pandas** and **NumPy** (Tabular DataFrame/Series vs Numerical ndarray, memory efficiency, row scale).',
        'DataFrame Exam Favorite: Trace `df.apply(np.sum, axis=0)` vs `df.apply(np.sum, axis=1)` diagram!',
      ],
      underTheHood: [
        'Under the hood, each homogeneous group of columns in a Pandas DataFrame is stored inside a NumPy BlockManager array.',
      ],
    },
  },
];
