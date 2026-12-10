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
        subtopics: ['0s and 1s (Bits & Bytes)', 'CPU (The Brain)', 'RAM vs SSD Storage', 'High-Level Languages', 'Compiler vs Interpreter'],
        analogy:
          'Imagine doing math homework at a desk: your **Brain (CPU)** does the thinking, the scratchpad on your desk **(RAM)** holds numbers while you work, and your **backpack (SSD)** keeps notebooks safe even after you turn off the lights!',
        explanation:
          'Deep down, computer chips only understand tiny electrical switches: **OFF (`0`)** and **ON (`1`)**, called **Bits** (8 bits make 1 **Byte**). Your **CPU (Central Processing Unit)** is the brain that executes billions of simple steps every second, while **RAM (Random Access Memory)** is fast, temporary desk space that holds variables only while the program runs (everything in RAM vanishes when power turns off or the program exits). Your **SSD / Hard Drive** is permanent storage where `.cpp` files live. Because writing millions of `01001000` switches by hand is impossible for humans, we write readable English-like C++ code and let a **Compiler** translate the whole file into CPU machine instructions before running it (unlike Python’s **Interpreter**, which translates line-by-line live).',
        snippet: `#include <iostream>
using namespace std;

int main() {
    // You write human-friendly words:
    cout << "Hello, Coder!" << endl;
    cout << "2 + 3 = " << (2 + 3) << endl;
    return 0;
}`,
        examples: [
          {
            label: 'Normal Case: Human Code Translated to Screen Output',
            code: `#include <iostream>
using namespace std;

int main() {
    cout << "Step 1: Booting up!" << endl;
    cout << "Step 2: 10 + 5 = " << (10 + 5) << endl;
    return 0;
}`,
            expectedOutput: 'Step 1: Booting up!\nStep 2: 10 + 5 = 15',
            whyItWorks: 'The C++ compiler translates both `cout` lines into machine code so the CPU executes Step 1 first and Step 2 second.',
          },
          {
            label: 'Edge Case / Common Trap: Comments Are Ignored by CPU',
            code: `#include <iostream>
using namespace std;

int main() {
    // cout << "This line NEVER runs!" << endl;
    cout << "Only uncommented lines run." << endl;
    return 0;
}`,
            expectedOutput: 'Only uncommented lines run.',
            whyItWorks: 'Anything after `//` on a line is stripped out before compilation, so the CPU never sees or runs commented-out code.',
          },
          {
            label: 'Real-World Mini-Scenario: Cafe Receipt Calculator',
            code: `#include <iostream>
using namespace std;

int main() {
    int coffee = 120;
    int muffin = 80;
    cout << "Cafe Bill: " << (coffee + muffin) << endl;
    return 0;
}`,
            expectedOutput: 'Cafe Bill: 200',
            whyItWorks: 'RAM holds `120` and `80` temporarily, the CPU adds them to get `200`, and `cout` prints the final receipt total.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'CPU', meaning: 'The processor ("Brain") executing one machine instruction at a time' },
          { symbol: 'RAM', meaning: 'Fast temporary desk memory where variables live while the program runs' },
          { symbol: 'Compiler', meaning: 'Translates your entire C++ file into fast 0s and 1s before running' },
          { symbol: '// comment', meaning: 'Human note completely ignored when building the program' },
        ],
        rememberHook: 'You never write 0s and 1s — write clear C++ steps, RAM holds your numbers, and the Compiler translates for the CPU!',
        checkQuestion: 'Can you explain the difference between CPU, RAM, and SSD, and why we use a C++ compiler instead of typing 0s and 1s? Need any clarification before Topic 2?',
      },
      {
        title: '2. Why Every Weird Symbol Exists (;  { }  <<  //)',
        subtopics: ['#include <iostream> & std', 'int main() Entry Door', 'Curly Braces { } & Blocks', 'Semicolon ; Statement End', 'cout << & Quotes "..."', 'return 0; Exit Signal'],
        analogy:
          'English uses a period `.` to end a sentence and quotes `"..."` around spoken words. C++ simply uses `;` as its period, `{ ... }` as folders grouping lines together, and `<<` as arrows pushing text onto your screen!',
        explanation:
          'New coders often feel intimidated by `#include <iostream>`, `{`, `}`, `;`, and `<<`, yet every symbol has one tiny job. `#include <iostream>` plugs in the keyboard (`cin`) and screen (`cout`) tools so C++ knows how to talk to you. `using namespace std;` saves you from typing `std::` in front of `cout` and `endl` every time. `int main()` is the mandatory **Start Here** door where every C++ program begins executing from top to bottom. Curly braces `{ ... }` wrap statements into one group (open `{` enters the room, close `}` leaves it). Every single instruction ends with a semicolon `;` (forgetting `;` confuses the compiler about where a line ends). Double quotes `"..."` print exact text literally, while `<<` pushes items to `cout`, and `return 0;` tells the operating system your program finished cleanly with zero errors.',
        snippet: `#include <iostream>     // Plug in Screen (cout) & Keyboard (cin)
using namespace std;    // Use standard names cleanly

int main() {            // <-- Computer starts executing RIGHT HERE
    // This note is ignored by the computer!
    cout << "Step 1 done!" << endl;
    return 0;           // Finished cleanly!
}                       // <-- End of main folder`,
        examples: [
          {
            label: 'Normal Case: Chaining Multiple Items with <<',
            code: `#include <iostream>
using namespace std;

int main() {
    cout << "Score: " << 95 << " / " << 100 << endl;
    return 0;
}`,
            expectedOutput: 'Score: 95 / 100',
            whyItWorks: 'You can chain multiple `<<` arrows on one `cout` line to print text and numbers side-by-side cleanly.',
          },
          {
            label: 'Edge Case / Common Trap: Quoted Text vs Calculated Math',
            code: `#include <iostream>
using namespace std;

int main() {
    cout << "5 + 3" << endl;
    cout << 5 + 3 << endl;
    return 0;
}`,
            expectedOutput: '5 + 3\n8',
            whyItWorks: 'Anything inside `"..."` is treated as literal letters (`5 + 3`), whereas unquoted `5 + 3` is evaluated by the CPU into `8`.',
          },
          {
            label: 'Real-World Mini-Scenario: ATM Welcome Screen',
            code: `#include <iostream>
using namespace std;

int main() {
    cout << "=== BANK ATM ===" << endl;
    cout << "Insert card to begin." << endl;
    return 0;
}`,
            expectedOutput: '=== BANK ATM ===\nInsert card to begin.',
            whyItWorks: 'Each `cout` statement ends with `endl` (a newline) and `;` (statement terminator), printing a clean two-line interface.',
          },
        ],
        symbolBreakdown: [
          { symbol: '#include <iostream>', meaning: 'Plugs in standard screen (`cout`) and keyboard (`cin`) capabilities' },
          { symbol: 'int main() { }', meaning: 'Mandatory starting block where C++ begins executing top-to-bottom' },
          { symbol: ';', meaning: 'Period at the end of a C++ instruction (forgetting it causes a syntax error)' },
          { symbol: '<<', meaning: 'Stream insertion arrows pushing text or values OUT to `cout`' },
          { symbol: '"..."', meaning: 'Double quotes tell C++ to print exact characters instead of running them as math' },
        ],
        rememberHook: 'Read `;` as "period.", `{ }` as "start/end group", and `cout <<` as "send to screen!"',
        checkQuestion: 'Does every symbol in `#include <iostream>`, `int main()`, `{ }`, `;`, and `cout <<` make sense now? Ready for Topic 3?',
      },
      {
        title: '3. Variables: Labeled Boxes Inside RAM (= means Store!)',
        subtopics: ['Variables as Typed RAM Boxes', 'Core Types (int, double, char, string, bool)', 'Right-to-Left Assignment (=)', 'Updating Boxes (x = x + 3)', 'Keyboard Input (cin >>)'],
        analogy:
          'Suppose you put `5` coins inside a glass jar labeled `coins`. Later you add `3` more (`coins = coins + 3;`). You take the `5` out, add `3`, and put `8` back inside the exact same `coins` jar!',
        explanation:
          'To remember data while a program runs, you create a **Variable** — a labeled storage box in RAM. Because C++ checks types strictly, you first state **what kind of value fits inside**: `int` holds whole numbers (`5`, `-12`), `double` holds decimals (`4.5`, `3.14`), `char` holds one character inside single quotes (`\'A\'`), `bool` holds `true` or `false`, and `string` (with `#include <string>`) holds text (`"Asha"`). Put a value inside with single `=`. Crucial beginner rule: `=` in coding means **"Compute the RIGHT side first, then store that answer into the LEFT-side box"** — NEVER mathematical equality! That is why `coins = coins + 3;` works smoothly. When waiting for user input, `cin >> box;` pulls typed data from the keyboard into your variable.',
        snippet: `#include <iostream>
using namespace std;

int main() {
    int coins = 5;          // Create whole-number box named 'coins', put 5 inside
    coins = coins + 3;      // Update box: 5 + 3 -> 8 is now inside!

    double bonus = 1.5;     // Decimal box
    cout << "Coins=" << coins << " Bonus=" << bonus << endl;
    return 0;
}`,
        examples: [
          {
            label: 'Normal Case: Creating & Updating Multiple Types',
            code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string player = "Asha";
    int level = 1;
    level = level + 2;
    double health = 95.5;
    cout << player << " Lv." << level << " HP=" << health << endl;
    return 0;
}`,
            expectedOutput: 'Asha Lv.3 HP=95.5',
            whyItWorks: '`string` stores `"Asha"`, `int` stores `1` and updates to `3`, and `double` keeps the `.5` decimal intact.',
          },
          {
            label: 'Edge Case / Common Trap: Integer Box Chops Decimals',
            code: `#include <iostream>
using namespace std;

int main() {
    int whole = 7 / 2;
    double exact = 7.0 / 2;
    cout << "int=" << whole << " double=" << exact << endl;
    return 0;
}`,
            expectedOutput: 'int=3 double=3.5',
            whyItWorks: 'Dividing two `int`s (`7 / 2`) throws away `.5` immediately (`3`), whereas `7.0 / 2` keeps the decimal in a `double` (`3.5`).',
          },
          {
            label: 'Real-World Mini-Scenario: Online Cart Total',
            code: `#include <iostream>
using namespace std;

int main() {
    int qty = 3;
    double price = 149.50;
    double total = qty * price;
    total = total - 50.0; // Apply 50 off coupon
    cout << "Payable: " << total << endl;
    return 0;
}`,
            expectedOutput: 'Payable: 398.5',
            whyItWorks: 'Variables store the quantity and unit price, compute `3 * 149.50 = 448.5`, then overwrite `total` after subtracting the `50.0` discount.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'int / double / string', meaning: 'Box types: whole numbers, decimals, and text respectively' },
          { symbol: '=', meaning: 'Assignment: compute RIGHT side first, store result into LEFT-side variable' },
          { symbol: 'x = x + 3;', meaning: 'Reads old value of `x`, adds `3`, and overwrites `x` with the new sum' },
          { symbol: 'cin >> box;', meaning: 'Waits for keyboard typing and stores it into `box`' },
        ],
        rememberHook: 'Variables are typed RAM jars! Always read `a = b;` right-to-left: "compute `b`, put it inside `a`."',
        checkQuestion: 'Why is `x = x + 1;` valid in C++ even though it looks weird in math, and why do we choose `int` vs `double`? Ready for Topic 4?',
      },
      {
        title: '4. Your First Real Logic: Decisions (if / else)',
        subtopics: ['3 Pillars: Sequence, Decision, Loop', 'if / else Branching', 'Comparison Operators (==, !=, <, >=)', 'Trap: = (Assign) vs == (Compare)', 'Multi-Way else if Decisions'],
        analogy:
          'You make `if / else` decisions every morning: **IF** it is raining, carry an umbrella; **ELSE**, wear sunglasses!',
        explanation:
          'Every app in the world — from video games to banking — is built from just 3 simple building blocks: **Sequence** (running lines top-to-bottom), **Decisions** (`if` a condition is true run one block, `else` run the other), and **Loops** (repeating steps). Inside `if (condition)`, we ask Yes/No questions using comparison operators: `>` (greater), `<` (less), `>=` (greater or equal), `<=` (less or equal), `!=` (not equal), and double equals `==` (equal to). Warning: single `=` overwrites a variable, whereas double `==` checks equality without changing anything! When you have 3 or more mutually exclusive choices, chain `if ... else if ... else` so only the first matching branch runs.',
        snippet: `#include <iostream>
using namespace std;

int main() {
    int marks = 65;

    if (marks >= 50) {
        cout << "PASS" << endl;
    } else {
        cout << "TRY AGAIN" << endl;
    }
    return 0;
}`,
        examples: [
          {
            label: 'Normal Case: Pass vs Retry Decision',
            code: `#include <iostream>
using namespace std;

int main() {
    int marks = 42;
    if (marks >= 50) {
        cout << "PASS" << endl;
    } else {
        cout << "TRY AGAIN" << endl;
    }
    return 0;
}`,
            expectedOutput: 'TRY AGAIN',
            whyItWorks: '`42 >= 50` is false, so C++ skips the `if` braces and runs the `else` block instead.',
          },
          {
            label: 'Edge Case / Common Trap: Boundary >= vs == Check',
            code: `#include <iostream>
using namespace std;

int main() {
    int pin = 1234;
    if (pin == 1234) {
        cout << "Unlocked!" << endl;
    } else {
        cout << "Locked!" << endl;
    }
    return 0;
}`,
            expectedOutput: 'Unlocked!',
            whyItWorks: 'Using double equals `==` tests whether `pin` equals `1234` without overwriting `pin` (single `=` would assign `1234` instead of testing!).',
          },
          {
            label: 'Real-World Mini-Scenario: Movie Ticket Tier by Age',
            code: `#include <iostream>
using namespace std;

int main() {
    int age = 65;
    if (age < 12) {
        cout << "Child Ticket: 100" << endl;
    } else if (age >= 60) {
        cout << "Senior Ticket: 150" << endl;
    } else {
        cout << "Adult Ticket: 250" << endl;
    }
    return 0;
}`,
            expectedOutput: 'Senior Ticket: 150',
            whyItWorks: '`65 < 12` is false, then `65 >= 60` is true, so C++ prints the Senior rate and skips the final `else`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'if (cond) { }', meaning: 'Runs the `{ }` block ONLY when `cond` inside `()` is true' },
          { symbol: 'else if / else', meaning: 'Checked only when all earlier `if` conditions above were false' },
          { symbol: '== vs =', meaning: '`=` stores a value in RAM; `==` compares two values without changing them' },
          { symbol: '>= / <= / !=', meaning: 'Greater-or-equal, less-or-equal, and not-equal comparisons' },
        ],
        rememberHook: 'Every huge app is just Sequence + `if / else` Decisions + Loops — and always use `==` to compare!',
        checkQuestion: 'Can you explain why `if (x == 10)` uses two equals signs while `x = 10;` uses one, and how `else if` picks only one branch? Ready for the Memory Trace & Lab?',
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
