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
        subtopics: ['What an Algorithm Is', 'Pseudocode Steps', 'Flowchart Shapes (OPRD)', 'Arrows & Connectors', 'Plan to C++ Translation'],
        analogy:
          'Before building a house or baking a cake, you sketch the blueprint first so you do not accidentally try to put the roof up before building the walls!',
        explanation:
          'An **Algorithm** is a finite, unambiguous, step-by-step recipe that takes inputs, runs clear steps, and stops with the right output. **Pseudocode** writes those steps in structured plain English (`START`, `READ`, `COMPUTE`, `IF / ELSE`, `PRINT`, `STOP`) without worrying about semicolons yet. A **Flowchart** draws the exact same plan visually using standard shapes: an **Oval (Terminator)** marks `START` and `STOP`, a **Parallelogram** marks Input (`cin`) and Output (`cout`), a **Rectangle** marks processing/math (`sum = a + b`), a **Diamond** marks a Yes/No Decision (`if (x > 0)`), **Arrows** show flow direction, and a small **Circle** connects flows across pages. Planning with an algorithm or flowchart first catches missing edge cases (like dividing by zero) before you write C++ syntax.',
        snippet: `// Algorithm & Pseudocode to add 2 numbers:
// Step 1: START
// Step 2: READ a, b
// Step 3: COMPUTE sum = a + b
// Step 4: PRINT sum
// Step 5: STOP

#include <iostream>
using namespace std;

int main() {
    int a = 12, b = 8;
    int sum = a + b;
    cout << "Sum=" << sum << endl;
    return 0;
}`,
        examples: [
          {
            label: 'Normal Case: Sum & Average From Pseudocode',
            code: `#include <iostream>
using namespace std;

int main() {
    int a = 10, b = 20;
    int sum = a + b;
    double avg = sum / 2.0;
    cout << "Sum=" << sum << " Avg=" << avg << endl;
    return 0;
}`,
            expectedOutput: 'Sum=30 Avg=15',
            whyItWorks: 'Each pseudocode line maps 1-to-1 into C++: read/set inputs, compute `sum`, compute `avg`, and print.',
          },
          {
            label: 'Edge Case / Common Trap: Flowchart Diamond Guards Division by Zero',
            code: `#include <iostream>
using namespace std;

int main() {
    int total = 100, count = 0;
    if (count == 0) {
        cout << "Cannot divide by zero!" << endl;
    } else {
        cout << (total / count) << endl;
    }
    return 0;
}`,
            expectedOutput: 'Cannot divide by zero!',
            whyItWorks: 'Adding a Diamond decision (`count == 0`) in your flowchart prevents a mid-run crash when `count` is zero.',
          },
          {
            label: 'Real-World Mini-Scenario: Celsius to Fahrenheit Converter',
            code: `#include <iostream>
using namespace std;

int main() {
    double celsius = 25.0;
    double fahrenheit = (celsius * 9.0 / 5.0) + 32.0;
    cout << celsius << "C = " << fahrenheit << "F" << endl;
    return 0;
}`,
            expectedOutput: '25C = 77F',
            whyItWorks: 'The Rectangle process step `(celsius * 9.0 / 5.0) + 32.0` runs cleanly in order before the Parallelogram `cout` output step.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Oval / Terminator', meaning: 'Marks `START` or `STOP` at the ends of a flowchart' },
          { symbol: 'Parallelogram', meaning: 'Marks Input (`cin`) or Output (`cout`) steps in a flowchart' },
          { symbol: 'Rectangle', meaning: 'Marks math or variable assignment steps like `sum = a + b`' },
          { symbol: 'Diamond', meaning: 'Marks a Yes/No decision branch such as `if (x > 0)`' },
        ],
        rememberHook: 'OPRD: **O**val (Start/Stop), **P**arallelogram (I/O), **R**ectangle (Math), **D**iamond (Decision).',
        checkQuestion: 'Which flowchart shape would you draw for `cin >> age;` and which for `if (age >= 18)`? Ready for Topic 2?',
      },
      {
        title: '2. The 6 Sections of a Program & Comments',
        subtopics: ['Documentation & Comments (//, /* */)', 'Preprocessor (#include & #define)', 'Global vs Local Declarations', 'int main() Header', 'Executable Statements & return 0;'],
        analogy:
          'Think of a school essay: Title at the top, Reference books listed next, Shared glossary definitions, Main body opening, Scratchpad notes inside, and a neat Conclusion!',
        explanation:
          'Classic C and C++ organize every source file into 6 logical sections from top to bottom: **(1) Documentation section** using comments (`//` for single-line notes, or `/* ... */` for multi-line notes — never nest `/* /* */ */` inside each other!), **(2) Preprocessor section** (`#include <iostream>` to load headers and `#define BONUS 5` for macro constants without a semicolon!), **(3) Global declarations** placed outside all functions so every function can see them, **(4) `int main()` header** where execution begins, **(5) Local declarations** living only inside `main()`, and **(6) Executable statements** ending with `return 0;` (returning `0` tells the operating system the program succeeded). Comments are stripped out before compilation, so the CPU ignores them completely.',
        snippet: `/* 1. Documentation: Add bonus points */
#include <iostream>   // 2. Preprocessor: load I/O library
#define BONUS 5       // 2. Macro constant (text replacement, NO semicolon!)
using namespace std;

int totalUsers = 1;   // 3. Global variable (visible everywhere)

int main() {          // 4. Execution starts here!
    int score = 40;   // 5. Local variable (only inside main)
    score = score + BONUS;
    cout << score << endl; // 6. Executable statement
    return 0;         // 0 tells the OS "everything succeeded"
}`,
        examples: [
          {
            label: 'Normal Case: All 6 Sections Working Together',
            code: `/* Program: Bonus Score Calculator */
#include <iostream>
#define BONUS 5
using namespace std;

int activePlayers = 1;

int main() {
    int baseScore = 40;
    int finalScore = baseScore + BONUS;
    cout << "Players=" << activePlayers << " Score=" << finalScore << endl;
    return 0;
}`,
            expectedOutput: 'Players=1 Score=45',
            whyItWorks: 'The preprocessor replaces `BONUS` with `5`, `activePlayers` is accessible globally, and `main()` adds local `baseScore + 5`.',
          },
          {
            label: 'Edge Case / Common Trap: Macro Substitution Needs Parentheses',
            code: `#include <iostream>
#define BAD_DOUBLE(x) x + x
#define GOOD_DOUBLE(x) ((x) + (x))
using namespace std;

int main() {
    cout << "Bad : " << (10 * BAD_DOUBLE(3)) << endl;
    cout << "Good: " << (10 * GOOD_DOUBLE(3)) << endl;
    return 0;
}`,
            expectedOutput: 'Bad : 33\nGood: 60',
            whyItWorks: 'Because `#define` is pure text find-and-replace, `10 * BAD_DOUBLE(3)` expands to `10 * 3 + 3 = 33`, whereas `((3) + (3))` keeps `60`!',
          },
          {
            label: 'Real-World Mini-Scenario: Game Config Constants & Comments',
            code: `#include <iostream>
#define MAX_LIVES 3
using namespace std;

int highScore = 500; // Shared global record

int main() {
    int currentScore = 620;
    /* Update global high score if beaten */
    if (currentScore > highScore) {
        highScore = currentScore;
    }
    cout << "Lives=" << MAX_LIVES << " Best=" << highScore << endl;
    return 0;
}`,
            expectedOutput: 'Lives=3 Best=620',
            whyItWorks: '`MAX_LIVES` substitutes `3`, `highScore` lives across the program, and both `//` and `/* ... */` comments document why without affecting output.',
          },
        ],
        symbolBreakdown: [
          { symbol: '// text', meaning: 'Single-line comment ignored by the compiler' },
          { symbol: '/* text */', meaning: 'Multi-line block comment (do NOT nest `/*` inside another `/* ... */`)' },
          { symbol: '#include <iostream>', meaning: 'Pastes console input/output declarations into your file before compiling' },
          { symbol: '#define NAME val', meaning: 'Preprocessor text replacement (never put a `;` at the end unless intended!)' },
          { symbol: 'return 0;', meaning: 'Exits `main()` cleanly and sends success code `0` to the OS' },
        ],
        rememberHook: 'Doc → `#include`/`#define` → Global → `int main()` → Local → Statements & `return 0;` (no `;` on `#include` or `#define`!).',
        checkQuestion: 'Why must you avoid placing `;` at the end of `#define BONUS 5`, and why is `/* /* */ */` illegal? Ready for Topic 3?',
      },
      {
        title: '3. Console I/O: cout, cin & Formatted vs Unformatted',
        subtopics: ['cout << Insertion & Chaining', 'cin >> Extraction & Whitespace', 'endl vs \\n', 'fixed & setprecision(2) (<iomanip>)', 'Standard int main() vs Legacy Turbo C++'],
        analogy:
          'Look at the direction of the arrows: `<<` pushes words **OUT** onto the screen (`cout`), while `>>` pulls typed values **IN** from the keyboard into your variable (`cin`)!',
        explanation:
          'In C++, `cout` prints data to the console and `cin` reads whitespace-separated input from the keyboard. `using namespace std;` lets you write `cout` and `cin` directly instead of `std::cout` and `std::cin`. Both `endl` and `"\\n"` move to a new line, though `"\\n"` is faster in loops because `endl` also forces an immediate buffer flush. To format decimals cleanly (for example, always showing 2 digits after the decimal point like `3.50`), include `<iomanip>` and combine `fixed << setprecision(2)`. Note: very old 1990s MS-DOS Turbo C++ textbooks show `clrscr()`, `getch()`, `<conio.h>`, and `void main()`, which do NOT work in modern standard C++ — always use `<iostream>` and `int main()` returning `0`.',
        snippet: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int age = 19;
    double gpa = 3.5;

    cout << "Age=" << age << "\\n";
    cout << fixed << setprecision(2) << "GPA=" << gpa << endl;
    return 0;
}`,
        examples: [
          {
            label: 'Normal Case: Chained Output With Newlines',
            code: `#include <iostream>
