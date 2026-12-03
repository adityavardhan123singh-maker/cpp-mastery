import type { LessonData } from '../../types/curriculum';

export const TRACK0_STARTER_LESSONS: LessonData[] = [
  {
    id: 'ch-00',
    chapterNumber: 0,
    trackId: 1,
    title: 'Absolute Zero: How Coding & Computers Work',
    subtitle: 'Zero experience needed: CPU, RAM boxes, why symbols (; { } <<) exist & your very first program',
    mentalModel:
      'Think of a computer like a super-fast chef who only speaks "Yes/No" electricity switches (0s and 1s). Coding is simply writing crystal-clear step-by-step notes in English-like C++ or Python, then letting a translator convert your notes into switches!',
    keyTakeaways: [
      'Hardware in 10 seconds: CPU = the Brain doing math; RAM = temporary labeled desk boxes (variables); Disk/SSD = long-term bookshelf.',
      'Code runs strictly TOP to BOTTOM inside `int main() { ... }`, one statement at a time, ending each instruction with a semicolon `;` (like a period `.` at the end of a sentence).',
      'A Variable (`int apples = 5;`) is literally a labeled storage box in RAM. `=` in code means "PUT value inside box", NOT math equality!',
      'Computers are literal: if you spell `cout` wrong or forget `;`, nothing breaks permanently — the translator politely tells you which line needs fixing.',
    ],
    conceptSteps: [
      {
        title: '1. Inside a Computer: Brain (CPU), Desk (RAM) & 0s/1s',
        analogy:
          'Imagine solving homework at a desk: your Brain (CPU) does the thinking, the scratchpad right in front of you (RAM) holds numbers while you work, and your backpack (SSD) saves files even after power turns off.',
        explanation:
          'Deep down, a computer chip only understands electricity **OFF (`0`)** and **ON (`1`)**. Because typing millions of `01001000` switches would drive humans crazy, we write readable words like `cout << "Hi";` and let a helper program called a **Compiler** (for C++) or **Interpreter** (for Python) translate them into `0`s and `1`s automatically.',
        snippet: `// You write human-friendly words:
cout << "Hello, Coder!" << endl;

// Translator converts it behind the scenes into CPU electrical instructions!`,
        symbolBreakdown: [
          { symbol: 'CPU', meaning: 'The processor ("Brain") executing one instruction at a time' },
          { symbol: 'RAM', meaning: 'Fast temporary desk memory where your variables live while running' },
          { symbol: 'Translator', meaning: 'C++ Compiler (translates whole file first) or Python Interpreter (line-by-line)' },
        ],
        rememberHook: 'You never write 0s and 1s — you write clear C++/Python steps and the translator handles the rest!',
      },
      {
        title: '2. Why Every Weird Symbol Exists (;  { }  <<  //)',
        analogy:
          'English uses `.` to end a sentence and quotes `"..."` around speech. C++ simply uses `;` as its period and `{ ... }` as folders grouping steps together!',
        explanation:
          'New programmers get scared when they see `#include <iostream>`, `{`, `}`, `;`, and `<<`. You do NOT need to memorize magic — each symbol has one tiny job: `#include <iostream>` plugs in the screen/keyboard cable, `int main() { ... }` marks the **Start Here** door, `;` marks the end of each line, and `//` writes human notes the computer skips.',
        snippet: `#include <iostream>     // Plug in Screen (cout) & Keyboard (cin)
using namespace std;    // Use standard names cleanly

int main() {            // <-- Computer starts executing RIGHT HERE
    // This note is ignored by the computer!
    cout << "Step 1 done!" << endl;
    return 0;           // Finished cleanly!
}                       // <-- End of main folder`,
        symbolBreakdown: [
          { symbol: ';', meaning: 'Period at the end of a C++ instruction (forgetting it = syntax error)' },
          { symbol: '{  }', meaning: 'Curly braces: open/close folder saying which lines belong together' },
          { symbol: '<<', meaning: 'Arrows pushing text OUT onto your screen via cout' },
          { symbol: '"..."', meaning: 'Quotes say "print these exact letters, do NOT treat them as code"' },
        ],
        rememberHook: 'Read `;` as "period.", `{ }` as "start/end group", and `cout <<` as "send to screen!"',
      },
      {
        title: '3. Variables: Labeled Boxes Inside RAM (= means Store!)',
        analogy:
          'Suppose you put `5` coins inside a jar labeled `coins`. Later you add `3` more (`coins = coins + 3;`). The old `5` gets replaced by `8`!',
        explanation:
          'To remember anything while a program runs, you create a **Variable** — a named box in RAM. First say *what fits inside* (`int` = whole numbers like `5`, `double` = decimals like `4.5`, `string` = text like `"Asha"`), give it a name (`age`), and put a value in with `=`. Warning for absolute beginners: `x = x + 1;` means **"take old value in box x, add 1, store result back into box x"**!',
        snippet: `int coins = 5;          // Create whole-number box named 'coins', put 5 inside
coins = coins + 3;      // Update box: 5 + 3 -> 8 is now inside!

int inputNum;           // Empty box waiting for user input
cin >> inputNum;        // Keyboard types a number -> stored into inputNum
cout << coins + inputNum << endl;`,
        symbolBreakdown: [
          { symbol: 'int name = 5;', meaning: 'Make a whole-number box in RAM holding 5' },
          { symbol: '=', meaning: 'Store RIGHT-side answer into LEFT-side box (NOT math equals!)' },
          { symbol: 'cin >> box;', meaning: 'Wait for keyboard typing and store it into box' },
        ],
        rememberHook: 'Variables are RAM jars! Always read `a = b;` right-to-left: "compute `b`, put it inside `a`."',
      },
      {
        title: '4. Your First Real Logic: Decisions (if / else)',
        analogy:
          'You make `if / else` decisions every morning: **IF** it is raining -> take umbrella, **ELSE** -> wear sunglasses!',
        explanation:
          'Every app — from games to Instagram to calculators — is built from just 3 simple building blocks: **Sequence** (steps top-to-bottom), **Decisions** (`if` condition is true, do X, `else` do Y), and **Loops** (repeat steps). Notice we test math equality with **double equals `==`**, while single `=` stores a value!',
        snippet: `int marks;
cin >> marks;

if (marks >= 50) {
    cout << "PASS" << endl;
} else {
    cout << "TRY AGAIN" << endl;
}`,
        symbolBreakdown: [
          { symbol: 'if (cond) { }', meaning: 'Runs braces ONLY when condition inside () is True' },
          { symbol: 'else { }', meaning: 'Fallback path when the if condition was False' },
          { symbol: '== vs =', meaning: '`=` stores a value in RAM; `==` asks "are these equal?"' },
        ],
        rememberHook: 'Every huge app is just Sequence + `if/else` Decisions + Loops!',
      },
    ],
    memoryHooks: [
      {
        question: 'In `score = score + 10;`, does `=` mean mathematical equality?',
        answer: 'No! Single `=` is assignment: compute the right side first, then store the new value back into `score`.',
      },
      {
        question: 'What is the single job of the semicolon `;` in C++?',
        answer: 'It marks the end of an instruction (just like a period `.` at the end of a sentence).',
      },
      {
        question: 'Where does C++ always begin running your program?',
        answer: 'Inside `int main() { ... }`, going strictly line-by-line from top to bottom.',
      },
    ],
    predictBeforeRun: {
      prompt: 'Trace the RAM jar step-by-step! What gets printed on screen?',
      brokenCode: `#include <iostream>
using namespace std;

int main() {
    int apples = 4;
    apples = apples + 6;
    cout << apples << endl;
    return 0;
}`,
      fixedCode: `10`,
      options: ['4', '6', '10', 'apples'],
      correctIndex: 2,
      explanation: 'Line 5 puts `4` inside jar `apples`. Line 6 reads `4 + 6 = 10` and replaces the jar value with `10`. Line 7 prints the number `10` (because `apples` is NOT inside `"quotes"`).',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 5,
        caption: 'Line 5 creates a whole-number jar named `apples` inside RAM containing `4`.',
        codeExcerpt: 'int apples = 4;',
        cells: [
          { id: 'ap1', name: 'apples', type: 'int', value: '4', address: '0x0010', region: 'stack', note: 'RAM jar created' },
        ],
      },
      {
        step: 2,
        line: 6,
        caption: 'Line 6 computes `4 + 6` in the CPU and overwrites jar `apples` with `10`, then `cout` sends `10` to the screen.',
        codeExcerpt: 'apples = apples + 6; cout << apples;',
        cells: [
          { id: 'ap2', name: 'apples', type: 'int', value: '10', address: '0x0010', region: 'stack', note: 'Old 4 overwritten cleanly!' },
        ],
      },
    ],
    parsons: {
      prompt: 'Arrange these 5 beginner lines from top to bottom so your very first C++ program compiles and prints `Hello!` :',
      lines: [
        '#include <iostream>',
        'using namespace std;',
        'int main() {',
        '    cout << "Hello!" << endl;',
        '    return 0;\n}',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Plug in cable (#include) -> namespace -> open main() -> print -> return 0 and close }.',
    },
    challenge: {
      title: 'Zero-to-Hero Lab 0: Double & Decision Check',
      prompt:
        'Your very first program! Read one whole number `n` from the keyboard (`cin >> n;`).\n- Store `doubled = n * 2;` in a new variable.\n- Print `doubled` on Line 1.\n- On Line 2, use `if / else` to print `"BIG"` if `doubled >= 20`, otherwise print `"SMALL"`.',
      starterFiles: {
        'main.cpp': `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    // Step 1: Create int doubled = n * 2;
    // Step 2: Print doubled
    // Step 3: Print "BIG" if doubled >= 20 else "SMALL"

    return 0;
}
`,
      },
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    int doubled = n * 2;
    cout << doubled << endl;

    if (doubled >= 20) {
        cout << "BIG" << endl;
    } else {
        cout << "SMALL" << endl;
    }

    return 0;
}
`,
      testCases: [
        { id: 'tc-0-1', tier: 'basic', label: 'Small input (n=6 -> 12 SMALL)', stdin: '6\n', expectedStdout: '12\nSMALL' },
        { id: 'tc-0-2', tier: 'edge', label: 'Exact boundary (n=10 -> 20 BIG)', stdin: '10\n', expectedStdout: '20\nBIG' },
        { id: 'tc-0-3', tier: 'stress', label: 'Zero input (n=0 -> 0 SMALL)', stdin: '0\n', expectedStdout: '0\nSMALL', isHidden: true },
      ],
      localSanitizerCommand: 'g++ -std=c++20 -Wall -Wextra main.cpp -o app && ./app',
      bugTag: 'linker-syntax',
    },
    auditAi: {
      title: 'Spot Absolute-Beginner Syntax Mistakes',
      context: 'Select ALL buggy lines in this beginner program.',
      lines: [
        '#include <iostream>',
        'using namespace std;',
        'int main() {',
        '    int x = 5',
        '    if (x = 10) {',
        '        cout << "Ten" << endl;',
        '    }',
        '    return 0;',
        '}',
      ],
      acceptedLines: [3, 4],
      explanation:
        'Line 4 is missing the semicolon `;` at the end (`int x = 5;`); Line 5 writes single `=` (assignment!) instead of double `==` (`if (x == 10)`) to check equality!',
      fixSnippet: `    int x = 5;
    if (x == 10) {`,
      bugTag: 'linker-syntax',
    },
    feynman: {
      question:
        'In plain everyday words (pretend explaining to a friend), what is a variable, why do we need `#include <iostream>`, and what is the difference between `=` and `==`?',
      rubricKeywords: ['box', 'ram', 'store', 'screen', 'compare', 'equal'],
      sampleChecklist: [
        'A variable is a labeled box in RAM holding a value while the program runs.',
        '#include <iostream> plugs in console output (cout) and keyboard input (cin).',
        '= stores a value inside a variable; == compares two values without changing them.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Beginner Trap #1: Missing `;` at the end of a statement.',
        'Beginner Trap #2: Writing `if (a = 5)` instead of `if (a == 5)`.',
      ],
      underTheHood: [
        'Every `int` box reserves 4 bytes (32 on/off switches) in RAM.',
      ],
    },
  },
];
