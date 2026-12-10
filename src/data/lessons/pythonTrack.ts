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
        subtopics: ['4-Space Indentation Blocks', 'Truthiness Rules (0, "", [], None)', 'if / elif / else Chains', 'for + range(start, stop, step)', 'while Loops & break / continue', 'The for/while ... else: No-Break Clause'],
        analogy:
          'Instead of `{ }` braces, Python draws invisible fence walls using indentation — move one tab left, and you stepped outside the `if` or loop!',
        explanation:
          'Python controls execution paths with colons `:` and consistent 4-space indentation instead of curly braces. Decision chains test conditions top-to-bottom using `if`, `elif` (short for else-if), and `else:`. Under **Truthiness**, empty or zero values (`0`, `0.0`, `""`, `[]`, `{}`, `set()`, `None`, `False`) evaluate to `False`, while non-empty values evaluate to `True`. Counted loops iterate via `for i in range(start, stop, step):`, where `stop` is ALWAYS excluded (`range(1, 5)` produces `1, 2, 3, 4`). Condition loops use `while`, with `break` exiting early, `continue` skipping to the next iteration, and `pass` acting as a no-op placeholder. Uniquely in Python, attaching an **`else:`** block directly to `for` or `while` runs ONLY when the loop finishes naturally without hitting `break` — ideal for search loops without boolean flags!',
        snippet: `nums = [4, 7, 9]
for x in nums:
    if x == 5:
        print("Found 5")
        break
else:
    print("No Break: 5 missing") # Runs because break never happened!`,
        examples: [
          {
            label: 'Normal Case: Grading Tier with if/elif/else & range()',
            code: `scores = [92, 74, 48]
for s in scores:
    if s >= 90:
        grade = "A"
    elif s >= 60:
        grade = "B"
    else:
        grade = "C"
    print(s, "->", grade)`,
            expectedOutput: '92 -> A\n74 -> B\n48 -> C',
            whyItWorks: 'Python tests `if`, then `elif`, then `else:` in order, stopping at the very first `True` branch for each score in the loop.',
          },
          {
            label: 'Edge/Trap Case: Loop-else Skipped by break vs Triggered Naturally',
            code: `for target in [7, 99]:
    for x in [4, 7, 9]:
        if x == target:
            print(target, "found -> break skips else")
            break
    else:
        print(target, "missing -> else ran!")`,
            expectedOutput: '7 found -> break skips else\n99 missing -> else ran!',
            whyItWorks: 'When `7` triggers `break`, the loop `else:` is skipped; when `99` finishes checking every item without breaking, `else:` executes cleanly.',
          },
          {
            label: 'Real Mini-Scenario: Truthiness Filter & Prime Check with Loop-else',
            code: `inbox = ["", "Hi", "  "]
for msg in inbox:
    if not msg.strip():
        continue
    print("Valid:", msg)

n = 11
for d in range(2, n):
    if n % d == 0:
        print(n, "composite")
        break
else:
    print(n, "is prime")`,
            expectedOutput: 'Valid: Hi\n11 is prime',
            whyItWorks: '`not msg.strip()` uses Python truthiness to skip blank strings via `continue`, and `for ... else` confirms `11` had zero divisors.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'elif', meaning: 'Short for "else if" in Python condition chains' },
          { symbol: 'range(1, 6)', meaning: 'Generates 1, 2, 3, 4, 5 (stops BEFORE 6!)' },
          { symbol: 'for ... else:', meaning: 'Runs ONLY if loop finished naturally without hitting `break`' },
          { symbol: 'break / continue / pass', meaning: 'Exit loop / skip current turn / empty syntax placeholder' },
        ],
        rememberHook: 'Loop `else:` = "NO-BREAK clause" — it runs ONLY if `break` was skipped!',
        checkQuestion: 'When does a `for ... else:` block run, and what values count as `False` in an `if` condition? Ready for Topic 2?',
      },
      {
        title: '2. Strings & Mutable Lists + Slicing [start:stop:step]',
        subtopics: ['Mutable List Operations (.append, .pop, .insert)', 'Slice Syntax [start:stop:step]', 'Reverse Slice a[::-1] & Negative Bounds', 'Built-ins (len, sum, min, max, enumerate)', 'sorted(lst) vs lst.sort()', 'List Aliasing (b = a) vs Shallow Copy (.copy())'],
        analogy:
          'Slicing `[start:stop:step]` cuts a ribbon between scissors marks `start` and `stop` (never including `stop`). Writing `b = a` only ties another string to the SAME balloon (`a.copy()` buys a new balloon)!',
        explanation:
          'Python **Lists** (`[10, "India", 3.5]`) are ordered, **mutable** sequences that can hold mixed types and grow or shrink dynamically with `.append(x)`, `.insert(i, x)`, and `.pop()`. **Slicing** `seq[start:stop:step]` works on both Strings and Lists: it starts at `start`, stops **one before** `stop`, and advances by `step` (`a[::-1]` steps backward by `-1` to reverse any string or list!). Built-in helpers inspect sequences without mutating them: `len`, `sum`, `min`, `max`, `enumerate`, `all`, `any`, and **`sorted(lst)`** (which returns a brand-new sorted list while keeping `lst` intact, unlike `lst.sort()` which sorts in place and returns `None`). Watch the **Aliasing Trap**: writing `b = a` does NOT copy a list — both names point to the exact same list in RAM, so `b[0] = 99` mutates `a[0]` too! Always call `a.copy()` or `a[:]` for an independent copy.',
        snippet: `a = [9, 8, 7, 6, 5, 4]
print(a[0:3], a[::-1]) # [9, 8, 7]  [4, 5, 6, 7, 8, 9]

orig = [5, 1, 9]
s_copy = sorted(orig)  # orig stays [5, 1, 9]!
alias = orig
clone = orig.copy()
print(s_copy, clone)`,
        examples: [
          {
            label: 'Normal Case: Slicing Windows, Strides & Reversal',
            code: `nums = [10, 20, 30, 40, 50, 60]
print("Middle:", nums[1:4])
print("Every 2nd:", nums[::2])
print("Last 2:", nums[-2:])
print("Reversed:", nums[::-1])`,
            expectedOutput: 'Middle: [20, 30, 40]\nEvery 2nd: [10, 30, 50]\nLast 2: [50, 60]\nReversed: [60, 50, 40, 30, 20, 10]',
            whyItWorks: '`stop` index `4` is excluded (`1, 2, 3`), negative `-2:` starts two from the end, and `[::-1]` walks backward.',
          },
          {
            label: 'Edge/Trap Case: List Aliasing vs .copy() & .sort() Returning None',
            code: `orig = [3, 1, 2]
alias = orig
clone = orig.copy()
alias[0] = 99
ret = clone.sort()
print("orig:", orig, "| clone:", clone, "| sort() returned:", ret)`,
            expectedOutput: 'orig: [99, 1, 2] | clone: [1, 2, 3] | sort() returned: None',
            whyItWorks: '`alias = orig` shared the same list in RAM (`orig[0]` became `99`), while `clone` stayed separate and `clone.sort()` returned `None` after sorting in place.',
          },
          {
            label: 'Real Mini-Scenario: Leaderboard Ranking with enumerate() & sorted()',
            code: `scores = [75, 92, 84]
ranked = sorted(scores, reverse=True)
for rank, val in enumerate(ranked, start=1):
    print(f"#{rank}: {val}")
print("Original order preserved:", scores)`,
            expectedOutput: '#1: 92\n#2: 84\n#3: 75\nOriginal order preserved: [75, 92, 84]',
            whyItWorks: '`sorted(..., reverse=True)` builds a descending copy without touching `scores`, and `enumerate(..., start=1)` yields `(rank, value)` pairs cleanly.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'a[start:stop:step]', meaning: 'Slice from `start` up to `stop - 1` stepping by `step` (`[::-1]` reverses)' },
          { symbol: 'sorted(lst)', meaning: 'Returns a new sorted list while keeping `lst` unchanged' },
          { symbol: 'a.copy() vs b = a', meaning: '`.copy()` makes an independent shallow clone; `=` aliases the same list' },
          { symbol: 'enumerate(seq, 1)', meaning: 'Yields `(index, item)` pairs starting at `1`' },
        ],
        rememberHook: '`sorted(a)` leaves `a` untouched. Slice `a[start:stop]` stops ONE BEFORE `stop`!',
        checkQuestion: 'Why does `b = a; b[0] = 99` change `a[0]` for a list, and why does `lst = lst.sort()` overwrite `lst` with `None`? Ready for Topic 3?',
      },
      {
        title: '3. Immutable Tuples () & the Single-Item (1,) Trap',
        subtopics: ['Creating & Unpacking Tuples', 'Immutability & TypeError Protection', 'Single-Item Comma Rule (5,)', 'Mutable Items Nested Inside Tuples', 'Hashability as Dict Keys / Set Elements', 'list() / tuple() Conversion'],
        analogy:
          'A List is a whiteboard you can erase; a Tuple is printed under laminated plastic — faster, write-protected, and allowed as a Dictionary key!',
        explanation:
          'Tuples use parentheses `t = (10, 20, 30)` (or bare comma-separated values `10, 20, 30`). Because tuples are **immutable**, you cannot add, remove, or reassign slots (`t[0] = 9` raises `TypeError`), making them safer for fixed records and valid as **dictionary keys** or **set elements** (when all inner items are also immutable!). Watch Python\'s famous **Single-Item Tuple Trap**: `(5)` is just the integer `5` inside math grouping parentheses — you MUST write a trailing comma **`(5,)`** to make a 1-element tuple! Also note a subtle nuance: if a tuple holds a mutable list `t = (1, [4, 5])`, the tuple cannot swap out slot `1` (`t[1] = ...` fails), yet the inner list itself can still mutate (`t[1][0] = 42`). Convert anytime using `tuple(lst)` and `list(tup)`.',
        snippet: `not_a_tuple = (5)
real_tuple = (5,)
print(type(not_a_tuple), type(real_tuple)) # <class 'int'> <class 'tuple'>

t = (1, 2, [4, 5])
t[2][0] = 42 # Valid because t[2] is a mutable list!
print(t)`,
        examples: [
          {
            label: 'Normal Case: Tuple Unpacking & Coordinate Dict Keys',
            code: `point = (12, 34)
x, y = point
grid = {(0, 0): "Origin", point: "Target"}
print("x =", x, "y =", y, "| lookup:", grid[(12, 34)])`,
            expectedOutput: 'x = 12 y = 34 | lookup: Target',
            whyItWorks: 'Tuples unpack directly into `x, y` and hash cleanly as dictionary keys because integers inside them are immutable.',
          },
          {
            label: 'Edge/Trap Case: Missing Comma on (5) vs (5,) & Nested List',
            code: `wrong = (5)
right = (5,)
print(type(wrong).__name__, type(right).__name__, len(right))
box = (10, [1, 2])
box[1].append(3)
print(box)`,
            expectedOutput: 'int tuple 1\n(10, [1, 2, 3])',
            whyItWorks: 'Without a comma, `(5)` is evaluated as plain `int` `5`; adding `,` creates a 1-item `tuple`, and mutating the inner list inside `box[1]` still works because the tuple reference itself didn\'t change.',
          },
          {
            label: 'Real Mini-Scenario: Safe Edit Cycle via list() -> tuple()',
            code: `config = ("localhost", 8080, "dev")
temp = list(config)
temp[2] = "prod"
config = tuple(temp)
print(config)`,
            expectedOutput: "('localhost', 8080, 'prod')",
            whyItWorks: 'Because tuples reject in-place assignment (`config[2] = "prod"`), converting to `list`, updating, and freezing back with `tuple()` preserves immutability.',
          },
        ],
        symbolBreakdown: [
          { symbol: '(x,)', meaning: 'Single-element tuple MUST include trailing comma' },
          { symbol: 'x, y = tup', meaning: 'Tuple unpacking assigns elements into matching variables' },
          { symbol: 'list() / tuple()', meaning: 'Convert cleanly back and forth between mutable list and tuple' },
        ],
        rememberHook: 'Empty? `()`. One item? `(x,)` with trailing comma! Tuple = immutable -> safe Dict key!',
        checkQuestion: 'Why does `(5)` return `int` while `(5,)` returns `tuple`, and why can `(1, 2)` be a dictionary key while `[1, 2]` cannot? Ready for Topic 4?',
      },
      {
        title: '4. Unique Sets & Key-Value Dictionaries',
        subtopics: ['Empty set() vs Empty Dict {}', 'Set Uniqueness & Hashable Elements', '.discard() vs .remove() & Set Algebra (| & -)', 'frozenset Immutability', 'Dict Keys, .get(k, default) & .pop()', 'Iterating .keys(), .values(), .items()'],
        analogy:
          'A Set is a bouncer who drops duplicates at the door; a Dictionary is a coat check giving each unique ticket (`key`) its matching coat (`value`).',
        explanation:
          '**Sets** (`{1, 2, 3}`) store unordered, **unique**, hashable items — duplicates are dropped automatically and `x in my_set` checks run in `O(1)` average time! Crucial trap: **`{}` creates an empty Dictionary, NEVER a Set** — always write **`set()`** for an empty set. Add items with `.add()`, remove safely with **`.discard(x)`** (silent if missing) versus **`.remove(x)`** (raises `KeyError` if missing!), combine with union `|` (`s1 | s2`), intersection `&` (`s1 & s2`), difference `-`, or freeze with `frozenset`. **Dictionaries** (`{"A": 90}`) map unique immutable keys (`str`, `int`, `tuple`) to any value. Read safely with **`d.get(k, default)`** so missing keys never crash with `KeyError`, update via `d[k] = val`, remove via `d.pop(k, default)`, and loop pairs via `for k, v in d.items():`.',
        snippet: `s = {1, 2, 2, 3}
s.discard(99)          # Safe: no error even though 99 absent
empty_set = set()      # NEVER {} (that's dict!)

d = {"A": 90, "B": 80}
d["C"] = 95            # Insert or update
print(sorted(s), d.get("Z", -1)) # [1, 2, 3] -1`,
        examples: [
          {
            label: 'Normal Case: Set Algebra (Union, Intersection, Difference)',
            code: `py_devs = {"Asha", "Ravi", "Neha"}
cpp_devs = {"Ravi", "Kiran"}
print("Both:", sorted(py_devs & cpp_devs))
print("Only Py:", sorted(py_devs - cpp_devs))
print("All:", sorted(py_devs | cpp_devs))`,
            expectedOutput: "Both: ['Ravi']\nOnly Py: ['Asha', 'Neha']\nAll: ['Asha', 'Kiran', 'Neha', 'Ravi']",
            whyItWorks: '`&` finds shared elements, `-` subtracts elements in the right set, and `|` merges both sets with duplicates removed.',
          },
          {
            label: 'Edge/Trap Case: {} vs set(), .discard() vs .remove() & .get()',
            code: `d_empty = {}
s_empty = set()
print(type(d_empty).__name__, type(s_empty).__name__)
s_empty.discard(42)    # Safe no-op
print("Missing key:", d_empty.get("score", 0))`,
            expectedOutput: 'dict set\nMissing key: 0',
            whyItWorks: '`{}` always builds a `dict`, `set()` builds an empty `set`, `.discard(42)` avoids `KeyError` on missing elements, and `.get()` returns fallback `0`.',
          },
          {
            label: 'Real Mini-Scenario: Word Frequency Counter Using Dict .get()',
            code: `words = ["ai", "py", "ai", "ml", "py", "ai"]
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
for k, v in sorted(counts.items()):
    print(f"{k}:{v}")`,
            expectedOutput: 'ai:3\nml:1\npy:2',
            whyItWorks: '`counts.get(w, 0)` returns `0` the first time a word appears instead of raising `KeyError`, making tallying clean in one line.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'set() vs {}', meaning: '`set()` creates empty set; `{}` creates empty dictionary!' },
          { symbol: 'discard vs remove', meaning: '`discard(x)` ignores missing items; `remove(x)` raises `KeyError`' },
          { symbol: 's1 | s2 / s1 & s2', meaning: 'Set union (all unique) and intersection (common items)' },
          { symbol: 'd.get(k, default)', meaning: 'Safe lookup returning `default` instead of crashing with `KeyError`' },
        ],
        rememberHook: '`{}` is a DICT! Use `set()` for empty set. `discard()` never crashes on missing items!',
        checkQuestion: 'Can you explain `{}` vs `set()`, `.discard()` vs `.remove()`, and why `d.get(k, 0)` prevents `KeyError`? Ready for Memory Trace & Python Lab 2?',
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
        subtopics: ['Homogeneous Contiguous RAM vs List Pointers', 'np.array & np.asarray', 'np.arange, np.zeros & np.ones', 'zeros_like / ones_like', '.ndim, .shape & .dtype', 'Vectorized Element-Wise Math'],
        analogy:
          'A Python list is 1,000 individual gift-wrapped boxes with address tags; a NumPy array is an egg carton storing identical raw numbers side-by-side.',
        explanation:
          'Unlike Python lists where each item carries its own object header scattered in RAM, a NumPy **`ndarray`** (`import numpy as np`) stores **homogeneous** elements of a single `dtype` in one contiguous C-style buffer. Create arrays with `np.array(...)`, `np.asarray(...)` (avoids copying if input is already an `ndarray`), `np.arange(start, stop, step)`, `np.zeros((r, c))`, `np.ones((r, c))`, `np.zeros_like(a)`, and `np.ones_like(a)`. Inspect structure anytime using **`.ndim`** (number of axes), **`.shape`** (dimension tuple), and **`.dtype`** (element type). Because elements sit shoulder-to-shoulder, vectorized operations (`arr * 2`, `1 / arr`, `np.sqrt(arr)`) execute in compiled C loops — 10x to 100x faster than Python `for` loops!',
        snippet: `import numpy as np

a = np.array([1.0, 4.0, 9.0])
m = np.array([[1, 2, 3], [4, 5, 6]])
print(m.ndim, m.shape, m.dtype) # 2 (2, 3) int64
print(np.sqrt(a))               # [1. 2. 3.] vectorized!`,
        examples: [
          {
            label: 'Normal Case: Inspecting Array Attributes & Vectorized Math',
            code: `import numpy as np

v = np.array([2, 4, 6])
grid = np.zeros((2, 3), dtype=int)
print(v.ndim, v.shape, grid.shape)
print((v * 10 + 1).tolist())`,
            expectedOutput: '1 (3,) (2, 3)\n[21, 41, 61]',
            whyItWorks: '`v` is 1D with shape `(3,)`, `grid` is 2D `(2, 3)`, and `v * 10 + 1` applies arithmetic to every slot without a `for` loop.',
          },
          {
            label: 'Edge/Trap Case: Mixed Types Force Upcasting (int -> float or str)',
            code: `import numpy as np

mixed_num = np.array([1, 2.5, 3])
mixed_txt = np.array([1, "2", 3])
print(mixed_num.dtype, mixed_num.tolist())
print(mixed_txt.tolist())`,
            expectedOutput: "float64 [1.0, 2.5, 3.0]\n['1', '2', '3']",
            whyItWorks: 'Because an `ndarray` requires ONE uniform `dtype`, mixing `int` with `float` promotes all items to `float64`, and mixing `str` promotes all to strings.',
          },
          {
            label: 'Real Mini-Scenario: Vectorized Celsius-to-Fahrenheit Conversion',
            code: `import numpy as np

celsius = np.arange(0, 31, 10)   # [0, 10, 20, 30]
fahrenheit = celsius * 9 / 5 + 32
print(fahrenheit.tolist())`,
            expectedOutput: '[32.0, 50.0, 68.0, 86.0]',
            whyItWorks: '`np.arange(0, 31, 10)` builds evenly spaced inputs and the formula broadcasts scalar multiplication and addition across all readings at once.',
          },
        ],
        symbolBreakdown: [
          { symbol: '.ndim / .shape', meaning: 'Number of axes (2 for matrix) and tuple of axis lengths ((rows, cols))' },
          { symbol: '.dtype', meaning: 'Single uniform element type (e.g., `int64`, `float64`)' },
          { symbol: 'np.arange(a, b, s)', meaning: 'Generates evenly spaced NumPy array from `a` up to `< b`' },
          { symbol: 'np.zeros((r, c))', meaning: 'Allocates `r x c` array filled with `0.0` (pass `dtype=int` for ints)' },
        ],
        rememberHook: 'Uniform box (`dtype`) + Contiguous RAM = Vectorized math at C speed with NO `for` loop!',
        checkQuestion: 'Why does `np.array([1, 2.5, 3])` promote `1` and `3` to floats, and what do `.ndim` vs `.shape` report? Ready for Topic 2?',
      },
      {
        title: '2. Indexing, 2D Slicing & The Critical Slice-View Rule',
        subtopics: ['1D Slicing & slice(start, stop, step)', '2D Row & Column Slicing mat[r, c]', 'Keeping 2D Shape via mat[:, -1:]', 'Broadcasting Assignment to Slices', 'Live Views vs Copies Trap', 'Detaching Safely with .copy()'],
        analogy:
          'A Python list slice prints a photocopy; a NumPy array slice cuts a live skylight window right into the original array — paint through the window and you paint the original wall!',
        explanation:
          'NumPy supports 1D (`arr[2:7:2]` or `slice(2, 7, 2)`) and 2D indexing (`mat[row_slice, col_slice]`). Using a single integer index drops a dimension (`mat[:, -1]` gives 1D `[3, 6, 9]`), whereas keeping a slice (`mat[:, -1:]`) preserves the 2D column shape `[[3], [6], [9]]`! Assigning a scalar to a slice broadcasts across every selected slot (`arr[5:8] = 12`). **CRITICAL RULE:** Basic slicing in NumPy returns a **View** pointing to the exact same RAM buffer, NOT a copy — mutating `sub[0] = 999` silently overwrites `arr`! Whenever you need an independent array, call `.copy()` explicitly (`arr[1:3].copy()`).',
        snippet: `import numpy as np

arr = np.arange(6)        # [0 1 2 3 4 5]
sub = arr[2:4]            # VIEW (not a copy!)
sub[0] = 999
print(arr)                # [0 1 999 3 4 5] -> ORIGINAL CHANGED!

mat = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
print(mat[:, -1:])        # Last column [[3], [6], [9]]`,
        examples: [
          {
            label: 'Normal Case: 2D Matrix Sub-Grid & Column Slicing',
            code: `import numpy as np

mat = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
print("Top-right 2x2:", mat[:2, 1:].tolist())
print("Last col 1D:", mat[:, -1].tolist())
print("Last col 2D:", mat[:, -1:].tolist())`,
            expectedOutput: 'Top-right 2x2: [[2, 3], [5, 6]]\nLast col 1D: [3, 6, 9]\nLast col 2D: [[3], [6], [9]]',
            whyItWorks: '`mat[:2, 1:]` slices rows `0..1` and cols `1..2`; `[:, -1]` collapses the column axis to 1D while `[:, -1:]` preserves 2D shape.',
          },
          {
            label: 'Edge/Trap Case: Slice View Mutation vs .copy()',
            code: `import numpy as np

base = np.array([10, 20, 30, 40])
view = base[1:3]
safe = base[1:3].copy()
view[:] = 0
safe[0] = 777
print("base:", base.tolist(), "| safe:", safe.tolist())`,
            expectedOutput: 'base: [10, 0, 0, 40] | safe: [777, 30]',
            whyItWorks: '`view[:] = 0` broadcasts directly into `base` because `view` shares `base`\'s memory, whereas `safe` has its own buffer from `.copy()`.',
          },
          {
            label: 'Real Mini-Scenario: Zeroing Border Elements of a Sensor Grid',
            code: `import numpy as np

grid = np.ones((3, 3), dtype=int) * 5
grid[1, 1] = 9
grid[:, 0] = 0
print(grid.tolist())`,
            expectedOutput: '[[0, 5, 5], [0, 9, 5], [0, 5, 5]]',
            whyItWorks: 'Assigning `0` to slice `grid[:, 0]` updates every row in column `0` in-place via broadcasting.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'mat[r_slice, c_slice]', meaning: 'Comma separates row slice from column slice in 2D arrays' },
          { symbol: 'sub = arr[2:4]', meaning: 'View sharing RAM with `arr`! Use `.copy()` for an independent copy' },
          { symbol: 'mat[:, -1:]', meaning: 'All rows `:`, last column kept 2D `-1:`' },
          { symbol: 'sub[:] = val', meaning: 'Broadcasts scalar `val` across every element in the slice' },
        ],
        rememberHook: 'Python list slice = COPY. NumPy slice = LIVE VIEW into original RAM (`.copy()` to detach)!',
        checkQuestion: 'How does `mat[:, -1:]` differ from `mat[:, -1]`, and why does modifying a NumPy slice change the original array? Ready for Topic 3?',
      },
      {
        title: '3. Type Casting with .astype() & Vectorized Scalars',
        subtopics: ['Casting Numeric Dtypes (.astype(np.int32))', 'Truncation Toward Zero on Float -> Int', 'Parsing String Arrays to Floats', 'Boolean Masks & Conditional Filtering', '.astype() Always Allocates a New Copy'],
        analogy:
          'Think of `.astype()` like pouring water (`float64`) into integer ice-cube trays (`np.int32`) — decimals get chopped off cleanly.',
        explanation:
          'Change an array\'s element type anytime with **`arr.astype(target_dtype)`**. Casting `float` to `int` (`np.int32` or `int`) **truncates toward zero** (`3.7` becomes `3`, and `-2.6` becomes `-2`, NOT `-3`!). You can also convert numeric text arrays cleanly via `str_arr.astype(float)`. Unlike basic slicing, `.astype()` **ALWAYS returns a brand-new copy** (never a view), so mutating the casted array never touches the original. Pair vectorized comparisons (`arr > 0`) with boolean indexing (`arr[arr > 0]`) to filter arrays in one line.',
        snippet: `import numpy as np

nums = np.array([3.7, -1.2, -2.6])
print(nums.astype(np.int32)) # [3 -1 -2] truncated

s = np.array(["1.25", "-9.5", "42"])
print(s.astype(float))       # [ 1.25 -9.5  42.  ]`,
        examples: [
          {
            label: 'Normal Case: Parsing Text Numbers & Filtering Positive Values',
            code: `import numpy as np

raw = np.array(["-4.5", "12.0", "0.5", "-1.2"])
vals = raw.astype(float)
positives = vals[vals > 0]
print("vals:", vals.tolist(), "| pos:", positives.tolist())`,
            expectedOutput: 'vals: [-4.5, 12.0, 0.5, -1.2] | pos: [12.0, 0.5]',
            whyItWorks: '`raw.astype(float)` parses every string into `float64`, and `vals[vals > 0]` keeps only elements matching the boolean mask.',
          },
          {
            label: 'Edge/Trap Case: Truncation Toward Zero vs np.floor() & Copy Guarantee',
            code: `import numpy as np

f = np.array([3.9, -2.6])
casted = f.astype(int)
casted[0] = 99
print("casted:", casted.tolist(), "| floored:", np.floor(f).astype(int).tolist(), "| orig:", f.tolist())`,
            expectedOutput: 'casted: [99, -2] | floored: [3, -3] | orig: [3.9, -2.6]',
            whyItWorks: '`.astype(int)` truncates `-2.6` toward zero (`-2`) unlike `np.floor` (`-3`), and editing `casted[0]` leaves `f` unchanged because `.astype()` returns a copy.',
          },
          {
            label: 'Real Mini-Scenario: Normalizing Raw Scores & Capping Percentage',
            code: `import numpy as np

scores = np.array([18, 20, 15], dtype=float)
pct = (scores / 20.0) * 100
print("Percent ints:", pct.astype(int).tolist())`,
            expectedOutput: 'Percent ints: [90, 100, 75]',
            whyItWorks: 'Vectorized division and multiplication compute exact percentages before `.astype(int)` formats whole-number percentages.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'arr.astype(dtype)', meaning: 'Casts all elements into a brand-new array copy with target dtype' },
          { symbol: 'arr[arr > 0]', meaning: 'Boolean mask indexing selecting elements where condition is `True`' },
          { symbol: 'np.floor(arr)', meaning: 'Rounds down toward negative infinity (unlike `.astype(int)` truncation)' },
        ],
        rememberHook: '`.astype()` returns a brand-new casted array copy; floats truncate toward zero (`-2.6 -> -2`).',
        checkQuestion: 'What does `np.array([-2.6]).astype(int)` produce, and does `.astype()` share memory with the original array? Ready for Topic 4?',
      },
      {
        title: '4. Descriptive Statistics: Mean, Percentile, IQR & Variance',
        subtopics: ['np.mean & np.median', 'np.percentile (0..100) vs np.quantile (0..1)', 'Interquartile Range (IQR = p75 - p25)', 'Population Variance np.var (ddof=0) vs Sample (ddof=1)', 'Axis Rule: axis=0 Down Columns vs axis=1 Across Rows', 'Standard Deviation np.std'],
        analogy:
          'Mean & Median find the center of your exam scores; Percentile, IQR (`p75 - p25`), and Variance tell you how widely scores spread out!',
        explanation:
          'NumPy computes whole-array or axis-wise descriptive statistics in one vectorized call. **`np.mean(a)`** computes the arithmetic average and **`np.median(a)`** finds the middle value. **`np.percentile(a, q)`** takes `q` in `[0, 100]` (`np.percentile(a, 50)` equals the median!), whereas **`np.quantile(a, q)`** takes `0.0` to `1.0`; subtracting `p75 - p25` gives the **Interquartile Range (IQR)**. **`np.var(a)`** computes population variance — the mean of squared deviations `(x_i - mean)^2 / N` (`ddof=0` by default; pass `ddof=1` for sample variance dividing by `N - 1`), and `np.std(a)` is its square root. On 2D matrices, **`axis=0`** collapses **down rows** (one result per column), while **`axis=1`** collapses **across columns** (one result per row)!',
        snippet: `import numpy as np

data = np.array([2, 4, 4, 4, 5, 5, 7, 9])
p25 = np.percentile(data, 25)
p75 = np.percentile(data, 75)
print("Med:", np.median(data), "IQR:", p75 - p25, "Var:", np.var(data))`,
        examples: [
          {
            label: 'Normal Case: Median, Percentile, IQR & Variance on 1D Data',
            code: `import numpy as np

data = np.array([2, 4, 4, 4, 5, 5, 7, 9])
p25, p50, p75 = np.percentile(data, [25, 50, 75])
print("p50:", float(p50), "IQR:", float(p75 - p25), "var:", float(np.var(data)))`,
            expectedOutput: 'p50: 4.5 IQR: 1.5 var: 4.0',
            whyItWorks: 'Passing `[25, 50, 75]` computes all three percentiles in one call; `p50` matches the median (`4.5`) and `np.var` uses `ddof=0` (`32 / 8 = 4.0`).',
          },
          {
            label: 'Edge/Trap Case: axis=0 (Columns) vs axis=1 (Rows) & ddof=0 vs ddof=1',
            code: `import numpy as np

mat = np.array([[10, 20], [30, 40]])
print("col means (axis=0):", np.mean(mat, axis=0).tolist())
print("row means (axis=1):", np.mean(mat, axis=1).tolist())
print("ddof=0 vs 1:", round(float(np.var([2, 4])), 2), round(float(np.var([2, 4], ddof=1)), 2))`,
            expectedOutput: 'col means (axis=0): [20.0, 30.0]\nrow means (axis=1): [15.0, 35.0]\nddof=0 vs 1: 1.0 2.0',
            whyItWorks: '`axis=0` averages down each column (`(10+30)/2`, `(20+40)/2`); `axis=1` averages across each row; `ddof=1` divides squared deviations by `N - 1` (`1`).',
          },
          {
            label: 'Real Mini-Scenario: Detecting Outliers Using IQR Bounds',
            code: `import numpy as np

latencies = np.array([12, 14, 15, 16, 18, 95])
q25, q75 = np.quantile(latencies, [0.25, 0.75])
upper_fence = q75 + 1.5 * (q75 - q25)
outliers = latencies[latencies > upper_fence]
print("Fence:", round(float(upper_fence), 2), "| Outliers:", outliers.tolist())`,
            expectedOutput: 'Fence: 22.12 | Outliers: [95]',
            whyItWorks: '`np.quantile` uses `0.0..1.0` proportions, and Turkey\'s `Q3 + 1.5 * IQR` rule cleanly isolates `95` as a spike.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'np.percentile(a, 75)', meaning: '75th percentile (`q` in `0..100`); `np.quantile` uses `0..1`' },
          { symbol: 'axis=0 vs axis=1', meaning: '`0` = collapse down rows (per column); `1` = collapse across columns (per row)' },
          { symbol: 'np.var(a, ddof=0)', meaning: 'Population variance by default (`ddof=0`); pass `ddof=1` for sample variance' },
          { symbol: 'p75 - p25', meaning: 'Interquartile Range (IQR) measuring middle 50% spread' },
        ],
        rememberHook: 'Axis rule: `axis=0` goes DOWN columns (v); `axis=1` goes ACROSS rows (->).',
        checkQuestion: 'What is the difference between `np.percentile` and `np.quantile`, and how does `axis=0` differ from `axis=1`? Ready for Memory Trace & Python Lab 3?',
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
        subtopics: ['1D Labeled Series', '2D Heterogeneous DataFrame', 'Custom Row index Labels', 'Creating from Dict of Lists vs List of Lists', 'Reading CSV via pd.read_csv()', 'Inspecting Columns & .tolist()'],
        analogy:
          'A `Series` is like a single column sticky-noted with row labels (`day1 -> 420`); a `DataFrame` glues multiple columns together into a full Excel table.',
        explanation:
          'Pandas adds labeled row/column axes on top of NumPy so you can work cleanly with real-world tabular data mixing strings, numbers, and dates. A **`Series`** is a 1D labeled column built from a list (`pd.Series([1, 7, 2], index=["x", "y", "z"])`) or dictionary (`pd.Series({"day1": 420, "day2": 380})`, where dict keys become row labels). A **`DataFrame`** is a 2D table built from a dictionary of equal-length columns (`pd.DataFrame({"name": [...], "age": [...]})`), a list of rows with `columns=[...]`, or CSV files via `pd.read_csv("file.csv")`. Pass `index=[...]` whenever you want human-readable row labels instead of default `0, 1, 2`.',
        snippet: `import pandas as pd

cal = pd.Series([420, 380], index=["day1", "day2"])
df = pd.DataFrame({
    "name": ["Sally", "Mary", "John"],
    "age": [50, 40, 30]
}, index=["r1", "r2", "r3"])

print(cal["day2"], df["age"].tolist()) # 380 [50, 40, 30]`,
        examples: [
          {
            label: 'Normal Case: Series from Dict & DataFrame from Column Dict',
            code: `import pandas as pd

s = pd.Series({"mon": 120, "tue": 150})
df = pd.DataFrame({"city": ["Delhi", "Pune"], "temp": [34, 29]})
print(s["tue"], df["city"].tolist())`,
            expectedOutput: "150 ['Delhi', 'Pune']",
            whyItWorks: 'In `pd.Series(dict)`, keys become the row index (`"mon"`, `"tue"`); in `pd.DataFrame(dict)`, keys become column headers (`"city"`, `"temp"`).',
          },
          {
            label: 'Edge/Trap Case: Dict Keys Become Row Index (Series) vs Columns (DataFrame)',
            code: `import pandas as pd

d = {"a": 1, "b": 2}
s = pd.Series(d)
df = pd.DataFrame([d])
print("Series index:", s.index.tolist())
print("DF columns:", df.columns.tolist(), "shape:", df.shape)`,
            expectedOutput: "Series index: ['a', 'b']\nDF columns: ['a', 'b'] shape: (1, 2)",
            whyItWorks: 'Passing `[d]` (a list of row dicts) to `pd.DataFrame` treats keys as column headers for 1 row, whereas `pd.Series(d)` makes keys the row index.',
          },
          {
            label: 'Real Mini-Scenario: Parsing In-Memory CSV Text with io.StringIO',
            code: `import io, pandas as pd

csv_text = "item,qty\\npen,10\\nbook,4\\n"
df = pd.read_csv(io.StringIO(csv_text))
print(df.columns.tolist(), int(df["qty"].sum()))`,
            expectedOutput: "['item', 'qty'] 14",
            whyItWorks: '`pd.read_csv()` reads any file-like stream including `io.StringIO`, automatically inferring column headers and numeric column types.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'pd.Series(list, index=...)', meaning: '1D labeled array like one table column' },
          { symbol: 'pd.DataFrame(dict)', meaning: '2D table where dict keys become column headers' },
          { symbol: 'pd.read_csv(path)', meaning: 'Reads CSV file directly into a DataFrame' },
          { symbol: 'index=[...]', meaning: 'Assigns custom row labels instead of `0, 1, 2...`' },
        ],
        rememberHook: 'Series = 1 Column (`dict` keys = row index). DataFrame = Full Table (`dict` keys = column names)!',
        checkQuestion: 'When you pass a Python dictionary to `pd.Series(d)` vs `pd.DataFrame(d)`, what do the dictionary keys become in each? Ready for Topic 2?',
      },
      {
        title: '2. Selecting Columns, .loc[] vs .iloc[], and isnull()',
        subtopics: ['Single vs Double Bracket Column Selection', '.loc[row_label, col_label] by Name', '.iloc[row_pos, col_pos] by Integer Index', 'Label vs Position KeyError Trap', 'Detecting NaN with isnull() & notnull()', 'Filling or Dropping Missing Values (.fillna)'],
        analogy:
          '`.loc["day2"]` asks the librarian by **NAME label**; `.iloc[1]` asks by **shelf NUMBER** (`i` = integer position)!',
        explanation:
          'Select one column as a `Series` using single brackets `df["age"]`, or multiple columns as a sub-`DataFrame` using **double brackets** `df[["name", "age"]]` (single `df["name", "age"]` passes a tuple and raises `KeyError`!). Select rows by **label** with **`df.loc[label]`** (`df.loc[["r1", "r2"], "age"]` — notice `.loc` slices INCLUDE the end label!) or by **0-based integer position** with **`df.iloc[pos]`** (`i` stands for integer!). When datasets have missing values (`np.nan`), Python `== np.nan` is always `False`, so always detect gaps with **`df.isnull()`** or **`df.notnull()`**, count them with `.isnull().sum()`, and clean them with `.fillna(0)`.',
        snippet: `import pandas as pd
import numpy as np

df = pd.DataFrame({"score": [100, np.nan, 95]}, index=["a", "b", "c"])
print(df.loc["a", "score"]) # 100.0 (by label)
print(df.iloc[2, 0])        # 95.0 (by 0-based integer pos)
print(df["score"].isnull().sum()) # 1 missing value`,
        examples: [
          {
            label: 'Normal Case: Double-Bracket Columns, .loc Labels & .iloc Positions',
            code: `import pandas as pd

df = pd.DataFrame({"name": ["Amy", "Ben", "Cat"], "age": [21, 25, 30]}, index=["r1", "r2", "r3"])
print(df[["name", "age"]].shape)
print(df.loc["r2", "name"], df.iloc[2, 1])`,
            expectedOutput: '(3, 2)\nBen 30',
            whyItWorks: '`[["name", "age"]]` returns a 2-column DataFrame `(3, 2)`, `.loc["r2", "name"]` uses string row/col labels, and `.iloc[2, 1]` uses 0-based coordinates.',
          },
          {
            label: 'Edge/Trap Case: .loc Slice Is Inclusive vs .iloc Exclusive + NaN Trap',
            code: `import numpy as np, pandas as pd

df = pd.DataFrame({"v": [10, np.nan, 30]}, index=["x", "y", "z"])
print("loc len:", len(df.loc["x":"y"]), "| iloc len:", len(df.iloc[0:1]))
print("nulls:", int(df["v"].isnull().sum()), "| filled:", df["v"].fillna(0).astype(int).tolist())`,
            expectedOutput: 'loc len: 2 | iloc len: 1\nnulls: 1 | filled: [10, 0, 30]',
            whyItWorks: 'Label slicing `.loc["x":"y"]` includes both endpoints (`2` rows), whereas positional `.iloc[0:1]` excludes stop index `1` (`1` row).',
          },
          {
            label: 'Real Mini-Scenario: Filtering Non-Null Exam Submissions',
            code: `import numpy as np, pandas as pd

marks = pd.DataFrame({"student": ["A", "B", "C"], "score": [88.0, np.nan, 92.0]})
present = marks[marks["score"].notnull()]
print(present["student"].tolist(), float(present["score"].mean()))`,
            expectedOutput: "['A', 'C'] 90.0",
            whyItWorks: '`marks["score"].notnull()` creates a boolean mask keeping only rows with valid numeric scores before averaging.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'df[["c1", "c2"]]', meaning: 'Double brackets select multiple columns as a DataFrame' },
          { symbol: '.loc[label]', meaning: 'Selects rows/cols by label name (slices are inclusive!)' },
          { symbol: '.iloc[int_idx]', meaning: 'Selects rows/cols by 0-based integer position (stop excluded)' },
          { symbol: 'isnull() / notnull()', meaning: 'Boolean mask spotting `NaN` missing values' },
        ],
        rememberHook: 'Remember `i` in `iloc` stands for **integer position** (`df.iloc[0]`); `loc` looks up **labels**!',
        checkQuestion: 'Why does `df["a", "b"]` fail while `df[["a", "b"]]` succeeds, and when does `df.loc[0]` raise `KeyError`? Ready for Topic 3?',
      },
      {
        title: '3. Querying Rows with .query() & Applying with .apply()',
        subtopics: ['Readable Row Filtering via df.query("...")', 'Immutability Default (inplace=False)', 'Element-Wise Transform df.apply(np.sqrt)', 'Column-Wise Reduction apply(fn, axis=0)', 'Row-Wise Reduction apply(fn, axis=1)', 'Expanding Tuple/List Outputs (result_type="expand")'],
        analogy:
          '`df.query("age > 35")` asks a plain-English SQL filter question; `df.apply(fn, axis=...)` runs a machine across every column (`axis=0`) or every row (`axis=1`)!',
        explanation:
          'Filter rows cleanly using **`df.query("age > 35 and score >= 80")`** — it reads like SQL and returns a **new** DataFrame without modifying the original (`inplace=False` by default, so assign `filtered = df.query(...)`!). Run element-wise functions across numeric tables via `df.apply(np.sqrt)`. When passing a reduction function like `np.sum` or `lambda`, the `axis` parameter controls direction: **`axis=0`** (the default!) passes each **column** down the row index (`0=index`), returning one value per column (`{"P": 27, "Q": 75}`); **`axis=1`** passes each **row** across the columns (`1=columns`), returning one value per row! Pass `result_type="expand"` when `apply` returns a list/tuple per row and you want separate columns back.',
        snippet: `import numpy as np
import pandas as pd

df = pd.DataFrame([[9, 25], [9, 25], [9, 25]], columns=["P", "Q"])
print(df.apply(np.sum, axis=0).to_dict()) # {'P': 27, 'Q': 75}
print(df.apply(np.sum, axis=1).tolist())  # [34, 34, 34]`,
        examples: [
          {
            label: 'Normal Case: .query() Filtering & .apply(axis=0 vs axis=1)',
            code: `import numpy as np, pandas as pd

df = pd.DataFrame({"name": ["A", "B", "C"], "p": [10, 30, 50], "q": [5, 10, 15]})
hi = df.query("p >= 30")
print("Filtered:", hi["name"].tolist())
print("Col sums:", df[["p", "q"]].apply(np.sum, axis=0).to_dict())
print("Row sums:", df[["p", "q"]].apply(np.sum, axis=1).tolist())`,
            expectedOutput: "Filtered: ['B', 'C']\nCol sums: {'p': 90, 'q': 30}\nRow sums: [15, 40, 65]",
            whyItWorks: '`query("p >= 30")` keeps rows B and C; `axis=0` reduces down each column (`p`, `q`) while `axis=1` reduces across each row.',
          },
          {
            label: 'Edge/Trap Case: Forgetting to Reassign df.query() & @var Referencing',
            code: `import pandas as pd

df = pd.DataFrame({"age": [18, 42, 31]})
df.query("age > 30")          # Trap: return value discarded!
limit = 30
kept = df.query("age > @limit")
print("Original len:", len(df), "| Kept len:", len(kept))`,
            expectedOutput: 'Original len: 3 | Kept len: 2',
            whyItWorks: '`query()` leaves `df` untouched unless reassigned, and `@limit` lets a query string safely read a local Python variable.',
          },
          {
            label: 'Real Mini-Scenario: Computing Total & Bonus Flag per Employee Row',
            code: `import pandas as pd

sales = pd.DataFrame({"base": [100, 200], "bonus": [20, 50]})
totals = sales.apply(lambda row: row["base"] + row["bonus"], axis=1)
print(totals.tolist())`,
            expectedOutput: '[120, 250]',
            whyItWorks: 'With `axis=1`, the lambda receives each row Series so it can combine named columns `"base"` and `"bonus"` cleanly.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'df.query("age > 35")', meaning: 'Filters rows matching the boolean expression string (returns new DataFrame)' },
          { symbol: 'apply(fn, axis=0)', meaning: 'Applies `fn` to each COLUMN down row index (`0=index`)' },
          { symbol: 'apply(fn, axis=1)', meaning: 'Applies `fn` to each ROW across columns (`1=columns`)' },
          { symbol: '@var inside query', meaning: 'References local Python variable `var` inside `.query("age > @var")`' },
        ],
        rememberHook: 'In `apply`: `axis=0` outputs 1 value per COLUMN; `axis=1` outputs 1 value per ROW!',
        checkQuestion: 'Why does `df.query("age > 35")` leave `df` unchanged if you don\'t assign it, and what does `axis=0` vs `axis=1` return in `df.apply()`? Ready for Topic 4?',
      },
      {
        title: '4. Pandas vs NumPy & the Python Data Ecosystem',
        subtopics: ['NumPy Homogeneous Arrays vs Pandas Labeled Tables', 'Memory Footprint & Indexing Speed Trade-offs', 'Dataset Scale Sweet Spots (<50K vs 500K+ Rows)', 'Converting Between DataFrame and ndarray (.to_numpy())', 'Core Ecosystem: SciPy, Matplotlib, Scikit-learn, PyTorch/TF, Scrapy'],
        analogy:
          'NumPy is a Formula-1 engine for raw grids of numbers; Pandas is a full pickup truck built ON TOP of NumPy to haul messy labeled tables.',
        explanation:
          'Knowing when to choose **NumPy** versus **Pandas** is a classic Python architecture skill. **NumPy** works best on **homogeneous** multi-dimensional numerical arrays (`ndarray`), uses less RAM, and offers faster raw indexing for pure matrix math (often shining on small-to-medium dense numeric ops). **Pandas** builds labeled `Series` and `DataFrame` tables on top of NumPy, handling **heterogeneous** column types (`str`, `int`, `float`, `datetime`), missing `NaN` gaps, CSV/Excel ingestion, and SQL-style filtering for 500K+ business rows at the cost of extra metadata memory. Call `df.to_numpy()` whenever you need to hand numeric DataFrame columns into NumPy or ML models. Surrounding them is Python\'s data stack: **SciPy** (scientific math), **Matplotlib** (charts), **Scikit-learn** (classical ML), **TensorFlow / PyTorch** (deep learning), and **Scrapy** (web scraping).',
        snippet: `# Quick ecosystem cheat sheet:
# - NumPy: fast numerical ndarrays (vectors/matrices)
# - Pandas: tabular Series & DataFrames (CSV/Excel cleanup)
# - Matplotlib: charts & graphs | Scikit-learn: ML models`,
        examples: [
          {
            label: 'Normal Case: Converting Clean Pandas Numeric Columns to NumPy (.to_numpy())',
            code: `import numpy as np, pandas as pd

df = pd.DataFrame({"name": ["A", "B"], "x": [3, 6], "y": [4, 8]})
coords = df[["x", "y"]].to_numpy()
norms = np.sqrt((coords ** 2).sum(axis=1))
print(coords.shape, norms.tolist())`,
            expectedOutput: '(2, 2) [5.0, 10.0]',
            whyItWorks: 'Pandas holds the mixed table (`str` + `int`), then `.to_numpy()` hands the pure numeric columns cleanly to NumPy for vectorized Euclidean norms.',
          },
          {
            label: 'Edge/Trap Case: Calling .to_numpy() on Mixed Text + Numbers Forces object Dtype',
            code: `import pandas as pd

df = pd.DataFrame({"id": ["u1", "u2"], "score": [90, 95]})
arr_mixed = df.to_numpy()
arr_num = df[["score"]].to_numpy()
print(arr_mixed.dtype, arr_num.dtype)`,
            expectedOutput: 'object int64',
            whyItWorks: 'Including string column `"id"` forces NumPy to fall back to generic slow `object` pointers, so extract only numeric columns before `.to_numpy()`!',
          },
          {
            label: 'Real Mini-Scenario: Cleaning Messy Table in Pandas, Scoring in NumPy',
            code: `import numpy as np, pandas as pd

raw = pd.DataFrame({"city": ["A", "B", "C"], "sales": [100.0, np.nan, 200.0]})
clean = raw["sales"].fillna(raw["sales"].mean()).to_numpy()
print("Filled vector:", clean.tolist())`,
            expectedOutput: 'Filled vector: [100.0, 150.0, 200.0]',
            whyItWorks: 'Pandas handles the missing `NaN` imputation cleanly by label, then `.to_numpy()` produces a contiguous numerical vector ready for downstream ML.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'NumPy vs Pandas', meaning: 'NumPy = numerical homogeneous arrays (low RAM, fast indexing); Pandas = tabular DataFrames' },
          { symbol: 'df.to_numpy()', meaning: 'Extracts underlying NumPy `ndarray` from DataFrame values' },
          { symbol: 'SciPy / Matplotlib / Sklearn', meaning: 'Scientific optimization / plotting / machine learning libraries built on NumPy' },
        ],
        rememberHook: 'Pure homogeneous math grids -> **NumPy**. Labeled/mixed columns, missing NaNs, CSV queries -> **Pandas**!',
        checkQuestion: 'When would you choose NumPy over Pandas, and why should you drop string columns before calling `df.to_numpy()`? Ready for Memory Trace & Python Lab 4?',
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
