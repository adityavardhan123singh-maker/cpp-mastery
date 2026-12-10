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
      'Think of a Python variable like a **sticky note** stuck onto a value sitting in computer memory (RAM), NOT a rigid welded box! Writing `x = 10` puts the number `10` in memory and sticks the label `x` on it. Later writing `x = "India"` simply peels that sticky note off `10` and sticks it onto `"India"` — no crash, no fixed box size, and every line runs clearly from top to bottom!',
    keyTakeaways: [
      'Python is **Interpreted & Dynamically Typed**: CPython compiles `.py` text into fast bytecode (`.pyc`) and executes line-by-line from top to bottom without declaring variable types upfront.',
      'Code structure uses indentation (spaces, NEVER random leading spaces on line 1!), `#` for ignored single-line comments, and `"""..."""` for saved **Docstrings**.',
      'Master the core types (`int` with unlimited digits, `float` decimals, `complex` `2+3j`, `bool` `True`/`False`, `None`, and indexed `str` text) plus naming rules (no starting with digits, no keywords!).',
      '`input()` ALWAYS returns text (`str`) — wrap with `int(input())` or `float(input())` before doing math! Know `/` (always `float`), `//` (rounds DOWN toward `-infinity`, so `-11 // 3 == -4`), `**` (power, NOT `^`!), `is` vs `==`, `in`, `ord()`, and bitwise shifts.',
    ],
    conceptSteps: [
      {
        title: '1. What Python Is & How Code Actually Runs (.py → .pyc → PVM)',
        subtopics: ['Machine Code 0s/1s', 'Why Python (1991)', 'Compiler vs Interpreter', 'CPython Bytecode (.pyc) + PVM', 'REPL / Script / Notebooks'],
        analogy:
          'Imagine reading a foreign book. A **Compiler** (like C++) translates the ENTIRE book into a finished copy BEFORE you start reading. A Python **Interpreter** sits beside you and translates one sentence at a time live as you read down the page!',
        explanation:
          'Computers only understand electrical `0`s and `1`s (**Machine Code**), so humans write readable languages like **Python** (created by Guido van Rossum, released in 1991) that read close to plain English. When you run a Python file, CPython secretly does two fast steps under the hood: first it checks grammar and compiles your `.py` text into compact **Bytecode** (cached as `.pyc` inside `__pycache__`), and then the **Python Virtual Machine (PVM)** interprets that bytecode step-by-step from top to bottom. Why does this design matter? Because you do NOT have to wait to compile a separate `.exe` binary — you get instant feedback, making Python ideal for **Interactive Mode** (`>>>` testing one line at a time), **Script Mode** (`main.py` saved files), and **Notebooks** (Google Colab / Jupyter mixing notes and code).',
        snippet: `print("Line 1 runs first")
total = 20 + 22
print("Line 3 runs last:", total)`,
        examples: [
          {
            label: 'Top-to-Bottom Execution Order',
            code: `print("Step A")
x = 5 * 3
print("Step B ->", x)`,
            expectedOutput: 'Step A\nStep B -> 15',
            whyItWorks: 'The PVM executes line 1, calculates `5 * 3 = 15` on line 2, and prints `Step B -> 15` on line 3 in strict top-to-bottom order.',
          },
          {
            label: 'Interactive Quick Calculation',
            code: `price = 250
tax = price * 0.18
print("Final Bill:", price + tax)`,
            expectedOutput: 'Final Bill: 295.0',
            whyItWorks: 'Because Python interprets code immediately without building a binary file first, experimenting with live formulas takes one instant run.',
          },
          {
            label: 'Inspecting Compiled Bytecode Instruction Count',
            code: `def greet():
    return "Hi!"

print(greet.__code__.co_code[:4])
print(greet())`,
            expectedOutput: "b'...' (bytes)\nHi!",
            whyItWorks: 'Under the hood, CPython already compiled `greet` into compact bytecode stored on `greet.__code__.co_code` ready for the PVM to execute!',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Interpreter', meaning: 'Executes statements line-by-line right away instead of producing a standalone machine executable first' },
          { symbol: 'print(...)', meaning: 'Built-in function displaying text or values on your screen output' },
          { symbol: '.py -> .pyc', meaning: 'Source text compiled cleanly into cached PVM bytecode automatically by CPython' },
        ],
        rememberHook: 'Source `.py` -> CPython Bytecode `.pyc` -> PVM executes top-to-bottom without compiling a binary first!',
        checkQuestion: 'Can you explain why Python needs no manual compile step like C++, and what `.pyc` bytecode does behind the scenes? Ready for Topic 2?',
      },
      {
        title: '2. The 3 Error Types: Syntax Error vs Runtime Error vs Logical Error',
        subtopics: ['Parse-Time SyntaxError', 'IndentationError', 'Runtime Exceptions (ZeroDivisionError, TypeError)', 'Silent Logical Errors', 'Reading Tracebacks Bottom-Up'],
        analogy:
          '**Syntax Error** = spelling/grammar typo spotted BEFORE your car leaves the driveway. **Runtime Error** = legal driving until you suddenly hit a pothole (`10 / 0`) mid-trip. **Logical Error** = driving smoothly all the way to the WRONG city!',
        explanation:
          'Every programmer encounters errors daily — knowing WHICH kind of error you hit tells you immediately how to fix it. **Syntax Errors** happen BEFORE line 1 even runs because you broke Python\'s grammar rules (like forgetting a closing quote `"hello` or missing `:` after `def`). **IndentationError** is a Syntax Error caused when spaces at the start of a line don\'t match Python\'s block rules. **Runtime Errors (Exceptions)** pass the initial grammar check, run earlier lines cleanly, and then CRASH mid-run on an illegal operation (like `10 / 0` `ZeroDivisionError` or `"Hi" + 5` `TypeError`). When reading a crash **Traceback**, always read the **bottom line FIRST** (error type + exact message) and the line number right above it. **Logical Errors** are the sneakiest: zero error messages appear, yet your answer is wrong because your math or condition logic (`a + b` instead of `(a + b) / 2`) was flawed!',
        snippet: `print("Before error check...")
a = 10
b = 2
# Logical bug trap:
avg_bug = a + b / 2      # Computes 10 + 1.0 = 11.0!
avg_ok = (a + b) / 2     # Computes 12 / 2 = 6.0!
print(avg_bug, avg_ok)`,
        examples: [
          {
            label: 'Syntax Error Caught Before Running Any Line',
            code: `# If you ran: print("Hello   (missing closing quote!)
# Nothing before it runs — Python rejects the whole file:
# SyntaxError: unterminated string literal
print("Fixed syntax runs cleanly!")`,
            expectedOutput: 'Fixed syntax runs cleanly!',
            whyItWorks: 'CPython parses the entire file BEFORE running line 1, so even one missing quote or colon stops execution immediately.',
          },
          {
            label: 'Runtime Error Crashes Mid-Execution',
            code: `print("Step 1 completed")
divisor = 0
if divisor != 0:
    print(10 / divisor)
else:
    print("Blocked ZeroDivisionError!")`,
            expectedOutput: 'Step 1 completed\nBlocked ZeroDivisionError!',
            whyItWorks: 'Notice Step 1 DOES run before hitting `divisor == 0`! Guarding `divisor != 0` prevents the mid-run `ZeroDivisionError` crash.',
          },
          {
            label: 'Silent Logical Error (PEMDAS Mistake)',
            code: `m1, m2 = 80, 90
wrong_avg = m1 + m2 / 2
right_avg = (m1 + m2) / 2
print("Wrong:", wrong_avg, "Right:", right_avg)`,
            expectedOutput: 'Wrong: 125.0 Right: 85.0',
            whyItWorks: 'Both lines run with zero crashes, yet `80 + 90 / 2` divides `90 / 2 = 45` first (`125.0`) instead of `85.0` — a classic Logical Error!',
          },
        ],
        symbolBreakdown: [
          { symbol: 'a + b / 2', meaning: 'Divides b / 2 BEFORE adding a due to operator precedence (silent Logical Error if you wanted average!)' },
          { symbol: '(a + b) / 2', meaning: 'Parentheses force addition first before dividing by 2 -> exact mean' },
          { symbol: 'ZeroDivisionError', meaning: 'Runtime exception thrown if you divide by zero mid-execution' },
        ],
        rememberHook: 'Read Tracebacks from the **bottom line up**! Grammar broken -> SyntaxError; crash mid-run -> RuntimeError; wrong output -> LogicalError.',
        checkQuestion: 'Can you distinguish a Syntax Error (never starts), Runtime Error (crashes mid-run), and Logical Error (wrong answer)? Ready for Topic 3?',
      },
      {
        title: '3. Comments (#), Docstrings ("""), Whitespace & First Functions',
        subtopics: ['No Semicolons or Braces', 'Column-0 Alignment & 4-Space Blocks', '# Single-Line & Inline Comments', '"""Docstrings""" & __doc__', 'def / return Preview', 'String * Repetition'],
        analogy:
          'Think of `#` **Comments** as invisible sticky notes erased before cooking, while a `"""Docstring"""` is the printed official recipe card kept right inside `fn.__doc__` so tools can read it anytime!',
        explanation:
          'Unlike C++ or Java, Python does NOT use semicolons `;` at line ends or `{ }` curly braces around blocks. Simply pressing Enter ends a statement, and **leading spaces (Indentation)** show Python which lines sit inside a block — so top-level statements MUST start at column `0` (zero accidental spaces on line 1!). Writing `#` starts a **Comment**: everything from `#` to the end of that line is completely ignored by Python so humans can note *why* code is written a certain way. Triple quotes `"""..."""` placed as the very first statement inside a module or function form a **Docstring** (Documentation String): unlike `#`, Python stores it inside `__doc__` so `help(add)` prints your instructions cleanly! A `def add(a, b):` block simply names a reusable calculation taking inputs `(a, b)`, indenting its body 4 spaces below `:`, and using `return` to hand back the answer. Also note `"Ha" * 3` repeats text 3 times (`"HaHaHa"`).',
        snippet: `def add(a, b):
    """Return the sum of two values."""
    # Skipped note: add inputs cleanly
    return a + b

print(add(4, 6))          # 10
print(add.__doc__)        # Shows saved docstring!
print("Py" * 3)           # PyPyPy`,
        examples: [
          {
            label: 'Ignoring Comments vs Saving __doc__',
            code: `def double(n):
    """Multiply n by 2 and return it."""
    # Inline note skipped by PVM
    return n * 2

print(double(7), "|", double.__doc__)`,
            expectedOutput: '14 | Multiply n by 2 and return it.',
            whyItWorks: 'Python ignores `# Inline note` completely at runtime, yet preserves the `"""..."""` docstring on `double.__doc__`.',
          },
          {
            label: 'Indentation Defines Block Membership',
            code: `def say_both():
    print("Inside 1")
    print("Inside 2")

say_both()
print("Outside function")`,
            expectedOutput: 'Inside 1\nInside 2\nOutside function',
            whyItWorks: 'Both `Inside` lines sit indented 4 spaces under `def say_both():`, while `Outside function` steps back to column 0.',
          },
          {
            label: 'String Repetition & Multi-Arg print()',
            code: `banner = "=" * 5
print(banner, "MENU", banner)
print("No", "semicolons", "needed!")`,
            expectedOutput: '===== MENU =====\nNo semicolons needed!',
            whyItWorks: 'Multiplying `"=" * 5` repeats `"="`, and separating arguments with commas inside `print(...)` inserts a clean space automatically.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'def add(a, b):', meaning: 'Creates reusable function `add`; colon `:` opens a 4-space indented body' },
          { symbol: '"""Docstring"""', meaning: 'Documentation string stored on `fn.__doc__` (readable via `help(fn)`)' },
          { symbol: '# comment', meaning: 'Human-only note ignored completely by the interpreter' },
          { symbol: '"Py" * 3', meaning: 'Repeats a string N times cleanly ("PyPyPy")' },
        ],
        rememberHook: '`#` = skipped note; `"""..."""` = saved `__doc__`; never put accidental spaces before column-0 top-level lines!',
        checkQuestion: 'Do you see why `#` comments disappear while `"""Docstrings"""` stay saved on `__doc__`, and how 4-space indentation replaces `{ }`? Ready for Topic 4?',
      },
      {
        title: '4. Variables, Sticky-Note Binding (= vs ==), Dynamic Typing & Naming Rules',
        subtopics: ['Variables as Heap Reference Tags', 'Right-to-Left Assignment (=)', 'Dynamic Typing & Rebinding', 'Chained & Multiple Assignment', 'Swap Pattern (a, b = b, a)', '4 Identifier Rules & Keywords'],
        analogy:
          'In C++, `int x` welds a permanent steel integer box. In Python, a variable is a **removable sticky note (`x`)** stuck onto objects sitting in RAM — moving `x = "India"` simply peels the sticky note off `10` and sticks it onto `"India"`!',
        explanation:
          'A **Variable** is a name pointing to an object in computer RAM. Crucially, `=` in Python means **Bind / Assign** — NEVER "equals comparison" (`==` compares values!). Python ALWAYS calculates the **right-hand side FIRST**, then attaches the left-side name to that result (`x = x + 1` reads the old `x`, adds `1`, and moves `x` onto the new sum!). Because Python uses **Dynamic Typing**, values in RAM carry their own type while variable names can rebind to different types anytime. Use **Chained Assignment** (`a = b = c = 0`) to bind 3 names to one value, **Multiple Assignment** (`x, y = 5, 10`) to assign in one line, or swap two variables without a temp variable via `a, b = b, a`! Every variable name (**Identifier**) MUST obey 4 rules: (1) only letters (`a-z`, `A-Z`), digits (`0-9`), and `_` (no spaces, `-`, `@`, `$`); (2) **NEVER start with a digit** (`player1` OK, `1player` = SyntaxError!); (3) **case-sensitive** (`age` != `Age`); and (4) **NEVER use Reserved Keywords** (`if`, `elif`, `else`, `for`, `while`, `def`, `return`, `class`, `True`, `False`, `None`, `and`, `or`, `not`, `in`, `is`, `lambda`, `pass`).',
        snippet: `x = 10                   # Sticky note x attached to int 10
x = "Python"             # Rebinds x cleanly to str "Python"

a = b = c = 0            # Chained assignment
left, right = 10, 20     # Multiple assignment
left, right = right, left # Clean swap!
score_1 = 99             # Valid identifier (_ allowed, letter first)
print(x, a + b, left, right, score_1)`,
        examples: [
          {
            label: 'Right-to-Left Rebinding & Dynamic Typing',
            code: `val = 5
val = val + 3    # Evaluates 5 + 3 = 8 first, moves tag val -> 8
val = "Eight"    # Moves tag val -> "Eight" safely
print(val)`,
            expectedOutput: 'Eight',
            whyItWorks: 'Python evaluates the right side before moving the left label, and dynamic typing allows rebinding a name from `int` to `str`.',
          },
          {
            label: 'One-Line Swap Without a Temporary Variable',
            code: `x, y = 100, 200
x, y = y, x
print("x =", x, "y =", y)`,
            expectedOutput: 'x = 200 y = 100',
            whyItWorks: 'Python builds `(y, x)` = `(200, 100)` completely on the right BEFORE binding `x` and `y` on the left, preventing overwrite!',
          },
          {
            label: 'Case-Sensitivity & Valid Identifier Style',
            code: `user_age = 19
User_Age = 25
level2 = "Intermediate"
print(user_age, User_Age, level2)`,
            expectedOutput: '19 25 Intermediate',
            whyItWorks: '`user_age` and `User_Age` are distinct variables because Python identifiers are case-sensitive, and `level2` starts with a letter.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'x = 10', meaning: 'Binds name x onto int(10) in RAM (always evaluates right side first)' },
          { symbol: 'a = b = 0', meaning: 'Chained assignment giving both names the same value' },
          { symbol: 'left, right = right, left', meaning: 'Clean Python tuple unpacking swap with zero temp variable' },
          { symbol: 'score_1', meaning: 'Valid snake_case identifier (starts with letter, digits only after)' },
        ],
        rememberHook: 'Identifier rules: letters, digits, `_` ONLY; NEVER start with a digit (`1score` crashes!); case-sensitive; NO keywords!',
        checkQuestion: 'Why does `x = x + 1` work cleanly, and why does `1score = 10` throw a SyntaxError? Ready for Topic 5?',
      },
      {
        title: '5. Numeric Types (int, float, complex), bool & None',
        subtopics: ['type(x) Inspection', 'Arbitrary-Precision int & 1_000_000 Underscores', 'float & Scientific Notation (e)', 'complex (2 + 3j Rule)', 'bool (True / False)', 'None (NoneType)'],
        analogy:
          'Why does Python care about Data Types? Because `int` does exact whole-number counting (with infinite digits!), `float` tracks decimal rulers, `complex` holds `(real + imag j)`, `bool` stores yes/no switches, and `None` marks an intentionally empty tray!',
        explanation:
          'Ask Python any object\'s type anytime using `type(x)`. **`int` (Integers):** positive/negative whole numbers with NO decimal point (`-5`, `0`, `1_000_000` — underscores make big numbers readable without changing their value!). Amazing Python feature: **`int` has UNLIMITED digits** and NEVER overflows 32/64-bit boxes! **`float` (Floating-Point):** decimal numbers (`3.14`, `-0.5`, `10.0`) and scientific notation (`2.5e3` = `2500.0`). Because floats store binary fractions, tiny decimals like `0.1 + 0.2` round slightly (`0.30000000000000004` — use `Decimal` later for money!). **`complex`:** native math complex numbers (`2 + 3j`): Python strictly requires **`j`** (NEVER `i`!) and forbids spaces between `3` and `j` (`2 + 3 j` is a SyntaxError!). **`bool` (Booleans):** Capital-first `True` and `False` representing truth values (`True == 1`, `False == 0` under the hood!). **`None` (`NoneType`):** special singleton meaning "no value assigned yet".',
        snippet: `big = 10 ** 30            # Never overflows Python int!
pop = 1_400_000           # Underscores ignored cleanly
ratio = 2.5e2             # 250.0 (float)
c = 2 + 3j                # complex ('j', NO space!)
ok, empty = True, None
print(type(c), c.real, c.imag, ok, empty)`,
        examples: [
          {
            label: 'Unlimited-Precision Python int (Zero Overflow)',
            code: `huge = 10_000_000_000 * 10_000_000_000
print(huge, type(huge))`,
            expectedOutput: "100000000000000000000 <class 'int'>",
            whyItWorks: 'Unlike 32-bit C++ `int` which overflows past 2 billion, Python expands `int` objects dynamically in memory for exact big integers.',
          },
          {
            label: 'Complex Numbers Real & Imaginary Parts',
            code: `z1 = 3 + 4j
z2 = 1 - 2j
print(z1 + z2, (z1 + z2).real, (z1 + z2).imag)`,
            expectedOutput: '(4+2j) 4.0 2.0',
            whyItWorks: 'Python supports complex arithmetic natively as `float` real + `float` imag parts using `j` (with no space before `j`).',
          },
          {
            label: 'Booleans vs Empty None Placeholder',
            code: `is_ready = False
winner = None
print(type(is_ready), type(winner))
print(winner is None)`,
            expectedOutput: "<class 'bool'> <class 'NoneType'>\nTrue",
            whyItWorks: '`True`/`False` and `None` must always start with Capital letters; `None` indicates an empty placeholder cleanly.',
          },
        ],
        symbolBreakdown: [
          { symbol: '1_400_000', meaning: 'Numeric literal separator making huge numbers easy to read' },
          { symbol: '2.5e2', meaning: 'Scientific notation float equal to 2.5 * 100 = 250.0' },
          { symbol: '2 + 3j', meaning: 'Complex literal (uses `j` not `i`, and zero space between `3` and `j`)' },
          { symbol: 'True / False / None', meaning: 'Built-in boolean & null constants (MUST start Capitalized)' },
        ],
        rememberHook: 'Python `int` never overflows; `complex` uses `j` with NO space; `True`, `False`, `None` start Capitalized!',
        checkQuestion: 'Why does `2 + 3 j` fail syntax while `2 + 3j` works, and why do huge numbers never overflow Python `int`? Ready for Topic 6?',
      },
      {
        title: '6. Strings (str), Zero & Negative Indexing, Length & Unicode (ord / chr)',
        subtopics: ['Single vs Double Quotes', 'Concatenation (+) vs Repetition (*)', '0-Based Forward Indexing', 'Negative Backward Indexing (s[-1])', 'IndexError & Immutability', 'len(), ord() & chr()'],
        analogy:
          'Picture a string `"PYTHON"` as 6 numbered train cars: counting forward from the engine starts at **`0`** (`0, 1, 2...`), while counting backward from the caboose starts at **`-1`** (`-1` = last car)!',
        explanation:
          'A **`str` (String)** is an ordered sequence of Unicode characters inside single `\'...\'` or double `"..."` quotes (using `"It\'s fun"` lets single apostrophes live cleanly inside double quotes!). You can glue two strings with `+` (`"Py" + "thon" -> "Python"`), NEVER `"Age: " + 18` (`TypeError`: convert `str(18)` first!), or repeat with `*` (`"A" * 4`). Measure length via **`len(s)`**. Access any individual character via square brackets `s[idx]`: indices start at **`0`** (`s[0]` = first letter, up to `len(s) - 1`), OR count backward via **Negative Indexing** (`s[-1]` = last letter!). Accessing past the ends (like `"Hi"[5]`) throws **`IndexError`**. Crucially, strings are **Immutable**: you cannot overwrite `s[0] = "J"` — you must build a new string instead. Finally, every letter has a standard numeric Unicode/ASCII ID: **`ord("A") == 65`** (`ord("a") == 97`), and **`chr(65) == "A"`** reverses it!',
        snippet: `word = "Python"
print(len(word))            # 6 characters
print(word[0], word[1])     # P y  (0-based forward)
print(word[-1], word[-2])   # n o  (negative backward!)
print(ord("A"), chr(66))    # 65 B (Unicode ID <-> char)`,
        examples: [
          {
            label: 'Grabbing First and Last Character of Any Word',
            code: `city = "Chennai"
print("First:", city[0], "| Last:", city[-1], "| Len:", len(city))`,
            expectedOutput: 'First: C | Last: i | Len: 7',
            whyItWorks: '`city[0]` always grabs index `0`, and `city[-1]` grabs the final character regardless of string length without computing `len(city) - 1`!',
          },
          {
            label: 'ASCII / Unicode Case Offset via ord() & chr()',
            code: `code_upper = ord("A")
code_lower = ord("a")
print(code_upper, code_lower, "Diff:", code_lower - code_upper)
print("Next letter:", chr(ord("P") + 1))`,
            expectedOutput: '65 97 Diff: 32\nNext letter: Q',
            whyItWorks: '`ord()` turns `"A"` into numeric ID `65` and `"a"` into `97` (`+32` gap), letting `chr(80 + 1)` compute `"Q"`.',
          },
          {
            label: 'Mixing String + Number Safely (str() Conversion)',
            code: `score = 95
msg = "Score: " + str(score) + "!"
print(msg, "| Quotes:", "It's easy")`,
            expectedOutput: "Score: 95! | Quotes: It's easy",
            whyItWorks: 'Adding `"Score: " + 95` directly crashes with `TypeError`, so wrapping `str(95)` turns the integer into text first.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'word[0] / word[-1]', meaning: 'Index 0 is first char; -1 is last char (IndexError if out of bounds!)' },
          { symbol: 'len(word)', meaning: 'Returns integer character count (valid positive indices are 0 .. len-1)' },
          { symbol: 'ord(ch) / chr(num)', meaning: 'Converts single 1-char string <-> integer Unicode/ASCII ID' },
          { symbol: 'str(num)', meaning: 'Converts number to text before concatenating with `+`' },
        ],
        rememberHook: '`s[0]` = first letter, `s[-1]` = last letter, strings are immutable, and `ord("A") == 65`!',
        checkQuestion: 'What do `"Code"[0]`, `"Code"[-1]`, and `ord("C")` evaluate to? Why does `"Hi" + 5` raise TypeError? Ready for Topic 7?',
      },
      {
        title: '7. Reading input(), Type Casting (int/float/str) & print() Formatting',
        subtopics: ['Why input() Always Returns str', 'int() & float() Conversion', '.strip() Whitespace Cleanup', 'str -> lowercase via .lower()', 'print(sep=..., end=...)', 'f-Strings vs "%.2f" % Exam Style'],
        analogy:
          '`input()` hands you everything inside a **text envelope (`str`)** — even if someone typed `42`, Python hands you `"42"`. You MUST open it with `int(...)` before doing math!',
        explanation:
          'Whenever `input()` reads a line from keyboard or stdin tests, it ALWAYS hands back a **`str`**. If a user types `5` then `3`, raw `a = input(); b = input(); print(a + b)` concatenates two strings into **`"53"`** instead of `8`! Always cast numbers right away: **`int(input())`** converts integer text `"42"` to `42`, and **`float(input())`** handles decimal text `"3.5"`. On text inputs, attach **`.strip()`** (`w = input().strip()`) to strip accidental trailing spaces or `\\r` newlines, and **`.lower()`** when checking words case-insensitively! Note that `int("3.9")` fails (`ValueError`), whereas `int(3.9)` truncates decimal digits toward zero (`3`). Inside **`print(v1, v2, sep="-", end="!")`**, `sep` changes the glue between arguments (default space `" "`), and `end` changes what prints at the end (default newline `"\\n"`). To lock float output to 2 decimals, both modern **f-strings** (`f"{ratio:.2f}"`) and classic **`%` formatting** (`"%.2f" % ratio`) work cleanly (exams often use `"%.2f" % val`!).',
        snippet: `raw_a, raw_b = "10", "3"
print("Text join:", raw_a + raw_b)    # "103" (trap!)
a, b = int(raw_a), int(raw_b)
print("Math sum:", a + b)             # 13

print("A", "B", "C", sep="-", end=" | ")
print("%.2f" % (a / b))               # 3.33 on SAME line!`,
        examples: [
          {
            label: 'Classic input() String Glue Trap Fixed with int()',
            code: `s1, s2 = "5", "3"        # Just like raw input() values!
print("Broken:", s1 + s2)
print("Fixed :", int(s1) + int(s2))`,
            expectedOutput: 'Broken: 53\nFixed : 8',
            whyItWorks: '`+` concatenates strings when given `"5"` and `"3"`, whereas wrapping with `int(...)` turns them into real integers `5 + 3 = 8`.',
          },
          {
            label: 'Cleaning Input (.strip + .lower) & Custom sep/end',
            code: `word = "  Python\\n".strip()
print(word, word.lower(), sep=" -> ", end=" [OK]\\n")`,
            expectedOutput: 'Python -> python [OK]',
            whyItWorks: '`.strip()` removes outer spaces and `\\n`, `sep=" -> "` joins arguments cleanly, and `end=" [OK]\\n"` customizes the ending.',
          },
          {
            label: '2-Decimal Formatting: Classic %.2f vs Modern f-string',
            code: `avg = 23 / 2
print("%.2f" % avg)
print(f"{avg:.2f}")`,
            expectedOutput: '11.50\n11.50',
            whyItWorks: 'Notice `%.2f` and `f"{avg:.2f}"` pad trailing zeros (`11.50`), unlike `round(11.5, 2)` which prints `11.5` without the trailing zero!',
          },
        ],
        symbolBreakdown: [
          { symbol: 'int(input())', meaning: 'Reads typed text line and converts it into a math integer' },
          { symbol: '.strip() / .lower()', meaning: 'Removes outer whitespace and returns lowercase copy safely' },
          { symbol: 'sep="-" / end=" "', meaning: 'Overrides separator between args and line-ending newline' },
          { symbol: '"%.2f" % x', meaning: 'Always prints exact 2 decimal places (even trailing .50 zero!)' },
        ],
        rememberHook: '`input()` ALWAYS returns `str`! Cast numbers with `int(...)`/`float(...)`, clean text with `.strip()`, and pad decimals via `"%.2f" % val` or `f"{val:.2f}"`!',
        checkQuestion: 'Why does `"%.2f" % 11.5` print `11.50` while `11.5` alone does not, and why must you cast `input()`? Ready for Topic 8?',
      },
      {
        title: '8. Arithmetic Operators (+, -, *, /, //, %, **) & Negative Floor Trap',
        subtopics: ['Order of Precedence (PEMDAS)', 'True Division (/) Always float', 'Floor Division (//) Rounds Down to -infinity', 'Modulo Remainder (%)', 'Exponent (**) vs Unary Minus (-4 ** 2)', 'Compound Assignment (+=, *=, //=)'],
        analogy:
          'Single slash `/` slices pizza smoothly into exact decimals (`23 / 2 = 11.5`). Double slash `//` hits the elevator button to the **floor strictly BELOW** — on `-3.66`, the floor strictly BELOW is **`-4`**, NOT `-3`!',
        explanation:
          'Standard math uses `+`, `-`, `*`, obeying **PEMDAS Precedence**: `(...)` parentheses first, `**` exponentiation second, `*`, `/`, `//`, `%` third (left-to-right), and `+`, `-` last. Master 4 critical Python arithmetic rules: **True Division (`/`):** `/` ALWAYS returns a **`float`**, even for clean division (`10 / 2 == 5.0`, `23 / 2 == 11.5`)! **Floor Division (`//`):** rounds **DOWN toward negative infinity** (`-∞`). Positive `23 // 2 == 11` drops `.5`, while negative **`-11 // 3 == -4`** (`-3.666` rounds DOWN below `-3` to `-4` — Python\'s most famous exam trap!). **Modulo (`%`):** returns the integer **remainder** after division (`10 % 3 == 1`; `n % 2 == 0` tests evenness). **Exponentiation (`**`):** raises powers (`2 ** 3 == 8`). Watch precedence: `-4 ** 2` evaluates `-(4 ** 2) = -16`, so wrap negatives as `(-4) ** 2 == 16`! Never use `^` for powers — `^` is Bitwise XOR! Compound operators (`x += 5`, `x //= 2`) update variables concisely.',
        snippet: `print(10 / 2, 23 / 2)      # 5.0 11.5 (/ always gives float)
print(23 // 2, -11 // 3)   # 11 -4  (floors DOWN to -4!)
print(10 % 3, 2 ** 4)      # 1 16
print(-4 ** 2, (-4) ** 2)  # -16 16 (** binds tighter than unary -!)`,
        examples: [
          {
            label: 'Positive vs Negative Floor Division (//)',
            code: `print("23 / 2  =", 23 / 2)
print("23 // 2 =", 23 // 2)
print("-11 / 3 =", round(-11 / 3, 2))
print("-11 // 3=", -11 // 3)`,
            expectedOutput: '23 / 2  = 11.5\n23 // 2 = 11\n-11 / 3 = -3.67\n-11 // 3= -4',
            whyItWorks: 'Because `-3.67` sits between `-4` and `-3`, flooring DOWN (`//`) always lands on the smaller number `-4`!',
          },
          {
            label: 'Negative Base Exponentiation Trap',
            code: `x = -4
print("x ** 2   =", x ** 2)
print("-4 ** 2  =", -4 ** 2)
print("(-4)**2  =", (-4) ** 2)`,
            expectedOutput: 'x ** 2   = 16\n-4 ** 2  = -16\n(-4)**2  = 16',
            whyItWorks: 'Notice! When `x = -4` is already bound in a variable, `x ** 2` squares `-4` (`16`), whereas writing literal `-4 ** 2` runs `-(4 ** 2) = -16` unless parenthesized!',
          },
          {
            label: 'Splitting Total Seconds Using // and %',
            code: `total_sec = 135
mins = total_sec // 60
rem_sec = total_sec % 60
print(f"{mins}m {rem_sec}s")`,
            expectedOutput: '2m 15s',
            whyItWorks: '`//` extracts full whole minutes (`2`) and `%` extracts the leftover remainder seconds (`15`).',
          },
        ],
        symbolBreakdown: [
          { symbol: '/ vs //', meaning: '`/` returns `float` always (`5.0`); `//` floors DOWN toward `-infinity` (`-11 // 3 == -4`)' },
          { symbol: '%', meaning: 'Modulo division remainder (`135 % 60 == 15`)' },
          { symbol: '** vs ^', meaning: '`**` computes exponent (`2 ** 4 == 16`); `^` is Bitwise XOR, NOT power!' },
          { symbol: '(-4) ** 2', meaning: 'Parentheses square `-4` -> `+16`, whereas `-4 ** 2` negates `4 ** 2` -> `-16`' },
        ],
        rememberHook: '`/` ALWAYS produces `float`; `-11 // 3 == -4` (floors DOWN!); use `**` (NEVER `^`) for exponents!',
        checkQuestion: 'Can you predict `10 / 2`, `-11 // 3`, `10 % 3`, and `(-4) ** 2` without running code? Ready for Topic 9?',
      },
      {
        title: '9. Comparison, Logical (and/or/not), Identity (is), Membership (in) & Bitwise',
        subtopics: ['== vs != vs < <= > >=', 'Chained Comparisons (10 <= x <= 20)', 'and / or / not Boolean Logic', 'Identity: is vs == (None Check)', 'Membership: in / not in', 'Bitwise (&, |, ^, ~, <<, >>)'],
        analogy:
          '`==` checks whether two shirts have the **exact same color** (equal values); `is` checks whether they are literally the **same single shirt** in RAM! And `in` asks whether a letter/item lives inside text or a collection!',
        explanation:
          'Comparisons test conditions and return `bool` (`True`/`False`): `==` (equal — never confuse with `=`!), `!=` (not equal), `<`, `<=`, `>`, `>=`. Python even lets you chain them cleanly: `10 <= age <= 20` checks BOTH sides automatically! **Logical Operators** use English words **`and`**, **`or`**, **`not`** (NOT `&&`, `||`, `!`): `and` requires both True, `or` needs at least one True, `not` flips True ↔ False. **Identity (`is` / `is not`)** checks whether two names share the exact same RAM address (`id(a) == id(b)`): ALWAYS check `None` via `x is None`, and compare numbers/text values via `==`! **Membership (`in` / `not in`)** checks whether a substring or element exists inside a string or collection (`"py" in "Python".lower()` -> `True`!). Finally, **Bitwise Operators** work bit-by-bit on binary `0`s and `1`s: `&` (AND), `|` (OR), `^` (XOR — why `2 ^ 3 == 1` instead of `8`!), `~` (bitwise NOT `-(x+1)`), `<<` (left shift: `12 << 2 == 48`, multiplies by `2 ** 2`), and `>>` (right shift: divides by `2 ** k`).',
        snippet: `age = 16
print(13 <= age <= 19)          # True (chained comparison!)
print(True and not False)       # True
x = None
print(x is None)                # True (always use 'is' for None)
print("py" in "Python".lower()) # True (case-insensitive check)
print(2 ^ 3, 12 << 2)           # 1 48 (XOR vs binary left shift!)`,
        examples: [
          {
            label: 'Case-Normalized Membership Check (in)',
            code: `w = "Python3"
print("exact :", "py" in w)
print("lower :", "py" in w.lower())`,
            expectedOutput: 'exact : False\nlower : True',
            whyItWorks: '`in` is case-sensitive (`"py"` != `"Py"`), so calling `w.lower()` makes the substring search match regardless of uppercase letters.',
          },
          {
            label: 'Identity (is) vs Value Equality (==)',
            code: `a = [1, 2]
b = [1, 2]
status = None
print("equal values:", a == b, "| same RAM box:", a is b)
print("is None check:", status is None)`,
            expectedOutput: 'equal values: True | same RAM box: False\nis None check: True',
            whyItWorks: '`a` and `b` are two distinct list objects holding identical values (`==` True, `is` False); `status is None` checks identity with the single `None` object.',
          },
          {
            label: 'Bitwise XOR (^) Trap & Fast Binary Shift (<< / >>)',
            code: `print("2 ** 3 =", 2 ** 3, "| 2 ^ 3 =", 2 ^ 3)
print("5 & 3  =", 5 & 3,  "| 5 | 3 =", 5 | 3)
print("12 << 2 =", 12 << 2, "| 12 >> 1 =", 12 >> 1)`,
            expectedOutput: '2 ** 3 = 8 | 2 ^ 3 = 1\n5 & 3  = 1 | 5 | 3 = 7\n12 << 2 = 48 | 12 >> 1 = 6',
            whyItWorks: 'In binary, `2` is `10` and `3` is `11`: XOR (`^`) gives `01 = 1` (NOT `8`!). Shifting left by 2 bits (`12 << 2`) multiplies `12 * 4 = 48`.',
          },
        ],
        symbolBreakdown: [
          { symbol: '== vs is', meaning: '`==` checks equal values; `is` checks identical RAM object address (`x is None`)' },
          { symbol: 'and / or / not', meaning: 'Readable English boolean operators replacing `&&`, `||`, `!`' },
          { symbol: 'in / not in', meaning: 'Tests whether substring or item exists (case-sensitive on strings!)' },
          { symbol: '2 ^ 3 and 12 << 2', meaning: 'Bitwise XOR (`10 ^ 11 = 01 = 1`) and left shift (`12 << 2 = 48`)' },
        ],
        rememberHook: 'Use `==` for values, `is` for `None`, `in` (with `.lower()` if case-insensitive) for membership, and `**` (not `^`) for powers!',
        checkQuestion: 'Do you feel 100% confident with every comparison, logical, identity, membership, and bitwise operator — and ready for Memory Trace & Python Lab 1?',
      },
    ],
    memoryHooks: [
      {
        question: 'What is the difference between `# comment` and `"""Docstring"""` in Python?',
        answer: 'Python skips `#` completely at runtime, whereas a `"""Docstring"""` at the top of a module/function is saved in `__doc__` for documentation & `help()`.',
      },
      {
        question: 'What is the difference between `23 / 2`, `23 // 2`, and `-11 // 3` in Python?',
        answer: '`23 / 2 = 11.5` (always float), `23 // 2 = 11` (floor), `-11 // 3 = -4` (floors DOWN toward `-infinity`, NOT `-3`!).',
      },
      {
        question: 'What does `"5" * 3` produce vs `int("5") * 3`?',
        answer: '`"5" * 3` repeats the string `"555"`; `int("5") * 3` multiplies numerically to `15`.',
      },
      {
        question: 'Why does `2 ^ 3` evaluate to `1` instead of `8` in Python?',
        answer: '`^` is Bitwise XOR (`010 ^ 011 = 001`), NOT power! Exponentiation uses `2 ** 3 == 8`.',
      },
      {
        question: 'Why should you compare values with `==` and `None` with `is None`?',
        answer: '`==` checks equal contents, whereas `is` checks whether two names point to the exact same object address in RAM (`None` is a single shared object).',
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