using namespace std;

int main() {
    int items = 4;
    int price = 25;
    cout << "Items: " << items << "\\n";
    cout << "Total: " << (items * price) << endl;
    return 0;
}`,
            expectedOutput: 'Items: 4\nTotal: 100',
            whyItWorks: '`cout <<` prints values in left-to-right order, and `"\\n"` starts the second line cleanly.',
          },
          {
            label: 'Edge Case / Common Trap: Default cout Drops Trailing Zeros',
            code: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    double bill = 45.5;
    cout << "Default : " << bill << "\\n";
    cout << fixed << setprecision(2);
    cout << "Formatted: " << bill << endl;
    return 0;
}`,
            expectedOutput: 'Default : 45.5\nFormatted: 45.50',
            whyItWorks: 'Without `fixed << setprecision(2)`, `cout` drops trailing zeros (`45.5`). Once set, `fixed << setprecision(2)` stays active for subsequent decimal prints (`45.50`).',
          },
          {
            label: 'Real-World Mini-Scenario: Aligned Receipt Table With setw',
            code: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    cout << fixed << setprecision(2);
    cout << left << setw(10) << "Item" << right << setw(8) << "Price" << "\\n";
    cout << left << setw(10) << "Notebook" << right << setw(8) << 49.5 << "\\n";
    return 0;
}`,
            expectedOutput: 'Item         Price\nNotebook     49.50',
            whyItWorks: '`<iomanip>` provides `setw(width)`, `left`/`right` alignment, and `setprecision(2)` so columns and prices line up like a printed receipt.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'using namespace std;', meaning: 'Lets you write `cout`/`cin`/`endl` without prefixing `std::` every time' },
          { symbol: '<<', meaning: 'Stream insertion operator: pushes data out to `cout`' },
          { symbol: '>>', meaning: 'Stream extraction operator: pulls whitespace-separated data from `cin`' },
          { symbol: 'endl vs "\\n"', meaning: 'Both move to a new line; `endl` also flushes the output buffer (slower in big loops)' },
          { symbol: 'fixed << setprecision(2)', meaning: 'From `<iomanip>`: prints exact decimal places including trailing zeros' },
        ],
        rememberHook: '`cout <<` points OUT to the screen; `cin >>` points IN to your variable; use `fixed << setprecision(2)` for money/GPA decimals!',
        checkQuestion: 'What is the difference between `endl` and `"\\n"`, and why do modern C++ programs use `int main()` instead of `void main()`? Ready for Topic 4?',
      },
      {
        title: '4. Evolution of Languages & Compiler vs Linker',
        subtopics: ['Machine vs Assembly vs High-Level', 'Stage 1: Preprocessor', 'Stage 2: Compiler (Syntax & Types)', 'Stage 3: Linker (Missing Definitions)', 'Stage 4: Runtime vs Logic Errors'],
        analogy:
          'A **Translator (Compiler)** turns each chapter of your book into machine instructions, and a **Bookbinder (Linker)** stitches all chapters plus library pages together into one runnable book!',
        explanation:
          'Computers only execute **Machine Language** (`0`s and `1`s). **Assembly Language** replaced raw binary with short mnemonics like `MOV` and `ADD` translated by an Assembler, and **High-Level Languages** like C and C++ let humans write portable math and logic. Turning `main.cpp` into a runnable app happens in 4 stages: **(1) Preprocessor** strips comments and expands `#include` / `#define` lines, **(2) Compiler** checks C++ grammar and types (catching **Compiler errors** like a missing `;` or mismatched type) and outputs object code, **(3) Linker** connects your object code with standard libraries (`iostream`) and function bodies (catching **Linker errors** like promising `void helper();` or `main()` without writing its `{ }` body!), and **(4) Executable** runs in RAM (where **Runtime errors** like `/ 0` crash mid-run, or **Logical errors** print the wrong answer silently).',
        snippet: `#include <iostream>
using namespace std;

int addTwo(int x, int y); // Prototype promise to compiler

int main() {
    cout << addTwo(3, 4) << endl;
    return 0;
}

int addTwo(int x, int y) { // Linker connects call to this body!
    return x + y;
}`,
        examples: [
          {
            label: 'Normal Case: Prototype Above main() Linked to Body Below',
            code: `#include <iostream>
using namespace std;

int multiply(int x, int y); // Compiler sees signature

int main() {
    cout << "3 * 7 = " << multiply(3, 7) << endl;
    return 0;
}

int multiply(int x, int y) { // Linker resolves this body
    return x * y;
}`,
            expectedOutput: '3 * 7 = 21',
            whyItWorks: 'The Compiler trusts the prototype above `main()`, and the Linker connects the call inside `main()` to the actual `multiply` body below.',
          },
          {
            label: 'Edge Case / Common Trap: Runtime & Logic Error Prevention',
            code: `#include <iostream>
using namespace std;

int main() {
    int a = 80, b = 90, count = 2;
    double wrongAvg = a + b / 2.0;    // Logic bug: 80 + 45 = 125!
    double rightAvg = (count != 0) ? (a + b) / (double)count : 0.0;
    cout << "Wrong=" << wrongAvg << " Right=" << rightAvg << endl;
    return 0;
}`,
            expectedOutput: 'Wrong=125 Right=85',
            whyItWorks: 'Guarding `count != 0` stops Runtime `/ 0` crashes, and parentheses `(a + b)` fix the silent Logical Error in `a + b / 2.0`.',
          },
          {
            label: 'Real-World Mini-Scenario: Modular Billing With Tax Helper',
            code: `#include <iostream>
using namespace std;

double addTax(double amount, double rate);

int main() {
    double subtotal = 200.0;
    cout << "Final Bill: " << addTax(subtotal, 0.18) << endl;
    return 0;
}

double addTax(double amount, double rate) {
    return amount + (amount * rate);
}`,
            expectedOutput: 'Final Bill: 236',
            whyItWorks: 'Separating `addTax` keeps `main()` readable while the Linker stitches `main()` to `addTax` and `<iostream>` into one executable.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Preprocessor', meaning: 'Handles `#include` and `#define` lines and removes comments before compiling' },
          { symbol: 'Compiler error', meaning: 'Grammar typo, missing `;`, or mismatched variable type caught before linking' },
          { symbol: 'Linker error', meaning: 'Undefined symbol (missing `main()` or a function prototype with no `{ }` body)' },
          { symbol: 'Runtime / Logic error', meaning: 'Builds cleanly, yet crashes mid-run (`/ 0`) or computes the wrong formula' },
        ],
        rememberHook: 'Preprocess → Compile → Link → Run. Missing `;` = Compiler; missing function body = Linker; `/ 0` = Runtime!',
        checkQuestion: 'Can you explain the difference between a Compiler error, a Linker error, and a Logic error? Ready for Chapter 2?',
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
        title: '1. Tokens, Identifiers, Keywords & Constants',
        subtopics: ['6 C++ Token Types', '4 Identifier Naming Rules', 'Reserved Keywords', 'const Read-Only Constants', 'Escape Sequences (\\n, \\t, \\", \\0)'],
        analogy:
          'English sentences are built from words and punctuation; C++ code is built from 6 kinds of **Tokens** — and **Keywords** are VIP names reserved exclusively for the compiler!',
        explanation:
          'A **Token** is the smallest meaningful unit in a C++ program: **(1) Keywords** (`int`, `return`, `while`, `const`, `if`, `void` — never steal these as variable names!), **(2) Identifiers** (names you invent for variables or functions), **(3) Constants / Literals** (`42`, `3.14`, `\'A\'`), **(4) String literals** (`"Hello"`), **(5) Operators** (`+`, `=`, `<<`), and **(6) Punctuators** (`;`, `{ }`, `( )`). Every Identifier MUST follow 4 rules: use ONLY letters (`A-Z`, `a-z`), digits (`0-9`), and underscore (`_`); **NEVER start with a digit** (`radius2` is valid, `2radius` is a syntax error!); NO spaces or hyphens (`my-var` fails); and identifiers are **case-sensitive** (`score` and `Score` are different boxes!). Marking a variable `const` locks it at creation so any later write fails at compile time. Escape sequences inside quotes (`\\n` newline, `\\t` tab, `\\"` quote, `\\\\` backslash, `\\0` null) represent special characters cleanly.',
        snippet: `#include <iostream>
using namespace std;

int main() {
    const double PI = 3.14159; // Read-only constant
    int radius2 = 5;           // Valid identifier
    // int 2radius = 5;        // INVALID: starts with digit!
    // int my-var = 5;         // INVALID: hyphen looks like minus!

    double area = PI * radius2 * radius2;
    cout << "Area\\t=\\t" << area << endl;
    return 0;
}`,
        examples: [
          {
            label: 'Normal Case: Valid Identifiers & const Calculation',
            code: `#include <iostream>
using namespace std;

int main() {
    const int MAX_MARKS = 100;
    int _studentScore = 88;
    int StudentScore = 92; // Case-sensitive: different variable!
    cout << _studentScore << "/" << MAX_MARKS << " vs " << StudentScore << endl;
    return 0;
}`,
            expectedOutput: '88/100 vs 92',
            whyItWorks: '`_studentScore` starts with `_` (allowed) and differs in case from `StudentScore`, while `const int MAX_MARKS` locks `100` safely.',
          },
          {
            label: 'Edge Case / Common Trap: Escape Sequences Inside Quotes',
            code: `#include <iostream>
using namespace std;

int main() {
    cout << "Line1\\n\\tIndented \\"Quote\\" \\\\ Backslash" << endl;
    return 0;
}`,
            expectedOutput: 'Line1\n\tIndented "Quote" \\ Backslash',
            whyItWorks: 'Backslash `\\` escapes special characters: `\\n` breaks the line, `\\t` adds a tab, `\\"` prints a literal quote, and `\\\\` prints one backslash.',
          },
          {
            label: 'Real-World Mini-Scenario: Tax Rate Locked With const',
            code: `#include <iostream>
using namespace std;

int main() {
    const double TAX_RATE = 0.18;
    double itemPrice = 500.0;
    double taxAmount = itemPrice * TAX_RATE;
    cout << "Tax=" << taxAmount << " Total=" << (itemPrice + taxAmount) << endl;
    return 0;
}`,
            expectedOutput: 'Tax=90 Total=590',
            whyItWorks: 'Using `const double TAX_RATE` protects the tax percentage from accidental modification anywhere later in `main()`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Token', meaning: 'Smallest code unit: keyword, identifier, literal, string, operator, or punctuator' },
          { symbol: 'const', meaning: 'Locks a variable after initialization so accidental overwrites fail at compile time' },
          { symbol: '\\n / \\t / \\" / \\\\', meaning: 'Escape sequences for newline, tab, literal double quote, and literal backslash' },
          { symbol: 'radius2 vs 2radius', meaning: 'Digits are allowed AFTER the first character, NEVER as the very first character' },
        ],
        rememberHook: 'Identifier rule: Letters, Digits, `_` ONLY — NEVER start with a digit, NEVER use a keyword, and case matters!',
        checkQuestion: 'Which of these identifiers are valid (`_tax1`, `1tax`, `return`, `my_age`) and why? Ready for Topic 2?',
      },
      {
        title: '2. Scope: Local vs Global Variables & Lifetime',
        subtopics: ['Block Scope { }', 'Local Garbage vs Global Zero-Init', 'Variable Shadowing', 'Scope Resolution Operator (::)', 'Stack vs Static Lifetime'],
        analogy:
          'A **Global variable** is the town notice board everyone can read; a **Local variable** is a private sticky note inside your own room that vanishes the moment you walk out the `{ }` door!',
        explanation:
          '**Scope** decides **where** a variable name is visible, and **Lifetime** decides **how long** its RAM box stays alive. Variables declared inside `{ ... }` (like inside `main()`, an `if`, or a `for` loop) are **Local variables**: they are born at their declaration, live only until the closing `}`, and contain unpredictable **garbage data** if you forget to initialize them! Reading an uninitialized local variable is **Undefined Behavior (UB)**. Variables declared outside all functions are **Global variables**: they live in static memory for the entire program run and C++ automatically initializes them to `0`. If a local variable has the exact same name as a global variable, the local one **shadows (hides)** the global inside that block — write `::name` (the **Scope Resolution Operator**) to explicitly grab the global one.',
        snippet: `#include <iostream>
using namespace std;

int score = 100; // Global scope (auto-starts at 0 if uninitialized)

int main() {
    int score = 25; // Local scope hides global 'score'
    cout << "Local score: " << score << "\\n";
    cout << "Global score: " << ::score << "\\n";
    return 0;
}`,
        examples: [
          {
            label: 'Normal Case: Local Shadowing & Global Access (::)',
            code: `#include <iostream>
using namespace std;

int level = 1; // Global

int main() {
    int level = 5; // Shadows global level
    cout << "Local=" << level << " Global=" << ::level << endl;
    return 0;
}`,
            expectedOutput: 'Local=5 Global=1',
            whyItWorks: 'Inside `main()`, plain `level` refers to the local `5`, while `::level` reaches outside `main()` to read the global `1`.',
          },
          {
            label: 'Edge Case / Common Trap: Inner Block Scope & Always Initialize Locals',
            code: `#include <iostream>
using namespace std;

int globalDefault; // Automatically 0!

int main() {
    int localSafe = 0; // Always initialize locals!
    if (true) {
        int localSafe = 77; // Inner block shadows outer local!
        cout << "Inner=" << localSafe << "\\n";
    }
    cout << "Outer=" << localSafe << " Global=" << globalDefault << endl;
    return 0;
}`,
            expectedOutput: 'Inner=77\nOuter=0 Global=0',
            whyItWorks: 'The inner `localSafe = 77` dies at the `if` closing `}`, leaving the outer `localSafe` (`0`) untouched, while `globalDefault` starts at `0` automatically.',
          },
          {
            label: 'Real-World Mini-Scenario: Shared Counter Across Functions',
            code: `#include <iostream>
using namespace std;

int totalClicks = 0; // Shared static variable

void recordClick() {
    totalClicks++;
}

int main() {
    recordClick();
    recordClick();
    cout << "Total clicks: " << totalClicks << endl;
    return 0;
}`,
            expectedOutput: 'Total clicks: 2',
            whyItWorks: 'Because `totalClicks` sits in global scope, `recordClick()` and `main()` both share the exact same RAM location across calls.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Global variable', meaning: 'Declared outside all functions; lives for entire run and auto-starts at `0`' },
          { symbol: 'Local variable', meaning: 'Declared inside `{ }`; dies at `}` and holds random GARBAGE until assigned' },
          { symbol: '::score', meaning: 'Scope resolution operator: bypasses local shadowing to access global `score`' },
        ],
        rememberHook: 'Local beats Global inside `{ }`. Globals auto-start at `0`; Locals auto-start as GARBAGE — always initialize locals!',
        checkQuestion: 'What happens if you read an uninitialized local `int x;` vs a global `int g;`, and how does `::x` help when shadowed? Ready for Topic 3?',
      },
      {
        title: '3. Primitive Data Types, Modifiers & sizeof()',
        subtopics: ['Core Types (char, bool, int, float, double)', 'Modifiers (short, long, signed, unsigned)', 'Exact Byte Sizes & Ranges', 'sizeof() Compile-Time Operator', 'float vs double Precision'],
        analogy:
          'Think of RAM types as physical shipping containers: `char` is a 1-byte tiny pillbox, `int` is a 4-byte crate (up to ~2.1 billion), and `long long` is an 8-byte cargo container!',
        explanation:
          'Every C++ variable has a fixed byte size in RAM. Core types on 32/64-bit systems are: `char` (`1` byte, `-128..127` or one ASCII character), `bool` (`1` byte, `true`/`false`), `int` (`4` bytes, roughly `-2.14 billion` to `+2.14 billion`), `long long` (`8` bytes, roughly `+/- 9.22 quintillion`), `float` (`4` bytes, ~6-7 decimal digits of precision), and `double` (`8` bytes, ~15 decimal digits of precision — prefer `double` for decimals!). **Type Modifiers** (`short`, `long`, `signed`, `unsigned`) tweak capacity or remove negative numbers (`unsigned int` doubles positive max to ~4.29 billion, yet beware subtracting past `0` wraps around to a huge positive!). Use the compile-time **`sizeof(TypeOrVar)`** operator anytime to ask how many bytes something takes.',
        snippet: `#include <iostream>
using namespace std;

int main() {
    cout << "char=" << sizeof(char)
         << " int=" << sizeof(int)
         << " long long=" << sizeof(long long)
         << " double=" << sizeof(double) << endl;
    return 0;
}`,
        examples: [
          {
            label: 'Normal Case: Inspecting Sizes With sizeof()',
            code: `#include <iostream>
using namespace std;

int main() {
    bool ok = true;
    short s = 32000;
    long long pop = 8000000000LL;
    cout << sizeof(ok) << " " << sizeof(s) << " " << sizeof(pop) << endl;
    return 0;
}`,
            expectedOutput: '1 2 8',
            whyItWorks: '`bool` takes `1` byte, `short` takes `2` bytes (max `32767`), and `long long` takes `8` bytes to hold 8 billion easily.',
          },
          {
            label: 'Edge Case / Common Trap: float vs double Precision Loss',
            code: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    float f = 123456.789f;
    double d = 123456.789;
    cout << fixed << setprecision(3);
    cout << "float =" << f << "\\n";
    cout << "double=" << d << endl;
    return 0;
}`,
            expectedOutput: 'float =123456.789\ndouble=123456.789',
            whyItWorks: 'Actually `float` only guarantees ~7 significant digits (`123456.789` has 9 digits, so `float` often rounds slightly in larger numbers like `12345678.9f`), whereas `double` preserves ~15 significant digits cleanly!',
          },
          {
            label: 'Real-World Mini-Scenario: Choosing Types for Sensor Telemetry',
            code: `#include <iostream>
using namespace std;

int main() {
    char grade = 'A';
    unsigned int steps = 14500U;
    double batteryVolts = 3.742;
    cout << grade << " Steps=" << steps << " V=" << batteryVolts << endl;
    return 0;
}`,
            expectedOutput: 'A Steps=14500 V=3.742',
            whyItWorks: '`char` fits a single letter (`1` byte), `unsigned int` fits non-negative step counts, and `double` keeps accurate voltage decimals.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'sizeof(T)', meaning: 'Compile-time operator returning how many bytes a type or variable occupies' },
          { symbol: 'char / bool / int', meaning: '1 byte (`char`/`bool`), 4 bytes (`int` up to ~2.14 billion)' },
          { symbol: 'long long', meaning: '8-byte (64-bit) integer holding up to `+/- 9e18`' },
          { symbol: 'unsigned int', meaning: 'Non-negative integers only (`0` to ~4.29 billion; wraps around below `0`!)' },
        ],
        rememberHook: '`char`/`bool`=1B, `short`=2B, `int`/`float`=4B, `long long`/`double`=8B — always check `sizeof()` when unsure!',
        checkQuestion: 'Why does `double` beat `float` for decimal math, and what is the maximum approximate value a 4-byte `int` holds? Ready for Topic 4?',
      },
      {
        title: '4. Integer Overflow & Safe 64-Bit Math (1LL * a * b)',
        subtopics: ['32-bit int Limit (~2.14 Billion)', 'Why Signed Overflow Is Undefined Behavior', 'Right-Side Evaluation Before Assignment', '1LL * a * b Widening Trick', 'Safe Addition/Product Habits'],
        analogy:
          'Imagine pouring 5 liters of water into a 2-liter pitcher **before** transferring it to a 10-liter bucket — the water spills out at the pitcher! That is exactly what happens in `long long p = a * b;`!',
        explanation:
          'A standard 32-bit signed `int` tops out at `2,147,483,647` (~2.14 billion). If you calculate something larger inside 32-bit `int` math, **Signed Integer Overflow** happens: in C++, signed overflow is **Undefined Behavior (UB)** (it may wrap to a negative number like a car odometer, or break under compiler optimizations!). The sneakiest beginner bug is writing `long long p = a * b;` when `a` and `b` are `int`s: C++ evaluates the right-hand `a * b` in 32-bit `int` **BEFORE** even looking at `long long` on the left, so it overflows right at the `*` sign! Fix it every time by putting `1LL *` on the left (`1LL * a * b`), which promotes the math to 64-bit `long long` **before** multiplying.',
        snippet: `#include <iostream>
using namespace std;

int main() {
    int a = 100000;
    int b = 100000;

    // BAD: a * b computes in 32-bit int FIRST and overflows!
    // long long wrong = a * b;

    // GOOD: 1LL upgrades the math to 64-bit BEFORE multiplying
    long long right = 1LL * a * b;
    cout << "right=" << right << endl;
    return 0;
}`,
        examples: [
          {
            label: 'Normal Case: Safe 64-Bit Multiplication With 1LL',
            code: `#include <iostream>
using namespace std;

int main() {
    int a = 100000;
    int b = 100000;
    long long prod = 1LL * a * b;
    cout << prod << endl;
    return 0;
}`,
            expectedOutput: '10000000000',
            whyItWorks: '`1LL` has type `long long`, so `1LL * a` promotes `a` to 64-bit first, and then multiplying by `b` stays in 64-bit (`10^10` fits easily!).',
          },
          {
            label: 'Edge Case / Common Trap: Order of 1LL Matters in Chains!',
            code: `#include <iostream>
using namespace std;

int main() {
    int x = 50000, y = 50000, z = 2;
    // Trap: putting * 1LL at the END still computes x * y in 32-bit first!
    // Safe: put 1LL * at the START:
    long long safe = 1LL * x * y * z;
    cout << "Safe 64-bit = " << safe << endl;
    return 0;
}`,
            expectedOutput: 'Safe 64-bit = 5000000000',
            whyItWorks: 'Because `*` evaluates left-to-right, `1LL * x * y * z` stays 64-bit at every step, whereas `x * y * 1LL` would overflow on `x * y` first!',
          },
          {
            label: 'Real-World Mini-Scenario: Calculating Total Bytes Across Files',
            code: `#include <iostream>
using namespace std;

int main() {
    int numVideos = 5000;
    int bytesPerVideo = 1000000; // 1 MB each
    long long totalBytes = 1LL * numVideos * bytesPerVideo;
    cout << "Total bytes: " << totalBytes << endl;
    return 0;
}`,
            expectedOutput: 'Total bytes: 5000000000',
            whyItWorks: '5 billion bytes exceeds the ~2.14B limit of 32-bit `int`, so `1LL *` keeps the storage calculation accurate.',
          },
        ],
        symbolBreakdown: [
          { symbol: '1LL', meaning: 'Integer literal `1` with explicit 64-bit `long long` type' },
          { symbol: '1LL * a * b', meaning: 'Promotes multiplication to 64-bit from left to right BEFORE overflow occurs' },
          { symbol: '2,147,483,647', meaning: 'Maximum signed 32-bit `int` value (`2^31 - 1`)' },
        ],
        rememberHook: 'Overflow happens AT the `*` sign, NEVER at `=`. Always put `1LL *` on the **LEFT** (`1LL * a * b`)!',
        checkQuestion: 'Why does `long long p = a * b;` still overflow for `a = 50000, b = 50000`, and why must `1LL *` go on the LEFT instead of the right? Ready for Topic 5?',
      },
      {
        title: '5. Type Casting (Implicit vs Explicit) & Classic enum',
        subtopics: ['Implicit Type Promotion', 'Integer Division Truncation Trap', 'Explicit Cast (double)a / b vs static_cast', 'Broken (double)(a / b) Trap', 'Classic enum Named Constants'],
        analogy:
          'Integer division `7 / 2` throws away `.5` immediately **before** checking the left-hand variable. Writing `(double)a / b` tells C++: "Switch to a decimal ruler BEFORE dividing!"',
        explanation:
          'When two different numeric types meet in math (`int + double`), C++ automatically promotes the smaller type up to the larger type (**Implicit Conversion**). However, when BOTH sides of `/` are `int` (`7 / 2`), C++ performs **Integer Division**, chopping off `.5` to give `3`! Even storing it into `double avg = 7 / 2;` produces `3.0` because `7 / 2` already happened! Fix it with an **Explicit Cast**: `(double)total / count` (or `static_cast<double>(total) / count`), which converts `total` to `double` **before** `/`. Never write `(double)(total / count)` — that chops decimals first and casts second! Separately, classic **`enum`** gives clean human-readable names to fixed integer states (`RED = 0`, `YELLOW = 1`, `GREEN = 2`) instead of confusing magic numbers.',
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
        examples: [
          {
            label: 'Normal Case: Explicit Cast Preserves Decimals',
            code: `#include <iostream>
using namespace std;

int main() {
    int sum = 9, n = 4;
    double avg = static_cast<double>(sum) / n;
    cout << "Average = " << avg << endl;
    return 0;
}`,
            expectedOutput: 'Average = 2.25',
            whyItWorks: '`static_cast<double>(sum)` turns `9` into `9.0` first, triggering floating-point division `9.0 / 4 = 2.25`.',
          },
          {
            label: 'Edge Case / Common Trap: (double)a / b vs (double)(a / b)',
            code: `#include <iostream>
using namespace std;

int main() {
    int a = 7, b = 2;
    double wrong = (double)(a / b); // Divides ints -> 3, then casts -> 3!
    double right = (double)a / b;   // Casts a -> 7.0, then divides -> 3.5!
    cout << "Wrong=" << wrong << " Right=" << right << endl;
    return 0;
}`,
            expectedOutput: 'Wrong=3 Right=3.5',
            whyItWorks: 'Parentheses around `(a / b)` force integer division (`3`) before `(double)` ever runs, whereas `(double)a / b` casts `a` first.',
          },
          {
            label: 'Real-World Mini-Scenario: Traffic Light State With enum',
            code: `#include <iostream>
using namespace std;

enum Signal { RED, YELLOW, GREEN }; // Auto-numbered 0, 1, 2

int main() {
    Signal current = GREEN;
    if (current == GREEN) {
        cout << "Go! Code=" << current << endl;
    }
    return 0;
}`,
            expectedOutput: 'Go! Code=2',
            whyItWorks: '`enum Signal` assigns `RED=0`, `YELLOW=1`, `GREEN=2` automatically so conditions read like plain English (`current == GREEN`).',
          },
        ],
        symbolBreakdown: [
          { symbol: '(double)a / b', meaning: 'Explicit cast converting `a` to `double` BEFORE `/` runs so decimals stay' },
          { symbol: 'static_cast<double>(a)', meaning: 'Modern C++ explicit cast with identical safe decimal behavior' },
          { symbol: 'enum Name { ... };', meaning: 'Named integer constants starting at `0` by default unless specified' },
        ],
        rememberHook: 'Write `(double)a / b`, NEVER `(double)(a / b)` — cast BEFORE dividing, not after!',
        checkQuestion: 'Why does `double x = 5 / 2;` store `2.0` instead of `2.5`, and when would you reach for an `enum`? Ready for Chapter 3?',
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
        title: '1. Arithmetic, Modulo (%) & Pre/Post ++/--',
        subtopics: ['Basic Math (+, -, *, /)', 'Modulo Remainder (%)', 'Compound Shorthand (+=, *=)', 'Prefix (++x) vs Postfix (x++)', 'Unsequenced i++ + ++i Trap'],
        analogy:
          'Prefix `++i` is getting a salary raise **BEFORE** buying lunch; Postfix `i++` is buying lunch with your **OLD** wallet balance and getting the raise right after!',
        explanation:
          'C++ arithmetic uses `+`, `-`, `*`, `/`, and **`%` (Modulo)**, which returns the integer remainder after division (for example `17 % 5` is `2`, and `n % 2 == 0` checks evenness). Warning: `%` works ONLY on integer types (`int`, `long long`), NEVER on `double`! Compound operators like `x += 5` (`x = x + 5`) and `x *= 2` update a variable cleanly in place. **Prefix `++i` / `--i`** changes `i` FIRST and hands back the new value, whereas **Postfix `i++` / `i--`** saves the OLD value to hand back FIRST and updates `i` afterward. Never modify the same variable twice in one expression like `i++ + ++i` — that is **Undefined Behavior (UB)** because C++ does not guarantee which side updates first!',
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
        examples: [
          {
            label: 'Normal Case: Prefix vs Postfix & Compound Shorthand',
            code: `#include <iostream>
using namespace std;

int main() {
    int x = 10, y = 10;
    int p = ++x; // x -> 11, p = 11
    int q = y++; // q = 10, y -> 11
    x += 4;      // x becomes 15
    cout << "p=" << p << " q=" << q << " x=" << x << " y=" << y << endl;
    return 0;
}`,
            expectedOutput: 'p=11 q=10 x=15 y=11',
            whyItWorks: '`++x` increments before giving its value to `p`, whereas `y++` gives the old `10` to `q` before incrementing `y` to `11`.',
          },
          {
            label: 'Edge Case / Common Trap: Modulo Sign & Sequencing Safely',
            code: `#include <iostream>
using namespace std;

int main() {
    int negMod = -17 % 5; // Sign follows dividend (-17 -> -2)
    int k = 3;
    int first = k++;      // 3 (k is now 4)
    int second = ++k;     // 5 (k is now 5)
    cout << "negMod=" << negMod << " sum=" << (first + second) << endl;
    return 0;
}`,
            expectedOutput: 'negMod=-2 sum=8',
            whyItWorks: 'In C++, `-17 % 5` keeps the sign of the dividend (`-2`), and splitting `k++` and `++k` into separate statements avoids unsequenced Undefined Behavior.',
          },
          {
            label: 'Real-World Mini-Scenario: Converting Total Seconds to Min:Sec',
            code: `#include <iostream>
using namespace std;

int main() {
    int totalSeconds = 195;
    int minutes = totalSeconds / 60;
    int seconds = totalSeconds % 60;
    cout << minutes << "m " << seconds << "s" << endl;
    return 0;
}`,
            expectedOutput: '3m 15s',
            whyItWorks: 'Integer `/` gives whole minutes (`3`), and `%` gives the leftover remainder seconds (`15`).',
          },
        ],
        symbolBreakdown: [
          { symbol: '%', meaning: 'Modulo remainder for integers only (`17 % 5 == 2`, `n % 2 == 0` tests even)' },
          { symbol: '++x / --x', meaning: 'Prefix: change `x` FIRST, then return the new value' },
          { symbol: 'x++ / x--', meaning: 'Postfix: return the OLD value FIRST, then change `x`' },
          { symbol: '+= / *=', meaning: 'Compound assignment (`x += 5` means `x = x + 5`)' },
        ],
        rememberHook: 'Prefix (`++x`) = Change-then-Use; Postfix (`x++`) = Use-then-Change; `%` is integers-only!',
        checkQuestion: 'If `int a = 7;`, what do `b = a++;` and `c = ++a;` store in `b`, `c`, and `a`? Ready for Topic 2?',
      },
      {
        title: '2. Relational, Logical, Comma & Ternary ?:',
        subtopics: ['Relational Ops (==, !=, <, <=, >, >=)', 'Trap: = vs == in Conditions', 'Logical Ops (&&, ||, !) & Short-Circuiting', 'Comma Operator (e1, e2, e3)', 'Ternary Operator (cond ? A : B)'],
        analogy:
          'The **Comma operator `(step1, step2)`** walks through errands left-to-right and hands you ONLY the final receipt; the **Ternary `(test ? yes : no)`** is a compact 1-line fork in the road!',
        explanation:
          'Relational operators (`==`, `!=`, `<`, `>`, `<=`, `>=`) compare two values and return `bool` (`true` = `1`, `false` = `0`). Watch out for the classic `=` vs `==` trap: writing `if (x = 0)` overwrites `x` with `0` and evaluates to false! Logical operators combine conditions: `&&` (AND: both must be true), `||` (OR: at least one true), and `!` (NOT: flips true to false). Both `&&` and `||` **short-circuit**: `x != 0 && 10 / x > 2` stops immediately on the left if `x == 0`, safely skipping division by zero! The **Comma operator** `(e1, e2, e3)` runs every expression left-to-right and returns only the rightmost value (`e3`). The **Ternary operator** `(cond ? A : B)` returns `A` when `cond` is true and `B` when false.',
        snippet: `#include <iostream>
using namespace std;

int main() {
    int x = 10, y = 25;
    int maxVal = (x > y) ? x : y;           // Ternary -> 25
    int commaRes = (x += 2, y += 5, x + y); // x=12, y=30, result=42

    cout << "max=" << maxVal << " comma=" << commaRes << endl;
    return 0;
}`,
        examples: [
          {
            label: 'Normal Case: Ternary Picker & Comma Evaluation',
            code: `#include <iostream>
using namespace std;

int main() {
    int a = 4, b = 7;
    int bigger = (a >= b) ? a : b;
    int last = (a = 10, b = 20, a * b);
    cout << "bigger=" << bigger << " last=" << last << endl;
    return 0;
}`,
            expectedOutput: 'bigger=7 last=200',
            whyItWorks: 'Ternary chooses `b` (`7`), and the comma expression runs `a = 10`, then `b = 20`, returning only the rightmost `10 * 20 = 200`.',
          },
          {
            label: 'Edge Case / Common Trap: Short-Circuit && Prevents Crash',
            code: `#include <iostream>
using namespace std;

int main() {
    int count = 0, total = 100;
    if (count != 0 && (total / count) > 10) {
        cout << "High average" << endl;
    } else {
        cout << "Safely skipped / 0!" << endl;
    }
    return 0;
}`,
            expectedOutput: 'Safely skipped / 0!',
            whyItWorks: 'Because `count != 0` is false, `&&` short-circuits immediately and NEVER evaluates `(total / count)`, preventing a divide-by-zero crash.',
          },
          {
            label: 'Real-World Mini-Scenario: Free Shipping Eligibility Check',
            code: `#include <iostream>
using namespace std;

int main() {
    int cartTotal = 450;
    bool isMember = true;
    string fee = (cartTotal >= 500 || isMember) ? "FREE" : "40";
    cout << "Shipping: " << fee << endl;
    return 0;
}`,
            expectedOutput: 'Shipping: FREE',
            whyItWorks: 'Even though `cartTotal >= 500` is false, `||` sees `isMember` is `true` and ternary picks `"FREE"`.',
          },
        ],
        symbolBreakdown: [
          { symbol: '= vs ==', meaning: '`=` assigns a value; `==` compares equality (`if (x = 0)` is a classic bug!)' },
          { symbol: '&& / || / !', meaning: 'Short-circuit logical AND, OR, and NOT' },
          { symbol: 'cond ? A : B', meaning: 'Ternary expression: evaluates to `A` if true, otherwise `B`' },
          { symbol: '(e1, e2, e3)', meaning: 'Comma operator: runs left-to-right and returns only the rightmost `e3`' },
        ],
        rememberHook: 'Comma returns the RIGHTMOST value; `&&` stops early on false; `||` stops early on true!',
        checkQuestion: 'Why does `x != 0 && 10 / x > 2` never divide by zero when `x == 0`, and what does `(a = 2, b = 3, a + b)` evaluate to? Ready for Topic 3?',
      },
      {
        title: '3. Bitwise Operators (&, |, ^, ~, <<, >>)',
        subtopics: ['Binary Bits in RAM', 'Bitwise AND (&) & Parity (n & 1)', 'Bitwise OR (|) Flag Setting', 'Bitwise XOR (^) & x ^ x == 0', 'Bitwise NOT (~) & Shifts (<<, >>)'],
        analogy:
          'Picture 8 tiny light switches lined up on a wall (1 byte = 8 bits). Bitwise operators flip or inspect individual switches directly without touching the neighboring switches!',
        explanation:
          'Unlike `&&` and `||` (which treat whole numbers as true/false), bitwise operators work on every single binary `0`/`1` bit: **`&` (AND)** outputs `1` only when BOTH bits are `1` (great for testing flags or `(n & 1)` to check odd/even). **`|` (OR)** outputs `1` when EITHER bit is `1` (turns permission switches ON). **`^` (XOR)** outputs `1` when bits are DIFFERENT (`x ^ x == 0` cancels duplicates cleanly!). **`~` (NOT)** flips every `0` to `1` and `1` to `0` (`~0 == -1` in two’s complement). **`<<` (Left Shift)** slides bits left, multiplying non-negative numbers by `2^k` (`3 << 2` equals `12`). **`>>` (Right Shift)** slides bits right, dividing non-negative numbers by `2^k` (`12 >> 1` equals `6`).',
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
        examples: [
          {
            label: 'Normal Case: Bitwise AND, OR, XOR & Shifts on 6 and 3',
            code: `#include <iostream>
using namespace std;

int main() {
    int a = 6; // 0110
    int b = 3; // 0011
    cout << (a & b) << " " << (a | b) << " " << (a ^ b) << " " << (b << 2) << endl;
    return 0;
}`,
            expectedOutput: '2 7 5 12',
            whyItWorks: '`0110 & 0011 = 0010` (`2`), `0110 | 0011 = 0111` (`7`), `0110 ^ 0011 = 0101` (`5`), and shifting `3` left by `2` bits computes `3 * 4 = 12`.',
          },
          {
            label: 'Edge Case / Common Trap: XOR Cancels Pairs & ~0 Is -1',
            code: `#include <iostream>
using namespace std;

int main() {
    int single = 5 ^ 9 ^ 5; // Pairs of 5 cancel to 0, leaving 9!
    int flippedZero = ~0;   // All 32 bits become 1 -> -1
    cout << "single=" << single << " ~0=" << flippedZero << endl;
    return 0;
}`,
            expectedOutput: 'single=9 ~0=-1',
            whyItWorks: 'Because `5 ^ 5 == 0` and `0 ^ 9 == 9`, XOR isolates the unpaired number; flipping all bits of `0` yields all-1s (`-1` in signed two’s complement).',
          },
          {
            label: 'Real-World Mini-Scenario: Permission Bitmask Flags',
            code: `#include <iostream>
using namespace std;

int main() {
    int READ = 1, WRITE = 2, EXEC = 4;
    int perms = READ | WRITE; // 001 | 010 = 011 (3)
    cout << "Can write? " << ((perms & WRITE) != 0) << "\\n";
    perms = perms ^ WRITE;    // Toggle WRITE off!
    cout << "Can write now? " << ((perms & WRITE) != 0) << endl;
    return 0;
}`,
            expectedOutput: 'Can write? 1\nCan write now? 0',
            whyItWorks: '`|` packs multiple boolean permissions into one integer, `&` tests whether a bit is active, and `^` toggles that bit cleanly.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'a & b', meaning: 'Bitwise AND: `1` only if both bits are `1` (`(n & 1)` checks odd/even)' },
          { symbol: 'a | b', meaning: 'Bitwise OR: turns bit ON if either operand has `1`' },
          { symbol: 'a ^ b', meaning: 'Bitwise XOR: `1` when bits differ (`x ^ x == 0` cancels duplicates)' },
          { symbol: '~a', meaning: 'Bitwise NOT: inverts every bit (`~0 == -1`)' },
          { symbol: '<< / >>', meaning: 'Left shift (`x * 2^k`) and Right shift (`x / 2^k` for non-negative `x`)' },
        ],
        rememberHook: 'XOR = "eXclusive = different" (`x ^ x` vanishes to `0`!), `&` checks bits, `|` sets bits, `<< k` multiplies by `2^k`!',
        checkQuestion: 'Can you compute `6 & 3`, `6 | 3`, `6 ^ 3`, and `3 << 2` by converting `6` (`0110`) and `3` (`0011`)? Ready for Topic 4?',
      },
      {
        title: '4. Precedence, Associativity & Infix/Postfix/Prefix',
        subtopics: ['C++ Operator Priority Ladder', 'Bitwise & vs == and << Trap', 'Left-to-Right vs Right-to-Left Associativity', 'Infix, Prefix & Postfix Notation'],
        analogy:
          'Just like BODMAS/PEMDAS in school math tells you `*` beats `+`, C++ has a strict priority ladder — and parentheses `( )` always sit at the very top!',
        explanation:
          'When operators compete in one expression, **Precedence** decides who goes first and **Associativity** breaks ties (most math operators go left-to-right, while `=`, `?:`, and unary ops go right-to-left). From highest to lowest priority: `( )` and postfix `x++` → unary `++x`, `!`, `~` → `* / %` → `+ -` → shifts `<< >>` → comparisons `< <= > >=` → equality `== !=` → bitwise `&` → `^` → `|` → `&&` → `||` → `?:` → `=` → comma `,`. Classic C++ trap: `==` and `cout <<` BOTH bind tighter than `&`, `|`, and `^`! So `mask & 1 == 0` actually runs `mask & (1 == 0)` = `0`, and `cout << a & b;` fails to compile! Always wrap bitwise ops in parentheses: `((mask & 1) == 0)` and `cout << (a & b);`. Also know expression notations: **Infix** (`A + B`), **Prefix / Polish** (`+ A B`), and **Postfix / Reverse Polish** (`A B +`).',
        snippet: `#include <iostream>
using namespace std;

int main() {
    int n = 5;
    // Trap: bitwise & has LOWER precedence than == and <<!
    bool isOdd = ((n & 1) == 1);
    cout << "Odd? " << isOdd << " Math: " << (2 + 3 * 4) << endl;
    return 0;
}`,
        examples: [
          {
            label: 'Normal Case: Multiplication Before Addition & Chained Assignment',
            code: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    a = b = 2 + 3 * 4; // 3*4=12, +2=14, right-to-left assigns b=14 then a=14
    cout << "a=" << a << " b=" << b << endl;
    return 0;
}`,
            expectedOutput: 'a=14 b=14',
            whyItWorks: '`*` runs before `+` (`14`), and `=` is right-associative so `b = 14` runs first and returns `14` to `a`.',
          },
          {
            label: 'Edge Case / Common Trap: == Binds Tighter Than Bitwise &',
            code: `#include <iostream>
using namespace std;

int main() {
    int mask = 2; // binary 10 (even!)
    bool buggy = (mask & 1 == 0);   // Parses as mask & (1 == 0) -> 2 & 0 -> false!
    bool fixed = ((mask & 1) == 0); // Correct: (2 & 1) == 0 -> true!
    cout << "buggy=" << buggy << " fixed=" << fixed << endl;
    return 0;
}`,
            expectedOutput: 'buggy=0 fixed=1',
            whyItWorks: 'Because `==` outranks `&`, omitting parentheses compares `1 == 0` (`0`) first and `2 & 0` evaluates to `false` (`0`)!',
          },
          {
            label: 'Real-World Mini-Scenario: Evaluating Postfix Stack Expression (3 4 + 2 *)',
            code: `#include <iostream>
using namespace std;

int main() {
    // Infix: (3 + 4) * 2 | Prefix: * + 3 4 2 | Postfix: 3 4 + 2 *
    int step1 = 3 + 4;     // + pops 3 and 4 -> 7
    int result = step1 * 2; // * pops 7 and 2 -> 14
    cout << "Postfix result = " << result << endl;
    return 0;
}`,
            expectedOutput: 'Postfix result = 14',
            whyItWorks: 'Postfix (`3 4 + 2 *`) needs zero parentheses because operators act immediately on the two preceding numbers (`7`, then `7 * 2 = 14`).',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Parentheses ( )', meaning: 'Highest priority — always wrap `(a & b)` inside `==` or `cout <<`' },
          { symbol: 'Associativity', meaning: 'Direction for equal precedence: left-to-right for `+ - * /`, right-to-left for `=` and `?:`' },
          { symbol: 'Infix / Prefix / Postfix', meaning: '`A + B` (Infix), `+ A B` (Prefix), `A B +` (Postfix)' },
        ],
        rememberHook: 'ALWAYS wrap bitwise ops `(a & b)` in parentheses inside `==` or `cout <<` because `==` and `<<` outrank `&`!',
        checkQuestion: 'Why does `if (mask & 1 == 0)` evaluate wrong for `mask = 2`, and what are the Prefix and Postfix forms of `(A + B) * C`? Ready for Chapter 4?',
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
        subtopics: ['Truthiness (0 vs Nonzero)', 'if / else Two-Way Split', 'Mutually Exclusive else-if Ladder', 'Nested if & Dangling-else Trap', 'Always Use { } Braces'],
        analogy:
          'An `else-if` ladder is like a coin sorter: a coin drops down from the top slot and falls into the **FIRST** matching slot, skipping every slot underneath!',
        explanation:
          'In C++, `0` means false and any nonzero number (like `1` or `-5`) means true. When you have mutually exclusive buckets (such as exam grades or tax brackets), chain `if ... else if ... else` so **at most ONE branch** executes from top to bottom. You can also nest an `if` inside another `if` to check sub-conditions. Watch out for two classic traps: **(1) Stray semicolon** `if (x > 5);` ends the `if` immediately as an empty statement so the next line runs unconditionally! **(2) Dangling `else`:** without `{ }` braces, an `else` always attaches to the **nearest** preceding `if`, not the outer one — so always wrap every `if` and `else` body in `{ }` braces!',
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
        examples: [
          {
            label: 'Normal Case: Top-to-Bottom else-if Grade Ladder',
            code: `#include <iostream>
using namespace std;

int main() {
    int marks = 78;
    if (marks >= 90) {
        cout << "S" << endl;
    } else if (marks >= 75) {
        cout << "A" << endl;
    } else {
        cout << "B" << endl;
    }
    return 0;
}`,
            expectedOutput: 'A',
            whyItWorks: '`78 >= 90` is false, `78 >= 75` is true so `"A"` prints, and the remaining `else` branch is skipped.',
          },
          {
            label: 'Edge Case / Common Trap: Dangling else Fixed With { } Braces',
            code: `#include <iostream>
using namespace std;

int main() {
    bool hasTicket = false;
    bool isVIP = true;
    if (hasTicket) {
        if (isVIP) cout << "VIP Lounge" << endl;
    } else {
        cout << "Buy a ticket first!" << endl;
    }
    return 0;
}`,
            expectedOutput: 'Buy a ticket first!',
            whyItWorks: 'Wrapping the inner `if` in `{ }` ensures `else` pairs with the outer `if (hasTicket)` instead of the inner `if (isVIP)`!',
          },
          {
            label: 'Real-World Mini-Scenario: Leap Year Nested Decision',
            code: `#include <iostream>
using namespace std;

int main() {
    int year = 2024;
    if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {
        cout << year << " is Leap" << endl;
    } else {
        cout << year << " is Common" << endl;
    }
    return 0;
}`,
            expectedOutput: '2024 is Leap',
            whyItWorks: '`2024` is divisible by `4` and not `100`, making the combined condition true.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'else if', meaning: 'Checked ONLY if every `if` / `else if` condition above it was false' },
          { symbol: '{ } braces', meaning: 'Groups statements cleanly and prevents dangling-`else` pairing bugs' },
          { symbol: 'if (cond);', meaning: 'BUG: stray semicolon turns `if` into a do-nothing statement!' },
        ],
        rememberHook: 'Always wrap `{ }` around every `if` and `else` body — even 1-line bodies — and never put `;` right after `if (...)`!',
        checkQuestion: 'Why does an `else-if` ladder stop after the first true branch, and how do `{ }` braces prevent the dangling-`else` bug? Ready for Topic 2?',
      },
      {
        title: '2. switch-case, default & Fallthrough',
        subtopics: ['Integral-Only switch (int, char, enum)', 'Constant case Labels', 'Why break; Is Mandatory', 'Intentional Grouped Cases', 'default Fallback Case'],
        analogy:
          '`switch` is an express elevator that drops you straight onto the matching floor — and then keeps walking **DOWN** through every floor underneath unless you hit `break;`!',
        explanation:
          '`switch (expr)` provides a clean multi-way branch when comparing one expression against fixed constants. Crucial rule: `expr` MUST be an **integral type** (`int`, `char`, or `enum`) — C++ does NOT allow `float`, `double`, or strings inside `switch (...)`! Every `case` label must be a compile-time constant (`case 1:`, `case \'+\':`). If you forget `break;` at the end of a case, **Fallthrough** happens: execution keeps running straight into the next `case` below! (You can use intentional empty fallthrough like `case \'a\': case \'e\':` to group vowels cleanly.) Put `default:` at the bottom as a safety net when no case matches.',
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
        examples: [
          {
            label: 'Normal Case: Char Menu Dispatch With break;',
            code: `#include <iostream>
using namespace std;

int main() {
    char op = '*';
    int a = 6, b = 4;
    switch (op) {
        case '+': cout << (a + b) << endl; break;
        case '-': cout << (a - b) << endl; break;
        case '*': cout << (a * b) << endl; break;
        default:  cout << "Invalid" << endl; break;
    }
    return 0;
}`,
            expectedOutput: '24',
            whyItWorks: '`switch` jumps straight to `case \'*\':`, prints `24`, and `break;` exits the `switch` block cleanly.',
          },
          {
            label: 'Edge Case / Common Trap: Intentional Fallthrough vs Missing break',
            code: `#include <iostream>
using namespace std;

int main() {
    char ch = 'e';
    switch (ch) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
            cout << "Vowel" << endl;
            break;
        default:
            cout << "Consonant" << endl;
            break;
    }
    return 0;
}`,
            expectedOutput: 'Vowel',
            whyItWorks: 'Stacking empty `case` labels intentionally shares one body and `break;`, whereas accidentally forgetting `break;` after printing would keep running into `default:`!',
          },
          {
            label: 'Real-World Mini-Scenario: Vending Machine Slot Selector',
            code: `#include <iostream>
using namespace std;

int main() {
    int slot = 9;
    switch (slot) {
        case 1: cout << "Water" << endl; break;
        case 2: cout << "Juice" << endl; break;
        case 3: cout << "Chips" << endl; break;
        default: cout << "Slot empty" << endl; break;
    }
    return 0;
}`,
            expectedOutput: 'Slot empty',
            whyItWorks: 'When `slot` (`9`) matches none of `1..3`, `default:` handles the unknown input gracefully.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'switch (int/char)', meaning: 'Jumps directly to matching constant `case` label (no `double` or `string`!)' },
          { symbol: 'break;', meaning: 'Stops fallthrough and exits the `switch` block immediately' },
          { symbol: 'default:', meaning: 'Fallback branch executed when no `case` label matches' },
        ],
        rememberHook: 'No `break;` = Elevator falls straight through into every `case` below; `switch` accepts `int`/`char`/`enum` ONLY!',
        checkQuestion: 'Why does `switch (3.5)` fail to compile, and what happens if `case 1:` has code without a `break;`? Ready for Topic 3?',
      },
      {
        title: '3. Entry vs Exit Loops (for, while, do-while) & Jumps (break, continue, goto)',
        subtopics: ['Entry-Controlled for & while (0+ Runs)', 'Exit-Controlled do-while (1+ Runs)', 'break vs continue Flow', 'continue Infinite-Loop Trap in while', 'Why goto Is Avoided'],
        analogy:
          '`while` and `for` are roller-coaster attendants who check your ticket **BEFORE** letting you board (0 rides if invalid); `do-while` lets you ride **ONCE** and checks your ticket at the exit!',
        explanation:
          'Loops repeat a block while a condition holds. **`for (init; cond; update)`** shines when you know the step count (`i = 1` to `n`), and **`while (cond)`** shines when waiting for a changing state (`while (n > 0)`). Both are **Entry-Controlled**: they test `cond` **before** the first step, so if `cond` starts false, the body runs `0` times! **`do { ... } while (cond);`** (notice the mandatory trailing semicolon `;`!) is **Exit-Controlled**: it runs the body FIRST and tests `cond` at the bottom, guaranteeing **at least 1 run** (great for menus). Inside any loop, **`break`** exits the loop immediately, while **`continue`** skips the rest of the current pass and jumps to the next step. Caution: in a `while` loop, put your counter update **before** `continue` or `i++` gets skipped forever! Avoid `goto` in normal code because jumping arbitrarily creates unreadable spaghetti.',
        snippet: `#include <iostream>
using namespace std;

int main() {
    int sum = 0;
    for (int i = 1; i <= 5; i++) {
        if (i == 3) continue; // skips adding 3, runs i++ next!
        sum += i;
    }
    cout << "Sum (1+2+4+5)=" << sum << "\\n";

    int x = 10;
    do {
        cout << "do-while ran once! x=" << x << endl;
    } while (x < 5); // FALSE on check, still ran 1 time!
    return 0;
}`,
        examples: [
          {
            label: 'Normal Case: for Loop With continue & break',
            code: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) continue; // Skip even numbers
        if (i > 7) break;         // Stop completely past 7
        cout << i << " ";
    }
    cout << endl;
    return 0;
}`,
            expectedOutput: '1 3 5 7 ',
            whyItWorks: '`continue` jumps straight to `i++` for even numbers, and `break` exits the loop the instant `i` becomes `9`.',
          },
          {
            label: 'Edge Case / Common Trap: while vs do-while When Condition Starts False',
            code: `#include <iostream>
using namespace std;

int main() {
    int n = 0;
    while (n > 0) {
        cout << "while ran\\n";
    }
    do {
        cout << "do-while ran once!\\n";
    } while (n > 0);
    return 0;
}`,
            expectedOutput: 'do-while ran once!',
            whyItWorks: 'Because `n > 0` is false initially, `while` runs `0` times, while `do-while` runs its body once before checking `n > 0`.',
          },
          {
            label: 'Real-World Mini-Scenario: Countdown & Safe continue in while',
            code: `#include <iostream>
using namespace std;

int main() {
    int step = 0, total = 0;
    while (step < 5) {
        step++;              // Update BEFORE continue!
        if (step == 3) continue;
        total += step;
    }
    cout << "Total without 3 = " << total << endl;
    return 0;
}`,
            expectedOutput: 'Total without 3 = 12',
            whyItWorks: 'Placing `step++` **above** `continue` guarantees `step` advances past `3` instead of looping infinitely at `step == 3`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'for / while', meaning: 'Entry-controlled loops: test condition FIRST (`0` or more runs)' },
          { symbol: 'do { } while (c);', meaning: 'Exit-controlled loop: test condition LAST (`1` or more runs; ends with `;`)' },
          { symbol: 'break / continue', meaning: '`break` exits the nearest loop; `continue` skips to the next iteration' },
        ],
        rememberHook: '`while`/`for` = test at DOOR (0+). `do-while` = test at EXIT (1+ and ends with `;`)!',
        checkQuestion: 'Why does `do { ... } while (x < 0);` still run once when `x = 10`, and why is `continue` inside a `while` loop dangerous if placed above `i++`? Ready for Topic 4?',
      },
      {
        title: '4. Nested Loops & Pattern / Digit Tracing',
        subtopics: ['Outer Loop (Rows) vs Inner Loop (Cols)', 'Total Steps = Outer * Inner', 'Printing Newlines Per Row', 'Digit-Peeling Pattern (n % 10, n /= 10)', 'Off-by-One Bounds (< vs <=)'],
        analogy:
          'Nested loops work like a clock: the **minute hand (Inner loop)** completes all 60 ticks for EVERY single click of the **hour hand (Outer loop)**!',
        explanation:
          'Placing one loop inside another is called a **Nested Loop**. For every single iteration of the outer loop, the inner loop runs all the way from start to finish — so if the outer runs `R` times and the inner runs `C` times, the inner body executes `R * C` times total. In grid/triangle patterns, the outer loop walks vertically down **rows** (`row = 1..n`) and the inner loop prints **columns** horizontally across one row, followed by `"\\n"` after the inner loop ends! Another essential loop pattern is **Digit Peeling**: `while (n > 0) { int d = n % 10; ... n /= 10; }` extracts each base-10 digit from right to left until `n` hits `0`.',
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
        examples: [
          {
            label: 'Normal Case: Right-Triangle Star Pattern',
            code: `#include <iostream>
using namespace std;

int main() {
    for (int row = 1; row <= 3; row++) {
        for (int col = 1; col <= row; col++) {
            cout << "*";
        }
        cout << "\\n";
    }
    return 0;
}`,
            expectedOutput: '*\n**\n***',
            whyItWorks: 'Row `1` prints `1` star, row `2` prints `2` stars, row `3` prints `3` stars, with `"\\n"` finishing each row.',
          },
          {
            label: 'Edge Case / Common Trap: Digit Peeling When n == 0',
            code: `#include <iostream>
using namespace std;

int main() {
    int n = 407, count = 0;
    if (n == 0) count = 1;
    while (n > 0) {
        count++;
        n /= 10;
    }
    cout << "Digits=" << count << endl;
    return 0;
}`,
            expectedOutput: 'Digits=3',
            whyItWorks: '`407 -> 40 -> 4 -> 0` runs `3` times, and guarding `n == 0` ensures `0` counts as `1` digit instead of `0`!',
          },
          {
            label: 'Real-World Mini-Scenario: 2x3 Multiplication Table Grid',
            code: `#include <iostream>
using namespace std;

int main() {
    for (int r = 1; r <= 2; r++) {
        for (int c = 1; c <= 3; c++) {
            cout << (r * c) << " ";
        }
        cout << "\\n";
    }
    return 0;
}`,
            expectedOutput: '1 2 3 \n2 4 6 ',
            whyItWorks: 'Outer loop fixes row multiplier `r`, inner loop steps columns `1..3`, producing `2 * 3 = 6` products cleanly.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Outer loop (row)', meaning: 'Controls vertical rows; inner loop resets cleanly on each new row' },
          { symbol: 'Inner loop (col)', meaning: 'Prints horizontal columns across a single row (`Outer * Inner` total ticks)' },
          { symbol: 'n % 10 & n /= 10', meaning: 'Peels the rightmost digit (`n % 10`) then removes it (`n /= 10`)' },
        ],
        rememberHook: 'Outer = Rows, Inner = Columns, newline `"\\n"` right after the Inner loop!',
        checkQuestion: 'How many times does the inner body run if the outer loop runs 4 times and the inner loop runs 5 times, and how does `while (n > 0)` peel digits? Ready for Track 2?',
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
