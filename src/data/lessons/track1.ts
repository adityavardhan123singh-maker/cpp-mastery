import type { LessonData } from '../../types/curriculum';

export const TRACK1_LESSONS: LessonData[] = [
  {
    id: 'ch-01',
    chapterNumber: 1,
    trackId: 1,
    title: 'Build Pipeline & Program Structure',
    subtitle: 'Algorithms, pseudocode, 6 program sections, cout/cin & compiler vs linker',
    mentalModel:
      'Think of coding like cooking from a recipe: first you plan the steps (algorithm & flowchart), then organize your file into clear labeled sections, and finally let the C++ kitchen translate and assemble your dish.',
    keyTakeaways: [
      'Algorithm = step-by-step plain-English recipe; Flowchart = visual diagram using standard shapes (Oval Start/Stop, Parallelogram Input/Output, Rectangle Process, Diamond Decision).',
      'Every classic C++ program follows clean sections: Documentation comments, Preprocessor (#include / #define), Global declarations, int main(), Local variables, and Statements.',
      'Comments (// single line, /* multi line */) are invisible notes erased before compilation.',
      'Your code passes through 4 build stages: Preprocessor -> Compiler -> Linker -> Executable (.wasm in this browser).',
    ],
    conceptSteps: [
      {
        title: '1. Algorithms, Flowcharts & Pseudocode',
        analogy:
          'Before building a house or baking a cake, you sketch the blueprint first so you do not put the roof before the walls.',
        explanation:
          'An algorithm is a finite, unambiguous step-by-step procedure to solve a problem. Pseudocode writes those steps in structured plain English (READ, IF, PRINT). A flowchart draws them with shapes: Oval = Start/Stop, Parallelogram = Input/Output, Rectangle = Process/Math, Diamond = Yes/No Decision, Arrows = Flow direction.',
        snippet: `// Example Algorithm & Pseudocode to add 2 numbers:
// Step 1: START
// Step 2: READ a, b
// Step 3: COMPUTE sum = a + b
// Step 4: PRINT sum
// Step 5: STOP

#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    int sum = a + b;
    cout << sum << endl;
    return 0;
}`,
        symbolBreakdown: [
          { symbol: 'Oval / Terminator', meaning: 'Marks START or STOP in a flowchart' },
          { symbol: 'Parallelogram', meaning: 'Marks Input (cin) or Output (cout) in a flowchart' },
          { symbol: 'Rectangle', meaning: 'Marks processing steps like sum = a + b' },
          { symbol: 'Diamond', meaning: 'Marks a Yes/No decision like if (x > 0)' },
        ],
        rememberHook: 'OPRD: Oval (Start/Stop), Parallelogram (I/O), Rectangle (Math), Diamond (Decision).',
      },
      {
        title: '2. The 6 Sections of a Program & Comments',
        analogy:
          'Think of a school essay: Title at the top, Reference books listed next, Shared definitions, Main body, Scratchpad notes, and Conclusion.',
        explanation:
          'Classic C/C++ structure groups every program into 6 logical sections: (1) Documentation comments at top, (2) Preprocessor directives (#include, #define), (3) Global declarations, (4) main() function header, (5) Local declarations inside main, and (6) Executable statements ending with return 0;. Comments (// or /* ... */) are stripped out before compiling.',
        snippet: `/* 1. Documentation: Add bonus points */
#include <iostream>   // 2. Preprocessor: load I/O library
#define BONUS 5       // 2. Macro constant (text replacement)
using namespace std;

int totalUsers = 1;   // 3. Global variable (visible everywhere)

int main() {          // 4. Execution starts here!
    int score = 40;   // 5. Local variable (only inside main)
    score = score + BONUS;
    cout << score << endl; // 6. Executable statement
    return 0;         // 0 tells the OS "everything succeeded"
}`,
        symbolBreakdown: [
          { symbol: '// text', meaning: 'Single-line comment (ignored by compiler)' },
          { symbol: '/* text */', meaning: 'Multi-line block comment (do NOT nest these!)' },
          { symbol: '#include <iostream>', meaning: 'Pastes console input/output declarations into your file' },
          { symbol: '#define NAME val', meaning: 'Preprocessor find-and-replace before compilation' },
        ],
        rememberHook: 'Doc -> #include/#define -> Global -> main() -> Local -> Statements & return 0.',
      },
      {
        title: '3. Console I/O: cout, cin & Formatted vs Unformatted',
        analogy:
          'Look at the arrows: << pushes words OUT onto the screen (cout); >> pulls typed numbers IN from the keyboard into your variable (cin).',
        explanation:
          'In classic C++, cout prints to the screen and cin reads from the keyboard. endl prints a newline and flushes the buffer. For formatted decimals (like 2 digits after the decimal point), include <iomanip> and use fixed << setprecision(2). Note: older Turbo C++ slides use clrscr() / getch() from <conio.h> and void main(), but standard compilers require int main() and <iostream>.',
        snippet: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int age;
    double gpa;
    cin >> age >> gpa;

    cout << "Age=" << age << "\\n";
    cout << fixed << setprecision(2) << "GPA=" << gpa << endl;
    return 0;
}`,
        symbolBreakdown: [
          { symbol: 'using namespace std;', meaning: 'Lets you write cout/cin directly without std:: every time' },
          { symbol: '<<', meaning: 'Insertion operator: pushes data into cout' },
          { symbol: '>>', meaning: 'Extraction operator: pulls whitespace-separated data from cin' },
          { symbol: 'endl vs "\\n"', meaning: 'Both move to a new line; endl also flushes the output buffer' },
        ],
        rememberHook: 'cout << points OUT to screen; cin >> points IN to your variable.',
      },
      {
        title: '4. Evolution of Languages & Compiler vs Linker',
        analogy:
          'A translator (Compiler) turns each chapter into computer instructions, and a bookbinder (Linker) stitches all chapters + library pages together into one runnable book.',
        explanation:
          'Computers only understand Binary (Machine Language: 0s and 1s). Assembly uses short mnemonics (ADD, MOV). High-level languages like C/C++ are human-readable and get converted in 4 stages: Preprocessor (expands #include/#define) -> Compiler (turns C++ into object machine code & catches syntax/type errors) -> Linker (connects cout/math libraries & catches missing function definitions) -> Executable.',
        snippet: `// Compiler error example: missing semicolon (syntax error)
// Linker error example: calling a helper you promised but never wrote!
#include <iostream>
using namespace std;

int addTwo(int x, int y); // Prototype promise to compiler

int main() {
    cout << addTwo(3, 4) << endl;
    return 0;
}

int addTwo(int x, int y) { // Linker finds this body!
    return x + y;
}`,
        symbolBreakdown: [
          { symbol: 'Preprocessor', meaning: 'Resolves # directives before syntax checking begins' },
          { symbol: 'Compiler error', meaning: 'Syntax typo, missing ;, or mismatched variable type' },
          { symbol: 'Linker error', meaning: 'Undefined symbol (missing main, or function declared with no body)' },
          { symbol: 'Runtime error', meaning: 'Builds cleanly, but crashes or gives wrong output while running (e.g., / 0)' },
        ],
        rememberHook: 'Preprocess -> Compile -> Link -> Run. Missing ";" = Compiler; missing function body = Linker.',
      },
    ],
    memoryHooks: [
      {
        question: 'Which flowchart symbol is used for Input/Output, and which for a Decision?',
        answer: 'Parallelogram = Input/Output (cin/cout); Diamond = Yes/No Decision (if/loop check).',
      },
      {
        question: 'What is the difference between a Compiler error and a Linker error?',
        answer: 'Compiler error = grammar/type mistake inside one file. Linker error = missing function definition (such as declaring a helper or forgetting main()).',
      },
      {
        question: 'Why should runnable Classic C++ programs always use int main() returning 0 instead of void main()?',
        answer: 'Standard C++ requires int main() so the operating system receives exit status 0 for success.',
      },
    ],
    predictBeforeRun: {
      prompt: 'Look at this greeting program. Why does it fail BEFORE running — Compiler error or Linker error?',
      brokenCode: `#include <iostream>
using namespace std;

void printBanner();

int main() {
    printBanner();
    return 0;
}`,
      fixedCode: `#include <iostream>
using namespace std;

void printBanner() {
    cout << "Welcome to Classic C++" << endl;
}

int main() {
    printBanner();
    return 0;
}`,
      options: [
        'Compiler syntax error on printBanner()',
        'Linker error: printBanner() was promised but never defined',
        'It prints nothing and exits normally',
        'Preprocessor error on #include',
      ],
      correctIndex: 1,
      explanation:
        'The compiler trusts the prototype `void printBanner();`, so compilation succeeds! Then the Linker searches for the actual machine code body of `printBanner()` and fails with an undefined symbol error.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 3,
        caption: 'Preprocessor runs first: pastes <iostream> and replaces #define BONUS 5 everywhere.',
        codeExcerpt: '#define BONUS 5',
        cells: [
          {
            id: 'macro',
            name: 'BONUS (Macro)',
            type: 'Preprocessor',
            value: '5',
            address: 'Pre-compile',
            region: 'static',
            note: 'Text substitution before compilation — occupies zero runtime RAM!',
          },
        ],
        abiNote: 'Preprocessor runs before syntax parsing.',
      },
      {
        step: 2,
        line: 6,
        caption: 'Global variable totalUsers is placed in Static memory before main() even begins.',
        codeExcerpt: 'int totalUsers = 1;',
        cells: [
          {
            id: 'global-users',
            name: 'totalUsers',
            type: 'int (global)',
            value: '1',
            address: '0x004010',
            region: 'static',
            note: 'Global lifetime: alive for the entire program run',
          },
        ],
        abiNote: 'Globals sit in static data segment.',
      },
      {
        step: 3,
        line: 9,
        caption: 'main() opens a Stack Frame and creates local variable score.',
        codeExcerpt: 'int score = 40;',
        cells: [
          {
            id: 'global-users',
            name: 'totalUsers',
            type: 'int (global)',
            value: '1',
            address: '0x004010',
            region: 'static',
          },
          {
            id: 'local-score',
            name: 'score',
            type: 'int (local)',
            value: '40',
            address: '0x7ffe20',
            region: 'stack',
            note: 'Lives inside main() stack frame',
          },
        ],
      },
      {
        step: 4,
        line: 11,
        caption: 'score adds BONUS (5 -> 45), prints to cout, and return 0 exits cleanly.',
        codeExcerpt: 'score = score + BONUS;\ncout << score << endl;',
        cells: [
          {
            id: 'global-users',
            name: 'totalUsers',
            type: 'int (global)',
            value: '1',
            address: '0x004010',
            region: 'static',
          },
          {
            id: 'local-score',
            name: 'score',
            type: 'int (local)',
            value: '45',
            address: '0x7ffe20',
            region: 'stack',
            note: 'Printed 45, then stack frame pops at return 0',
          },
        ],
        abiNote: 'Exit code 0 means success.',
      },
    ],
    parsons: {
      prompt: 'Arrange the lines in exact top-to-bottom Classic C++ program structure order:',
      lines: [
        '#include <iostream>',
        'using namespace std;',
        'int main() {',
        '    int x; cin >> x;',
        '    cout << (x * 2) << endl;',
        '    return 0;',
        '}',
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6],
      hint: 'Preprocessor -> using namespace std; -> int main() -> read -> print -> return 0 -> closing brace.',
    },
    challenge: {
      title: 'Lab 1: Multi-Step Greeting & Sum Builder',
      prompt:
        'Write a complete Classic C++ program with a helper function `int combine(int a, int b)` that reads two integers `a` and `b` from `cin` and prints `Sum=<a+b>` on the first line and `Diff=<a-b>` on the second line.',
      starterFiles: {
        'main.cpp': `#include <iostream>
using namespace std;

// Helper function prototype
int combine(int a, int b);

int main() {
    int a, b;
    cin >> a >> b;

    // TODO: print Sum=... and Diff=... using combine()
    return 0;
}

// TODO: define int combine(int a, int b)
`,
      },
      solutionCode: `#include <iostream>
using namespace std;

int combine(int a, int b);

int main() {
    int a, b;
    cin >> a >> b;
    cout << "Sum=" << combine(a, b) << "\\n";
    cout << "Diff=" << (a - b) << "\\n";
    return 0;
}

int combine(int a, int b) {
    return a + b;
}
`,
      testCases: [
        { id: 't1', tier: 'basic', label: 'Positive pair (10 4)', stdin: '10 4', expectedStdout: 'Sum=14\nDiff=6' },
        { id: 't2', tier: 'edge', label: 'Negative & zero (-7 0)', stdin: '-7 0', expectedStdout: 'Sum=-7\nDiff=-7' },
        { id: 't3', tier: 'stress', label: 'Reverse order (3 15)', stdin: '3 15', expectedStdout: 'Sum=18\nDiff=-12', isHidden: true },
      ],
      localSanitizerCommand: 'g++ -Wall -Wextra main.cpp -o app && ./app',
      bugTag: 'linker-syntax',
    },
    auditAi: {
      title: 'Spot the Classic Structure Mistakes',
      context: 'A student typed this code from old lab notes. Pick ALL lines that break standard Classic C++.',
      lines: [
        '#include <iostream>;',
        'using namespace std;',
        'void main() {',
        '    int x = 10;',
        '    cout << "Value = " << x << endl;',
        '}',
      ],
      acceptedLines: [0, 2],
      explanation:
        'Line 1 has an illegal semicolon after `#include <iostream>`, and Line 3 uses non-standard `void main()`. Standard Classic C++ requires `#include <iostream>` (no `;`) and `int main()` returning `0`.',
      fixSnippet: `#include <iostream>
using namespace std;

int main() {
    int x = 10;
    cout << "Value = " << x << endl;
    return 0;
}`,
      bugTag: 'linker-syntax',
    },
    feynman: {
      question:
        'Explain in your own words: what happens at each of the 4 steps when your code turns into a running program (Preprocessor, Compiler, Linker, Executable), and what is the difference between #include and using namespace std;?',
      rubricKeywords: ['preprocessor', 'compiler', 'linker', 'include', 'syntax', 'definition'],
      sampleChecklist: [
        'Preprocessor expands #include/#define and strips comments before compiling.',
        'Compiler checks grammar/types and creates object code.',
        'Linker joins your code with libraries (like cout) and checks missing definitions.',
        'using namespace std; saves typing std:: before cout/cin/endl.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Classic Exam Favorite: Draw and label the 6 sections of a C/C++ program and explain each with an example.',
        'Classic Exam Favorite: Flowchart symbols table (Oval, Parallelogram, Rectangle, Diamond, Connector circle).',
        'Classic Trap: Semicolon after #include or #define PI 3.14; causes weird compiler syntax errors inside main().',
      ],
      underTheHood: [
        'In this browser sandbox, YoWASP compiles your main.cpp straight to a WebAssembly (.wasm) binary using Clang.',
        'Why no #include <conio.h>? clrscr() and getch() belong to 1990s MS-DOS Turbo C++, not standard C++.',
      ],
    },
  },
  {
    id: 'ch-02',
    chapterNumber: 2,
    trackId: 1,
    title: 'Tokens, Data Types, Scope & Overflow',
    subtitle: 'Identifiers, constants, local/global scope, sizeof, 1LL*a*b overflow, casting & enum',
    mentalModel:
      'Every variable is a labeled storage box with a fixed size (bytes). If you pour a huge number into a tiny 32-bit box, it wraps around like a car odometer hitting 999999 and rolling back to 000000.',
    keyTakeaways: [
      'A Token is the smallest building block of code: Keywords (reserved like int, if), Identifiers (names), Constants (literals/const), Strings, Operators, and Punctuators.',
      'Identifier rules: letters, digits, or underscore _ ONLY; must NOT start with a digit; NO spaces or special symbols; case-sensitive (Score != score).',
      'Local variables live only inside their { } block and hide Global variables with the same name.',
      'Integers are fixed size (int is 4 bytes, max ~2.14 billion). Promote BEFORE multiplying (`1LL * a * b`) and cast `(double)a / b` BEFORE dividing!',
    ],
    conceptSteps: [
      {
        title: '1. Tokens, Identifiers & Constants',
        analogy:
          'Sentences are made of words and punctuation; C++ code is made of 6 kinds of Tokens.',
        explanation:
          'Keywords (`int`, `return`, `while`, `const`, `void`) are reserved words you can never steal as variable names. Identifiers are names you invent (`studentAge`, `_count`, `tax2`): they may use A-Z, a-z, 0-9, and `_`, but MUST NOT start with a digit or contain spaces/hyphens. A `const` variable cannot be reassigned after creation.',
        snippet: `#include <iostream>
using namespace std;

int main() {
    const double PI = 3.14159; // Read-only constant
    int radius2 = 5;           // Valid identifier
    // int 2radius = 5;        // INVALID: starts with digit!
    // int my-var = 5;         // INVALID: hyphen looks like minus!

    double area = PI * radius2 * radius2;
    cout << area << endl;
    return 0;
}`,
        symbolBreakdown: [
          { symbol: 'Token', meaning: 'Smallest meaningful piece: keyword, identifier, literal, operator' },
          { symbol: 'const', meaning: 'Locks a variable so later writes trigger a compiler error' },
          { symbol: 'Escape sequences', meaning: '\\n newline, \\t tab, \\" quote inside string, \\0 null byte' },
        ],
        rememberHook: 'Identifier rule: Letters, Digits, Underscore — NEVER start with a digit, NEVER use a keyword.',
      },
      {
        title: '2. Scope: Local vs Global Variables',
        analogy:
          'A Global variable is the town whiteboard everyone can read; a Local variable is a sticky note inside your own bedroom.',
        explanation:
          'Variables declared inside `{ ... }` (like inside `main()` or an `if` block) are Local: they are born when execution enters the block and destroyed at `}`. Uninitialized local variables contain random "garbage" values! Variables outside all functions are Global (automatically initialized to 0). If a local variable has the same name as a global, the local one wins inside that function (use `::name` to reach the global one).',
        snippet: `#include <iostream>
using namespace std;

int score = 100; // Global scope (starts at 0 if uninitialized)

int main() {
    int score = 25; // Local scope hides global 'score'
    cout << "Local score: " << score << "\\n";
    cout << "Global score: " << ::score << "\\n";
    return 0;
}`,
        symbolBreakdown: [
          { symbol: 'Global variable', meaning: 'Declared outside all functions; zero-initialized by default' },
          { symbol: 'Local variable', meaning: 'Declared inside {}; starts with GARBAGE unless you assign = ...' },
          { symbol: '::score', meaning: 'Scope resolution operator: explicitly grabs global score' },
        ],
        rememberHook: 'Local beats Global inside { }. Globals auto-start at 0; Locals auto-start as GARBAGE!',
      },
      {
        title: '3. Data Types, sizeof() & Integer Overflow',
        analogy:
          'Think of RAM sizes as box sizes: char = 1-egg carton (1 byte), int = 4-byte crate (up to ~2.1 billion), long long = 8-byte shipping container.',
        explanation:
          'Type modifiers (`short`, `long`, `signed`, `unsigned`) change the size or sign range. On 32/64-bit systems: `char` = 1 byte, `bool` = 1 byte, `int` = 4 bytes (~ -2e9 to +2e9), `long long` = 8 bytes (~ +/-9e18), `float` = 4 bytes (~7 digits), `double` = 8 bytes (~15 digits). DANGER: multiplying two big `int`s overflows BEFORE assignment! Fix it with `1LL * a * b`.',
        snippet: `#include <iostream>
using namespace std;

int main() {
    int a = 100000;
    int b = 100000;

    // BAD: a * b computes in 32-bit int FIRST and overflows!
    // long long wrong = a * b;

    // GOOD: 1LL upgrades the math to 64-bit BEFORE multiplying
    long long right = 1LL * a * b;
    cout << "sizeof(int)=" << sizeof(int)
         << " right=" << right << endl;
    return 0;
}`,
        symbolBreakdown: [
          { symbol: 'sizeof(T)', meaning: 'Compile-time operator returning byte size of a type or variable' },
          { symbol: '1LL * a * b', meaning: 'Forces 64-bit long long multiplication BEFORE overflow occurs' },
          { symbol: 'unsigned int', meaning: 'Non-negative integers only (doubles positive max to ~4.29B)' },
        ],
        rememberHook: 'Overflow happens AT the `*` sign, not at `=`. Put `1LL *` on the left!',
      },
      {
        title: '4. Type Casting (Implicit vs Explicit) & Classic enum',
        analogy:
          'Integer division `7 / 2` chops off `.5` before looking at the variable on the left. Putting `(double)` is telling C++: "Measure with decimals right now!"',
        explanation:
          'C++ converts smaller types up to larger types automatically during math (Implicit conversion: `int + double -> double`). When dividing two `int`s (`7 / 2`), C++ gives `3` (integer division!). Use a classic C-style cast `(double)a / b` to get `3.5`. Also use classic `enum` to give clean readable names to integer states instead of magic numbers.',
        snippet: `#include <iostream>
using namespace std;

enum TrafficLight { RED = 0, YELLOW = 1, GREEN = 2 };

int main() {
    int total = 7, count = 2;
    double avg = (double)total / count; // 3.5 instead of 3.0!

    TrafficLight light = GREEN;
    cout << "Avg=" << avg << " LightCode=" << light << endl;
    return 0;
}`,
        symbolBreakdown: [
          { symbol: '(double)a / b', meaning: 'Explicit cast converts a to double first so division keeps decimals' },
          { symbol: 'enum Name { ... }', meaning: 'Classic C++ named integer constants (default starts at 0)' },
        ],
        rememberHook: 'Write `(double)a / b`, NEVER `(double)(a / b)` (that casts AFTER chopping decimals!).',
      },
    ],
    memoryHooks: [
      {
        question: 'Why does `long long prod = 100000 * 100000;` fail when both operands are 32-bit ints?',
        answer: 'C++ multiplies both 32-bit ints FIRST, overflowing 2.14 billion before storing into prod. Multiply by `1LL *` first.',
      },
      {
        question: 'Why does `double x = 5 / 2;` store `2.0` instead of `2.5`?',
        answer: 'Because `5` and `2` are both ints, integer division runs first (`2`), then converts to `2.0`. Use `(double)5 / 2`.',
      },
      {
        question: 'What initial value does an uninitialized local `int x;` contain vs a global `int g;`?',
        answer: 'Local `x` holds unpredictable garbage data; global `g` is automatically initialized to `0`.',
      },
    ],
    predictBeforeRun: {
      prompt: 'Assume 32-bit `int` max is 2,147,483,647. What goes wrong in `long long p = a * b;` when `a = 50000` and `b = 50000`?',
      brokenCode: `#include <iostream>
using namespace std;

int main() {
    int a = 50000, b = 50000;
    long long p = a * b;
    cout << p << endl;
    return 0;
}`,
      fixedCode: `#include <iostream>
using namespace std;

int main() {
    int a = 50000, b = 50000;
    long long p = 1LL * a * b;
    cout << p << endl;
    return 0;
}`,
      options: [
        'Nothing, it prints 2500000000 because p is long long',
        'Signed 32-bit overflow happens during `a * b` BEFORE assigning to p',
        'Compiler error converting int to long long',
        'p truncates the leading zero',
      ],
      correctIndex: 1,
      explanation:
        '50000 * 50000 = 2,500,000,000 > 2,147,483,647! Because `a` and `b` are both `int`, the multiply runs in 32-bit signed math (Undefined Behavior / wraparound) before `long long` ever sees the result.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 3,
        caption: 'Global variable `limit` lives in Static memory initialized to 10.',
        codeExcerpt: 'int limit = 10;',
        cells: [
          { id: 'glob-limit', name: 'limit (global)', type: 'int', value: '10', address: '0x004020', region: 'static' },
        ],
      },
      {
        step: 2,
        line: 6,
        caption: 'Local `a`, `b`, and uninitialized `raw` are allocated on the Stack.',
        codeExcerpt: 'int a = 50000, b = 50000; int raw;',
        cells: [
          { id: 'glob-limit', name: 'limit (global)', type: 'int', value: '10', address: '0x004020', region: 'static' },
          { id: 'loc-a', name: 'a', type: 'int (4B)', value: '50000', address: '0x7ffe20', region: 'stack' },
          { id: 'loc-b', name: 'b', type: 'int (4B)', value: '50000', address: '0x7ffe24', region: 'stack' },
          { id: 'loc-raw', name: 'raw (uninit)', type: 'int (4B)', value: '?? garbage', address: '0x7ffe28', region: 'ub', note: 'Never read before initializing!' },
        ],
      },
      {
        step: 3,
        line: 7,
        caption: 'Using `1LL * a * b` widens the temporary result to an 8-byte (64-bit) long long safely.',
        codeExcerpt: 'long long prod = 1LL * a * b;',
        cells: [
          { id: 'loc-a', name: 'a', type: 'int (4B)', value: '50000', address: '0x7ffe20', region: 'stack' },
          { id: 'loc-b', name: 'b', type: 'int (4B)', value: '50000', address: '0x7ffe24', region: 'stack' },
          { id: 'loc-prod', name: 'prod', type: 'long long (8B)', value: '2500000000', address: '0x7ffe30', region: 'stack', note: 'Fits comfortably inside 64 bits!' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to safely compute the 64-bit product AND floating-point average of `a` and `b`:',
      lines: [
        'int a, b;',
        'cin >> a >> b;',
        'long long prod = 1LL * a * b;',
        'double avg = (double)(a + b) / 2;',
        'cout << prod << " " << avg << endl;',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Read a and b first, use 1LL* for prod, cast to (double) before / 2, then print.',
    },
    challenge: {
      title: 'Lab 2: Safe Multiplier & Precision Divider',
      prompt:
        'Read two integers `a` and `b` (`b != 0`). Print their exact 64-bit product (`long long`) followed by a space, then `(double)a / b` rounded to 2 decimal places (`fixed << setprecision(2)`).',
      starterFiles: {
        'main.cpp': `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;

    // TODO: compute safe 64-bit product and double ratio
    return 0;
}
`,
      },
      solutionCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    long long prod = 1LL * a * b;
    double ratio = (double)a / b;
    cout << prod << " " << fixed << setprecision(2) << ratio << "\\n";
    return 0;
}
`,
      testCases: [
        { id: 't1', tier: 'basic', label: 'Exact division (9 2)', stdin: '9 2', expectedStdout: '18 4.50' },
        { id: 't2', tier: 'stress', label: 'Large ints overflow check (100000 100000)', stdin: '100000 100000', expectedStdout: '10000000000 1.00' },
        { id: 't3', tier: 'edge', label: 'Negative fraction (-7 4)', stdin: '-7 4', expectedStdout: '-28 -1.75', isHidden: true },
      ],
      localSanitizerCommand: 'g++ -Wall -Wextra -fsanitize=undefined main.cpp -o app && ./app',
      bugTag: 'signed-overflow',
    },
    auditAi: {
      title: 'Catch the Overflow & Garbage Bugs',
      context: 'Select ALL buggy lines in this snippet.',
      lines: [
        '#include <iostream>',
        'using namespace std;',
        'int main() {',
        '    int x = 60000, y = 60000, bonus;',
        '    long long big = x * y;',
        '    double half = x / 2;',
        '    cout << big + bonus << " " << half << endl;',
        '    return 0;',
        '}',
      ],
      acceptedLines: [4, 5, 6],
      explanation:
        'Line 5 overflows 32-bit `x * y` before storing into `big`; Line 6 performs integer division `x / 2` before assigning to `double`; Line 7 reads uninitialized local `bonus` (garbage/UB!).',
      fixSnippet: `int x = 60000, y = 60000, bonus = 0;
long long big = 1LL * x * y;
double half = (double)x / 2;
cout << big + bonus << " " << half << endl;`,
      bugTag: 'uninitialized-var',
    },
    feynman: {
      question:
        'Why do C++ programmers write `1LL * a * b` instead of `long long c = a * b;` and `(double)a / b` instead of `double d = a / b;`?',
      rubricKeywords: ['before', 'int', 'overflow', 'truncate', '32-bit', 'decimal'],
      sampleChecklist: [
        'Expressions evaluate the right-hand side BEFORE looking at the variable type on the left.',
        'Two 32-bit ints overflow at * before being stored into long long.',
        'Two ints divide using integer division (chopping decimals) before being stored into double.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Byte sizes check: char(1), bool(1), short(2), int(4), float(4), double(8), long long(8).',
        'Identifier valid check: `_tax_1` is valid; `1_tax`, `float`, and `my tax` are invalid.',
      ],
      underTheHood: [
        'Why two’s complement? Negative integers store bit-inverted + 1 so hardware addition works identically for positive and negative numbers.',
      ],
    },
  },
  {
    id: 'ch-03',
    chapterNumber: 3,
    trackId: 1,
    title: 'Operators, Increment & Bitwise',
    subtitle: 'Pre/post ++/--, comma, ternary ?:, precedence & bitwise (&, |, ^, ~, <<, >>)',
    mentalModel:
      'Operators are actions on numbers. Notice timing (`++x` changes BEFORE giving you the ticket; `x++` hands you the old ticket first and updates second) and bit switches (`&` checks, `|` sets, `^` toggles, `<<` doubles).',
    keyTakeaways: [
      'Prefix `++x`: Increment FIRST, then use the new value. Postfix `x++`: Use the OLD value FIRST, then increment.',
      'Assignment shorthand (`x += 5`, `x *= 2`) modifies and stores in one step; Comma operator (`a = (x=3, x+5)`) runs left-to-right and returns the LAST expression.',
      'Ternary `(cond ? a : b)` is a 1-line expression chooser. Short-circuit `&&` stops on false; `||` stops on true.',
      'Bitwise operators work bit-by-bit: `&` AND (both 1), `|` OR (either 1), `^` XOR (different bits -> 1), `~` NOT (flip all bits), `<< k` multiply by 2^k, `>> k` divide by 2^k.',
    ],
    conceptSteps: [
      {
        title: '1. Arithmetic, Modulo % & Pre/Post ++/--',
        analogy:
          '`++i` is getting a raise BEFORE buying coffee; `i++` is buying coffee with today’s wallet and getting the raise right after.',
        explanation:
          'Standard math uses `+`, `-`, `*`, `/`, and `%` (remainder after integer division, e.g., `17 % 5 == 2`; works ONLY on integer types!). Prefix `++i` updates `i` immediately and returns the new value. Postfix `i++` saves a copy of the old value, increments `i`, and returns the old copy. NEVER modify the same variable twice in one expression like `i++ + ++i` (Undefined Behavior!).',
        snippet: `#include <iostream>
using namespace std;

int main() {
    int a = 5, b = 5;
    int pre  = ++a; // a becomes 6 FIRST, so pre = 6
    int post = b++; // post gets OLD 5, THEN b becomes 6

    cout << "a=" << a << " pre=" << pre << "\\n";
    cout << "b=" << b << " post=" << post << "\\n";
    cout << "Remainder 17 % 5 = " << (17 % 5) << endl;
    return 0;
}`,
        symbolBreakdown: [
          { symbol: '%', meaning: 'Modulo remainder (integers only! 17 % 5 = 2, even check: n % 2 == 0)' },
          { symbol: '++x / --x', meaning: 'Prefix: change FIRST, then evaluate' },
          { symbol: 'x++ / x--', meaning: 'Postfix: evaluate OLD value FIRST, then change' },
        ],
        rememberHook: 'Prefix = Change-then-Use. Postfix = Use-then-Change.',
      },
      {
        title: '2. Relational, Logical, Comma & Ternary ?:',
        analogy:
          'Comma `(step1, step2)` walks through chores left-to-right and hands you ONLY the last result; Ternary `(test ? yes : no)` is an inline fork in the road.',
        explanation:
          'Comparisons (`==`, `!=`, `<`, `>`, `<=`, `>=`) produce `1` (true) or `0` (false). Pitfall: `=` assigns while `==` compares! Logical `&&` (AND), `||` (OR), `!` (NOT) short-circuit: `x != 0 && 10 / x > 2` safely skips dividing by zero when `x == 0`. Comma operator `(a = 2, b = 3, a + b)` evaluates everything left-to-right and returns the rightmost value (`5`).',
        snippet: `#include <iostream>
using namespace std;

int main() {
    int x = 10, y = 25;
    int maxVal = (x > y) ? x : y;           // Ternary -> 25
    int commaRes = (x += 2, y += 5, x + y); // x=12, y=30, result=42

    cout << "max=" << maxVal << " comma=" << commaRes << endl;
    return 0;
}`,
        symbolBreakdown: [
          { symbol: '= vs ==', meaning: '= assigns a value; == checks equality (if (x = 0) is a classic bug!)' },
          { symbol: 'cond ? A : B', meaning: 'If cond is true, value is A; otherwise B' },
          { symbol: '(e1, e2, e3)', meaning: 'Evaluates all left-to-right; overall value is the RIGHTMOST e3' },
        ],
        rememberHook: 'Comma returns the RIGHTMOST expression; `&&` stops early on false; `||` stops early on true.',
      },
      {
        title: '3. Bitwise Operators (&, |, ^, ~, <<, >>)',
        analogy:
          'Imagine 8 light switches on a wall (1 byte = 8 bits). Bitwise operators flip individual switches without touching the neighbors.',
        explanation:
          '`&` (Bitwise AND): 1 only if BOTH bits are 1 (used to test flags or `n & 1` for odd/even). `|` (Bitwise OR): 1 if EITHER bit is 1 (turns switches ON). `^` (Bitwise XOR): 1 if bits are DIFFERENT (`x ^ x == 0` deletes duplicates!). `~` (NOT): flips every bit (`~0 == -1`). `<<` (Left Shift) slides bits left (fast multiply by 2^k). `>>` (Right Shift) slides bits right (divide by 2^k).',
        snippet: `#include <iostream>
using namespace std;

int main() {
    int a = 6; // binary 0110
    int b = 3; // binary 0011

    cout << "a & b = " << (a & b) << "\\n";   // 0010 = 2
    cout << "a | b = " << (a | b) << "\\n";   // 0111 = 7
    cout << "a ^ b = " << (a ^ b) << "\\n";   // 0101 = 5
    cout << "b << 2 = " << (b << 2) << "\\n"; // 1100 = 12 (3 * 4)
    cout << "a >> 1 = " << (a >> 1) << endl;  // 0011 = 3 (6 / 2)
    return 0;
}`,
        symbolBreakdown: [
          { symbol: 'a & b', meaning: 'Bitwise AND: both bits must be 1 (`n & 1` checks if odd)' },
          { symbol: 'a | b', meaning: 'Bitwise OR: turns bit ON if either operand has 1' },
          { symbol: 'a ^ b', meaning: 'Bitwise XOR: 1 when bits differ (`x ^ x == 0`)' },
          { symbol: '<< / >>', meaning: 'Left shift (x * 2^k) and Right shift (x / 2^k for non-negative)' },
        ],
        rememberHook: 'XOR = "eXclusive = different". `x ^ x` always vanishes to 0!',
      },
      {
        title: '4. Precedence, Associativity & Infix/Postfix/Prefix',
        analogy:
          'Just like BODMAS in school math, C++ follows a strict priority ladder — use parentheses `( )` whenever two operators compete.',
        explanation:
          'Unary (`++`, `--`, `!`, `~`) runs before `* / %`, which runs before `+ -`, which runs before shifts `<< >>` (TRAP: `cout << a + b;` works, `cout << (a & b);` needs parentheses because `<<` binds tighter than `&`!), before comparisons `< ==`, before bitwise `& ^ |`, before `&& ||`, before `?:`, before `=` and `,`. Note Infix (`A + B`), Prefix (`+ A B`), and Postfix (`A B +`) are the three standard expression notation styles.',
        snippet: `#include <iostream>
using namespace std;

int main() {
    int n = 5;
    // Trap: bitwise & has LOWER precedence than == and <<!
    bool isOdd = ((n & 1) == 1);
    cout << "Odd? " << isOdd << " Math: " << (2 + 3 * 4) << endl;
    return 0;
}`,
        symbolBreakdown: [
          { symbol: 'Parentheses ()', meaning: 'Highest precedence — always wrap bitwise expressions in ()' },
          { symbol: 'Infix / Prefix / Postfix', meaning: 'A+B (Infix), +AB (Prefix), AB+ (Postfix)' },
        ],
        rememberHook: 'ALWAYS wrap bitwise ops `(a & b)` in parentheses inside `==` or `cout <<`!',
      },
    ],
    memoryHooks: [
      {
        question: 'If `int x = 10;`, what does `int y = x++;` store in `y` and `x`?',
        answer: '`y` gets 10 (the OLD value), and `x` becomes 11 afterward.',
      },
      {
        question: 'What is `(a = 4, b = 7, a * b)` equal to?',
        answer: '28 — the comma operator evaluates left-to-right and returns only the rightmost expression.',
      },
      {
        question: 'Why must you write `if ((mask & 1) == 0)` instead of `if (mask & 1 == 0)`?',
        answer: '`==` has higher precedence than `&`, so `mask & (1 == 0)` would become `mask & 0` = always 0!',
      },
    ],
    predictBeforeRun: {
      prompt: 'Trace `x = 4`, `y = x++ + 10`, and `z = (mask & 1 == 1)`. Wait — what does the buggy `mask & 1 == 1` actually evaluate to for `mask = 2`?',
      brokenCode: `#include <iostream>
using namespace std;

int main() {
    int mask = 2; // binary 10 (even!)
    if (mask & 1 == 0) {
        cout << "Odd/Unexpected!" << endl;
    } else {
        cout << "Evaluated mask & 0 -> FALSE!" << endl;
    }
    return 0;
}`,
      fixedCode: `#include <iostream>
using namespace std;

int main() {
    int mask = 2; // binary 10 (even!)
    if ((mask & 1) == 0) {
        cout << "Even!" << endl;
    } else {
        cout << "Odd!" << endl;
    }
    return 0;
}`,
      options: [
        'Prints Odd/Unexpected!',
        'Prints Evaluated mask & 0 -> FALSE! because `1 == 0` runs BEFORE `&`',
        'Compiler error',
        'Throws runtime exception',
      ],
      correctIndex: 1,
      explanation:
        'Precedence trap! `==` binds tighter than `&`, so `mask & 1 == 0` becomes `2 & (1 == 0)` -> `2 & 0` -> `0` (false)! Wrapping `(mask & 1) == 0` fixes it.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 4,
        caption: 'Start with `x = 6` (binary 0110) and `y = 3` (binary 0011).',
        codeExcerpt: 'int x = 6, y = 3;',
        cells: [
          { id: 'vx', name: 'x', type: 'int', value: '6 (0110₂)', address: '0x7ffe20', region: 'stack' },
          { id: 'vy', name: 'y', type: 'int', value: '3 (0011₂)', address: '0x7ffe24', region: 'stack' },
        ],
      },
      {
        step: 2,
        line: 5,
        caption: 'Postfix `res = y++`: res receives OLD `y` (3), then `y` becomes 4.',
        codeExcerpt: 'int res = y++;',
        cells: [
          { id: 'vx', name: 'x', type: 'int', value: '6 (0110₂)', address: '0x7ffe20', region: 'stack' },
          { id: 'vy', name: 'y', type: 'int', value: '4 (0100₂)', address: '0x7ffe24', region: 'stack', note: 'Incremented AFTER yielding 3' },
          { id: 'vres', name: 'res', type: 'int', value: '3', address: '0x7ffe28', region: 'stack' },
        ],
      },
      {
        step: 3,
        line: 6,
        caption: 'XOR swap or combine: `x ^ y` checks differing bits (0110 ^ 0100 = 0010 -> 2).',
        codeExcerpt: 'int xorVal = x ^ y;',
        cells: [
          { id: 'vx', name: 'x', type: 'int', value: '6 (0110₂)', address: '0x7ffe20', region: 'stack' },
          { id: 'vy', name: 'y', type: 'int', value: '4 (0100₂)', address: '0x7ffe24', region: 'stack' },
          { id: 'vxor', name: 'xorVal', type: 'int', value: '2 (0010₂)', address: '0x7ffe2c', region: 'stack', note: 'Only bit-1 differs!' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order these lines to test parity using `(n & 1)`, double `n` with `<< 1`, and print both results:',
      lines: [
        'int n; cin >> n;',
        'const char* parity = ((n & 1) == 0) ? "EVEN" : "ODD";',
        'int doubled = (n << 1);',
        'cout << parity << " " << doubled << endl;',
      ],
      correctOrder: [0, 1, 2, 3],
      hint: 'Read n -> ternary parity check with (n & 1) -> left shift by 1 -> print.',
    },
    challenge: {
      title: 'Lab 3: Bitwise Switchboard & Ternary Analyzer',
      prompt:
        'Read two non-negative integers `a` and `b`. On line 1 print `(a & b)`, `(a | b)`, and `(a ^ b)` separated by spaces. On line 2 print `EVEN` if `a` is even or `ODD` if `a` is odd (using bitwise `&` and ternary `?:`), followed by a space and `(b << 1)`.',
      starterFiles: {
        'main.cpp': `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;

    // TODO: print bitwise AND, OR, XOR and parity + (b << 1)
    return 0;
}
`,
      },
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << (a & b) << " " << (a | b) << " " << (a ^ b) << "\\n";
    cout << (((a & 1) == 0) ? "EVEN" : "ODD") << " " << (b << 1) << "\\n";
    return 0;
}
`,
      testCases: [
        { id: 't1', tier: 'basic', label: '6 and 3', stdin: '6 3', expectedStdout: '2 7 5\nEVEN 6' },
        { id: 't2', tier: 'edge', label: '0 and 0', stdin: '0 0', expectedStdout: '0 0 0\nEVEN 0' },
        { id: 't3', tier: 'stress', label: '7 and 5', stdin: '7 5', expectedStdout: '5 7 2\nODD 10', isHidden: true },
      ],
      localSanitizerCommand: 'g++ -Wall -Wextra main.cpp -o app && ./app',
      bugTag: 'linker-syntax',
    },
    auditAi: {
      title: 'Spot Assignment vs Equality & Bitwise Precedence',
      context: 'Pick ALL lines with logic or undefined behavior traps.',
      lines: [
        'int a = 5, b = 3;',
        'if (a = 0) {',
        '    cout << "Zero" << endl;',
        '}',
        'int flag = a & 1 == 1;',
        'int k = b++ + ++b;',
      ],
      acceptedLines: [1, 4, 5],
      explanation:
        'Line 2 uses `=` instead of `==` (wipes `a` to 0 and is always false); Line 5 missing parentheses `(a & 1) == 1`; Line 6 modifies `b` twice in one unsequenced expression (Undefined Behavior!).',
      fixSnippet: `int a = 5, b = 3;
if (a == 0) {
    cout << "Zero" << endl;
}
int flag = ((a & 1) == 1);
int first = b++;
int second = ++b;
int k = first + second;`,
      bugTag: 'signed-overflow',
    },
    feynman: {
      question:
        'Explain the difference between `++i` and `i++`, AND explain what `&`, `|`, `^`, and `<<` do to the binary bits of a number.',
      rubricKeywords: ['before', 'after', 'old', 'new', 'and', 'xor', 'shift', 'bit'],
      sampleChecklist: [
        '++i increments first then returns the new value; i++ returns the old value then increments.',
        '& keeps 1 only where both bits are 1; | sets 1 if either is 1; ^ sets 1 where bits differ.',
        '<< k shifts bits left (multiplying by 2^k).',
      ],
    },
    drawers: {
      oaPatterns: [
        'Quick bitwise tricks: `(n & 1)` checks odd/even; `a ^ b ^ b == a`; `n & (n - 1) == 0` tests powers of 2 (for n > 0).',
        'Exam favorite: trace `int a = 3, b = 4; cout << (++a) + (b++);` -> prints 4 + 4 = 8, leaving a=4, b=5.',
      ],
      underTheHood: [
        'Avoid shifting negative numbers or shifting by >= 32 bits (`<< 32`), which is Undefined Behavior in C++.',
      ],
    },
  },
  {
    id: 'ch-04',
    chapterNumber: 4,
    trackId: 1,
    title: 'Control Flow: Conditions & Loops',
    subtitle: 'if-else ladder, switch-case, break/continue/goto, while, do-while, for & nested loops',
    mentalModel:
      'If statements are crossroads; loops are treadmills. Always know whether a treadmill checks the condition BEFORE your first step (`while` / `for`) or gives you ONE guaranteed step first (`do-while`).',
    keyTakeaways: [
      'Use `if / else if / else` for ranges (like grades >= 90); use `switch (intOrChar)` with `break;` after EVERY case (or execution "falls through" to the next case!).',
      '`while` and `for` are Entry-Controlled loops (check condition FIRST -> may run 0 times). `do-while` is Exit-Controlled (runs AT LEAST 1 time, ends with a semicolon `;`).',
      '`break` exits the nearest loop/switch completely; `continue` skips the rest of the current iteration and jumps to the next step; avoid `goto` except emergency exits.',
      'Nested loops run Inner Loop completely for EVERY single tick of the Outer Loop (total steps = Outer * Inner).',
    ],
    conceptSteps: [
      {
        title: '1. if, if-else, Nested if & else-if Ladder',
        analogy:
          'An `else-if` ladder is a coin sorter: the coin drops down through slots from top to bottom and stops at the FIRST matching slot.',
        explanation:
          'When you have mutually exclusive buckets (e.g., exam grades S, A, B, Fail), chain `if ... else if ... else` so ONLY ONE branch executes. Be careful of the "dangling else" trap: an `else` always pairs with the nearest preceding `if` unless `{ }` braces make your grouping explicit.',
        snippet: `#include <iostream>
using namespace std;

int main() {
    int marks = 84;
    if (marks >= 90) {
        cout << "Grade A+" << endl;
    } else if (marks >= 75) {
        cout << "Grade A" << endl;
    } else if (marks >= 50) {
        cout << "Pass" << endl;
    } else {
        cout << "Retry" << endl;
    }
    return 0;
}`,
        symbolBreakdown: [
          { symbol: 'else if', meaning: 'Only checked if ALL earlier conditions above were false' },
          { symbol: '{ } braces', meaning: 'Always wrap bodies in { } so extra lines never accidentally run outside if' },
        ],
        rememberHook: 'Put `{ }` around every `if` and `else` body — even 1-line bodies!',
      },
      {
        title: '2. switch-case, default & Fallthrough',
        analogy:
          '`switch` jumps straight to the matching floor in an elevator, then keeps walking DOWN every floor below unless you press `break;`!',
        explanation:
          '`switch (expr)` works ONLY on integral expressions (`int`, `char`, `enum`) — NEVER `float`/`double` or C-strings! Each `case` label must be a constant. Forgetting `break;` causes "fallthrough", running into the next `case`! Include `default:` at the bottom to handle unexpected values.',
        snippet: `#include <iostream>
using namespace std;

int main() {
    char op = '+';
    int a = 8, b = 2;

    switch (op) {
        case '+': cout << (a + b) << endl; break;
        case '-': cout << (a - b) << endl; break;
        case '*': cout << (a * b) << endl; break;
        default:  cout << "Unknown op" << endl; break;
    }
    return 0;
}`,
        symbolBreakdown: [
          { symbol: 'switch (int/char)', meaning: 'Jumps directly to matching constant case label' },
          { symbol: 'break;', meaning: 'Stops fallthrough and exits the switch block' },
          { symbol: 'default:', meaning: 'Runs if no case matches (like final else)' },
        ],
        rememberHook: 'No `break;` = Elevator keeps falling through into every case underneath!',
      },
      {
        title: '3. Entry vs Exit Loops + break / continue / goto',
        analogy:
          '`while` checks your ticket BEFORE entering the ride; `do-while` lets you take 1 ride first and asks for a ticket on the way out!',
        explanation:
          '`for (init; cond; update)` is best when you know the step count. `while (cond)` is best when waiting for a condition (e.g., digits of a number `while (n > 0)`). Both may execute 0 times if `cond` starts false. `do { ... } while (cond);` (note the `;`!) guarantees at least 1 pass — ideal for menus. Inside loops, `break` stops the loop; `continue` skips to the next iteration (wait: in `while`, update your counter BEFORE `continue` or you loop forever!). Avoid spaghetti `goto` in normal code.',
        snippet: `#include <iostream>
using namespace std;

int main() {
    int sum = 0;
    for (int i = 1; i <= 5; i++) {
        if (i == 3) continue; // skips adding 3
        sum += i;
    }
    cout << "Sum (1+2+4+5)=" << sum << "\\n";

    int x = 10;
    do {
        cout << "do-while ran once! x=" << x << endl;
    } while (x < 5); // FALSE on check, still ran 1 time!
    return 0;
}`,
        symbolBreakdown: [
          { symbol: 'while / for', meaning: 'Entry-controlled: condition tested FIRST (0 or more runs)' },
          { symbol: 'do { } while(c);', meaning: 'Exit-controlled: condition tested LAST (1 or more runs; ends with ;)' },
          { symbol: 'break / continue', meaning: 'break = exit loop completely; continue = jump to next iteration' },
        ],
        rememberHook: 'while/for = test at DOOR (0+). do-while = test at EXIT (1+ and ends with `;`).',
      },
      {
        title: '4. Nested Loops & Pattern Tracing',
        analogy:
          'Like a clock: the minute hand (Inner loop) spins all 60 ticks for EVERY single click of the hour hand (Outer loop).',
        explanation:
          'When you put one loop inside another, the outer loop controls ROWS (`i = 1..R`) and the inner loop controls COLUMNS (`j = 1..C`) on each row. Remember to print `"\\n"` after the inner loop finishes each row!',
        snippet: `#include <iostream>
using namespace std;

int main() {
    int n = 4;
    for (int row = 1; row <= n; row++) {
        for (int col = 1; col <= row; col++) {
            cout << "*";
        }
        cout << "\\n";
    }
    return 0;
}`,
        symbolBreakdown: [
          { symbol: 'Outer loop (row)', meaning: 'Moves line-by-line vertically' },
          { symbol: 'Inner loop (col)', meaning: 'Prints characters horizontally inside one row' },
          { symbol: 'Infinite loop bug', meaning: 'Forgetting `i++` or writing `for (int i=1; i>0; i++)` never stops!' },
        ],
        rememberHook: 'Outer = Rows, Inner = Columns, newline `\\n` right after the Inner loop.',
      },
    ],
    memoryHooks: [
      {
        question: 'Compare `while` vs `do-while` when the starting condition is FALSE.',
        answer: '`while` runs 0 times (entry-controlled); `do-while` runs 1 time (exit-controlled).',
      },
      {
        question: 'What types are allowed inside `switch (...)` in Classic C++?',
        answer: 'Only integral types (`int`, `char`, `enum`) — NOT `float`, `double`, or strings.',
      },
      {
        question: 'Why can `continue;` inside a `while` loop cause an infinite loop?',
        answer: 'If `i++` sits below `continue;`, jumping back to the loop header skips `i++` forever!',
      },
    ],
    predictBeforeRun: {
      prompt: 'Trace what prints when `choice = 1` in this `switch` statement missing `break;`!',
      brokenCode: `#include <iostream>
using namespace std;

int main() {
    int choice = 1;
    switch (choice) {
        case 1: cout << "One ";
        case 2: cout << "Two ";
        default: cout << "Other";
    }
    return 0;
}`,
      fixedCode: `#include <iostream>
using namespace std;

int main() {
    int choice = 1;
    switch (choice) {
        case 1: cout << "One"; break;
        case 2: cout << "Two"; break;
        default: cout << "Other"; break;
    }
    return 0;
}`,
      options: [
        'One ',
        'One Two Other (fallthrough through every label below!)',
        'Other',
        'Compiler error for missing break',
      ],
      correctIndex: 1,
      explanation:
        'Without `break;`, `switch` enters at `case 1:` and keeps falling straight through `case 2:` and `default:`!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 5,
        caption: 'Outer loop starts `row = 1`.',
        codeExcerpt: 'for (int row = 1; row <= 3; row++)',
        cells: [
          { id: 'vrow', name: 'row', type: 'int', value: '1', address: '0x7ffe20', region: 'stack' },
          { id: 'vsum', name: 'sum', type: 'int', value: '0', address: '0x7ffe24', region: 'stack' },
        ],
      },
      {
        step: 2,
        line: 6,
        caption: 'Inner loop runs `col = 1` while `row == 1` (`sum += 1`).',
        codeExcerpt: 'for (int col = 1; col <= row; col++) sum += col;',
        cells: [
          { id: 'vrow', name: 'row', type: 'int', value: '1', address: '0x7ffe20', region: 'stack' },
          { id: 'vcol', name: 'col', type: 'int', value: '1', address: '0x7ffe28', region: 'stack' },
          { id: 'vsum', name: 'sum', type: 'int', value: '1', address: '0x7ffe24', region: 'stack' },
        ],
      },
      {
        step: 3,
        line: 5,
        caption: 'Outer loop advances to `row = 2`; inner loop runs `col = 1, 2` (`sum` becomes 1 + 1 + 2 = 4).',
        codeExcerpt: 'row = 2 -> inner loop runs twice',
        cells: [
          { id: 'vrow', name: 'row', type: 'int', value: '2', address: '0x7ffe20', region: 'stack' },
          { id: 'vcol', name: 'col', type: 'int', value: '2', address: '0x7ffe28', region: 'stack', note: 'Destroys at inner }' },
          { id: 'vsum', name: 'sum', type: 'int', value: '4', address: '0x7ffe24', region: 'stack' },
        ],
      },
    ],
    parsons: {
      prompt: 'Arrange the lines to read `n` and compute the sum of its digits using a `while` loop:',
      lines: [
        'int n, digitSum = 0;',
        'cin >> n;',
        'while (n > 0) {',
        '    digitSum += (n % 10);',
        '    n /= 10;',
        '}',
        'cout << digitSum << endl;',
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6],
      hint: 'Grab last digit with n % 10, chop last digit with n /= 10, loop until n == 0.',
    },
    challenge: {
      title: 'Lab 4: Switch Calculator & Multiples Counter',
      prompt:
        'Read an integer `n` (`n >= 1`) and a char operator `op` (`+`, `*`, or any other character). Using `switch (op)`: if `+`, compute the sum `1 + 2 + ... + n` (skipping multiples of 3 with `continue`!); if `*`, compute `n` factorial (`1LL` up to `n`); otherwise compute the count of numbers in `1..n` divisible by 3. Print the single integer result.',
      starterFiles: {
        'main.cpp': `#include <iostream>
using namespace std;

int main() {
    int n;
    char op;
    cin >> n >> op;

    // TODO: switch(op) with for-loop logic and break;
    return 0;
}
`,
      },
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    char op;
    cin >> n >> op;

    switch (op) {
        case '+': {
            int sum = 0;
            for (int i = 1; i <= n; i++) {
                if (i % 3 == 0) continue;
                sum += i;
            }
            cout << sum << "\\n";
            break;
        }
        case '*': {
            long long fact = 1;
            for (int i = 1; i <= n; i++) {
                fact *= i;
            }
            cout << fact << "\\n";
            break;
        }
        default: {
            int cnt = 0;
            for (int i = 1; i <= n; i++) {
                if (i % 3 == 0) cnt++;
            }
            cout << cnt << "\\n";
            break;
        }
    }
    return 0;
}
`,
      testCases: [
        { id: 't1', tier: 'basic', label: 'Sum skipping multiples of 3 (6 +)', stdin: '6 +', expectedStdout: '12' },
        { id: 't2', tier: 'edge', label: 'Factorial 5 (5 *)', stdin: '5 *', expectedStdout: '120' },
        { id: 't3', tier: 'stress', label: 'Default divisible-by-3 count (10 ?)', stdin: '10 ?', expectedStdout: '3', isHidden: true },
      ],
      localSanitizerCommand: 'g++ -Wall -Wextra main.cpp -o app && ./app',
      bugTag: 'linker-syntax',
    },
    auditAi: {
      title: 'Spot Loop & Switch Traps',
      context: 'Pick ALL lines containing bugs in this control-flow snippet.',
      lines: [
        'int x = 1;',
        'for (int i = 0; i <= 5; i++); {',
        '    cout << i << endl;',
        '}',
        'while (x < 5) {',
        '    if (x == 3) continue;',
        '    x++;',
        '}',
      ],
      acceptedLines: [1, 2, 5],
      explanation:
        'Line 2 puts a stray semicolon `;` right after `for(...)`, turning the loop into an empty statement so `i` goes out of scope on Line 3! And Line 6 skips `x++` on Line 7 forever when `x == 3` (infinite loop).',
      fixSnippet: `for (int i = 0; i <= 5; i++) {
    cout << i << endl;
}
int x = 1;
while (x < 5) {
    if (x == 3) { x++; continue; }
    x++;
}`,
      bugTag: 'linker-syntax',
    },
    feynman: {
      question:
        'Explain the difference between `while` and `do-while`, why `switch` needs `break;`, and why `continue` inside a `while` loop needs extra care.',
      rubricKeywords: ['entry', 'exit', 'once', 'fallthrough', 'break', 'update'],
      sampleChecklist: [
        'while tests condition before running (0+ times); do-while tests after (1+ times).',
        'Without break;, execution falls through into subsequent case labels.',
        'continue in while jumps to condition check, skipping increment statements written below it.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Digit-peeling template: `while (n > 0) { int d = n % 10; ... n /= 10; }` solves Armstrong numbers, palindrome integers, and digit reversal.',
        'Watch for stray `;` after `if (...) ;` or `while (...) ;` — Classic MCQ trap!',
      ],
      underTheHood: [
        'Dense `switch` cases often compile into an O(1) jump table in assembly instead of an O(N) chain of comparisons.',
      ],
    },
  },
];
