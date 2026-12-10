const e=[{id:"ch-24",chapterNumber:1,trackId:7,language:"python",title:"Python Basics, Types & Operators",subtitle:"Interpreter, comments/docstrings, dynamic typing, input/print, // vs /, in & bitwise",mentalModel:'Think of a Python variable like a **sticky note** stuck onto a value sitting in computer memory (RAM), NOT a rigid welded box! Writing `x = 10` puts the number `10` in memory and sticks the label `x` on it. Later writing `x = "India"` simply peels that sticky note off `10` and sticks it onto `"India"` — no crash, no fixed box size, and every line runs clearly from top to bottom!',keyTakeaways:["Python is **Interpreted & Dynamically Typed**: CPython compiles `.py` text into fast bytecode (`.pyc`) and executes line-by-line from top to bottom without declaring variable types upfront.",'Code structure uses indentation (spaces, NEVER random leading spaces on line 1!), `#` for ignored single-line comments, and `"""..."""` for saved **Docstrings**.',"Master the core types (`int` with unlimited digits, `float` decimals, `complex` `2+3j`, `bool` `True`/`False`, `None`, and indexed `str` text) plus naming rules (no starting with digits, no keywords!).","`input()` ALWAYS returns text (`str`) — wrap with `int(input())` or `float(input())` before doing math! Know `/` (always `float`), `//` (rounds DOWN toward `-infinity`, so `-11 // 3 == -4`), `**` (power, NOT `^`!), `is` vs `==`, `in`, `ord()`, and bitwise shifts."],conceptSteps:[{title:"1. What Python Is & How Code Actually Runs (.py → .pyc → PVM)",subtopics:["Machine Code 0s/1s","Why Python (1991)","Compiler vs Interpreter","CPython Bytecode (.pyc) + PVM","REPL / Script / Notebooks"],analogy:"Imagine reading a foreign book. A **Compiler** (like C++) translates the ENTIRE book into a finished copy BEFORE you start reading. A Python **Interpreter** sits beside you and translates one sentence at a time live as you read down the page!",explanation:"Computers only understand electrical `0`s and `1`s (**Machine Code**), so humans write readable languages like **Python** (created by Guido van Rossum, released in 1991) that read close to plain English. When you run a Python file, CPython secretly does two fast steps under the hood: first it checks grammar and compiles your `.py` text into compact **Bytecode** (cached as `.pyc` inside `__pycache__`), and then the **Python Virtual Machine (PVM)** interprets that bytecode step-by-step from top to bottom. Why does this design matter? Because you do NOT have to wait to compile a separate `.exe` binary — you get instant feedback, making Python ideal for **Interactive Mode** (`>>>` testing one line at a time), **Script Mode** (`main.py` saved files), and **Notebooks** (Google Colab / Jupyter mixing notes and code).",snippet:`print("Line 1 runs first")
total = 20 + 22
print("Line 3 runs last:", total)`,examples:[{label:"Top-to-Bottom Execution Order",code:`print("Step A")
x = 5 * 3
print("Step B ->", x)`,expectedOutput:`Step A
Step B -> 15`,whyItWorks:"The PVM executes line 1, calculates `5 * 3 = 15` on line 2, and prints `Step B -> 15` on line 3 in strict top-to-bottom order."},{label:"Interactive Quick Calculation",code:`price = 250
tax = price * 0.18
print("Final Bill:", price + tax)`,expectedOutput:"Final Bill: 295.0",whyItWorks:"Because Python interprets code immediately without building a binary file first, experimenting with live formulas takes one instant run."},{label:"Inspecting Compiled Bytecode Instruction Count",code:`def greet():
    return "Hi!"

print(greet.__code__.co_code[:4])
print(greet())`,expectedOutput:`b'...' (bytes)
Hi!`,whyItWorks:"Under the hood, CPython already compiled `greet` into compact bytecode stored on `greet.__code__.co_code` ready for the PVM to execute!"}],symbolBreakdown:[{symbol:"Interpreter",meaning:"Executes statements line-by-line right away instead of producing a standalone machine executable first"},{symbol:"print(...)",meaning:"Built-in function displaying text or values on your screen output"},{symbol:".py -> .pyc",meaning:"Source text compiled cleanly into cached PVM bytecode automatically by CPython"}],rememberHook:"Source `.py` -> CPython Bytecode `.pyc` -> PVM executes top-to-bottom without compiling a binary first!",checkQuestion:"Can you explain why Python needs no manual compile step like C++, and what `.pyc` bytecode does behind the scenes? Ready for Topic 2?"},{title:"2. The 3 Error Types: Syntax Error vs Runtime Error vs Logical Error",subtopics:["Parse-Time SyntaxError","IndentationError","Runtime Exceptions (ZeroDivisionError, TypeError)","Silent Logical Errors","Reading Tracebacks Bottom-Up"],analogy:"**Syntax Error** = spelling/grammar typo spotted BEFORE your car leaves the driveway. **Runtime Error** = legal driving until you suddenly hit a pothole (`10 / 0`) mid-trip. **Logical Error** = driving smoothly all the way to the WRONG city!",explanation:"Every programmer encounters errors daily — knowing WHICH kind of error you hit tells you immediately how to fix it. **Syntax Errors** happen BEFORE line 1 even runs because you broke Python's grammar rules (like forgetting a closing quote `\"hello` or missing `:` after `def`). **IndentationError** is a Syntax Error caused when spaces at the start of a line don't match Python's block rules. **Runtime Errors (Exceptions)** pass the initial grammar check, run earlier lines cleanly, and then CRASH mid-run on an illegal operation (like `10 / 0` `ZeroDivisionError` or `\"Hi\" + 5` `TypeError`). When reading a crash **Traceback**, always read the **bottom line FIRST** (error type + exact message) and the line number right above it. **Logical Errors** are the sneakiest: zero error messages appear, yet your answer is wrong because your math or condition logic (`a + b` instead of `(a + b) / 2`) was flawed!",snippet:`print("Before error check...")
a = 10
b = 2
# Logical bug trap:
avg_bug = a + b / 2      # Computes 10 + 1.0 = 11.0!
avg_ok = (a + b) / 2     # Computes 12 / 2 = 6.0!
print(avg_bug, avg_ok)`,examples:[{label:"Syntax Error Caught Before Running Any Line",code:`# If you ran: print("Hello   (missing closing quote!)
# Nothing before it runs — Python rejects the whole file:
# SyntaxError: unterminated string literal
print("Fixed syntax runs cleanly!")`,expectedOutput:"Fixed syntax runs cleanly!",whyItWorks:"CPython parses the entire file BEFORE running line 1, so even one missing quote or colon stops execution immediately."},{label:"Runtime Error Crashes Mid-Execution",code:`print("Step 1 completed")
divisor = 0
if divisor != 0:
    print(10 / divisor)
else:
    print("Blocked ZeroDivisionError!")`,expectedOutput:`Step 1 completed
Blocked ZeroDivisionError!`,whyItWorks:"Notice Step 1 DOES run before hitting `divisor == 0`! Guarding `divisor != 0` prevents the mid-run `ZeroDivisionError` crash."},{label:"Silent Logical Error (PEMDAS Mistake)",code:`m1, m2 = 80, 90
wrong_avg = m1 + m2 / 2
right_avg = (m1 + m2) / 2
print("Wrong:", wrong_avg, "Right:", right_avg)`,expectedOutput:"Wrong: 125.0 Right: 85.0",whyItWorks:"Both lines run with zero crashes, yet `80 + 90 / 2` divides `90 / 2 = 45` first (`125.0`) instead of `85.0` — a classic Logical Error!"}],symbolBreakdown:[{symbol:"a + b / 2",meaning:"Divides b / 2 BEFORE adding a due to operator precedence (silent Logical Error if you wanted average!)"},{symbol:"(a + b) / 2",meaning:"Parentheses force addition first before dividing by 2 -> exact mean"},{symbol:"ZeroDivisionError",meaning:"Runtime exception thrown if you divide by zero mid-execution"}],rememberHook:"Read Tracebacks from the **bottom line up**! Grammar broken -> SyntaxError; crash mid-run -> RuntimeError; wrong output -> LogicalError.",checkQuestion:"Can you distinguish a Syntax Error (never starts), Runtime Error (crashes mid-run), and Logical Error (wrong answer)? Ready for Topic 3?"},{title:'3. Comments (#), Docstrings ("""), Whitespace & First Functions',subtopics:["No Semicolons or Braces","Column-0 Alignment & 4-Space Blocks","# Single-Line & Inline Comments",'"""Docstrings""" & __doc__',"def / return Preview","String * Repetition"],analogy:'Think of `#` **Comments** as invisible sticky notes erased before cooking, while a `"""Docstring"""` is the printed official recipe card kept right inside `fn.__doc__` so tools can read it anytime!',explanation:'Unlike C++ or Java, Python does NOT use semicolons `;` at line ends or `{ }` curly braces around blocks. Simply pressing Enter ends a statement, and **leading spaces (Indentation)** show Python which lines sit inside a block — so top-level statements MUST start at column `0` (zero accidental spaces on line 1!). Writing `#` starts a **Comment**: everything from `#` to the end of that line is completely ignored by Python so humans can note *why* code is written a certain way. Triple quotes `"""..."""` placed as the very first statement inside a module or function form a **Docstring** (Documentation String): unlike `#`, Python stores it inside `__doc__` so `help(add)` prints your instructions cleanly! A `def add(a, b):` block simply names a reusable calculation taking inputs `(a, b)`, indenting its body 4 spaces below `:`, and using `return` to hand back the answer. Also note `"Ha" * 3` repeats text 3 times (`"HaHaHa"`).',snippet:`def add(a, b):
    """Return the sum of two values."""
    # Skipped note: add inputs cleanly
    return a + b

print(add(4, 6))          # 10
print(add.__doc__)        # Shows saved docstring!
print("Py" * 3)           # PyPyPy`,examples:[{label:"Ignoring Comments vs Saving __doc__",code:`def double(n):
    """Multiply n by 2 and return it."""
    # Inline note skipped by PVM
    return n * 2

print(double(7), "|", double.__doc__)`,expectedOutput:"14 | Multiply n by 2 and return it.",whyItWorks:'Python ignores `# Inline note` completely at runtime, yet preserves the `"""..."""` docstring on `double.__doc__`.'},{label:"Indentation Defines Block Membership",code:`def say_both():
    print("Inside 1")
    print("Inside 2")

say_both()
print("Outside function")`,expectedOutput:`Inside 1
Inside 2
Outside function`,whyItWorks:"Both `Inside` lines sit indented 4 spaces under `def say_both():`, while `Outside function` steps back to column 0."},{label:"String Repetition & Multi-Arg print()",code:`banner = "=" * 5
print(banner, "MENU", banner)
print("No", "semicolons", "needed!")`,expectedOutput:`===== MENU =====
No semicolons needed!`,whyItWorks:'Multiplying `"=" * 5` repeats `"="`, and separating arguments with commas inside `print(...)` inserts a clean space automatically.'}],symbolBreakdown:[{symbol:"def add(a, b):",meaning:"Creates reusable function `add`; colon `:` opens a 4-space indented body"},{symbol:'"""Docstring"""',meaning:"Documentation string stored on `fn.__doc__` (readable via `help(fn)`)"},{symbol:"# comment",meaning:"Human-only note ignored completely by the interpreter"},{symbol:'"Py" * 3',meaning:'Repeats a string N times cleanly ("PyPyPy")'}],rememberHook:'`#` = skipped note; `"""..."""` = saved `__doc__`; never put accidental spaces before column-0 top-level lines!',checkQuestion:'Do you see why `#` comments disappear while `"""Docstrings"""` stay saved on `__doc__`, and how 4-space indentation replaces `{ }`? Ready for Topic 4?'},{title:"4. Variables, Sticky-Note Binding (= vs ==), Dynamic Typing & Naming Rules",subtopics:["Variables as Heap Reference Tags","Right-to-Left Assignment (=)","Dynamic Typing & Rebinding","Chained & Multiple Assignment","Swap Pattern (a, b = b, a)","4 Identifier Rules & Keywords"],analogy:'In C++, `int x` welds a permanent steel integer box. In Python, a variable is a **removable sticky note (`x`)** stuck onto objects sitting in RAM — moving `x = "India"` simply peels the sticky note off `10` and sticks it onto `"India"`!',explanation:'A **Variable** is a name pointing to an object in computer RAM. Crucially, `=` in Python means **Bind / Assign** — NEVER "equals comparison" (`==` compares values!). Python ALWAYS calculates the **right-hand side FIRST**, then attaches the left-side name to that result (`x = x + 1` reads the old `x`, adds `1`, and moves `x` onto the new sum!). Because Python uses **Dynamic Typing**, values in RAM carry their own type while variable names can rebind to different types anytime. Use **Chained Assignment** (`a = b = c = 0`) to bind 3 names to one value, **Multiple Assignment** (`x, y = 5, 10`) to assign in one line, or swap two variables without a temp variable via `a, b = b, a`! Every variable name (**Identifier**) MUST obey 4 rules: (1) only letters (`a-z`, `A-Z`), digits (`0-9`), and `_` (no spaces, `-`, `@`, `$`); (2) **NEVER start with a digit** (`player1` OK, `1player` = SyntaxError!); (3) **case-sensitive** (`age` != `Age`); and (4) **NEVER use Reserved Keywords** (`if`, `elif`, `else`, `for`, `while`, `def`, `return`, `class`, `True`, `False`, `None`, `and`, `or`, `not`, `in`, `is`, `lambda`, `pass`).',snippet:`x = 10                   # Sticky note x attached to int 10
x = "Python"             # Rebinds x cleanly to str "Python"

a = b = c = 0            # Chained assignment
left, right = 10, 20     # Multiple assignment
left, right = right, left # Clean swap!
score_1 = 99             # Valid identifier (_ allowed, letter first)
print(x, a + b, left, right, score_1)`,examples:[{label:"Right-to-Left Rebinding & Dynamic Typing",code:`val = 5
val = val + 3    # Evaluates 5 + 3 = 8 first, moves tag val -> 8
val = "Eight"    # Moves tag val -> "Eight" safely
print(val)`,expectedOutput:"Eight",whyItWorks:"Python evaluates the right side before moving the left label, and dynamic typing allows rebinding a name from `int` to `str`."},{label:"One-Line Swap Without a Temporary Variable",code:`x, y = 100, 200
x, y = y, x
print("x =", x, "y =", y)`,expectedOutput:"x = 200 y = 100",whyItWorks:"Python builds `(y, x)` = `(200, 100)` completely on the right BEFORE binding `x` and `y` on the left, preventing overwrite!"},{label:"Case-Sensitivity & Valid Identifier Style",code:`user_age = 19
User_Age = 25
level2 = "Intermediate"
print(user_age, User_Age, level2)`,expectedOutput:"19 25 Intermediate",whyItWorks:"`user_age` and `User_Age` are distinct variables because Python identifiers are case-sensitive, and `level2` starts with a letter."}],symbolBreakdown:[{symbol:"x = 10",meaning:"Binds name x onto int(10) in RAM (always evaluates right side first)"},{symbol:"a = b = 0",meaning:"Chained assignment giving both names the same value"},{symbol:"left, right = right, left",meaning:"Clean Python tuple unpacking swap with zero temp variable"},{symbol:"score_1",meaning:"Valid snake_case identifier (starts with letter, digits only after)"}],rememberHook:"Identifier rules: letters, digits, `_` ONLY; NEVER start with a digit (`1score` crashes!); case-sensitive; NO keywords!",checkQuestion:"Why does `x = x + 1` work cleanly, and why does `1score = 10` throw a SyntaxError? Ready for Topic 5?"},{title:"5. Numeric Types (int, float, complex), bool & None",subtopics:["type(x) Inspection","Arbitrary-Precision int & 1_000_000 Underscores","float & Scientific Notation (e)","complex (2 + 3j Rule)","bool (True / False)","None (NoneType)"],analogy:"Why does Python care about Data Types? Because `int` does exact whole-number counting (with infinite digits!), `float` tracks decimal rulers, `complex` holds `(real + imag j)`, `bool` stores yes/no switches, and `None` marks an intentionally empty tray!",explanation:'Ask Python any object\'s type anytime using `type(x)`. **`int` (Integers):** positive/negative whole numbers with NO decimal point (`-5`, `0`, `1_000_000` — underscores make big numbers readable without changing their value!). Amazing Python feature: **`int` has UNLIMITED digits** and NEVER overflows 32/64-bit boxes! **`float` (Floating-Point):** decimal numbers (`3.14`, `-0.5`, `10.0`) and scientific notation (`2.5e3` = `2500.0`). Because floats store binary fractions, tiny decimals like `0.1 + 0.2` round slightly (`0.30000000000000004` — use `Decimal` later for money!). **`complex`:** native math complex numbers (`2 + 3j`): Python strictly requires **`j`** (NEVER `i`!) and forbids spaces between `3` and `j` (`2 + 3 j` is a SyntaxError!). **`bool` (Booleans):** Capital-first `True` and `False` representing truth values (`True == 1`, `False == 0` under the hood!). **`None` (`NoneType`):** special singleton meaning "no value assigned yet".',snippet:`big = 10 ** 30            # Never overflows Python int!
pop = 1_400_000           # Underscores ignored cleanly
ratio = 2.5e2             # 250.0 (float)
c = 2 + 3j                # complex ('j', NO space!)
ok, empty = True, None
print(type(c), c.real, c.imag, ok, empty)`,examples:[{label:"Unlimited-Precision Python int (Zero Overflow)",code:`huge = 10_000_000_000 * 10_000_000_000
print(huge, type(huge))`,expectedOutput:"100000000000000000000 <class 'int'>",whyItWorks:"Unlike 32-bit C++ `int` which overflows past 2 billion, Python expands `int` objects dynamically in memory for exact big integers."},{label:"Complex Numbers Real & Imaginary Parts",code:`z1 = 3 + 4j
z2 = 1 - 2j
print(z1 + z2, (z1 + z2).real, (z1 + z2).imag)`,expectedOutput:"(4+2j) 4.0 2.0",whyItWorks:"Python supports complex arithmetic natively as `float` real + `float` imag parts using `j` (with no space before `j`)."},{label:"Booleans vs Empty None Placeholder",code:`is_ready = False
winner = None
print(type(is_ready), type(winner))
print(winner is None)`,expectedOutput:`<class 'bool'> <class 'NoneType'>
True`,whyItWorks:"`True`/`False` and `None` must always start with Capital letters; `None` indicates an empty placeholder cleanly."}],symbolBreakdown:[{symbol:"1_400_000",meaning:"Numeric literal separator making huge numbers easy to read"},{symbol:"2.5e2",meaning:"Scientific notation float equal to 2.5 * 100 = 250.0"},{symbol:"2 + 3j",meaning:"Complex literal (uses `j` not `i`, and zero space between `3` and `j`)"},{symbol:"True / False / None",meaning:"Built-in boolean & null constants (MUST start Capitalized)"}],rememberHook:"Python `int` never overflows; `complex` uses `j` with NO space; `True`, `False`, `None` start Capitalized!",checkQuestion:"Why does `2 + 3 j` fail syntax while `2 + 3j` works, and why do huge numbers never overflow Python `int`? Ready for Topic 6?"},{title:"6. Strings (str), Zero & Negative Indexing, Length & Unicode (ord / chr)",subtopics:["Single vs Double Quotes","Concatenation (+) vs Repetition (*)","0-Based Forward Indexing","Negative Backward Indexing (s[-1])","IndexError & Immutability","len(), ord() & chr()"],analogy:'Picture a string `"PYTHON"` as 6 numbered train cars: counting forward from the engine starts at **`0`** (`0, 1, 2...`), while counting backward from the caboose starts at **`-1`** (`-1` = last car)!',explanation:'A **`str` (String)** is an ordered sequence of Unicode characters inside single `\'...\'` or double `"..."` quotes (using `"It\'s fun"` lets single apostrophes live cleanly inside double quotes!). You can glue two strings with `+` (`"Py" + "thon" -> "Python"`), NEVER `"Age: " + 18` (`TypeError`: convert `str(18)` first!), or repeat with `*` (`"A" * 4`). Measure length via **`len(s)`**. Access any individual character via square brackets `s[idx]`: indices start at **`0`** (`s[0]` = first letter, up to `len(s) - 1`), OR count backward via **Negative Indexing** (`s[-1]` = last letter!). Accessing past the ends (like `"Hi"[5]`) throws **`IndexError`**. Crucially, strings are **Immutable**: you cannot overwrite `s[0] = "J"` — you must build a new string instead. Finally, every letter has a standard numeric Unicode/ASCII ID: **`ord("A") == 65`** (`ord("a") == 97`), and **`chr(65) == "A"`** reverses it!',snippet:`word = "Python"
print(len(word))            # 6 characters
print(word[0], word[1])     # P y  (0-based forward)
print(word[-1], word[-2])   # n o  (negative backward!)
print(ord("A"), chr(66))    # 65 B (Unicode ID <-> char)`,examples:[{label:"Grabbing First and Last Character of Any Word",code:`city = "Chennai"
print("First:", city[0], "| Last:", city[-1], "| Len:", len(city))`,expectedOutput:"First: C | Last: i | Len: 7",whyItWorks:"`city[0]` always grabs index `0`, and `city[-1]` grabs the final character regardless of string length without computing `len(city) - 1`!"},{label:"ASCII / Unicode Case Offset via ord() & chr()",code:`code_upper = ord("A")
code_lower = ord("a")
print(code_upper, code_lower, "Diff:", code_lower - code_upper)
print("Next letter:", chr(ord("P") + 1))`,expectedOutput:`65 97 Diff: 32
Next letter: Q`,whyItWorks:'`ord()` turns `"A"` into numeric ID `65` and `"a"` into `97` (`+32` gap), letting `chr(80 + 1)` compute `"Q"`.'},{label:"Mixing String + Number Safely (str() Conversion)",code:`score = 95
msg = "Score: " + str(score) + "!"
print(msg, "| Quotes:", "It's easy")`,expectedOutput:"Score: 95! | Quotes: It's easy",whyItWorks:'Adding `"Score: " + 95` directly crashes with `TypeError`, so wrapping `str(95)` turns the integer into text first.'}],symbolBreakdown:[{symbol:"word[0] / word[-1]",meaning:"Index 0 is first char; -1 is last char (IndexError if out of bounds!)"},{symbol:"len(word)",meaning:"Returns integer character count (valid positive indices are 0 .. len-1)"},{symbol:"ord(ch) / chr(num)",meaning:"Converts single 1-char string <-> integer Unicode/ASCII ID"},{symbol:"str(num)",meaning:"Converts number to text before concatenating with `+`"}],rememberHook:'`s[0]` = first letter, `s[-1]` = last letter, strings are immutable, and `ord("A") == 65`!',checkQuestion:'What do `"Code"[0]`, `"Code"[-1]`, and `ord("C")` evaluate to? Why does `"Hi" + 5` raise TypeError? Ready for Topic 7?'},{title:"7. Reading input(), Type Casting (int/float/str) & print() Formatting",subtopics:["Why input() Always Returns str","int() & float() Conversion",".strip() Whitespace Cleanup","str -> lowercase via .lower()","print(sep=..., end=...)",'f-Strings vs "%.2f" % Exam Style'],analogy:'`input()` hands you everything inside a **text envelope (`str`)** — even if someone typed `42`, Python hands you `"42"`. You MUST open it with `int(...)` before doing math!',explanation:'Whenever `input()` reads a line from keyboard or stdin tests, it ALWAYS hands back a **`str`**. If a user types `5` then `3`, raw `a = input(); b = input(); print(a + b)` concatenates two strings into **`"53"`** instead of `8`! Always cast numbers right away: **`int(input())`** converts integer text `"42"` to `42`, and **`float(input())`** handles decimal text `"3.5"`. On text inputs, attach **`.strip()`** (`w = input().strip()`) to strip accidental trailing spaces or `\\r` newlines, and **`.lower()`** when checking words case-insensitively! Note that `int("3.9")` fails (`ValueError`), whereas `int(3.9)` truncates decimal digits toward zero (`3`). Inside **`print(v1, v2, sep="-", end="!")`**, `sep` changes the glue between arguments (default space `" "`), and `end` changes what prints at the end (default newline `"\\n"`). To lock float output to 2 decimals, both modern **f-strings** (`f"{ratio:.2f}"`) and classic **`%` formatting** (`"%.2f" % ratio`) work cleanly (exams often use `"%.2f" % val`!).',snippet:`raw_a, raw_b = "10", "3"
print("Text join:", raw_a + raw_b)    # "103" (trap!)
a, b = int(raw_a), int(raw_b)
print("Math sum:", a + b)             # 13

print("A", "B", "C", sep="-", end=" | ")
print("%.2f" % (a / b))               # 3.33 on SAME line!`,examples:[{label:"Classic input() String Glue Trap Fixed with int()",code:`s1, s2 = "5", "3"        # Just like raw input() values!
print("Broken:", s1 + s2)
print("Fixed :", int(s1) + int(s2))`,expectedOutput:`Broken: 53
Fixed : 8`,whyItWorks:'`+` concatenates strings when given `"5"` and `"3"`, whereas wrapping with `int(...)` turns them into real integers `5 + 3 = 8`.'},{label:"Cleaning Input (.strip + .lower) & Custom sep/end",code:`word = "  Python\\n".strip()
print(word, word.lower(), sep=" -> ", end=" [OK]\\n")`,expectedOutput:"Python -> python [OK]",whyItWorks:'`.strip()` removes outer spaces and `\\n`, `sep=" -> "` joins arguments cleanly, and `end=" [OK]\\n"` customizes the ending.'},{label:"2-Decimal Formatting: Classic %.2f vs Modern f-string",code:`avg = 23 / 2
print("%.2f" % avg)
print(f"{avg:.2f}")`,expectedOutput:`11.50
11.50`,whyItWorks:'Notice `%.2f` and `f"{avg:.2f}"` pad trailing zeros (`11.50`), unlike `round(11.5, 2)` which prints `11.5` without the trailing zero!'}],symbolBreakdown:[{symbol:"int(input())",meaning:"Reads typed text line and converts it into a math integer"},{symbol:".strip() / .lower()",meaning:"Removes outer whitespace and returns lowercase copy safely"},{symbol:'sep="-" / end=" "',meaning:"Overrides separator between args and line-ending newline"},{symbol:'"%.2f" % x',meaning:"Always prints exact 2 decimal places (even trailing .50 zero!)"}],rememberHook:'`input()` ALWAYS returns `str`! Cast numbers with `int(...)`/`float(...)`, clean text with `.strip()`, and pad decimals via `"%.2f" % val` or `f"{val:.2f}"`!',checkQuestion:'Why does `"%.2f" % 11.5` print `11.50` while `11.5` alone does not, and why must you cast `input()`? Ready for Topic 8?'},{title:"8. Arithmetic Operators (+, -, *, /, //, %, **) & Negative Floor Trap",subtopics:["Order of Precedence (PEMDAS)","True Division (/) Always float","Floor Division (//) Rounds Down to -infinity","Modulo Remainder (%)","Exponent (**) vs Unary Minus (-4 ** 2)","Compound Assignment (+=, *=, //=)"],analogy:"Single slash `/` slices pizza smoothly into exact decimals (`23 / 2 = 11.5`). Double slash `//` hits the elevator button to the **floor strictly BELOW** — on `-3.66`, the floor strictly BELOW is **`-4`**, NOT `-3`!",explanation:"Standard math uses `+`, `-`, `*`, obeying **PEMDAS Precedence**: `(...)` parentheses first, `**` exponentiation second, `*`, `/`, `//`, `%` third (left-to-right), and `+`, `-` last. Master 4 critical Python arithmetic rules: **True Division (`/`):** `/` ALWAYS returns a **`float`**, even for clean division (`10 / 2 == 5.0`, `23 / 2 == 11.5`)! **Floor Division (`//`):** rounds **DOWN toward negative infinity** (`-∞`). Positive `23 // 2 == 11` drops `.5`, while negative **`-11 // 3 == -4`** (`-3.666` rounds DOWN below `-3` to `-4` — Python's most famous exam trap!). **Modulo (`%`):** returns the integer **remainder** after division (`10 % 3 == 1`; `n % 2 == 0` tests evenness). **Exponentiation (`**`):** raises powers (`2 ** 3 == 8`). Watch precedence: `-4 ** 2` evaluates `-(4 ** 2) = -16`, so wrap negatives as `(-4) ** 2 == 16`! Never use `^` for powers — `^` is Bitwise XOR! Compound operators (`x += 5`, `x //= 2`) update variables concisely.",snippet:`print(10 / 2, 23 / 2)      # 5.0 11.5 (/ always gives float)
print(23 // 2, -11 // 3)   # 11 -4  (floors DOWN to -4!)
print(10 % 3, 2 ** 4)      # 1 16
print(-4 ** 2, (-4) ** 2)  # -16 16 (** binds tighter than unary -!)`,examples:[{label:"Positive vs Negative Floor Division (//)",code:`print("23 / 2  =", 23 / 2)
print("23 // 2 =", 23 // 2)
print("-11 / 3 =", round(-11 / 3, 2))
print("-11 // 3=", -11 // 3)`,expectedOutput:`23 / 2  = 11.5
23 // 2 = 11
-11 / 3 = -3.67
-11 // 3= -4`,whyItWorks:"Because `-3.67` sits between `-4` and `-3`, flooring DOWN (`//`) always lands on the smaller number `-4`!"},{label:"Negative Base Exponentiation Trap",code:`x = -4
print("x ** 2   =", x ** 2)
print("-4 ** 2  =", -4 ** 2)
print("(-4)**2  =", (-4) ** 2)`,expectedOutput:`x ** 2   = 16
-4 ** 2  = -16
(-4)**2  = 16`,whyItWorks:"Notice! When `x = -4` is already bound in a variable, `x ** 2` squares `-4` (`16`), whereas writing literal `-4 ** 2` runs `-(4 ** 2) = -16` unless parenthesized!"},{label:"Splitting Total Seconds Using // and %",code:`total_sec = 135
mins = total_sec // 60
rem_sec = total_sec % 60
print(f"{mins}m {rem_sec}s")`,expectedOutput:"2m 15s",whyItWorks:"`//` extracts full whole minutes (`2`) and `%` extracts the leftover remainder seconds (`15`)."}],symbolBreakdown:[{symbol:"/ vs //",meaning:"`/` returns `float` always (`5.0`); `//` floors DOWN toward `-infinity` (`-11 // 3 == -4`)"},{symbol:"%",meaning:"Modulo division remainder (`135 % 60 == 15`)"},{symbol:"** vs ^",meaning:"`**` computes exponent (`2 ** 4 == 16`); `^` is Bitwise XOR, NOT power!"},{symbol:"(-4) ** 2",meaning:"Parentheses square `-4` -> `+16`, whereas `-4 ** 2` negates `4 ** 2` -> `-16`"}],rememberHook:"`/` ALWAYS produces `float`; `-11 // 3 == -4` (floors DOWN!); use `**` (NEVER `^`) for exponents!",checkQuestion:"Can you predict `10 / 2`, `-11 // 3`, `10 % 3`, and `(-4) ** 2` without running code? Ready for Topic 9?"},{title:"9. Comparison, Logical (and/or/not), Identity (is), Membership (in) & Bitwise",subtopics:["== vs != vs < <= > >=","Chained Comparisons (10 <= x <= 20)","and / or / not Boolean Logic","Identity: is vs == (None Check)","Membership: in / not in","Bitwise (&, |, ^, ~, <<, >>)"],analogy:"`==` checks whether two shirts have the **exact same color** (equal values); `is` checks whether they are literally the **same single shirt** in RAM! And `in` asks whether a letter/item lives inside text or a collection!",explanation:'Comparisons test conditions and return `bool` (`True`/`False`): `==` (equal — never confuse with `=`!), `!=` (not equal), `<`, `<=`, `>`, `>=`. Python even lets you chain them cleanly: `10 <= age <= 20` checks BOTH sides automatically! **Logical Operators** use English words **`and`**, **`or`**, **`not`** (NOT `&&`, `||`, `!`): `and` requires both True, `or` needs at least one True, `not` flips True ↔ False. **Identity (`is` / `is not`)** checks whether two names share the exact same RAM address (`id(a) == id(b)`): ALWAYS check `None` via `x is None`, and compare numbers/text values via `==`! **Membership (`in` / `not in`)** checks whether a substring or element exists inside a string or collection (`"py" in "Python".lower()` -> `True`!). Finally, **Bitwise Operators** work bit-by-bit on binary `0`s and `1`s: `&` (AND), `|` (OR), `^` (XOR — why `2 ^ 3 == 1` instead of `8`!), `~` (bitwise NOT `-(x+1)`), `<<` (left shift: `12 << 2 == 48`, multiplies by `2 ** 2`), and `>>` (right shift: divides by `2 ** k`).',snippet:`age = 16
print(13 <= age <= 19)          # True (chained comparison!)
print(True and not False)       # True
x = None
print(x is None)                # True (always use 'is' for None)
print("py" in "Python".lower()) # True (case-insensitive check)
print(2 ^ 3, 12 << 2)           # 1 48 (XOR vs binary left shift!)`,examples:[{label:"Case-Normalized Membership Check (in)",code:`w = "Python3"
print("exact :", "py" in w)
print("lower :", "py" in w.lower())`,expectedOutput:`exact : False
lower : True`,whyItWorks:'`in` is case-sensitive (`"py"` != `"Py"`), so calling `w.lower()` makes the substring search match regardless of uppercase letters.'},{label:"Identity (is) vs Value Equality (==)",code:`a = [1, 2]
b = [1, 2]
status = None
print("equal values:", a == b, "| same RAM box:", a is b)
print("is None check:", status is None)`,expectedOutput:`equal values: True | same RAM box: False
is None check: True`,whyItWorks:"`a` and `b` are two distinct list objects holding identical values (`==` True, `is` False); `status is None` checks identity with the single `None` object."},{label:"Bitwise XOR (^) Trap & Fast Binary Shift (<< / >>)",code:`print("2 ** 3 =", 2 ** 3, "| 2 ^ 3 =", 2 ^ 3)
print("5 & 3  =", 5 & 3,  "| 5 | 3 =", 5 | 3)
print("12 << 2 =", 12 << 2, "| 12 >> 1 =", 12 >> 1)`,expectedOutput:`2 ** 3 = 8 | 2 ^ 3 = 1
5 & 3  = 1 | 5 | 3 = 7
12 << 2 = 48 | 12 >> 1 = 6`,whyItWorks:"In binary, `2` is `10` and `3` is `11`: XOR (`^`) gives `01 = 1` (NOT `8`!). Shifting left by 2 bits (`12 << 2`) multiplies `12 * 4 = 48`."}],symbolBreakdown:[{symbol:"== vs is",meaning:"`==` checks equal values; `is` checks identical RAM object address (`x is None`)"},{symbol:"and / or / not",meaning:"Readable English boolean operators replacing `&&`, `||`, `!`"},{symbol:"in / not in",meaning:"Tests whether substring or item exists (case-sensitive on strings!)"},{symbol:"2 ^ 3 and 12 << 2",meaning:"Bitwise XOR (`10 ^ 11 = 01 = 1`) and left shift (`12 << 2 = 48`)"}],rememberHook:"Use `==` for values, `is` for `None`, `in` (with `.lower()` if case-insensitive) for membership, and `**` (not `^`) for powers!",checkQuestion:"Do you feel 100% confident with every comparison, logical, identity, membership, and bitwise operator — and ready for Memory Trace & Python Lab 1?"}],memoryHooks:[{question:'What is the difference between `# comment` and `"""Docstring"""` in Python?',answer:'Python skips `#` completely at runtime, whereas a `"""Docstring"""` at the top of a module/function is saved in `__doc__` for documentation & `help()`.'},{question:"What is the difference between `23 / 2`, `23 // 2`, and `-11 // 3` in Python?",answer:"`23 / 2 = 11.5` (always float), `23 // 2 = 11` (floor), `-11 // 3 = -4` (floors DOWN toward `-infinity`, NOT `-3`!)."},{question:'What does `"5" * 3` produce vs `int("5") * 3`?',answer:'`"5" * 3` repeats the string `"555"`; `int("5") * 3` multiplies numerically to `15`.'},{question:"Why does `2 ^ 3` evaluate to `1` instead of `8` in Python?",answer:"`^` is Bitwise XOR (`010 ^ 011 = 001`), NOT power! Exponentiation uses `2 ** 3 == 8`."},{question:"Why should you compare values with `==` and `None` with `is None`?",answer:"`==` checks equal contents, whereas `is` checks whether two names point to the exact same object address in RAM (`None` is a single shared object)."}],predictBeforeRun:{prompt:"Look closely at this beginner bug. What happens when the user types `5` and `3` into `input()` without `int(...)`?",brokenCode:`a = input()
b = input()
print(a + b) # Expects 8, what does it print?!`,fixedCode:`a = int(input())
b = int(input())
print(a + b)`,options:["8",'"53" (string concatenation because input() always returns str!)',"TypeError crash","5.3"],correctIndex:1,explanation:'`input()` ALWAYS returns a `str`. The `+` operator joins strings (`"5" + "3" -> "53"`). Wrap with `int(input())` before doing math!'},visualizerSteps:[{step:1,line:1,caption:"`x = 10` creates an `int(10)` object on the Heap and binds name `x` to it.",codeExcerpt:"x = 10; y = x",cells:[{id:"nx",name:"x (name ref)",type:"ref",value:"-> Heap 0x5010",address:"Frame",region:"stack",pointsTo:"h10"},{id:"ny",name:"y (name ref)",type:"ref",value:"-> Heap 0x5010",address:"Frame",region:"stack",pointsTo:"h10"},{id:"h10",name:"int object",type:"int",value:"10",address:"0x5010",region:"heap",note:"Shared immutable object"}]},{step:2,line:2,caption:'Rebinding `x = "Py"` moves ONLY `x`’s tag to a new `str` object — `y` stays pointing to `10`!',codeExcerpt:'x = "Py"',cells:[{id:"nx",name:"x (name ref)",type:"ref",value:"-> Heap 0x5080",address:"Frame",region:"stack",pointsTo:"hpy"},{id:"ny",name:"y (name ref)",type:"ref",value:"-> Heap 0x5010",address:"Frame",region:"stack",pointsTo:"h10"},{id:"h10",name:"int object",type:"int",value:"10",address:"0x5010",region:"heap"},{id:"hpy",name:"str object",type:"str",value:'"Py"',address:"0x5080",region:"heap",note:"Dynamic typing swapped the tag target!"}]}],parsons:{prompt:"Order the lines to read two integers `a`, `b`, print exact `/` ratio (`%.2f`), floor division `//`, and power `**`:",lines:["a = int(input())","b = int(input())",'print("%.2f" % (a / b), a // b, a ** 2)'],correctOrder:[0,1,2],hint:"Convert both inputs to int first, then compute /, //, and **."},challenge:{title:"Python Lab 1: Input, Division, Power & Membership",prompt:'Read three lines from stdin: integer `a`, integer `b` (`b != 0`), and a text word `w`. On line 1 print `a / b` rounded to 2 decimal places (`"%.2f" % (a / b)`), `a // b`, and `a ** 2` separated by spaces. On line 2 print `True` or `False` for `"py" in w.lower()` followed by a space and `ord(w[0])`.',starterFiles:{"main.py":`a = int(input())
b = int(input())
w = input().strip()

# TODO: line 1 -> a/b (2 decimals), a//b, a**2
# TODO: line 2 -> ("py" in w.lower()) and ord(w[0])
`},solutionCode:`a = int(input())
b = int(input())
w = input().strip()

print("%.2f" % (a / b), a // b, a ** 2)
print("py" in w.lower(), ord(w[0]))
`,testCases:[{id:"t1",tier:"basic",label:"Positive floor + contains py",stdin:`23
2
Python
`,expectedStdout:`11.50 11 529
True 80`},{id:"t2",tier:"edge",label:"Negative floor division (-11 // 3)",stdin:`-11
3
Code
`,expectedStdout:`-3.67 -4 121
False 67`},{id:"t3",tier:"stress",label:"Negative power + lowercase",stdin:`-4
2
py
`,expectedStdout:`-2.00 -2 16
True 112`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Python Syntax & Operator Traps",context:"Select ALL lines that fail or do the wrong math in Python 3.",lines:["1_score = 95","c = 2 + 3 j","power_val = 2 ^ 3",'msg = "Hello" + 5','ok = "a" in "cat"'],acceptedLines:[0,1,2,3],explanation:"Line 1 starts identifier with a digit (`1_score`); Line 2 puts a space between `3` and `j` in complex literal (`2 + 3j`); Line 3 uses XOR `^` instead of `**`; Line 4 adds `str + int` (TypeError—use `str(5)`!). Only Line 5 is valid.",fixSnippet:`score_1 = 95
c = 2 + 3j
power_val = 2 ** 3
msg = "Hello" + str(5)
ok = "a" in "cat"`,bugTag:"python-logic"},feynman:{question:"Contrast a Compiler vs an Interpreter (like C++ vs Python), and explain why `input()` needs `int(...)` and how `/` differs from `//`.",rubricKeywords:["interpreter","line","string","int","float","floor"],sampleChecklist:["Compiler translates the whole program first; Interpreter executes statement-by-statement.","input() returns str, so arithmetic requires int() or float() conversion.","/ returns a float, whereas // floors toward negative infinity."]},drawers:{oaPatterns:["Python Floor-Division MCQ Favorite: `-11 // 3 == -4` (NOT `-3`!), because Python floors toward `-infinity`.","Exam Question: Compiler vs Interpreter table + Docstring vs `#` comment rules."],underTheHood:["This app executes your code natively inside WebAssembly CPython 3.12 (Pyodide) with zero server calls."]}},{id:"ch-25",chapterNumber:2,trackId:7,language:"python",title:"Control Flow, Strings, Lists, Sets & Dicts",subtitle:"Indentation if/elif, for/while else:, slicing, tuples (1,), unique sets & dictionaries",mentalModel:"Think of Python’s 4 containers like organizing tools: List `[ ]` = editable shelf in order; Tuple `( )` = laminated sealed menu; Set `{1, 2}` = unique badge bin (no duplicates!); Dictionary `{k: v}` = fast phonebook lookup by unique key!",keyTakeaways:["Python uses INDENTATION (4 spaces) + colons `:` instead of `{ }` braces. `else` on `for`/`while` runs ONLY if the loop finished normally without `break`!","`slice[start:stop:step]`: `stop` is excluded (`a[1:4]` gives indices 1, 2, 3), and `a[::-1]` reverses a string or list cleanly.","List `[]` is Mutable (can change); Tuple `()` is Immutable (write-protected, single item needs a comma `(1,)`, valid dict key!).","Set `{...}` stores UNIQUE immutable items (`set()` for empty set, because `{}` creates an empty Dict!). `.discard()` avoids KeyError; `.remove()` raises KeyError if missing."],conceptSteps:[{title:"1. if/elif/else, Indentation & Loop-else",analogy:"Instead of `{ }` braces, Python draws invisible fence walls using indentation — move one tab left, and you stepped outside the `if` or loop!",explanation:'Check ranges with `if ... elif ... else:`. Truthiness treats `0`, `""`, `[]`, `{}`, `None`, and `False` as false. Loop through ranges with `for i in range(start, stop, step):` (`stop` excluded!). Uniquely in Python, a `for` or `while` can have an `else:` block that runs ONLY when NO `break` fired (super clean for search loops!). Use `pass` as an empty placeholder.',snippet:`nums = [4, 7, 9]
for x in nums:
    if x == 5:
        print("Found 5")
        break
else:
    print("No Break: 5 missing") # Runs because break never happened!`,symbolBreakdown:[{symbol:"elif",meaning:'Short for "else if" in Python condition chains'},{symbol:"range(1, 6)",meaning:"Generates 1, 2, 3, 4, 5 (stops BEFORE 6!)"},{symbol:"for ... else:",meaning:"Runs ONLY if loop finished naturally without hitting break"}],rememberHook:'Loop `else:` = "NO-BREAK clause" — it runs ONLY if `break` was skipped!'},{title:"2. Strings & Mutable Lists + Slicing [start:stop:step]",analogy:"Slicing `[start:stop:step]` cuts a ribbon between scissors marks `start` and `stop` (never including `stop`). Writing `b = a` only ties another string to the SAME balloon (`a.copy()` buys a new balloon)!",explanation:'Lists `[10, "India", 3.5]` can mix types, grow/shrink (`.append()`, `.pop()`), and slice (`a[1:4]`, `a[::-1]` reverses, `a[-3:]` last 3). Built-ins: `len`, `sum`, `min`, `max`, `sorted` (returns a NEW sorted list without altering original), `enumerate`, `all`, `any`. Warning: `b = a` aliases the SAME list — mutating `b[0]` mutates `a[0]`! Use `b = a.copy()` or `b = a[:]`.',snippet:`a = [9, 8, 7, 6, 5, 4]
print(a[0:3], a[::-1]) # [9, 8, 7]  [4, 5, 6, 7, 8, 9]

orig = [5, 1, 9]
s_copy = sorted(orig)  # orig stays [5, 1, 9]!
alias = orig
clone = orig.copy()
print(s_copy, clone)`,symbolBreakdown:[{symbol:"a[start:stop:step]",meaning:"Slice from start up to stop-1 stepping by step"},{symbol:"sorted(lst)",meaning:"Returns a new sorted list while keeping lst unchanged"},{symbol:"a.copy() vs b = a",meaning:"copy() makes an independent shallow clone; = shares the same list"}],rememberHook:"`sorted(a)` leaves `a` untouched. Slice `a[start:stop]` stops ONE BEFORE `stop`!"},{title:"3. Immutable Tuples () & the Single-Item (1,) Trap",analogy:"A List is a whiteboard you can erase; a Tuple is printed under laminated plastic — faster, write-protected, and allowed as a Dictionary key!",explanation:"Tuples use parentheses `t = (10, 20, 30)`. Once created, you cannot add or reassign elements (`t[0] = 9` -> TypeError). CRITICAL: a 1-element tuple MUST end with a comma `t1 = (5,)` — without the comma, `(5)` is just the integer `5`! If a tuple contains a mutable list `t = (1, [4, 5])`, the inner list items can still change (`t[1][0] = 42`).",snippet:`not_a_tuple = (5)
real_tuple = (5,)
print(type(not_a_tuple), type(real_tuple)) # <class 'int'> <class 'tuple'>

t = (1, 2, [4, 5])
t[2][0] = 42 # Valid because t[2] is a mutable list!
print(t)`,symbolBreakdown:[{symbol:"(x,)",meaning:"Single-element tuple MUST include trailing comma"},{symbol:"list() / tuple()",meaning:"Convert cleanly back and forth between mutable list and tuple"}],rememberHook:"Empty? `()`. One item? `(x,)` with trailing comma! Tuple = immutable -> safe Dict key!"},{title:"4. Unique Sets & Key-Value Dictionaries",analogy:"A Set is a bouncer who drops duplicates at the door; a Dictionary is a coat check giving each unique ticket (`key`) its matching coat (`value`).",explanation:'Create an empty set with `set()` (NOT `{}` — `{}` is an empty `dict`!). Sets eliminate duplicates, disallow mutable items (`list`), and support `.add()`, `.discard(x)` (no crash if missing) vs `.remove(x)` (crashes if missing), `s1 | s2` (union), `s1 & s2` (intersection), `issubset`/`isdisjoint`, and `frozenset` (completely immutable set). Dictionaries `d = {"day1": 420}` require immutable unique keys (`str`, `int`, `tuple`), with `.get(k)` and `.pop(k)`.',snippet:`s = {1, 2, 2, 3}
s.discard(99)          # Safe: no error even though 99 absent
empty_set = set()      # NEVER {} (that's dict!)

d = {"A": 90, "B": 80}
d["C"] = 95            # Insert or update
print(sorted(s), d.get("Z", -1)) # [1, 2, 3] -1`,symbolBreakdown:[{symbol:"set() vs {}",meaning:"set() creates empty set; {} creates empty dictionary!"},{symbol:"discard vs remove",meaning:"discard(x) ignores missing items; remove(x) raises KeyError"},{symbol:"d.get(k, default)",meaning:"Safe lookup returning default instead of crashing with KeyError"}],rememberHook:"`{}` is a DICT! Use `set()` for empty set. `discard()` never crashes on missing items!"}],memoryHooks:[{question:"What creates an empty Set vs an empty Dictionary in Python?",answer:"`set()` creates an empty Set; `{}` creates an empty Dictionary!"},{question:"Why does `(10)` have type `int` while `(10,)` has type `tuple`?",answer:"Python needs the trailing comma `,` inside single-element parentheses to distinguish a 1-item tuple from grouping parentheses."},{question:"What is the difference between `s.discard(x)` and `s.remove(x)` on a Set?",answer:"Both remove `x` if present; if `x` is missing, `discard(x)` does nothing while `remove(x)` raises a `KeyError`."}],predictBeforeRun:{prompt:"Trace `for-else` AND list aliasing (`b = a`): what gets printed?",brokenCode:`a = [1, 2, 3]
b = a
b[0] = 99
for x in a:
    if x == 50:
        break
else:
    print("A:", a[0], "LoopDone")`,fixedCode:`a = [1, 2, 3]
b = a.copy() # Separate copy so edits to b leave a intact!
b[0] = 99
print("A:", a[0], "B:", b[0])`,options:["Nothing prints because else is skipped","A: 99 LoopDone (b modified shared list a, and break never fired so else ran!)","A: 1 LoopDone","SyntaxError on for-else"],correctIndex:1,explanation:"`b = a` binds both names to the SAME list object (`a[0]` becomes `99`). And since `50` was never found, `break` never ran — triggering the `else:` block!"},visualizerSteps:[{step:1,line:1,caption:"`a = [1, 2, 3]; b = a` ties TWO labels to ONE mutable Heap list.",codeExcerpt:`a = [1, 2, 3]
b = a`,cells:[{id:"va",name:"a",type:"ref",value:"-> List @ 0x6100",address:"Frame",region:"stack",pointsTo:"hlst"},{id:"vb",name:"b",type:"ref",value:"-> List @ 0x6100",address:"Frame",region:"stack",pointsTo:"hlst"},{id:"hlst",name:"list object",type:"list",value:"[1, 2, 3]",address:"0x6100",region:"heap",note:"Mutating through b hits a too!"}]},{step:2,line:3,caption:"After `c = a.copy()`, `c` gets its OWN independent list on the Heap.",codeExcerpt:"b[0] = 99; c = a.copy(); c[0] = 7",cells:[{id:"va",name:"a",type:"ref",value:"-> 0x6100",address:"Frame",region:"stack",pointsTo:"hlst"},{id:"vb",name:"b",type:"ref",value:"-> 0x6100",address:"Frame",region:"stack",pointsTo:"hlst"},{id:"vc",name:"c",type:"ref",value:"-> 0x6240",address:"Frame",region:"stack",pointsTo:"hc"},{id:"hlst",name:"shared list",type:"list",value:"[99, 2, 3]",address:"0x6100",region:"heap"},{id:"hc",name:"copied list",type:"list",value:"[7, 2, 3]",address:"0x6240",region:"heap",note:"Independent shallow copy"}]}],parsons:{prompt:"Order the lines to parse comma-separated words into a deduplicated sorted list and count vowels in each word:",lines:['words = input().strip().split(",")',"unique_sorted = sorted(set(words))","counts = {}","for w in unique_sorted:","    counts[w] = len(w)","print(unique_sorted)"],correctOrder:[0,1,2,3,4,5],hint:"Split string on comma -> deduplicate with set() + sorted() -> build dict in loop -> print."},challenge:{title:"Python Lab 2: List Slice, Set Union & Word-Length Dictionary",prompt:'Read 3 lines from stdin:\nLine 1: comma-separated integers (e.g. `4,1,2,2,9`).\nLine 2: comma-separated integers for a second set (e.g. `2,5`).\nLine 3: comma-separated unique keys + lookup key separated by `|`? Even simpler: comma-separated `k:v` pairs like `a:10,b:20` AND on line 4 a lookup key `k`.\nPrint:\n- Line 1: reversed slice of list 1 (`lst1[::-1]`)\n- Line 2: sorted union of set1 | set2 (`sorted(set1 | set2)`)\n- Line 3: `d.get(k, "MISSING")`',starterFiles:{"main.py":`lst1 = [int(x) for x in input().strip().split(",")]
lst2 = [int(x) for x in input().strip().split(",")]
pairs = input().strip().split(",")
lookup = input().strip()

# TODO: build set1, set2, dictionary d, then print the 3 outputs
`},solutionCode:`lst1 = [int(x) for x in input().strip().split(",")]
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
`,testCases:[{id:"t1",tier:"basic",label:"Reverse + Set union + Found key",stdin:`4,1,2,2,9
2,5
a:10,b:20
b
`,expectedStdout:`[9, 2, 2, 1, 4]
[1, 2, 4, 5, 9]
20`},{id:"t2",tier:"edge",label:"Missing dict key",stdin:`7,7
7
red:1
blue
`,expectedStdout:`[7, 7]
[7]
MISSING`},{id:"t3",tier:"stress",label:"Disjoint sets + negative ints",stdin:`-3,0,5
10,2
x:99,y:-1
y
`,expectedStdout:`[5, 0, -3]
[-3, 0, 2, 5, 10]
-1`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Python Collection & Tuple/Set Traps",context:"Select ALL lines that crash with a TypeError/KeyError or fail to create what the comment expects.",lines:["empty = {} # intends to create an empty set","single = (42) # intends to create a 1-item tuple","bad_set = {[1, 2], [3, 4]}","tup = (10, 20)","tup[0] = 99",'ok_dict = {(1, 2): "origin"}'],acceptedLines:[0,1,2,4],explanation:"Line 1 creates an empty dict `{}` instead of `set()`; Line 2 creates an `int` `(42)` instead of `(42,)`; Line 3 puts unhashable mutable lists inside a set (`TypeError`); Line 5 tries to mutate an immutable tuple (`TypeError`). Line 6 is valid because tuples can be dict keys!",fixSnippet:`empty = set()
single = (42,)
good_set = {(1, 2), (3, 4)}
tup = (10, 20)
ok_dict = {(1, 2): "origin"}`,bugTag:"python-logic"},feynman:{question:"Compare List, Tuple, Set, and Dictionary (mutability, ordering, duplicates, and valid keys/elements), and explain Python’s loop `else:` clause.",rubricKeywords:["mutable","immutable","unique","duplicate","key","break"],sampleChecklist:["List [] is ordered & mutable; Tuple () is ordered & immutable.","Set {} stores unique immutable items; Dict {k:v} maps unique immutable keys to values.","for/while else: runs only when the loop completes normally without break."]},drawers:{oaPatterns:["Classic Exam Comparison: List vs Tuple vs Set vs Dictionary table.",'Why can a Tuple be a Dictionary key (`{(1, 2): "ok"}`) while a List cannot (`{[1, 2]: "err"}`)? Lists are mutable (unhashable)!'],underTheHood:["Python Sets and Dictionaries use O(1) hash tables underneath — which is why `x in my_set` is nearly instant compared to O(N) scanning a list!"]}},{id:"ch-26",chapterNumber:3,trackId:7,language:"python",title:"NumPy Arrays, Slicing & Statistics",subtitle:"ndarray vs list, shape/ndim/dtype/astype, slice views, vectorization, percentile & variance",mentalModel:"A Python list is a chain of pointers scattered across RAM (each item wearing a heavy type-label jacket); a NumPy `ndarray` packs identical items shoulder-to-shoulder in one flat block so math happens at C-speed without `for` loops!",keyTakeaways:["NumPy arrays (`import numpy as np`) store **homogeneous** data in contiguous RAM -> **vectorization** computes `arr * 2` or `arr ** 0.5` across millions of values with zero Python loops.","Inspect shape & type with `.ndim` (dimensions), `.shape` (rows, cols tuple), `.dtype` (element type), and convert safely with `.astype(np.int32)` or `.astype(float)`.","**CRITICAL VIEW TRAP:** Unlike Python lists where `s = a[1:3]` creates a copy, NumPy slices are **VIEWS** sharing the SAME memory — changing `s[0] = 99` mutates the original `arr` unless you write `.copy()`!","Descriptive Stats: `np.percentile(arr, q)` uses `q` in `[0, 100]` (`np.quantile` uses `[0, 1]`), `iqr = p75 - p25`, and variance `np.var(a)` computes mean of squared deviations (`ddof=0`)."],conceptSteps:[{title:"1. Python List vs NumPy ndarray & Creation Functions",analogy:"A Python list is 1,000 individual gift-wrapped boxes with address tags; a NumPy array is an egg carton storing identical raw numbers side-by-side.",explanation:"Create `ndarray`s using `np.array(...)`, `np.asarray(...)` (avoids copying if already ndarray), `np.arange(start, stop, step)`, `np.zeros((r, c))`, `np.ones((r, c))`, `np.zeros_like(a)`, and `np.ones_like(a)`. Vectorized math operates element-by-element (`arr * arr`, `1 / arr`, `arr ** 0.5`) — 10x to 100x faster than Python `for` loops!",snippet:`import numpy as np

a = np.array([1.0, 4.0, 9.0])
m = np.array([[1, 2, 3], [4, 5, 6]])
print(m.ndim, m.shape, m.dtype) # 2 (2, 3) int64
print(np.sqrt(a))               # [1. 2. 3.] vectorized!`,symbolBreakdown:[{symbol:".ndim / .shape",meaning:"Number of axes (2 for matrix) and tuple of axis lengths ((rows, cols))"},{symbol:".dtype",meaning:"Single uniform element type (e.g., int64, float64)"},{symbol:".astype(np.int32)",meaning:"Returns converted array (float -> int truncates decimals!)"}],rememberHook:"Uniform box (`dtype`) + Contiguous RAM = Vectorized math at C speed with NO `for` loop!"},{title:"2. Indexing, 2D Slicing & The Critical Slice-View Rule",analogy:"A Python list slice prints a photocopy; a NumPy array slice cuts a live skylight window right into the original array — paint through the window and you paint the original wall!",explanation:"NumPy supports 1D (`arr[2:7:2]` or `slice(2, 7, 2)`) and 2D slicing (`arr2d[row_slice, col_slice]`). Broadcasting fills slices: `arr[5:8] = 12`. To grab the last column as a 2D column vector (from your Unit 5 slide activity!), write `arr2d[:, -1:]`. To avoid accidental edits to the original array, call `arr[1:3].copy()`!",snippet:`import numpy as np

arr = np.arange(6)        # [0 1 2 3 4 5]
sub = arr[2:4]            # VIEW (not a copy!)
sub[0] = 999
print(arr)                # [0 1 999 3 4 5] -> ORIGINAL CHANGED!

mat = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
print(mat[:, -1:])        # Last column [[3], [6], [9]]`,symbolBreakdown:[{symbol:"mat[r_slice, c_slice]",meaning:"Comma separates row slice from column slice in 2D arrays"},{symbol:"sub = arr[2:4]",meaning:"View sharing RAM with arr! Use .copy() for an independent copy"},{symbol:"mat[:, -1:]",meaning:"All rows `:`, last column kept 2D `-1:`"}],rememberHook:"Python list slice = COPY. NumPy slice = LIVE VIEW into original RAM (`.copy()` to detach)!"},{title:"3. Type Casting with .astype() & Vectorized Scalars",analogy:"Think of `.astype()` like pouring water (`float64`) into integer ice-cube trays (`np.int32`) — decimals get chopped off cleanly.",explanation:"Calling `arr.astype(np.int32)` truncates floats toward zero (`3.7 -> 3`, `-2.6 -> -2`). You can also parse string arrays into numbers with `str_arr.astype(float)`. Remember: `.astype()` ALWAYS creates a new array copy rather than editing in place.",snippet:`import numpy as np

nums = np.array([3.7, -1.2, -2.6])
print(nums.astype(np.int32)) # [3 -1 -2] truncated

s = np.array(["1.25", "-9.5", "42"])
print(s.astype(float))       # [ 1.25 -9.5  42.  ]`,symbolBreakdown:[{symbol:"arr.astype(dtype)",meaning:"Casts all elements to a new array with target dtype"}],rememberHook:"`.astype()` returns a brand-new casted array; floats truncate toward zero (`-2.6 -> -2`)."},{title:"4. Descriptive Statistics: Mean, Percentile, IQR & Variance",analogy:"Mean & Median find the center of your exam scores; Percentile, IQR (`p75 - p25`), and Variance tell you how widely scores spread out!",explanation:"NumPy calculates whole-array or axis-wise stats in one call (`axis=0` works down each column; `axis=1` works across each row!). `np.percentile(a, q)` takes `q` from `0` to `100` (`np.percentile(a, 50)` == median!), whereas `np.quantile(a, q)` takes `0.0` to `1.0` (`0.5`). `np.var(a)` computes $\\sigma^2 = \\frac{\\sum (x_i - \\mu)^2}{N}$ (`ddof=0` default).",snippet:`import numpy as np

data = np.array([2, 4, 4, 4, 5, 5, 7, 9])
p25 = np.percentile(data, 25)
p75 = np.percentile(data, 75)
print("Med:", np.median(data), "IQR:", p75 - p25, "Var:", np.var(data))`,symbolBreakdown:[{symbol:"np.percentile(a, 75)",meaning:"75th percentile (q in 0..100); quantile uses 0..1"},{symbol:"axis=0 vs axis=1",meaning:"0 = collapse down rows (per column); 1 = collapse across columns (per row)"},{symbol:"np.var(a)",meaning:"Population variance by default (ddof=0); pass ddof=1 for sample variance"}],rememberHook:"Axis rule: `axis=0` goes DOWN columns (v); `axis=1` goes ACROSS rows (->)."}],memoryHooks:[{question:"Why are NumPy arrays 10x–100x faster than Python lists for math?",answer:"NumPy stores uniform-type elements in one contiguous C-style RAM block, avoiding per-element Python object/pointer indirection and enabling vectorized math."},{question:"If `s = arr[1:4]` on a NumPy array and you run `s[0] = 999`, what happens to `arr[1]`?",answer:"`arr[1]` ALSO becomes `999` because NumPy slicing returns a View, not a copy!"},{question:"In `np.percentile(mat, 50, axis=0)`, does `axis=0` summarize each row or each column?",answer:"`axis=0` summarizes down each COLUMN; `axis=1` summarizes across each ROW."}],predictBeforeRun:{prompt:"Predict what `print(arr)` outputs after modifying `slice_view` in NumPy!",brokenCode:`import numpy as np
arr = np.arange(5)      # [0, 1, 2, 3, 4]
slice_view = arr[1:4]   # [1, 2, 3]
slice_view[:] = 77
print(arr)`,fixedCode:`import numpy as np
arr = np.arange(5)
safe_copy = arr[1:4].copy()
safe_copy[:] = 77
print(arr) # Original stays [0 1 2 3 4]!`,options:["[0 1 2 3 4] (unchanged, just like Python lists)","[0 77 77 77 4] (NumPy slices are live Views into original memory!)","[77 77 77]","TypeError: slices cannot be assigned scalars"],correctIndex:1,explanation:"Unlike Python lists, NumPy basic slicing returns a **View** sharing the exact same buffer! Assigning scalar `77` broadcasts across indices 1, 2, 3 in `arr`."},visualizerSteps:[{step:1,line:2,caption:"`arr = np.arange(5)` allocates one flat contiguous buffer `[0, 1, 2, 3, 4]` on the Heap.",codeExcerpt:"arr = np.arange(5)",cells:[{id:"varr",name:"arr",type:"ndarray(5,)",value:"-> Buffer 0x8000",address:"Frame",region:"stack",pointsTo:"buf"},{id:"buf",name:"C Buffer [0..4]",type:"int64[5]",value:"[0, 1, 2, 3, 4]",address:"0x8000",region:"heap",note:"Contiguous homogeneous block!"}]},{step:2,line:3,caption:"`s = arr[1:4]` points INSIDE the SAME buffer at offset +8 bytes (`0x8008`) — ZERO copy created!",codeExcerpt:"s = arr[1:4]; s[:] = 77",cells:[{id:"varr",name:"arr",type:"ndarray(5,)",value:"-> 0x8000",address:"Frame",region:"stack",pointsTo:"buf2"},{id:"vs",name:"s (slice View)",type:"ndarray(3,)",value:"-> 0x8008 (shared!)",address:"Frame",region:"stack",pointsTo:"buf2"},{id:"buf2",name:"Shared Buffer",type:"int64[5]",value:"[0, 77, 77, 77, 4]",address:"0x8000",region:"heap",note:"Write through view updated indices 1..3"}]}],parsons:{prompt:"Order the lines to create a `3x3` NumPy array, slice the last 2 elements of the middle row, and print the variance of the whole array:",lines:["import numpy as np","arr2d = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])","mid_tail = arr2d[1, 1:]","print(mid_tail)",'print("%.2f" % np.var(arr2d))'],correctOrder:[0,1,2,3,4],hint:"import numpy as np -> create 3x3 array -> slice row index 1 cols 1: -> print slice -> print variance."},challenge:{title:"Python Lab 3: NumPy 2D Slicing & Descriptive Stats",prompt:'Read two integers `r` and `c`, followed by `r` space-separated lines of `c` integers each.\nBuild a 2D `np.array` `mat` (dtype `int`). Print:\n- Line 1: `"shape=" + str(mat.shape)`\n- Line 2: the last row sliced (`mat[-1, :].tolist()` or `list(mat[-1, :])`)\n- Line 3: column-wise means rounded to 2 decimals formatted cleanly (`" ".join("%.2f" % x for x in np.mean(mat, axis=0))`)\n- Line 4: `"p50=%.2f var=%.2f" % (np.percentile(mat, 50), np.var(mat))`',starterFiles:{"main.py":`import numpy as np

r = int(input())
c = int(input())
rows = []
for _ in range(r):
    rows.append([int(x) for x in input().split()])

mat = np.array(rows)
# TODO: print shape, last row list, axis=0 column means, and overall p50 + var
`},solutionCode:`import numpy as np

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
`,testCases:[{id:"t1",tier:"basic",label:"2x3 matrix from Unit 5",stdin:`2
3
1 2 3
4 5 6
`,expectedStdout:`shape=(2, 3)
[4, 5, 6]
2.50 3.50 4.50
p50=3.50 var=2.92`},{id:"t2",tier:"edge",label:"Uniform 2x2 matrix",stdin:`2
2
5 5
5 5
`,expectedStdout:`shape=(2, 2)
[5, 5]
5.00 5.00
p50=5.00 var=0.00`},{id:"t3",tier:"stress",label:"3x2 negative & positive",stdin:`3
2
2 4
4 4
5 5
`,expectedStdout:`shape=(3, 2)
[5, 5]
3.67 4.33
p50=4.00 var=1.00`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot NumPy Axis & Slice-View Mistakes",context:"Select ALL lines that cause unintended mutation or Type/Axis mistakes.",lines:["import numpy as np","a = np.array([10, 20, 30, 40])","b = a[1:3]","b[0] = 999 # developer assumes a[1] stays 20!","m = np.array([[1, 2], [3, 4]])","col_means = np.mean(m, axis=2)"],acceptedLines:[3,5],explanation:"Line 4 mutates `a[1]` to `999` because `b = a[1:3]` is a View (should use `b = a[1:3].copy()`). Line 6 crashes with `AxisError: axis 2 is out of bounds for array of dimension 2` (`m` only has `axis=0` and `axis=1`).",fixSnippet:`import numpy as np
a = np.array([10, 20, 30, 40])
b = a[1:3].copy()
b[0] = 999 # a stays intact!
m = np.array([[1, 2], [3, 4]])
col_means = np.mean(m, axis=0)`,bugTag:"python-logic"},feynman:{question:"Explain why NumPy `ndarray` beats Python lists on large numerical datasets, why NumPy slices can mutate the original array, and what `axis=0` vs `axis=1` means.",rubricKeywords:["homogeneous","contiguous","view","copy","column","row"],sampleChecklist:["ndarray packs uniform dtype items contiguously in RAM for vectorized C-speed ops.","Slicing a NumPy array returns a View sharing memory unless .copy() is called.","axis=0 computes down each column; axis=1 computes across each row."]},drawers:{oaPatterns:["Slide Activity: Given `arr2d = np.array([[1,2,3],[4,5,6],[7,8,9]])`, last column as 2D is `arr2d[:, -1:]` -> `[[3],[6],[9]]`; last 2 elements of middle row is `arr2d[1, 1:]` -> `[5, 6]`.","Remember: `np.percentile(arr, 75)` == `np.quantile(arr, 0.75)`."],underTheHood:["Pyodide loads compiled WebAssembly wheels for `numpy` right into your browser RAM on first import — zero backend server needed."]}},{id:"ch-27",chapterNumber:4,trackId:7,language:"python",title:"Pandas Series, DataFrames, Query & Apply",subtitle:"Series & DataFrame, loc/iloc, isnull/notnull, query(), apply(axis=0 vs 1) & NumPy vs Pandas",mentalModel:"Think of a spreadsheet in Excel: one named column is a **Pandas Series**, and the whole sheet with labeled rows & columns (possibly mixing text names and float ages!) is a **Pandas DataFrame**.",keyTakeaways:["Pandas builds on NumPy for **tabular/labeled data**: `Series` = 1D column with index labels; `DataFrame` = 2D table of rows and columns.",'Select columns via `df["Age"]` or `df[["Name", "Age"]]`; select rows via `.loc[label]` (by row label!) vs `.iloc[pos]` (by integer index `0, 1, ...`).','Inspect missing `np.nan` gaps with `df.isnull()` / `df.notnull()`. Filter rows cleanly with `df.query("age > 35")`.',"`df.apply(fn, axis=0)` passes each **column** (down index); `df.apply(fn, axis=1)` passes each **row** (across columns)! Pandas shines on heterogeneous tables; NumPy shines on pure numeric matrix math."],conceptSteps:[{title:"1. Series & DataFrame Creation (with Named Indexes)",analogy:"A `Series` is like a single column sticky-noted with row labels (`day1 -> 420`); a `DataFrame` glues multiple columns together into a full Excel table.",explanation:'Build a `Series` from a list (`pd.Series([1, 7, 2], index=["x", "y", "z"])`) or dictionary (`pd.Series({"day1": 420, "day2": 380})`). Build a `DataFrame` from a dictionary of equal-length lists (`pd.DataFrame(data)`), a list of lists, or `pd.read_csv("file.csv")`. Pass `index=[...]` to name your rows.',snippet:`import pandas as pd

cal = pd.Series([420, 380], index=["day1", "day2"])
df = pd.DataFrame({
    "name": ["Sally", "Mary", "John"],
    "age": [50, 40, 30]
}, index=["r1", "r2", "r3"])

print(cal["day2"], df["age"].tolist()) # 380 [50, 40, 30]`,symbolBreakdown:[{symbol:"pd.Series(list, index=...)",meaning:"1D labeled array like one table column"},{symbol:"pd.DataFrame(dict)",meaning:"2D table where dict keys become column headers"},{symbol:"pd.read_csv(path)",meaning:"Reads CSV file directly into a DataFrame"}],rememberHook:"Series = 1 Column (`dict` keys = row index). DataFrame = Full Table (`dict` keys = column names)!"},{title:"2. Selecting Columns, .loc[] vs .iloc[], and isnull()",analogy:'`.loc["day2"]` asks the librarian by **NAME label**; `.iloc[1]` asks by **shelf NUMBER** (`i` = integer position)!',explanation:'Select one column as a Series with `df["age"]`, or multiple columns as a smaller DataFrame with double brackets `df[["name", "age"]]`. Use `df.loc["r2"]` for row labels (or a list `df.loc[["r1", "r2"]]`), and `df.iloc[1]` for 0-based integer positions. Missing values (`np.nan`) are flagged `True`/`False` using `df.isnull()` or `df.notnull()`.',snippet:`import pandas as pd
import numpy as np

df = pd.DataFrame({"score": [100, np.nan, 95]}, index=["a", "b", "c"])
print(df.loc["a", "score"]) # 100.0 (by label)
print(df.iloc[2, 0])        # 95.0 (by 0-based integer pos)
print(df["score"].isnull().sum()) # 1 missing value`,symbolBreakdown:[{symbol:'df[["c1", "c2"]]',meaning:"Double brackets select multiple columns as a DataFrame"},{symbol:".loc[label]",meaning:"Selects rows/cols by label name"},{symbol:".iloc[int_idx]",meaning:"Selects rows/cols by 0-based integer position"},{symbol:"isnull() / notnull()",meaning:"Boolean mask spotting NaN missing values"}],rememberHook:"Remember `i` in `iloc` stands for **integer position** (`df.iloc[0]`); `loc` looks up **labels**!"},{title:"3. Querying Rows with .query() & Applying with .apply()",analogy:'`df.query("age > 35")` asks a plain-English SQL filter question; `df.apply(fn, axis=...)` runs a machine across every column (`axis=0`) or every row (`axis=1`)!',explanation:'`df.query("age > 35")` returns a new filtered DataFrame (default `inplace=False`). `df.apply(np.sqrt)` transforms every element. When using reductions like `np.sum`, `axis=0` (default) sums down each column, returning one result per column (`P: 27, Q: 75`), while `axis=1` sums across columns for each row (`0: 34, 1: 34, ...`). Optional `result_type="expand"` turns returned lists into columns!',snippet:`import numpy as np
import pandas as pd

df = pd.DataFrame([[9, 25], [9, 25], [9, 25]], columns=["P", "Q"])
print(df.apply(np.sum, axis=0).to_dict()) # {'P': 27, 'Q': 75}
print(df.apply(np.sum, axis=1).tolist())  # [34, 34, 34]`,symbolBreakdown:[{symbol:'df.query("age > 35")',meaning:"Filters rows matching the boolean string expression"},{symbol:"apply(fn, axis=0)",meaning:"Applies fn to each COLUMN down row index (0=index)"},{symbol:"apply(fn, axis=1)",meaning:"Applies fn to each ROW across columns (1=columns)"}],rememberHook:"In `apply`: `axis=0` outputs 1 value per COLUMN; `axis=1` outputs 1 value per ROW!"},{title:"4. Pandas vs NumPy & the Python Data Ecosystem",analogy:"NumPy is a Formula-1 engine for raw grids of numbers; Pandas is a full pickup truck built ON TOP of NumPy to haul messy labeled tables.",explanation:"Core Python Data Science: NumPy focuses on homogeneous numerical arrays (`ndarray`), uses less memory, and indexes faster for pure math (`<= 50K` ops); Pandas provides heterogeneous `Series`/`DataFrame` tables (great for 500K+ rows of business/CSV analytics) using more memory. Other key libraries in the ecosystem: **SciPy** (scientific math), **Matplotlib** (plots/charts), **Scikit-learn** (ML), **TensorFlow / PyTorch** (deep learning), **Scrapy** (web crawling).",snippet:`# Quick ecosystem cheat sheet:
# - NumPy: fast numerical ndarrays (vectors/matrices)
# - Pandas: tabular Series & DataFrames (CSV/Excel cleanup)
# - Matplotlib: charts & graphs | Scikit-learn: ML models`,symbolBreakdown:[{symbol:"NumPy vs Pandas",meaning:"NumPy = numerical homogeneous arrays (low RAM, fast indexing); Pandas = tabular DataFrames"}],rememberHook:"Pure homogeneous math grids -> **NumPy**. Labeled/mixed columns, missing NaNs, CSV queries -> **Pandas**!"}],memoryHooks:[{question:"In Pandas, when does `df.loc[0]` fail while `df.iloc[0]` still works?",answer:'When your DataFrame has string row labels (e.g. `index=["day1", "day2"]`), `loc[0]` looks for label `0` (KeyError), whereas `iloc[0]` grabs the first row by position!'},{question:'For a 3x2 DataFrame (`columns=["P", "Q"]`), what shape/labels does `df.apply(np.sum, axis=0)` vs `axis=1` return?',answer:"`axis=0` sums down columns returning labels `P, Q`; `axis=1` sums across rows returning labels `0, 1, 2`."},{question:"How do you check which cells in a DataFrame contain `np.nan`?",answer:"`df.isnull()` (returns `True` where missing; `df.isnull().sum()` counts missing values per column)."}],predictBeforeRun:{prompt:'Inspect `df = pd.DataFrame({"val": [10, 20]}, index=["x", "y"])`. What happens on `print(df.loc[0])`?',brokenCode:`import pandas as pd
df = pd.DataFrame({"val": [10, 20]}, index=["x", "y"])
print(df.loc[0])`,fixedCode:`import pandas as pd
df = pd.DataFrame({"val": [10, 20]}, index=["x", "y"])
print(df.iloc[0]) # or df.loc["x"]`,options:["Prints val 10 cleanly",'KeyError: 0 is not a row label (the labels are "x" and "y" — use iloc[0] or loc["x"]!)',"Prints None","Returns column 0"],correctIndex:1,explanation:'`.loc[]` strictly searches **row labels**! Because the index labels were set to `["x", "y"]`, integer `0` raises `KeyError`. Use `.iloc[0]` for 0-based position.'},visualizerSteps:[{step:1,line:3,caption:'`df` holds 2 columns `["P", "Q"]` backed by contiguous NumPy blocks under labeled axes.',codeExcerpt:'df = pd.DataFrame([[9, 25], [9, 25]], columns=["P", "Q"])',cells:[{id:"cidx",name:"Row Index",type:"Index",value:"[0, 1]",address:"Meta",region:"static"},{id:"cp",name:"Series P",type:"int64[2]",value:"[9, 9]",address:"0x9010",region:"heap"},{id:"cq",name:"Series Q",type:"int64[2]",value:"[25, 25]",address:"0x9030",region:"heap"}]},{step:2,line:5,caption:"`apply(np.sum, axis=0)` aggregates each column (`P->18, Q->50`); `axis=1` aggregates each row (`0->34, 1->34`).",codeExcerpt:"df.apply(np.sum, axis=0) vs axis=1",cells:[{id:"ax0",name:"axis=0 result",type:"Series(cols)",value:"P: 18, Q: 50",address:"0x9100",region:"heap",note:"Collapsed rows -> per-column"},{id:"ax1",name:"axis=1 result",type:"Series(rows)",value:"0: 34, 1: 34",address:"0x9140",region:"heap",note:"Collapsed cols -> per-row"}]}],parsons:{prompt:"Order the lines to build a DataFrame, filter rows where `age > 35` using `.query()`, and print matching names as a list:",lines:["import pandas as pd",'df = pd.DataFrame({"name": ["Sally", "Mary", "John"], "age": [50, 40, 30]})','filtered = df.query("age > 35")','print(filtered["name"].tolist())'],correctOrder:[0,1,2,3],hint:'import pandas -> build DataFrame -> query("age > 35") -> print name list.'},challenge:{title:"Python Lab 4: DataFrame Query, Missing NaNs & Apply",prompt:'Read `n` rows from stdin. Each line has `name,age,score` where `score` may be `"NA"` (convert `"NA"` to `np.nan`, otherwise `int`). Build a Pandas `DataFrame` with columns `["name", "age", "score"]`. Print:\n- Line 1: list of names where `age >= 25` using `df.query("age >= 25")["name"].tolist()`\n- Line 2: count of missing scores `int(df["score"].isnull().sum())`\n- Line 3: row-wise sum of `age` and `score` (`score` filled with `0` via `.fillna(0)` inside `[ ["age", "score"] ].apply(np.sum, axis=1).astype(int).tolist()`)',starterFiles:{"main.py":`import numpy as np
import pandas as pd

n = int(input())
rows = []
for _ in range(n):
    name, age_s, score_s = input().strip().split(",")
    score = np.nan if score_s == "NA" else float(score_s)
    rows.append([name, int(age_s), score])

df = pd.DataFrame(rows, columns=["name", "age", "score"])
# TODO: print queried names list, null count, and axis=1 sum with fillna(0)
`},solutionCode:`import numpy as np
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
`,testCases:[{id:"t1",tier:"basic",label:"3 students with 1 NA score",stdin:`3
Sally,50,100
Mary,40,NA
John,20,80
`,expectedStdout:`['Sally', 'Mary']
1
[150, 40, 100]`},{id:"t2",tier:"edge",label:"None match query + all NA",stdin:`2
Amy,18,NA
Bob,22,NA
`,expectedStdout:`[]
2
[18, 22]`},{id:"t3",tier:"stress",label:"Boundary age=25 exact",stdin:`2
Jai,25,50
Anuj,32,75
`,expectedStdout:`['Jai', 'Anuj']
0
[75, 107]`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Pandas Selection & Axis Mistakes",context:"Select ALL buggy lines in this Pandas script.",lines:["import pandas as pd",'df = pd.DataFrame({"name": ["A", "B"], "age": [10, 20]}, index=["r1", "r2"])','two_cols = df["name", "age"]',"first_row = df.loc[0]",'df.query("age > 15") # assumes df itself was modified in place!','col_totals = df[["age"]].apply(sum, axis=0)'],acceptedLines:[2,3,4],explanation:'Line 3 misses inner brackets `df[["name", "age"]]` (`KeyError` tuple); Line 4 calls `.loc[0]` instead of `.iloc[0]` or `.loc["r1"]` (`KeyError`); Line 5 forgets `inplace=True` or reassignment `df = df.query(...)`, leaving `df` unchanged!',fixSnippet:`two_cols = df[["name", "age"]]
first_row = df.iloc[0]
older = df.query("age > 15")`,bugTag:"python-logic"},feynman:{question:"Explain the difference between a Pandas `Series` and `DataFrame`, `.loc` vs `.iloc`, and when you should pick NumPy vs Pandas.",rubricKeywords:["series","dataframe","label","integer","tabular","numerical"],sampleChecklist:["Series is a 1D labeled column; DataFrame is a 2D labeled table.",".loc selects by label name; .iloc selects by 0-based integer position.","Pick NumPy for fast homogeneous numerical math; pick Pandas for labeled/mixed tabular data and CSV cleanup."]},drawers:{oaPatterns:["Long-Answer Classic: Write the comparison table between **Pandas** and **NumPy** (Tabular DataFrame/Series vs Numerical ndarray, memory efficiency, row scale).","DataFrame Exam Favorite: Trace `df.apply(np.sum, axis=0)` vs `df.apply(np.sum, axis=1)` diagram!"],underTheHood:["Under the hood, each homogeneous group of columns in a Pandas DataFrame is stored inside a NumPy BlockManager array."]}}],t=[{id:"ch-28",chapterNumber:5,trackId:8,language:"python",title:"Functional & Logic Programming Paradigms",subtitle:"Pure functions, immutability, lambda/map/filter/reduce/partial, closures & pyDatalog logic rules",mentalModel:"Imperative code gives Python a step-by-step recipe mutating variables (`x = x + 1`). Functional programming is an assembly line of math expressions where nothing mutates in place; Logic programming flips it again — you state Facts and Rules, then ask queries and let inference deduce the answer!",keyTakeaways:["Pure Functions always return the same output for identical inputs and cause ZERO side effects (no global mutation, no random numbers, no file/network writes). Together with immutable data, this gives Referential Transparency.","Functions in Python are First-Class (assignable, passable, returnable, storable). Closures capture enclosing variables (remember `def counter()`), while recursion replaces `for`/`while` loops in pure FP.","Higher-Order Functions (`map`, `filter`, `functools.reduce`, `functools.partial`) combine with single-expression `lambda args: expr` functions; Python `and`, `or`, `if-else` use Non-Strict (short-circuit/lazy) evaluation.",'Logic Programming builds predicates from Clauses = Facts (`+male("adam")`, `+parent(...)`) and Rules (`son(X, Y) <= male(X) & parent(Y, X)`), including recursive inference (`indirect_manager`), solved by Queries.'],conceptSteps:[{title:"1. Pure Functions, Immutability & Referential Transparency",analogy:"A pure function is like a sealed vending machine: press `B2` with `$2`, get the same snack without secretly changing the bank balance outside.",explanation:"Functional programming focuses on *what* to compute using expressions rather than statements mutating shared state. A pure function depends strictly on its arguments (no `global` writes, no I/O, no `random`). Because **pure function + immutable data = referential transparency**, `add(3, 5)` can always be replaced directly by `8` without changing program behavior.",snippet:`def multiply_2_pure(numbers):
    new_numbers = []              # Builds new list instead of mutating input
    for n in numbers:
        new_numbers.append(n * 2)
    return new_numbers

A = 5
def impure_sum(b):                # Impure! Reads external global A
    return b + A

orig = [1, 3, 5, 10]
changed = multiply_2_pure(orig)   # orig stays [1, 3, 5, 10]`,symbolBreakdown:[{symbol:"Pure function",meaning:"Deterministic output + zero observable side effects"},{symbol:"Referential Transparency",meaning:"Call can be swapped with its returned value safely"},{symbol:"FP vs Procedural/OOP",meaning:"FP uses immutable data + expressions; OOP mutates state via methods"}],rememberHook:"Pure + Immutable = Referentially Transparent. Reading files, random(), or `global` makes a function impure!"},{title:"2. First-Class Functions, Recursion, Closures & Lazy Evaluation",analogy:"A closure is a backpack worn by an inner function — even after the outer factory finishes, the inner function still carries those enclosing variables inside.",explanation:'Python functions are First-Class objects: assign `greet = say_hello`, pass `len` to `map`, or return an inner function (`Closure`) that remembers enclosing variables (`counter(start, step)` or `twice` -> `square`). In pure FP, loops are replaced with recursion (`sum_list(lst)`). Python logical operators `and`, `or`, and ternary `if-else` are **Non-Strict (lazy / short-circuit)**: `0 and print("right")` never evaluates the right side!',snippet:`def counter(start=0, step=1):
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
0 and print("never runs")`,symbolBreakdown:[{symbol:"Closure",meaning:"Inner function remembering enclosing scope bindings"},{symbol:"Non-strict / Lazy",meaning:"Arguments/branches only evaluated when actually needed (`and`, `or`)"},{symbol:"sum_list(lst[1:])",meaning:"Head + tail recursion replacing imperative iteration"}],rememberHook:"Closures remember enclosing scope; `0 and expr` skips `expr` (non-strict evaluation)!"},{title:"3. Lambda, map(), filter(), reduce(), partial() & Comprehensions",analogy:"Think of `filter` as the bouncer picking valid items, `map` as the painter transforming each item, and `reduce` as the compressor folding everything into one value.",explanation:"Anonymous `lambda arguments: expression` functions hold only a single expression (no multi-line statements). Built-in Higher-Order tools: `map(fn, iter1, iter2)` applies `fn` element-wise (returning a lazy iterator in Python 3 — wrap in `list(...)`), `filter(pred, iter)` keeps elements where `pred(x)` is `True`, `functools.reduce(fn, iter, init)` folds pairs left-to-right, and `functools.partial(fn, fixed_args)` freezes leading parameters. Pythonic **List Comprehensions** `[x*x for x in seq if x >= 3]` express `map + filter` cleanly.",snippet:`from functools import reduce, partial

nums = [1, 2, 3, 4]
# Chaining filter -> map -> reduce:
total = reduce(lambda x, y: x + y,
               map(lambda x: x + x, filter(lambda x: x >= 3, nums)))
print(total)                      # 14 (i.e. 6 + 8)

def s_total(a, b, c):
    return a * b + c

fixed = partial(s_total, 5, 15)   # Fixes a=5, b=15; only c remains
print([fixed(c) for c in [13, 10]]) # [88, 65]`,symbolBreakdown:[{symbol:"map(fn, a, b)",meaning:"Applies fn pairwise across one or more iterables (lazy iterator)"},{symbol:"filter(pred, it)",meaning:"Keeps elements where predicate returns True (1 iterable only)"},{symbol:"reduce(fn, it, init)",meaning:"Cumulatively reduces sequence from left to right"},{symbol:"partial(fn, ...)",meaning:"Pre-fills arguments and returns a simpler specialized callable"}],rememberHook:"Python 3 `map` and `filter` return lazy iterators — wrap with `list(...)` or pass directly to `reduce(...)`!"},{title:"4. Logic Programming Paradigm: Facts, Rules & Queries (pyDatalog)",analogy:"SQL queries tables; Logic Programming (`pyDatalog` / Prolog) queries a family tree of Facts and Rules using resolution & inference.",explanation:'In Logic Programming, a program is a set of predicates with Syntax, Semantics, and Inference Rules. A Clause is either a **Fact** (axiom assumed true, e.g. `+male("adam")`, `+parent("barney", "adam")`) or a **Rule** (`son(X, Y) <= male(X) & parent(Y, X)` — equivalent to Prolog `:-` with `,` for AND and `;` for OR). **Recursive rules** resolve chains like `indirect_manager(X, Y) <= (manager[X] == Z) & indirect_manager(Z, Y)` or `factorial[N] = N * factorial[N-1]`, answered via **Queries** (`pyDatalog.ask(...)`).',snippet:`# Conceptual pyDatalog syntax:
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
print(reaches_managers('Sam'))          # ['Mary', 'John']`,symbolBreakdown:[{symbol:"+pred('a')",meaning:"Asserts an axiom Fact into the pyDatalog knowledge base"},{symbol:"A <= B & C",meaning:"Rule (implication): A holds if both B AND C hold"},{symbol:"ask(query)",meaning:"Evaluates goal against facts + rules via resolution inference"}],rememberHook:"Clause = Fact (base axiom) OR Rule (`Head <= Body`). Combine `&` (AND) with recursive rules for transitive queries!"}],memoryHooks:[{question:"Why is `map(fn, seq)` in Python 3 wrapped in `list(...)` when printing?",answer:"In Python 3, `map()` and `filter()` return lazy iterator objects, so printing directly shows `<map object at ...>` instead of elements."},{question:"Name 3 differences between Functional Programming and OOP (Unit 4 Table):",answer:'FP uses immutable data, declarative model ("what"), and pure recursion with zero side effects; OOP uses mutable data, imperative model ("how"), loops/conditionals, and methods with state side effects.'},{question:"What is a Clause in Logic Programming?",answer:'Either a Fact (axiom like `+black("cat")`) or a Rule (inference like `dark(X) <= black(X)`).'}],predictBeforeRun:{prompt:"What does this pure Python functional + lazy evaluation snippet output?",brokenCode:`from functools import reduce
nums = [1, 2, 3, 4]
res = reduce(lambda a, b: a + b, map(lambda x: x * 2, filter(lambda x: x >= 3, nums)))
print(0 and print("hit"))
print(res)`,fixedCode:`0
14`,options:["hit then 0 then 14","0 then 14","False then 20","TypeError"],correctIndex:1,explanation:'`0 and print("hit")` short-circuits immediately and returns `0` without calling `print("hit")`. Filter keeps `[3, 4]`, map doubles to `[6, 8]`, reduce sums to `14`.'},visualizerSteps:[{step:1,line:3,caption:"Pure `filter` -> `map` -> `reduce` transforms `[1, 2, 3, 4]` without mutating the original list.",codeExcerpt:"reduce(+, map(*2, filter(>=3, [1,2,3,4])))",cells:[{id:"orig",name:"nums (untouched)",type:"list[int]",value:"[1, 2, 3, 4]",address:"0xA100",region:"heap",note:"Immutability preserved"},{id:"flt",name:"filter >= 3",type:"iterator",value:"3 -> 4",address:"0xA120",region:"heap",note:"Lazy stream"},{id:"red",name:"reduce sum",type:"int",value:"14 (6 + 8)",address:"0xA140",region:"stack"}]},{step:2,line:5,caption:"Closure counter & Logic Inference: `counter(100, -10)` keeps its private enclosing state; rule `indirect_manager` unwinds recursion.",codeExcerpt:'c2() -> 90 | reaches_managers("Sam") -> ["Mary", "John"]',cells:[{id:"clo",name:"c2.__closure__",type:"cell[int]",value:"[90]",address:"0xA200",region:"heap",note:"Remembers enclosing scope"},{id:"kb",name:"direct facts",type:"dict",value:"Sam->Mary, Mary->John",address:"0xA240",region:"heap",note:"Base axioms + recursive rule"}]}],parsons:{prompt:"Order the Functional Python lines to compute the sum of doubled even numbers using `filter`, `map`, and `reduce`:",lines:["from functools import reduce","nums = [1, 2, 3, 4, 5]","evens = filter(lambda x: x % 2 == 0, nums)","doubled = map(lambda x: x * 2, evens)","print(reduce(lambda a, b: a + b, doubled, 0))"],correctOrder:[0,1,2,3,4],hint:"Import reduce -> define data -> filter evens -> map * 2 -> reduce with sum."},challenge:{title:"Python Lab 5: Pure Functional Pipeline & Recursive Logic Inference",prompt:'Implement two Unit-4 paradigms in Python 3:\n1. Read `n` integers on Line 1 (space-separated) and integer `k` on Line 2. Using **`filter`**, **`map`**, **`functools.reduce`**, and **`functools.partial`** with pure functions, keep numbers `>= k`, double each via `partial(scale, 2)`, and sum them (printing `0` if none qualify).\n2. Read `m` manager facts (`emp,mgr` lines), then a target employee name `target` on the last line. Resolve all **direct & indirect managers** of `target` in order (or `"none"` if `target` has no manager; stop if a cycle occurs). Print:\n- Line 1: functional sum integer\n- Line 2: comma-separated manager chain (or `"none"`)',starterFiles:{"main.py":`from functools import reduce, partial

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
`},solutionCode:`from functools import reduce, partial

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
`,testCases:[{id:"tc-28-1",tier:"basic",label:"Slide pipeline + Sam -> Mary -> John chain",stdin:`1 2 3 4
3
3
Mary,John
Sam,Mary
Tom,Mary
Sam
`,expectedStdout:`14
Mary,John`},{id:"tc-28-2",tier:"edge",label:"Empty filter (initial=0) & top boss with no manager",stdin:`1 2
10
2
Mary,John
Sam,Mary
John
`,expectedStdout:`0
none`},{id:"tc-28-3",tier:"stress",label:"Negative filter threshold + 3-hop chain",stdin:`-5 0 4 6
0
3
A,B
B,C
C,D
A
`,expectedStdout:`20
B,C,D`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Functional & Python 3 Trap Bugs",context:"Select ALL buggy lines in this snippet.",lines:["from functools import reduce, partial","double = lambda x: return x * 2","vals = map(lambda x: x + 1, [1, 2, 3])","print(vals[0])","print(reduce(lambda a, b: a + b, []))","f = partial(lambda a, b, c: a * b + c, 5, 15)"],acceptedLines:[1,3,4],explanation:"Line 2 puts `return` inside `lambda` (`SyntaxError` — lambdas hold a single expression); Line 4 indexes `vals[0]` directly on a Python 3 lazy `map` iterator (`TypeError`); Line 5 calls `reduce` on an empty list without an initializer (`TypeError`).",fixSnippet:`double = lambda x: x * 2
vals = list(map(lambda x: x + 1, [1, 2, 3]))
print(reduce(lambda a, b: a + b, [], 0))`,bugTag:"python-logic"},feynman:{question:"Explain Pure Functions, Referential Transparency, Closures, and how Logic Programming (`pyDatalog`) differs from Imperative Python.",rubricKeywords:["pure","side effect","immutable","closure","fact","rule"],sampleChecklist:["Pure functions depend solely on arguments and cause zero side effects.","Pure function + immutable data guarantees referential transparency.","Closures retain enclosing scope bindings even after the outer function returns.","Logic programming defines Facts + Rules and derives answers declaratively via Queries."]},drawers:{oaPatterns:["Functional Python Lecture Trap: Calling `team_names = map(...)` then `print(names)` prints the untouched list, and writing `input.split` misses `()`. Wrap with `list(map(...))` in Python 3!","Paradigm Comparison Favorite: Compare Functional vs Procedural vs Object-Oriented paradigms (Immutability, State/Side Effects, Loops vs Recursion, Abstraction over Data + Behavior)."],underTheHood:["Every Python closure stores captured outer variables inside `fn.__closure__` cell objects, keeping them alive after the outer stack frame pops."]}},{id:"ch-29",chapterNumber:6,trackId:8,language:"python",title:"Parallel, Concurrent & Socket Programming",subtitle:"Shared vs message passing, Work Pool, Threads/Locks/Semaphores & TCP/UDP Client-Server sockets",mentalModel:"Parallel models split one big job across workers (either sharing one whiteboard with a `Lock` key, or mailing envelopes in Message Passing). Network sockets work like two telephones: TCP dials a continuous connected stream (`SOCK_STREAM`), while UDP mails standalone postcards (`SOCK_DGRAM`).",keyTakeaways:["Parallel architectures split into Shared Memory (threads sharing address space) and Message Passing (separate local memories communicating via send/receive). Decomposition can be Functional (split by task) or Domain (split by data).","5 Parallel Models (Unit 4): Phase-Parallel (supersteps = computation + barrier), Divide & Conquer, Pipeline, Process Farm (Master-Slave), and Work Pool (dynamic load balancing).","Shared threads cause Race Conditions on non-atomic steps (`x += 1`). Protect critical sections with `Lock` (`acquire`/`release`), `RLock` (same thread re-entry), `Semaphore(count)`, `Event`, `Condition`, or `queue.Queue` (Producer-Consumer).","TCP Server (`SOCK_STREAM`): `socket() -> bind() -> listen() -> accept() -> recv()/send() -> close()`. UDP (`SOCK_DGRAM`) is connectionless and skips `listen()`/`accept()`, using `recvfrom()` and `sendto()`."],conceptSteps:[{title:"1. Parallel Architectures, Decomposition & 5 Parallel Models",analogy:"Shared Memory is five chefs cooking in one shared kitchen; Message Passing is five separate kitchens texting each other over a network.",explanation:"Parallelism can be **Explicit** (`fork/join`, threads, semaphores coded manually) or **Implicit** (declarative languages letting the runtime parallelize safely). Two main decompositions exist: **Functional Decomposition** (split tasks across machines) and **Domain Decomposition** (partition data slices). Unit 4 covers 5 classic models: **Phase-Parallel** (supersteps alternating independent compute + synchronous interaction barrier), **Divide & Conquer**, **Pipeline** (overlapped stream stages `P -> Q -> R`), **Process Farm** (Master-Slave), and **Work Pool** (idle workers fetch jobs from a shared pool until empty — automatic load balancing!).",snippet:`# Process Farm / Work Pool conceptual workflow:
# 1. Master or pool holds pending tasks [T1, T2, T3, ...]
# 2. Free worker P fetches next task, computes, optionally adds subtasks
# 3. Terminates when the Work Pool is empty!

# Phase-Parallel superstep pattern:
# Superstep 1: [C1, C2, C3 compute in parallel] -> Synchronous Barrier
# Superstep 2: [C1, C2, C3 compute next step] -> Synchronous Barrier`,symbolBreakdown:[{symbol:"Shared Memory",meaning:"CPUs share global RAM; requires synchronization against races"},{symbol:"Message Passing",meaning:"Isolated node memories; communicate via explicit send/receive"},{symbol:"Work Pool",meaning:"Shared task queue pulling dynamically -> automatic load balancing"}],rememberHook:"Shared Memory = one RAM + locks; Message Passing = separate RAM + network send/recv; Work Pool = dynamic load balance!"},{title:"2. Python Threads, Processes, Race Conditions & Lock/RLock",analogy:"Without a bathroom key (`Lock`), two threads reading `x = 0` at the same instant both think they updated `0 -> 1` and overwrite each other (`Race Condition`).",explanation:"Create threads via `threading.Thread(target=fn, args=(...,))` or subclass `Thread` and override `def run(self):`, then call `.start()` and `.join()`. Use `multiprocessing.Process` to bypass the GIL across CPU cores. When multiple threads mutate shared `global x` (`x += 1` and `x -= 1`), interleaved scheduling triggers a **Race Condition**. A **`Lock`** has 4 rules: unlocked -> `acquire()` locks; locked -> `acquire()` blocks; unlocked -> `release()` raises **`RuntimeError`**; locked -> `release()` unlocks. **`RLock`** lets the *same* owning thread re-acquire without deadlocking itself (`incr()` calling `add(1)`).",snippet:`import threading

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
        with self.rlock: self.add(1) # Safe re-entry via RLock!`,symbolBreakdown:[{symbol:"t.start() / t.join()",meaning:"Spawns concurrent execution and waits for thread completion"},{symbol:"threading.Lock()",meaning:"Binary mutex (calling release() when unlocked -> RuntimeError!)"},{symbol:"threading.RLock()",meaning:"Re-entrant lock allowing nested acquisition by the same owner thread"}],rememberHook:"Normal `Lock` deadlocks if the same thread acquires it twice; use `RLock` for nested `self.incr() -> self.add()`!"},{title:"3. Semaphores, Events, Conditions & Producer-Consumer Queue",analogy:"`Semaphore(k)` is a parking lot with `k` spaces; `Event` is a green traffic flag (`set`/`wait`); `queue.Queue` is a thread-safe conveyor belt!",explanation:"Beyond binary locks: **`Semaphore(N)`** tracks an internal counter (`Semaphore(0)` makes consumer wait on `acquire()` until producer calls `release()`). **`Event`** signals state (`clear()`, `set()`, `wait()`). **`Condition`** lets threads `wait()` for `not items` and wake up on `notify()` while holding the lock. For classic Producer-Consumer in Python 3, **`import queue`** (`queue.Queue()`) gives a built-in thread-safe FIFO buffer (note: slides show legacy Python 2 `Queue.Queue()` and `setDaemon(True)` — Python 3 uses lowercase `queue.Queue()` and `daemon=True`).",snippet:`# Modern Python 3 Producer-Consumer with queue.Queue:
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
        print("Got:", val)`,symbolBreakdown:[{symbol:"Semaphore(0)",meaning:"Signaling barrier: wait (`acquire`) until producer calls `release`"},{symbol:"Event / Condition",meaning:"Cross-thread signaling (`wait()`, `set()`, `notify()`)"},{symbol:"queue.Queue()",meaning:"Python 3 thread-safe FIFO queue (`Queue` was renamed lowercase!)"}],rememberHook:"Unit 4 slides print Python 2 `Queue.Queue` — always write lowercase `import queue` in Python 3!"},{title:"4. Python Network Programming: TCP vs UDP Sockets",analogy:"TCP (`SOCK_STREAM`) is a phone call (`listen`, `accept`, continuous conversation); UDP (`SOCK_DGRAM`) is sending postcards (`sendto`, `recvfrom`, no connection setup).",explanation:"A **Socket** is a software endpoint identified by `(IP_address, port)`. Create one with `socket.socket(family, type)`: `AF_INET` (IPv4) with **`SOCK_STREAM`** (connection-oriented TCP) or **`SOCK_DGRAM`** (connectionless, unreliable UDP). **Client/Server Symmetry (TCP):** Server runs `socket() -> bind((host, port)) -> listen(backlog) -> accept() -> recv()/send() -> close()`, while Client runs `socket() -> connect((host, port)) -> send()/recv() -> close()`. In Python 3, socket payloads must be **`bytes`** (`msg.encode()` / `data.decode()`).",snippet:`# Modern Python 3 TCP Server vs UDP Client:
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
# udp.sendto(b"Hello Python!", (socket.gethostname(), 12345))`,symbolBreakdown:[{symbol:"SOCK_STREAM",meaning:"Connected, reliable byte stream (TCP: send/recv)"},{symbol:"SOCK_DGRAM",meaning:"Connectionless datagrams (UDP: sendto/recvfrom)"},{symbol:"bind/listen/accept",meaning:"Server lifecycle trio before reading TCP data"}],rememberHook:"TCP = `SOCK_STREAM` (`bind->listen->accept` + `send`/`recv`); UDP = `SOCK_DGRAM` (`sendto`/`recvfrom`)."}],memoryHooks:[{question:"What happens if you call `release()` on an already unlocked `threading.Lock`?",answer:"Python raises a `RuntimeError: release unlocked lock` exception."},{question:"List the exact 6 steps of a TCP Server socket lifecycle in order:",answer:"`socket()` -> `bind((host, port))` -> `listen(backlog)` -> `accept()` -> `recv()/send()` -> `close()`."},{question:"Compare `SOCK_STREAM` (TCP) vs `SOCK_DGRAM` (UDP) methods:",answer:"TCP is connection-oriented and uses `send()`/`recv()` after `connect()`/`accept()`; UDP is connectionless and uses `sendto()`/`recvfrom()` directly."}],predictBeforeRun:{prompt:"Look at this Lock + Threading snippet. Why does `release()` crash on Line 4?",brokenCode:`import threading
lock = threading.Lock()
# forgot lock.acquire()!
lock.release()
print("Done")`,fixedCode:`lock.acquire()
lock.release()`,options:["Prints Done safely","Deadlocks forever","Raises RuntimeError: release unlocked lock","Resets lock to locked"],correctIndex:2,explanation:"Python threading Lock rule: calling `release()` when the lock is already in the unlocked state raises `RuntimeError`!"},visualizerSteps:[{step:1,line:4,caption:"Mutex State Machine: `Lock` starts `unlocked`; `acquire()` switches it to `locked`, blocking Thread-2 until `release()`.",codeExcerpt:"lock.acquire() -> write critical section -> lock.release()",cells:[{id:"lk",name:"lock state",type:"threading.Lock",value:"LOCKED (owner=T1)",address:"0xB100",region:"heap",note:"T2 blocked waiting"},{id:"sh",name:"shared x",type:"int (global)",value:"100",address:"0xB120",region:"static",note:"Protected by Lock"}]},{step:2,line:8,caption:"TCP Server-Client Symmetry: `bind((host, 9999))` + `listen(5)` + `accept()` opens a dedicated `conn` socket per client.",codeExcerpt:"conn, addr = s.accept() | client.connect((host, 9999))",cells:[{id:"srv",name:"server socket",type:"SOCK_STREAM",value:"LISTENING :9999",address:"0xB200",region:"heap",note:"backlog=5"},{id:"cli",name:"client endpoint",type:"(IP, port)",value:"CONNECTED -> conn",address:"0xB240",region:"heap",note:"Bidirectional TCP"}]}],parsons:{prompt:"Order the lines to start a Python 3 TCP Server socket on port `9999` and accept one client:",lines:["import socket","s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)",'s.bind(("localhost", 9999))',"s.listen(5)","conn, addr = s.accept()"],correctOrder:[0,1,2,3,4],hint:"Create SOCK_STREAM socket -> bind -> listen -> accept."},challenge:{title:"Python Lab 6: Work-Pool Mutex & TCP/UDP Socket State Simulator",prompt:'Because browser WASM cannot open real OS threads or network ports, implement a deterministic Python 3 simulator for Unit 4 concurrency & sockets!\nRead integer `n` commands:\n- `ADD worker v`: simulated lock-protected increment (`x += v`)\n- `LOCK_REL`: if `locked` is `False`, record `"RuntimeError"`; else unlock\n- `LOCK_ACQ`: set `locked = True`\n- `WORK_ENQ job`: append `job` to Work Pool queue\n- `WORK_POP worker`: pop next job (FIFO) or record `"EMPTY"`\n- `TCP_STEP op`: track TCP server state transitions `INIT -> BOUND -> LISTENING -> CONNECTED -> CLOSED` (`ACCEPT` only succeeds from `LISTENING` and records `"ACCEPT_OK"`, otherwise `"ERR"`)\nOutput **Line 1:** final `x`, **Line 2:** comma-separated event log (or `"none"` if empty) for `LOCK_REL` errors, `WORK_POP` results, and `TCP_STEP ACCEPT` outcomes.',starterFiles:{"main.py":`from collections import deque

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
`},solutionCode:`from collections import deque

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
`,testCases:[{id:"tc-29-1",tier:"basic",label:"Work Pool dispatch + unlocked release + full TCP lifecycle",stdin:`9
ADD T1 5
LOCK_REL
WORK_ENQ J1
WORK_POP W1
WORK_POP W2
TCP_STEP BIND
TCP_STEP LISTEN
TCP_STEP ACCEPT
TCP_STEP CLOSE
`,expectedStdout:`5
RuntimeError,J1,EMPTY,ACCEPT_OK`},{id:"tc-29-2",tier:"edge",label:"Accept before listen fails + valid Lock cycle",stdin:`5
LOCK_ACQ
LOCK_REL
TCP_STEP BIND
TCP_STEP ACCEPT
ADD T2 -3
`,expectedStdout:`-3
ERR`},{id:"tc-29-3",tier:"stress",label:"Only ADD commands -> no logged events",stdin:`2
ADD A 10
ADD B 20
`,expectedStdout:`30
none`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Unit-4 Python 2/3 Socket & Concurrency Bugs",context:"Select ALL buggy lines in this Python 3 TCP/Queue code.",lines:["import socket, queue","s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)",'s.bind("localhost", 9999)','s.send("Hello")',"q = Queue.Queue()",'print "Socket Ready"'],acceptedLines:[2,3,4,5],explanation:'Line 3 misses the tuple around address `s.bind(("localhost", 9999))`; Line 4 passes a `str` instead of `bytes` (`b"Hello"`) and calls `send` on an unbound listening socket; Line 5 uses removed Python 2 `Queue` instead of `queue.Queue()`; Line 6 uses Python 2 `print` without parentheses.',fixSnippet:`s.bind(("localhost", 9999))
# after accept(): conn.send(b"Hello")
q = queue.Queue()
print("Socket Ready")`,bugTag:"python-logic"},feynman:{question:"Explain Shared Memory vs Message Passing, `Lock` vs `RLock`, and the exact steps distinguishing a TCP (`SOCK_STREAM`) server from a UDP (`SOCK_DGRAM`) endpoint.",rubricKeywords:["shared","message","lock","rlock","listen","datagram"],sampleChecklist:["Shared memory shares one RAM space with locks/semaphores; message passing uses isolated RAM + send/receive.","Lock blocks re-entry by the same thread; RLock permits nested re-entry by the owning thread.","TCP binds, listens, accepts, and uses send/recv; UDP skips listen/accept and uses sendto/recvfrom."]},drawers:{oaPatterns:["Concurrency Question: Distinguish **Process Farm (Master-Slave)** vs **Work Pool** (coordinator assigns vs dynamic shared pool) and **Functional Decomposition** vs **Domain Decomposition**.","Socket Diagram: Draw Client/Server Symmetry for TCP sockets (`socket -> bind -> listen -> accept -> recv/send -> close`)."],underTheHood:["In CPython, CPU-bound `threading.Thread` workers share a single core lock (the **GIL**), which is why CPU-heavy Python pairs `threading` with `multiprocessing.Process` for true multi-core parallelism!"]}},{id:"ch-30",chapterNumber:7,trackId:8,language:"python",title:"Automata-Based & Symbolic Programming (DFA, NFA & SymPy)",subtitle:"5-tuple DFA/NFA, epsilon transitions, Regex-to-FA, automata library & SymPy calculus/algebra/matrices",mentalModel:"Automata programming treats your code as a board game with circles (states) and arrows (inputs) deciding YES/NO acceptance. Symbolic programming (SymPy) keeps `pi`, `x`, and `1/2` exact like algebra on paper instead of rounding to `0.5` or `3.14159`!",keyTakeaways:["A DFA is a 5-tuple `(Q, Σ, δ, q0, F)` where `δ: Q × Σ -> Q` maps each `(state, symbol)` to exactly ONE next state; an NFA (`NDFA`) maps `δ: Q × Σ -> P(Q)` (set of states) and allows `ε`-transitions.","Convert any Regex to an NFA structurally using `R + S` (parallel branches), `R S` (chaining), and `R*` (loop with `ε` entry/exit). Python `automata.fa` checks inputs via `read_input()`, `read_input_stepwise()`, and `accepts_input()`.",'SymPy handles exact symbolic math: `Rational(1, 2)`, `Symbol("x")`, exact constants (`pi`, `E`, `oo`), and converts to decimals only when you call `.evalf()`.',"SymPy Calculus & Algebra: `limit(f, x, a)`, `diff(f, x, n)`, `integrate(f, x)` or definite `(x, a, b)`, `.series()`, `expand()`, `simplify()`, `trigsimp()`, `factor()`, `Eq` + `solve()` / `solveset()`, `satisfiable()`, and `Matrix`."],conceptSteps:[{title:"1. Formal Languages, 3 Automata Types & DFA 5-Tuple",analogy:"A light switch DFA only needs 1 bit of memory (`off` or `on`). An odd number of flips stops on the double-circled accepting state `on`!",explanation:"Computational machines fall into 3 levels: **Finite Automata** (finite memory — small controllers), **Push-Down Automata** (infinite stack — parsers), and **Turing Machines** (unrestricted tape — any computer). An **Alphabet (`Σ`)** is a finite symbol set, a **String** is a sequence over `Σ` (`ε` = empty string), and a **Language (`L`)** is a set of accepted strings. A **DFA** is `(Q, Σ, δ, q0, F)` with `δ: Q × Σ -> Q` deterministic transitions and accepting states `F` drawn with double loops.",snippet:`# Pure Python DFA transition table (accepts binary ending in '0'):
delta = {
    'q0': {'0': 'q1', '1': 'q0'},
    'q1': {'0': 'q1', '1': 'q0'},
}
state = 'q0'
for ch in "1010":
    state = delta[state][ch]
print(state in {'q1'})            # True (ends with '0')`,symbolBreakdown:[{symbol:"(Q, Σ, δ, q0, F)",meaning:"States, Alphabet, Transition fn, Start state, Accepting set"},{symbol:"ε (epsilon)",meaning:"The empty string of length 0"},{symbol:"Double circle",meaning:"Visual marker for an accepting/final state in `F`"}],rememberHook:"DFA = 5-tuple `(Q, Σ, δ, q0, F)` with ONE deterministic next state per `(state, symbol)`!"},{title:"2. NFA (NDFA), Regex-to-FA & Python `automata` Library",analogy:"A DFA must follow one rail track; an NFA can split into multiple clones simultaneously (`{q0, q1}`) and jump across `ε` bridges for free!",explanation:'An **NFA** extends DFA so `δ: Q × Σ -> P(Q)` returns a *set* of possible next states and allows `ε` (empty-string `""`) transitions. You can compile any regular expression into an NFA with 3 rules: **Union (`R + S`)** = parallel edges, **Concatenation (`R S`)** = intermediate node, **Kleene Star (`R*`)** = `ε`-loop. In Python `automata-lib`, build `DFA(...)` or `NFA(...)` with dictionaries and query `.read_input()`, `.read_input_stepwise()`, `.accepts_input()`, and `.validate()`.',snippet:`# Classic automata-lib syntax:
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
# print(dfa.accepts_input('01'))   # True  (odd number of '1's after '0')`,symbolBreakdown:[{symbol:"δ -> P(Q)",meaning:"NFA transition returns a subset of states (Power Set)"},{symbol:"'' (empty key)",meaning:"Represents `ε` / lambda jump in `automata.fa.nfa.NFA`"},{symbol:"read_input_stepwise",meaning:"Yields the exact sequence of visited states for debugging"}],rememberHook:"NFA differs from DFA in 3 ways: `ε`-edges allowed, zero/missing transitions allowed, multiple edges with the same symbol allowed!"},{title:"3. SymPy Foundations: Symbols, Rational & .evalf()",analogy:"Normal Python `1 / 2 + 1 / 3` immediately smashes numbers into `0.8333333333333333`. SymPy keeps `5/6` exact until you explicitly ask for `.evalf()`.",explanation:'SymPy is a pure-Python **Computer Algebra System (CAS)**. Declare algebraic unknowns explicitly with `x = sym.Symbol("x")` or `x, y = sym.symbols("x y")`. Construct exact fractions via `sym.Rational(1, 2)` and use exact constants `sym.pi`, `sym.E` / `sym.exp(1)`, and infinity `sym.oo`. Call `.evalf()` whenever you want a floating-point decimal approximation.',snippet:`import sympy as sym

a = sym.Rational(1, 2)
b = sym.Rational(1, 3)
print(a + b)                      # 5/6 (exact!)

x, y = sym.symbols('x y')
print(x + y + x - y)              # 2*x
print(round(float(sym.pi.evalf()), 4)) # 3.1416`,symbolBreakdown:[{symbol:"symbols('x y')",meaning:"Declares symbolic variables for algebraic manipulation"},{symbol:"Rational(p, q)",meaning:"Exact fraction p/q with zero float rounding loss"},{symbol:"expr.evalf()",meaning:"Evaluates symbolic constant/expression into floating-point"}],rememberHook:"Always declare unknowns via `symbols()` first; keep fractions exact with `Rational(p, q)`!"},{title:"4. SymPy Calculus, Algebra, Solvers & Symbolic Matrices",analogy:"SymPy is like having a pocket mathematician inside Python who knows derivatives, integrals, Taylor series, trig identities, and symbolic matrices.",explanation:"Unit 5 SymPy toolkit spans 4 operations: **Calculus**: `limit(expr, x, 0)`, `diff(expr, x[, n])`, `integrate(expr, x)` (indefinite) or `integrate(expr, (x, a, b))` (definite), and `.series()`. **Algebra**: `expand((x+y)**2)`, `simplify(expr)`, `trigsimp(sin(x)**2 + cos(x)**2)`, `factor()`. **Equations & Logic**: `solve(Eq(x + 1, 3), x)`, `solveset(x**4 - 1, x)`, `satisfiable(x & y)`. **Linear Algebra**: `Matrix([[1, x], [y, 1]]) ** 2` multiplies matrices symbolically!",snippet:`import sympy as sym
x = sym.Symbol('x')

print(sym.limit(sym.sin(x) / x, x, 0))        # 1
print(sym.diff(3 * x**2 + 1, x))              # 6*x
print(sym.integrate(6*x**3 + 2*x**2 + 3*x, (x, 0, 1))) # 11/3
print(sym.simplify(sym.sin(x)**2 + sym.cos(x)**2))     # 1
print(sym.solve(sym.Eq(x + 1, 3), x))         # [2]
print(sym.Matrix([[1, 2], [3, 4], [0, 3]]) * sym.Matrix([2, 2]))`,symbolBreakdown:[{symbol:"diff(f, x, n)",meaning:"nth derivative of symbolic expression f with respect to x"},{symbol:"integrate(f, (x,a,b))",meaning:"Definite integral from a to b (omit bounds for antiderivative)"},{symbol:"Eq(lhs, rhs)",meaning:"Symbolic equation lhs = rhs passed into solve() / solveset()"}],rememberHook:"`limit`, `diff`, `integrate`, `series`, `expand`, `simplify`, `solve`, `Matrix` — the complete Unit-5 SymPy toolkit!"}],memoryHooks:[{question:"What is `sym.integrate(6*x**3 + 2*x**2 + 3*x, (x, 0, 1))` (Unit 5 Slide 39)?",answer:"`3/2 + 2/3 + 3/2 = 11/3` (exact `Rational`, never rounded to `3.6666...`)."},{question:"Name the 3 Automata types ordered by memory power (Slide 6):",answer:"1. Finite Automata (finite memory) -> 2. Push-Down Automata (stack memory) -> 3. Turing Machines (unrestricted memory)."},{question:"What does `sym.expand((x + y)**2)` vs `sym.simplify(sin(x)**2 + cos(x)**2)` produce?",answer:"`x**2 + 2*x*y + y**2` and `1` respectively."}],predictBeforeRun:{prompt:"What does this SymPy calculus + algebra block print?",brokenCode:`import sympy as sym
x = sym.symbols('x')
print(sym.limit(sym.sin(x) / x, x, 0))
print(sym.diff(sym.sin(2 * x), x))`,fixedCode:`1
2*cos(2*x)`,options:["0 then cos(2*x)","1 then 2*cos(2*x)","ZeroDivisionError","oo then 2*sin(x)"],correctIndex:1,explanation:"Classic limit `lim(sin(x)/x, x->0) = 1`, and chain-rule derivative `d/dx(sin(2x)) = 2*cos(2*x)`."},visualizerSteps:[{step:1,line:3,caption:'DFA Slide 16 trace: reading `"01"` transitions `q0 -(0)-> q0 -(1)-> q1` (final_states = `{q1}`) -> ACCEPTED!',codeExcerpt:"q0 -> q0 -> q1 (final={'q1'})",cells:[{id:"st",name:"current state",type:"str",value:"q1 (ACCEPT)",address:"0xC100",region:"stack",note:"In final_states"},{id:"path",name:"stepwise trace",type:"list[str]",value:'["q0", "q0", "q1"]',address:"0xC140",region:"heap"}]},{step:2,line:6,caption:"SymPy Expression Tree stores `6*x**3 + 2*x**2 + 3*x` symbolically so `integrate(..., (x, 0, 1))` yields exact `11/3`.",codeExcerpt:"sym.integrate((6*x**3 + 2*x**2 + 3*x), (x, 0, 1))",cells:[{id:"symx",name:"x",type:"sym.Symbol",value:"Symbol('x')",address:"0xC200",region:"heap",note:"Algebraic indeterminate"},{id:"res",name:"integral result",type:"sym.Rational",value:"11/3",address:"0xC240",region:"heap",note:"Zero float precision loss"}]}],parsons:{prompt:"Order the lines to declare `x`, compute the definite integral of `sin(x)` from `0` to `sym.pi/2`, and solve `Eq(x + 1, 3)`:",lines:["import sympy as sym","x = sym.Symbol('x')","area = sym.integrate(sym.sin(x), (x, 0, sym.pi / 2))","sol = sym.solve(sym.Eq(x + 1, 3), x)","print(area, sol)"],correctOrder:[0,1,2,3,4],hint:"Import sympy -> declare Symbol x -> integrate -> solve Eq -> print."},challenge:{title:"Python Lab 7: DFA Trace + Real SymPy Calculus & Equation Solver",prompt:'Using real **`import sympy as sym`** plus the Slide 16 DFA transition table (`q0: {0:q0, 1:q1}`, `q1: {0:q0, 1:q2}`, `q2: {0:q2, 1:q1}`, `initial="q0"`, `final={"q1"}`), read 2 lines from stdin:\n- Line 1: binary string `bits` for the DFA\n- Line 2: one of `DIFF <expr>`, `INT <expr> <a> <b>`, `EXPAND <expr>`, `SOLVE <lhs> <rhs>` using symbol `x` (parsed safely with `sym.sympify(...)`)\nPrint:\n- Line 1: `"ACCEPT"` or `"REJECT"` followed by `->` path joined by `"-"` (e.g. `ACCEPT q0-q0-q1`)\n- Line 2: `str(...)` of the exact SymPy result (`sym.solve(sym.Eq(lhs, rhs), x)` for `SOLVE`)',starterFiles:{"main.py":`import sympy as sym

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
`},solutionCode:`import sympy as sym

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
`,testCases:[{id:"tc-30-1",tier:"basic",label:'Slide 16 DFA "01" ACCEPT + Slide 39 definite integral (11/3)',stdin:`01
INT 6*x**3+2*x**2+3*x 0 1
`,expectedStdout:`ACCEPT q0-q0-q1
11/3`},{id:"tc-30-2",tier:"edge",label:'Slide 16 DFA "011" REJECT + DIFF 3*x**2+1 -> 6*x',stdin:`011
DIFF 3*x**2+1
`,expectedStdout:`REJECT q0-q0-q1-q2
6*x`},{id:"tc-30-3",tier:"stress",label:"Empty input epsilon + SOLVE x+1 = 3 -> [2]",stdin:`
SOLVE x+1 3
`,expectedStdout:`REJECT q0
[2]`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot SymPy & Automata Mistakes",context:"Select ALL buggy lines in this Unit-5 script.",lines:["import sympy as sym","print(x + x)","print(sym.diff(sin(x), x, x))","frac = 1 / 2",'ans = sym.solve(sym.Eq(sym.Symbol("t") + 1, 3), sym.Symbol("t"))'],acceptedLines:[1,2,3],explanation:'Line 2 uses `x` without declaring `x = sym.Symbol("x")` (`NameError`); Line 3 calls `sin(x)` unqualified without `sym.sin` and passes `x, x` (second arg can be symbol, optional int order — `sym.diff(sym.sin(x), x, 2)` uses an integer order); Line 4 creates Python float `0.5` instead of `sym.Rational(1, 2)`.',fixSnippet:`x = sym.Symbol('x')
print(sym.diff(sym.sin(x), x, 2))
frac = sym.Rational(1, 2)`,bugTag:"python-logic"},feynman:{question:"Explain the 5-tuple `(Q, Σ, δ, q0, F)` for DFA vs NFA, and why SymPy uses `Symbol` and `Rational` instead of standard floats.",rubricKeywords:["5-tuple","power set","epsilon","symbol","rational","exact"],sampleChecklist:["DFA maps (state, symbol) -> single next state; NFA maps -> subset in P(Q) and allows ε transitions.","SymPy uses Symbol objects to build algebraic trees for exact diff/integrate/solve.","Rational prevents binary float approximation (preserving 11/3 or pi until .evalf())."]},drawers:{oaPatterns:["Automata Exam Question: Convert a Regex like `(ab)* + ba` into an NFA using `R + S`, `RS`, `R*` rules.","SymPy Cheat Sheet: `limit()`, `diff()`, `integrate()`, `series()`, `expand()`, `simplify()`, `trigsimp()`, `Eq() + solve()`, `Matrix()`."],underTheHood:["In `automata-lib`, `nfa` evaluates inputs by maintaining a reachable-state set updated through `ε`-closure at every character step."]}},{id:"ch-31",chapterNumber:8,trackId:8,language:"python",title:"Event-Driven Programming & Tkinter GUI",subtitle:"Event loop, callbacks/triggers, pack/grid/place geometry managers, widgets & IntVar/DoubleVar",mentalModel:"Normal scripts run top-to-bottom until finished. A GUI app flips upside down: you wire buttons, sliders, and menu callbacks onto a canvas, then call `root.mainloop()` to wait infinitely for mouse clicks and key presses!",keyTakeaways:['Event-Driven programs center on an Event Loop checking: "Any event?" -> "Is there an event handler?" -> "Run callback (`command=fn`)". Trigger functions map user events to handlers.',"Every Tkinter app follows 4 steps: `import tkinter as tk` -> `root = tk.Tk()` -> add widgets & position them -> `root.mainloop()`. Other Python GUIs include `wxPython`, `PyQt`, and `JPython`.","3 Geometry Managers: `pack(expand, fill, side)`, `grid(row, column, columnspan, rowspan, padx, pady)`, and `place(x, y, relx, rely, anchor)`. Rule: NEVER mix `pack()` and `grid()` inside the same parent container!","Core Widgets & State Vars: `Label`, `Button` (`command=fn`), `Entry` (`.get()`), `Canvas` (`create_line`, `create_arc`), `Checkbutton` (`IntVar` toggle), `Radiobutton` (shared `IntVar` mutually exclusive), `Scale` (`DoubleVar`), `Spinbox`, `Menubutton` + `Menu`, and `messagebox.showinfo()`."],conceptSteps:[{title:"1. Event-Driven Architecture & Tkinter 4-Step Lifecycle",analogy:"A waiter in a restaurant (`mainloop()`) stands ready until a customer clicks a bell (`Event`), then runs that table’s assigned handler (`command=fn`).",explanation:"Unlike linear batch scripts, Event-Driven GUIs have no fixed step sequence — the user controls execution order via mouse clicks, key presses, and widget interactions. Python ships with **`tkinter`** (wrapper around Tk/Tcl; alternatives: `wxPython`, `PyQt`, `JPython`). Always follow 4 lifecycle steps: (1) `import tkinter as tk`, (2) `root = tk.Tk()`, (3) create & lay out widgets, (4) `root.mainloop()`. Pass functions **without parentheses** as callbacks (`command=hello`, NOT `command=hello()`).",snippet:`import tkinter as tk
from tkinter import messagebox

def hello():
    messagebox.showinfo("GUI Event Demo", "Button Demo")

root = tk.Tk()                    # Step 2: Create window
root.geometry("200x200")
btn = tk.Button(root, text="Fire Me", command=hello) # Pass fn ref, no ()!
btn.pack()                        # Step 3: Geometry manager
# root.mainloop()                 # Step 4: Start infinite event loop`,symbolBreakdown:[{symbol:"tk.Tk()",meaning:"Creates the main top-level GUI window object"},{symbol:"command=hello",meaning:"Event callback reference (never `command=hello()`!)"},{symbol:"root.mainloop()",meaning:"Infinite event dispatcher polling user mouse/keyboard input"}],rememberHook:"Import -> `Tk()` -> widgets + layout -> `mainloop()`. Never write `()` in `command=fn` or it fires once at startup!"},{title:"2. Geometry Managers: pack(), grid() & place()",analogy:"`pack()` stacks boxes against a wall, `grid()` drops items into Excel spreadsheet cells (`row`/`column`), and `place()` pins items at exact `(x, y)` coordinates.",explanation:"Tkinter uses 3 geometry managers (never mix `pack` and `grid` in the same parent window!): **`pack()`** (`side=TOP/BOTTOM/LEFT/RIGHT`, `fill=NONE/X/Y/BOTH`, `expand=True/False`); **`grid()`** (`row`, `column`, `columnspan`, `rowspan`, `padx`/`pady` outer padding, `ipadx`/`ipady` inner padding); **`place()`** (`x`, `y` pixels or `relx`/`rely`, `relwidth`/`relheight` `0.0–1.0`, `anchor=NW/CENTER`, `bordermode=INSIDE/OUTSIDE`).",snippet:`import tkinter as tk
root = tk.Tk()

# Grid form layout (never call .pack() on root if using .grid() on root!):
tk.Label(root, text="Name:").grid(row=0, column=0, padx=6, pady=4)
entry = tk.Entry(root)
entry.grid(row=0, column=1, padx=6, pady=4)
tk.Button(root, text="Submit").grid(row=1, column=0, columnspan=2)`,symbolBreakdown:[{symbol:"pack(fill=BOTH)",meaning:"Stretches widget horizontally and vertically to fill slack"},{symbol:"grid(row, column)",meaning:"2D table layout with `columnspan` & `padx/ipadx`"},{symbol:"place(relx=0.5)",meaning:"Fractional/pixel positioning with compass `anchor`"}],rememberHook:"Pick ONE of `pack()` or `grid()` per parent container — mixing both in the same frame freezes/errors Tkinter!"},{title:"3. Interactive Form & Drawing Widgets (Entry, Check/Radio, Scale, Spinbox, Canvas)",analogy:"`Checkbutton` holds independent checkboxes (each gets its own `IntVar`); `Radiobutton` shares ONE `IntVar` across siblings so only one radio dot stays lit!",explanation:"Match the widget to the data: **`Entry`** (`entry.get()`) for single-line text; **`Checkbutton`** uses separate `IntVar()` variables (`onvalue=1, offvalue=0`); **`Radiobutton`** links multiple choices (`Red`, `Blue`, `Green`) to ONE shared `IntVar()` with distinct `value=1,2,3`; **`Scale`** binds a slider (`from_=1, to=50`) to `DoubleVar()`; **`Spinbox`** cycles bounded discrete values; **`Canvas`** draws vector graphics via `create_line(x1, y1, x2, y2)` and `create_arc(...)`.",snippet:`import tkinter as tk
root = tk.Tk()

choice = tk.IntVar(value=1)       # Shared IntVar makes radios mutually exclusive
tk.Radiobutton(root, text="Red", variable=choice, value=1).grid(row=0)
tk.Radiobutton(root, text="Blue", variable=choice, value=2).grid(row=1)

c = tk.Canvas(root, bg="blue", height=250, width=300)
c.create_arc(10, 50, 240, 210, start=0, extent=150, fill="red")
c.create_line(10, 10, 200, 200, fill="white")`,symbolBreakdown:[{symbol:"IntVar / DoubleVar",meaning:"Observable Tkinter state variables read via `.get()` / `.set()`"},{symbol:"Radiobutton",meaning:"Mutually exclusive group sharing one `variable=`"},{symbol:"Canvas.create_arc",meaning:"Draws geometric shapes inside a pixel bounding box"}],rememberHook:"Separate `IntVar` per `Checkbutton`; ONE shared `IntVar` across all `Radiobutton`s in a group!"},{title:"4. Menus, Separators & Slide Exam Gotchas",analogy:'`Menubutton` is the "File" header button on a toolbar, while `Menu` holds the dropdown items (`New`, `Open`, separator bar, `Exit`).',explanation:'Build dropdown menus using `menubutton = Menubutton(root, text="File")`, attach `menu = Menu(menubutton, tearoff=0)`, link `menubutton["menu"] = menu`, and populate with `.add_command(label=..., command=...)`, `.add_checkbutton(...)`, and `.add_separator()`. Watch for common syntax typos when writing real Python 3 code: mixed-case `Import tKinter` (must be lowercase `import tkinter as tk`), or leaving `command=` empty without a function name (`command=` raises `SyntaxError`!).',snippet:`import tkinter as tk
root = tk.Tk()

mb = tk.Menubutton(root, text="File")
mb.grid(row=0, column=0)
menu = tk.Menu(mb, tearoff=0)     # tearoff=0 disables dashed tear-off line
mb["menu"] = menu
menu.add_command(label="Create new", command=lambda: print("New!"))
menu.add_separator()
menu.add_command(label="Exit", command=root.quit)`,symbolBreakdown:[{symbol:"Menu(..., tearoff=0)",meaning:"Removes dashed floating menu bar in Tk dropdowns"},{symbol:"add_separator()",meaning:"Draws a horizontal divider line inside a Menu"},{symbol:"add_command",meaning:"Binds a menu item label to a callback handler"}],rememberHook:"Always lowercase `import tkinter`, disable dashed lines with `tearoff=0`, and never leave `command=` empty!"}],memoryHooks:[{question:"Why should you write `command=hello` instead of `command=hello()` on a Button?",answer:"`hello()` invokes the function immediately when creating the Button instead of registering it as a callback for later clicks."},{question:"What happens if you `.pack()` one widget and `.grid()` another inside the same parent `root`?",answer:"Tkinter raises `TclError: cannot use geometry manager grid inside . which already has slaves managed by pack`."},{question:"How do `ipadx`/`ipady` differ from `padx`/`pady` in `grid()` (Slide 60)?",answer:"`padx`/`pady` add external margin outside the widget border; `ipadx`/`ipady` add internal padding inside the widget border."}],predictBeforeRun:{prompt:"Look closely at how this Tkinter `Button` and `geometry` manager are configured. What happens on startup?",brokenCode:`import tkinter as tk
def clicked():
    print("Clicked!")
root = tk.Tk()
tk.Label(root, text="Hi").pack()
tk.Button(root, text="Go", command=clicked()).grid(row=1)`,fixedCode:'tk.Button(root, text="Go", command=clicked).pack()',options:["Window opens cleanly and waits for click","clicked() runs early AND grid() clashes with pack() in the same parent","SyntaxError on grid(row=1)","Only creates a blank window"],correctIndex:1,explanation:"Two classic traps: `command=clicked()` fires immediately at widget construction (passing `None` as the callback), AND mixing `.pack()` and `.grid()` inside `root` raises `TclError`!"},visualizerSteps:[{step:1,line:5,caption:"Widget Tree & Shared Variables: `Radiobutton`s bind to one shared `IntVar(value=1)`, while `Scale` binds to `DoubleVar`.",codeExcerpt:"rb1, rb2 -> variable=radio | scale -> variable=v",cells:[{id:"rad",name:"radio (IntVar)",type:"IntVar",value:"1 (Red)",address:"0xD100",region:"heap",note:"Mutually exclusive"},{id:"scl",name:"v (DoubleVar)",type:"DoubleVar",value:"36.0",address:"0xD140",region:"heap",note:"Clamped 1..50"}]},{step:2,line:8,caption:"Event Loop Queue dispatches mouse click -> triggers registered callback `command=slide` -> updates widget state.",codeExcerpt:"while mainloop: event = poll(); handler(event)",cells:[{id:"evq",name:"Event Queue",type:"FIFO",value:'[Click("Value")]',address:"0xD200",region:"heap",note:"Triggers slide()"},{id:"mgr",name:"Geometry Mgr",type:"grid()",value:"row=0..1",address:"0xD240",region:"stack",note:"Consistent in root"}]}],parsons:{prompt:"Order the lines to build a minimal Tkinter window with a Label inside `grid()` and start the event loop:",lines:["import tkinter as tk","root = tk.Tk()",'lbl = tk.Label(root, text="Hello World!")',"lbl.grid(row=0, column=0)","root.mainloop()"],correctOrder:[0,1,2,3,4],hint:"import tkinter -> Tk() window -> create Label -> position via grid() -> mainloop()."},challenge:{title:"Python Lab 8: Tkinter Event-Loop, Geometry & Widget State Simulator",prompt:'Browser WASM cannot open desktop GUI windows, so simulate Tkinter\'s exact state & layout rules in pure Python 3!\nRead integer `n` commands:\n- `LAYOUT mgr`: checks root layout consistency (`PACK` or `GRID`); if switching between `PACK` and `GRID` in the same container, log `"TclError"` (and keep original manager)\n- `RADIO val`: updates shared `radio_var = val` (mutually exclusive IntVar)\n- `CHECK name`: toggles boolean checkbox `checks[name]` (`0 <-> 1`)\n- `SCALE val`: sets slider `DoubleVar` clamped to `[1.0, 50.0]` (`max(1.0, min(50.0, float(val)))`)\n- `CLICK btn`: triggers event handler — prints callback `"{btn}:{radio_var}:{checks.get(\\"Male\\",0)}:{scale:.1f}"` into log\nPrint **Line 1:** final `radio_var` and `scale:.1f` (space-separated), **Line 2:** `" | ".join(log)` (or `"none"` if log empty).',starterFiles:{"main.py":`n = int(input())
active_mgr = None
radio_var = 0
checks = {}
scale_val = 1.0
log = []

for _ in range(n):
    parts = input().strip().split()
    cmd = parts[0]
    # TODO: handle LAYOUT, RADIO, CHECK, SCALE, CLICK
`},solutionCode:`n = int(input())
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
`,testCases:[{id:"tc-31-1",tier:"basic",label:"Check/Radio toggle, Scale clamp & Button event trigger",stdin:`6
LAYOUT GRID
RADIO 2
CHECK Male
SCALE 36
CLICK Value
LAYOUT PACK
`,expectedStdout:`2 36.0
Value:2:1:36.0 | TclError`},{id:"tc-31-2",tier:"edge",label:"Radio overwrites previous + Check toggles off + Scale clamp >50",stdin:`6
RADIO 1
RADIO 3
CHECK Male
CHECK Male
SCALE 99
CLICK Go
`,expectedStdout:`3 50.0
Go:3:0:50.0`},{id:"tc-31-3",tier:"stress",label:"Consistent PACK + lower bound clamp -> no log events",stdin:`4
LAYOUT PACK
LAYOUT PACK
RADIO 1
SCALE -5
`,expectedStdout:`1 1.0
none`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Unit-5 Tkinter & Event-Handler Bugs",context:"Select ALL buggy lines in this Tkinter GUI snippet.",lines:["import tKinter as tk","root = tk.Tk()",'tk.Label(root, text="Hi").pack()','btn = tk.Button(root, text="Go", command=submit())',"btn.grid(row=1, column=0)","root.mainloop()"],acceptedLines:[0,3,4],explanation:"Line 1 has wrong capitalization (`tKinter` -> `tkinter`); Line 4 writes `command=submit()` which runs immediately at creation instead of `command=submit`; Line 5 calls `.grid()` inside `root` after `.pack()` was already used on Line 3 (`TclError`).",fixSnippet:`import tkinter as tk
btn = tk.Button(root, text="Go", command=submit)
btn.pack()`,bugTag:"python-logic"},feynman:{question:"Explain the 4 steps of a Tkinter Event-Driven app, compare `pack()`, `grid()`, and `place()`, and describe how `Checkbutton` vs `Radiobutton` manage state variables.",rubricKeywords:["mainloop","callback","pack","grid","place","intvar"],sampleChecklist:["Lifecycle: import tkinter -> create Tk() window -> mount widgets -> run root.mainloop() event loop.","pack() blocks by side/fill; grid() uses rows/columns/spans; place() uses pixel or relative x/y coordinates.","Checkbutton uses separate IntVars for multi-select; Radiobutton shares one IntVar for mutually exclusive choice."]},drawers:{oaPatterns:["Tkinter Exam Favorite: List any 6 Tkinter widgets (`Label`, `Button`, `Entry`, `Canvas`, `Checkbutton`, `Radiobutton`, `Scale`, `Spinbox`, `Menubutton`) and explain the 3 geometry managers (`pack`, `grid`, `place`).","Tkinter Common Typo Check: Never write mixed-case `Import tKinter` or leave `command=` blank — always write lowercase `import tkinter as tk` and supply a callable!"],underTheHood:["Every Tkinter call crosses from Python into an embedded Tcl/Tk C interpreter loop; `root.mainloop()` yields to OS window events without spinning 100% CPU."]}}],a=[{id:"ch-32",chapterNumber:9,trackId:9,language:"python",title:"Functions, *args/**kwargs, Scope (LEGB) & Generators",subtitle:"Default arg trap, variable unpacking, LEGB scope, dict/set comprehensions & yield generators",mentalModel:"Think of `*args` as a suitcase that zips extra positional values into a tuple, `**kwargs` as a labeled filing folder packing `key=val` into a dict, and `yield` as a bookmark that pauses a function and hands you one item at a time without filling RAM.",keyTakeaways:["NEVER use a mutable object (`[]` or `{}`) as a default parameter (`def add(x, lst=[])`) — Python creates that default object ONCE at `def` time and shares it across every call! Always default to `None`.","`*args` collects extra positional arguments into a `tuple`; `**kwargs` collects extra keyword arguments into a `dict`. The same `*` and `**` also unpack collections when calling a function.","Python resolves names using **LEGB**: **L**ocal -> **E**nclosing -> **G**lobal -> **B**uilt-in. Use `global` to rebind a module global or `nonlocal` to rebind an enclosing closure variable.","Dict `{k: v for ...}` and Set `{x for ...}` comprehensions build collections in one pass; generator functions using `yield` compute items lazily in `O(1)` memory."],conceptSteps:[{title:"1. Positional, Keyword, Default Args & The Mutable Default Trap",analogy:"Using `lst=[]` as a default parameter is like reusing the same shopping cart across different customers because it was built when the store opened!",explanation:"Default values are evaluated **once** when Python executes `def`, NOT on each function call. If a default is a mutable list/dict, every call that omits it keeps mutating the exact same shared object! Fix it cleanly with `lst=None` and `if lst is None: lst = []`. Also remember positional arguments must always come before keyword arguments (`fn(1, b=2)` is valid; `fn(a=1, 2)` is a `SyntaxError`).",snippet:`def add_item_buggy(val, bucket=[]):   # Trap! Shared across calls
    bucket.append(val)
    return bucket

def add_item_safe(val, bucket=None):  # Classic safe Python idiom
    if bucket is None:
        bucket = []
    bucket.append(val)
    return bucket

print(add_item_safe(10))              # [10]
print(add_item_safe(20))              # [20]`,symbolBreakdown:[{symbol:"bucket=None",meaning:"Safe placeholder replaced inside body with a fresh `[]`"},{symbol:"pos before kw",meaning:"Positional args must precede `name=val` keyword args"}],rememberHook:"Never put `=[]` or `={}` in a `def` signature — write `=None` and initialize inside the function!"},{title:"2. *args, **kwargs Packing & Unpacking",analogy:"`*` scoops loose positional items into one tuple; `**` scoops loose `key=value` pairs into one dictionary — and on a function call, `*`/`**` pour them back out!",explanation:"Standard parameter order is `(pos, *args, kw_only=..., **kwargs)`. Inside the function, `args` is a `tuple` and `kwargs` is a `dict`. When *calling* a function, prefixing a list/tuple with `*` unpacks its items positionally, and prefixing a dict with `**` unpacks keys as keyword arguments.",snippet:`def report(title, *scores, **meta):
    avg = sum(scores) / len(scores) if scores else 0
    return f"{title}: avg={avg:.1f}, meta={sorted(meta.items())}"

print(report("Quiz", 80, 90, 100, term=1, curve=True))

vals = [10, 20]
cfg = {"sep": " | ", "end": "!\\n"}
print(*vals, **cfg)                   # 10 | 20!`,symbolBreakdown:[{symbol:"*args",meaning:"Collects 0+ extra positional args into a tuple"},{symbol:"**kwargs",meaning:"Collects 0+ extra keyword args into a dict"},{symbol:"fn(*seq, **d)",meaning:"Unpacks sequence and dict right into call arguments"}],rememberHook:"`*args` = tuple of extras; `**kwargs` = dict of named extras; parameter order is `(normal, *args, **kwargs)`."},{title:"3. LEGB Scope Rule (Local, Enclosing, Global, Built-in) & Modules",analogy:"Finding a variable is like looking for scissors: check your desk (**L**ocal), nearby room (**E**nclosing), house (**G**lobal), then hardware store (**B**uilt-in).",explanation:'Assigning `x = ...` inside a function creates a new Local variable by default. Trying `x += 1` inside a function when `x` only exists outside raises **`UnboundLocalError`** because Python marks `x` as local for the whole body! Use `nonlocal x` for enclosing functions or `global x` for module-level bindings. In multi-file scripts, guard runnable code with `if __name__ == "__main__":` so importing the module does not accidentally run tests.',snippet:`count = 0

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
    print("Running directly as script")`,symbolBreakdown:[{symbol:"LEGB",meaning:"Lookup order: Local -> Enclosing -> Global -> Built-in"},{symbol:"nonlocal",meaning:"Allows modifying a variable in the nearest enclosing function"},{symbol:'__name__ == "__main__"',meaning:"True only when file is run directly, False when imported"}],rememberHook:"Rebinding outer state without `global`/`nonlocal` triggers `UnboundLocalError` on `x += 1`!"},{title:"4. Dict/Set Comprehensions & Lazy Generators (yield)",analogy:"A list comprehension bakes all 1,000,000 cookies at once into RAM; a generator (`yield`) bakes one cookie whenever `next()` asks for it!",explanation:"Build dicts `{w: len(w) for w in words}` and unique sets `{x % 3 for x in nums}` cleanly (watch out: `{}` creates an empty `dict`, NOT an empty `set()`!). Replacing `return` with **`yield`** turns a function into a **Generator**: each iteration suspends at `yield` and resumes cleanly on the next step — using `O(1)` RAM even for infinite sequences. Parentheses `(x*x for x in range(n))` create lazy generator expressions.",snippet:`words = ["py", "cpp", "py"]
lengths = {w: len(w) for w in words}  # {'py': 2, 'cpp': 3}
unique_lens = {len(w) for w in words} # {2, 3}

def fib_gen(limit):
    a, b = 0, 1
    for _ in range(limit):
        yield a                       # Pauses here, resumes next()
        a, b = b, a + b

print(list(fib_gen(6)))               # [0, 1, 1, 2, 3, 5]`,symbolBreakdown:[{symbol:"{k: v for ...}",meaning:"Dictionary comprehension"},{symbol:"yield val",meaning:"Emits next value lazily and suspends stack frame"},{symbol:"(x for x in it)",meaning:"Lazy generator expression (single-pass iterator)"}],rememberHook:"`[...]` builds a whole list in RAM; `yield` / `(...)` produces one element at a time on demand!"}],memoryHooks:[{question:"Why is `def append_to(x, a=[]):` dangerous in Python?",answer:"Default arguments are created ONCE when `def` executes, so every call without `a` mutates the exact same shared list."},{question:"What does `LEGB` stand for?",answer:"Local -> Enclosing -> Global -> Built-in name resolution order."},{question:"What happens if you exhaust a generator and loop over it a second time?",answer:"It yields nothing (`[]`) because generators are single-pass iterators."}],predictBeforeRun:{prompt:"What does this function output due to the mutable default parameter trap?",brokenCode:`def push(val, box=[]):
    box.append(val)
    return box

print(push(1))
print(push(2))`,fixedCode:`def push(val, box=None):
    if box is None: box = []`,options:["[1] then [2]","[1] then [1, 2]","TypeError","[] then []"],correctIndex:1,explanation:"The default list `box=[]` is allocated once at function definition time, so `push(2)` appends onto the SAME `[1]` list, printing `[1, 2]`!"},visualizerSteps:[{step:1,line:3,caption:'Packing `*args` / `**kwargs`: `report("Quiz", 80, 90, term=1)` binds `title="Quiz"`, tuple `scores=(80, 90)`, dict `meta={"term": 1}`.',codeExcerpt:"def report(title, *scores, **meta):",cells:[{id:"ar",name:"scores (*args)",type:"tuple",value:"(80, 90)",address:"0xE100",region:"heap",note:"Immutable tuple"},{id:"kw",name:"meta (**kwargs)",type:"dict",value:"{'term': 1}",address:"0xE140",region:"heap",note:"Keyword dict"}]},{step:2,line:7,caption:"Suspended Generator Frame: `yield a` freezes local variables `(a=3, b=5)` in heap frame memory between `next()` calls.",codeExcerpt:"yield a  # suspended at frame offset",cells:[{id:"gf",name:"fib_gen frame",type:"generator",value:"a=3, b=5 (SUSPENDED)",address:"0xE200",region:"heap",note:"O(1) RAM lazy state"}]}],parsons:{prompt:"Order the lines to safely avoid the mutable default argument trap and unpack `*args`:",lines:["def collect(prefix, *items, out=None):","    if out is None:","        out = []",'    out.extend(f"{prefix}:{x}" for x in items)',"    return out"],correctOrder:[0,1,2,3,4],hint:"Signature with out=None -> guard out is None -> create fresh list -> extend -> return."},challenge:{title:"Python Lab 9: Safe *args/**kwargs, Generator & Comprehension Engine",prompt:'Implement cleanly:\n1. Write `summarize(label, *nums, **opts)` using `*args` and `**opts`: read optional `scale=opts.get("scale", 1)` and `threshold=opts.get("threshold", 0)`. Keep numbers `>= threshold`, multiply each by `scale`, and return `(label, sum_of_scaled)`.\n2. Write a **generator function** `even_squares(limit)` that `yield`s `i * i` for even `i` from `0` up to `limit` inclusive (`0 <= i <= limit`).\nRead Line 1: `label` and `scale` and `threshold` (space-separated), Line 2: space-separated integers `nums`, Line 3: integer `limit`. Print:\n- Line 1: `"{label}:{total}"`\n- Line 2: dict comprehension `{v: v * v for v in nums}` sorted by key as list of `(k, v*v)` tuples (or `[]` if empty)\n- Line 3: `list(even_squares(limit))`',starterFiles:{"main.py":`header = input().split()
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
`},solutionCode:`header = input().split()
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
`,testCases:[{id:"tc-32-1",tier:"basic",label:"Args/kwargs unpacking + dict comp + generator limit=6",stdin:`BatchA 2 5
3 5 8 5
6
`,expectedStdout:`BatchA:36
[(3, 9), (5, 25), (8, 64)]
[0, 4, 16, 36]`},{id:"tc-32-2",tier:"edge",label:"Empty nums + limit=0 generator",stdin:`Empty 3 10

0
`,expectedStdout:`Empty:0
[]
[0]`},{id:"tc-32-3",tier:"stress",label:"Negative threshold + duplicate keys deduped in dict comp",stdin:`Neg 1 -2
-3 -2 0 4 -2
3
`,expectedStdout:`Neg:0
[(-3, 9), (-2, 4), (0, 0), (4, 16)]
[0, 4]`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot *args, Mutable Default & Scope Bugs",context:"Select ALL buggy lines in this module.",lines:["total = 0","def record(val, cache={}):","    cache[val] = True","    total += 1","    return cache","def bad_order(a=1, *args, b):"],acceptedLines:[1,3],explanation:"Line 2 uses a mutable default dict `cache={}` shared across all calls (`cache=None` fixes it); Line 4 executes `total += 1` without `global total`, raising `UnboundLocalError`! (Note: `a=1, *args, b` is actually valid keyword-only `b` after `*args` in Python 3!)",fixSnippet:`def record(val, cache=None):
    global total
    if cache is None: cache = {}
    cache[val] = True
    total += 1`,bugTag:"python-logic"},feynman:{question:"Explain the mutable default argument trap, how `*args`/`**kwargs` work in both signatures and calls, and why `yield` saves memory over returning a full list.",rubricKeywords:["none","tuple","dict","legb","yield","lazy"],sampleChecklist:["Default args evaluate once at def-time; mutable defaults leak state across calls unless replaced with None.","*args packs extra positional args into a tuple; **kwargs packs keyword args into a dict.","Generators yield one value at a time and suspend local state in O(1) memory."]},drawers:{oaPatterns:["Classic Python Interview Question: Trace what `def f(x, acc=[]): acc.append(x); return acc` returns across 3 separate calls (`[1]`, `[1, 2]`, `[1, 2, 3]`).","Note `a, *mid, b = [1, 2, 3, 4]` extended iterable unpacking puts `[2, 3]` into `mid` cleanly!"],underTheHood:["Inspect a function's pre-evaluated default tuple anytime via `fn.__defaults__` — you can literally watch the mutable list grow inside `__defaults__`!"]}},{id:"ch-33",chapterNumber:10,trackId:9,language:"python",title:"Python OOP: Classes, Inheritance, super() & Dunders",subtitle:"class/__init__/self, class vs instance attrs, MRO & super(), @property & __str__/__add__",mentalModel:"Think of `self` as Python making C++'s hidden `this->` pointer completely explicit as Parameter #1, `__init__` as the constructor initializing attributes on that object, and dunder methods (`__add__`, `__str__`) as hooks that let your custom objects work seamlessly with `+`, `len()`, and `print()`!",keyTakeaways:["`__init__(self, ...)` initializes attributes stored on `self` (instance variables). Variables declared directly inside `class:` without `self.` are Class Attributes shared across EVERY instance!","Inheritance uses `class Child(Parent):` and calls `super().__init__(...)` cleanly without hardcoding `Parent` (critical for cooperative multiple inheritance & MRO visible via `Class.mro()`).","Encapsulation & Decorators: single underscore `_attr` is convention-protected; double `__attr` triggers name-mangling (`_Class__attr`); `@property` gives clean getter/setter validation; `@classmethod` receives `cls`; `@staticmethod` receives neither.","Dunder (double-underscore) methods power operator overloading & protocols: `__str__` (`print`/`str`), `__repr__` (debug), `__len__` (`len`), `__eq__` (`==`), `__lt__` (`<` / `sort()`), and `__add__` (`+`)."],conceptSteps:[{title:"1. class, self, __init__ & Class vs Instance Attributes",analogy:'Instance attributes (`self.name`) are a student’s own backpack; Class attributes (`school = "Academy"`) are the shared chalkboard bolted to the classroom wall!',explanation:"In Python, `class Foo:` automatically passes the instance object as the first argument (`self`) to every normal method. Store per-object data on `self.x`. Putting a mutable list like `tags = []` at class level makes EVERY object share the exact same list! Assign immutable counters/constants at class level (`count = 0`), and keep mutable state inside `def __init__(self): self.tags = []`.",snippet:`class Student:
    school = "Academy"                # Class attribute shared by all

    def __init__(self, name, marks):
        self.name = name              # Instance attribute
        self.marks = list(marks)      # Safe fresh list per object

s1 = Student("Asha", [90, 95])
s2 = Student("Ravi", [85])
print(s1.school, s1.name, s2.marks)   # Academy Asha [85]`,symbolBreakdown:[{symbol:"self",meaning:"Explicit reference to the current object instance (like C++ this)"},{symbol:"__init__",meaning:"Initializer executed automatically after object creation"},{symbol:"Class attr",meaning:"Shared on class namespace unless shadowed by self.attr"}],rememberHook:"Put mutable lists inside `self.` in `__init__`; class-level `items = []` is shared across ALL instances!"},{title:"2. Inheritance, super(), Polymorphism & MRO",analogy:"`super()` follows Python’s Method Resolution Order (`C3` linearization) so diamond inheritance calls every parent `__init__` exactly once automatically — no manual `virtual public` needed!",explanation:'Inherit via `class Derived(Base):`, override methods cleanly, and delegate parent initialization using **`super().__init__(...)`** (zero `self` argument passed to `super()`!). Python supports Multiple Inheritance (`class Hybrid(A, B):`) using C3 **MRO** (`Hybrid.mro()`), preventing diamond double-calls. Polymorphism follows **Duck Typing**: "If it has `.area()`, it works," no shared abstract interface strictly required (though `abc.ABC` + `@abstractmethod` enforces it when wanted).',snippet:`class Account:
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
        return f"{super().info()}@{self.rate}%"`,symbolBreakdown:[{symbol:"super().fn()",meaning:"Delegates to next class in Method Resolution Order (MRO)"},{symbol:"Cls.mro()",meaning:"Inspects exact inheritance lookup chain"},{symbol:"Duck Typing",meaning:"Calls methods dynamically based on behavior, not strict base type"}],rememberHook:"Use `super().__init__(...)` without `self`, and override parent methods cleanly with runtime polymorphism!"},{title:"3. @property, @classmethod, @staticmethod & Name Mangling",analogy:"`@property` lets external code read/write `obj.age = -5` like a plain variable while secretly running a validation gatekeeper behind the scenes!",explanation:'Decorators supercharge methods cleanly: **`@property`** turns `obj.balance` into a getter (paired with `@balance.setter` to reject negatives!). **`@classmethod`** takes **`cls`** and serves as an alternative constructor (`Student.from_csv(...)`). **`@staticmethod`** takes neither `self` nor `cls` (helper bundled on class namespace). Leading single underscore `_x` signals "internal/protected", whereas double underscore `__pin` mangles the attribute to `_Class__pin` to prevent accidental subclass clashes.',snippet:`class User:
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
    def guest(cls): return cls(18, "0000")`,symbolBreakdown:[{symbol:"@property",meaning:"Makes a method readable like an attribute (`u.age`)"},{symbol:"@classmethod",meaning:"Factory receiving `cls` instead of `self` (subclass-friendly)"},{symbol:"__pin",meaning:"Name-mangled to `_User__pin` to prevent accidental override"}],rememberHook:"`@property` = validated attribute access; `@classmethod` gets `cls`; `@staticmethod` gets neither!"},{title:"4. Magic / Dunder Methods (__str__, __add__, __lt__, __len__)",analogy:"Instead of writing `v1.add(v2)` or `.show()`, dunder methods teach built-in operators (`+`, `<`, `==`, `len()`, `print()`) how to talk to your custom class!",explanation:'Every Python built-in maps to a double-underscore ("dunder") hook: **`__str__`** formats friendly text for `print(obj)`, **`__repr__`** gives unambiguous developer representation, **`__len__`** powers `len(obj)`, **`__eq__`** powers `==`, **`__lt__`** powers `<` and `sorted()`, and **`__add__`** powers `a + b` (returning a new immutable object rather than mutating `self`).',snippet:`class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __lt__(self, other):
        return (self.x**2 + self.y**2) < (other.x**2 + other.y**2)

    def __str__(self):
        return f"({self.x}, {self.y})"

print(Vector(1, 2) + Vector(3, 4))   # (4, 6)`,symbolBreakdown:[{symbol:"__str__ / __repr__",meaning:"String formatting (`print` vs debug/containers)"},{symbol:"__add__(self, other)",meaning:"Implements `+` operator cleanly returning new object"},{symbol:"__lt__(self, other)",meaning:"Implements `<` and enables `sorted(list_of_objs)`"}],rememberHook:"Compare C++ `operator+` with Python `__add__`, `operator<` with `__lt__`, and `<<` with `__str__`!"}],memoryHooks:[{question:"What is the difference between `self.items = []` in `__init__` vs `items = []` on `class Foo:`?",answer:"`self.items` creates a separate list per object; class-level `items = []` is shared by every instance of `Foo`."},{question:"Compare `@classmethod` vs `@staticmethod`:",answer:"`@classmethod` receives `cls` as first arg (can construct subclass instances cleanly); `@staticmethod` receives no implicit `self`/`cls`."},{question:"How does Python handle C++ operator overloading (`+`, `<`, `==`) and streaming (`<<`)?",answer:"Via dunder methods: `__add__`, `__lt__`, `__eq__`, and `__str__` / `__repr__`."}],predictBeforeRun:{prompt:"What gets printed by this Python OOP snippet with a class-level mutable attribute?",brokenCode:`class Bag:
    items = []
    def add(self, x):
        self.items.append(x)

a, b = Bag(), Bag()
a.add("pen")
print(b.items)`,fixedCode:`def __init__(self):
    self.items = []`,options:["[]","['pen']","AttributeError","None"],correctIndex:1,explanation:'Because `items = []` was defined directly under `class Bag:` instead of inside `__init__` on `self`, `a` and `b` share the exact same list! Calling `a.add("pen")` makes `b.items` equal `["pen"]`.'},visualizerSteps:[{step:1,line:4,caption:'`Savings("Asha", 100, 5)` invokes `super().__init__` -> stores `owner`, `_bal` inside instance `__dict__`, while `school` stays on class.',codeExcerpt:"super().__init__(owner, bal)",cells:[{id:"inst",name:"s1.__dict__",type:"Savings",value:"{owner:'Asha', _bal:100, rate:5}",address:"0xF100",region:"heap",note:"Per-instance dict"},{id:"mro",name:"Savings.mro()",type:"list[type]",value:"[Savings, Account, object]",address:"0xF140",region:"static",note:"Lookup chain"}]},{step:2,line:9,caption:"`v1 + v2` dispatches to `v1.__add__(v2)`, allocating a fresh `Vector(4, 6)` without mutating operands.",codeExcerpt:"Vector(1, 2) + Vector(3, 4) -> (4, 6)",cells:[{id:"v3",name:"v1 + v2",type:"Vector",value:"x=4, y=6",address:"0xF200",region:"heap",note:"Returned by __add__"}]}],parsons:{prompt:"Order the lines to create a `Child` class calling `super().__init__` and overriding `__str__`:",lines:["class Person:","    def __init__(self, name): self.name = name","class Student(Person):","    def __init__(self, name, gpa):","        super().__init__(name); self.gpa = gpa",'    def __str__(self): return f"{self.name}:{self.gpa}"'],correctOrder:[0,1,2,3,4,5],hint:"Define Person -> inherit Student(Person) -> call super().__init__(name) -> implement __str__."},challenge:{title:"Python Lab 10: OOP Shape Hierarchy, @property & Dunder Sorting",prompt:'Build an OOP hierarchy in Python 3:\n1. Base `Shape` with `name` and `@property def name(self):`; raises `ValueError("Empty")` if empty string.\n2. Subclass `Rectangle(Shape)` calling `super().__init__(name)` with `w, h`; implement `area()` (`w * h`), `__add__(other)` returning `Rectangle(f"{self.name}+{other.name}", self.w + other.w, self.h + other.h)`, `__lt__(other)` comparing `area()`, and `__str__` returning `"{name}:{area}"`.\nRead `n` rectangles (`name w h` per line). Print:\n- Line 1: `sorted` rectangles joined by `", "` (ordered by `area()` via `__lt__`)\n- Line 2: sum of the first and last original input rectangles using `rects[0] + rects[-1]` (`__str__`)',starterFiles:{"main.py":`class Shape:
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
`},solutionCode:`class Shape:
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
`,testCases:[{id:"tc-33-1",tier:"basic",label:"3 rectangles sorted by area + __add__ combine first and last",stdin:`3
R1 3 4
R2 2 2
R3 5 2
`,expectedStdout:`R2:4, R3:10, R1:12
R1+R3:48`},{id:"tc-33-2",tier:"edge",label:"Single rectangle (rects[0] + rects[-1] doubles dims -> 4x area)",stdin:`1
Box 4 5
`,expectedStdout:`Box:20
Box+Box:80`},{id:"tc-33-3",tier:"stress",label:"Already sorted + zero width",stdin:`3
Z 0 9
A 2 3
B 4 5
`,expectedStdout:`Z:0, A:6, B:20
Z+B:56`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Python OOP & super() Mistakes",context:"Select ALL buggy lines in this Python OOP script.",lines:["class Base:","    def __init__(self, x): self.x = x","class Sub(Base):","    def __init__(self, x, y):","        super().__init__(self, x)","    def show():","        print(self.x)"],acceptedLines:[4,5],explanation:"Line 5 passes `self` manually to `super().__init__(self, x)` (`super()` already binds `self`, causing `TypeError` — write `super().__init__(x)`); Line 6 omits `self` from `def show(self):` so `self.x` fails (`NameError`/`TypeError`).",fixSnippet:`super().__init__(x)
def show(self):
    print(self.x)`,bugTag:"python-logic"},feynman:{question:"Explain `self`, class vs instance attributes, `super()` + MRO, and how dunder methods (`__str__`, `__add__`, `__lt__`) integrate custom classes with Python syntax.",rubricKeywords:["self","class attribute","super","mro","property","dunder"],sampleChecklist:["self refers to the specific object instance; class attributes are shared across instances.","super() delegates cooperatively along Class.mro() without passing self explicitly.","Dunder hooks map Python operators/builtins (+, <, str, len) directly onto custom methods."]},drawers:{oaPatterns:["Python OOP Interview Classic: Compare `__str__` (human-readable `print`) vs `__repr__` (unambiguous developer string shown inside lists) and `@staticmethod` vs `@classmethod`."],underTheHood:["Every `obj.method(x)` call in Python is literally syntactic sugar for `Class.method(obj, x)` — and `Class.mro()` computes C3 linearization."]}},{id:"ch-34",chapterNumber:11,trackId:9,language:"python",title:"File I/O (TXT/CSV/JSON), Exceptions & Regex (re)",subtitle:"with open() context managers, json/csv parsing, try/except/else/finally, custom errors & re patterns",mentalModel:"Think of `with open(...)` as an automatic door closer (even if an exception crashes mid-read, the file always closes!), `try/except/else/finally` as a 4-stage safety net, and `re` regex as an intelligent find-and-replace wildcard scanner.",keyTakeaways:['Always open files with `with open(path, mode, encoding="utf-8") as f:` — the context manager closes `f` automatically even when an error occurs. File modes: `"r"` read, `"w"` overwrite/truncate, `"a"` append, `"x"` exclusive create.',"`json.loads(text)` / `json.dumps(obj)` converts JSON <-> Python dict/list; `csv.DictReader` reads comma-separated columns cleanly by header name (handling quoted commas!).","Full exception block: `try:` (risky code) -> `except SomeError as e:` (specific before broad `Exception`!) -> `else:` (runs ONLY if zero exceptions!) -> `finally:` (ALWAYS runs cleanup). Subclass `Exception` for custom errors.",'Regex (`import re`): `re.search()` finds first match anywhere, `re.match()` anchors at index 0, `re.findall()` extracts all non-overlapping matches, `re.sub()` replaces matches. Use raw strings `r"..."` (`r"\\d+"`, `r"[A-Za-z_]+"`)!'],conceptSteps:[{title:"1. File Handling with Context Managers (with open), CSV & JSON",analogy:"Calling `f = open(...)` and forgetting `f.close()` leaves OS locks dangling; `with open(...) as f:` acts like a spring-loaded door that shuts automatically on exit.",explanation:'In Python, **`with open("data.txt", "r", encoding="utf-8") as f:`** handles `__enter__` and `__exit__` so files never leak. Never write `.split(",")` blindly on real CSV files — `"Smith, John",95` breaks naive splits! Use `csv.reader` or `csv.DictReader`. For structured API payloads and configs, **`json.loads(s)`** parses JSON strings into dicts/lists and **`json.dumps(obj)`** serializes back cleanly.',snippet:`import json, csv, io

# Context manager file write + read:
# with open("notes.txt", "w", encoding="utf-8") as f:
#     f.write("Hello\\n")

raw_json = '{"name": "Asha", "scores": [90, 95]}'
data = json.loads(raw_json)
print(data["name"], sum(data["scores"])) # Asha 185

reader = csv.DictReader(io.StringIO('name,score\\n"Ali, K",92\\n'))
print(next(reader)["name"])           # Ali, K (commas inside quotes safe!)`,symbolBreakdown:[{symbol:"with open(...) as f:",meaning:"Auto-closes file even if exception interrupts block"},{symbol:'"r" / "w" / "a"',meaning:"Read, Write (truncates existing!), Append at end"},{symbol:"json.loads / dumps",meaning:"JSON text <-> Python dict/list serialization"}],rememberHook:"Use `with open(...)` so files auto-close, `csv` for quoted CSV rows, and `json.loads()` for JSON!"},{title:"2. Exceptions: try / except / else / finally & Custom Exceptions",analogy:"`try` attempts the stunt, `except` catches the fall, `else` celebrates if you landed cleanly without falling, and `finally` turns off the stadium lights either way!",explanation:"Catch **specific exceptions first** (`ValueError`, `ZeroDivisionError`, `KeyError`) before general `except Exception as e:` — never swallow bugs with bare `except:`. Remember the **`else:`** branch executes ONLY when `try:` raises nothing (keeping noisy logic out of `try`), while **`finally:`** ALWAYS runs even on `return` or re-raised errors. Define domain errors via `class InvalidAgeError(Exception): pass` and trigger with `raise`.",snippet:`class ValidationError(Exception):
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
        pass                          # Always executes cleanup`,symbolBreakdown:[{symbol:"else:",meaning:"Runs ONLY if try completed without raising any exception"},{symbol:"finally:",meaning:"Runs unconditionally for guaranteed cleanup"},{symbol:"raise CustomErr()",meaning:"Throws an exception object up the call stack"}],rememberHook:"`except` runs on error; `else` runs ONLY on success; `finally` ALWAYS runs!"},{title:"3. Regular Expressions (re): Raw Strings, Quantifiers & Extraction",analogy:'Regex is a compact pattern language: `r"\\d{4}-\\d{2}"` scans messy paragraphs to pull out dates, emails, or roll numbers in one line.',explanation:'Always prefix patterns with **`r"..."` (raw string)** so backslashes aren\'t eaten by Python string escapes. Core tokens: `\\d` (digit), `\\w` (word char `[A-Za-z0-9_]`), `\\s` (whitespace), `.` (any non-newline char), `^`/`$` (start/end), `*` (0+), `+` (1+), `?` (0 or 1, or non-greedy `*?`), `[...]` character class, `(...)` capturing groups. Functions: `re.search` (first anywhere), `re.match` (must start at index 0), `re.findall` (all matches / group captures), `re.sub` (search-and-replace).',snippet:`import re

log = "User u104 scored 92, u209 scored 88."
ids = re.findall(r"u(\\d+)", log)     # Group capture -> ['104', '209']
m = re.search(r"u\\d+", log)          # Match object -> m.group(0) == 'u104'
masked = re.sub(r"\\d+", "#", log)    # 'User u# scored #, u# scored #.'
print(ids, m.group(0))`,symbolBreakdown:[{symbol:'r"\\d+\\w*"',meaning:"Raw regex string avoiding double backslash headaches"},{symbol:"search vs match",meaning:"search() scans anywhere; match() only checks index 0!"},{symbol:"findall / sub",meaning:"Extracts all matches/groups vs replaces matches"}],rememberHook:"`re.match()` checks ONLY the start of the string — use `re.search()` to find anywhere, and wrap capturing `(...)` carefully!"}],memoryHooks:[{question:"When does the `else:` block in `try / except / else / finally` execute?",answer:"Only when the `try:` block completes with ZERO exceptions."},{question:'Why should regex patterns always use raw strings (`r"\\d+"`)?',answer:"Without `r`, Python interprets `\\n` or `\\b` (word boundary!) as ASCII control characters before `re` ever sees them."},{question:"Difference between `re.match()` and `re.search()`?",answer:"`re.match()` matches ONLY starting at position 0 of the string; `re.search()` scans anywhere in the string."}],predictBeforeRun:{prompt:"What does this `try / except / else / finally` function return when called with `safe_div(10, 2)` vs `safe_div(10, 0)`?",brokenCode:`def safe_div(a, b):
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

print(safe_div(10, 2), safe_div(10, 0))`,fixedCode:"OK:5-F E-F",options:["OK:5-E-F E-F","OK:5-F E-F","OK:5 E","OK:5-F OK:0-F"],correctIndex:1,explanation:"When `10 // 2` succeeds, `except` skips, `else` appends `OK:5`, and `finally` appends `F` (`OK:5-F`). When dividing by `0`, `except` catches and appends `E`, `else` skips, and `finally` appends `F` (`E-F`)."},visualizerSteps:[{step:1,line:5,caption:"4-Branch Exception Flow: success takes `try -> else -> finally`; exception takes `try -> except -> finally` (and `with` guarantees `__exit__` runs).",codeExcerpt:"try -> (except | else) -> finally",cells:[{id:"ok",name:"Success path",type:"flow",value:"try -> else -> finally",address:"0xG100",region:"stack"},{id:"err",name:"Error path",type:"flow",value:"try -> except -> finally",address:"0xG140",region:"ub"}]},{step:2,line:10,caption:'Regex Group Extraction: `re.findall(r"u(\\d+)", text)` returns captured group digits directly instead of the full `"u104"` prefix.',codeExcerpt:'re.findall(r"u(\\d+)", log) -> ["104", "209"]',cells:[{id:"rx",name:"captures",type:"list[str]",value:"['104', '209']",address:"0xG200",region:"heap",note:"Capturing group (\\d+)"}]}],parsons:{prompt:"Order the lines to safely parse JSON inside a `try/except/else/finally` block and extract digits via `re`:",lines:["import json, re","try:","    obj = json.loads(raw)","except json.JSONDecodeError:",'    print("INVALID_JSON")',"else:",'    print(re.findall(r"\\d+", obj["msg"]))'],correctOrder:[0,1,2,3,4,5,6],hint:"imports -> try json.loads -> except JSONDecodeError -> else regex extract."},challenge:{title:"Python Lab 11: JSON + Custom Exception + Regex Log Sanitizer",prompt:'Read one JSON string from Line 1 and an integer minimum length `min_len` from Line 2 (inside `try/except/else/finally`).\n- Attempt `data = json.loads(raw)`.\n  - If invalid JSON (`json.JSONDecodeError`), print `"JSON_ERR"`.\n  - In `else:`, inspect `text = data.get("msg", "")`. Raise a custom **`TooShortError(Exception)`** if `len(text) < min_len` (catch it and print `"TOO_SHORT"`).\n  - Otherwise extract all email usernames matching `r"([A-Za-z0-9_]+)@"` via `re.findall`, mask all phone/digit sequences with `re.sub(r"\\d+", "#", text)`, and print users comma-joined (or `"none"`) + the masked text on the next line.\n- Always append `"DONE"` via `finally:` on the very last line!',starterFiles:{"main.py":`import json, re

raw = input()
min_len = int(input())

class TooShortError(Exception):
    pass

# TODO: try json.loads(raw) -> else check TooShortError & regex extract/mask -> finally print DONE
`},solutionCode:`import json, re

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
`,testCases:[{id:"tc-34-1",tier:"basic",label:"Valid JSON -> extracts emails + masks digits + DONE",stdin:`{"msg": "Mail alice_1@demo.dev pin 4092 and bob@x.io"}
5
`,expectedStdout:`alice_1,bob
Mail alice_#@demo.dev pin # and bob@x.io
DONE`},{id:"tc-34-2",tier:"edge",label:"Broken JSON -> JSON_ERR + DONE",stdin:`{bad json
3
`,expectedStdout:`JSON_ERR
DONE`},{id:"tc-34-3",tier:"stress",label:"Custom TooShortError raised + caught + finally DONE",stdin:`{"msg": "hi"}
10
`,expectedStdout:`TOO_SHORT
DONE`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot File I/O, Exception Order & Regex Bugs",context:"Select ALL buggy lines in this snippet.",lines:["import re","try:",'    val = int("abc")',"except Exception:",'    print("General")',"except ValueError:",'    print("Specific")','found = re.match(r"\\d+", "id=42")'],acceptedLines:[3,5,7],explanation:'Line 4 puts broad `except Exception:` BEFORE specific `except ValueError:` (Line 6 becomes unreachable dead handler — reverse the order!); Line 8 uses `re.match()` instead of `re.search()` on `"id=42"`, returning `None` because `"42"` is not at index 0.',fixSnippet:`except ValueError:
    print("Specific")
except Exception:
    print("General")
found = re.search(r"\\d+", "id=42")`,bugTag:"python-logic"},feynman:{question:"Explain why `with open(...)` is preferred over manual `.close()`, the exact control flow of `try / except / else / finally`, and `re.match` vs `re.search`.",rubricKeywords:["context manager","else","finally","raw string","match","search"],sampleChecklist:["with open() closes the file automatically via __exit__ even when exceptions happen.","else executes only on zero exceptions; finally executes unconditionally.","re.match anchors at index 0; re.search finds the first match anywhere."]},drawers:{oaPatterns:['Interview Classic: Why is `csv.reader` required instead of `line.split(",")`? Quoted fields like `"1,200",Academy` split wrong on raw commas!','Regex Trap: Non-greedy `*?` vs greedy `*` (`r"<.*?>"` matches `"<a>"` in `"<a><b>"`, whereas `r"<.*>"` swallows the entire string!).'],underTheHood:["Under the hood, every `with expr as var:` statement runs `var = expr.__enter__()` on entry and wraps the body in `try ... finally: expr.__exit__(...)`."]}},{id:"ch-35",chapterNumber:12,trackId:9,language:"python",title:"Python Stdlib & DSA Toolkit (collections, heapq, bisect, DP)",subtitle:"Counter, defaultdict, deque O(1), heapq min/max heaps, bisect_left, itertools & lru_cache",mentalModel:"Think of Python's Standard Library as pre-built racing parts for coding interviews: `deque` gives C++ `std::deque` O(1) ends, `heapq` turns any list into a priority queue, `bisect` binary-searches in 1 line, and `@lru_cache` adds memoization to any recursive DP function with a single decorator!",keyTakeaways:["`collections.Counter(seq)` counts frequencies in `O(n)` and exposes `.most_common(k)`. `collections.defaultdict(list)` auto-initializes missing adjacency lists or buckets cleanly with zero `KeyError` checks.","`collections.deque` gives `O(1)` `append`, `appendleft`, `pop`, and `popleft` — NEVER use `list.pop(0)` (`O(n)`) for BFS queues!","`heapq` implements a **Min-Heap** in-place on a Python `list` (`heappush`, `heappop`, `heapify` in `O(n)`). For a Max-Heap, push `-x` and negate back on pop!","`bisect.bisect_left(arr, target)` = C++ `lower_bound`; `bisect_right` = `upper_bound`. `itertools` gives lazy `combinations`, `permutations`, `accumulate`, and `@functools.lru_cache(maxsize=None)` turns exponential recursion into `O(n)` DP."],conceptSteps:[{title:"1. collections: Counter, defaultdict & O(1) deque",analogy:"`list.pop(0)` shifts every person in line one seat left (`O(n)`); `deque.popleft()` just steps the front pointer forward in `O(1)`!",explanation:"Three interview superpowers live inside `collections`: **`Counter(items)`** tallies counts and breaks ties in `.most_common(k)` by first appearance; **`defaultdict(list)`** creates missing graph adjacency lists or group-by buckets without `if k not in d:`; **`deque`** acts as both a stack and double-ended queue with `O(1)` `appendleft()`/`popleft()` for BFS and Sliding Windows.",snippet:`from collections import Counter, defaultdict, deque

freq = Counter("abracadabra")
print(freq.most_common(2))            # [('a', 5), ('b', 2)]

graph = defaultdict(list)
for u, v in [(0, 1), (0, 2), (1, 3)]:
    graph[u].append(v)                # Zero KeyError on fresh keys!

q = deque([10, 20])
q.appendleft(5); print(q.popleft())   # 5 in O(1)`,symbolBreakdown:[{symbol:"Counter.most_common(k)",meaning:"Top-k frequent items sorted descending"},{symbol:"defaultdict(list)",meaning:"Auto-constructs empty [] on missing key access"},{symbol:"deque.popleft()",meaning:"O(1) front removal (vs O(n) for list.pop(0))"}],rememberHook:"Always use `deque` for BFS queues (`popleft()`), `Counter` for tallies, and `defaultdict(list)` for graphs!"},{title:"2. Priority Queues with heapq (Min-Heap & Negated Max-Heap)",analogy:"`heapq` isn’t a separate class — it’s a set of functions that keeps a normal Python `list` arranged as an implicit binary heap (`h[0]` is always the smallest!).",explanation:"`heapq.heapify(arr)` turns a list into a Min-Heap in `O(n)` linear time! Push with `heapq.heappush(h, val)` (`O(log n)`) and extract min with `heapq.heappop(h)`. Python has no built-in Max-Heap class, so negate numeric priorities (`heappush(h, -x)` and `-heappop(h)`) or push tuples `(priority, tie_breaker, item)`. Also check `heapq.nlargest(k, arr)` and `nsmallest(k, arr)`.",snippet:`import heapq

nums = [40, 10, 30, 20]
heapq.heapify(nums)                   # O(n) in-place min-heap
print(heapq.heappop(nums))            # 10

max_h = []
for x in [40, 10, 30]:
    heapq.heappush(max_h, -x)         # Negate for max-heap
print(-heapq.heappop(max_h))          # 40`,symbolBreakdown:[{symbol:"heapify(list)",meaning:"Builds min-heap in O(n) time in-place"},{symbol:"heappush / heappop",meaning:"O(log n) insert and extract minimum (h[0])"},{symbol:"-x trick",meaning:"Standard Python idiom for Max-Heap priority"}],rememberHook:"`heapq` is ALWAYS a Min-Heap — push `-x` and negate back on pop for a Max-Heap!"},{title:"3. Binary Search (bisect), itertools & @lru_cache DP Memoization",analogy:"`@lru_cache(maxsize=None)` is like slapping a sticky-note cache onto any pure recursive function — identical `(args)` never recompute twice!",explanation:"**`bisect.bisect_left(a, x)`** finds the first index `>= x` (C++ `lower_bound`); **`bisect_right(a, x)`** finds first `> x` (`upper_bound`) in `O(log n)`. **`itertools`** offers C-speed lazy generators: `permutations`, `combinations`, `product`, and `accumulate` (prefix sums). And **`@functools.lru_cache(maxsize=None)`** automatically caches pure recursive calls for top-down Dynamic Programming (remember `sys.setrecursionlimit(10**6)` for deep trees!).",snippet:`from bisect import bisect_left, bisect_right
from itertools import accumulate, combinations
from functools import lru_cache

arr = [10, 20, 20, 30]
print(bisect_left(arr, 20), bisect_right(arr, 20)) # 1 3
print(list(accumulate([1, 2, 3, 4])))              # [1, 3, 6, 10]
print(list(combinations("ABC", 2)))                # [('A','B'),('A','C'),('B','C')]

@lru_cache(maxsize=None)
def ways(n):
    return 1 if n <= 1 else ways(n - 1) + ways(n - 2)`,symbolBreakdown:[{symbol:"bisect_left(a, x)",meaning:"First index where x can be inserted keeping order (lower_bound)"},{symbol:"accumulate(seq)",meaning:"Lazy prefix-sum iterator (like C++ std::partial_sum)"},{symbol:"@lru_cache(None)",meaning:"Instant top-down DP memoization decorator"}],rememberHook:"`bisect_left` = lower_bound; `accumulate` = prefix sum; `@lru_cache(None)` = 1-line DP memoization!"}],memoryHooks:[{question:"Why should BFS in Python always use `collections.deque.popleft()` instead of `list.pop(0)`?",answer:"`list.pop(0)` shifts all remaining elements (`O(n)`), turning an `O(V+E)` BFS into `O(V^2)`; `deque.popleft()` is `O(1)`."},{question:"What is the time complexity of `heapq.heapify(arr)` vs `heapq.heappush`?",answer:"`heapify` builds the heap in `O(n)`; each `heappush`/`heappop` takes `O(log n)`."},{question:"Compare `bisect_left([10, 20, 20, 30], 20)` vs `bisect_right([10, 20, 20, 30], 20)`:",answer:"`bisect_left` returns `1` (first `20`); `bisect_right` returns `3` (one past the last `20`)."}],predictBeforeRun:{prompt:"What does this `heapq` + `bisect` + `Counter` snippet print?",brokenCode:`import heapq
from bisect import bisect_left
from collections import Counter

h = [9, 3, 7, 1]
heapq.heapify(h)
arr = [10, 20, 20, 30]
print(heapq.heappop(h), bisect_left(arr, 20), Counter("mississippi").most_common(1)[0])`,fixedCode:"1 1 ('i', 4)",options:["1 2 ('i', 4)","1 1 ('i', 4)","9 1 ('s', 4)","1 1 ('m', 1)"],correctIndex:1,explanation:'`heapify` puts minimum `1` at root; `bisect_left(arr, 20)` finds the first `20` at index `1`; `"i"` and `"s"` both appear `4` times, and `Counter` breaks ties cleanly by order first encountered in `"mississippi"` (`"i"` comes before `"s"` -> `("i", 4)`).'},visualizerSteps:[{step:1,line:5,caption:"Binary Heap Array `[1, 3, 7, 9]`: `heappop` swaps `1` with last leaf `9` and sifts down in `O(log n)` steps.",codeExcerpt:"heapify([9, 3, 7, 1]) -> heappop -> 1",cells:[{id:"hp",name:"min-heap list",type:"list[int]",value:"[3, 9, 7] (min=3)",address:"0xH100",region:"heap",note:"Parent h[i] <= h[2i+1], h[2i+2]"},{id:"bs",name:"bisect_left",type:"int",value:"idx 1 (first >= 20)",address:"0xH140",region:"stack",note:"Binary search O(log n)"}]},{step:2,line:8,caption:"`@lru_cache(maxsize=None)` caches `(n)` in a C-level hash dict inside the wrapper so overlapping recursion branches execute in `O(1)`.",codeExcerpt:"ways(n) memo dict",cells:[{id:"dp",name:"cache dict",type:"dict[int, int]",value:"{0:1, 1:1, 2:2, 3:3, ...}",address:"0xH200",region:"heap",note:"cache_info() tracks hits"}]}],parsons:{prompt:"Order the lines to return the K largest items using `heapq` and memoize climbing stairs with `@lru_cache`:",lines:["import heapq","from functools import lru_cache","@lru_cache(maxsize=None)","def climb(n): return 1 if n <= 1 else climb(n - 1) + climb(n - 2)","print(heapq.nlargest(2, [4, 9, 2, 7]), climb(5))"],correctOrder:[0,1,2,3,4],hint:"Import heapq & lru_cache -> decorate climb(n) -> print nlargest & climb."},challenge:{title:"Python Lab 12: Top-K Frequent, Lower-Bound Bisect & Cached Stash Paths",prompt:"Using Python's standard library (`Counter`, `heapq`, `bisect_left`, `@lru_cache(maxsize=None)`):\nRead:\n- Line 1: space-separated integers `nums`\n- Line 2: integer `k` (`1 <= k <= distinct count`) and integer `target`\n- Line 3: integer `stairs` (`0 <= stairs <= 35`)\nCompute & print:\n- Line 1: top `k` most frequent numbers in `nums`, breaking frequency ties by **smaller number first** using a `heapq` key `(-count, value)` (`list[int]`)\n- Line 2: `bisect_left(sorted_unique_nums, target)` and `bisect_right(sorted_unique_nums, target)` (space-separated)\n- Line 3: number of ways to climb `stairs` steps taking `1`, `2`, or `3` steps at a time (`ways(0) = 1`) using `@lru_cache(maxsize=None)`",starterFiles:{"main.py":`import heapq
from bisect import bisect_left, bisect_right
from collections import Counter
from functools import lru_cache

nums = list(map(int, input().split()))
k, target = map(int, input().split())
stairs = int(input())

# TODO: 1) Counter + heapq with (-count, val) -> top k
# TODO: 2) bisect_left & bisect_right on sorted(set(nums))
# TODO: 3) @lru_cache Tribonacci stairs ways(0)=1, step 1/2/3
`},solutionCode:`import heapq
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
`,testCases:[{id:"tc-35-1",tier:"basic",label:"Tie-break smaller value + bisect + stairs=4 (7 ways)",stdin:`5 3 5 3 2 2 8
2 4
4
`,expectedStdout:`[2, 3]
2 2
7`},{id:"tc-35-2",tier:"edge",label:"Exact match bisect_left vs bisect_right + stairs=0 (1 way)",stdin:`10 20 30
1 20
0
`,expectedStdout:`[10]
1 2
1`},{id:"tc-35-3",tier:"stress",label:"Deep memoized stairs=30 (no exponential timeout!)",stdin:`7 7 1 1 1 9
2 100
30
`,expectedStdout:`[1, 7]
3 3
53798080`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Stdlib & DSA Toolkit Bugs",context:"Select ALL buggy lines in this interview script.",lines:["import heapq","from bisect import bisect_left","h = [5, 1, 8]","top = heapq.heappop(h)","idx = bisect_left([30, 10, 20], 20)","from collections import deque"],acceptedLines:[3,4],explanation:"Line 4 calls `heappop(h)` BEFORE `heapq.heapify(h)` (so `5` pops instead of `1` — `h` wasn't a heap yet!); Line 5 calls `bisect_left` on an UNSORTED list `[30, 10, 20]` (binary search requires sorted ascending input!).",fixSnippet:`heapq.heapify(h)
top = heapq.heappop(h)
idx = bisect_left(sorted([30, 10, 20]), 20)`,bugTag:"python-logic"},feynman:{question:"Explain when to use `deque` vs `list`, how `heapq` handles Max-Heaps, what `bisect_left` returns, and how `@lru_cache` prevents TLE on recursion.",rubricKeywords:["deque","popleft","heapify","negate","bisect_left","memoization"],sampleChecklist:["deque provides O(1) appendleft/popleft for BFS/sliding windows whereas list.pop(0) is O(n).","heapq is a min-heap (O(n) heapify); negate priorities (-x) to simulate a max-heap.","bisect_left returns first sorted insertion index >= target; @lru_cache caches subproblem results."]},drawers:{oaPatterns:["LeetCode / OA Trap: Remember `bisect_left(arr, target)` returns `len(arr)` when `target` is larger than EVERY element — always check `if idx < len(arr) and arr[idx] == target:`!","When pushing `(dist, node)` or `(dist, obj)` tuples into `heapq`, if two tuples tie on `dist` and `obj` isn't comparable (`TypeError: < not supported`), include a counter tie-breaker `(dist, uid, obj)`!"],underTheHood:["CPython `collections.deque` is implemented as a doubly linked list of fixed-size 64-pointer C blocks (`O(1)` at both ends, fast cache locality!)."]}}],n=[{id:"ch-52",chapterNumber:24,trackId:14,language:"python",title:"Python Mastery: Decorators (@wraps), Iterators & Context Managers",subtitle:"3-layer decorators, functools.wraps, __iter__/__next__, yield from & __enter__/__exit__",mentalModel:"Think of a **Decorator** as wrapping a gift box without erasing its shipping label (`@functools.wraps`), an **Iterator** as a vending machine handing one item per `next()` until `StopIteration` rings empty, and a **Context Manager** (`__enter__`/`__exit__`) as an automatic safety harness that unlocks/closes resources even mid-crash!",keyTakeaways:['Write clean decorators with `def deco(fn): @functools.wraps(fn) def wrapper(*a, **kw): ... return wrapper`. Without **`@wraps(fn)`**, `fn.__name__`, `fn.__doc__`, and stack traces are overwritten with `"wrapper"`!',"A **Parameterized Decorator** like `@cap_calls(3)` adds ONE outer factory layer (`def cap_calls(limit): def deco(fn): def wrapper(*a, **kw): ...`) returning a decorator.","**Iterable vs Iterator**: An **Iterable** implements `__iter__()` returning an **Iterator** (which implements BOTH `__iter__() -> self` and `__next__()`, raising `StopIteration` when exhausted). `yield from sub_iter` delegates cleanly to nested iterables.","Custom Context Managers implement `__enter__(self)` and `__exit__(self, exc_type, exc_val, tb)` (or `@contextlib.contextmanager` with `try / yield / finally`). Returning **`True`** from `__exit__` **suppresses** the raised exception!"],conceptSteps:[{title:"1. Custom Decorators, @functools.wraps & 3-Layer Parameterized Decorators",analogy:"`@deco` is pure syntactic sugar for `fn = deco(fn)`. Add arguments `@limit_calls(3)` and Python first calls `limit_calls(3)` to obtain a decorator `deco`, THEN calls `deco(fn)`!",explanation:"Always attach **`@functools.wraps(fn)`** inside `wrapper` so metadata (`__name__`, `__doc__`, `__wrapped__`) survives wrapping intact (critical for unit tests, FastAPI routes, and `inspect.signature`). In a **3-layer parameterized decorator**, the outer factory captures configuration (`limit`, `retries`), the middle function takes `fn`, and the inner `wrapper(*args, **kwargs)` enforces behavior per call.",snippet:`from functools import wraps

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

print(greet("Asha"), "| __name__ =", greet.__name__)`,symbolBreakdown:[{symbol:"@wraps(fn)",meaning:"Copies __name__, __doc__, and sets __wrapped__ = fn cleanly"},{symbol:"3-layer decorator",meaning:"Required whenever @deco(...) accepts arguments"},{symbol:"wrapper(*a, **kw)",meaning:"Preserves full positional & keyword signatures seamlessly"}],rememberHook:"No args (`@deco`) = **2 functions**; With args (`@deco(k)`) = **3 nested functions** + `@wraps(fn)`!"},{title:"2. Iterator Protocol (__iter__ / __next__), StopIteration & yield from",analogy:"A `list` is a full bookshelf (**Iterable**); an **Iterator** is your bookmark keeping state (`pos`) and handing back one page per `next()` until `StopIteration`!",explanation:"Every Python `for x in obj:` loop calls `it = iter(obj)` (`obj.__iter__()`) once, then calls `next(it)` (`it.__next__()`) repeatedly until `StopIteration` stops the loop silently. Notice calling `iter(it)` on an Iterator MUST return `self` so iterators work in both `for` loops and `next()`! Inside generators, **`yield from nested_iter`** flattens nested streams cleanly without manual loops.",snippet:`class Countdown:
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

print(list(Countdown(3)))  # [3, 2, 1]`,symbolBreakdown:[{symbol:"__iter__(self)",meaning:"Returns an iterator object (usually self on custom iterators)"},{symbol:"__next__(self)",meaning:"Returns next item OR raises StopIteration when exhausted"},{symbol:"yield from sub",meaning:"Delegates generator yield/send cleanly into nested sub-iterable"}],rememberHook:"Every Iterator IS an Iterable (`__iter__` returns `self`), NOT every Iterable is an Iterator (`list` has no `__next__`)!"},{title:"3. Class-Based Context Managers (__enter__ & __exit__ Return Rules)",analogy:"When an exception blows up inside a `with` block, Python hands the blast report `(exc_type, exc_val, tb)` directly to `__exit__` BEFORE deciding whether to crash the caller!",explanation:"When running `with Manager() as handle:`, Python calls `handle = mgr.__enter__()`. When leaving the `with` block (normally OR via exception/return!), Python guarantees running `mgr.__exit__(exc_type, exc_val, tb)`. If no exception occurred, all 3 parameters are `None`. If an exception DID occur: returning `False`/`None` propagates the crash cleanly after cleanup, whereas returning **`True`** swallows/suppresses the exception!",snippet:`class SuppressZeroDiv:
    def __enter__(self):
        return self
    def __exit__(self, exc_type, exc_val, tb):
        if exc_type is ZeroDivisionError:
            print("Suppressed safely:", exc_val)
            return True   # Swallows ONLY ZeroDivisionError!
        return False      # Re-raises any other unexpected exception

with SuppressZeroDiv():
    _ = 10 / 0
print("Program continues cleanly!")`,symbolBreakdown:[{symbol:"__enter__(self)",meaning:"Setup hook whose return value binds to `as var`"},{symbol:"__exit__(..., tb)",meaning:"Teardown guaranteed on normal exit AND exceptions"},{symbol:"return True in __exit__",meaning:"Suppresses the raised exception (return False to propagate!)"}],rememberHook:"Returning `True` from `__exit__` swallows exceptions; returning `False`/`None` cleans up then lets them bubble!"},{title:"4. Quick Context Managers via @contextlib.contextmanager",analogy:"Instead of writing a full 2-method class, `@contextmanager` lets one generator function pause at `yield`: everything **before `yield`** is `__enter__`, everything **after `yield`** is `__exit__`!",explanation:"For 90% of resource managers (timers, temporary files, DB locks), decorate a generator with `@contextlib.contextmanager`. CRITICAL TRAP: always wrap `yield` inside `try: yield res finally: cleanup()`! Without `try/finally`, an exception thrown inside the caller's `with` body aborts at `yield`, skipping your cleanup lines after `yield`!",snippet:`from contextlib import contextmanager

@contextmanager
def open_section(label):
    print("START", label)
    try:
        yield label.upper()
    finally:
        print("CLEANUP", label)

with open_section("db") as tag:
    print("INSIDE", tag)`,symbolBreakdown:[{symbol:"@contextmanager",meaning:"Turns a try/yield/finally generator into a full with-statement manager"},{symbol:"try / yield / finally",meaning:"Ensures cleanup runs even when caller code raises inside with-block"}],rememberHook:"Inside `@contextmanager`, NEVER omit `try: ... yield ... finally:` — otherwise crashes skip teardown!"}],memoryHooks:[{question:"What breaks if a decorator omits `@functools.wraps(fn)`?",answer:'`fn.__name__`, `__doc__`, and inspection tools falsely see `"wrapper"` instead of the original function.'},{question:"What happens when `__exit__` returns `True` vs `False` on exception?",answer:"`True` suppresses the exception cleanly; `False` (or returning `None`) lets the exception propagate after cleanup."},{question:"How does Python know a `for` loop is finished without checking `len()`?",answer:"`next(it)` raises built-in `StopIteration`, which `for` catches silently to exit."}],predictBeforeRun:{prompt:"What does `double.__name__` print if `@my_deco` does NOT use `@functools.wraps(fn)`?",brokenCode:`def my_deco(fn):
    def wrapper(*args, **kwargs):
        return fn(*args, **kwargs)
    return wrapper

@my_deco
def double(x):
    return x * 2

print(double.__name__)`,fixedCode:'Use @wraps(fn) above def wrapper to keep "double".',options:["double","wrapper","my_deco","AttributeError"],correctIndex:1,explanation:'Because `double = my_deco(double)` replaces `double` with the returned `wrapper` object, omitting `@functools.wraps(fn)` overwrites `__name__` to `"wrapper"`!'},visualizerSteps:[{step:1,line:4,caption:"`@cap_calls(2)` builds Layer 1 (`limit=2`), receives `fn=double_positive` in Layer 2, and copies metadata onto `wrapper` via `@wraps`.",codeExcerpt:'@wraps(fn) -> wrapper.__name__ == "double_positive"',cells:[{id:"wr",name:"__wrapped__",type:"function",value:"double_positive",address:"0xK100",region:"heap",note:"Metadata preserved"}]},{step:2,line:8,caption:"Inside `with SafeCollector(errors):`, `ValueError` triggers `__exit__` which records error message and returns `True` to suppress cleanly.",codeExcerpt:"if exc_type is ValueError: return True",cells:[{id:"ex",name:"__exit__ return",type:"bool",value:"True (Suppressed)",address:"0xK140",region:"stack",note:"Loop continues safely"}]}],parsons:{prompt:"Order the lines of a clean 3-layer parameterized decorator preserving metadata:",lines:["def cap_calls(limit):","    def decorator(fn):","        calls = 0","        @wraps(fn)","        def wrapper(*args, **kwargs):",'            nonlocal calls; calls += 1; return "LIMIT_EXCEEDED" if calls > limit else fn(*args, **kwargs)',"        return wrapper","    return decorator"],correctOrder:[0,1,2,3,4,5,6,7],hint:"Factory(limit) -> decorator(fn) -> counter state -> @wraps(fn) -> wrapper(*a, **kw) -> nonlocal update -> return wrapper -> return decorator."},challenge:{title:"Python Mastery Lab 1: @wraps Parameterized Decorator, Iterator & Context Manager",prompt:'Implement cleanly:\n1. `@cap_calls(limit)`: 3-layer parameterized decorator using `@functools.wraps(fn)` tracking calls to `fn`; for call `# <= limit`, execute `fn(*args, **kwargs)`; for call `# > limit`, return `"LIMIT_EXCEEDED"` without calling `fn`.\n2. `class SafeCollector`: context manager taking `errors: list[str]`; `__exit__` suppresses ONLY `ValueError` (appending `str(exc_val)` to `errors` and returning `True`), letting other errors propagate.\n3. `class StepRange`: custom Iterator (`__iter__`, `__next__`) yielding integers from `start` up to `< stop` by `step` (`StopIteration` when done).\n4. Decorate `double_positive(x)` with `@cap_calls(limit)`: raise `ValueError("non-positive")` if `x <= 0`, else return `f"VAL:{x * 2}"`.\nRead Line 1: `limit`, Line 2: `n`, next `n` lines: ints `v`.\nPrint:\n- `name=<double_positive.__name__>`\n- `iter=<comma-joined values from StepRange(1, limit + 4, 2)>`\n- Run each `v` inside `with SafeCollector(errors): print(double_positive(v))`\n- Final line: `errors=<count>:<comma-joined errors or NONE>`',starterFiles:{"main.py":`from functools import wraps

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
`},solutionCode:`from functools import wraps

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
`,testCases:[{id:"tc-52-1",tier:"basic",label:"@wraps name kept, StepRange, ValueError suppression & cap limit=3",stdin:`3
4
5
-2
7
9
`,expectedStdout:`name=double_positive
iter=1,3,5
VAL:10
VAL:14
LIMIT_EXCEEDED
errors=1:non-positive`},{id:"tc-52-2",tier:"edge",label:"Zero errors recorded -> errors=0:NONE",stdin:`2
2
3
4
`,expectedStdout:`name=double_positive
iter=1,3,5
VAL:6
VAL:8
errors=0:NONE`},{id:"tc-52-3",tier:"stress",label:"Limit=0 immediately returns LIMIT_EXCEEDED without raising ValueError on <= 0",stdin:`0
2
-1
10
`,expectedStdout:`name=double_positive
iter=1,3
LIMIT_EXCEEDED
LIMIT_EXCEEDED
errors=0:NONE`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Decorator, Context Manager & Iterator Bugs",context:"Select ALL buggy lines below.",lines:["from contextlib import contextmanager","@contextmanager","def lock_guard(res):","    acquire(res)","    yield res","    release(res)  # skipped if caller raises inside with-block!","def deco(fn): return lambda *a, **kw: fn(*a, **kw)  # loses __name__"],acceptedLines:[4,5,6],explanation:'Lines 5–6 inside `@contextmanager` omit `try: yield res finally: release(res)` — any exception inside the `with` body causes `release(res)` to be completely skipped! Line 7 returns a bare lambda without `@functools.wraps(fn)`, overwriting `fn.__name__` with `"<lambda>"`.',fixSnippet:`    try: yield res
    finally: release(res)`,bugTag:"python-logic"},feynman:{question:"Explain how `@functools.wraps` protects decorated functions, the Iterator protocol (`__iter__`/`__next__`), and how `__exit__` decides whether to suppress exceptions.",rubricKeywords:["wraps","wrapper","iter","next","stopiteration","exit"],sampleChecklist:["@wraps(fn) copies __name__, __doc__, and sets __wrapped__ onto the decorator wrapper.","Iterators implement __iter__ -> self and __next__ raising StopIteration on exhaustion.","Returning True from __exit__(exc_type, exc_val, tb) suppresses the exception; False propagates it."]},drawers:{oaPatterns:["Note `functools.wraps` attaches `fn.__wrapped__`, letting debuggers & `inspect.unwrap(fn)` inspect the original undecorated function!"],underTheHood:["Every `for x in seq:` loop creates a brand new iterator from `seq.__iter__()`, whereas calling `next()` directly on a generator advances the *single* iterator instance."]}},{id:"ch-53",chapterNumber:25,trackId:14,language:"python",title:"Modern Python: dataclasses, __slots__, typing/Protocol, := & match/case",subtitle:"field(default_factory), frozen=True, __slots__ memory win, Protocol duck typing & structural match",mentalModel:"Think of **`@dataclass`** as eliminating class boilerplate (`__init__`, `__repr__`, `__eq__`), **`__slots__`** as replacing every object's bloated dynamic dictionary (`__dict__`) with a tight fixed-size shelf, and **`match`/`case`** as structured X-ray vision over tuple shapes, types, and guards!",keyTakeaways:["`@dataclass` auto-writes `__init__`, `__repr__`, `__eq__` (add `frozen=True` for immutability + hashing, `order=True` for sorting, and `slots=True` in 3.10+ for compact RAM!). NEVER write `tags: list = []` directly — Python blocks mutable class defaults; always use `field(default_factory=list)` and validate invariants in `__post_init__`.",'**`__slots__ = ("x", "y")`** strips each instance\'s hidden `__dict__` hash table, cutting memory footprint on millions of objects by 2x–4x while blocking typo attributes (`AttributeError`).',"Modern **`typing`** uses `list[int]`, `str | None` (3.10+), `TypeVar`/`Generic[T]`, `Enum`, and **`typing.Protocol`** — enabling static structural **Duck Typing** (`mypy`/`pyright`) without forcing inheritance!","**Walrus (`:=`)** assigns & tests expressions inline (`if (m := pat.search(s)):`); **Structural Pattern Matching (`match`/`case`)** unpacks shapes cleanly (`case (p, _) if p >= 4:`), matching classes/dicts/sequences safely."],conceptSteps:[{title:"1. @dataclass, field(default_factory=...), __post_init__ & frozen",analogy:"Writing `__init__`, `__repr__`, and `__eq__` manually for every DTO model wastes time; `@dataclass` writes all three cleanly in one line while flagging `tags: list = []` mistakes!",explanation:"Unlike raw Python classes (which let you write `tags=[]` and accidentally share it!), `@dataclass` explicitly throws `ValueError: mutable default ... use default_factory`! Use `field(default_factory=list)`, add `__post_init__(self)` to validate fields right after auto-generated `__init__`, or set `frozen=True` when objects must act as `dict` keys / `set` elements.",snippet:`from dataclasses import dataclass, field

@dataclass(frozen=False, slots=True)
class Job:
    id: str
    priority: int = 1
    tags: list[str] = field(default_factory=list)

    def __post_init__(self):
        if not 1 <= self.priority <= 5:
            raise ValueError("priority out of 1..5")

j = Job("J1", 3)
print(j)  # clean auto __repr__!`,symbolBreakdown:[{symbol:"field(default_factory=list)",meaning:"Calls list() fresh per instance — zero shared state!"},{symbol:"__post_init__(self)",meaning:"Runs automatically right after dataclass-generated __init__"},{symbol:"frozen=True",meaning:"Makes attributes read-only and auto-generates __hash__"}],rememberHook:"Dataclasses ban `= []` automatically — use `field(default_factory=list)` and validate in `__post_init__`!"},{title:"2. __slots__ Memory Optimization & Enum / NamedTuple",analogy:"Every normal Python object carries a full flexible dictionary (`obj.__dict__`) costing ~100+ bytes just to hold 2 numbers; `__slots__` nails fixed drawers directly into the C struct!",explanation:'Declaring `__slots__ = ("x", "y")` inside a class (or `@dataclass(slots=True)`) skips creating per-instance `__dict__` entirely. Two instant wins: (1) massive RAM reduction & faster attribute lookup when spawning millions of objects, and (2) catching typo assignments (`pt.z = 5` -> `AttributeError`) immediately! Use `enum.Enum` (`auto()`) for clean constants instead of magic strings.',snippet:`from enum import Enum, auto

class Status(Enum):
    PENDING = auto()
    DONE = auto()

class Point:
    __slots__ = ("x", "y")
    def __init__(self, x, y):
        self.x, self.y = x, y

p = Point(3, 4)
print(hasattr(p, "__dict__"), Status.DONE.name)  # False DONE`,symbolBreakdown:[{symbol:"__slots__",meaning:"Eliminates per-instance __dict__, shrinking RAM & blocking dynamic attrs"},{symbol:"Enum / auto()",meaning:"Type-safe named constants replacing brittle magic strings/ints"}],rememberHook:"`__slots__` deletes `__dict__` -> saves RAM AND stops typo fields (`p.xs = 1` crashes fast)!"},{title:"3. Static Type Hints (typing) & Structural Subtyping (Protocol)",analogy:'**ABC inheritance** checks ID cards ("Did you inherit `Drawable`?"); **`typing.Protocol`** checks abilities ("Does your class have `.draw() -> str`? Great, it fits!")!',explanation:"Python stays dynamically typed at runtime unless tools like **`mypy` / `pyright`** check annotations statically. Prefer clean Python 3.10+ syntax (`list[str]`, `int | None`, `Callable[[int], str]`) + `TypeVar`/`Generic`. **`Protocol`** brings static **Duck Typing** — unrelated third-party classes match your interface purely by method signatures without coupling inheritance!",snippet:`from typing import Protocol, TypeVar

T = TypeVar("T")

class Summarizable(Protocol):
    def summary(self) -> str: ...

def render_item(item: Summarizable) -> str:
    return f"[{item.summary()}]"

class Note:
    def summary(self) -> str:
        return "Learn typing.Protocol"

print(render_item(Note()))  # Note never inherited Summarizable!`,symbolBreakdown:[{symbol:"int | None",meaning:"Python 3.10+ clean union type replacing Optional[int]"},{symbol:"Protocol",meaning:"Static duck-typing interface checked by mypy without subclassing"},{symbol:"TypeVar / Generic",meaning:"Preserves exact element types across generic helpers/containers"}],rememberHook:"Python ignores type hints at runtime — run `mypy`/`pyright` in CI to enforce them; use `Protocol` for duck interfaces!"},{title:"4. Walrus Operator (:=) & Structural Pattern Matching (match/case)",analogy:"`match`/`case` is NOT just a C++ `switch`! It destructures nested lists, tuples, dicts, AND binds variables with `if` guards in one readable sweep!",explanation:"The **Walrus Operator (`:=`)** binds AND returns a value inside `if`/`while` (`while (chunk := read()):`), cutting duplicate lookups cleanly. **`match`/`case`** (Python 3.10+) matches structural patterns top-to-bottom until the first match succeeds: bind names (`case [cmd, arg]:`), guard with `if` (`case (p, _) if p >= 4:`), and catch fallbacks with wildcard `_` (remember literal `case x:` without `.` captures ANYTHING into variable `x`!).",snippet:`events = [("OPEN", "/api"), ("RETRY", 5), ("PING",)]
for ev in events:
    match ev:
        case ("OPEN", path):
            print("Route:", path)
        case ("RETRY", n) if n >= 3:
            print("Max retries:", n)
        case _:
            print("Other event")`,symbolBreakdown:[{symbol:"x := expr",meaning:"Assigns expr into x inline inside if/while/comprehension conditions"},{symbol:"match / case ... if",meaning:"Destructures shape + checks optional guard condition"},{symbol:"case _:",meaning:"Wildcard default branch matching anything remaining"}],rememberHook:"Beware in `match`: `case STATUS_OK:` WITHOUT a dot treats `STATUS_OK` as a wildcard variable name (`Status.OK` needs a dot!)."}],memoryHooks:[{question:"Why does `@dataclass` crash if you write `items: list = []`?",answer:"To prevent the classic shared mutable default trap — you MUST use `field(default_factory=list)` instead."},{question:'What are the two effects of adding `__slots__ = ("a", "b")` to a class?',answer:"(1) Eliminates `__dict__` per instance saving significant RAM, and (2) rejects adding arbitrary undeclared attributes."},{question:"In `match val: case CONST:`, why is writing bare `CONST` dangerous if you meant a constant?",answer:"Bare identifiers in `case` are **capture variables** (matching anything!); constants MUST be dotted attributes like `Enum.CONST`."}],predictBeforeRun:{prompt:'What happens when assigning `p.z = 99` on an instance of `class Pt: __slots__ = ("x", "y")`?',brokenCode:`class Pt:
    __slots__ = ("x", "y")
    def __init__(self, x, y):
        self.x, self.y = x, y

p = Pt(1, 2)
p.z = 99`,fixedCode:"AttributeError: Pt object has no attribute z.",options:["Sets p.z = 99 cleanly","Creates p.__dict__","Raises AttributeError","Silently ignores p.z"],correctIndex:2,explanation:'Because `__slots__` removes the per-instance `__dict__`, assigning any attribute outside `("x", "y")` immediately raises `AttributeError`!'},visualizerSteps:[{step:1,line:5,caption:"`@dataclass(slots=True)` packs `(id, priority, tags)` into fixed slots with zero `__dict__` overhead, and `__post_init__` validates `1 <= priority <= 5`.",codeExcerpt:'Job("J1", 4) -> __post_init__ OK (no __dict__)',cells:[{id:"dc",name:"Job Slots",type:"@dataclass(slots)",value:'id="J1", prio=4, tags=[]',address:"0xL100",region:"heap",note:"Fresh list via default_factory"}]},{step:2,line:9,caption:"Structural `match (job.priority, len(job.tags))` binds tuple components and evaluates the `if p >= 4` guard cleanly.",codeExcerpt:"case (p, _) if p >= 4:",cells:[{id:"mt",name:"match tuple",type:"(int, int)",value:"(4, 2) -> HIGH",address:"0xL140",region:"stack",note:"Structural + guard match"}]}],parsons:{prompt:"Order the lines of a safe validated dataclass using slots and fresh mutable defaults:",lines:["from dataclasses import dataclass, field","@dataclass(slots=True)","class Job:","    id: str","    priority: int = 1","    tags: list[str] = field(default_factory=list)","    def __post_init__(self):",'        if not 1 <= self.priority <= 5: raise ValueError("bad")'],correctOrder:[0,1,2,3,4,5,6,7],hint:"Import -> @dataclass(slots=True) -> class -> fields (default_factory for list) -> __post_init__ invariant check."},challenge:{title:"Python Mastery Lab 2: Validated @dataclass(slots=True), Walrus & match/case Router",prompt:'Implement cleanly:\n1. `@dataclass(slots=True) class Job`: fields `id: str`, `priority: int = 1`, `tags: list[str] = field(default_factory=list)`, plus `__post_init__` raising `ValueError` if `not (1 <= self.priority <= 5)`.\n2. Read integer `n`, then `n` lines (`CMD|...`):\n   - `CREATE|<id>|<prio>`: construct `Job(id, int(prio))` and save in `jobs[id]`; on `ValueError`, print `BAD_PRIORITY:<id>`.\n   - `TAG|<id>|<tag>`: use walrus **`if (job := jobs.get(jid)) is not None:`** to append `<tag>` if missing (`else` print `MISSING:<id>`).\n   - `SUMMARY|<id>`: if missing (`:=`), print `MISSING:<id>`; otherwise use **`match (job.priority, len(job.tags)):`**\n     - `case (p, _) if p >= 4:` -> print `HIGH:<id>:` + `",".join(job.tags)` (or `none` if empty)\n     - `case (_, 0):` -> print `NORMAL_UNTAGGED:<id>`\n     - `case (_, cnt):` -> print `NORMAL:<id>:tags=<cnt>`\n3. Finally verify slots work cleanly by printing `has_dict={any(hasattr(j, "__dict__") for j in jobs.values())}`.',starterFiles:{"main.py":`from dataclasses import dataclass, field

# TODO: define @dataclass(slots=True) class Job with field(default_factory=list) & __post_init__

jobs = {}
n = int(input())
for _ in range(n):
    parts = input().strip().split("|")
    cmd = parts[0]
    # TODO: handle CREATE, TAG (using walrus :=), and SUMMARY (using match/case)

print(f"has_dict={any(hasattr(j, '__dict__') for j in jobs.values())}")
`},solutionCode:`from dataclasses import dataclass, field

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
`,testCases:[{id:"tc-53-1",tier:"basic",label:"Validated @dataclass, fresh tag lists, walrus := & match/case guards",stdin:`6
CREATE|J1|5
CREATE|J2|2
TAG|J1|urgent
TAG|J1|backend
SUMMARY|J1
SUMMARY|J2
`,expectedStdout:`HIGH:J1:urgent,backend
NORMAL_UNTAGGED:J2
has_dict=False`},{id:"tc-53-2",tier:"edge",label:"Invalid priority caught cleanly + MISSING tag/summary handling",stdin:`4
CREATE|BAD|9
TAG|BAD|x
CREATE|J3|3
TAG|J3|ml
`,expectedStdout:`BAD_PRIORITY:BAD
MISSING:BAD
has_dict=False`},{id:"tc-53-3",tier:"stress",label:"Duplicate tag ignored, NORMAL tagged & HIGH untagged branches",stdin:`6
CREATE|A|4
CREATE|B|3
TAG|B|sql
TAG|B|sql
SUMMARY|A
SUMMARY|B
`,expectedStdout:`HIGH:A:none
NORMAL:B:tags=1
has_dict=False`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot @dataclass, match/case & Walrus Bugs",context:"Select ALL buggy lines below.",lines:["from dataclasses import dataclass","@dataclass","class Config:","    items: list[str] = []","OK = 200","def check(code):","    match code:",'        case OK: return "ok"  # BUG: bare OK binds ANY code!'],acceptedLines:[3,7],explanation:"Line 4 uses mutable `= []` directly inside `@dataclass` (throws `ValueError`, use `field(default_factory=list)`!). Line 8 writes bare `case OK:`, which Python `match` treats as a **capture variable** matching EVERY value — use dotted Enum `Status.OK` or an `if` guard!",fixSnippet:`    items: list[str] = field(default_factory=list)
    # Use Enum dotted constant in match: case HttpStatus.OK:`,bugTag:"python-logic"},feynman:{question:"Explain why `@dataclass` uses `field(default_factory=...)`, how `__slots__` reduces RAM per object, how `typing.Protocol` differs from ABCs, and the bare-name pitfall in `match`/`case`.",rubricKeywords:["default_factory","slots","dict","protocol","match","capture"],sampleChecklist:["field(default_factory=list) prevents shared mutable class defaults across instances.","__slots__ eliminates __dict__ per instance, saving RAM and catching typo attributes.","Protocol enables static structural duck typing without requiring inheritance.","Bare names in case x: capture any value rather than comparing against variables."]},drawers:{oaPatterns:["Check `mypy` tip: annotate `def f(x: list[int] | None = None)` cleanly in Python 3.10+ without importing `Optional` or `List`!"],underTheHood:["`@dataclass(frozen=True)` uses `object.__setattr__(self, ...)` inside generated `__init__`, then overrides `__setattr__` to raise `FrozenInstanceError` afterward."]}},{id:"ch-54",chapterNumber:26,trackId:14,language:"python",title:"Python Internals: asyncio, Descriptors, Metaclasses, Memory & Mocking",subtitle:"Async event loop, __get__/__set__, type metaclasses, refcount + gc, dis bytecode & unittest.mock",mentalModel:"Think of **Descriptors** (`__get__`/`__set__`) as hidden smart guards sitting inside every attribute dot (`obj.x`), **Metaclasses** (`class Foo` is an object built by `type`!) as factories that manufacture classes themselves, and **`asyncio`** as one lightning-fast waiter juggling 10,000 tables at `await` pauses instead of spawning 10,000 threads!",keyTakeaways:["**Concurrency Trio**: **`threading`** fits small I/O-bound pools (GIL switches threads during I/O); **`multiprocessing`** fits heavy CPU-bound math (true multi-core, separate RAM/GILs); **`asyncio`** runs single-threaded cooperative multitasking via `async def` / `await` / `asyncio.gather()`, scaling effortlessly to 10,000+ sockets.","**Descriptors (`__get__`, `__set__`, `__set_name__`)**: Putting an object with `__get__`/`__set__` as a class attribute intercepts dot access (`obj.attr`) across all instances — this is literally how `@property`, `@classmethod`, functions binding `self`, and Django/SQLAlchemy ORM fields work!","**Metaclasses & `__new__`**: In Python, classes are objects whose class is `type`. Override `__new__(mcs, name, bases, ns)` in a Metaclass (`class Meta(type):`) to validate schemas or auto-register subclasses at import time! On regular classes, `__new__` allocates the instance before `__init__` sets attributes.","**Memory, Bytecode & Testing**: CPython frees objects immediately via **Reference Counting** (`sys.getrefcount`) + clears reference cycles (`a.ref = b; b.ref = a`) via generational **`gc`**; inspect VM opcodes with **`dis.dis(fn)`**; mock external DB/APIs cleanly in tests via **`unittest.mock.patch` / `MagicMock`** + `pytest`."],conceptSteps:[{title:"1. Concurrency Mastery: threading vs multiprocessing vs asyncio",analogy:"**Threads** swap cooks preemptively; **Multiprocessing** builds separate kitchens; **`asyncio`** uses ONE hyper-efficient chef who starts boiling pasta, hits `await` to hand off I/O, and immediately chops onions for Table 2!",explanation:"Never call blocking `time.sleep(5)` or blocking `requests.get()` inside an `async def` coroutine — that freezes the entire single-threaded **Event Loop**! Use non-blocking `await asyncio.sleep(...)` / `httpx` + `await asyncio.gather(t1, t2)` (or `asyncio.Semaphore(k)` for rate limiting).",snippet:`import asyncio

async def fetch(name, delay):
    await asyncio.sleep(delay)
    return f"done:{name}"

async def run_all():
    return await asyncio.gather(fetch("A", 0.01), fetch("B", 0.01))

print("Coroutine factory:", callable(run_all))`,symbolBreakdown:[{symbol:"async def / await",meaning:"Pauses ONLY the current coroutine while Event Loop runs other tasks"},{symbol:"asyncio.gather(...)",meaning:"Schedules multiple coroutines concurrently and collects results"},{symbol:"asyncio.Semaphore(k)",meaning:"Caps max concurrent async workers cleanly (e.g., 10 HTTP calls)"}],rememberHook:"I/O with 10k sockets -> `asyncio`; Legacy blocking I/O -> `threading`; Heavy CPU crunch -> `multiprocessing`!"},{title:"2. Descriptors (__set_name__, __get__, __set__) — Inside @property & ORMs",analogy:"Writing 10 identical `@property` getters/setters repeats code; a **Descriptor** extracts validation (`BoundedInt(1, 16)`) into ONE reusable attribute guard shared across any class!",explanation:'A **Data Descriptor** implements `__get__(self, instance, owner)` AND `__set__(self, instance, value)`. When Python evaluates `class Svc: workers = BoundedInt(1, 16)`, Python automatically invokes `BoundedInt.__set_name__(self, Svc, "workers")` so it knows its attribute name (`_workers`) to store values cleanly in `instance.__dict__` (preventing cross-instance collisions!). When accessed on the class itself (`Svc.workers`), `instance` is `None` -> return `self`!',snippet:`class BoundedInt:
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

s = Server(); s.port = 8080; print(s.port)`,symbolBreakdown:[{symbol:"__set_name__",meaning:"Tells descriptor its exact declared attribute name automatically"},{symbol:"inst is None",meaning:"Class-level access (Server.port) returns descriptor itself"},{symbol:"inst.__dict__",meaning:"Stores per-instance value safely without polluting shared descriptor"}],rememberHook:"Every `@property`, method binding (`self`), and ORM `Column()` is powered by Descriptors (`__get__`/`__set__`)!"},{title:"3. Metaclasses (type, __new__ vs __init__) & Class Factories",analogy:"An instance is stamped by its **Class**; a **Class** itself (`class Foo:`) is stamped by its **Metaclass (`type`)**! Override `Meta.__new__` to inspect or auto-register plugins the moment a subclass is defined.",explanation:'Writing `class Dog: pass` executes `Dog = type("Dog", (), {})` at import time! Subclassing `type` lets you intercept every subclass definition via `__new__(mcs, name, bases, namespace)` — ideal for plugin auto-registries, enforcing naming/method rules, or ORMs. Note on ordinary classes: `__new__(cls)` runs BEFORE `__init__(self)` and actually allocates & returns the object!',snippet:`class PluginMeta(type):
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

print("Registered plugins:", list(PluginMeta.registry.keys()))  # ['PdfPlugin']`,symbolBreakdown:[{symbol:"type(name, bases, dict)",meaning:"Built-in root metaclass constructing EVERY class in Python"},{symbol:"__new__ vs __init__",meaning:"__new__ allocates & returns the object; __init__ mutates/initializes it"},{symbol:"Auto-Registry Meta",meaning:"Collects concrete subclasses automatically at class-definition time"}],rememberHook:"Always prefer class decorators or `__init_subclass__` for simple hooks; use **Metaclasses** when enforcing full inheritance hierarchies!"},{title:"4. CPython Memory (Refcount + gc), dis Bytecode & unittest.mock",analogy:"Reference counting frees `a = [1]; a = None` the exact millisecond refcount hits `0`, while generational **`gc`** sweeps circular islands (`a.next = a`)! And **`unittest.mock`** swaps real credit-card APIs with fast fake doubles during tests.",explanation:'CPython uses primary **Reference Counting** (`sys.getrefcount(obj)` — note calling `getrefcount` adds +1 temp arg ref!) plus a **Cyclic Garbage Collector (`gc.collect()`)** for self-referencing cycles. Inspect compiled PVM stack instructions with `dis.dis(fn)`. In production test suites (`pytest` / `unittest`), replace slow/risky network calls with `unittest.mock.MagicMock` or `@patch("module.api_call", return_value=...)` and manage modern packages cleanly via `pyproject.toml` / `uv`.',snippet:`import dis, gc
from unittest.mock import MagicMock

def add(a, b):
    return a + b

mock_api = MagicMock(return_value={"status": "ok"})
print("Mock:", mock_api("/pay"), "| GC thresholds:", gc.get_threshold())`,symbolBreakdown:[{symbol:"sys.getrefcount",meaning:"Returns live CPython ref count (+1 from argument pass itself!)"},{symbol:"gc module",meaning:"Generational cycle detector breaking circular object graphs"},{symbol:"dis.dis(fn)",meaning:"Prints Python Virtual Machine stack bytecode instructions"},{symbol:"MagicMock / @patch",meaning:"Replaces external I/O dependencies cleanly in unit tests"}],rememberHook:"Refcount frees immediately; `gc` breaks **reference cycles** (`a <-> b`); `mock` isolates tests from real network/DB!"}],memoryHooks:[{question:"Why does calling `time.sleep(2)` inside an `async def` coroutine hurt throughput?",answer:"Because `asyncio` runs on a single thread — synchronous blocking calls freeze the Event Loop for EVERY concurrent task (`await asyncio.sleep(2)` yields properly)."},{question:"What happens if a Descriptor stores values on `self.val = value` instead of `instance.__dict__`?",answer:"Every instance of the class shares ONE value on the class-level descriptor object, overwriting each other!"},{question:"What objects can CPython Reference Counting NOT free alone?",answer:"**Reference Cycles** (`a.other = b; b.other = a`), which require Python's generational cyclic Garbage Collector (`gc`)."}],predictBeforeRun:{prompt:"If `class Box: val = 0`, what does `type(Box)` return in Python?",brokenCode:`class Box:
    val = 0

print(type(Box).__name__, type(Box()).__name__)`,fixedCode:"type and Box.",options:["object and Box","Box and Box","type and Box","class and object"],correctIndex:2,explanation:"Every user-defined class (`Box`) is itself an instance created by the root metaclass **`type`**, while `Box()` is an instance of **`Box`**!"},visualizerSteps:[{step:1,line:5,caption:"Metaclass `AutoRegistryMeta.__new__` intercepts `class CacheService(Service):` at class-creation time, skipping `_abstract = True` base.",codeExcerpt:"AutoRegistryMeta.__new__ -> registers CacheService",cells:[{id:"reg",name:"registry",type:"dict",value:"{'CacheService', 'WorkerService'}",address:"0xM100",region:"heap",note:"Populated automatically"}]},{step:2,line:9,caption:'Descriptor `BoundedInt.__set__` intercepts `inst.workers = val` -> checks `lo <= val <= hi` and stores privately in `inst.__dict__["_workers"]`.',codeExcerpt:"inst.__dict__[self.key] = val",cells:[{id:"desc",name:"inst.__dict__",type:"dict",value:"{'_workers': 8}",address:"0xM140",region:"heap",note:"Per-instance safe slot"}]}],parsons:{prompt:"Order the Descriptor lines so values stay per-instance and bounds-checked:",lines:["class BoundedInt:","    def __init__(self, lo, hi): self.lo, self.hi = lo, hi",'    def __set_name__(self, owner, name): self.key = "_" + name',"    def __get__(self, inst, owner):","        return self if inst is None else inst.__dict__.get(self.key, self.lo)","    def __set__(self, inst, val):",'        if not (self.lo <= val <= self.hi): raise ValueError("out")',"        inst.__dict__[self.key] = val"],correctOrder:[0,1,2,3,4,5,6,7],hint:"Class -> __init__ bounds -> __set_name__ key -> __get__ handle inst is None -> __set__ validate -> store on inst.__dict__."},challenge:{title:"Python Mastery Lab 3: Descriptor Guard + Metaclass Auto-Registry",prompt:'Build Python\'s two core internal patterns cleanly:\n1. `class BoundedInt` Descriptor:\n   - `__init__(self, lo, hi)`\n   - `__set_name__(self, owner, name)` storing private key `"_" + name`\n   - `__get__(self, inst, owner)` returning `self` if `inst is None`, else `inst.__dict__.get(self.key, self.lo)`\n   - `__set__(self, inst, val)` raising `ValueError` unless `self.lo <= val <= self.hi`, then writing `inst.__dict__[self.key] = val`\n2. `class AutoRegistryMeta(type)` Metaclass:\n   - Maintain `registry: dict[str, type] = {}`\n   - In `__new__(mcs, name, bases, ns)`: build `cls = super().__new__(mcs, name, bases, ns)`, and ONLY if `not ns.get("_abstract", False)`, save `mcs.registry[name] = cls`.\n3. Define `class Service(metaclass=AutoRegistryMeta): _abstract = True`, plus subclasses `CacheService(Service)` (`workers = BoundedInt(1, 16)`) and `WorkerService(Service)` (`workers = BoundedInt(2, 32)`).\nRead Line 1: `n` commands, then `n` lines `SET|<ServiceName>|<val>`.\nPrint:\n- Line 1: `registered=` + `",".join(sorted(AutoRegistryMeta.registry.keys()))`\n- For each command: instantiate `cls()`, set `inst.workers = int(val)`; print `OK:<svc>:<inst.workers>` or `ERR:<svc>:<val>` if `ValueError` raised.',starterFiles:{"main.py":`class BoundedInt:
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
`},solutionCode:`class BoundedInt:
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
`,testCases:[{id:"tc-54-1",tier:"basic",label:"Metaclass skips abstract base & Descriptor validates range",stdin:`3
SET|CacheService|8
SET|CacheService|20
SET|WorkerService|16
`,expectedStdout:`registered=CacheService,WorkerService
OK:CacheService:8
ERR:CacheService:20
OK:WorkerService:16`},{id:"tc-54-2",tier:"edge",label:"Lower boundary checks: WorkerService min=2 rejects 1, accepts 2",stdin:`2
SET|WorkerService|1
SET|WorkerService|2
`,expectedStdout:`registered=CacheService,WorkerService
ERR:WorkerService:1
OK:WorkerService:2`},{id:"tc-54-3",tier:"stress",label:"Independent instances isolate descriptor values without leaking",stdin:`3
SET|CacheService|1
SET|CacheService|16
SET|WorkerService|33
`,expectedStdout:`registered=CacheService,WorkerService
OK:CacheService:1
OK:CacheService:16
ERR:WorkerService:33`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Descriptor & Async Event Loop Bugs",context:"Select ALL buggy lines below.",lines:["import asyncio, time","async def handler():","    time.sleep(5)  # blocks single-threaded event loop!","class SharedBugDescriptor:","    def __get__(self, inst, owner): return self.val","    def __set__(self, inst, v): self.val = v  # overwrites across ALL instances!"],acceptedLines:[2,4,5],explanation:"Line 3 calls synchronous `time.sleep(5)` inside an `async def`, blocking every other coroutine in the Event Loop (`await asyncio.sleep(5)` fixes it!). Lines 5–6 store `.val` on `self` (the shared class-level descriptor object) instead of `inst.__dict__`, causing every instance to overwrite each other!",fixSnippet:`async def handler():
    await asyncio.sleep(5)
# Store per-instance data in inst.__dict__[self.key] inside Descriptor!`,bugTag:"python-logic"},feynman:{question:"Explain when to choose `asyncio` vs `threading` vs `multiprocessing`, how Descriptors work under the hood (`__get__`/`__set__`), what Metaclasses do (`type`), and why CPython needs `gc` alongside Refcounting.",rubricKeywords:["asyncio","gil","descriptor","metaclass","type","cycle"],sampleChecklist:["asyncio handles massive concurrent I/O on one event loop; threading fits smaller blocking I/O; multiprocessing bypasses the GIL for CPU tasks.","Descriptors intercept dot access on class attributes via __get__ and __set__, powering @property and ORMs.","Metaclasses subclass type to customize class creation itself.","Refcounting cannot break reference cycles (a <-> b), so generational gc collects cycles."]},drawers:{oaPatterns:["Python 3.6+ bonus: for simple subclass auto-registration without a full Metaclass, Python added `__init_subclass__(cls, **kwargs)` cleanly on ordinary base classes!"],underTheHood:["Python functions themselves are Non-Data Descriptors (`def foo(self): ...` implements `__get__`)! Accessing `obj.foo` calls `foo.__get__(obj, ObjCls)` returning a bound method with `self` pre-filled!"]}}];export{e as P,t as a,a as b,n as c};
