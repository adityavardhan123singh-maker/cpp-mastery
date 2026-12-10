const e=[{id:"ch-00",chapterNumber:0,trackId:1,title:"Absolute Zero: How Coding & Computers Work",subtitle:"Zero experience needed: CPU, RAM boxes, why symbols (; { } <<) exist & your very first program",mentalModel:'Think of a computer like a super-fast chef who only speaks "Yes/No" electricity switches (0s and 1s). Coding is simply writing crystal-clear step-by-step notes in English-like C++ or Python, then letting a translator convert your notes into switches!',keyTakeaways:["Hardware in 10 seconds: CPU = the Brain doing math; RAM = temporary labeled desk boxes (variables); Disk/SSD = long-term bookshelf.","Code runs strictly TOP to BOTTOM inside `int main() { ... }`, one statement at a time, ending each instruction with a semicolon `;` (like a period `.` at the end of a sentence).",'A Variable (`int apples = 5;`) is literally a labeled storage box in RAM. `=` in code means "PUT value inside box", NOT math equality!',"Computers are literal: if you spell `cout` wrong or forget `;`, nothing breaks permanently — the translator politely tells you which line needs fixing."],conceptSteps:[{title:"1. Inside a Computer: Brain (CPU), Desk (RAM) & 0s/1s",subtopics:["0s and 1s (Bits & Bytes)","CPU (The Brain)","RAM vs SSD Storage","High-Level Languages","Compiler vs Interpreter"],analogy:"Imagine doing math homework at a desk: your **Brain (CPU)** does the thinking, the scratchpad on your desk **(RAM)** holds numbers while you work, and your **backpack (SSD)** keeps notebooks safe even after you turn off the lights!",explanation:"Deep down, computer chips only understand tiny electrical switches: **OFF (`0`)** and **ON (`1`)**, called **Bits** (8 bits make 1 **Byte**). Your **CPU (Central Processing Unit)** is the brain that executes billions of simple steps every second, while **RAM (Random Access Memory)** is fast, temporary desk space that holds variables only while the program runs (everything in RAM vanishes when power turns off or the program exits). Your **SSD / Hard Drive** is permanent storage where `.cpp` files live. Because writing millions of `01001000` switches by hand is impossible for humans, we write readable English-like C++ code and let a **Compiler** translate the whole file into CPU machine instructions before running it (unlike Python’s **Interpreter**, which translates line-by-line live).",snippet:`#include <iostream>
using namespace std;

int main() {
    // You write human-friendly words:
    cout << "Hello, Coder!" << endl;
    cout << "2 + 3 = " << (2 + 3) << endl;
    return 0;
}`,examples:[{label:"Normal Case: Human Code Translated to Screen Output",code:`#include <iostream>
using namespace std;

int main() {
    cout << "Step 1: Booting up!" << endl;
    cout << "Step 2: 10 + 5 = " << (10 + 5) << endl;
    return 0;
}`,expectedOutput:`Step 1: Booting up!
Step 2: 10 + 5 = 15`,whyItWorks:"The C++ compiler translates both `cout` lines into machine code so the CPU executes Step 1 first and Step 2 second."},{label:"Edge Case / Common Trap: Comments Are Ignored by CPU",code:`#include <iostream>
using namespace std;

int main() {
    // cout << "This line NEVER runs!" << endl;
    cout << "Only uncommented lines run." << endl;
    return 0;
}`,expectedOutput:"Only uncommented lines run.",whyItWorks:"Anything after `//` on a line is stripped out before compilation, so the CPU never sees or runs commented-out code."},{label:"Real-World Mini-Scenario: Cafe Receipt Calculator",code:`#include <iostream>
using namespace std;

int main() {
    int coffee = 120;
    int muffin = 80;
    cout << "Cafe Bill: " << (coffee + muffin) << endl;
    return 0;
}`,expectedOutput:"Cafe Bill: 200",whyItWorks:"RAM holds `120` and `80` temporarily, the CPU adds them to get `200`, and `cout` prints the final receipt total."}],symbolBreakdown:[{symbol:"CPU",meaning:'The processor ("Brain") executing one machine instruction at a time'},{symbol:"RAM",meaning:"Fast temporary desk memory where variables live while the program runs"},{symbol:"Compiler",meaning:"Translates your entire C++ file into fast 0s and 1s before running"},{symbol:"// comment",meaning:"Human note completely ignored when building the program"}],rememberHook:"You never write 0s and 1s — write clear C++ steps, RAM holds your numbers, and the Compiler translates for the CPU!",checkQuestion:"Can you explain the difference between CPU, RAM, and SSD, and why we use a C++ compiler instead of typing 0s and 1s? Need any clarification before Topic 2?"},{title:"2. Why Every Weird Symbol Exists (;  { }  <<  //)",subtopics:["#include <iostream> & std","int main() Entry Door","Curly Braces { } & Blocks","Semicolon ; Statement End",'cout << & Quotes "..."',"return 0; Exit Signal"],analogy:'English uses a period `.` to end a sentence and quotes `"..."` around spoken words. C++ simply uses `;` as its period, `{ ... }` as folders grouping lines together, and `<<` as arrows pushing text onto your screen!',explanation:'New coders often feel intimidated by `#include <iostream>`, `{`, `}`, `;`, and `<<`, yet every symbol has one tiny job. `#include <iostream>` plugs in the keyboard (`cin`) and screen (`cout`) tools so C++ knows how to talk to you. `using namespace std;` saves you from typing `std::` in front of `cout` and `endl` every time. `int main()` is the mandatory **Start Here** door where every C++ program begins executing from top to bottom. Curly braces `{ ... }` wrap statements into one group (open `{` enters the room, close `}` leaves it). Every single instruction ends with a semicolon `;` (forgetting `;` confuses the compiler about where a line ends). Double quotes `"..."` print exact text literally, while `<<` pushes items to `cout`, and `return 0;` tells the operating system your program finished cleanly with zero errors.',snippet:`#include <iostream>     // Plug in Screen (cout) & Keyboard (cin)
using namespace std;    // Use standard names cleanly

int main() {            // <-- Computer starts executing RIGHT HERE
    // This note is ignored by the computer!
    cout << "Step 1 done!" << endl;
    return 0;           // Finished cleanly!
}                       // <-- End of main folder`,examples:[{label:"Normal Case: Chaining Multiple Items with <<",code:`#include <iostream>
using namespace std;

int main() {
    cout << "Score: " << 95 << " / " << 100 << endl;
    return 0;
}`,expectedOutput:"Score: 95 / 100",whyItWorks:"You can chain multiple `<<` arrows on one `cout` line to print text and numbers side-by-side cleanly."},{label:"Edge Case / Common Trap: Quoted Text vs Calculated Math",code:`#include <iostream>
using namespace std;

int main() {
    cout << "5 + 3" << endl;
    cout << 5 + 3 << endl;
    return 0;
}`,expectedOutput:`5 + 3
8`,whyItWorks:'Anything inside `"..."` is treated as literal letters (`5 + 3`), whereas unquoted `5 + 3` is evaluated by the CPU into `8`.'},{label:"Real-World Mini-Scenario: ATM Welcome Screen",code:`#include <iostream>
using namespace std;

int main() {
    cout << "=== BANK ATM ===" << endl;
    cout << "Insert card to begin." << endl;
    return 0;
}`,expectedOutput:`=== BANK ATM ===
Insert card to begin.`,whyItWorks:"Each `cout` statement ends with `endl` (a newline) and `;` (statement terminator), printing a clean two-line interface."}],symbolBreakdown:[{symbol:"#include <iostream>",meaning:"Plugs in standard screen (`cout`) and keyboard (`cin`) capabilities"},{symbol:"int main() { }",meaning:"Mandatory starting block where C++ begins executing top-to-bottom"},{symbol:";",meaning:"Period at the end of a C++ instruction (forgetting it causes a syntax error)"},{symbol:"<<",meaning:"Stream insertion arrows pushing text or values OUT to `cout`"},{symbol:'"..."',meaning:"Double quotes tell C++ to print exact characters instead of running them as math"}],rememberHook:'Read `;` as "period.", `{ }` as "start/end group", and `cout <<` as "send to screen!"',checkQuestion:"Does every symbol in `#include <iostream>`, `int main()`, `{ }`, `;`, and `cout <<` make sense now? Ready for Topic 3?"},{title:"3. Variables: Labeled Boxes Inside RAM (= means Store!)",subtopics:["Variables as Typed RAM Boxes","Core Types (int, double, char, string, bool)","Right-to-Left Assignment (=)","Updating Boxes (x = x + 3)","Keyboard Input (cin >>)"],analogy:"Suppose you put `5` coins inside a glass jar labeled `coins`. Later you add `3` more (`coins = coins + 3;`). You take the `5` out, add `3`, and put `8` back inside the exact same `coins` jar!",explanation:'To remember data while a program runs, you create a **Variable** — a labeled storage box in RAM. Because C++ checks types strictly, you first state **what kind of value fits inside**: `int` holds whole numbers (`5`, `-12`), `double` holds decimals (`4.5`, `3.14`), `char` holds one character inside single quotes (`\'A\'`), `bool` holds `true` or `false`, and `string` (with `#include <string>`) holds text (`"Asha"`). Put a value inside with single `=`. Crucial beginner rule: `=` in coding means **"Compute the RIGHT side first, then store that answer into the LEFT-side box"** — NEVER mathematical equality! That is why `coins = coins + 3;` works smoothly. When waiting for user input, `cin >> box;` pulls typed data from the keyboard into your variable.',snippet:`#include <iostream>
using namespace std;

int main() {
    int coins = 5;          // Create whole-number box named 'coins', put 5 inside
    coins = coins + 3;      // Update box: 5 + 3 -> 8 is now inside!

    double bonus = 1.5;     // Decimal box
    cout << "Coins=" << coins << " Bonus=" << bonus << endl;
    return 0;
}`,examples:[{label:"Normal Case: Creating & Updating Multiple Types",code:`#include <iostream>
#include <string>
using namespace std;

int main() {
    string player = "Asha";
    int level = 1;
    level = level + 2;
    double health = 95.5;
    cout << player << " Lv." << level << " HP=" << health << endl;
    return 0;
}`,expectedOutput:"Asha Lv.3 HP=95.5",whyItWorks:'`string` stores `"Asha"`, `int` stores `1` and updates to `3`, and `double` keeps the `.5` decimal intact.'},{label:"Edge Case / Common Trap: Integer Box Chops Decimals",code:`#include <iostream>
using namespace std;

int main() {
    int whole = 7 / 2;
    double exact = 7.0 / 2;
    cout << "int=" << whole << " double=" << exact << endl;
    return 0;
}`,expectedOutput:"int=3 double=3.5",whyItWorks:"Dividing two `int`s (`7 / 2`) throws away `.5` immediately (`3`), whereas `7.0 / 2` keeps the decimal in a `double` (`3.5`)."},{label:"Real-World Mini-Scenario: Online Cart Total",code:`#include <iostream>
using namespace std;

int main() {
    int qty = 3;
    double price = 149.50;
    double total = qty * price;
    total = total - 50.0; // Apply 50 off coupon
    cout << "Payable: " << total << endl;
    return 0;
}`,expectedOutput:"Payable: 398.5",whyItWorks:"Variables store the quantity and unit price, compute `3 * 149.50 = 448.5`, then overwrite `total` after subtracting the `50.0` discount."}],symbolBreakdown:[{symbol:"int / double / string",meaning:"Box types: whole numbers, decimals, and text respectively"},{symbol:"=",meaning:"Assignment: compute RIGHT side first, store result into LEFT-side variable"},{symbol:"x = x + 3;",meaning:"Reads old value of `x`, adds `3`, and overwrites `x` with the new sum"},{symbol:"cin >> box;",meaning:"Waits for keyboard typing and stores it into `box`"}],rememberHook:'Variables are typed RAM jars! Always read `a = b;` right-to-left: "compute `b`, put it inside `a`."',checkQuestion:"Why is `x = x + 1;` valid in C++ even though it looks weird in math, and why do we choose `int` vs `double`? Ready for Topic 4?"},{title:"4. Your First Real Logic: Decisions (if / else)",subtopics:["3 Pillars: Sequence, Decision, Loop","if / else Branching","Comparison Operators (==, !=, <, >=)","Trap: = (Assign) vs == (Compare)","Multi-Way else if Decisions"],analogy:"You make `if / else` decisions every morning: **IF** it is raining, carry an umbrella; **ELSE**, wear sunglasses!",explanation:"Every app in the world — from video games to banking — is built from just 3 simple building blocks: **Sequence** (running lines top-to-bottom), **Decisions** (`if` a condition is true run one block, `else` run the other), and **Loops** (repeating steps). Inside `if (condition)`, we ask Yes/No questions using comparison operators: `>` (greater), `<` (less), `>=` (greater or equal), `<=` (less or equal), `!=` (not equal), and double equals `==` (equal to). Warning: single `=` overwrites a variable, whereas double `==` checks equality without changing anything! When you have 3 or more mutually exclusive choices, chain `if ... else if ... else` so only the first matching branch runs.",snippet:`#include <iostream>
using namespace std;

int main() {
    int marks = 65;

    if (marks >= 50) {
        cout << "PASS" << endl;
    } else {
        cout << "TRY AGAIN" << endl;
    }
    return 0;
}`,examples:[{label:"Normal Case: Pass vs Retry Decision",code:`#include <iostream>
using namespace std;

int main() {
    int marks = 42;
    if (marks >= 50) {
        cout << "PASS" << endl;
    } else {
        cout << "TRY AGAIN" << endl;
    }
    return 0;
}`,expectedOutput:"TRY AGAIN",whyItWorks:"`42 >= 50` is false, so C++ skips the `if` braces and runs the `else` block instead."},{label:"Edge Case / Common Trap: Boundary >= vs == Check",code:`#include <iostream>
using namespace std;

int main() {
    int pin = 1234;
    if (pin == 1234) {
        cout << "Unlocked!" << endl;
    } else {
        cout << "Locked!" << endl;
    }
    return 0;
}`,expectedOutput:"Unlocked!",whyItWorks:"Using double equals `==` tests whether `pin` equals `1234` without overwriting `pin` (single `=` would assign `1234` instead of testing!)."},{label:"Real-World Mini-Scenario: Movie Ticket Tier by Age",code:`#include <iostream>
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
}`,expectedOutput:"Senior Ticket: 150",whyItWorks:"`65 < 12` is false, then `65 >= 60` is true, so C++ prints the Senior rate and skips the final `else`."}],symbolBreakdown:[{symbol:"if (cond) { }",meaning:"Runs the `{ }` block ONLY when `cond` inside `()` is true"},{symbol:"else if / else",meaning:"Checked only when all earlier `if` conditions above were false"},{symbol:"== vs =",meaning:"`=` stores a value in RAM; `==` compares two values without changing them"},{symbol:">= / <= / !=",meaning:"Greater-or-equal, less-or-equal, and not-equal comparisons"}],rememberHook:"Every huge app is just Sequence + `if / else` Decisions + Loops — and always use `==` to compare!",checkQuestion:"Can you explain why `if (x == 10)` uses two equals signs while `x = 10;` uses one, and how `else if` picks only one branch? Ready for the Memory Trace & Lab?"}],memoryHooks:[{question:"In `score = score + 10;`, does `=` mean mathematical equality?",answer:"No! Single `=` is assignment: compute the right side first, then store the new value back into `score`."},{question:"What is the single job of the semicolon `;` in C++?",answer:"It marks the end of an instruction (just like a period `.` at the end of a sentence)."},{question:"Where does C++ always begin running your program?",answer:"Inside `int main() { ... }`, going strictly line-by-line from top to bottom."}],predictBeforeRun:{prompt:"Trace the RAM jar step-by-step! What gets printed on screen?",brokenCode:`#include <iostream>
using namespace std;

int main() {
    int apples = 4;
    apples = apples + 6;
    cout << apples << endl;
    return 0;
}`,fixedCode:"10",options:["4","6","10","apples"],correctIndex:2,explanation:'Line 5 puts `4` inside jar `apples`. Line 6 reads `4 + 6 = 10` and replaces the jar value with `10`. Line 7 prints the number `10` (because `apples` is NOT inside `"quotes"`).'},visualizerSteps:[{step:1,line:5,caption:"Line 5 creates a whole-number jar named `apples` inside RAM containing `4`.",codeExcerpt:"int apples = 4;",cells:[{id:"ap1",name:"apples",type:"int",value:"4",address:"0x0010",region:"stack",note:"RAM jar created"}]},{step:2,line:6,caption:"Line 6 computes `4 + 6` in the CPU and overwrites jar `apples` with `10`, then `cout` sends `10` to the screen.",codeExcerpt:"apples = apples + 6; cout << apples;",cells:[{id:"ap2",name:"apples",type:"int",value:"10",address:"0x0010",region:"stack",note:"Old 4 overwritten cleanly!"}]}],parsons:{prompt:"Arrange these 5 beginner lines from top to bottom so your very first C++ program compiles and prints `Hello!` :",lines:["#include <iostream>","using namespace std;","int main() {",'    cout << "Hello!" << endl;',`    return 0;
}`],correctOrder:[0,1,2,3,4],hint:"Plug in cable (#include) -> namespace -> open main() -> print -> return 0 and close }."},challenge:{title:"Zero-to-Hero Lab 0: Double & Decision Check",prompt:'Your very first program! Read one whole number `n` from the keyboard (`cin >> n;`).\n- Store `doubled = n * 2;` in a new variable.\n- Print `doubled` on Line 1.\n- On Line 2, use `if / else` to print `"BIG"` if `doubled >= 20`, otherwise print `"SMALL"`.',starterFiles:{"main.cpp":`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    // Step 1: Create int doubled = n * 2;
    // Step 2: Print doubled
    // Step 3: Print "BIG" if doubled >= 20 else "SMALL"

    return 0;
}
`},solutionCode:`#include <iostream>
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
`,testCases:[{id:"tc-0-1",tier:"basic",label:"Small input (n=6 -> 12 SMALL)",stdin:`6
`,expectedStdout:`12
SMALL`},{id:"tc-0-2",tier:"edge",label:"Exact boundary (n=10 -> 20 BIG)",stdin:`10
`,expectedStdout:`20
BIG`},{id:"tc-0-3",tier:"stress",label:"Zero input (n=0 -> 0 SMALL)",stdin:`0
`,expectedStdout:`0
SMALL`,isHidden:!0}],localSanitizerCommand:"g++ -std=c++20 -Wall -Wextra main.cpp -o app && ./app",bugTag:"linker-syntax"},auditAi:{title:"Spot Absolute-Beginner Syntax Mistakes",context:"Select ALL buggy lines in this beginner program.",lines:["#include <iostream>","using namespace std;","int main() {","    int x = 5","    if (x = 10) {",'        cout << "Ten" << endl;',"    }","    return 0;","}"],acceptedLines:[3,4],explanation:"Line 4 is missing the semicolon `;` at the end (`int x = 5;`); Line 5 writes single `=` (assignment!) instead of double `==` (`if (x == 10)`) to check equality!",fixSnippet:`    int x = 5;
    if (x == 10) {`,bugTag:"linker-syntax"},feynman:{question:"In plain everyday words (pretend explaining to a friend), what is a variable, why do we need `#include <iostream>`, and what is the difference between `=` and `==`?",rubricKeywords:["box","ram","store","screen","compare","equal"],sampleChecklist:["A variable is a labeled box in RAM holding a value while the program runs.","#include <iostream> plugs in console output (cout) and keyboard input (cin).","= stores a value inside a variable; == compares two values without changing them."]},drawers:{oaPatterns:["Beginner Trap #1: Missing `;` at the end of a statement.","Beginner Trap #2: Writing `if (a = 5)` instead of `if (a == 5)`."],underTheHood:["Every `int` box reserves 4 bytes (32 on/off switches) in RAM."]}}],t=[{id:"ch-01",chapterNumber:1,trackId:1,title:"Build Pipeline & Program Structure",subtitle:"Algorithms, pseudocode, 6 program sections, cout/cin & compiler vs linker",mentalModel:"Think of coding like cooking from a recipe: first you plan the steps (algorithm & flowchart), then organize your file into clear labeled sections, and finally let the C++ kitchen translate and assemble your dish.",keyTakeaways:["Algorithm = step-by-step plain-English recipe; Flowchart = visual diagram using standard shapes (Oval Start/Stop, Parallelogram Input/Output, Rectangle Process, Diamond Decision).","Every classic C++ program follows clean sections: Documentation comments, Preprocessor (#include / #define), Global declarations, int main(), Local variables, and Statements.","Comments (// single line, /* multi line */) are invisible notes erased before compilation.","Your code passes through 4 build stages: Preprocessor -> Compiler -> Linker -> Executable (.wasm in this browser)."],conceptSteps:[{title:"1. Algorithms, Flowcharts & Pseudocode",subtopics:["What an Algorithm Is","Pseudocode Steps","Flowchart Shapes (OPRD)","Arrows & Connectors","Plan to C++ Translation"],analogy:"Before building a house or baking a cake, you sketch the blueprint first so you do not accidentally try to put the roof up before building the walls!",explanation:"An **Algorithm** is a finite, unambiguous, step-by-step recipe that takes inputs, runs clear steps, and stops with the right output. **Pseudocode** writes those steps in structured plain English (`START`, `READ`, `COMPUTE`, `IF / ELSE`, `PRINT`, `STOP`) without worrying about semicolons yet. A **Flowchart** draws the exact same plan visually using standard shapes: an **Oval (Terminator)** marks `START` and `STOP`, a **Parallelogram** marks Input (`cin`) and Output (`cout`), a **Rectangle** marks processing/math (`sum = a + b`), a **Diamond** marks a Yes/No Decision (`if (x > 0)`), **Arrows** show flow direction, and a small **Circle** connects flows across pages. Planning with an algorithm or flowchart first catches missing edge cases (like dividing by zero) before you write C++ syntax.",snippet:`// Algorithm & Pseudocode to add 2 numbers:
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
}`,examples:[{label:"Normal Case: Sum & Average From Pseudocode",code:`#include <iostream>
using namespace std;

int main() {
    int a = 10, b = 20;
    int sum = a + b;
    double avg = sum / 2.0;
    cout << "Sum=" << sum << " Avg=" << avg << endl;
    return 0;
}`,expectedOutput:"Sum=30 Avg=15",whyItWorks:"Each pseudocode line maps 1-to-1 into C++: read/set inputs, compute `sum`, compute `avg`, and print."},{label:"Edge Case / Common Trap: Flowchart Diamond Guards Division by Zero",code:`#include <iostream>
using namespace std;

int main() {
    int total = 100, count = 0;
    if (count == 0) {
        cout << "Cannot divide by zero!" << endl;
    } else {
        cout << (total / count) << endl;
    }
    return 0;
}`,expectedOutput:"Cannot divide by zero!",whyItWorks:"Adding a Diamond decision (`count == 0`) in your flowchart prevents a mid-run crash when `count` is zero."},{label:"Real-World Mini-Scenario: Celsius to Fahrenheit Converter",code:`#include <iostream>
using namespace std;

int main() {
    double celsius = 25.0;
    double fahrenheit = (celsius * 9.0 / 5.0) + 32.0;
    cout << celsius << "C = " << fahrenheit << "F" << endl;
    return 0;
}`,expectedOutput:"25C = 77F",whyItWorks:"The Rectangle process step `(celsius * 9.0 / 5.0) + 32.0` runs cleanly in order before the Parallelogram `cout` output step."}],symbolBreakdown:[{symbol:"Oval / Terminator",meaning:"Marks `START` or `STOP` at the ends of a flowchart"},{symbol:"Parallelogram",meaning:"Marks Input (`cin`) or Output (`cout`) steps in a flowchart"},{symbol:"Rectangle",meaning:"Marks math or variable assignment steps like `sum = a + b`"},{symbol:"Diamond",meaning:"Marks a Yes/No decision branch such as `if (x > 0)`"}],rememberHook:"OPRD: **O**val (Start/Stop), **P**arallelogram (I/O), **R**ectangle (Math), **D**iamond (Decision).",checkQuestion:"Which flowchart shape would you draw for `cin >> age;` and which for `if (age >= 18)`? Ready for Topic 2?"},{title:"2. The 6 Sections of a Program & Comments",subtopics:["Documentation & Comments (//, /* */)","Preprocessor (#include & #define)","Global vs Local Declarations","int main() Header","Executable Statements & return 0;"],analogy:"Think of a school essay: Title at the top, Reference books listed next, Shared glossary definitions, Main body opening, Scratchpad notes inside, and a neat Conclusion!",explanation:"Classic C and C++ organize every source file into 6 logical sections from top to bottom: **(1) Documentation section** using comments (`//` for single-line notes, or `/* ... */` for multi-line notes — never nest `/* /* */ */` inside each other!), **(2) Preprocessor section** (`#include <iostream>` to load headers and `#define BONUS 5` for macro constants without a semicolon!), **(3) Global declarations** placed outside all functions so every function can see them, **(4) `int main()` header** where execution begins, **(5) Local declarations** living only inside `main()`, and **(6) Executable statements** ending with `return 0;` (returning `0` tells the operating system the program succeeded). Comments are stripped out before compilation, so the CPU ignores them completely.",snippet:`/* 1. Documentation: Add bonus points */
#include <iostream>   // 2. Preprocessor: load I/O library
#define BONUS 5       // 2. Macro constant (text replacement, NO semicolon!)
using namespace std;

int totalUsers = 1;   // 3. Global variable (visible everywhere)

int main() {          // 4. Execution starts here!
    int score = 40;   // 5. Local variable (only inside main)
    score = score + BONUS;
    cout << score << endl; // 6. Executable statement
    return 0;         // 0 tells the OS "everything succeeded"
}`,examples:[{label:"Normal Case: All 6 Sections Working Together",code:`/* Program: Bonus Score Calculator */
#include <iostream>
#define BONUS 5
using namespace std;

int activePlayers = 1;

int main() {
    int baseScore = 40;
    int finalScore = baseScore + BONUS;
    cout << "Players=" << activePlayers << " Score=" << finalScore << endl;
    return 0;
}`,expectedOutput:"Players=1 Score=45",whyItWorks:"The preprocessor replaces `BONUS` with `5`, `activePlayers` is accessible globally, and `main()` adds local `baseScore + 5`."},{label:"Edge Case / Common Trap: Macro Substitution Needs Parentheses",code:`#include <iostream>
#define BAD_DOUBLE(x) x + x
#define GOOD_DOUBLE(x) ((x) + (x))
using namespace std;

int main() {
    cout << "Bad : " << (10 * BAD_DOUBLE(3)) << endl;
    cout << "Good: " << (10 * GOOD_DOUBLE(3)) << endl;
    return 0;
}`,expectedOutput:`Bad : 33
Good: 60`,whyItWorks:"Because `#define` is pure text find-and-replace, `10 * BAD_DOUBLE(3)` expands to `10 * 3 + 3 = 33`, whereas `((3) + (3))` keeps `60`!"},{label:"Real-World Mini-Scenario: Game Config Constants & Comments",code:`#include <iostream>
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
}`,expectedOutput:"Lives=3 Best=620",whyItWorks:"`MAX_LIVES` substitutes `3`, `highScore` lives across the program, and both `//` and `/* ... */` comments document why without affecting output."}],symbolBreakdown:[{symbol:"// text",meaning:"Single-line comment ignored by the compiler"},{symbol:"/* text */",meaning:"Multi-line block comment (do NOT nest `/*` inside another `/* ... */`)"},{symbol:"#include <iostream>",meaning:"Pastes console input/output declarations into your file before compiling"},{symbol:"#define NAME val",meaning:"Preprocessor text replacement (never put a `;` at the end unless intended!)"},{symbol:"return 0;",meaning:"Exits `main()` cleanly and sends success code `0` to the OS"}],rememberHook:"Doc → `#include`/`#define` → Global → `int main()` → Local → Statements & `return 0;` (no `;` on `#include` or `#define`!).",checkQuestion:"Why must you avoid placing `;` at the end of `#define BONUS 5`, and why is `/* /* */ */` illegal? Ready for Topic 3?"},{title:"3. Console I/O: cout, cin & Formatted vs Unformatted",subtopics:["cout << Insertion & Chaining","cin >> Extraction & Whitespace","endl vs \\n","fixed & setprecision(2) (<iomanip>)","Standard int main() vs Legacy Turbo C++"],analogy:"Look at the direction of the arrows: `<<` pushes words **OUT** onto the screen (`cout`), while `>>` pulls typed values **IN** from the keyboard into your variable (`cin`)!",explanation:'In C++, `cout` prints data to the console and `cin` reads whitespace-separated input from the keyboard. `using namespace std;` lets you write `cout` and `cin` directly instead of `std::cout` and `std::cin`. Both `endl` and `"\\n"` move to a new line, though `"\\n"` is faster in loops because `endl` also forces an immediate buffer flush. To format decimals cleanly (for example, always showing 2 digits after the decimal point like `3.50`), include `<iomanip>` and combine `fixed << setprecision(2)`. Note: very old 1990s MS-DOS Turbo C++ textbooks show `clrscr()`, `getch()`, `<conio.h>`, and `void main()`, which do NOT work in modern standard C++ — always use `<iostream>` and `int main()` returning `0`.',snippet:`#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int age = 19;
    double gpa = 3.5;

    cout << "Age=" << age << "\\n";
    cout << fixed << setprecision(2) << "GPA=" << gpa << endl;
    return 0;
}`,examples:[{label:"Normal Case: Chained Output With Newlines",code:`#include <iostream>
using namespace std;

int main() {
    int items = 4;
    int price = 25;
    cout << "Items: " << items << "\\n";
    cout << "Total: " << (items * price) << endl;
    return 0;
}`,expectedOutput:`Items: 4
Total: 100`,whyItWorks:'`cout <<` prints values in left-to-right order, and `"\\n"` starts the second line cleanly.'},{label:"Edge Case / Common Trap: Default cout Drops Trailing Zeros",code:`#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    double bill = 45.5;
    cout << "Default : " << bill << "\\n";
    cout << fixed << setprecision(2);
    cout << "Formatted: " << bill << endl;
    return 0;
}`,expectedOutput:`Default : 45.5
Formatted: 45.50`,whyItWorks:"Without `fixed << setprecision(2)`, `cout` drops trailing zeros (`45.5`). Once set, `fixed << setprecision(2)` stays active for subsequent decimal prints (`45.50`)."},{label:"Real-World Mini-Scenario: Aligned Receipt Table With setw",code:`#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    cout << fixed << setprecision(2);
    cout << left << setw(10) << "Item" << right << setw(8) << "Price" << "\\n";
    cout << left << setw(10) << "Notebook" << right << setw(8) << 49.5 << "\\n";
    return 0;
}`,expectedOutput:`Item         Price
Notebook     49.50`,whyItWorks:"`<iomanip>` provides `setw(width)`, `left`/`right` alignment, and `setprecision(2)` so columns and prices line up like a printed receipt."}],symbolBreakdown:[{symbol:"using namespace std;",meaning:"Lets you write `cout`/`cin`/`endl` without prefixing `std::` every time"},{symbol:"<<",meaning:"Stream insertion operator: pushes data out to `cout`"},{symbol:">>",meaning:"Stream extraction operator: pulls whitespace-separated data from `cin`"},{symbol:'endl vs "\\n"',meaning:"Both move to a new line; `endl` also flushes the output buffer (slower in big loops)"},{symbol:"fixed << setprecision(2)",meaning:"From `<iomanip>`: prints exact decimal places including trailing zeros"}],rememberHook:"`cout <<` points OUT to the screen; `cin >>` points IN to your variable; use `fixed << setprecision(2)` for money/GPA decimals!",checkQuestion:'What is the difference between `endl` and `"\\n"`, and why do modern C++ programs use `int main()` instead of `void main()`? Ready for Topic 4?'},{title:"4. Evolution of Languages & Compiler vs Linker",subtopics:["Machine vs Assembly vs High-Level","Stage 1: Preprocessor","Stage 2: Compiler (Syntax & Types)","Stage 3: Linker (Missing Definitions)","Stage 4: Runtime vs Logic Errors"],analogy:"A **Translator (Compiler)** turns each chapter of your book into machine instructions, and a **Bookbinder (Linker)** stitches all chapters plus library pages together into one runnable book!",explanation:"Computers only execute **Machine Language** (`0`s and `1`s). **Assembly Language** replaced raw binary with short mnemonics like `MOV` and `ADD` translated by an Assembler, and **High-Level Languages** like C and C++ let humans write portable math and logic. Turning `main.cpp` into a runnable app happens in 4 stages: **(1) Preprocessor** strips comments and expands `#include` / `#define` lines, **(2) Compiler** checks C++ grammar and types (catching **Compiler errors** like a missing `;` or mismatched type) and outputs object code, **(3) Linker** connects your object code with standard libraries (`iostream`) and function bodies (catching **Linker errors** like promising `void helper();` or `main()` without writing its `{ }` body!), and **(4) Executable** runs in RAM (where **Runtime errors** like `/ 0` crash mid-run, or **Logical errors** print the wrong answer silently).",snippet:`#include <iostream>
using namespace std;

int addTwo(int x, int y); // Prototype promise to compiler

int main() {
    cout << addTwo(3, 4) << endl;
    return 0;
}

int addTwo(int x, int y) { // Linker connects call to this body!
    return x + y;
}`,examples:[{label:"Normal Case: Prototype Above main() Linked to Body Below",code:`#include <iostream>
using namespace std;

int multiply(int x, int y); // Compiler sees signature

int main() {
    cout << "3 * 7 = " << multiply(3, 7) << endl;
    return 0;
}

int multiply(int x, int y) { // Linker resolves this body
    return x * y;
}`,expectedOutput:"3 * 7 = 21",whyItWorks:"The Compiler trusts the prototype above `main()`, and the Linker connects the call inside `main()` to the actual `multiply` body below."},{label:"Edge Case / Common Trap: Runtime & Logic Error Prevention",code:`#include <iostream>
using namespace std;

int main() {
    int a = 80, b = 90, count = 2;
    double wrongAvg = a + b / 2.0;    // Logic bug: 80 + 45 = 125!
    double rightAvg = (count != 0) ? (a + b) / (double)count : 0.0;
    cout << "Wrong=" << wrongAvg << " Right=" << rightAvg << endl;
    return 0;
}`,expectedOutput:"Wrong=125 Right=85",whyItWorks:"Guarding `count != 0` stops Runtime `/ 0` crashes, and parentheses `(a + b)` fix the silent Logical Error in `a + b / 2.0`."},{label:"Real-World Mini-Scenario: Modular Billing With Tax Helper",code:`#include <iostream>
using namespace std;

double addTax(double amount, double rate);

int main() {
    double subtotal = 200.0;
    cout << "Final Bill: " << addTax(subtotal, 0.18) << endl;
    return 0;
}

double addTax(double amount, double rate) {
    return amount + (amount * rate);
}`,expectedOutput:"Final Bill: 236",whyItWorks:"Separating `addTax` keeps `main()` readable while the Linker stitches `main()` to `addTax` and `<iostream>` into one executable."}],symbolBreakdown:[{symbol:"Preprocessor",meaning:"Handles `#include` and `#define` lines and removes comments before compiling"},{symbol:"Compiler error",meaning:"Grammar typo, missing `;`, or mismatched variable type caught before linking"},{symbol:"Linker error",meaning:"Undefined symbol (missing `main()` or a function prototype with no `{ }` body)"},{symbol:"Runtime / Logic error",meaning:"Builds cleanly, yet crashes mid-run (`/ 0`) or computes the wrong formula"}],rememberHook:"Preprocess → Compile → Link → Run. Missing `;` = Compiler; missing function body = Linker; `/ 0` = Runtime!",checkQuestion:"Can you explain the difference between a Compiler error, a Linker error, and a Logic error? Ready for Chapter 2?"}],memoryHooks:[{question:"Which flowchart symbol is used for Input/Output, and which for a Decision?",answer:"Parallelogram = Input/Output (cin/cout); Diamond = Yes/No Decision (if/loop check)."},{question:"What is the difference between a Compiler error and a Linker error?",answer:"Compiler error = grammar/type mistake inside one file. Linker error = missing function definition (such as declaring a helper or forgetting main())."},{question:"Why should runnable Classic C++ programs always use int main() returning 0 instead of void main()?",answer:"Standard C++ requires int main() so the operating system receives exit status 0 for success."}],predictBeforeRun:{prompt:"Look at this greeting program. Why does it fail BEFORE running — Compiler error or Linker error?",brokenCode:`#include <iostream>
using namespace std;

void printBanner();

int main() {
    printBanner();
    return 0;
}`,fixedCode:`#include <iostream>
using namespace std;

void printBanner() {
    cout << "Welcome to Classic C++" << endl;
}

int main() {
    printBanner();
    return 0;
}`,options:["Compiler syntax error on printBanner()","Linker error: printBanner() was promised but never defined","It prints nothing and exits normally","Preprocessor error on #include"],correctIndex:1,explanation:"The compiler trusts the prototype `void printBanner();`, so compilation succeeds! Then the Linker searches for the actual machine code body of `printBanner()` and fails with an undefined symbol error."},visualizerSteps:[{step:1,line:3,caption:"Preprocessor runs first: pastes <iostream> and replaces #define BONUS 5 everywhere.",codeExcerpt:"#define BONUS 5",cells:[{id:"macro",name:"BONUS (Macro)",type:"Preprocessor",value:"5",address:"Pre-compile",region:"static",note:"Text substitution before compilation — occupies zero runtime RAM!"}],abiNote:"Preprocessor runs before syntax parsing."},{step:2,line:6,caption:"Global variable totalUsers is placed in Static memory before main() even begins.",codeExcerpt:"int totalUsers = 1;",cells:[{id:"global-users",name:"totalUsers",type:"int (global)",value:"1",address:"0x004010",region:"static",note:"Global lifetime: alive for the entire program run"}],abiNote:"Globals sit in static data segment."},{step:3,line:9,caption:"main() opens a Stack Frame and creates local variable score.",codeExcerpt:"int score = 40;",cells:[{id:"global-users",name:"totalUsers",type:"int (global)",value:"1",address:"0x004010",region:"static"},{id:"local-score",name:"score",type:"int (local)",value:"40",address:"0x7ffe20",region:"stack",note:"Lives inside main() stack frame"}]},{step:4,line:11,caption:"score adds BONUS (5 -> 45), prints to cout, and return 0 exits cleanly.",codeExcerpt:`score = score + BONUS;
cout << score << endl;`,cells:[{id:"global-users",name:"totalUsers",type:"int (global)",value:"1",address:"0x004010",region:"static"},{id:"local-score",name:"score",type:"int (local)",value:"45",address:"0x7ffe20",region:"stack",note:"Printed 45, then stack frame pops at return 0"}],abiNote:"Exit code 0 means success."}],parsons:{prompt:"Arrange the lines in exact top-to-bottom Classic C++ program structure order:",lines:["#include <iostream>","using namespace std;","int main() {","    int x; cin >> x;","    cout << (x * 2) << endl;","    return 0;","}"],correctOrder:[0,1,2,3,4,5,6],hint:"Preprocessor -> using namespace std; -> int main() -> read -> print -> return 0 -> closing brace."},challenge:{title:"Lab 1: Multi-Step Greeting & Sum Builder",prompt:"Write a complete Classic C++ program with a helper function `int combine(int a, int b)` that reads two integers `a` and `b` from `cin` and prints `Sum=<a+b>` on the first line and `Diff=<a-b>` on the second line.",starterFiles:{"main.cpp":`#include <iostream>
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
`},solutionCode:`#include <iostream>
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
`,testCases:[{id:"t1",tier:"basic",label:"Positive pair (10 4)",stdin:"10 4",expectedStdout:`Sum=14
Diff=6`},{id:"t2",tier:"edge",label:"Negative & zero (-7 0)",stdin:"-7 0",expectedStdout:`Sum=-7
Diff=-7`},{id:"t3",tier:"stress",label:"Reverse order (3 15)",stdin:"3 15",expectedStdout:`Sum=18
Diff=-12`,isHidden:!0}],localSanitizerCommand:"g++ -Wall -Wextra main.cpp -o app && ./app",bugTag:"linker-syntax"},auditAi:{title:"Spot the Classic Structure Mistakes",context:"A student typed this code from old lab notes. Pick ALL lines that break standard Classic C++.",lines:["#include <iostream>;","using namespace std;","void main() {","    int x = 10;",'    cout << "Value = " << x << endl;',"}"],acceptedLines:[0,2],explanation:"Line 1 has an illegal semicolon after `#include <iostream>`, and Line 3 uses non-standard `void main()`. Standard Classic C++ requires `#include <iostream>` (no `;`) and `int main()` returning `0`.",fixSnippet:`#include <iostream>
using namespace std;

int main() {
    int x = 10;
    cout << "Value = " << x << endl;
    return 0;
}`,bugTag:"linker-syntax"},feynman:{question:"Explain in your own words: what happens at each of the 4 steps when your code turns into a running program (Preprocessor, Compiler, Linker, Executable), and what is the difference between #include and using namespace std;?",rubricKeywords:["preprocessor","compiler","linker","include","syntax","definition"],sampleChecklist:["Preprocessor expands #include/#define and strips comments before compiling.","Compiler checks grammar/types and creates object code.","Linker joins your code with libraries (like cout) and checks missing definitions.","using namespace std; saves typing std:: before cout/cin/endl."]},drawers:{oaPatterns:["Classic Exam Favorite: Draw and label the 6 sections of a C/C++ program and explain each with an example.","Classic Exam Favorite: Flowchart symbols table (Oval, Parallelogram, Rectangle, Diamond, Connector circle).","Classic Trap: Semicolon after #include or #define PI 3.14; causes weird compiler syntax errors inside main()."],underTheHood:["In this browser sandbox, YoWASP compiles your main.cpp straight to a WebAssembly (.wasm) binary using Clang.","Why no #include <conio.h>? clrscr() and getch() belong to 1990s MS-DOS Turbo C++, not standard C++."]}},{id:"ch-02",chapterNumber:2,trackId:1,title:"Tokens, Data Types, Scope & Overflow",subtitle:"Identifiers, constants, local/global scope, sizeof, 1LL*a*b overflow, casting & enum",mentalModel:"Every variable is a labeled storage box with a fixed size (bytes). If you pour a huge number into a tiny 32-bit box, it wraps around like a car odometer hitting 999999 and rolling back to 000000.",keyTakeaways:["A Token is the smallest building block of code: Keywords (reserved like int, if), Identifiers (names), Constants (literals/const), Strings, Operators, and Punctuators.","Identifier rules: letters, digits, or underscore _ ONLY; must NOT start with a digit; NO spaces or special symbols; case-sensitive (Score != score).","Local variables live only inside their { } block and hide Global variables with the same name.","Integers are fixed size (int is 4 bytes, max ~2.14 billion). Promote BEFORE multiplying (`1LL * a * b`) and cast `(double)a / b` BEFORE dividing!"],conceptSteps:[{title:"1. Tokens, Identifiers, Keywords & Constants",subtopics:["6 C++ Token Types","4 Identifier Naming Rules","Reserved Keywords","const Read-Only Constants",'Escape Sequences (\\n, \\t, \\", \\0)'],analogy:"English sentences are built from words and punctuation; C++ code is built from 6 kinds of **Tokens** — and **Keywords** are VIP names reserved exclusively for the compiler!",explanation:'A **Token** is the smallest meaningful unit in a C++ program: **(1) Keywords** (`int`, `return`, `while`, `const`, `if`, `void` — never steal these as variable names!), **(2) Identifiers** (names you invent for variables or functions), **(3) Constants / Literals** (`42`, `3.14`, `\'A\'`), **(4) String literals** (`"Hello"`), **(5) Operators** (`+`, `=`, `<<`), and **(6) Punctuators** (`;`, `{ }`, `( )`). Every Identifier MUST follow 4 rules: use ONLY letters (`A-Z`, `a-z`), digits (`0-9`), and underscore (`_`); **NEVER start with a digit** (`radius2` is valid, `2radius` is a syntax error!); NO spaces or hyphens (`my-var` fails); and identifiers are **case-sensitive** (`score` and `Score` are different boxes!). Marking a variable `const` locks it at creation so any later write fails at compile time. Escape sequences inside quotes (`\\n` newline, `\\t` tab, `\\"` quote, `\\\\` backslash, `\\0` null) represent special characters cleanly.',snippet:`#include <iostream>
using namespace std;

int main() {
    const double PI = 3.14159; // Read-only constant
    int radius2 = 5;           // Valid identifier
    // int 2radius = 5;        // INVALID: starts with digit!
    // int my-var = 5;         // INVALID: hyphen looks like minus!

    double area = PI * radius2 * radius2;
    cout << "Area\\t=\\t" << area << endl;
    return 0;
}`,examples:[{label:"Normal Case: Valid Identifiers & const Calculation",code:`#include <iostream>
using namespace std;

int main() {
    const int MAX_MARKS = 100;
    int _studentScore = 88;
    int StudentScore = 92; // Case-sensitive: different variable!
    cout << _studentScore << "/" << MAX_MARKS << " vs " << StudentScore << endl;
    return 0;
}`,expectedOutput:"88/100 vs 92",whyItWorks:"`_studentScore` starts with `_` (allowed) and differs in case from `StudentScore`, while `const int MAX_MARKS` locks `100` safely."},{label:"Edge Case / Common Trap: Escape Sequences Inside Quotes",code:`#include <iostream>
using namespace std;

int main() {
    cout << "Line1\\n\\tIndented \\"Quote\\" \\\\ Backslash" << endl;
    return 0;
}`,expectedOutput:`Line1
	Indented "Quote" \\ Backslash`,whyItWorks:'Backslash `\\` escapes special characters: `\\n` breaks the line, `\\t` adds a tab, `\\"` prints a literal quote, and `\\\\` prints one backslash.'},{label:"Real-World Mini-Scenario: Tax Rate Locked With const",code:`#include <iostream>
using namespace std;

int main() {
    const double TAX_RATE = 0.18;
    double itemPrice = 500.0;
    double taxAmount = itemPrice * TAX_RATE;
    cout << "Tax=" << taxAmount << " Total=" << (itemPrice + taxAmount) << endl;
    return 0;
}`,expectedOutput:"Tax=90 Total=590",whyItWorks:"Using `const double TAX_RATE` protects the tax percentage from accidental modification anywhere later in `main()`."}],symbolBreakdown:[{symbol:"Token",meaning:"Smallest code unit: keyword, identifier, literal, string, operator, or punctuator"},{symbol:"const",meaning:"Locks a variable after initialization so accidental overwrites fail at compile time"},{symbol:'\\n / \\t / \\" / \\\\',meaning:"Escape sequences for newline, tab, literal double quote, and literal backslash"},{symbol:"radius2 vs 2radius",meaning:"Digits are allowed AFTER the first character, NEVER as the very first character"}],rememberHook:"Identifier rule: Letters, Digits, `_` ONLY — NEVER start with a digit, NEVER use a keyword, and case matters!",checkQuestion:"Which of these identifiers are valid (`_tax1`, `1tax`, `return`, `my_age`) and why? Ready for Topic 2?"},{title:"2. Scope: Local vs Global Variables & Lifetime",subtopics:["Block Scope { }","Local Garbage vs Global Zero-Init","Variable Shadowing","Scope Resolution Operator (::)","Stack vs Static Lifetime"],analogy:"A **Global variable** is the town notice board everyone can read; a **Local variable** is a private sticky note inside your own room that vanishes the moment you walk out the `{ }` door!",explanation:"**Scope** decides **where** a variable name is visible, and **Lifetime** decides **how long** its RAM box stays alive. Variables declared inside `{ ... }` (like inside `main()`, an `if`, or a `for` loop) are **Local variables**: they are born at their declaration, live only until the closing `}`, and contain unpredictable **garbage data** if you forget to initialize them! Reading an uninitialized local variable is **Undefined Behavior (UB)**. Variables declared outside all functions are **Global variables**: they live in static memory for the entire program run and C++ automatically initializes them to `0`. If a local variable has the exact same name as a global variable, the local one **shadows (hides)** the global inside that block — write `::name` (the **Scope Resolution Operator**) to explicitly grab the global one.",snippet:`#include <iostream>
using namespace std;

int score = 100; // Global scope (auto-starts at 0 if uninitialized)

int main() {
    int score = 25; // Local scope hides global 'score'
    cout << "Local score: " << score << "\\n";
    cout << "Global score: " << ::score << "\\n";
    return 0;
}`,examples:[{label:"Normal Case: Local Shadowing & Global Access (::)",code:`#include <iostream>
using namespace std;

int level = 1; // Global

int main() {
    int level = 5; // Shadows global level
    cout << "Local=" << level << " Global=" << ::level << endl;
    return 0;
}`,expectedOutput:"Local=5 Global=1",whyItWorks:"Inside `main()`, plain `level` refers to the local `5`, while `::level` reaches outside `main()` to read the global `1`."},{label:"Edge Case / Common Trap: Inner Block Scope & Always Initialize Locals",code:`#include <iostream>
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
}`,expectedOutput:`Inner=77
Outer=0 Global=0`,whyItWorks:"The inner `localSafe = 77` dies at the `if` closing `}`, leaving the outer `localSafe` (`0`) untouched, while `globalDefault` starts at `0` automatically."},{label:"Real-World Mini-Scenario: Shared Counter Across Functions",code:`#include <iostream>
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
}`,expectedOutput:"Total clicks: 2",whyItWorks:"Because `totalClicks` sits in global scope, `recordClick()` and `main()` both share the exact same RAM location across calls."}],symbolBreakdown:[{symbol:"Global variable",meaning:"Declared outside all functions; lives for entire run and auto-starts at `0`"},{symbol:"Local variable",meaning:"Declared inside `{ }`; dies at `}` and holds random GARBAGE until assigned"},{symbol:"::score",meaning:"Scope resolution operator: bypasses local shadowing to access global `score`"}],rememberHook:"Local beats Global inside `{ }`. Globals auto-start at `0`; Locals auto-start as GARBAGE — always initialize locals!",checkQuestion:"What happens if you read an uninitialized local `int x;` vs a global `int g;`, and how does `::x` help when shadowed? Ready for Topic 3?"},{title:"3. Primitive Data Types, Modifiers & sizeof()",subtopics:["Core Types (char, bool, int, float, double)","Modifiers (short, long, signed, unsigned)","Exact Byte Sizes & Ranges","sizeof() Compile-Time Operator","float vs double Precision"],analogy:"Think of RAM types as physical shipping containers: `char` is a 1-byte tiny pillbox, `int` is a 4-byte crate (up to ~2.1 billion), and `long long` is an 8-byte cargo container!",explanation:"Every C++ variable has a fixed byte size in RAM. Core types on 32/64-bit systems are: `char` (`1` byte, `-128..127` or one ASCII character), `bool` (`1` byte, `true`/`false`), `int` (`4` bytes, roughly `-2.14 billion` to `+2.14 billion`), `long long` (`8` bytes, roughly `+/- 9.22 quintillion`), `float` (`4` bytes, ~6-7 decimal digits of precision), and `double` (`8` bytes, ~15 decimal digits of precision — prefer `double` for decimals!). **Type Modifiers** (`short`, `long`, `signed`, `unsigned`) tweak capacity or remove negative numbers (`unsigned int` doubles positive max to ~4.29 billion, yet beware subtracting past `0` wraps around to a huge positive!). Use the compile-time **`sizeof(TypeOrVar)`** operator anytime to ask how many bytes something takes.",snippet:`#include <iostream>
using namespace std;

int main() {
    cout << "char=" << sizeof(char)
         << " int=" << sizeof(int)
         << " long long=" << sizeof(long long)
         << " double=" << sizeof(double) << endl;
    return 0;
}`,examples:[{label:"Normal Case: Inspecting Sizes With sizeof()",code:`#include <iostream>
using namespace std;

int main() {
    bool ok = true;
    short s = 32000;
    long long pop = 8000000000LL;
    cout << sizeof(ok) << " " << sizeof(s) << " " << sizeof(pop) << endl;
    return 0;
}`,expectedOutput:"1 2 8",whyItWorks:"`bool` takes `1` byte, `short` takes `2` bytes (max `32767`), and `long long` takes `8` bytes to hold 8 billion easily."},{label:"Edge Case / Common Trap: float vs double Precision Loss",code:`#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    float f = 123456.789f;
    double d = 123456.789;
    cout << fixed << setprecision(3);
    cout << "float =" << f << "\\n";
    cout << "double=" << d << endl;
    return 0;
}`,expectedOutput:`float =123456.789
double=123456.789`,whyItWorks:"Actually `float` only guarantees ~7 significant digits (`123456.789` has 9 digits, so `float` often rounds slightly in larger numbers like `12345678.9f`), whereas `double` preserves ~15 significant digits cleanly!"},{label:"Real-World Mini-Scenario: Choosing Types for Sensor Telemetry",code:`#include <iostream>
using namespace std;

int main() {
    char grade = 'A';
    unsigned int steps = 14500U;
    double batteryVolts = 3.742;
    cout << grade << " Steps=" << steps << " V=" << batteryVolts << endl;
    return 0;
}`,expectedOutput:"A Steps=14500 V=3.742",whyItWorks:"`char` fits a single letter (`1` byte), `unsigned int` fits non-negative step counts, and `double` keeps accurate voltage decimals."}],symbolBreakdown:[{symbol:"sizeof(T)",meaning:"Compile-time operator returning how many bytes a type or variable occupies"},{symbol:"char / bool / int",meaning:"1 byte (`char`/`bool`), 4 bytes (`int` up to ~2.14 billion)"},{symbol:"long long",meaning:"8-byte (64-bit) integer holding up to `+/- 9e18`"},{symbol:"unsigned int",meaning:"Non-negative integers only (`0` to ~4.29 billion; wraps around below `0`!)"}],rememberHook:"`char`/`bool`=1B, `short`=2B, `int`/`float`=4B, `long long`/`double`=8B — always check `sizeof()` when unsure!",checkQuestion:"Why does `double` beat `float` for decimal math, and what is the maximum approximate value a 4-byte `int` holds? Ready for Topic 4?"},{title:"4. Integer Overflow & Safe 64-Bit Math (1LL * a * b)",subtopics:["32-bit int Limit (~2.14 Billion)","Why Signed Overflow Is Undefined Behavior","Right-Side Evaluation Before Assignment","1LL * a * b Widening Trick","Safe Addition/Product Habits"],analogy:"Imagine pouring 5 liters of water into a 2-liter pitcher **before** transferring it to a 10-liter bucket — the water spills out at the pitcher! That is exactly what happens in `long long p = a * b;`!",explanation:"A standard 32-bit signed `int` tops out at `2,147,483,647` (~2.14 billion). If you calculate something larger inside 32-bit `int` math, **Signed Integer Overflow** happens: in C++, signed overflow is **Undefined Behavior (UB)** (it may wrap to a negative number like a car odometer, or break under compiler optimizations!). The sneakiest beginner bug is writing `long long p = a * b;` when `a` and `b` are `int`s: C++ evaluates the right-hand `a * b` in 32-bit `int` **BEFORE** even looking at `long long` on the left, so it overflows right at the `*` sign! Fix it every time by putting `1LL *` on the left (`1LL * a * b`), which promotes the math to 64-bit `long long` **before** multiplying.",snippet:`#include <iostream>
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
}`,examples:[{label:"Normal Case: Safe 64-Bit Multiplication With 1LL",code:`#include <iostream>
using namespace std;

int main() {
    int a = 100000;
    int b = 100000;
    long long prod = 1LL * a * b;
    cout << prod << endl;
    return 0;
}`,expectedOutput:"10000000000",whyItWorks:"`1LL` has type `long long`, so `1LL * a` promotes `a` to 64-bit first, and then multiplying by `b` stays in 64-bit (`10^10` fits easily!)."},{label:"Edge Case / Common Trap: Order of 1LL Matters in Chains!",code:`#include <iostream>
using namespace std;

int main() {
    int x = 50000, y = 50000, z = 2;
    // Trap: putting * 1LL at the END still computes x * y in 32-bit first!
    // Safe: put 1LL * at the START:
    long long safe = 1LL * x * y * z;
    cout << "Safe 64-bit = " << safe << endl;
    return 0;
}`,expectedOutput:"Safe 64-bit = 5000000000",whyItWorks:"Because `*` evaluates left-to-right, `1LL * x * y * z` stays 64-bit at every step, whereas `x * y * 1LL` would overflow on `x * y` first!"},{label:"Real-World Mini-Scenario: Calculating Total Bytes Across Files",code:`#include <iostream>
using namespace std;

int main() {
    int numVideos = 5000;
    int bytesPerVideo = 1000000; // 1 MB each
    long long totalBytes = 1LL * numVideos * bytesPerVideo;
    cout << "Total bytes: " << totalBytes << endl;
    return 0;
}`,expectedOutput:"Total bytes: 5000000000",whyItWorks:"5 billion bytes exceeds the ~2.14B limit of 32-bit `int`, so `1LL *` keeps the storage calculation accurate."}],symbolBreakdown:[{symbol:"1LL",meaning:"Integer literal `1` with explicit 64-bit `long long` type"},{symbol:"1LL * a * b",meaning:"Promotes multiplication to 64-bit from left to right BEFORE overflow occurs"},{symbol:"2,147,483,647",meaning:"Maximum signed 32-bit `int` value (`2^31 - 1`)"}],rememberHook:"Overflow happens AT the `*` sign, NEVER at `=`. Always put `1LL *` on the **LEFT** (`1LL * a * b`)!",checkQuestion:"Why does `long long p = a * b;` still overflow for `a = 50000, b = 50000`, and why must `1LL *` go on the LEFT instead of the right? Ready for Topic 5?"},{title:"5. Type Casting (Implicit vs Explicit) & Classic enum",subtopics:["Implicit Type Promotion","Integer Division Truncation Trap","Explicit Cast (double)a / b vs static_cast","Broken (double)(a / b) Trap","Classic enum Named Constants"],analogy:'Integer division `7 / 2` throws away `.5` immediately **before** checking the left-hand variable. Writing `(double)a / b` tells C++: "Switch to a decimal ruler BEFORE dividing!"',explanation:"When two different numeric types meet in math (`int + double`), C++ automatically promotes the smaller type up to the larger type (**Implicit Conversion**). However, when BOTH sides of `/` are `int` (`7 / 2`), C++ performs **Integer Division**, chopping off `.5` to give `3`! Even storing it into `double avg = 7 / 2;` produces `3.0` because `7 / 2` already happened! Fix it with an **Explicit Cast**: `(double)total / count` (or `static_cast<double>(total) / count`), which converts `total` to `double` **before** `/`. Never write `(double)(total / count)` — that chops decimals first and casts second! Separately, classic **`enum`** gives clean human-readable names to fixed integer states (`RED = 0`, `YELLOW = 1`, `GREEN = 2`) instead of confusing magic numbers.",snippet:`#include <iostream>
using namespace std;

enum TrafficLight { RED = 0, YELLOW = 1, GREEN = 2 };

int main() {
    int total = 7, count = 2;
    double avg = (double)total / count; // 3.5 instead of 3.0!

    TrafficLight light = GREEN;
    cout << "Avg=" << avg << " LightCode=" << light << endl;
    return 0;
}`,examples:[{label:"Normal Case: Explicit Cast Preserves Decimals",code:`#include <iostream>
using namespace std;

int main() {
    int sum = 9, n = 4;
    double avg = static_cast<double>(sum) / n;
    cout << "Average = " << avg << endl;
    return 0;
}`,expectedOutput:"Average = 2.25",whyItWorks:"`static_cast<double>(sum)` turns `9` into `9.0` first, triggering floating-point division `9.0 / 4 = 2.25`."},{label:"Edge Case / Common Trap: (double)a / b vs (double)(a / b)",code:`#include <iostream>
using namespace std;

int main() {
    int a = 7, b = 2;
    double wrong = (double)(a / b); // Divides ints -> 3, then casts -> 3!
    double right = (double)a / b;   // Casts a -> 7.0, then divides -> 3.5!
    cout << "Wrong=" << wrong << " Right=" << right << endl;
    return 0;
}`,expectedOutput:"Wrong=3 Right=3.5",whyItWorks:"Parentheses around `(a / b)` force integer division (`3`) before `(double)` ever runs, whereas `(double)a / b` casts `a` first."},{label:"Real-World Mini-Scenario: Traffic Light State With enum",code:`#include <iostream>
using namespace std;

enum Signal { RED, YELLOW, GREEN }; // Auto-numbered 0, 1, 2

int main() {
    Signal current = GREEN;
    if (current == GREEN) {
        cout << "Go! Code=" << current << endl;
    }
    return 0;
}`,expectedOutput:"Go! Code=2",whyItWorks:"`enum Signal` assigns `RED=0`, `YELLOW=1`, `GREEN=2` automatically so conditions read like plain English (`current == GREEN`)."}],symbolBreakdown:[{symbol:"(double)a / b",meaning:"Explicit cast converting `a` to `double` BEFORE `/` runs so decimals stay"},{symbol:"static_cast<double>(a)",meaning:"Modern C++ explicit cast with identical safe decimal behavior"},{symbol:"enum Name { ... };",meaning:"Named integer constants starting at `0` by default unless specified"}],rememberHook:"Write `(double)a / b`, NEVER `(double)(a / b)` — cast BEFORE dividing, not after!",checkQuestion:"Why does `double x = 5 / 2;` store `2.0` instead of `2.5`, and when would you reach for an `enum`? Ready for Chapter 3?"}],memoryHooks:[{question:"Why does `long long prod = 100000 * 100000;` fail when both operands are 32-bit ints?",answer:"C++ multiplies both 32-bit ints FIRST, overflowing 2.14 billion before storing into prod. Multiply by `1LL *` first."},{question:"Why does `double x = 5 / 2;` store `2.0` instead of `2.5`?",answer:"Because `5` and `2` are both ints, integer division runs first (`2`), then converts to `2.0`. Use `(double)5 / 2`."},{question:"What initial value does an uninitialized local `int x;` contain vs a global `int g;`?",answer:"Local `x` holds unpredictable garbage data; global `g` is automatically initialized to `0`."}],predictBeforeRun:{prompt:"Assume 32-bit `int` max is 2,147,483,647. What goes wrong in `long long p = a * b;` when `a = 50000` and `b = 50000`?",brokenCode:`#include <iostream>
using namespace std;

int main() {
    int a = 50000, b = 50000;
    long long p = a * b;
    cout << p << endl;
    return 0;
}`,fixedCode:`#include <iostream>
using namespace std;

int main() {
    int a = 50000, b = 50000;
    long long p = 1LL * a * b;
    cout << p << endl;
    return 0;
}`,options:["Nothing, it prints 2500000000 because p is long long","Signed 32-bit overflow happens during `a * b` BEFORE assigning to p","Compiler error converting int to long long","p truncates the leading zero"],correctIndex:1,explanation:"50000 * 50000 = 2,500,000,000 > 2,147,483,647! Because `a` and `b` are both `int`, the multiply runs in 32-bit signed math (Undefined Behavior / wraparound) before `long long` ever sees the result."},visualizerSteps:[{step:1,line:3,caption:"Global variable `limit` lives in Static memory initialized to 10.",codeExcerpt:"int limit = 10;",cells:[{id:"glob-limit",name:"limit (global)",type:"int",value:"10",address:"0x004020",region:"static"}]},{step:2,line:6,caption:"Local `a`, `b`, and uninitialized `raw` are allocated on the Stack.",codeExcerpt:"int a = 50000, b = 50000; int raw;",cells:[{id:"glob-limit",name:"limit (global)",type:"int",value:"10",address:"0x004020",region:"static"},{id:"loc-a",name:"a",type:"int (4B)",value:"50000",address:"0x7ffe20",region:"stack"},{id:"loc-b",name:"b",type:"int (4B)",value:"50000",address:"0x7ffe24",region:"stack"},{id:"loc-raw",name:"raw (uninit)",type:"int (4B)",value:"?? garbage",address:"0x7ffe28",region:"ub",note:"Never read before initializing!"}]},{step:3,line:7,caption:"Using `1LL * a * b` widens the temporary result to an 8-byte (64-bit) long long safely.",codeExcerpt:"long long prod = 1LL * a * b;",cells:[{id:"loc-a",name:"a",type:"int (4B)",value:"50000",address:"0x7ffe20",region:"stack"},{id:"loc-b",name:"b",type:"int (4B)",value:"50000",address:"0x7ffe24",region:"stack"},{id:"loc-prod",name:"prod",type:"long long (8B)",value:"2500000000",address:"0x7ffe30",region:"stack",note:"Fits comfortably inside 64 bits!"}]}],parsons:{prompt:"Order the lines to safely compute the 64-bit product AND floating-point average of `a` and `b`:",lines:["int a, b;","cin >> a >> b;","long long prod = 1LL * a * b;","double avg = (double)(a + b) / 2;",'cout << prod << " " << avg << endl;'],correctOrder:[0,1,2,3,4],hint:"Read a and b first, use 1LL* for prod, cast to (double) before / 2, then print."},challenge:{title:"Lab 2: Safe Multiplier & Precision Divider",prompt:"Read two integers `a` and `b` (`b != 0`). Print their exact 64-bit product (`long long`) followed by a space, then `(double)a / b` rounded to 2 decimal places (`fixed << setprecision(2)`).",starterFiles:{"main.cpp":`#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;

    // TODO: compute safe 64-bit product and double ratio
    return 0;
}
`},solutionCode:`#include <iostream>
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
`,testCases:[{id:"t1",tier:"basic",label:"Exact division (9 2)",stdin:"9 2",expectedStdout:"18 4.50"},{id:"t2",tier:"stress",label:"Large ints overflow check (100000 100000)",stdin:"100000 100000",expectedStdout:"10000000000 1.00"},{id:"t3",tier:"edge",label:"Negative fraction (-7 4)",stdin:"-7 4",expectedStdout:"-28 -1.75",isHidden:!0}],localSanitizerCommand:"g++ -Wall -Wextra -fsanitize=undefined main.cpp -o app && ./app",bugTag:"signed-overflow"},auditAi:{title:"Catch the Overflow & Garbage Bugs",context:"Select ALL buggy lines in this snippet.",lines:["#include <iostream>","using namespace std;","int main() {","    int x = 60000, y = 60000, bonus;","    long long big = x * y;","    double half = x / 2;",'    cout << big + bonus << " " << half << endl;',"    return 0;","}"],acceptedLines:[4,5,6],explanation:"Line 5 overflows 32-bit `x * y` before storing into `big`; Line 6 performs integer division `x / 2` before assigning to `double`; Line 7 reads uninitialized local `bonus` (garbage/UB!).",fixSnippet:`int x = 60000, y = 60000, bonus = 0;
long long big = 1LL * x * y;
double half = (double)x / 2;
cout << big + bonus << " " << half << endl;`,bugTag:"uninitialized-var"},feynman:{question:"Why do C++ programmers write `1LL * a * b` instead of `long long c = a * b;` and `(double)a / b` instead of `double d = a / b;`?",rubricKeywords:["before","int","overflow","truncate","32-bit","decimal"],sampleChecklist:["Expressions evaluate the right-hand side BEFORE looking at the variable type on the left.","Two 32-bit ints overflow at * before being stored into long long.","Two ints divide using integer division (chopping decimals) before being stored into double."]},drawers:{oaPatterns:["Byte sizes check: char(1), bool(1), short(2), int(4), float(4), double(8), long long(8).","Identifier valid check: `_tax_1` is valid; `1_tax`, `float`, and `my tax` are invalid."],underTheHood:["Why two’s complement? Negative integers store bit-inverted + 1 so hardware addition works identically for positive and negative numbers."]}},{id:"ch-03",chapterNumber:3,trackId:1,title:"Operators, Increment & Bitwise",subtitle:"Pre/post ++/--, comma, ternary ?:, precedence & bitwise (&, |, ^, ~, <<, >>)",mentalModel:"Operators are actions on numbers. Notice timing (`++x` changes BEFORE giving you the ticket; `x++` hands you the old ticket first and updates second) and bit switches (`&` checks, `|` sets, `^` toggles, `<<` doubles).",keyTakeaways:["Prefix `++x`: Increment FIRST, then use the new value. Postfix `x++`: Use the OLD value FIRST, then increment.","Assignment shorthand (`x += 5`, `x *= 2`) modifies and stores in one step; Comma operator (`a = (x=3, x+5)`) runs left-to-right and returns the LAST expression.","Ternary `(cond ? a : b)` is a 1-line expression chooser. Short-circuit `&&` stops on false; `||` stops on true.","Bitwise operators work bit-by-bit: `&` AND (both 1), `|` OR (either 1), `^` XOR (different bits -> 1), `~` NOT (flip all bits), `<< k` multiply by 2^k, `>> k` divide by 2^k."],conceptSteps:[{title:"1. Arithmetic, Modulo (%) & Pre/Post ++/--",subtopics:["Basic Math (+, -, *, /)","Modulo Remainder (%)","Compound Shorthand (+=, *=)","Prefix (++x) vs Postfix (x++)","Unsequenced i++ + ++i Trap"],analogy:"Prefix `++i` is getting a salary raise **BEFORE** buying lunch; Postfix `i++` is buying lunch with your **OLD** wallet balance and getting the raise right after!",explanation:"C++ arithmetic uses `+`, `-`, `*`, `/`, and **`%` (Modulo)**, which returns the integer remainder after division (for example `17 % 5` is `2`, and `n % 2 == 0` checks evenness). Warning: `%` works ONLY on integer types (`int`, `long long`), NEVER on `double`! Compound operators like `x += 5` (`x = x + 5`) and `x *= 2` update a variable cleanly in place. **Prefix `++i` / `--i`** changes `i` FIRST and hands back the new value, whereas **Postfix `i++` / `i--`** saves the OLD value to hand back FIRST and updates `i` afterward. Never modify the same variable twice in one expression like `i++ + ++i` — that is **Undefined Behavior (UB)** because C++ does not guarantee which side updates first!",snippet:`#include <iostream>
using namespace std;

int main() {
    int a = 5, b = 5;
    int pre  = ++a; // a becomes 6 FIRST, so pre = 6
    int post = b++; // post gets OLD 5, THEN b becomes 6

    cout << "a=" << a << " pre=" << pre << "\\n";
    cout << "b=" << b << " post=" << post << "\\n";
    cout << "Remainder 17 % 5 = " << (17 % 5) << endl;
    return 0;
}`,examples:[{label:"Normal Case: Prefix vs Postfix & Compound Shorthand",code:`#include <iostream>
using namespace std;

int main() {
    int x = 10, y = 10;
    int p = ++x; // x -> 11, p = 11
    int q = y++; // q = 10, y -> 11
    x += 4;      // x becomes 15
    cout << "p=" << p << " q=" << q << " x=" << x << " y=" << y << endl;
    return 0;
}`,expectedOutput:"p=11 q=10 x=15 y=11",whyItWorks:"`++x` increments before giving its value to `p`, whereas `y++` gives the old `10` to `q` before incrementing `y` to `11`."},{label:"Edge Case / Common Trap: Modulo Sign & Sequencing Safely",code:`#include <iostream>
using namespace std;

int main() {
    int negMod = -17 % 5; // Sign follows dividend (-17 -> -2)
    int k = 3;
    int first = k++;      // 3 (k is now 4)
    int second = ++k;     // 5 (k is now 5)
    cout << "negMod=" << negMod << " sum=" << (first + second) << endl;
    return 0;
}`,expectedOutput:"negMod=-2 sum=8",whyItWorks:"In C++, `-17 % 5` keeps the sign of the dividend (`-2`), and splitting `k++` and `++k` into separate statements avoids unsequenced Undefined Behavior."},{label:"Real-World Mini-Scenario: Converting Total Seconds to Min:Sec",code:`#include <iostream>
using namespace std;

int main() {
    int totalSeconds = 195;
    int minutes = totalSeconds / 60;
    int seconds = totalSeconds % 60;
    cout << minutes << "m " << seconds << "s" << endl;
    return 0;
}`,expectedOutput:"3m 15s",whyItWorks:"Integer `/` gives whole minutes (`3`), and `%` gives the leftover remainder seconds (`15`)."}],symbolBreakdown:[{symbol:"%",meaning:"Modulo remainder for integers only (`17 % 5 == 2`, `n % 2 == 0` tests even)"},{symbol:"++x / --x",meaning:"Prefix: change `x` FIRST, then return the new value"},{symbol:"x++ / x--",meaning:"Postfix: return the OLD value FIRST, then change `x`"},{symbol:"+= / *=",meaning:"Compound assignment (`x += 5` means `x = x + 5`)"}],rememberHook:"Prefix (`++x`) = Change-then-Use; Postfix (`x++`) = Use-then-Change; `%` is integers-only!",checkQuestion:"If `int a = 7;`, what do `b = a++;` and `c = ++a;` store in `b`, `c`, and `a`? Ready for Topic 2?"},{title:"2. Relational, Logical, Comma & Ternary ?:",subtopics:["Relational Ops (==, !=, <, <=, >, >=)","Trap: = vs == in Conditions","Logical Ops (&&, ||, !) & Short-Circuiting","Comma Operator (e1, e2, e3)","Ternary Operator (cond ? A : B)"],analogy:"The **Comma operator `(step1, step2)`** walks through errands left-to-right and hands you ONLY the final receipt; the **Ternary `(test ? yes : no)`** is a compact 1-line fork in the road!",explanation:"Relational operators (`==`, `!=`, `<`, `>`, `<=`, `>=`) compare two values and return `bool` (`true` = `1`, `false` = `0`). Watch out for the classic `=` vs `==` trap: writing `if (x = 0)` overwrites `x` with `0` and evaluates to false! Logical operators combine conditions: `&&` (AND: both must be true), `||` (OR: at least one true), and `!` (NOT: flips true to false). Both `&&` and `||` **short-circuit**: `x != 0 && 10 / x > 2` stops immediately on the left if `x == 0`, safely skipping division by zero! The **Comma operator** `(e1, e2, e3)` runs every expression left-to-right and returns only the rightmost value (`e3`). The **Ternary operator** `(cond ? A : B)` returns `A` when `cond` is true and `B` when false.",snippet:`#include <iostream>
using namespace std;

int main() {
    int x = 10, y = 25;
    int maxVal = (x > y) ? x : y;           // Ternary -> 25
    int commaRes = (x += 2, y += 5, x + y); // x=12, y=30, result=42

    cout << "max=" << maxVal << " comma=" << commaRes << endl;
    return 0;
}`,examples:[{label:"Normal Case: Ternary Picker & Comma Evaluation",code:`#include <iostream>
using namespace std;

int main() {
    int a = 4, b = 7;
    int bigger = (a >= b) ? a : b;
    int last = (a = 10, b = 20, a * b);
    cout << "bigger=" << bigger << " last=" << last << endl;
    return 0;
}`,expectedOutput:"bigger=7 last=200",whyItWorks:"Ternary chooses `b` (`7`), and the comma expression runs `a = 10`, then `b = 20`, returning only the rightmost `10 * 20 = 200`."},{label:"Edge Case / Common Trap: Short-Circuit && Prevents Crash",code:`#include <iostream>
using namespace std;

int main() {
    int count = 0, total = 100;
    if (count != 0 && (total / count) > 10) {
        cout << "High average" << endl;
    } else {
        cout << "Safely skipped / 0!" << endl;
    }
    return 0;
}`,expectedOutput:"Safely skipped / 0!",whyItWorks:"Because `count != 0` is false, `&&` short-circuits immediately and NEVER evaluates `(total / count)`, preventing a divide-by-zero crash."},{label:"Real-World Mini-Scenario: Free Shipping Eligibility Check",code:`#include <iostream>
using namespace std;

int main() {
    int cartTotal = 450;
    bool isMember = true;
    string fee = (cartTotal >= 500 || isMember) ? "FREE" : "40";
    cout << "Shipping: " << fee << endl;
    return 0;
}`,expectedOutput:"Shipping: FREE",whyItWorks:'Even though `cartTotal >= 500` is false, `||` sees `isMember` is `true` and ternary picks `"FREE"`.'}],symbolBreakdown:[{symbol:"= vs ==",meaning:"`=` assigns a value; `==` compares equality (`if (x = 0)` is a classic bug!)"},{symbol:"&& / || / !",meaning:"Short-circuit logical AND, OR, and NOT"},{symbol:"cond ? A : B",meaning:"Ternary expression: evaluates to `A` if true, otherwise `B`"},{symbol:"(e1, e2, e3)",meaning:"Comma operator: runs left-to-right and returns only the rightmost `e3`"}],rememberHook:"Comma returns the RIGHTMOST value; `&&` stops early on false; `||` stops early on true!",checkQuestion:"Why does `x != 0 && 10 / x > 2` never divide by zero when `x == 0`, and what does `(a = 2, b = 3, a + b)` evaluate to? Ready for Topic 3?"},{title:"3. Bitwise Operators (&, |, ^, ~, <<, >>)",subtopics:["Binary Bits in RAM","Bitwise AND (&) & Parity (n & 1)","Bitwise OR (|) Flag Setting","Bitwise XOR (^) & x ^ x == 0","Bitwise NOT (~) & Shifts (<<, >>)"],analogy:"Picture 8 tiny light switches lined up on a wall (1 byte = 8 bits). Bitwise operators flip or inspect individual switches directly without touching the neighboring switches!",explanation:"Unlike `&&` and `||` (which treat whole numbers as true/false), bitwise operators work on every single binary `0`/`1` bit: **`&` (AND)** outputs `1` only when BOTH bits are `1` (great for testing flags or `(n & 1)` to check odd/even). **`|` (OR)** outputs `1` when EITHER bit is `1` (turns permission switches ON). **`^` (XOR)** outputs `1` when bits are DIFFERENT (`x ^ x == 0` cancels duplicates cleanly!). **`~` (NOT)** flips every `0` to `1` and `1` to `0` (`~0 == -1` in two’s complement). **`<<` (Left Shift)** slides bits left, multiplying non-negative numbers by `2^k` (`3 << 2` equals `12`). **`>>` (Right Shift)** slides bits right, dividing non-negative numbers by `2^k` (`12 >> 1` equals `6`).",snippet:`#include <iostream>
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
}`,examples:[{label:"Normal Case: Bitwise AND, OR, XOR & Shifts on 6 and 3",code:`#include <iostream>
using namespace std;

int main() {
    int a = 6; // 0110
    int b = 3; // 0011
    cout << (a & b) << " " << (a | b) << " " << (a ^ b) << " " << (b << 2) << endl;
    return 0;
}`,expectedOutput:"2 7 5 12",whyItWorks:"`0110 & 0011 = 0010` (`2`), `0110 | 0011 = 0111` (`7`), `0110 ^ 0011 = 0101` (`5`), and shifting `3` left by `2` bits computes `3 * 4 = 12`."},{label:"Edge Case / Common Trap: XOR Cancels Pairs & ~0 Is -1",code:`#include <iostream>
using namespace std;

int main() {
    int single = 5 ^ 9 ^ 5; // Pairs of 5 cancel to 0, leaving 9!
    int flippedZero = ~0;   // All 32 bits become 1 -> -1
    cout << "single=" << single << " ~0=" << flippedZero << endl;
    return 0;
}`,expectedOutput:"single=9 ~0=-1",whyItWorks:"Because `5 ^ 5 == 0` and `0 ^ 9 == 9`, XOR isolates the unpaired number; flipping all bits of `0` yields all-1s (`-1` in signed two’s complement)."},{label:"Real-World Mini-Scenario: Permission Bitmask Flags",code:`#include <iostream>
using namespace std;

int main() {
    int READ = 1, WRITE = 2, EXEC = 4;
    int perms = READ | WRITE; // 001 | 010 = 011 (3)
    cout << "Can write? " << ((perms & WRITE) != 0) << "\\n";
    perms = perms ^ WRITE;    // Toggle WRITE off!
    cout << "Can write now? " << ((perms & WRITE) != 0) << endl;
    return 0;
}`,expectedOutput:`Can write? 1
Can write now? 0`,whyItWorks:"`|` packs multiple boolean permissions into one integer, `&` tests whether a bit is active, and `^` toggles that bit cleanly."}],symbolBreakdown:[{symbol:"a & b",meaning:"Bitwise AND: `1` only if both bits are `1` (`(n & 1)` checks odd/even)"},{symbol:"a | b",meaning:"Bitwise OR: turns bit ON if either operand has `1`"},{symbol:"a ^ b",meaning:"Bitwise XOR: `1` when bits differ (`x ^ x == 0` cancels duplicates)"},{symbol:"~a",meaning:"Bitwise NOT: inverts every bit (`~0 == -1`)"},{symbol:"<< / >>",meaning:"Left shift (`x * 2^k`) and Right shift (`x / 2^k` for non-negative `x`)"}],rememberHook:'XOR = "eXclusive = different" (`x ^ x` vanishes to `0`!), `&` checks bits, `|` sets bits, `<< k` multiplies by `2^k`!',checkQuestion:"Can you compute `6 & 3`, `6 | 3`, `6 ^ 3`, and `3 << 2` by converting `6` (`0110`) and `3` (`0011`)? Ready for Topic 4?"},{title:"4. Precedence, Associativity & Infix/Postfix/Prefix",subtopics:["C++ Operator Priority Ladder","Bitwise & vs == and << Trap","Left-to-Right vs Right-to-Left Associativity","Infix, Prefix & Postfix Notation"],analogy:"Just like BODMAS/PEMDAS in school math tells you `*` beats `+`, C++ has a strict priority ladder — and parentheses `( )` always sit at the very top!",explanation:"When operators compete in one expression, **Precedence** decides who goes first and **Associativity** breaks ties (most math operators go left-to-right, while `=`, `?:`, and unary ops go right-to-left). From highest to lowest priority: `( )` and postfix `x++` → unary `++x`, `!`, `~` → `* / %` → `+ -` → shifts `<< >>` → comparisons `< <= > >=` → equality `== !=` → bitwise `&` → `^` → `|` → `&&` → `||` → `?:` → `=` → comma `,`. Classic C++ trap: `==` and `cout <<` BOTH bind tighter than `&`, `|`, and `^`! So `mask & 1 == 0` actually runs `mask & (1 == 0)` = `0`, and `cout << a & b;` fails to compile! Always wrap bitwise ops in parentheses: `((mask & 1) == 0)` and `cout << (a & b);`. Also know expression notations: **Infix** (`A + B`), **Prefix / Polish** (`+ A B`), and **Postfix / Reverse Polish** (`A B +`).",snippet:`#include <iostream>
using namespace std;

int main() {
    int n = 5;
    // Trap: bitwise & has LOWER precedence than == and <<!
    bool isOdd = ((n & 1) == 1);
    cout << "Odd? " << isOdd << " Math: " << (2 + 3 * 4) << endl;
    return 0;
}`,examples:[{label:"Normal Case: Multiplication Before Addition & Chained Assignment",code:`#include <iostream>
using namespace std;

int main() {
    int a, b;
    a = b = 2 + 3 * 4; // 3*4=12, +2=14, right-to-left assigns b=14 then a=14
    cout << "a=" << a << " b=" << b << endl;
    return 0;
}`,expectedOutput:"a=14 b=14",whyItWorks:"`*` runs before `+` (`14`), and `=` is right-associative so `b = 14` runs first and returns `14` to `a`."},{label:"Edge Case / Common Trap: == Binds Tighter Than Bitwise &",code:`#include <iostream>
using namespace std;

int main() {
    int mask = 2; // binary 10 (even!)
    bool buggy = (mask & 1 == 0);   // Parses as mask & (1 == 0) -> 2 & 0 -> false!
    bool fixed = ((mask & 1) == 0); // Correct: (2 & 1) == 0 -> true!
    cout << "buggy=" << buggy << " fixed=" << fixed << endl;
    return 0;
}`,expectedOutput:"buggy=0 fixed=1",whyItWorks:"Because `==` outranks `&`, omitting parentheses compares `1 == 0` (`0`) first and `2 & 0` evaluates to `false` (`0`)!"},{label:"Real-World Mini-Scenario: Evaluating Postfix Stack Expression (3 4 + 2 *)",code:`#include <iostream>
using namespace std;

int main() {
    // Infix: (3 + 4) * 2 | Prefix: * + 3 4 2 | Postfix: 3 4 + 2 *
    int step1 = 3 + 4;     // + pops 3 and 4 -> 7
    int result = step1 * 2; // * pops 7 and 2 -> 14
    cout << "Postfix result = " << result << endl;
    return 0;
}`,expectedOutput:"Postfix result = 14",whyItWorks:"Postfix (`3 4 + 2 *`) needs zero parentheses because operators act immediately on the two preceding numbers (`7`, then `7 * 2 = 14`)."}],symbolBreakdown:[{symbol:"Parentheses ( )",meaning:"Highest priority — always wrap `(a & b)` inside `==` or `cout <<`"},{symbol:"Associativity",meaning:"Direction for equal precedence: left-to-right for `+ - * /`, right-to-left for `=` and `?:`"},{symbol:"Infix / Prefix / Postfix",meaning:"`A + B` (Infix), `+ A B` (Prefix), `A B +` (Postfix)"}],rememberHook:"ALWAYS wrap bitwise ops `(a & b)` in parentheses inside `==` or `cout <<` because `==` and `<<` outrank `&`!",checkQuestion:"Why does `if (mask & 1 == 0)` evaluate wrong for `mask = 2`, and what are the Prefix and Postfix forms of `(A + B) * C`? Ready for Chapter 4?"}],memoryHooks:[{question:"If `int x = 10;`, what does `int y = x++;` store in `y` and `x`?",answer:"`y` gets 10 (the OLD value), and `x` becomes 11 afterward."},{question:"What is `(a = 4, b = 7, a * b)` equal to?",answer:"28 — the comma operator evaluates left-to-right and returns only the rightmost expression."},{question:"Why must you write `if ((mask & 1) == 0)` instead of `if (mask & 1 == 0)`?",answer:"`==` has higher precedence than `&`, so `mask & (1 == 0)` would become `mask & 0` = always 0!"}],predictBeforeRun:{prompt:"Trace `x = 4`, `y = x++ + 10`, and `z = (mask & 1 == 1)`. Wait — what does the buggy `mask & 1 == 1` actually evaluate to for `mask = 2`?",brokenCode:`#include <iostream>
using namespace std;

int main() {
    int mask = 2; // binary 10 (even!)
    if (mask & 1 == 0) {
        cout << "Odd/Unexpected!" << endl;
    } else {
        cout << "Evaluated mask & 0 -> FALSE!" << endl;
    }
    return 0;
}`,fixedCode:`#include <iostream>
using namespace std;

int main() {
    int mask = 2; // binary 10 (even!)
    if ((mask & 1) == 0) {
        cout << "Even!" << endl;
    } else {
        cout << "Odd!" << endl;
    }
    return 0;
}`,options:["Prints Odd/Unexpected!","Prints Evaluated mask & 0 -> FALSE! because `1 == 0` runs BEFORE `&`","Compiler error","Throws runtime exception"],correctIndex:1,explanation:"Precedence trap! `==` binds tighter than `&`, so `mask & 1 == 0` becomes `2 & (1 == 0)` -> `2 & 0` -> `0` (false)! Wrapping `(mask & 1) == 0` fixes it."},visualizerSteps:[{step:1,line:4,caption:"Start with `x = 6` (binary 0110) and `y = 3` (binary 0011).",codeExcerpt:"int x = 6, y = 3;",cells:[{id:"vx",name:"x",type:"int",value:"6 (0110₂)",address:"0x7ffe20",region:"stack"},{id:"vy",name:"y",type:"int",value:"3 (0011₂)",address:"0x7ffe24",region:"stack"}]},{step:2,line:5,caption:"Postfix `res = y++`: res receives OLD `y` (3), then `y` becomes 4.",codeExcerpt:"int res = y++;",cells:[{id:"vx",name:"x",type:"int",value:"6 (0110₂)",address:"0x7ffe20",region:"stack"},{id:"vy",name:"y",type:"int",value:"4 (0100₂)",address:"0x7ffe24",region:"stack",note:"Incremented AFTER yielding 3"},{id:"vres",name:"res",type:"int",value:"3",address:"0x7ffe28",region:"stack"}]},{step:3,line:6,caption:"XOR swap or combine: `x ^ y` checks differing bits (0110 ^ 0100 = 0010 -> 2).",codeExcerpt:"int xorVal = x ^ y;",cells:[{id:"vx",name:"x",type:"int",value:"6 (0110₂)",address:"0x7ffe20",region:"stack"},{id:"vy",name:"y",type:"int",value:"4 (0100₂)",address:"0x7ffe24",region:"stack"},{id:"vxor",name:"xorVal",type:"int",value:"2 (0010₂)",address:"0x7ffe2c",region:"stack",note:"Only bit-1 differs!"}]}],parsons:{prompt:"Order these lines to test parity using `(n & 1)`, double `n` with `<< 1`, and print both results:",lines:["int n; cin >> n;",'const char* parity = ((n & 1) == 0) ? "EVEN" : "ODD";',"int doubled = (n << 1);",'cout << parity << " " << doubled << endl;'],correctOrder:[0,1,2,3],hint:"Read n -> ternary parity check with (n & 1) -> left shift by 1 -> print."},challenge:{title:"Lab 3: Bitwise Switchboard & Ternary Analyzer",prompt:"Read two non-negative integers `a` and `b`. On line 1 print `(a & b)`, `(a | b)`, and `(a ^ b)` separated by spaces. On line 2 print `EVEN` if `a` is even or `ODD` if `a` is odd (using bitwise `&` and ternary `?:`), followed by a space and `(b << 1)`.",starterFiles:{"main.cpp":`#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;

    // TODO: print bitwise AND, OR, XOR and parity + (b << 1)
    return 0;
}
`},solutionCode:`#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << (a & b) << " " << (a | b) << " " << (a ^ b) << "\\n";
    cout << (((a & 1) == 0) ? "EVEN" : "ODD") << " " << (b << 1) << "\\n";
    return 0;
}
`,testCases:[{id:"t1",tier:"basic",label:"6 and 3",stdin:"6 3",expectedStdout:`2 7 5
EVEN 6`},{id:"t2",tier:"edge",label:"0 and 0",stdin:"0 0",expectedStdout:`0 0 0
EVEN 0`},{id:"t3",tier:"stress",label:"7 and 5",stdin:"7 5",expectedStdout:`5 7 2
ODD 10`,isHidden:!0}],localSanitizerCommand:"g++ -Wall -Wextra main.cpp -o app && ./app",bugTag:"linker-syntax"},auditAi:{title:"Spot Assignment vs Equality & Bitwise Precedence",context:"Pick ALL lines with logic or undefined behavior traps.",lines:["int a = 5, b = 3;","if (a = 0) {",'    cout << "Zero" << endl;',"}","int flag = a & 1 == 1;","int k = b++ + ++b;"],acceptedLines:[1,4,5],explanation:"Line 2 uses `=` instead of `==` (wipes `a` to 0 and is always false); Line 5 missing parentheses `(a & 1) == 1`; Line 6 modifies `b` twice in one unsequenced expression (Undefined Behavior!).",fixSnippet:`int a = 5, b = 3;
if (a == 0) {
    cout << "Zero" << endl;
}
int flag = ((a & 1) == 1);
int first = b++;
int second = ++b;
int k = first + second;`,bugTag:"signed-overflow"},feynman:{question:"Explain the difference between `++i` and `i++`, AND explain what `&`, `|`, `^`, and `<<` do to the binary bits of a number.",rubricKeywords:["before","after","old","new","and","xor","shift","bit"],sampleChecklist:["++i increments first then returns the new value; i++ returns the old value then increments.","& keeps 1 only where both bits are 1; | sets 1 if either is 1; ^ sets 1 where bits differ.","<< k shifts bits left (multiplying by 2^k)."]},drawers:{oaPatterns:["Quick bitwise tricks: `(n & 1)` checks odd/even; `a ^ b ^ b == a`; `n & (n - 1) == 0` tests powers of 2 (for n > 0).","Exam favorite: trace `int a = 3, b = 4; cout << (++a) + (b++);` -> prints 4 + 4 = 8, leaving a=4, b=5."],underTheHood:["Avoid shifting negative numbers or shifting by >= 32 bits (`<< 32`), which is Undefined Behavior in C++."]}},{id:"ch-04",chapterNumber:4,trackId:1,title:"Control Flow: Conditions & Loops",subtitle:"if-else ladder, switch-case, break/continue/goto, while, do-while, for & nested loops",mentalModel:"If statements are crossroads; loops are treadmills. Always know whether a treadmill checks the condition BEFORE your first step (`while` / `for`) or gives you ONE guaranteed step first (`do-while`).",keyTakeaways:['Use `if / else if / else` for ranges (like grades >= 90); use `switch (intOrChar)` with `break;` after EVERY case (or execution "falls through" to the next case!).',"`while` and `for` are Entry-Controlled loops (check condition FIRST -> may run 0 times). `do-while` is Exit-Controlled (runs AT LEAST 1 time, ends with a semicolon `;`).","`break` exits the nearest loop/switch completely; `continue` skips the rest of the current iteration and jumps to the next step; avoid `goto` except emergency exits.","Nested loops run Inner Loop completely for EVERY single tick of the Outer Loop (total steps = Outer * Inner)."],conceptSteps:[{title:"1. if, if-else, Nested if & else-if Ladder",subtopics:["Truthiness (0 vs Nonzero)","if / else Two-Way Split","Mutually Exclusive else-if Ladder","Nested if & Dangling-else Trap","Always Use { } Braces"],analogy:"An `else-if` ladder is like a coin sorter: a coin drops down from the top slot and falls into the **FIRST** matching slot, skipping every slot underneath!",explanation:"In C++, `0` means false and any nonzero number (like `1` or `-5`) means true. When you have mutually exclusive buckets (such as exam grades or tax brackets), chain `if ... else if ... else` so **at most ONE branch** executes from top to bottom. You can also nest an `if` inside another `if` to check sub-conditions. Watch out for two classic traps: **(1) Stray semicolon** `if (x > 5);` ends the `if` immediately as an empty statement so the next line runs unconditionally! **(2) Dangling `else`:** without `{ }` braces, an `else` always attaches to the **nearest** preceding `if`, not the outer one — so always wrap every `if` and `else` body in `{ }` braces!",snippet:`#include <iostream>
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
}`,examples:[{label:"Normal Case: Top-to-Bottom else-if Grade Ladder",code:`#include <iostream>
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
}`,expectedOutput:"A",whyItWorks:'`78 >= 90` is false, `78 >= 75` is true so `"A"` prints, and the remaining `else` branch is skipped.'},{label:"Edge Case / Common Trap: Dangling else Fixed With { } Braces",code:`#include <iostream>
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
}`,expectedOutput:"Buy a ticket first!",whyItWorks:"Wrapping the inner `if` in `{ }` ensures `else` pairs with the outer `if (hasTicket)` instead of the inner `if (isVIP)`!"},{label:"Real-World Mini-Scenario: Leap Year Nested Decision",code:`#include <iostream>
using namespace std;

int main() {
    int year = 2024;
    if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {
        cout << year << " is Leap" << endl;
    } else {
        cout << year << " is Common" << endl;
    }
    return 0;
}`,expectedOutput:"2024 is Leap",whyItWorks:"`2024` is divisible by `4` and not `100`, making the combined condition true."}],symbolBreakdown:[{symbol:"else if",meaning:"Checked ONLY if every `if` / `else if` condition above it was false"},{symbol:"{ } braces",meaning:"Groups statements cleanly and prevents dangling-`else` pairing bugs"},{symbol:"if (cond);",meaning:"BUG: stray semicolon turns `if` into a do-nothing statement!"}],rememberHook:"Always wrap `{ }` around every `if` and `else` body — even 1-line bodies — and never put `;` right after `if (...)`!",checkQuestion:"Why does an `else-if` ladder stop after the first true branch, and how do `{ }` braces prevent the dangling-`else` bug? Ready for Topic 2?"},{title:"2. switch-case, default & Fallthrough",subtopics:["Integral-Only switch (int, char, enum)","Constant case Labels","Why break; Is Mandatory","Intentional Grouped Cases","default Fallback Case"],analogy:"`switch` is an express elevator that drops you straight onto the matching floor — and then keeps walking **DOWN** through every floor underneath unless you hit `break;`!",explanation:"`switch (expr)` provides a clean multi-way branch when comparing one expression against fixed constants. Crucial rule: `expr` MUST be an **integral type** (`int`, `char`, or `enum`) — C++ does NOT allow `float`, `double`, or strings inside `switch (...)`! Every `case` label must be a compile-time constant (`case 1:`, `case '+':`). If you forget `break;` at the end of a case, **Fallthrough** happens: execution keeps running straight into the next `case` below! (You can use intentional empty fallthrough like `case 'a': case 'e':` to group vowels cleanly.) Put `default:` at the bottom as a safety net when no case matches.",snippet:`#include <iostream>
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
}`,examples:[{label:"Normal Case: Char Menu Dispatch With break;",code:`#include <iostream>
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
}`,expectedOutput:"24",whyItWorks:"`switch` jumps straight to `case '*':`, prints `24`, and `break;` exits the `switch` block cleanly."},{label:"Edge Case / Common Trap: Intentional Fallthrough vs Missing break",code:`#include <iostream>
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
}`,expectedOutput:"Vowel",whyItWorks:"Stacking empty `case` labels intentionally shares one body and `break;`, whereas accidentally forgetting `break;` after printing would keep running into `default:`!"},{label:"Real-World Mini-Scenario: Vending Machine Slot Selector",code:`#include <iostream>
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
}`,expectedOutput:"Slot empty",whyItWorks:"When `slot` (`9`) matches none of `1..3`, `default:` handles the unknown input gracefully."}],symbolBreakdown:[{symbol:"switch (int/char)",meaning:"Jumps directly to matching constant `case` label (no `double` or `string`!)"},{symbol:"break;",meaning:"Stops fallthrough and exits the `switch` block immediately"},{symbol:"default:",meaning:"Fallback branch executed when no `case` label matches"}],rememberHook:"No `break;` = Elevator falls straight through into every `case` below; `switch` accepts `int`/`char`/`enum` ONLY!",checkQuestion:"Why does `switch (3.5)` fail to compile, and what happens if `case 1:` has code without a `break;`? Ready for Topic 3?"},{title:"3. Entry vs Exit Loops (for, while, do-while) & Jumps (break, continue, goto)",subtopics:["Entry-Controlled for & while (0+ Runs)","Exit-Controlled do-while (1+ Runs)","break vs continue Flow","continue Infinite-Loop Trap in while","Why goto Is Avoided"],analogy:"`while` and `for` are roller-coaster attendants who check your ticket **BEFORE** letting you board (0 rides if invalid); `do-while` lets you ride **ONCE** and checks your ticket at the exit!",explanation:"Loops repeat a block while a condition holds. **`for (init; cond; update)`** shines when you know the step count (`i = 1` to `n`), and **`while (cond)`** shines when waiting for a changing state (`while (n > 0)`). Both are **Entry-Controlled**: they test `cond` **before** the first step, so if `cond` starts false, the body runs `0` times! **`do { ... } while (cond);`** (notice the mandatory trailing semicolon `;`!) is **Exit-Controlled**: it runs the body FIRST and tests `cond` at the bottom, guaranteeing **at least 1 run** (great for menus). Inside any loop, **`break`** exits the loop immediately, while **`continue`** skips the rest of the current pass and jumps to the next step. Caution: in a `while` loop, put your counter update **before** `continue` or `i++` gets skipped forever! Avoid `goto` in normal code because jumping arbitrarily creates unreadable spaghetti.",snippet:`#include <iostream>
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
}`,examples:[{label:"Normal Case: for Loop With continue & break",code:`#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) continue; // Skip even numbers
        if (i > 7) break;         // Stop completely past 7
        cout << i << " ";
    }
    cout << endl;
    return 0;
}`,expectedOutput:"1 3 5 7 ",whyItWorks:"`continue` jumps straight to `i++` for even numbers, and `break` exits the loop the instant `i` becomes `9`."},{label:"Edge Case / Common Trap: while vs do-while When Condition Starts False",code:`#include <iostream>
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
}`,expectedOutput:"do-while ran once!",whyItWorks:"Because `n > 0` is false initially, `while` runs `0` times, while `do-while` runs its body once before checking `n > 0`."},{label:"Real-World Mini-Scenario: Countdown & Safe continue in while",code:`#include <iostream>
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
}`,expectedOutput:"Total without 3 = 12",whyItWorks:"Placing `step++` **above** `continue` guarantees `step` advances past `3` instead of looping infinitely at `step == 3`."}],symbolBreakdown:[{symbol:"for / while",meaning:"Entry-controlled loops: test condition FIRST (`0` or more runs)"},{symbol:"do { } while (c);",meaning:"Exit-controlled loop: test condition LAST (`1` or more runs; ends with `;`)"},{symbol:"break / continue",meaning:"`break` exits the nearest loop; `continue` skips to the next iteration"}],rememberHook:"`while`/`for` = test at DOOR (0+). `do-while` = test at EXIT (1+ and ends with `;`)!",checkQuestion:"Why does `do { ... } while (x < 0);` still run once when `x = 10`, and why is `continue` inside a `while` loop dangerous if placed above `i++`? Ready for Topic 4?"},{title:"4. Nested Loops & Pattern / Digit Tracing",subtopics:["Outer Loop (Rows) vs Inner Loop (Cols)","Total Steps = Outer * Inner","Printing Newlines Per Row","Digit-Peeling Pattern (n % 10, n /= 10)","Off-by-One Bounds (< vs <=)"],analogy:"Nested loops work like a clock: the **minute hand (Inner loop)** completes all 60 ticks for EVERY single click of the **hour hand (Outer loop)**!",explanation:'Placing one loop inside another is called a **Nested Loop**. For every single iteration of the outer loop, the inner loop runs all the way from start to finish — so if the outer runs `R` times and the inner runs `C` times, the inner body executes `R * C` times total. In grid/triangle patterns, the outer loop walks vertically down **rows** (`row = 1..n`) and the inner loop prints **columns** horizontally across one row, followed by `"\\n"` after the inner loop ends! Another essential loop pattern is **Digit Peeling**: `while (n > 0) { int d = n % 10; ... n /= 10; }` extracts each base-10 digit from right to left until `n` hits `0`.',snippet:`#include <iostream>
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
}`,examples:[{label:"Normal Case: Right-Triangle Star Pattern",code:`#include <iostream>
using namespace std;

int main() {
    for (int row = 1; row <= 3; row++) {
        for (int col = 1; col <= row; col++) {
            cout << "*";
        }
        cout << "\\n";
    }
    return 0;
}`,expectedOutput:`*
**
***`,whyItWorks:'Row `1` prints `1` star, row `2` prints `2` stars, row `3` prints `3` stars, with `"\\n"` finishing each row.'},{label:"Edge Case / Common Trap: Digit Peeling When n == 0",code:`#include <iostream>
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
}`,expectedOutput:"Digits=3",whyItWorks:"`407 -> 40 -> 4 -> 0` runs `3` times, and guarding `n == 0` ensures `0` counts as `1` digit instead of `0`!"},{label:"Real-World Mini-Scenario: 2x3 Multiplication Table Grid",code:`#include <iostream>
using namespace std;

int main() {
    for (int r = 1; r <= 2; r++) {
        for (int c = 1; c <= 3; c++) {
            cout << (r * c) << " ";
        }
        cout << "\\n";
    }
    return 0;
}`,expectedOutput:`1 2 3 
2 4 6 `,whyItWorks:"Outer loop fixes row multiplier `r`, inner loop steps columns `1..3`, producing `2 * 3 = 6` products cleanly."}],symbolBreakdown:[{symbol:"Outer loop (row)",meaning:"Controls vertical rows; inner loop resets cleanly on each new row"},{symbol:"Inner loop (col)",meaning:"Prints horizontal columns across a single row (`Outer * Inner` total ticks)"},{symbol:"n % 10 & n /= 10",meaning:"Peels the rightmost digit (`n % 10`) then removes it (`n /= 10`)"}],rememberHook:'Outer = Rows, Inner = Columns, newline `"\\n"` right after the Inner loop!',checkQuestion:"How many times does the inner body run if the outer loop runs 4 times and the inner loop runs 5 times, and how does `while (n > 0)` peel digits? Ready for Track 2?"}],memoryHooks:[{question:"Compare `while` vs `do-while` when the starting condition is FALSE.",answer:"`while` runs 0 times (entry-controlled); `do-while` runs 1 time (exit-controlled)."},{question:"What types are allowed inside `switch (...)` in Classic C++?",answer:"Only integral types (`int`, `char`, `enum`) — NOT `float`, `double`, or strings."},{question:"Why can `continue;` inside a `while` loop cause an infinite loop?",answer:"If `i++` sits below `continue;`, jumping back to the loop header skips `i++` forever!"}],predictBeforeRun:{prompt:"Trace what prints when `choice = 1` in this `switch` statement missing `break;`!",brokenCode:`#include <iostream>
using namespace std;

int main() {
    int choice = 1;
    switch (choice) {
        case 1: cout << "One ";
        case 2: cout << "Two ";
        default: cout << "Other";
    }
    return 0;
}`,fixedCode:`#include <iostream>
using namespace std;

int main() {
    int choice = 1;
    switch (choice) {
        case 1: cout << "One"; break;
        case 2: cout << "Two"; break;
        default: cout << "Other"; break;
    }
    return 0;
}`,options:["One ","One Two Other (fallthrough through every label below!)","Other","Compiler error for missing break"],correctIndex:1,explanation:"Without `break;`, `switch` enters at `case 1:` and keeps falling straight through `case 2:` and `default:`!"},visualizerSteps:[{step:1,line:5,caption:"Outer loop starts `row = 1`.",codeExcerpt:"for (int row = 1; row <= 3; row++)",cells:[{id:"vrow",name:"row",type:"int",value:"1",address:"0x7ffe20",region:"stack"},{id:"vsum",name:"sum",type:"int",value:"0",address:"0x7ffe24",region:"stack"}]},{step:2,line:6,caption:"Inner loop runs `col = 1` while `row == 1` (`sum += 1`).",codeExcerpt:"for (int col = 1; col <= row; col++) sum += col;",cells:[{id:"vrow",name:"row",type:"int",value:"1",address:"0x7ffe20",region:"stack"},{id:"vcol",name:"col",type:"int",value:"1",address:"0x7ffe28",region:"stack"},{id:"vsum",name:"sum",type:"int",value:"1",address:"0x7ffe24",region:"stack"}]},{step:3,line:5,caption:"Outer loop advances to `row = 2`; inner loop runs `col = 1, 2` (`sum` becomes 1 + 1 + 2 = 4).",codeExcerpt:"row = 2 -> inner loop runs twice",cells:[{id:"vrow",name:"row",type:"int",value:"2",address:"0x7ffe20",region:"stack"},{id:"vcol",name:"col",type:"int",value:"2",address:"0x7ffe28",region:"stack",note:"Destroys at inner }"},{id:"vsum",name:"sum",type:"int",value:"4",address:"0x7ffe24",region:"stack"}]}],parsons:{prompt:"Arrange the lines to read `n` and compute the sum of its digits using a `while` loop:",lines:["int n, digitSum = 0;","cin >> n;","while (n > 0) {","    digitSum += (n % 10);","    n /= 10;","}","cout << digitSum << endl;"],correctOrder:[0,1,2,3,4,5,6],hint:"Grab last digit with n % 10, chop last digit with n /= 10, loop until n == 0."},challenge:{title:"Lab 4: Switch Calculator & Multiples Counter",prompt:"Read an integer `n` (`n >= 1`) and a char operator `op` (`+`, `*`, or any other character). Using `switch (op)`: if `+`, compute the sum `1 + 2 + ... + n` (skipping multiples of 3 with `continue`!); if `*`, compute `n` factorial (`1LL` up to `n`); otherwise compute the count of numbers in `1..n` divisible by 3. Print the single integer result.",starterFiles:{"main.cpp":`#include <iostream>
using namespace std;

int main() {
    int n;
    char op;
    cin >> n >> op;

    // TODO: switch(op) with for-loop logic and break;
    return 0;
}
`},solutionCode:`#include <iostream>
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
`,testCases:[{id:"t1",tier:"basic",label:"Sum skipping multiples of 3 (6 +)",stdin:"6 +",expectedStdout:"12"},{id:"t2",tier:"edge",label:"Factorial 5 (5 *)",stdin:"5 *",expectedStdout:"120"},{id:"t3",tier:"stress",label:"Default divisible-by-3 count (10 ?)",stdin:"10 ?",expectedStdout:"3",isHidden:!0}],localSanitizerCommand:"g++ -Wall -Wextra main.cpp -o app && ./app",bugTag:"linker-syntax"},auditAi:{title:"Spot Loop & Switch Traps",context:"Pick ALL lines containing bugs in this control-flow snippet.",lines:["int x = 1;","for (int i = 0; i <= 5; i++); {","    cout << i << endl;","}","while (x < 5) {","    if (x == 3) continue;","    x++;","}"],acceptedLines:[1,2,5],explanation:"Line 2 puts a stray semicolon `;` right after `for(...)`, turning the loop into an empty statement so `i` goes out of scope on Line 3! And Line 6 skips `x++` on Line 7 forever when `x == 3` (infinite loop).",fixSnippet:`for (int i = 0; i <= 5; i++) {
    cout << i << endl;
}
int x = 1;
while (x < 5) {
    if (x == 3) { x++; continue; }
    x++;
}`,bugTag:"linker-syntax"},feynman:{question:"Explain the difference between `while` and `do-while`, why `switch` needs `break;`, and why `continue` inside a `while` loop needs extra care.",rubricKeywords:["entry","exit","once","fallthrough","break","update"],sampleChecklist:["while tests condition before running (0+ times); do-while tests after (1+ times).","Without break;, execution falls through into subsequent case labels.","continue in while jumps to condition check, skipping increment statements written below it."]},drawers:{oaPatterns:["Digit-peeling template: `while (n > 0) { int d = n % 10; ... n /= 10; }` solves Armstrong numbers, palindrome integers, and digit reversal.","Watch for stray `;` after `if (...) ;` or `while (...) ;` — Classic MCQ trap!"],underTheHood:["Dense `switch` cases often compile into an O(1) jump table in assembly instead of an O(N) chain of comparisons."]}}],i=[{id:"ch-05",chapterNumber:5,trackId:2,title:"Arrays (1D/2D) & C-Strings",subtitle:"Contiguous arrays, matrices, \\0 null terminator, strlen/strcpy/strcat/strcmp/strtok & ASCII math",mentalModel:"An array is a row of numbered lockers glued side-by-side in memory (0 to n-1). A C-string is just a char locker row with a red STOP sign (`\\0`) at the end of the word.",keyTakeaways:["Arrays store fixed-size items contiguously in RAM: index starts at `0` and ends at `n - 1` (never touch `arr[n]`).","2D Arrays (`int mat[R][C]`) sit in memory row-by-row (Row-Major Order): total elements = `R * C`.",'A C-String is a `char` array ending with `\\0` (ASCII 0). Always reserve 1 extra byte (`char s[6] = "hello";` has 6 bytes!).',"Classic `<cstring>`: `strlen` (excludes `\\0`), `strcpy`/`strncpy`, `strcat`, `strcmp` (`0` means EQUAL!), `strstr`, `strtok`. For converting numbers: `atoi`/`atof` (`<cstdlib>`) or `'5' - '0' == 5`."],conceptSteps:[{title:"1. 1D & 2D Arrays (Contiguous RAM Lockers)",subtopics:["0-Based Indexing (0 to n-1)","Partial Initialization & Zero-Fill","Out-of-Bounds UB Trap","2D Matrices & Row-Major Order","Nested Loop Matrix Traversal"],analogy:"A **1D array** is one straight hallway of numbered lockers `0, 1, 2, ...`; a **2D array** is an apartment building with `rows` floors and `cols` rooms per floor!",explanation:"An **Array** stores a fixed number of same-type elements side-by-side in one contiguous strip of RAM. Declaring `int a[5] = {10, 20};` places `10` at index `0`, `20` at index `1`, and automatically sets the remaining trailing slots (`2, 3, 4`) to `0` (whereas leaving `int a[5];` completely uninitialized leaves garbage!). Because indexing starts at `0`, an array of size `n` has valid slots **`0` through `n - 1`** — touching `a[n]` or `a[-1]` reads/writes neighboring RAM (**Undefined Behavior!**). A **2D Matrix** `int m[2][3]` has `2` rows and `3` columns (`2 * 3 = 6` total elements), stored in **Row-Major Order** (all of row `0` first, then row `1`). Walk 2D arrays with an outer `row` loop and inner `col` loop.",snippet:`#include <iostream>
using namespace std;

int main() {
    int scores[4] = {10, 20, 30, 40};
    int mat[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };

    cout << "scores[2]=" << scores[2] << "\\n";
    cout << "mat[1][2]=" << mat[1][2] << endl; // Row 1, Col 2 -> 6
    return 0;
}`,examples:[{label:"Normal Case: Summing a 1D Array & Reading 2D Matrix",code:`#include <iostream>
using namespace std;

int main() {
    int nums[4] = {5, 10, 15, 20};
    int sum = 0;
    for (int i = 0; i < 4; i++) {
        sum += nums[i];
    }
    int grid[2][2] = {{1, 2}, {3, 4}};
    cout << "Sum=" << sum << " grid[1][0]=" << grid[1][0] << endl;
    return 0;
}`,expectedOutput:"Sum=50 grid[1][0]=3",whyItWorks:"The loop runs `i = 0, 1, 2, 3` (`i < 4` stops safely before `4`), and `grid[1][0]` reads row `1`, column `0` (`3`)."},{label:"Edge Case / Common Trap: Partial Zero-Fill & Safe Bounds",code:`#include <iostream>
using namespace std;

int main() {
    int arr[5] = {7, 9}; // Slots 2, 3, 4 auto-become 0!
    for (int i = 0; i < 5; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;
    return 0;
}`,expectedOutput:"7 9 0 0 0 ",whyItWorks:"Providing at least one value inside `{ }` initializes every remaining slot to `0`, and `i < 5` prevents out-of-bounds access at `arr[5]`."},{label:"Real-World Mini-Scenario: Student Marks Table Row Averages",code:`#include <iostream>
using namespace std;

int main() {
    int marks[2][3] = {{80, 90, 70}, {60, 75, 85}};
    for (int r = 0; r < 2; r++) {
        int rowSum = 0;
        for (int c = 0; c < 3; c++) rowSum += marks[r][c];
        cout << "Student " << r << " total=" << rowSum << "\\n";
    }
    return 0;
}`,expectedOutput:`Student 0 total=240
Student 1 total=220`,whyItWorks:"Row-major nested loops walk each student row cleanly and compute each row’s total."}],symbolBreakdown:[{symbol:"a[0] ... a[n - 1]",meaning:"Zero-based indexing; last valid slot is always `n - 1` (never `a[n]`!)"},{symbol:"int a[5] = {7};",meaning:"Sets `a[0] = 7` and zero-initializes `a[1..4]` automatically"},{symbol:"mat[r][c]",meaning:"2D matrix element at row `r`, column `c` (stored row-by-row in RAM)"}],rememberHook:"Size `n` means valid slots `0` to `n - 1`. Writing `a[n]` corrupts neighboring memory!",checkQuestion:"Why does `int a[5] = {1};` fill slots `1..4` with `0` while `int a[5];` leaves garbage, and what is the last valid index of `a`? Ready for Topic 2?"},{title:"2. C-Strings & the \\0 Null Terminator",subtopics:["char Array + \\0 Stop Sign","N + 1 Capacity Rule","strlen vs sizeof Difference","Safe cin.getline(buf, N) vs gets()","Missing \\0 Garbage Hazard"],analogy:'`"CAT"` takes **4 lockers**, not 3: `[C][A][T][\\0]`. That trailing `\\0` is a red STOP sign telling `cout` and `strlen` where the word ends!',explanation:"In classic C and C++, a **C-String** is simply a `char` array ending with the **Null Terminator `'\\0'`** (ASCII numeric value `0`). Whenever you write `\"CAT\"` in double quotes, C++ automatically appends `'\\0'` at the end. If you forget space for `'\\0'` (like manually building `char bad[3] = {'C', 'A', 'T'};`), `cout << bad;` keeps reading random RAM bytes past your array until it bumps into a random zero byte! Remember the crucial distinction: **`strlen(\"CAT\")` returns `3`** (counts letters before `'\\0'`), whereas **`sizeof(\"CAT\")` returns `4`** (counts all bytes including `'\\0'`). To read a full line with spaces safely, use `cin.getline(buf, N)` — never use old unsafe `gets()`, which was removed from C++ because it cannot limit input length.",snippet:`#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char word[10] = "CAT"; // Occupies C, A, T, \\0 (4 bytes used)
    cout << "strlen=" << strlen(word)
         << " sizeof=" << sizeof(word) << endl;
    return 0;
}`,examples:[{label:"Normal Case: strlen() vs sizeof() on a C-String Buffer",code:`#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char lang[] = "CPP"; // Compiler sizes it to 4: C, P, P, \\0
    cout << "Text=" << lang << " len=" << strlen(lang)
         << " bytes=" << sizeof(lang) << endl;
    return 0;
}`,expectedOutput:"Text=CPP len=3 bytes=4",whyItWorks:"`strlen` counts characters up to `'\\0'` (`3`), while `sizeof` returns the total array allocation including `'\\0'` (`4`)."},{label:"Edge Case / Common Trap: Truncating Manually With \\0",code:`#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char msg[16] = "Hello World";
    msg[5] = '\\0'; // Early STOP sign!
    cout << "msg=" << msg << " len=" << strlen(msg) << endl;
    return 0;
}`,expectedOutput:"msg=Hello len=5",whyItWorks:"Both `cout` and `strlen` stop immediately at the first `'\\0'` at index `5`, ignoring `\" World\"` after it!"},{label:"Real-World Mini-Scenario: Safe Line Buffer Sizing (N + 1)",code:`#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char code[6] = "AB123"; // 5 chars + 1 slot for '\\0' = 6
    cout << "ID=" << code << " LastChar=" << code[strlen(code) - 1] << endl;
    return 0;
}`,expectedOutput:"ID=AB123 LastChar=3",whyItWorks:"Declaring `char code[6]` leaves room for all `5` characters plus the mandatory trailing `'\\0'`."}],symbolBreakdown:[{symbol:"'\\0'",meaning:"Null character (integer `0`) marking the stop sign of every C-string"},{symbol:"strlen(s)",meaning:"Counts characters BEFORE `'\\0'` (excludes the null byte)"},{symbol:"sizeof(s)",meaning:"Returns total byte capacity of the array (includes `'\\0'`)"},{symbol:"cin.getline(buf, N)",meaning:"Safely reads up to `N - 1` chars including spaces and adds `'\\0'`"}],rememberHook:"Need `N` letters? Declare `char s[N + 1];` so `'\\0'` always fits! `strlen` stops at `'\\0'`; `sizeof` counts all bytes.",checkQuestion:'Why does `"CAT"` require `char s[4]` instead of `char s[3]`, and why does `strlen("CAT")` return `3` while `sizeof("CAT")` returns `4`? Ready for Topic 3?'},{title:"3. Essential <cstring> Functions",subtopics:["Why s1 == s2 and s1 = s2 Fail","strcpy / strncpy & strcat","strcmp(a, b) == 0 Trap","strstr Substring Search","strtok Token Splitting"],analogy:"You cannot check if two houses have matching furniture just by comparing their street addresses (`h1 == h2`)! `<cstring>` helpers walk room-by-room comparing the letters inside.",explanation:"Because a C-string array name decays to its RAM starting address, writing `s1 == s2` compares memory addresses (almost always false!), and `s1 = s2` won’t even compile! Instead, include `<cstring>` and use: **`strcpy(dest, src)`** to copy `src` into `dest` (`strncpy` limits copy length), **`strcat(dest, src)`** to append `src` onto `dest` (ensure `dest` has enough capacity for both strings plus `'\\0'`!), **`strcmp(a, b)`** to compare alphabetically — **TRAP:** `strcmp` returns **`0`** when strings are EQUAL (`< 0` if `a` comes before `b`, `> 0` if `a` comes after `b`), so ALWAYS write `if (strcmp(a, b) == 0)`! Also know **`strstr(haystack, needle)`** (returns a pointer to the first match or `NULL`) and **`strtok(s, delim)`** (splits tokens in place by writing `'\\0'` over delimiters; pass `NULL` on subsequent calls).",snippet:`#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char a[30] = "Hello";
    char b[30];
    strcpy(b, a);         // b = "Hello"
    strcat(b, " C++");    // b = "Hello C++"

    if (strcmp(a, "Hello") == 0) {
        cout << "Matched! Combined=" << b << endl;
    }
    return 0;
}`,examples:[{label:"Normal Case: Copy, Append & Compare With <cstring>",code:`#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char first[30] = "Code";
    char full[30];
    strcpy(full, first);
    strcat(full, "Craft");
    cout << full << " cmp=" << strcmp(full, "CodeCraft") << endl;
    return 0;
}`,expectedOutput:"CodeCraft cmp=0",whyItWorks:'`strcpy` copies `"Code"`, `strcat` appends `"Craft"`, and `strcmp` returns `0` because `"CodeCraft"` matches identically.'},{label:"Edge Case / Common Trap: strcmp == 0 & strstr NULL Check",code:`#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char text[] = "learn_cpp_fast";
    char* found = strstr(text, "cpp");
    if (found != NULL) {
        cout << "Found tail: " << found << endl;
    }
    cout << "apple vs banana: " << (strcmp("apple", "banana") < 0) << endl;
    return 0;
}`,expectedOutput:`Found tail: cpp_fast
apple vs banana: 1`,whyItWorks:'`strstr` returns a pointer starting at `"cpp"` (`!= NULL`), and `strcmp("apple", "banana")` is negative (`< 0`) because `\'a\'` precedes `\'b\'`.'},{label:"Real-World Mini-Scenario: Splitting CSV Fields With strtok",code:`#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char csv[] = "Alice,92,Pass";
    char* tok = strtok(csv, ",");
    while (tok != NULL) {
        cout << "[" << tok << "] ";
        tok = strtok(NULL, ","); // Pass NULL to continue same string!
    }
    cout << endl;
    return 0;
}`,expectedOutput:"[Alice] [92] [Pass] ",whyItWorks:'The first `strtok(csv, ",")` returns `"Alice"`, and subsequent `strtok(NULL, ",")` calls resume from where the last delimiter was replaced by `\'\\0\'`.'}],symbolBreakdown:[{symbol:"strcmp(a, b) == 0",meaning:"TRUE only when `a` and `b` match character-for-character (`0` = zero difference!)"},{symbol:"strcpy / strcat",meaning:"Copy or append into a destination buffer large enough to hold the result + `'\\0'`"},{symbol:"strstr(s, sub)",meaning:"Returns pointer to first occurrence of `sub` inside `s`, or `NULL` if missing"},{symbol:'strtok(s, ",")',meaning:"Splits tokens in place (pass `NULL` on the 2nd+ calls until it returns `NULL`)"}],rememberHook:"`strcmp(a, b) == 0` means EQUAL! (`0` means zero difference — writing `if (strcmp(a, b))` does the exact opposite!)",checkQuestion:"Why does `if (s1 == s2)` fail on two `char` arrays, and why does `strcmp(s1, s2)` return `0` when they match? Ready for Topic 4?"},{title:"4. ASCII Character Math, atoi/atof & In-Place Reversal",subtopics:["ASCII Codes (0=48, A=65, a=97)","Digit Math (ch - '0')","Case Conversion (ch - 32 / <cctype>)","atoi / atof / atol (<cstdlib>)","Portable 2-Pointer Reverse vs strrev"],analogy:"Every character on your keyboard is secretly just a number on an **ASCII chart**: `'0'` is `48`, `'A'` is `65`, and `'a'` is `97` — so letters obey simple addition and subtraction!",explanation:"Because `char` stores a tiny ASCII integer, you can convert characters without giant `if` chains: a digit `'0'..'9'` becomes an integer via **`ch - '0'`** (for example `'7' - '0' == 7`), and lowercase `'a'..'z'` becomes uppercase `'A'..'Z'` by subtracting `32` (`'a' - 'A' == 32`, or call `toupper(ch)` from `<cctype>`). To parse whole number strings like `\"42\"` or decimal strings like `\"3.14\"`, use **`atoi(str)`**, **`atol(str)`**, or **`atof(str)`** from `<cstdlib>`. Note: old textbook helpers `strrev`, `strlwr`, and `strupr` are non-standard DOS/MSVC extensions that fail to compile on modern Clang/GCC — in portable C++, reverse any C-string cleanly with a **2-pointer swap loop** (`i = 0`, `j = strlen(s) - 1`)!",snippet:`#include <iostream>
#include <cstring>
#include <cstdlib>
using namespace std;

int main() {
    char numStr[] = "42";
    int val = atoi(numStr) + ('7' - '0'); // 42 + 7 = 49

    char word[] = "cpp";
    for (int i = 0; word[i] != '\\0'; i++) {
        if (word[i] >= 'a' && word[i] <= 'z') {
            word[i] = (char)(word[i] - 32); // 'a'..'z' -> 'A'..'Z'
        }
    }
    cout << val << " " << word << endl;
    return 0;
}`,examples:[{label:"Normal Case: Digit Char Math & Uppercase Conversion",code:`#include <iostream>
using namespace std;

int main() {
    char digit = '9';
    int num = digit - '0';
    char ch = 'm';
    char upper = (char)(ch - ('a' - 'A'));
    cout << (num + 1) << " " << upper << endl;
    return 0;
}`,expectedOutput:"10 M",whyItWorks:"`'9' - '0'` computes `57 - 48 = 9`, and subtracting `32` shifts `'m'` (`109`) to `'M'` (`77`)."},{label:"Edge Case / Common Trap: Portable 2-Pointer Reverse (No strrev!)",code:`#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char s[] = "hello";
    int l = 0, r = (int)strlen(s) - 1;
    while (l < r) {
        char tmp = s[l];
        s[l] = s[r];
        s[r] = tmp;
        l++;
        r--;
    }
    cout << s << endl;
    return 0;
}`,expectedOutput:"olleh",whyItWorks:"Swapping outer letters inward stops at `l >= r`, works on odd, even, and empty strings (`r = -1`), and compiles everywhere without non-standard `strrev`."},{label:"Real-World Mini-Scenario: Parsing Price String With atof()",code:`#include <iostream>
#include <cstdlib>
using namespace std;

int main() {
    char priceText[] = "19.50";
    char qtyText[] = "4";
    double total = atof(priceText) * atoi(qtyText);
    cout << "Order Total = " << total << endl;
    return 0;
}`,expectedOutput:"Order Total = 78",whyItWorks:'`atof("19.50")` returns `19.5` and `atoi("4")` returns `4`, allowing real math on text inputs.'}],symbolBreakdown:[{symbol:"ch - '0'",meaning:"Converts ASCII digit `'0'..'9'` to integer `0..9`"},{symbol:"ch - 32",meaning:"Converts lowercase `'a'..'z'` to uppercase `'A'..'Z'` (or use `toupper(ch)`)"},{symbol:"atoi / atof / atol",meaning:"From `<cstdlib>`: converts C-string text to `int` / `double` / `long`"}],rememberHook:"ASCII: `'0' = 48`, `'A' = 65`, `'a' = 97` (gap `32`). Never rely on non-standard `strrev` — write a 2-pointer `while (l < r)` swap!",checkQuestion:"How does `'7' - '0'` turn into integer `7`, and why should we write a 2-pointer loop instead of calling `strrev`? Ready for Chapter 6?"}],memoryHooks:[{question:'What does `strcmp("abc", "abc")` return, and why does `if (strcmp(a, b))` trip beginners up?',answer:"It returns `0` (meaning 0 difference = equal!). Since `0` means false in `if(...)`, always write `if (strcmp(a, b) == 0)`."},{question:'What happens if you declare `char name[3] = "Sam";`?',answer:'Error / missing null terminator! `"Sam"` needs 4 bytes (`S`, `a`, `m`, `\\0`).'},{question:"How do you convert character `'8'` to integer `8`, and lowercase `'g'` to uppercase `'G'`?",answer:"`'8' - '0'` gives `8`; `'g' - 32` (or `'g' - 'a' + 'A'`) gives `'G'`."}],predictBeforeRun:{prompt:"Look at this string copy bug. Why is `dest` corrupted or crashing here?",brokenCode:`#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char dest[5] = "Hi";
    strcat(dest, "World"); // Needs 2 + 5 + 1 = 8 bytes!
    cout << dest << endl;
    return 0;
}`,fixedCode:`#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char dest[20] = "Hi";
    strcat(dest, "World");
    cout << dest << endl;
    return 0;
}`,options:["strcat refuses strings longer than 4 chars cleanly",'Buffer overflow: dest only holds 5 bytes, so writing "HiWorld\\0" (8 bytes) smashes adjacent stack memory',"strcat only copies one letter","Compiler rejects strcat on char arrays"],correctIndex:1,explanation:'`dest` only had capacity for 5 chars total, so appending `"World"` writes past the array end into neighboring stack RAM (Undefined Behavior).'},visualizerSteps:[{step:1,line:4,caption:'Declare `char w[6] = "Hi";` — indices 0 and 1 hold characters, index 2 holds `\\0`.',codeExcerpt:'char w[6] = "Hi";',cells:[{id:"c0",name:"w[0]",type:"char",value:"'H'",address:"0x7ffe10",region:"stack"},{id:"c1",name:"w[1]",type:"char",value:"'i'",address:"0x7ffe11",region:"stack"},{id:"c2",name:"w[2]",type:"char",value:"'\\0' (STOP)",address:"0x7ffe12",region:"stack",note:"strlen stops here (= 2)"},{id:"c3",name:"w[3..5]",type:"char[3]",value:"0, 0, 0 (spare)",address:"0x7ffe13",region:"stack"}]},{step:2,line:5,caption:"`strcat(w, \"!\");` overwrites the old `\\0` at `w[2]` with `'!'` and writes a new `\\0` at `w[3]`.",codeExcerpt:'strcat(w, "!");',cells:[{id:"c0",name:"w[0]",type:"char",value:"'H'",address:"0x7ffe10",region:"stack"},{id:"c1",name:"w[1]",type:"char",value:"'i'",address:"0x7ffe11",region:"stack"},{id:"c2",name:"w[2]",type:"char",value:"'!'",address:"0x7ffe12",region:"stack"},{id:"c3",name:"w[3]",type:"char",value:"'\\0' (STOP)",address:"0x7ffe13",region:"stack",note:"strlen is now 3"}]}],parsons:{prompt:"Order the lines to reverse a C-string `s` in place without using non-standard `strrev`:",lines:["int i = 0, j = (int)strlen(s) - 1;","while (i < j) {","    char tmp = s[i];","    s[i] = s[j];","    s[j] = tmp;","    i++; j--;","}"],correctOrder:[0,1,2,3,4,5,6],hint:"Set i=0 and j=len-1, swap s[i] and s[j], then move both pointers inward."},challenge:{title:"Lab 5: C-String Reverse & Matrix Row Sum",prompt:"Read a single word `s` (up to 99 chars, no spaces), reverse its letters to uppercase? Wait — keep it clean: reverse the string `s` AND convert all lowercase letters `a..z` to uppercase `A..Z`. Then read two integers `R` and `C` (`<= 10`) and an `R x C` integer matrix. Print the transformed string on line 1, and the sum of each row separated by spaces on line 2.",starterFiles:{"main.cpp":`#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char s[105];
    cin >> s;

    // TODO 1: reverse s in place and convert lowercase a..z to uppercase

    int R, C;
    cin >> R >> C;
    int mat[10][10];
    // TODO 2: read matrix, print transformed s on line 1, then each row sum on line 2
    return 0;
}
`},solutionCode:`#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char s[105];
    cin >> s;

    int len = (int)strlen(s);
    for (int i = 0; i < len; i++) {
        if (s[i] >= 'a' && s[i] <= 'z') {
            s[i] = (char)(s[i] - 32);
        }
    }
    int l = 0, r = len - 1;
    while (l < r) {
        char tmp = s[l];
        s[l] = s[r];
        s[r] = tmp;
        l++;
        r--;
    }

    int R, C;
    cin >> R >> C;
    int mat[10][10];
    for (int i = 0; i < R; i++) {
        for (int j = 0; j < C; j++) {
            cin >> mat[i][j];
        }
    }

    cout << s << "\\n";
    for (int i = 0; i < R; i++) {
        int rowSum = 0;
        for (int j = 0; j < C; j++) {
            rowSum += mat[i][j];
        }
        if (i > 0) cout << " ";
        cout << rowSum;
    }
    cout << "\\n";
    return 0;
}
`,testCases:[{id:"t1",tier:"basic",label:"Word + 2x3 matrix",stdin:"hello 2 3 1 2 3 4 5 6",expectedStdout:`OLLEH
6 15`},{id:"t2",tier:"edge",label:"Single char + 1x1 matrix",stdin:"a 1 1 -5",expectedStdout:`A
-5`},{id:"t3",tier:"stress",label:"Mixed case + 3x2",stdin:"CppLab 3 2 10 20 3 7 0 -4",expectedStdout:`BALPPC
30 10 -4`,isHidden:!0}],localSanitizerCommand:"g++ -Wall -Wextra -fsanitize=address main.cpp -o app && ./app",bugTag:"linker-syntax"},auditAi:{title:"Spot the C-String Pitfalls",context:"Pick ALL buggy lines in this string utility.",lines:['char s1[10] = "alpha";','char s2[10] = "alpha";','if (s1 == s2) cout << "Same";','char tiny[4] = "code";',"int n = strlen(s1);"],acceptedLines:[2,3],explanation:"Line 3 compares two memory addresses (`s1 == s2`) instead of contents — use `strcmp(s1, s2) == 0`. Line 4 tries to fit 5 bytes (`c,o,d,e,\\0`) into `char tiny[4]` (missing `\\0`!).",fixSnippet:`char s1[10] = "alpha";
char s2[10] = "alpha";
if (strcmp(s1, s2) == 0) cout << "Same";
char ok[5] = "code";`,bugTag:"linker-syntax"},feynman:{question:"Why do C-strings need a `\\0` null byte at the end, and why must you use `strcmp(a, b) == 0` instead of `a == b`?",rubricKeywords:["null","end","address","strcmp","zero","equal"],sampleChecklist:["\\0 marks where the string stops in memory so loops/strlen/cout do not read garbage.","a == b compares array starting addresses in RAM, not the letters inside.","strcmp(a, b) returns 0 when all characters match up to \\0."]},drawers:{oaPatterns:["Classic C-string table: `strlen`, `strcpy`, `strcat`, `strcmp`, `strstr`, `strtok`, `atoi`, `atof`.","Matrix transpose (`B[j][i] = A[i][j]`) and Matrix multiplication (`C[i][j] += A[i][k] * B[k][j]`) — inner K dimension must match!"],underTheHood:["In memory, 2D `mat[i][j]` sits at flat offset `i * NUM_COLS + j` — which is why C++ functions accepting 2D arrays MUST know the column size (`int mat[][10]`)."]}},{id:"ch-06",chapterNumber:6,trackId:2,title:"Functions, Parameter Passing & Recursion",subtitle:"Prototypes, 4 function types, call by value vs reference, array passing & recursion traces",mentalModel:"Call-by-Value hands your friend a photocopy of your homework (edits stay on their sheet). Call-by-Reference (`int&`) hands them your actual notebook!",keyTakeaways:["Library functions (`sqrt`, `pow` in `<cmath>`) come ready-made; User-defined functions follow: ReturnType name(Params) { ... }.","4 Function Categories: (1) No args + No return, (2) Args + No return, (3) No args + Return, (4) Args + Return.","Actual parameters (passed at call site) vs Formal parameters (received in function header). Arrays ALWAYS pass by base address!","Recursion = a function calling itself on a SMALLER subproblem + a Base Case to stop (no Base Case = Stack Overflow crash!)."],conceptSteps:[{title:"1. Function Prototypes, Library Functions & the 4 Categories",subtopics:["Library (<cmath>) vs User-Defined","Prototypes vs Definitions","4 Argument/Return Combinations","Actual vs Formal Parameters","Early return Exit"],analogy:'A **Prototype** at the top of your file is a restaurant menu item ("Square: takes 1 `int`, gives back 1 `int`") so `main()` can order it right away even if the kitchen recipe sits below `main()`!',explanation:"Functions break huge programs into small, reusable, testable pieces. **Library functions** like `sqrt(16.0)` and `pow(2.0, 3)` (`<cmath>`) come ready-made, while **User-defined functions** follow `ReturnType name(Params) { ... }`. They fall into 4 classic categories: **(1)** No args + No return (`void greet()`), **(2)** Args + No return (`void printSum(int a, int b)`), **(3)** No args + Return (`int getCode()`), and **(4)** Args + Return (`int square(int n)`). Values passed at the call site (`5` in `square(5)`) are **Actual parameters (arguments)**, and the receiving local names (`int n`) are **Formal parameters**. Writing a **Prototype** (`int square(int n);` ending with `;`) above `main()` lets the compiler verify calls before seeing the `{ }` body below `main()`.",snippet:`#include <iostream>
#include <cmath>
using namespace std;

int square(int n); // Prototype (Category 4: arg + return)

int main() {
    cout << "square(5)=" << square(5)
         << " sqrt(16)=" << sqrt(16.0) << endl;
    return 0;
}

int square(int n) { // Definition
    return n * n;
}`,examples:[{label:"Normal Case: Prototype + Reusable Helper Functions",code:`#include <iostream>
using namespace std;

void printLine();
int add(int a, int b);

int main() {
    printLine();
    cout << "Sum = " << add(12, 8) << endl;
    return 0;
}

void printLine() { cout << "--- RESULT ---\\n"; }
int add(int a, int b) { return a + b; }`,expectedOutput:`--- RESULT ---
Sum = 20`,whyItWorks:"Prototypes above `main()` let `main()` call `printLine` (no args, `void`) and `add` (2 args, returns `int`), whose bodies live cleanly below `main()`."},{label:"Edge Case / Common Trap: Early return & Missing Return Value Trap",code:`#include <iostream>
using namespace std;

bool isPositive(int x) {
    if (x <= 0) return false; // Exits immediately!
    return true;
}

int main() {
    cout << isPositive(-5) << " " << isPositive(7) << endl;
    return 0;
}`,expectedOutput:"0 1",whyItWorks:"Every path in a non-`void` function MUST hit a `return` statement; hitting `return false;` exits immediately without running the rest of the function."},{label:"Real-World Mini-Scenario: Geometry Hypotenuse Calculator (<cmath>)",code:`#include <iostream>
#include <cmath>
using namespace std;

double hypotenuse(double a, double b) {
    return sqrt(a * a + b * b);
}

int main() {
    cout << "Hypotenuse(3, 4) = " << hypotenuse(3.0, 4.0) << endl;
    return 0;
}`,expectedOutput:"Hypotenuse(3, 4) = 5",whyItWorks:"`hypotenuse` combines standard `<cmath>` `sqrt()` with clean parameters `(a, b)` to hide the formula from `main()`."}],symbolBreakdown:[{symbol:"Prototype;",meaning:"Forward declaration above `main()` ending with `;` (no `{ }` body)"},{symbol:"void",meaning:'Return type meaning "this function performs an action and returns no value"'},{symbol:"Actual vs Formal",meaning:"Caller value passed in (`5`) vs local parameter variable (`int n`)"}],rememberHook:"Prototype ends with `;`, Definition has `{ }`, and non-`void` functions MUST `return` a value on every path!",checkQuestion:"What is the difference between a function Prototype and Definition, and between Actual vs Formal parameters? Ready for Topic 2?"},{title:"2. Call by Value vs Call by Reference (&) & Passing Arrays",subtopics:["Call by Value (Photocopy)","Call by Reference (int& Alias)","const T& Read-Only Efficiency","Array Decay & Passing int n","sizeof(arr) Parameter Trap"],analogy:"`void f(int x)` hands your friend a **Xerox photocopy** of your notes (`x` changes, your original stays untouched). `void f(int& x)` connects a **direct wire** straight to your original box!",explanation:"When you pass by **Value** (`void f(int x)`), C++ copies the caller’s value into a brand-new local variable inside `f` — great for small read-only numbers, yet edits inside `f` vanish when `f` returns! When a function MUST modify the caller’s variable (like `swapVals(a, b)`), use **Call by Reference (`int& x`)**, which makes `x` an alias directly bound to the caller’s RAM box (in C-style code, pointers `int* x` achieve the same effect). For large objects you only want to read without copying, use `const T&`! **Array rule:** passing `int arr[]` ALWAYS sends the starting RAM address of `arr[0]` automatically (so edits inside `f` mutate the caller’s array!), and `sizeof(arr)` inside `f` returns pointer size (`4` or `8` bytes), NOT array bytes — so ALWAYS pass `int n` separately!",snippet:`#include <iostream>
using namespace std;

void badSwap(int x, int y) { int t = x; x = y; y = t; }     // Photocopy!
void goodSwap(int& x, int& y) { int t = x; x = y; y = t; } // Real alias!

int main() {
    int a = 10, b = 20;
    badSwap(a, b);
    cout << "After badSwap: " << a << " " << b << "\\n";  // Still 10 20
    goodSwap(a, b);
    cout << "After goodSwap: " << a << " " << b << endl; // 20 10!
    return 0;
}`,examples:[{label:"Normal Case: Value Copy vs Reference Alias Swap",code:`#include <iostream>
using namespace std;

void addCopy(int x) { x += 50; }
void addReal(int& x) { x += 50; }

int main() {
    int score = 10;
    addCopy(score);
    cout << "After copy=" << score << " ";
    addReal(score);
    cout << "After ref=" << score << endl;
    return 0;
}`,expectedOutput:"After copy=10 After ref=60",whyItWorks:"`addCopy` modifies only its local stack copy, whereas `addReal(int& x)` modifies `score` in `main()` directly."},{label:"Edge Case / Common Trap: Arrays Always Mutate Caller & Need Length n",code:`#include <iostream>
using namespace std;

void zeroFirst(int arr[], int n) {
    if (n > 0) arr[0] = 0; // Modifies caller's array directly!
}

int main() {
    int nums[3] = {99, 2, 3};
    zeroFirst(nums, 3);
    cout << nums[0] << " " << nums[1] << " " << nums[2] << endl;
    return 0;
}`,expectedOutput:"0 2 3",whyItWorks:"`arr` receives the address of `nums[0]` (no copy is made!), and passing `n = 3` lets `zeroFirst` check `n > 0` safely."},{label:"Real-World Mini-Scenario: Returning Multiple Results via Out-Parameters",code:`#include <iostream>
using namespace std;

void minMax(const int arr[], int n, int& outMin, int& outMax) {
    outMin = outMax = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < outMin) outMin = arr[i];
        if (arr[i] > outMax) outMax = arr[i];
    }
}

int main() {
    int temps[4] = {22, 18, 31, 25};
    int lo, hi;
    minMax(temps, 4, lo, hi);
    cout << "Min=" << lo << " Max=" << hi << endl;
    return 0;
}`,expectedOutput:"Min=18 Max=31",whyItWorks:"Because a C++ function returns only one value directly, reference parameters `int& outMin, int& outMax` send two answers back cleanly."}],symbolBreakdown:[{symbol:"int x",meaning:"Call by value: receives a copy; caller variable stays untouched"},{symbol:"int& x",meaning:"Call by reference: alias to caller’s variable; edits change the original"},{symbol:"const int arr[]",meaning:"Array decays to starting address; `const` prevents accidental edits"},{symbol:"int n",meaning:"Always pass array length `n` explicitly because `sizeof(arr)` loses array size!"}],rememberHook:"Need `swap(a, b)` to stick? Put `&` on the parameters! Passing an array? Always pass `int n` alongside it!",checkQuestion:"Why does `void f(int x)` leave `main()`’s variable unchanged while `void f(int arr[])` modifies `main()`’s array? Ready for Topic 3?"},{title:"3. How Recursion Works (Base Case, Smaller Step & Call Stack)",subtopics:["2 Mandatory Parts: Base Case + Recursive Step","Call Stack Frames Push & Unwind","Tracing fact(n) & sumDigits(n)","Stack Overflow Crash Trap"],analogy:"Imagine nested Russian dolls: you open a slightly smaller doll each step until you reach the tiniest solid doll in the center (**Base Case**), and then close each doll back up carrying your answer upward!",explanation:"**Recursion** happens when a function solves a problem by calling **itself** on a strictly smaller version of the same problem. Every working recursive function MUST have two pieces: **(1) Base Case** — the simplest tiny input answered directly WITHOUT recursing (for example `if (n <= 1) return 1;`), and **(2) Recursive Step** — shrinking the input toward that base case (`fact(n - 1)` or `sumDigits(n / 10)`). Under the hood, every recursive call pushes a brand-new **Stack Frame** (holding its own copy of `n` and return address) onto the CPU Call Stack, then pops frames cleanly as answers return. Missing or unreachable Base Cases recurse forever until RAM runs out — a **Stack Overflow** crash!",snippet:`#include <iostream>
using namespace std;

long long fact(int n) {
    if (n <= 1) return 1;        // 1. Base case stops recursion
    return n * fact(n - 1);      // 2. Smaller subproblem
}

int sumDigits(int n) {
    if (n == 0) return 0;
    return (n % 10) + sumDigits(n / 10);
}

int main() {
    cout << "5!=" << fact(5) << " sum(472)=" << sumDigits(472) << endl;
    return 0;
}`,examples:[{label:"Normal Case: Factorial & Recursive Digit Sum",code:`#include <iostream>
using namespace std;

long long fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}

int main() {
    cout << "4! = " << fact(4) << endl;
    return 0;
}`,expectedOutput:"4! = 24",whyItWorks:"The chain `fact(4) -> fact(3) -> fact(2) -> fact(1)` reaches base `1`, then unwinds `2 * 1 = 2`, `3 * 2 = 6`, `4 * 6 = 24`."},{label:"Edge Case / Common Trap: Base Case Guards 0 & Negative Inputs",code:`#include <iostream>
using namespace std;

int sumDigits(int n) {
    if (n <= 0) return 0; // <= 0 stops safely even if 0 or negative!
    return (n % 10) + sumDigits(n / 10);
}

int main() {
    cout << sumDigits(0) << " " << sumDigits(905) << endl;
    return 0;
}`,expectedOutput:"0 14",whyItWorks:"Writing `n <= 0` instead of `n == 0` protects against infinite recursion if a negative number is ever passed."},{label:"Real-World Mini-Scenario: Countdown Printer (Pre vs Post Unwind)",code:`#include <iostream>
using namespace std;

void countUp(int n) {
    if (n <= 0) return;
    countUp(n - 1);       // Recurse FIRST
    cout << n << " ";     // Prints while stack unwinds!
}

int main() {
    countUp(4);
    cout << endl;
    return 0;
}`,expectedOutput:"1 2 3 4 ",whyItWorks:"Because `cout` sits **after** the recursive call, frames print `1`, `2`, `3`, `4` as the call stack unwinds bottom-up!"}],symbolBreakdown:[{symbol:"Base case",meaning:"Stopping rule returning directly without making another recursive call"},{symbol:"Recursive step",meaning:"Calls itself on a strictly smaller input guaranteed to reach the Base Case"},{symbol:"Call stack frame",meaning:"Private RAM slice holding each call’s own `n` and return address"}],rememberHook:"Recursion checklist: (1) Does every path shrink toward the Base Case? (2) Does the Base Case return immediately?",checkQuestion:"Why did `countUp(4)` print `1 2 3 4` instead of `4 3 2 1`, and what causes a Stack Overflow crash? Ready for Topic 4?"},{title:"4. Recursive Power & Recursive Binary Search",subtopics:["Recursive power(base, exp)","Sorted-Array Rule for Binary Search","Overflow-Safe Midpoint Formula","O(log n) Halving Search Window","low > high Not-Found Base Case"],analogy:"Instead of checking every page of a dictionary from page 1, **Binary Search** opens the **middle page** and throws away half the dictionary on every single step!",explanation:"Two classic recursive algorithms show recursion’s power: **(1) Power** `power(base, exp)` returns `1` when `exp == 0`, otherwise `1LL * base * power(base, exp - 1)` (using `1LL` to guard against 32-bit overflow!). **(2) Recursive Binary Search** finds `key` inside a **SORTED** array `[low..high]` in `O(log n)` steps instead of scanning every item: if `low > high`, the window is empty so return `-1`; otherwise compute `int mid = low + (high - low) / 2;` (never `(low + high) / 2`, which can overflow on huge indices!). If `a[mid] == key` return `mid`; if `key < a[mid]` recurse left `[low .. mid - 1]`; else recurse right `[mid + 1 .. high]`.",snippet:`#include <iostream>
using namespace std;

int binSearch(int a[], int low, int high, int key) {
    if (low > high) return -1;
    int mid = low + (high - low) / 2;
    if (a[mid] == key) return mid;
    if (key < a[mid]) return binSearch(a, low, mid - 1, key);
    return binSearch(a, mid + 1, high, key);
}`,examples:[{label:"Normal Case: Finding an Element in a Sorted Array",code:`#include <iostream>
using namespace std;

int binSearch(int a[], int low, int high, int key) {
    if (low > high) return -1;
    int mid = low + (high - low) / 2;
    if (a[mid] == key) return mid;
    if (key < a[mid]) return binSearch(a, low, mid - 1, key);
    return binSearch(a, mid + 1, high, key);
}

int main() {
    int arr[5] = {4, 10, 18, 25, 42};
    cout << "Index of 25 = " << binSearch(arr, 0, 4, 25) << endl;
    return 0;
}`,expectedOutput:"Index of 25 = 3",whyItWorks:"`mid = 2` (`18`), `25 > 18` searches `[3..4]`, `mid = 3` (`25`) matches and returns index `3` in just 2 steps!"},{label:"Edge Case / Common Trap: Key Missing Returns -1 (low > high)",code:`#include <iostream>
using namespace std;

int binSearch(int a[], int low, int high, int key) {
    if (low > high) return -1;
    int mid = low + (high - low) / 2;
    if (a[mid] == key) return mid;
    if (key < a[mid]) return binSearch(a, low, mid - 1, key);
    return binSearch(a, mid + 1, high, key);
}

int main() {
    int arr[4] = {10, 20, 30, 40};
    cout << "Search 25 -> " << binSearch(arr, 0, 3, 25) << endl;
    return 0;
}`,expectedOutput:"Search 25 -> -1",whyItWorks:"Excluding `mid` (`mid - 1` or `mid + 1`) guarantees the window shrinks strictly until `low > high`, triggering `-1`."},{label:"Real-World Mini-Scenario: Safe 64-Bit Recursive Power",code:`#include <iostream>
using namespace std;

long long power(int base, int exp) {
    if (exp == 0) return 1;
    return 1LL * base * power(base, exp - 1);
}

int main() {
    cout << "2^10 = " << power(2, 10) << endl;
    return 0;
}`,expectedOutput:"2^10 = 1024",whyItWorks:"`exp == 0` returns `1` as the base case, and `1LL *` keeps multiplications in 64-bit `long long`."}],symbolBreakdown:[{symbol:"low + (high - low) / 2",meaning:"Overflow-safe midpoint formula avoiding `(low + high)` overflow"},{symbol:"low > high -> -1",meaning:"Base case triggered when the search range shrinks to empty"},{symbol:"mid - 1 / mid + 1",meaning:"Excludes already-checked `mid` so recursion never loops infinitely"}],rememberHook:"Binary Search requires a **SORTED** array, uses `low + (high - low) / 2`, and halves `[low..high]` until `low > high`!",checkQuestion:"Why must the input array be sorted for Binary Search, and why do we recurse on `mid - 1` / `mid + 1` instead of `mid`? Ready for Chapter 7?"}],memoryHooks:[{question:"Why does `void f(int x) { x = 99; }` NOT change the variable passed from `main()`?",answer:"Call by value makes a separate photocopy `x` in `f`’s stack frame; use `int& x` (or pointer `int* x`) to modify the original."},{question:"What happens if a recursive function forgets its Base Case?",answer:"It keeps pushing new stack frames infinitely until Stack Overflow crashes the program."},{question:"What happens to `sizeof(arr)` when an array `int arr[10]` is passed to `void f(int arr[])`?",answer:"`arr` decays into an `int*` pointer, so `sizeof(arr)` inside `f` gives pointer size (4 or 8 bytes), NOT 40! Always pass `int n` separately."}],predictBeforeRun:{prompt:"Trace what prints for `x = 5` after calling `addTen(x)` AND `realAddTen(x)`!",brokenCode:`#include <iostream>
using namespace std;

void addTen(int n) { n += 10; }

int main() {
    int x = 5;
    addTen(x);
    cout << x << endl;
    return 0;
}`,fixedCode:`#include <iostream>
using namespace std;

void realAddTen(int& n) { n += 10; }

int main() {
    int x = 5;
    realAddTen(x);
    cout << x << endl;
    return 0;
}`,options:["15","5 (only the photocopy n inside addTen became 15!)","Compiler error","10"],correctIndex:1,explanation:"`addTen(int n)` receives `x` by value (photocopy). When `addTen` returns, its copy disappears and `main()`’s `x` is still `5`."},visualizerSteps:[{step:1,line:5,caption:"`main()` calls `fact(3)` — stack pushes Frame 1 (`n = 3`).",codeExcerpt:"fact(3)",cells:[{id:"f3",name:"fact Frame 1: n",type:"int",value:"3 (waits for fact(2))",address:"0x7ffe40",region:"stack"}]},{step:2,line:5,caption:"`fact(3)` calls `fact(2)` which calls `fact(1)` — 3 separate frames live on the stack at once!",codeExcerpt:"fact(3) -> fact(2) -> fact(1)",cells:[{id:"f3",name:"Frame 1: n",type:"int",value:"3 * ?",address:"0x7ffe40",region:"stack"},{id:"f2",name:"Frame 2: n",type:"int",value:"2 * ?",address:"0x7ffe20",region:"stack"},{id:"f1",name:"Frame 3: n (Base)",type:"int",value:"1 -> returns 1!",address:"0x7ffe00",region:"stack",note:"Base case hit!"}]},{step:3,line:6,caption:"Stack unwinds bottom-up: Frame 3 returns `1` -> Frame 2 returns `2 * 1 = 2` -> Frame 1 returns `3 * 2 = 6`.",codeExcerpt:"return 3 * 2 = 6",cells:[{id:"fres",name:"Returned to main()",type:"long long",value:"6",address:"0x7ffe60",region:"stack",note:"All recursive frames popped cleanly"}]}],parsons:{prompt:"Order the lines for recursive `power(int base, int exp)` that computes `base^exp`:",lines:["long long power(int base, int exp) {","    if (exp == 0) return 1;","    return 1LL * base * power(base, exp - 1);","}"],correctOrder:[0,1,2,3],hint:"Signature -> Base case when exp == 0 -> Multiply base by power(base, exp - 1) -> brace."},challenge:{title:"Lab 6: Swap by Reference, Digit Recursion & Binary Search",prompt:"Write three Classic C++ functions:\n1. `void swapVals(int& a, int& b)` (call by reference).\n2. `int sumDigits(int n)` (recursive; handles non-negative `n`).\n3. `int binSearch(int arr[], int low, int high, int key)` (recursive binary search returning 0-based index or `-1`).\n`main()` reads `a b`, swaps & prints them on line 1; reads `x` and prints `sumDigits(x)` on line 2; reads `n`, `n` sorted integers, and `key`, and prints `binSearch(arr, 0, n - 1, key)` on line 3.",starterFiles:{"main.cpp":`#include <iostream>
using namespace std;

void swapVals(int& a, int& b);
int sumDigits(int n);
int binSearch(int arr[], int low, int high, int key);

int main() {
    int a, b, x, n, key;
    cin >> a >> b;
    swapVals(a, b);
    cout << a << " " << b << "\\n";

    cin >> x;
    cout << sumDigits(x) << "\\n";

    cin >> n;
    int arr[100];
    for (int i = 0; i < n; i++) cin >> arr[i];
    cin >> key;
    cout << binSearch(arr, 0, n - 1, key) << "\\n";
    return 0;
}

// TODO: implement all three functions
`},solutionCode:`#include <iostream>
using namespace std;

void swapVals(int& a, int& b);
int sumDigits(int n);
int binSearch(int arr[], int low, int high, int key);

int main() {
    int a, b, x, n, key;
    cin >> a >> b;
    swapVals(a, b);
    cout << a << " " << b << "\\n";

    cin >> x;
    cout << sumDigits(x) << "\\n";

    cin >> n;
    int arr[100];
    for (int i = 0; i < n; i++) cin >> arr[i];
    cin >> key;
    cout << binSearch(arr, 0, n - 1, key) << "\\n";
    return 0;
}

void swapVals(int& a, int& b) {
    int tmp = a;
    a = b;
    b = tmp;
}

int sumDigits(int n) {
    if (n <= 0) return 0;
    return (n % 10) + sumDigits(n / 10);
}

int binSearch(int arr[], int low, int high, int key) {
    if (low > high) return -1;
    int mid = low + (high - low) / 2;
    if (arr[mid] == key) return mid;
    if (key < arr[mid]) return binSearch(arr, low, mid - 1, key);
    return binSearch(arr, mid + 1, high, key);
}
`,testCases:[{id:"t1",tier:"basic",label:"Found element in sorted array",stdin:"10 20 472 5 2 4 6 8 10 8",expectedStdout:`20 10
13
3`},{id:"t2",tier:"edge",label:"Key not found + zero digits",stdin:"1 9 0 3 10 20 30 99",expectedStdout:`9 1
0
-1`},{id:"t3",tier:"stress",label:"Single element found",stdin:"-3 7 9051 1 42 42",expectedStdout:`7 -3
15
0`,isHidden:!0}],localSanitizerCommand:"g++ -Wall -Wextra main.cpp -o app && ./app",bugTag:"linker-syntax"},auditAi:{title:"Spot Missing Reference & Infinite Recursion",context:"Pick ALL buggy lines in these helper functions.",lines:["void reset(int x) {","    x = 0;","}","int badFact(int n) {","    return n * badFact(n - 1);","}"],acceptedLines:[0,4],explanation:"Line 1 passes `x` by value so `x = 0` never modifies the caller (`int& x` needed). Line 5 has NO Base Case (`if (n <= 1) return 1;`), causing infinite recursion and Stack Overflow!",fixSnippet:`void reset(int& x) {
    x = 0;
}
int goodFact(int n) {
    if (n <= 1) return 1;
    return n * goodFact(n - 1);
}`,bugTag:"linker-syntax"},feynman:{question:"Contrast Call by Value vs Call by Reference, and name the 2 mandatory ingredients every recursive function must have.",rubricKeywords:["copy","reference","original","base","smaller","stack"],sampleChecklist:["Call by value copies the argument; edits stay local.","Call by reference (&) aliases the caller’s variable; edits change the original.","Recursion needs a stopping Base Case and a smaller Recursive Step."]},drawers:{oaPatterns:["Long-Answer Question: Write the difference table between Call by Value and Call by Reference with swap() examples.","Recursive Fibonacci `fib(n-1) + fib(n-2)` takes exponential O(2^n) calls; iterative loop takes O(n)!"],underTheHood:["Every function call pushes parameters + return address + local variables onto the CPU Call Stack (usually only 1-8 MB deep)."]}},{id:"ch-07",chapterNumber:7,trackId:2,title:"Pointers, Arithmetic & Function Pointers",subtitle:"& and *, NULL/wild/void/dangling pointers, pointer math, int**, array pointers & fn pointers",mentalModel:"If a variable `x` is a locker storing `42`, a Pointer `p` is a sticky note storing Locker #104’s street address (`&x`). `*p` walks to Locker #104 and opens the door!",keyTakeaways:['`&x` = "Address of x". `int* p = &x;` stores that address. `*p` dereferences (follows the address to read/write `x`).',"4 Pointer Varieties: `NULL` (points nowhere intentionally — safe default), `Wild` (uninitialized -> random crash!), `Void*` (generic address, must cast before `*`), `Dangling` (points to freed or out-of-scope RAM -> bug!).","Pointer Math scales by element size: if `int` is 4 bytes and `p = 0x100`, then `p + 1` is `0x104`! Allowed: `+ int`, `- int`, `++`, `--`, `p1 - p2`, `< ==`. Illegal: `p1 + p2`, `*`, `/`.","Advanced shapes: Array of Pointers `int* a[3]`, Pointer to 2D Row `int (*p)[3]`, Double Pointer `int** pp`, and Function Pointer `int (*fn)(int, int)`."],conceptSteps:[{title:"1. Pointers Basics (&, *) & the 4 Pointer States (NULL, Wild, Void*, Dangling)",subtopics:["Memory Addresses & &x","Declaring int* p & Dereferencing *p","NULL / nullptr Safe Guard","Wild vs Dangling Pointer Danger","Generic void* Casting"],analogy:"If variable `x` is a locker storing `42`, a **Pointer `p`** is a sticky note holding Locker #104’s street address (`&x`). Writing `*p` walks to Locker #104 and opens the door!",explanation:"Every variable lives at a numbered byte address in RAM. Applying **`&x` (Address-of)** gives that RAM address, and **`int* p = &x;`** stores it inside pointer `p`. Later, **`*p` (Dereference)** follows the address inside `p` to read or overwrite `x` directly! Every pointer must be initialized immediately — either to `&var` or **`NULL` / `nullptr`** (an intentionally empty address you MUST guard with `if (p != NULL)` before writing `*p`). Beware three dangerous pointer states: **(1) Wild Pointer** (uninitialized `int* p;` pointing at random garbage RAM), **(2) Dangling Pointer** (once valid, now pointing at freed heap memory or a dead function’s local variable!), and **(3) `void*` Generic Pointer** (can hold any address like `void* vp = &x;`, yet C++ forbids dereferencing `*vp` directly — you MUST cast `(int*)vp` first!).",snippet:`#include <iostream>
using namespace std;

int main() {
    int x = 42;
    int* p = &x;      // p holds address of x
    *p = 99;          // modifies x through p!

    int* safe = NULL; // Safe empty pointer (NEVER *safe!)
    void* gen = &x;   // Generic pointer -> cast before reading!
    cout << "x=" << x << " via void*=" << *(int*)gen << endl;
    if (safe == NULL) cout << "safe is NULL" << endl;
    return 0;
}`,examples:[{label:"Normal Case: Reading & Mutating Through a Pointer",code:`#include <iostream>
using namespace std;

int main() {
    int score = 50;
    int* ptr = &score;
    *ptr = *ptr + 25; // Follows ptr to score -> 75!
    cout << "score=" << score << " *ptr=" << *ptr << endl;
    return 0;
}`,expectedOutput:"score=75 *ptr=75",whyItWorks:"`ptr` stores `&score`, so reading or writing `*ptr` reads and updates `score` in place."},{label:"Edge Case / Common Trap: NULL Guard & Casting void*",code:`#include <iostream>
using namespace std;

int main() {
    int val = 18;
    int* maybe = NULL;
    if (maybe != NULL) {
        cout << *maybe << "\\n";
    } else {
        cout << "Skipped NULL safely\\n";
    }
    void* generic = &val;
    cout << "Unpacked void* = " << *(int*)generic << endl;
    return 0;
}`,expectedOutput:`Skipped NULL safely
Unpacked void* = 18`,whyItWorks:"Checking `maybe != NULL` avoids a Segmentation Fault crash, and `*(int*)generic` tells C++ the exact type size (`4`-byte `int`) before dereferencing."},{label:"Real-World Mini-Scenario: C-Style Pointer Swap Function",code:`#include <iostream>
using namespace std;

void ptrSwap(int* a, int* b) {
    if (a == NULL || b == NULL) return;
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int main() {
    int left = 10, right = 90;
    ptrSwap(&left, &right);
    cout << left << " " << right << endl;
    return 0;
}`,expectedOutput:"90 10",whyItWorks:"`ptrSwap` receives the RAM addresses `&left` and `&right`, guards against `NULL`, and swaps the original ints via `*a` and `*b`."}],symbolBreakdown:[{symbol:"&x",meaning:"Address-of operator: returns the RAM address where `x` lives"},{symbol:"int* p / *p",meaning:"`int* p` declares an `int` pointer; `*p` reads/writes the `int` at that address"},{symbol:"NULL / Wild / Dangling",meaning:"`NULL` = safe empty; Wild = uninitialized garbage; Dangling = points to dead/freed RAM!"},{symbol:"void* vp",meaning:"Untyped generic address; must cast `*(int*)vp` before `*` dereferencing"}],rememberHook:"Initialize EVERY pointer (`&x` or `NULL`), check `if (p != NULL)` before `*p`, and NEVER dereference Wild, Dangling, or uncast `void*` pointers!",checkQuestion:"What is the difference between `&x` and `*p`, and between a Wild pointer and a Dangling pointer? Ready for Topic 2?"},{title:"2. Pointer Arithmetic & 1D / 2D Array Traversal",subtopics:["Scaling by sizeof(T) Bytes","Array-to-Pointer Decay","*(a + i) == a[i]","*(*(m + i) + j) == m[i][j]","Legal vs Illegal Pointer Ops"],analogy:"Walking `ptr + 2` does not step 2 single bytes forward — it hops **2 WHOLE APARTMENTS** (`2 * sizeof(type)` bytes)!",explanation:"Pointer math automatically scales by the size of what it points to: if `p` is an `int*` at `0x1000` (`sizeof(int) == 4`), then `p + 1` lands on `0x1004` (`+4` bytes), and `p + 2` lands on `0x1008` (`+8` bytes)! Because an array name `arr` decays to `&arr[0]`, **`*(arr + i)` is 100% identical to `arr[i]`**. For a 2D array `int m[2][3]`, `*(m + i)` reaches row `i`, and **`*(*(m + i) + j)` equals `m[i][j]`**. Know which pointer operations are allowed: **Legal** are `p + n`, `p - n`, `p++`, `p--`, `p2 - p1` (counts elements between two pointers inside the SAME array), and comparisons (`<`, `==`). **Illegal** (compiler error!) are `p1 + p2`, `p1 * p2`, `p1 / p2`, `p1 % p2`, and `p + 1.5`.",snippet:`#include <iostream>
using namespace std;

int main() {
    int a[4] = {10, 20, 30, 40};
    int* p = a; // points to a[0]
    cout << *(p + 2) << "\\n"; // prints 30!

    int m[2][2] = {{1, 2}, {3, 4}};
    cout << *(*(m + 1) + 0) << endl; // m[1][0] -> 3!
    return 0;
}`,examples:[{label:"Normal Case: Walking 1D & 2D Arrays With Pointer Math",code:`#include <iostream>
using namespace std;

int main() {
    int a[3] = {5, 15, 25};
    int* p = a;
    for (int i = 0; i < 3; i++) {
        cout << *(p + i) << " ";
    }
    int m[2][2] = {{7, 8}, {9, 10}};
    cout << "| m[1][1]=" << *(*(m + 1) + 1) << endl;
    return 0;
}`,expectedOutput:"5 15 25 | m[1][1]=10",whyItWorks:"`*(p + i)` reads `a[i]` by advancing `i * 4` bytes, and `*(*(m + 1) + 1)` jumps to row `1`, column `1` (`10`)."},{label:"Edge Case / Common Trap: Pointer Subtraction (p2 - p1) Counts Elements, Not Bytes!",code:`#include <iostream>
using namespace std;

int main() {
    int nums[5] = {10, 20, 30, 40, 50};
    int* start = &nums[1];
    int* endPtr = &nums[4];
    cout << "Elements apart = " << (endPtr - start) << endl;
    return 0;
}`,expectedOutput:"Elements apart = 3",whyItWorks:"Even though `endPtr` and `start` are `12` bytes apart (`3 * 4`), `endPtr - start` divides by `sizeof(int)` and returns `3` elements!"},{label:"Real-World Mini-Scenario: Computing C-String Length Using Pointer Distance",code:`#include <iostream>
using namespace std;

int myStrLen(const char* s) {
    const char* p = s;
    while (*p != '\\0') p++;
    return (int)(p - s);
}

int main() {
    cout << "Length = " << myStrLen("Pointer") << endl;
    return 0;
}`,expectedOutput:"Length = 7",whyItWorks:"`p` advances one `char` (`1` byte) at a time until `*p == '\\0'`, and `p - s` gives the exact character count (`7`)."}],symbolBreakdown:[{symbol:"*(a + i)",meaning:"Exact pointer equivalent of `a[i]` (advances `i * sizeof(T)` bytes)"},{symbol:"*(*(m + i) + j)",meaning:"Exact pointer equivalent of 2D `m[i][j]`"},{symbol:"p2 - p1",meaning:"Legal: returns integer element distance between pointers in the same array"},{symbol:"p1 + p2 / p1 * p2",meaning:"ILLEGAL: adding, multiplying, or dividing two pointers never compiles"}],rememberHook:"`arr[i]` is literally `*(arr + i)`, `m[i][j]` is `*(*(m + i) + j)`, and `p2 - p1` gives element count (not bytes)!",checkQuestion:"If `int a[4]` starts at `0x1000` (`sizeof(int) = 4`), what address is `a + 3`, and why is `p1 + p2` illegal? Ready for Topic 3?"},{title:"3. Array of Pointers vs Pointer to Array vs Double Pointer (int**)",subtopics:["Inside-Out Parentheses Rule","Array of Pointers (int* a[3])","Pointer to Array (int (*p)[3])","Double Pointer (int** pp)","Mutating a Caller Pointer"],analogy:"Read tricky C++ declarations **INSIDE-OUT** around the variable name: `int* a[3]` has `[3]` clinging tightest (an array of 3 pointers), whereas `int (*p)[3]` puts `(*p)` in parentheses (1 pointer to a whole 3-int row)!",explanation:"Because `[]` binds tighter than `*` in C++ precedence, parentheses completely change the meaning of pointer declarations: **(1) Array of Pointers (`int* a[3]`)** creates 3 separate `int*` pointers sitting side-by-side (great for storing lists of strings like `const char* names[3]`). **(2) Pointer to an Array (`int (*rowPtr)[3] = mat;`)** creates ONE pointer pointing at a whole 3-`int` row — doing `rowPtr++` jumps forward by an entire 12-byte row! **(3) Double Pointer (`int** pp = &p;`)** stores the address of an `int*` pointer itself! Dereferencing once (`*pp`) reaches `p`, and dereferencing twice (`**pp`) reaches the `int` value inside `x` — essential when a function needs to reassign a caller’s pointer or manage dynamic 2D tables.",snippet:`#include <iostream>
using namespace std;

int main() {
    int x = 7;
    int* p = &x;
    int** pp = &p; // Pointer -> Pointer -> x
    **pp = 77;     // Changes x to 77!

    int mat[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int (*rowPtr)[3] = mat; // Pointer to a 3-int row
    rowPtr++;               // Jumps whole 3-int row!
    cout << x << " nextRowFirst=" << (*rowPtr)[0] << endl; // 77, 4
    return 0;
}`,examples:[{label:"Normal Case: Double Pointer (**pp) & Array of String Pointers",code:`#include <iostream>
using namespace std;

int main() {
    int score = 10;
    int* p = &score;
    int** pp = &p;
    **pp = 42;

    const char* days[3] = {"Mon", "Tue", "Wed"};
    cout << "score=" << score << " day1=" << days[1] << endl;
    return 0;
}`,expectedOutput:"score=42 day1=Tue",whyItWorks:"`**pp = 42` follows `pp -> p -> score` to mutate `score`, while `days` is an array of 3 `const char*` pointers."},{label:"Edge Case / Common Trap: (*rowPtr)[3] Jumps Whole Rows",code:`#include <iostream>
using namespace std;

int main() {
    int mat[2][3] = {{10, 20, 30}, {40, 50, 60}};
    int (*rowPtr)[3] = mat; // Points to row 0 (size 3 ints)
    rowPtr++;               // Jumps 3 ints -> now points to row 1!
    cout << (*rowPtr)[0] << " " << (*rowPtr)[2] << endl;
    return 0;
}`,expectedOutput:"40 60",whyItWorks:"Because `rowPtr` points to an `int[3]` array, `rowPtr++` steps past all 3 ints of row `0` straight onto row `1`."},{label:"Real-World Mini-Scenario: Reassigning a Caller Pointer via int**",code:`#include <iostream>
using namespace std;

void pointToTarget(int** pp, int* target) {
    *pp = target; // Changes caller's p!
}

int main() {
    int a = 100, b = 200;
    int* p = &a;
    pointToTarget(&p, &b);
    cout << "*p = " << *p << endl;
    return 0;
}`,expectedOutput:"*p = 200",whyItWorks:"Passing `&p` (`int**`) lets `pointToTarget` overwrite `p` itself so `p` redirects from `a` (`100`) to `b` (`200`)."}],symbolBreakdown:[{symbol:"int* a[3]",meaning:"Array of 3 `int*` pointers (`[]` binds tighter than `*`)"},{symbol:"int (*p)[3]",meaning:"Single pointer to a whole row of 3 `int`s (`p++` jumps 12 bytes)"},{symbol:"int** pp",meaning:"Double pointer storing the address of an `int*` pointer (`**pp` reaches the `int`)"}],rememberHook:"Parentheses win: `(*p)[3]` = 1 Pointer to Row; `int* a[3]` = Array of 3 Pointers; `int** pp` = Pointer to Pointer!",checkQuestion:"How do you read `int* p[5]` vs `int (*p)[5]` inside-out, and why is `int**` needed to redirect a caller’s `int*`? Ready for Topic 4?"},{title:"4. Function Pointers (`int (*fn)(int, int)`) & Safe Returns",subtopics:["Functions Have RAM Addresses","int (*op)(int, int) Syntax","Dynamic Dispatch / Callbacks","Dangling Return Trap (return &local)"],analogy:"A **Function Pointer** is like a programmable TV remote button: at runtime you can wire that single button to trigger `add` today and `mul` tomorrow!",explanation:"Just like variables sit at data addresses, compiled functions sit at instruction addresses in RAM. Writing **`int (*op)(int, int)`** declares a pointer `op` (note the parentheses around `(*op)` — without them, `int* op(int, int)` would declare a function returning `int*`!) that can store any function taking `(int, int)` and returning `int`. Assign `op = add;` and call it cleanly via `op(3, 4)` (or `(*op)(3, 4)`). This powers callbacks, plugin menus, and sorting comparators! **Safety rule:** NEVER return the address of a local variable (`return &localVar;`) from a function — `localVar` is destroyed the instant the function returns, leaving a fatal **Dangling Pointer**!",snippet:`#include <iostream>
using namespace std;

int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }

int main() {
    int (*op)(int, int) = add;
    cout << op(3, 4) << "\\n"; // 7
    op = mul;
    cout << op(3, 4) << endl;  // 12
    return 0;
}`,examples:[{label:"Normal Case: Switching Function Pointers at Runtime",code:`#include <iostream>
using namespace std;

int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }

int main() {
    int (*calc)(int, int) = add;
    cout << calc(10, 4) << " ";
    calc = sub;
    cout << calc(10, 4) << endl;
    return 0;
}`,expectedOutput:"14 6",whyItWorks:"Reassigning `calc` from `add` to `sub` calls two completely different functions through the exact same `calc(10, 4)` call."},{label:"Edge Case / Common Trap: Return by Value (or Static), NEVER &local!",code:`#include <iostream>
using namespace std;

int safeMakeValue() {
    int temp = 50;
    return temp; // Safe copy! (Returning &temp would dangle!)
}

int main() {
    cout << "Safe value = " << safeMakeValue() << endl;
    return 0;
}`,expectedOutput:"Safe value = 50",whyItWorks:"Returning `temp` by value copies `50` before `safeMakeValue()`’s stack frame pops, avoiding a dangling pointer to dead stack RAM."},{label:"Real-World Mini-Scenario: Passing a Callback to Apply an Operation",code:`#include <iostream>
using namespace std;

int apply(int x, int y, int (*op)(int, int)) {
    return op(x, y);
}
int maxOf(int a, int b) { return (a > b) ? a : b; }

int main() {
    cout << "Max = " << apply(14, 29, maxOf) << endl;
    return 0;
}`,expectedOutput:"Max = 29",whyItWorks:"`apply` accepts any `(int, int) -> int` function pointer as a parameter, letting callers plug in custom behavior cleanly."}],symbolBreakdown:[{symbol:"int (*op)(int, int)",meaning:"Pointer `*op` to a function taking `(int, int)` and returning `int`"},{symbol:"op(3, 4)",meaning:"Invokes whichever function `op` currently points to"},{symbol:"Dangling return trap",meaning:"NEVER `return &local;` — local stack variables die when the function exits!"}],rememberHook:"Same parentheses rule: `int (*fn)(int, int)` = pointer `*fn` to function; and NEVER `return &localVar;`!",checkQuestion:"Why do we need parentheses around `(*fn)` in `int (*fn)(int, int)`, and why does `return &temp;` create a dangling pointer? Ready for Chapter 8?"}],memoryHooks:[{question:"Explain the difference between a Wild Pointer and a Dangling Pointer.",answer:"Wild = uninitialized pointer pointing at random garbage. Dangling = once valid, now pointing to dead/freed/expired stack or heap memory."},{question:"If `int a[4] = {10, 20, 30, 40};` sits at `0x1000` (`sizeof(int) = 4`), what is `a + 2` and `*(a + 2)`?",answer:"Address `a + 2` is `0x1008` (jumped 2 * 4 = 8 bytes); `*(a + 2)` is `30`."},{question:"Distinguish `int* p[5]` from `int (*p)[5]`.",answer:"`int* p[5]` is an array of 5 pointers. `int (*p)[5]` is a single pointer to an array of 5 ints."}],predictBeforeRun:{prompt:"Look closely at `getPtr()`. Why does dereferencing `p` inside `main()` cause Undefined Behavior / garbage?",brokenCode:`#include <iostream>
using namespace std;

int* getPtr() {
    int temp = 50;
    return &temp; // Dangling pointer!
}

int main() {
    int* p = getPtr();
    cout << *p << endl;
    return 0;
}`,fixedCode:`#include <iostream>
using namespace std;

int getVal() {
    int temp = 50;
    return temp; // Return a value copy, OR allocate dynamically if needed
}

int main() {
    int val = getVal();
    cout << val << endl;
    return 0;
}`,options:["It safely prints 50 everywhere","Dangling pointer: `temp` is destroyed when `getPtr()` returns, leaving `p` pointing at dead stack memory","Compiler stops you with an error every time","p automatically becomes NULL"],correctIndex:1,explanation:"Local variable `temp` lives on `getPtr()`’s Stack Frame, which pops the instant `getPtr()` returns! Returning `&temp` creates a classic **Dangling Pointer**."},visualizerSteps:[{step:1,line:5,caption:"`x = 10` on stack; `p = &x` stores `0x7ffe20`; `pp = &p` stores `0x7ffe30`.",codeExcerpt:"int x = 10; int* p = &x; int** pp = &p;",cells:[{id:"vx",name:"x",type:"int",value:"10",address:"0x7ffe20",region:"stack"},{id:"vp",name:"p",type:"int*",value:"0x7ffe20",address:"0x7ffe30",region:"stack",pointsTo:"vx"},{id:"vpp",name:"pp",type:"int**",value:"0x7ffe30",address:"0x7ffe38",region:"stack",pointsTo:"vp"}]},{step:2,line:6,caption:"`**pp = 99;` follows `pp -> p -> x` and updates `x` directly in RAM.",codeExcerpt:"**pp = 99;",cells:[{id:"vx",name:"x",type:"int",value:"99",address:"0x7ffe20",region:"stack",note:"Mutated through double dereference!"},{id:"vp",name:"p",type:"int*",value:"0x7ffe20",address:"0x7ffe30",region:"stack",pointsTo:"vx"},{id:"vpp",name:"pp",type:"int**",value:"0x7ffe30",address:"0x7ffe38",region:"stack",pointsTo:"vp"}]}],parsons:{prompt:"Order the lines to safely swap two integers using pointers (`int*`) and check for `NULL`:",lines:["void ptrSwap(int* a, int* b) {","    if (a == NULL || b == NULL) return;","    int tmp = *a;","    *a = *b;","    *b = tmp;","}"],correctOrder:[0,1,2,3,4,5],hint:"Guard NULL first -> dereference *a into tmp -> copy *b to *a -> copy tmp to *b."},challenge:{title:"Lab 7: Pointer Arithmetic, Double Pointer & Function Pointer Dispatcher",prompt:"Using pointers:\n1. Implement `int sumViaPtr(int* arr, int n)` using pointer arithmetic `*(arr + i)`.\n2. Implement `int addOp(int a, int b)` and `int mulOp(int a, int b)`, plus `void selectOp(int (**op)(int, int), char ch)` (or select a function pointer!) that picks `addOp` when `ch == '+'` and `mulOp` otherwise.\n`main()` reads `n`, `n` integers into `arr`, and `a b ch`. Line 1 prints `sumViaPtr(arr, n)`; Line 2 prints the result of calling the chosen function pointer on `(a, b)`.",starterFiles:{"main.cpp":`#include <iostream>
using namespace std;

int addOp(int a, int b) { return a + b; }
int mulOp(int a, int b) { return a * b; }

int sumViaPtr(int* arr, int n) {
    // TODO: walk array using pointer arithmetic *(arr + i)
    return 0;
}

int main() {
    int n;
    cin >> n;
    int arr[100];
    for (int i = 0; i < n; i++) cin >> arr[i];

    int a, b;
    char ch;
    cin >> a >> b >> ch;

    int (*fn)(int, int) = NULL;
    // TODO: set fn to addOp or mulOp based on ch, then print both answers
    return 0;
}
`},solutionCode:`#include <iostream>
using namespace std;

int addOp(int a, int b) { return a + b; }
int mulOp(int a, int b) { return a * b; }

int sumViaPtr(int* arr, int n) {
    int total = 0;
    for (int i = 0; i < n; i++) {
        total += *(arr + i);
    }
    return total;
}

int main() {
    int n;
    cin >> n;
    int arr[100];
    for (int i = 0; i < n; i++) cin >> arr[i];

    int a, b;
    char ch;
    cin >> a >> b >> ch;

    int (*fn)(int, int) = (ch == '+') ? addOp : mulOp;
    cout << sumViaPtr(arr, n) << "\\n";
    cout << fn(a, b) << "\\n";
    return 0;
}
`,testCases:[{id:"t1",tier:"basic",label:"Array sum + addOp",stdin:"4 1 2 3 4 5 7 +",expectedStdout:`10
12`},{id:"t2",tier:"edge",label:"Array sum + mulOp",stdin:"3 10 -2 5 6 4 *",expectedStdout:`13
24`},{id:"t3",tier:"stress",label:"Negative product",stdin:"1 99 -3 8 *",expectedStdout:`99
-24`,isHidden:!0}],localSanitizerCommand:"g++ -Wall -Wextra -fsanitize=address main.cpp -o app && ./app",bugTag:"dangling-pointer"},auditAi:{title:"Spot Wild, Void & Dangling Pointer Bugs",context:"Select ALL lines that crash or contain Undefined Behavior.",lines:["int val = 5;","int* wild;","*wild = 10;","void* vp = &val;","cout << *vp << endl;","int* p1 = &val, *p2 = &val;","int bad = p1 + p2;"],acceptedLines:[2,4,6],explanation:"Line 3 dereferences an uninitialized Wild Pointer `*wild`! Line 5 tries to dereference `void* vp` directly without casting `(int*)vp` first. Line 7 attempts illegal pointer + pointer addition (`p1 + p2`).",fixSnippet:`int val = 5;
int* p1 = &val;
*p1 = 10;
void* vp = &val;
cout << *(int*)vp << endl;`,bugTag:"dangling-pointer"},feynman:{question:"Explain in plain English what `void*`, `int**`, `int (*p)[3]`, and `int (*fn)(int, int)` each point to, and why `p + 1` on an `int*` moves 4 bytes instead of 1.",rubricKeywords:["sizeof","generic","cast","pointer","row","function"],sampleChecklist:["p + 1 scales by sizeof(T) bytes (4 bytes for int).","void* holds any address and must be cast before dereferencing.","int** points to an int*, int (*p)[3] points to a 3-int row, int (*fn)(int,int) points to a function."]},drawers:{oaPatterns:["Classic Pointer Comparison: Array of pointers (`int* p[5]`) vs Pointer to array (`int (*p)[5]`).","Illegal pointer ops list: NEVER `p1 + p2`, `p1 * p2`, `p1 / p2`, `p1 % p2`, or `p + 1.5`."],underTheHood:["Dereferencing `NULL` crashes via Segmentation Fault on page `0x0`, intentionally left unmapped by OS kernels to catch bad pointers fast."]}},{id:"ch-08",chapterNumber:8,trackId:2,title:"Dynamic Memory & Classes Basics",subtitle:"new/delete leaks, struct vs class, arrow ->, constructors, this->, const methods & destructors",mentalModel:"A `class` builds on everything from functions and pointers: it glues data fields and helper functions into one blueprint — and if that object rents Heap memory with `new`, its `~Destructor()` automatically returns the key (`delete`) when it dies!",keyTakeaways:["Heap allocations (`new` / `new[]`) outlive the stack frame and MUST be paired 1-to-1 with `delete` / `delete[]` (never `malloc`+`delete` or `new[]`+`delete`). Set deleted pointers to `NULL`.","`struct` defaults members to `public`; `class` defaults members to `private` (encapsulation!).","Use `.` on an object (`box.get()`), and arrow `->` on a pointer (`ptr->get()`, shorthand for `(*ptr).get()`). Inside a method, `this->x` refers to the current object’s own field.","Constructors initialize fields at birth; Destructors (`~ClassName()`) clean up automatically when an object leaves scope — bridging C basics into OOP!"],conceptSteps:[{title:"1. Dynamic Heap Memory: new / delete vs Leaks & Double-Free",subtopics:["Stack vs Heap Lifetime","new / delete vs new[] / delete[]","Why new Beats C malloc","Memory Leaks & Use-After-Free","Setting p = NULL After delete"],analogy:"Stack memory is an automatic hotel room checked out when a function ends; **Heap memory (`new`)** is a rented storage locker — if you lose the key before calling `delete`, that locker stays rented and leaked forever!",explanation:"Local variables sit on the **Stack** and vanish automatically at `}`. When you need memory whose size is chosen at runtime or whose lifetime outlives a function, allocate it on the **Heap** using **`new`** (single object) or **`new[]`** (array). Unlike C’s `malloc`/`free`, C++ `new`/`delete` also run class constructors and destructors! Follow 3 strict rules: **(1)** Pair `new` with `delete`, and `new[]` with `delete[]` (never mix `new[]` with plain `delete` or `malloc` with `delete`!). **(2)** Forgetting `delete` before the pointer vanishes causes a **Memory Leak**. **(3)** Immediately set `p = NULL;` after deleting (`delete[] arr; arr = NULL;`) so accidental second `delete` or use-after-free bugs don’t corrupt RAM.",snippet:`#include <iostream>
using namespace std;

int main() {
    int n = 4;
    int* arr = new int[n]; // Allocated on HEAP
    for (int i = 0; i < n; i++) arr[i] = (i + 1) * 10;

    cout << arr[2] << endl;
    delete[] arr; // Must match new[]!
    arr = NULL;   // Prevents dangling pointer reuse
    return 0;
}`,examples:[{label:"Normal Case: Dynamic Array Allocation & Clean Free",code:`#include <iostream>
using namespace std;

int main() {
    int n = 3;
    int* scores = new int[n];
    scores[0] = 85; scores[1] = 90; scores[2] = 95;
    cout << "Mid=" << scores[1] << endl;
    delete[] scores;
    scores = NULL;
    return 0;
}`,expectedOutput:"Mid=90",whyItWorks:"`new int[3]` allocates `12` bytes on the Heap, and `delete[] scores` frees the entire array cleanly before zeroing `scores`."},{label:"Edge Case / Common Trap: Single Object new/delete & Safe NULL Delete",code:`#include <iostream>
using namespace std;

int main() {
    int* single = new int(42);
    cout << "Val=" << *single << endl;
    delete single;   // Matches single 'new' (no []!)
    single = NULL;
    delete single;   // Safe no-op because single == NULL!
    return 0;
}`,expectedOutput:"Val=42",whyItWorks:"Single `new int(42)` pairs with `delete single`, and calling `delete` on `NULL` is guaranteed harmless in C++ (whereas deleting a non-null pointer twice crashes!)."},{label:"Real-World Mini-Scenario: Resizable Runtime Batch Buffer",code:`#include <iostream>
using namespace std;

int main() {
    int size = 5;
    double* readings = new double[size];
    double sum = 0.0;
    for (int i = 0; i < size; i++) {
        readings[i] = (i + 1) * 1.5;
        sum += readings[i];
    }
    cout << "Sum=" << sum << endl;
    delete[] readings;
    readings = NULL;
    return 0;
}`,expectedOutput:"Sum=22.5",whyItWorks:"Heap allocation sizes the array dynamically at runtime (`size`), processes all elements, and releases the Heap block cleanly."}],symbolBreakdown:[{symbol:"new T / delete p",meaning:"Allocates / frees 1 object on the Heap (runs constructor/destructor)"},{symbol:"new T[n] / delete[] p",meaning:"Allocates / frees a Heap array of `n` elements"},{symbol:"p = NULL;",meaning:"Zeros pointer after freeing so double-`delete` cannot crash"}],rememberHook:"Always match `new` with `delete`, `new[]` with `delete[]`, then set `p = NULL;`!",checkQuestion:"Why is `delete arr;` wrong for `new int[5]`, and why should you set `arr = NULL;` right after `delete[] arr;`? Ready for Topic 2?"},{title:"2. struct vs class, Encapsulation & const Methods",subtopics:["Bundling Data + Methods","struct (public) vs class (private)","Encapsulation & Invariants","const Member Functions","Mandatory Trailing };"],analogy:"A **`struct`** is an open glass display case (`public` by default); a **`class`** is a locked bank vault (`private` by default) with safe teller windows (`public` methods) guarding the cash inside!",explanation:"Both `struct` and `class` bundle related variables (fields/attributes) and functions (methods) into one blueprint — and both MUST end with a semicolon **`};`** after their closing brace! The ONLY language difference between them in C++ is default visibility: **`struct` defaults to `public`** (anyone can touch fields directly), while **`class` defaults to `private`** (**Encapsulation**!). By keeping fields like `balance` under `private:`, outside code cannot accidentally set `balance = -500;` — it must go through `public:` methods like `deposit(amt)` that enforce rules. Adding `const` at the end of a getter (`int getBalance() const`) promises the compiler that this method will never modify the object.",snippet:`#include <iostream>
using namespace std;

class BankVault {
private:
    int balance;
public:
    BankVault(int start) { balance = (start >= 0) ? start : 0; }
    void deposit(int amt) { if (amt > 0) balance += amt; }
    int getBalance() const { return balance; }
};`,examples:[{label:"Normal Case: Encapsulated BankVault With Validation",code:`#include <iostream>
using namespace std;

class BankVault {
private:
    int balance;
public:
    BankVault(int start) { balance = (start >= 0) ? start : 0; }
    void deposit(int amt) { if (amt > 0) balance += amt; }
    int getBalance() const { return balance; }
};

int main() {
    BankVault v(100);
    v.deposit(50);
    v.deposit(-200); // Ignored safely!
    cout << "Balance = " << v.getBalance() << endl;
    return 0;
}`,expectedOutput:"Balance = 150",whyItWorks:"Encapsulation blocks negative deposits inside `deposit()`, keeping `balance` valid (`150`)."},{label:"Edge Case / Common Trap: struct Public Default vs class Private Default",code:`#include <iostream>
using namespace std;

struct Point {
    int x, y; // public by default!
};

int main() {
    Point p{3, 7};
    cout << p.x << "," << p.y << endl;
    return 0;
}`,expectedOutput:"3,7",whyItWorks:"`struct Point` makes `x` and `y` `public` automatically so `p.x` works directly (a `class Point` without `public:` would reject `p.x`!)."},{label:"Real-World Mini-Scenario: const Getter on Read-Only Object",code:`#include <iostream>
using namespace std;

class Thermostat {
private:
    int targetC;
public:
    Thermostat(int t) : targetC(t) {}
    int getTarget() const { return targetC; }
};

int main() {
    const Thermostat eco(22);
    cout << "Eco Target = " << eco.getTarget() << "C" << endl;
    return 0;
}`,expectedOutput:"Eco Target = 22C",whyItWorks:"A `const` object like `eco` can ONLY call methods marked `const` (`getTarget() const`), guaranteeing read-only safety."}],symbolBreakdown:[{symbol:"private: vs public:",meaning:"Controls whether code outside the class can touch members directly"},{symbol:"int get() const",meaning:"`const` member function promises never to mutate the object’s fields"},{symbol:"};",meaning:"Mandatory semicolon at the end of every `struct` or `class` definition"}],rememberHook:"`struct` = open (`public` default). `class` = locked (`private` default). Never forget `};`!",checkQuestion:"What is the only default difference between `struct` and `class`, and why should getters be marked `const`? Ready for Topic 3?"},{title:"3. Constructors, Initializer Lists, this-> & Arrow Operator (->)",subtopics:["Constructor Rules (Same Name, No Return)","Member Initializer Lists (: field(val))","this-> Pointer Disambiguation","Dot (.) vs Arrow (->) Operator"],analogy:'A **Constructor** is the factory setup routine run at birth; **`this->`** means "MY own field" when a parameter has the same name; and **`->`** follows a pointer straight to an object’s method!',explanation:"A **Constructor** has the exact same name as the class and **NO return type** (not even `void`). It runs automatically whenever an object is created, ensuring fields never start as garbage. Prefer **Member Initializer Lists** (`Box(int w) : width(w) {}`) because they initialize fields directly at creation! Inside any method, C++ silently passes a hidden pointer named **`this`** pointing to the current object — so if a parameter shadows a field (`Box(int width)`), writing `this->width = width;` updates the object’s field cleanly. Finally, use dot **`.`** on an object (`box.getWidth()`), and arrow **`->`** on an object pointer (`bp->getWidth()`, shorthand for `(*bp).getWidth()`).",snippet:`#include <iostream>
using namespace std;

class Box {
private:
    int width;
public:
    Box(int width) { this->width = width; }
    int getWidth() const { return width; }
};

int main() {
    Box* bp = new Box(25);
    cout << bp->getWidth() << endl; // -> follows pointer then calls method
    delete bp;
    bp = NULL;
    return 0;
}`,examples:[{label:"Normal Case: Stack Object (.) vs Heap Pointer (->)",code:`#include <iostream>
using namespace std;

class Box {
private:
    int width;
public:
    Box(int w) : width(w) {}
    int getWidth() const { return width; }
};

int main() {
    Box stackBox(12);
    Box* heapBox = new Box(25);
    cout << stackBox.getWidth() << " " << heapBox->getWidth() << endl;
    delete heapBox;
    heapBox = NULL;
    return 0;
}`,expectedOutput:"12 25",whyItWorks:"`stackBox` is an object (`.`), while `heapBox` is a `Box*` pointer (`->` dereferences and calls `getWidth()`)."},{label:"Edge Case / Common Trap: this-> Fixes Shadowed Parameter Names",code:`#include <iostream>
using namespace std;

class Counter {
private:
    int count;
public:
    Counter(int count) {
        this->count = count; // Without this->, count = count edits only the param!
    }
    int value() const { return count; }
};

int main() {
    Counter c(7);
    cout << "count = " << c.value() << endl;
    return 0;
}`,expectedOutput:"count = 7",whyItWorks:"Without `this->`, `count = count;` would leave the member `count` uninitialized! `this->count` unambiguously selects the object’s field."},{label:"Real-World Mini-Scenario: Chained Fluent Builder Using *this",code:`#include <iostream>
using namespace std;

class Score {
private:
    int pts;
public:
    Score(int p) : pts(p) {}
    Score& add(int x) { pts += x; return *this; }
    int get() const { return pts; }
};

int main() {
    Score s(10);
    cout << s.add(5).add(20).get() << endl;
    return 0;
}`,expectedOutput:"35",whyItWorks:"Returning `*this` by reference lets `.add(5).add(20)` chain cleanly on the exact same `Score` object."}],symbolBreakdown:[{symbol:"Box(int w) : width(w) {}",meaning:"Constructor with member initializer list (sets `width` directly at birth)"},{symbol:"this->field",meaning:"Pointer to current object; resolves name collisions with parameters"},{symbol:"ptr->method()",meaning:"Identical to `(*ptr).method()` for pointers to objects/structs"}],rememberHook:"Object uses dot `.` (`obj.f()`); Pointer uses arrow `->` (`ptr->f()`); use `this->` when a param shares a field’s name!",checkQuestion:"When do you use `.` vs `->`, and what bug happens if a constructor writes `width = width;` without `this->`? Ready for Topic 4?"},{title:"4. Destructors (~ClassName) & Automatic Cleanup",subtopics:["~ClassName() Syntax Rules","When Destructors Trigger","Pairing new[] in Constructor + delete[] in Destructor","Preventing Leaks Automatically","Shallow Copy Preview"],analogy:"A **Destructor** is an object’s built-in automatic cleanup crew triggered the instant the object leaves its `{ }` room (or gets `delete`d) — so you NEVER forget `delete[]`!",explanation:"Named **`~ClassName()`** with **NO arguments** and **NO return type**, a **Destructor** is called automatically by C++ when **(1)** a stack object reaches the closing `}` of its scope, or **(2)** `delete ptr;` runs on a heap object. By allocating `data = new int[n];` inside the Constructor and freeing `delete[] data; data = NULL;` inside `~ClassName()`, your class owns its Heap memory safely (**RAII** — Resource Acquisition Is Initialization). Even if a function exits early via `return`, the stack object’s destructor still fires automatically, guaranteeing zero memory leaks! (Teaser for OOP Design: if two objects copy each other via `b = a`, default shallow copy copies the raw pointer — you’ll write a Copy Constructor next chapter!)",snippet:`#include <iostream>
using namespace std;

class IntBuffer {
private:
    int* data;
    int size;
public:
    IntBuffer(int n) : size(n) { data = new int[n]; }
    ~IntBuffer() {
        delete[] data;
        data = NULL;
    }
    void set(int idx, int v) { if (idx >= 0 && idx < size) data[idx] = v; }
    int get(int idx) const { return data[idx]; }
};`,examples:[{label:"Normal Case: Constructor + Destructor Lifecycle on Stack & Heap",code:`#include <iostream>
using namespace std;

class IntBuffer {
private:
    int* data;
    int size;
public:
    IntBuffer(int n) : size(n) { data = new int[n]; }
    ~IntBuffer() { delete[] data; data = NULL; }
    void set(int i, int v) { if (i >= 0 && i < size) data[i] = v; }
    int get(int i) const { return data[i]; }
};

int main() {
    IntBuffer buf(3);
    buf.set(0, 42);
    cout << "buf[0] = " << buf.get(0) << endl;
    return 0; // ~IntBuffer() runs automatically here!
}`,expectedOutput:"buf[0] = 42",whyItWorks:"`buf` allocates `new int[3]` on construction and automatically runs `~IntBuffer()` (`delete[] data`) when `main()` exits."},{label:"Edge Case / Common Trap: Inner Scope Destructor Fires Early",code:`#include <iostream>
using namespace std;

class Tracer {
public:
    Tracer() { cout << "Born\\n"; }
    ~Tracer() { cout << "Cleaned up!\\n"; }
};

int main() {
    {
        Tracer t;
    } // ~Tracer() fires right here at '}'!
    cout << "After block" << endl;
    return 0;
}`,expectedOutput:`Born
Cleaned up!
After block`,whyItWorks:'Stack objects die deterministically at their enclosing `}` brace, running `~Tracer()` **before** `"After block"` prints!'},{label:"Real-World Mini-Scenario: Heap-Allocated Buffer Freed via delete",code:`#include <iostream>
using namespace std;

class IntArray {
private:
    int* arr;
public:
    IntArray(int n) { arr = new int[n]; for (int i = 0; i < n; i++) arr[i] = i * 10; }
    ~IntArray() { delete[] arr; arr = NULL; }
    int at(int i) const { return arr[i]; }
};

int main() {
    IntArray* p = new IntArray(4);
    cout << "p->at(3) = " << p->at(3) << endl;
    delete p; // Triggers ~IntArray() FIRST, then frees p!
    p = NULL;
    return 0;
}`,expectedOutput:"p->at(3) = 30",whyItWorks:"Calling `delete p;` automatically invokes `~IntArray()` to free `arr[]` before releasing the `IntArray` object itself."}],symbolBreakdown:[{symbol:"~ClassName()",meaning:"Destructor (tilde `~`, zero parameters, no return type) running automatically on destruction"},{symbol:"delete[] data;",meaning:"Placed inside `~Destructor()` so Heap arrays are freed reliably every time"}],rememberHook:"Born → Constructor runs. Dies (hits `}` or `delete`) → `~Destructor()` frees Heap RAM automatically!",checkQuestion:"At what two exact moments does `~ClassName()` execute, and why does putting `delete[]` inside it eliminate forgotten-cleanup leaks? Ready for the Memory Trace & Lab 8?"}],memoryHooks:[{question:"What happens if you allocate with `int* p = new int[10];` and forget `delete[] p;`?",answer:"A Memory Leak — the Stack pointer `p` disappears at `}`, leaving 40 bytes stranded on the Heap."},{question:"What is the ONLY language difference between `struct` and `class` in C++?",answer:"Default member (and base inheritance) visibility: `struct` is `public` by default; `class` is `private` by default."},{question:"When does a Destructor `~ClassName()` get called?",answer:"Automatically when a stack object exits its `{ }` scope, or immediately when `delete ptr;` is called on a heap object."}],predictBeforeRun:{prompt:"Inspect `makeLeak()`. What bug happens every time `makeLeak()` finishes?",brokenCode:`#include <iostream>
using namespace std;

void makeLeak() {
    int* buf = new int[100];
    buf[0] = 7;
    cout << buf[0] << endl;
} // buf vanishes without delete[]!`,fixedCode:`#include <iostream>
using namespace std;

void safeBuffer() {
    int* buf = new int[100];
    buf[0] = 7;
    cout << buf[0] << endl;
    delete[] buf;
    buf = NULL;
}`,options:["Nothing, C++ has a garbage collector that frees buf","Memory leak: the Stack pointer `buf` dies at `}`, trapping 400 bytes on the Heap forever","Compiler automatically adds delete[] buf","The array prints garbage before exiting"],correctIndex:1,explanation:"Classic C++ does NOT have garbage collection! When `buf` leaves scope, the Stack pointer disappears, leaking the 100-int Heap block until you explicitly call `delete[] buf;` (or wrap it in a class Destructor)."},visualizerSteps:[{step:1,line:5,caption:"`IntBuffer* b = new IntBuffer(3);` puts pointer `b` on Stack, object on Heap, and `data` buffer on Heap.",codeExcerpt:"IntBuffer* b = new IntBuffer(3);",cells:[{id:"sb",name:"b (ptr)",type:"IntBuffer*",value:"0x2010",address:"0x7ffe20",region:"stack",pointsTo:"hb"},{id:"hb",name:"IntBuffer obj",type:"size=3, data=0x2040",value:"0x2040",address:"0x2010",region:"heap",pointsTo:"harr"},{id:"harr",name:"data[0..2]",type:"int[3]",value:"Heap array",address:"0x2040",region:"heap"}]},{step:2,line:9,caption:"`delete b;` triggers `~IntBuffer()` -> frees `data[]` FIRST, then frees the `IntBuffer` object cleanly!",codeExcerpt:"delete b; b = NULL;",cells:[{id:"sb",name:"b (ptr)",type:"IntBuffer*",value:"NULL",address:"0x7ffe20",region:"stack",note:"Safe zeroed pointer!"}]}],parsons:{prompt:"Order the lines for a leak-free `DynArray` class with constructor, getter, and destructor:",lines:["class DynArray {","private: int* data;","public:","    DynArray(int n) { data = new int[n]; }","    void set(int i, int v) { data[i] = v; }","    int get(int i) const { return data[i]; }","    ~DynArray() { delete[] data; }","};"],correctOrder:[0,1,2,3,4,5,6,7],hint:"class -> private pointer -> public: -> constructor new[] -> methods -> ~destructor delete[] -> };"},challenge:{title:"Lab 8: Safe Dynamic Scoreboard Class",prompt:"Build a `class ScoreBoard` in Classic C++ holding a private `int* scores` and `int count`. Give it:\n- Constructor `ScoreBoard(int n)` allocating `new int[n]`\n- Destructor `~ScoreBoard()` calling `delete[] scores;`\n- `void setScore(int idx, int val)`\n- `int maxScore() const` returning the highest score.\n`main()` reads `n`, allocates a `ScoreBoard` on the heap using `new ScoreBoard(n)`, populates it using `->setScore(...)`, prints `sb->maxScore()`, and frees it with `delete sb;`.",starterFiles:{"main.cpp":`#include <iostream>
using namespace std;

class ScoreBoard {
private:
    int* scores;
    int count;
public:
    // TODO: constructor, destructor, setScore, maxScore() const
};

int main() {
    int n;
    cin >> n;
    ScoreBoard* sb = new ScoreBoard(n);
    for (int i = 0; i < n; i++) {
        int val;
        cin >> val;
        sb->setScore(i, val);
    }
    cout << sb->maxScore() << "\\n";
    delete sb;
    sb = NULL;
    return 0;
}
`},solutionCode:`#include <iostream>
using namespace std;

class ScoreBoard {
private:
    int* scores;
    int count;
public:
    ScoreBoard(int n) {
        count = n;
        scores = new int[n];
    }
    ~ScoreBoard() {
        delete[] scores;
        scores = NULL;
    }
    void setScore(int idx, int val) {
        if (idx >= 0 && idx < count) {
            scores[idx] = val;
        }
    }
    int maxScore() const {
        int best = scores[0];
        for (int i = 1; i < count; i++) {
            if (scores[i] > best) best = scores[i];
        }
        return best;
    }
};

int main() {
    int n;
    cin >> n;
    ScoreBoard* sb = new ScoreBoard(n);
    for (int i = 0; i < n; i++) {
        int val;
        cin >> val;
        sb->setScore(i, val);
    }
    cout << sb->maxScore() << "\\n";
    delete sb;
    sb = NULL;
    return 0;
}
`,testCases:[{id:"t1",tier:"basic",label:"Positive scores",stdin:"4 12 85 43 79",expectedStdout:"85"},{id:"t2",tier:"edge",label:"All negative scores",stdin:"3 -50 -10 -30",expectedStdout:"-10"},{id:"t3",tier:"stress",label:"Single score",stdin:"1 999",expectedStdout:"999",isHidden:!0}],localSanitizerCommand:"g++ -Wall -Wextra -fsanitize=address main.cpp -o app && ./app",bugTag:"memory-leak"},auditAi:{title:"Catch Mismatched delete & Missing Destructor Bugs",context:"Pick ALL buggy lines in this dynamic memory & class snippet.",lines:["int* arr = new int[5];","delete arr;","arr[0] = 42;","class Point {","    int x, y;","}"],acceptedLines:[1,2,5],explanation:"Line 2 uses `delete` instead of `delete[]` for `new[]`! Line 3 writes into `arr[0]` AFTER freeing it (use-after-free!). Line 6 forgets the mandatory semicolon `};` after the class body.",fixSnippet:`int* arr = new int[5];
arr[0] = 42;
delete[] arr;
arr = NULL;

class Point {
    int x, y;
};`,bugTag:"memory-leak"},feynman:{question:"Why must `new[]` always be paired with `delete[]`, what does the `->` operator do, and why is freeing heap memory inside a `~Destructor()` better than freeing it manually everywhere?",rubricKeywords:["heap","delete[]","leak","pointer","destructor","scope"],sampleChecklist:["new[] allocates an array header on the heap, so delete[] must free the whole array.","ptr->member accesses a member through a class/struct pointer ((*ptr).member).","Putting delete[] inside ~Destructor() automates cleanup whenever the object leaves scope or is deleted."]},drawers:{oaPatterns:["Next chapter teaser (OOP Design!): Notice what happens if you write `ScoreBoard b = a;` when `ScoreBoard` holds a raw `int* scores` — shallow copy double-frees the same pointer unless you write a Copy Constructor (Chapter 9!).","Quick check: `delete` vs `free()` — `delete` runs the C++ destructor; `free()` does NOT!"],underTheHood:["Every non-static member function silently receives `ClassName* const this` as a hidden first parameter."]}}],n=[{id:"ch-09",chapterNumber:9,trackId:3,title:"OOP Foundations, Copy Constructors, Static, Friend & UML Basics",subtitle:"OOP Core: Encapsulation, Rule of Three, Friend/Inline & Class/Use-Case Diagrams",mentalModel:"Think of a C++ class as a sealed bank vault with a teller window: `private` data is locked inside, `public` methods are the teller window, `static` is the bank-wide shared bulletin board, `friend` is an auditor with a special pass, and a copy constructor builds a brand-new twin vault instead of letting two owners share the same locker key.",keyTakeaways:['OOP shifts from "functions sharing loose globals" (Procedural) to "objects bundling data + behavior" via Abstraction (what it does) and Encapsulation (hiding private state).',"Access specifiers: `private` (class + `friend` only, default in `class`), `protected` (class + `friend` + derived classes), `public` (anyone, default in `struct`).","`static` data members are shared across ALL objects (1 copy total, defined once outside the class with `ClassName::var`); `static` methods have no `this` pointer.","A `friend` function or class can read `private`/`protected` members without breaking encapsulation for everyone else; `inline` asks the compiler to paste small method bodies at call sites (skipped for loops, recursion, static vars, or switch/goto).","Rule of Three: if your class allocates `new` memory, you must write a Destructor (`~Class`), a Copy Constructor (`Class(const Class& other)`), and Copy Assignment (`operator=`) so copies don't share & double-free the same heap buffer.",'UML Use Case Diagrams show Actors + Use Cases (`<<include>>` mandatory sub-step vs `<<extend>>` optional add-on); UML Class Diagrams show visibility (`+` public, `-` private, `#` protected), Aggregation (hollow diamond `◇`, weak "has-a" part survives), and Composition (filled diamond `◆`, strong "owns-a" part dies with whole).'],conceptSteps:[{title:"Procedural vs OOP, Access Specifiers & Stream Manipulators",subtopics:["Procedural vs Object-Oriented Design","Abstraction vs Encapsulation","private / protected / public (class vs struct)","Hidden this-> Pointer & const Methods","void* Raw Pointers & <iomanip> Manipulators"],analogy:"In Procedural C, global variables sit on an open kitchen table where any function can spill coffee on them. In C++ OOP, every `class` is a sealed lunchbox (`private` by default) with labeled openings (`public` getters/setters). Even `cout` is an object of `ostream`, and `setw`/`setprecision` are its dial buttons.",explanation:"Procedural programming splits a program into loose functions operating on shared global data, so any bug can accidentally corrupt state anywhere. Object-Oriented Programming (**OOP**) bundles data and the methods that guard it into cohesive objects using **Abstraction** (exposing only *what* an object does) and **Encapsulation** (locking *how* data is stored inside). Inside a `class`, members default to `private` (accessible only to the class itself and `friend`s), whereas inside a `struct`, members default to `public` (open to everyone); `protected` sits in between, letting derived classes inspect inherited fields while still hiding them from outside callers. Standard runnable C++ uses `<iostream>`, `<iomanip>`, `using namespace std;`, and `int main()` instead of legacy Turbo C++ `<iostream.h>` and `void main()`. Every non-static member function secretly receives a hidden `this` pointer (`this->balance`) holding the caller object's memory address, marking a method `const` promises the compiler it will never mutate object fields (so `const` objects can call it safely), and a typeless `void*` pointer stores a raw memory address that must be explicitly cast (`static_cast<int*>(p)`) before dereferencing.",snippet:`#include <iostream>
#include <iomanip>
using namespace std;

class Ledger {
private:
    double balance; // Hidden inside the vault (default in class)
public:
    Ledger(double start) { this->balance = start; } // 'this' resolves shadowing
    void deposit(double amt) { if (amt > 0) balance += amt; }
    double getBalance() const { return balance; } // Read-only method
};

int main() {
    Ledger acc(150.5);
    acc.deposit(49.5);
    cout << fixed << setprecision(2) << setw(8) << setfill('0')
         << acc.getBalance() << endl; // prints 00200.00
    return 0;
}`,examples:[{label:"Normal: Encapsulated Deposit & Formatted Output",code:`#include <iostream>
#include <iomanip>
using namespace std;

class Wallet {
    double cash; // private by default in class
public:
    Wallet(double c) : cash(c) {}
    void add(double amt) { if (amt > 0) cash += amt; }
    double read() const { return cash; }
};

int main() {
    Wallet w(50.25);
    w.add(19.75);
    cout << fixed << setprecision(2) << w.read() << "\\n";
    return 0;
}`,expectedOutput:"70.00",whyItWorks:"`cash` is locked as `private`, so callers must go through `add()` (which rejects negative amounts) and read via `const` method `read()`, formatted to 2 decimal places by `fixed << setprecision(2)`."},{label:"Edge/Gotcha Trap: setw(n) Applies Only to the VERY NEXT Value",code:`#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    cout << setw(5) << setfill('*') << 7 << " " << 9 << "\\n";
    return 0;
}`,expectedOutput:"****7 9",whyItWorks:"`setfill('*')` stays sticky across prints, but `setw(5)` resets immediately after formatting `7` — so `9` prints with width 1 instead of `****9`!"},{label:"Practical Scenario: Resolving Name Shadowing with this-> and Casting void*",code:`#include <iostream>
using namespace std;

class Sensor {
    int id;
public:
    void setId(int id) { this->id = id; } // parameter shadows member 'id'
    int getId() const { return id; }
};

int main() {
    Sensor s;
    s.setId(42);
    void* raw = &s;
    cout << static_cast<Sensor*>(raw)->getId() << "\\n";
    return 0;
}`,expectedOutput:"42",whyItWorks:"Without `this->id = id`, writing `id = id` would only overwrite the local parameter; `this->id` writes into the object field in RAM, and `static_cast<Sensor*>(raw)->getId()` safely recovers the typed pointer from `void*`."}],symbolBreakdown:[{symbol:"private: / public: / protected:",meaning:"Controls who can touch members: class-only vs everyone vs class + subclasses."},{symbol:"this->",meaning:"Hidden pointer inside non-static methods holding the address of the calling object."},{symbol:"const (after method)",meaning:"Promises this method will not mutate the object, allowing calls on `const` objects."},{symbol:"setw / setprecision / setfill",meaning:"Stream manipulators from `<iomanip>` that format field width, decimals, and padding."}],rememberHook:"`struct` defaults to PUBLIC (open shelf); `class` defaults to PRIVATE (locked safe). Manipulator `setw(n)` applies to the VERY NEXT printed value only!",checkQuestion:"Why does `setw(5)` affect only the first printed value while `setfill` persists, and why can a `const` object call `getBalance() const` but not `deposit()`?"},{title:"Constructors, Copy Constructor (Deep Copy) & Destructor",subtopics:["Default & Parameterized Constructors","Copy Constructor (const Class&)","Shallow Copy vs Deep Copy Heap Bug","Rule of Three (~Destructor + Copy Ctor + operator=)","Reverse Destruction Order on Stack"],analogy:"Suppose Student A owns a locker (`new int`). The compiler's default copy constructor makes a SHALLOW copy—it just photocopies Student A's locker KEY for Student B. When Student A graduates (`~Student()` deletes the locker), Student B's key unlocks an empty/freed spot (dangling pointer + double delete crash!). A DEEP copy constructor rents Student B a brand-new locker and copies the number inside.",explanation:"Constructors initialize an object the instant its memory is created: a **Default Constructor** (`Box()`) takes zero required arguments, a **Parameterized Constructor** (`Box(int v)`) initializes from caller values, and a **Copy Constructor** (`Box(const Box& other)`) builds a new object as a clone of an existing one. Passing the parameter by value (`Box(Box other)`) is illegal because copying `other` to pass it in would try to call the copy constructor recursively forever—you MUST pass by `const` reference (`const Box&`). Whenever a class owns raw heap memory with `new`, the compiler-generated default copy only copies the pointer address (**Shallow Copy**), leaving two objects pointing to the same heap block so mutating one corrupts the other and `~Class()` double-frees it! Following the **Rule of Three** (writing a custom Destructor `~Class()`, Deep Copy Constructor, and Copy Assignment `operator=`) gives each object its own independent `new` allocation, and local stack objects run their destructors automatically in exact reverse creation order (`LIFO`).",snippet:`class IntBox {
    int* ptr;
public:
    IntBox(int val) { ptr = new int(val); }          // Parameterized ctor
    IntBox(const IntBox& other) {                    // Deep Copy ctor
        ptr = new int(*other.ptr);                   // Fresh heap int!
    }
    ~IntBox() { delete ptr; }                        // Destructor (~)
    int get() const { return *ptr; }
    void set(int v) { *ptr = v; }
};`,examples:[{label:"Normal: Deep Copy Keeps Original and Clone Independent",code:`#include <iostream>
using namespace std;

class Box {
    int* p;
public:
    Box(int v) : p(new int(v)) {}
    Box(const Box& o) : p(new int(*o.p)) {}
    ~Box() { delete p; }
    void set(int v) { *p = v; }
    int get() const { return *p; }
};

int main() {
    Box a(10);
    Box b = a;     // Invokes Deep Copy Constructor
    b.set(99);
    cout << a.get() << " " << b.get() << "\\n";
    return 0;
}`,expectedOutput:"10 99",whyItWorks:"`b` allocated its own separate heap `int` via `new int(*o.p)`, so changing `*b.p` to `99` leaves `a` untouched at `10`, and both destructors `delete` separate addresses safely."},{label:"Edge/Gotcha Trap: Shallow Copy Aliasing Bug (Same Heap Address)",code:`#include <iostream>
using namespace std;

class Shallow {
public:
    int* p;
    Shallow(int v) : p(new int(v)) {}
    // No custom copy ctor -> default copies raw pointer address!
};

int main() {
    Shallow a(10);
    Shallow b = a;
    *b.p = 77;
    cout << *a.p << " sameAddr=" << (a.p == b.p) << "\\n";
    delete a.p; // Deleting b.p too would double-free crash!
    return 0;
}`,expectedOutput:"77 sameAddr=1",whyItWorks:"Without a custom copy constructor, `b.p` receives the exact same memory address as `a.p` (`a.p == b.p` is `1`), so writing `*b.p = 77` silently overwrites `*a.p` and a destructor deleting both would cause undefined double-free behavior."},{label:"Practical Scenario: Stack Constructor & Reverse Destructor Order",code:`#include <iostream>
using namespace std;

struct Guard {
    int id;
    Guard(int i) : id(i) { cout << "Ctor " << id << "\\n"; }
    ~Guard() { cout << "Dtor " << id << "\\n"; }
};

int main() {
    Guard g1(1), g2(2);
    return 0;
}`,expectedOutput:`Ctor 1
Ctor 2
Dtor 2
Dtor 1`,whyItWorks:"Stack frames unwind in Last-In-First-Out order: `g1` is constructed before `g2`, so at `}` `g2` must be destroyed before `g1` in case `g2` depended on `g1`."}],symbolBreakdown:[{symbol:"ClassName(const ClassName& other)",meaning:"Copy constructor signature; MUST take `const` reference to avoid infinite recursion."},{symbol:"new / delete",meaning:"Allocates and frees heap memory (unlike C `malloc`/`free`, `new` calls constructors and `delete` calls destructors)."},{symbol:"~ClassName()",meaning:"Destructor; runs automatically in reverse creation order when an object leaves scope."}],rememberHook:"Shallow Copy = two pointers sharing ONE heap house. Deep Copy = buying a SECOND house and copying the furniture inside.",checkQuestion:"Why does `Box(Box other)` cause a compile error, and what happens if a class with `new` omits a deep copy constructor?"},{title:"static Members, friend Functions & inline Functions",subtopics:["static Data Members & Out-of-Class Definition","static Member Functions (No this Pointer)","friend Function & friend Class Rules","Asymmetric & Non-Inherited Friendship","inline Expansion & Compiler Refusal Cases"],analogy:"`static` data is like a whiteboard on the office wall—there is only ONE board shared by all 50 employees (`objects`), and you can read it using `Office::count` even before hiring anyone. `friend` is a VIP badge handed to an outside function or class by the class itself so it can inspect `private` files. `inline` is macro-like speed without macro bugs: pasting a 1-line function directly at the call site.",explanation:"A `static` data member belongs to the class itself rather than any individual object, so only ONE copy exists in static memory for the entire program; declaring `static int totalBoxes;` inside the class only announces it, and you MUST define it once outside with `int Box::totalBoxes = 0;` so the linker allocates storage. Because `static` member functions can be called via `Box::count()` without any object, they receive no `this` pointer and can touch only `static` members. A `friend` declaration lives inside the granting class and lets an external function or class read `private` and `protected` members without exposing them to the whole codebase—crucially, friendship is neither mutual (`friend class B` in `A` does not let `A` read `B`) nor inherited by subclasses. Marking a short function `inline` (or defining it directly inside the class body) asks the compiler to paste its instructions at each call site to eliminate call overhead while keeping type safety, though compilers ignore the hint when a function contains loops (`for`/`while`), recursion, `static` local variables, `switch`, or `goto`.",snippet:`class Box {
    int width;
    static int totalBoxes;          // Declaration inside class (1 shared copy)
public:
    Box(int w) : width(w) { totalBoxes++; }
    inline int doubled() const { return width * 2; } // Hint to paste body
    static int count() { return totalBoxes; }        // No 'this' pointer!
    friend void auditBox(const Box& b);              // Not a member, reads private
};
int Box::totalBoxes = 0;            // Mandatory single definition outside class

void auditBox(const Box& b) {
    cout << "Private width = " << b.width << "\\n";
}`,examples:[{label:"Normal: Shared static Counter Across Multiple Objects",code:`#include <iostream>
using namespace std;

class Ticket {
    static int issued;
public:
    Ticket() { issued++; }
    static int total() { return issued; }
};
int Ticket::issued = 0;

int main() {
    cout << Ticket::total() << " ";
    Ticket t1, t2, t3;
    cout << Ticket::total() << "\\n";
    return 0;
}`,expectedOutput:"0 3",whyItWorks:"`Ticket::total()` works even when zero objects exist (`0`), and all three instances increment the single shared `Ticket::issued` counter in static memory to `3`."},{label:"Edge/Gotcha Trap: friend Bridge Reading Private Fields of Two Classes",code:`#include <iostream>
using namespace std;

class VaultB; // Forward declaration needed!
class VaultA {
    int gold = 40;
    friend int combine(const VaultA&, const VaultB&);
};
class VaultB {
    int gold = 60;
    friend int combine(const VaultA&, const VaultB&);
};
int combine(const VaultA& a, const VaultB& b) { return a.gold + b.gold; }

int main() {
    VaultA a; VaultB b;
    cout << combine(a, b) << "\\n";
    return 0;
}`,expectedOutput:"100",whyItWorks:"Because `combine` is a free function declared `friend` by both `VaultA` and `VaultB` (with a forward declaration of `VaultB`), it reads `private` `gold` from both classes cleanly."},{label:"Practical Scenario: inline Helper vs Implicit Class-Body inline",code:`#include <iostream>
using namespace std;

class FastMath {
public:
    int square(int x) const { return x * x; } // Implicitly inline
};

inline int cube(int x) { return x * x * x; }

int main() {
    FastMath fm;
    cout << fm.square(4) << " " << cube(3) << "\\n";
    return 0;
}`,expectedOutput:"16 27",whyItWorks:"Short one-line bodies without loops or recursion can be expanded directly at the call site by the compiler, avoiding stack-frame call overhead while checking types (unlike `#define`)."}],symbolBreakdown:[{symbol:"static int totalBoxes;",meaning:"Shared class variable stored once in static memory, independent of object count."},{symbol:"Box::totalBoxes = 0;",meaning:"Scope resolution `::` allocates the one-and-only definition outside the class."},{symbol:"friend void fn(...);",meaning:"Grants an external function access to `private`/`protected` members; not symmetric or inherited."},{symbol:"inline",meaning:"Suggests replacing call overhead with body expansion; ignored if recursive or containing loops."}],rememberHook:"STATIC has NO `this` pointer. FRIEND is declared INSIDE the grantor, never inherited, never two-way unless both declare it.",checkQuestion:"Why can a `static` method NOT read an instance field like `width`, and why must `Box::totalBoxes = 0;` appear outside the class?"},{title:"UML Use Case & Class Diagrams (`<<include>>`/`<<extend>>` & Aggregation/Composition)",subtopics:["Use Case Actors & <<include>> vs <<extend>> Arrows","Class Box Visibility (+, -, #, ~, /attr, static)","Association & Multiplicity (1, 0..1, 1..*, 0..*)","Hollow Diamond Aggregation vs Filled Diamond Composition","Translating UML Ownership into C++ Members"],analogy:'Before pouring concrete, architects draw blueprints. A UML Use Case Diagram draws stick-figure Actors talking to oval features: `<<include>>` means "Login ALWAYS happens during Checkout", while `<<extend>>` means "Apply Coupon SOMETIMES happens if the user asks". A UML Class Diagram draws boxes (`Name / Attributes / Methods`) connected by diamonds: Hollow Diamond `◇` (Aggregation) is a Team and Players (if Team disbands, Players live on); Filled Diamond `◆` (Composition) is a House and Rooms (demolish House, Rooms vanish too).',explanation:"UML **Use Case Diagrams** model system features from a user's viewpoint: stick-figure Actors interact with oval Use Cases, where a dashed `<<include>>` arrow points FROM the Base use case TO the mandatory helper (`Checkout --<<include>>--> Auth`), whereas a dashed `<<extend>>` arrow points FROM the optional add-on BACK TO the Base use case (`Coupon --<<extend>>--> Checkout`) because the Base stays unaware of extensions. UML **Class Diagrams** show three-part boxes (Class Name, Attributes, Operations) annotated with `+` (`public`), `-` (`private`), `#` (`protected`), `~` (`package`), `/attr` (derived value), and underlined text (`static`). Multiplicity labels (`1`, `0..1`, `1..*`, `0..*`) specify how many linked instances exist at each end. Finally, lifetime ownership maps directly to C++ design: **Aggregation** (hollow diamond `◇` on the whole) holds borrowed pointers/references (`Player*`) so parts outlive the container, whereas **Composition** (filled diamond `◆` on the whole) owns parts directly by value (`Room bedroom;`) so destroying the whole automatically destroys every part.",snippet:`// C++ mirror of Composition vs Aggregation
class Room { public: int sqFt; };
class Player { public: int jersey; };

class House {                   // COMPOSITION (Filled Diamond): Room dies with House
    Room bedroom;               // Owned directly by value (same lifetime)
};

class Team {                    // AGGREGATION (Hollow Diamond): Player outlives Team
    Player* captain;            // Borrowed pointer (created/destroyed elsewhere)
public:
    Team(Player* p) : captain(p) {}
};`,examples:[{label:"Normal: Composition (◆) Destroys Part Automatically with Whole",code:`#include <iostream>
using namespace std;

struct Engine {
    ~Engine() { cout << "Engine destroyed\\n"; }
};
struct Car {
    Engine eng; // Composition: owned directly by value
    ~Car() { cout << "Car destroyed\\n"; }
};

int main() {
    Car c;
    return 0;
}`,expectedOutput:`Car destroyed
Engine destroyed`,whyItWorks:"Because `Engine` is a value member inside `Car`, `~Car()` runs first and then C++ automatically destroys `eng`, enforcing Composition's shared-death lifecycle."},{label:"Edge/Gotcha Trap: Aggregation (◇) Lets Part Outlive the Container",code:`#include <iostream>
using namespace std;

struct Player {
    int num;
    Player(int n) : num(n) {}
    ~Player() { cout << "Player " << num << " destroyed\\n"; }
};
struct Team {
    Player* cap; // Aggregation: borrowed pointer, Team does NOT delete it
    Team(Player* p) : cap(p) {}
    ~Team() { cout << "Team disbanded\\n"; }
};

int main() {
    Player star(10);
    { Team t(&star); } // Team ends here, Player survives!
    cout << "Star still active: " << star.num << "\\n";
    return 0;
}`,expectedOutput:`Team disbanded
Star still active: 10
Player 10 destroyed`,whyItWorks:"`Team` holds a non-owning pointer `Player* cap` (hollow diamond Aggregation), so when `t` leaves the inner scope, `star` remains alive and usable."},{label:"Practical Scenario: Mapping UML +, -, # and /derived to C++ Class",code:`#include <iostream>
using namespace std;

class Order {
private:              // UML '-'
    double price = 100.0;
protected:            // UML '#'
    double taxRate = 0.18;
public:               // UML '+'
    static int count; // UML underlined static
    double getTotal() const { return price * (1.0 + taxRate); } // UML '/total'
};
int Order::count = 1;

int main() {
    Order o;
    cout << o.getTotal() << " orders=" << Order::count << "\\n";
    return 0;
}`,expectedOutput:"118 orders=1",whyItWorks:"Every UML Class Diagram symbol maps cleanly to C++: `-` is `private`, `#` is `protected`, `+` is `public`, underlined attributes are `static`, and `/derived` fields compute on demand."}],symbolBreakdown:[{symbol:"+ / - / #",meaning:"UML Class Diagram visibility: `+` public, `-` private, `#` protected."},{symbol:"`<<include>>` vs `<<extend>>`",meaning:"Include = mandatory helper (arrow Base `->` Sub); Extend = optional add-on (arrow Ext `->` Base)."},{symbol:"Hollow ◇ vs Filled ◆",meaning:"Aggregation (`◇` = weak has-a, independent life) vs Composition (`◆` = strong owns-a, shared death)."},{symbol:"1, 0..1, 1..*, 0..*",meaning:"Multiplicity rules telling how many instances link at each end of an association."}],rememberHook:'Composition = Filled Heart/Diamond `◆` ("C" = Crushed together when deleted). Aggregation = Hollow `◇` ("A" = Apart/Alive independently).',checkQuestion:"Which way does the dashed arrow point in `<<extend>>` vs `<<include>>`, and how do you code Aggregation vs Composition in C++?"}],memoryHooks:[{question:"In `Base <--<<extend>>-- Bonus`, why does the dashed arrow point FROM Bonus TO Base?",answer:"Because `Base` works fine without knowing `Bonus` exists; `Bonus` hooks onto an Extension Point inside `Base`, whereas `Base --<<include>>--> Auth` actively depends on `Auth` every time."},{question:"What happens if you declare a copy constructor as `Box(Box other)` without `&`?",answer:"Compile error! Passing `other` by value requires calling the copy constructor to make `other`, causing infinite recursion."},{question:"Which functions will the compiler REFUSE to `inline` even if marked `inline`?",answer:"Functions containing loops (`for`/`while`), `static` local variables, recursion, `switch`, or `goto`."},{question:"Where must a `static` data member of a class be defined/initialized?",answer:"Outside the class using scope resolution (`int MyClass::count = 0;`)—unless it is `const` integral—so linker sees exactly one storage slot."}],predictBeforeRun:{prompt:"Look at `Shallow` copying `a` into `b` without a custom copy constructor, then calling `b.set(99)`: what does `a.get()` print?",brokenCode:`#include <iostream>
using namespace std;

class Shallow {
    int* p;
public:
    Shallow(int v) { p = new int(v); }
    void set(int v) { *p = v; }
    int get() const { return *p; }
};

int main() {
    Shallow a(10);
    Shallow b = a; // Default memberwise copy!
    b.set(99);
    cout << a.get() << endl;
    return 0;
}`,fixedCode:`#include <iostream>
using namespace std;

class Deep {
    int* p;
public:
    Deep(int v) { p = new int(v); }
    Deep(const Deep& other) { p = new int(*other.p); }
    ~Deep() { delete p; }
    void set(int v) { *p = v; }
    int get() const { return *p; }
};`,options:["10 — because `a` and `b` are two separate objects","99 — because the default copy constructor copied the pointer address, so both point to the same heap int","Compile error — default copy constructors cannot copy pointers","0 — because `b` resets `a` upon construction"],correctIndex:1,explanation:"The compiler-generated copy constructor performs a shallow (memberwise) copy: `b.p = a.p`. Changing `*b.p` to `99` mutates the single shared heap `int`, so `a.get()` prints `99` (and adding `~Shallow() { delete p; }` would double-free!)."},visualizerSteps:[{step:1,line:14,caption:"`Shallow a(10)` allocates one `int` on the Heap at `0x900` and stores `0x900` in `a.p`.",codeExcerpt:"Shallow a(10);",cells:[{id:"v-ap",name:"a.p",type:"int*",value:"0x900",address:"0x100",region:"stack",pointsTo:"v-heap1",note:"Owner A"},{id:"v-heap1",name:"*heap_A",type:"int",value:"10",address:"0x900",region:"heap",note:"Allocated by a"}]},{step:2,line:15,caption:"Shallow `Shallow b = a` copies ONLY the pointer `0x900`—dangerous aliasing!",codeExcerpt:"Shallow b = a;",cells:[{id:"v-ap",name:"a.p",type:"int*",value:"0x900",address:"0x100",region:"stack",pointsTo:"v-heap1"},{id:"v-bp",name:"b.p",type:"int*",value:"0x900",address:"0x108",region:"stack",pointsTo:"v-heap1",note:"SAME address!"},{id:"v-heap1",name:"*heap_shared",type:"int",value:"10",address:"0x900",region:"heap",note:"Shared by a and b"}],abiNote:"Adding a destructor here causes Double Free when both a and b call delete 0x900."},{step:3,line:7,caption:"With Deep Copy `Deep(const Deep& other)`, `b.p` gets a brand-new Heap block `0x940` initialized to `10`.",codeExcerpt:"Deep(const Deep& other) { p = new int(*other.p); }",cells:[{id:"v-ap",name:"a.p",type:"int*",value:"0x900",address:"0x100",region:"stack",pointsTo:"v-heap1"},{id:"v-bp",name:"b.p",type:"int*",value:"0x940",address:"0x108",region:"stack",pointsTo:"v-heap2",note:"Independent heap block"},{id:"v-heap1",name:"*heap_A",type:"int",value:"10",address:"0x900",region:"heap"},{id:"v-heap2",name:"*heap_B",type:"int",value:"10",address:"0x940",region:"heap",note:"Safe to modify & delete"}]}],parsons:{prompt:"Order the lines to define a safe `Counter` class with a shared `static` count, a `friend` inspector, and an out-of-class static definition.",lines:["class Widget {","    int id;","    static int total;","public:","    Widget(int i) : id(i) { total++; }","    static int getTotal() { return total; }","    friend void inspect(const Widget& w);","};","int Widget::total = 0;"],correctOrder:[0,1,2,3,4,5,6,7,8],hint:"Inside `class Widget`, declare `static int total;` under private, add constructor/static getter/`friend` under `public:`, close with `};`, then define `int Widget::total = 0;` outside."},challenge:{title:"Deep-Copy Buffer & Shared Instance Counter",prompt:"Implement a `Buffer` class in Classic C++:\n- Private members: `int* data; int size;` and `static int liveCount;`\n- Parameterized constructor `Buffer(int n, int fill)`: allocates `new int[n]`, fills with `fill`, increments `liveCount`.\n- Deep Copy constructor `Buffer(const Buffer& other)`: allocates a fresh `new int[other.size]`, copies every element, increments `liveCount`.\n- Destructor `~Buffer()`: `delete[] data;` and decrements `liveCount`.\n- Method `void setAt(int idx, int val)` and `int getAt(int idx) const`, plus `static int active() { return liveCount; }`.\n- Friend function `int sumBuffer(const Buffer& b)` returning the sum of elements.\n\nIn `main()`, read `n`, `fill`, `idx`, `newVal`. Create `Buffer a(n, fill)`, copy `Buffer b = a` inside an inner `{ ... }` block, call `b.setAt(idx, newVal)`, print `b.getAt(idx)` `a.getAt(idx)` `sumBuffer(b)` `Buffer::active()` while inside the block, then after `b` goes out of scope print `Buffer::active()` again.",starterFiles:{"main.cpp":`#include <iostream>
using namespace std;

class Buffer {
    int* data;
    int size;
    static int liveCount;
public:
    // TODO: Constructor, Deep Copy Constructor, Destructor, setAt, getAt, active()
    // TODO: friend int sumBuffer(const Buffer& b);
};

// TODO: Define Buffer::liveCount = 0 and sumBuffer

int main() {
    int n, fill, idx, newVal;
    if (!(cin >> n >> fill >> idx >> newVal)) return 0;

    Buffer a(n, fill);
    {
        Buffer b = a;
        b.setAt(idx, newVal);
        cout << b.getAt(idx) << " " << a.getAt(idx) << " "
             << sumBuffer(b) << " " << Buffer::active() << "\\n";
    }
    cout << Buffer::active() << "\\n";
    return 0;
}
`},solutionCode:`#include <iostream>
using namespace std;

class Buffer {
    int* data;
    int size;
    static int liveCount;
public:
    Buffer(int n, int fill) {
        size = n;
        data = new int[size];
        for (int i = 0; i < size; i++) data[i] = fill;
        liveCount++;
    }
    Buffer(const Buffer& other) {
        size = other.size;
        data = new int[size];
        for (int i = 0; i < size; i++) data[i] = other.data[i];
        liveCount++;
    }
    ~Buffer() {
        delete[] data;
        liveCount--;
    }
    void setAt(int idx, int val) {
        if (idx >= 0 && idx < size) data[idx] = val;
    }
    int getAt(int idx) const {
        if (idx >= 0 && idx < size) return data[idx];
        return 0;
    }
    static int active() { return liveCount; }
    friend int sumBuffer(const Buffer& b);
};

int Buffer::liveCount = 0;

int sumBuffer(const Buffer& b) {
    int s = 0;
    for (int i = 0; i < b.size; i++) s += b.data[i];
    return s;
}

int main() {
    int n, fill, idx, newVal;
    if (!(cin >> n >> fill >> idx >> newVal)) return 0;

    Buffer a(n, fill);
    {
        Buffer b = a;
        b.setAt(idx, newVal);
        cout << b.getAt(idx) << " " << a.getAt(idx) << " "
             << sumBuffer(b) << " " << Buffer::active() << "\\n";
    }
    cout << Buffer::active() << "\\n";
    return 0;
}
`,testCases:[{id:"tc-9-1",tier:"basic",label:"Deep copy isolates a and updates liveCount",stdin:"4 10 2 99",expectedStdout:`99 10 129 2
1
`},{id:"tc-9-2",tier:"edge",label:"Single element overwrite",stdin:"1 5 0 -3",expectedStdout:`-3 5 -3 2
1
`},{id:"tc-9-3",tier:"stress",label:"Larger array deep copy check",stdin:"6 100 5 250",expectedStdout:`250 100 750 2
1
`,isHidden:!0}],localSanitizerCommand:"clang++ -Wall -Wextra -std=c++17 -fsanitize=address main.cpp -o app && ./app",bugTag:"object-lifetime"},auditAi:{title:"Spot Two Classic Copy & Static Bugs",context:"An AI generated this `Ticket` class with a shallow pointer bug and an invalid `static` member definition.",lines:["class Ticket {","    int* seat;","    static int issued = 0;","public:","    Ticket(int s) { seat = new int(s); issued++; }","    Ticket(Ticket other) { seat = other.seat; issued++; }","    ~Ticket() { delete seat; }","};"],acceptedLines:[2,5],explanation:"Line 3 fails to compile because a non-const `static` data member cannot be initialized inside the class (it needs `int Ticket::issued = 0;` outside). Line 6 has two fatal bugs: taking `Ticket other` by value causes infinite copy recursion, and `seat = other.seat` shallow-copies the pointer causing double-free in `~Ticket()`.",fixSnippet:`static int issued;
// ... inside class:
Ticket(const Ticket& other) { seat = new int(*other.seat); issued++; }
// ... outside class:
int Ticket::issued = 0;`,bugTag:"object-lifetime"},feynman:{question:"In 3–4 plain sentences, explain the difference between a Shallow Copy and a Deep Copy, and contrast UML Aggregation (`◇`) vs Composition (`◆`).",rubricKeywords:["pointer","heap","copy constructor","lifetime"],sampleChecklist:["Explained that shallow copy copies pointer addresses so two objects share & double-free the same heap memory.","Explained that deep copy allocates independent memory and copies the underlying data.","Contrasted Aggregation (hollow diamond: child outlives parent) vs Composition (filled diamond: child dies with parent)."]},drawers:{oaPatterns:["OOP Classic Coding Questions: Deep Copy Constructor + Rule of Three, `static` object counter, and `friend` function swapping or summing private members of two classes.","Manipulator quiz favorite: `setw(n)` only formats the very next insertion, whereas `setprecision(n)` and `setfill(c)` stay sticky until changed."],underTheHood:["Under the hood, `obj.method(x)` compiles to `Class_method(&obj, x)`—the hidden first parameter IS `this`! That is why `static` methods, which receive no `&obj`, have no `this` pointer.","Every `static` data member lives once in the `.bss`/`.data` global segment, not inside `sizeof(Object)`."]}},{id:"ch-10",chapterNumber:10,trackId:3,title:"Function/Operator Overloading & UML Interaction Diagrams",subtitle:"Compile-Time Polymorphism, Unary/Binary Operators, Friend Rules & Sequence/Collaboration UML",mentalModel:"Compile-time polymorphism means ONE name, MANY forms picked by the compiler BEFORE the program ever runs: overloaded functions choose by parameter list, overloaded operators let `+` or `-` work on your own classes like `Complex` or `Matrix`, and UML Sequence/Collaboration Diagrams trace which object sends which message and in what order.",keyTakeaways:["Function Overloading lets multiple functions share one name if they differ in number OR types of parameters—differing ONLY in return type causes a compile error!","Overload ambiguity trap: `void f(int x)` vs `void f(int x, int y = 0)` (or `A()` + `A(int x = 0)`) looks valid to write, then fails to compile when called as `f(5)` or `A obj;` because BOTH overloads match.","Operator Overloading syntax: `ReturnType operator@(params)`. Unary member takes `0` args (`c.operator-()`), binary member takes `1` arg (`a.operator+(b)` where `this` is left operand). As a `friend`, unary takes `1` arg and binary takes `2` args.","NEVER overloadable in C++ (5 sacred operators): `::` (scope), `.` (member), `.*` (member pointer), `?:` (ternary), `sizeof` (plus `typeid`). Member-ONLY (cannot be `friend`): `=`, `()`, `[]`, `->`. Precedence and arity NEVER change.","UML Sequence Diagrams show time flowing top-to-bottom along dashed Lifelines (`x : ClassA`) with solid synchronous arrows, open/lined async arrows, dashed reply arrows, `<<create>>`, and `X` destruction. Collaboration (Communication) Diagrams show the same messages numbered (`1:`, `1.1:`) around structural links."],conceptSteps:[{title:"Function & Constructor Overloading (Plus Default Argument Trap)",subtopics:["Function Signature = Name + Param Types","Why Return Type Cannot Disambiguate","3-Step Overload Resolution (Exact, Promotion, Conversion)","Constructor Overloading","Default Argument Ambiguity Trap"],analogy:'Think of a restaurant host hearing `"Table for 2"` vs `"Table for 2, VIP"`: same verb (`book`), different arguments (`int` vs `int, string`). The host knows immediately which form you mean. Return type is like the color of the receipt printed afterward—the host cannot tell which function to run just from what receipt you want back!',explanation:"**Function Overloading** lets multiple functions share the same name as long as their parameter lists differ in parameter count, parameter types, or parameter order. Notice that return type is NOT part of a function's overload signature because callers are allowed to ignore return values (`calc(5);`), so differing ONLY by return type fails to compile. When you call an overloaded function, the C++ compiler climbs a strict three-tier resolution ladder: first an **Exact Match** (including trivial `T` to `const T&`), next **Integral/Floating Promotion** (`char`/`short`/`bool` to `int`, `float` to `double`), and finally **Standard Conversion** (`int` to `double`). Watch out for the classic **Default Argument Ambiguity Trap**: pairing `void f(int x)` with `void f(int x, int y = 0)`—or pairing `SafeCtor()` with `SafeCtor(int v = 0)`—compiles cleanly until you write `f(5)` or `SafeCtor a;`, at which point BOTH overloads match equally and trigger an ambiguity error!",snippet:`class Area {
public:
    double calc(int side) { return side * side; }             // Square
    double calc(int l, int w) { return l * w; }               // Rectangle
    double calc(double radius) { return 3.14 * radius * radius; } // Circle
    // int calc(int side); // ERROR: differing ONLY by return type is illegal!
};

class SafeCtor {
    int x;
public:
    SafeCtor() : x(0) {}            // Don't ALSO give the 1-arg ctor a default!
    SafeCtor(int v) : x(v) {}       // If written SafeCtor(int v = 0), SafeCtor a; is AMBIGUOUS!
};`,examples:[{label:"Normal: Overloading calc() by Parameter Count and Type",code:`#include <iostream>
using namespace std;

class Area {
public:
    int calc(int s) { return s * s; }
    int calc(int l, int w) { return l * w; }
    double calc(double r) { return 3.14 * r * r; }
};

int main() {
    Area a;
    cout << a.calc(5) << " " << a.calc(4, 6) << " " << a.calc(2.0) << "\\n";
    return 0;
}`,expectedOutput:"25 24 12.56",whyItWorks:"The compiler selects `calc(int)` for `5`, `calc(int, int)` for `(4, 6)`, and `calc(double)` for `2.0` at compile time (**Static Polymorphism**)."},{label:"Edge/Gotcha Trap: char Promotes to int Before double Conversion",code:`#include <iostream>
using namespace std;

void inspect(int x) { cout << "int:" << x << "\\n"; }
void inspect(double x) { cout << "double:" << x << "\\n"; }

int main() {
    inspect('A');   // Integral promotion ('A' -> int 65) beats double conversion!
    inspect(3.5f);  // Floating promotion (float -> double) beats int conversion!
    return 0;
}`,expectedOutput:`int:65
double:3.5`,whyItWorks:"Under C++ overload resolution, Promotion (`char` `->` `int`, `float` `->` `double`) ranks strictly higher than Standard Conversion (`char` `->` `double`, `float` `->` `int`)."},{label:"Practical Scenario: Avoiding Default-Arg Constructor Ambiguity",code:`#include <iostream>
using namespace std;

class Timer {
    int sec;
public:
    explicit Timer(int s = 0) : sec(s) {} // Single defaulted ctor handles 0 or 1 arg!
    int get() const { return sec; }
};

int main() {
    Timer t0;
    Timer t1(45);
    cout << t0.get() << " " << t1.get() << "\\n";
    return 0;
}`,expectedOutput:"0 45",whyItWorks:"Instead of writing BOTH `Timer()` and `Timer(int s = 0)` (which causes ambiguity on `Timer t0;`), one constructor with default `s = 0` cleanly supports both calls."}],symbolBreakdown:[{symbol:"calc(int) vs calc(double)",meaning:"Valid overload: same name, distinct parameter types."},{symbol:"Exact > Promotion > Conversion",meaning:"C++ overload resolution ladder (e.g. `char` promotes to `int` before converting to `double`)."},{symbol:"A() + A(int = 0)",meaning:"Ambiguous constructor pair: calling `A obj;` matches both 0-arg and defaulted 1-arg!"}],rememberHook:"Signature = Name + Parameter List ONLY. Return type NEVER disambiguates overloads!",checkQuestion:"Why does `void f(int)` plus `void f(int, int = 0)` compile as declarations yet fail when you call `f(5)`, and how does `char` resolve between `int` and `double` overloads?"},{title:"Unary & Binary Operator Overloading (Member vs Friend)",subtopics:["Member vs Friend Operand Count","Unary (-c) & Binary (a + b) Syntax","Prefix (++c) vs Postfix (c++ Dummy int)","Why 5 + obj Requires friend","const Correctness & Chained Temporaries"],analogy:"`a + b` looks like math, but for a custom `Complex` class the compiler literally translates it into a function call: `a.operator+(b)` (if member) or `operator+(a, b)` (if `friend`). Why do we need `friend` at all? Because `5 + obj` has `5` (an `int`, not a class!) on the left, so `5.operator+(obj)` cannot exist!",explanation:"Operator overloading gives built-in operators like `+`, `-`, `++`, or `<<` custom meaning on user-defined classes by writing functions named `operator@`. When overloaded as a **member function**, the calling object `*this` secretly acts as the left-hand operand: a unary member operator takes `0` explicit parameters (`c.operator-()`), while a binary member operator takes `1` parameter (`a.operator+(b)`). When overloaded as a **`friend` free function**, there is no hidden `this` pointer, so unary takes `1` parameter and binary takes `2` parameters—which is mandatory whenever the left operand is a primitive or external stream like `3 * obj` or `cout << obj`! To distinguish Prefix (`++c`) from Postfix (`c++`), C++ gives postfix a dummy unnamed `int` parameter (`operator++(int)`): prefix increments in place and returns `Complex&` (`*this`) so `++(++c)` chains cleanly, while postfix saves a copy `old`, increments `*this`, and returns the pre-increment `old` by value. Marking binary `operator+` as `const` and taking `const Complex& rhs` allows chaining like `(a + b) + c` on temporary values.",snippet:`class Complex {
    int re, im;
public:
    Complex(int r = 0, int i = 0) : re(r), im(i) {}
    Complex operator-() const { return Complex(-re, -im); }             // Unary: -c
    Complex operator+(const Complex& rhs) const {                         // Binary member
        return Complex(re + rhs.re, im + rhs.im);
    }
    Complex& operator++() { ++re; ++im; return *this; }                   // Prefix ++c
    Complex operator++(int) { Complex old = *this; re++; im++; return old; } // Postfix c++
    friend Complex operator*(int k, const Complex& c);                    // Needs friend: int on LEFT!
};
Complex operator*(int k, const Complex& c) {
    return Complex(k * c.re, k * c.im);
}`,examples:[{label:"Normal: Binary + and Friend Scalar Multiplication",code:`#include <iostream>
using namespace std;

class Vec2 {
    int x, y;
public:
    Vec2(int a = 0, int b = 0) : x(a), y(b) {}
    Vec2 operator+(const Vec2& r) const { return Vec2(x + r.x, y + r.y); }
    friend Vec2 operator*(int k, const Vec2& v);
    void show() const { cout << "(" << x << "," << y << ")\\n"; }
};
Vec2 operator*(int k, const Vec2& v) { return Vec2(k * v.x, k * v.y); }

int main() {
    Vec2 a(1, 2), b(3, 4);
    Vec2 res = 2 * (a + b);
    res.show();
    return 0;
}`,expectedOutput:"(8,12)",whyItWorks:"`a + b` runs `a.operator+(b)` producing temporary `Vec2(4, 6)`, and `2 * (a + b)` calls `friend operator*(2, temp)` because `2` on the left is an `int`, not a `Vec2`."},{label:"Edge/Gotcha Trap: Prefix ++c vs Postfix c++ Return Values",code:`#include <iostream>
using namespace std;

class Counter {
    int n;
public:
    Counter(int v = 0) : n(v) {}
    Counter& operator++() { ++n; return *this; }
    Counter operator++(int) { Counter old = *this; n++; return old; }
    int val() const { return n; }
};

int main() {
    Counter c(5);
    Counter post = c++; // post gets 5, c becomes 6
    Counter pre  = ++c; // c becomes 7, pre gets 7
    cout << post.val() << " " << pre.val() << " " << c.val() << "\\n";
    return 0;
}`,expectedOutput:"5 7 7",whyItWorks:"`c++` invokes `operator++(int)` (returning the saved snapshot `5` before incrementing `c` to `6`), while `++c` invokes `operator++()` (incrementing `c` to `7` first, then returning `*this`)."},{label:"Practical Scenario: Overloading Stream Insertion << as friend",code:`#include <iostream>
using namespace std;

class Point {
    int x, y;
public:
    Point(int a, int b) : x(a), y(b) {}
    friend ostream& operator<<(ostream& out, const Point& p);
};
ostream& operator<<(ostream& out, const Point& p) {
    return out << "[" << p.x << ", " << p.y << "]";
}

int main() {
    Point p(10, 20);
    cout << "P=" << p << "\\n";
    return 0;
}`,expectedOutput:"P=[10, 20]",whyItWorks:'`cout` (`ostream&`) sits on the left of `<<`, so `operator<<` MUST be a non-member `friend` returning `ostream&` to support chaining `cout << "P=" << p << "\\n"`.'}],symbolBreakdown:[{symbol:"`operator@()`",meaning:"Unary member operator (`0` args: `*this` is the single operand, e.g., `-obj`)."},{symbol:"`operator@(rhs)`",meaning:"Binary member operator (`1` arg: `*this` is LHS, `rhs` is RHS, e.g., `a + b`)."},{symbol:"`operator++(int)`",meaning:"Dummy `int` parameter marks POSTFIX `obj++`, returning the pre-increment snapshot."},{symbol:"`friend operator*(int, obj)`",meaning:"Allows non-class LHS like `3 * obj` because LHS does not need to be `*this`."}],rememberHook:"Member binary = 1 arg (`this` + `rhs`). Friend binary = 2 args (`lhs`, `rhs`). Postfix `++(int)` takes a dummy `int`!",checkQuestion:"Why must `operator<<(ostream&, const T&)` and `3 * obj` be `friend`/non-member functions rather than member functions of `T`?"},{title:"Rules, Non-Overloadable & Member-Only Operators",subtopics:["5 Non-Overloadable Operators (:: . .* ?: sizeof)","4 Member-Only Operators (= () [] ->)","Fixed Precedence, Associativity & Arity","Cannot Invent New Operator Symbols","Safe Bounds-Checked operator[]"],analogy:"C++ gives you paint for almost every operator, EXCEPT 5 structural bolts of the language (`:: . .* ?: sizeof`)—if you could redefine `sizeof` or `.`, the compiler wouldn't even know how to read memory or call methods!",explanation:"Three structural rules govern every operator overload in C++. First, five classic operators are **never overloadable**: `::` (scope resolution), `.` (member dot access), `.*` (pointer-to-member), `?:` (ternary conditional), and `sizeof` (along with `typeid`), because the language itself relies on their fixed compile-time behavior. Second, four operators are **member-only** (must be non-static member functions and can NEVER be `friend` free functions): `=` (assignment), `()` (function call), `[]` (array subscript), and `->` (pointer arrow)—forcing them to be members guarantees their left-hand operand is always a real object of your class. Third, overloading can NEVER change an operator's built-in **precedence**, **associativity**, or **arity** (unary stays unary, binary stays binary, and `a + b * c` always runs `*` before `+`), nor can you invent brand-new symbols like `**` or `@`.",snippet:`// 1) CANNOT overload:  ::   .   .*   ?:   sizeof
// 2) MUST be MEMBER (never friend):  =   ()   []   ->
// 3) Precedence is fixed: in a + b * c, '*' ALWAYS runs before '+'!

class SafeArr {
    int data[5];
public:
    SafeArr() { for (int i = 0; i < 5; i++) data[i] = 0; }
    int& operator[](int idx) { return data[idx]; } // Must be a member!
};`,examples:[{label:"Normal: Member-Only operator[] Returning int& for Read and Write",code:`#include <iostream>
using namespace std;

class SafeArr {
    int data[4]{};
public:
    int& operator[](int i) { return data[(i >= 0 && i < 4) ? i : 0]; }
};

int main() {
    SafeArr a;
    a[2] = 55;     // Calls operator[](2) on LHS because it returns int&!
    cout << a[2] << " " << a[99] << "\\n";
    return 0;
}`,expectedOutput:"55 0",whyItWorks:"Returning a reference `int&` lets `a[2] = 55` modify `data[2]` directly, while clamping out-of-range `99` safely reads `data[0]`."},{label:"Edge/Gotcha Trap: Precedence Never Changes Even for Overloaded Operators",code:`#include <iostream>
using namespace std;

struct Num {
    int v;
    Num(int x) : v(x) {}
    Num operator+(const Num& r) const { return Num(v + r.v); }
    Num operator*(const Num& r) const { return Num(v * r.v); }
};

int main() {
    Num a(2), b(3), c(4);
    cout << (a + b * c).v << "\\n"; // Still 2 + (3 * 4) = 14, NOT (2+3)*4 = 20!
    return 0;
}`,expectedOutput:"14",whyItWorks:"Overloading `*` and `+` swaps in custom functions, yet C++ keeps standard precedence (`*` binds tighter than `+`), so `b * c` runs first."},{label:"Practical Scenario: Member-Only Functor operator() & Smart Arrow ->",code:`#include <iostream>
using namespace std;

struct Payload { int code = 200; };

struct Wrapper {
    Payload p;
    Payload* operator->() { return &p; }          // Must be member!
    int operator()(int offset) const { return p.code + offset; } // Functor ()
};

int main() {
    Wrapper w;
    cout << w->code << " " << w(4) << "\\n";
    return 0;
}`,expectedOutput:"200 204",whyItWorks:"`w->code` expands to `(w.operator->())->code` (`200`), and `w(4)` invokes `operator()(4)` (`204`); both `->` and `()` are strictly member-only operators."}],symbolBreakdown:[{symbol:"`:: . .* ?: sizeof`",meaning:"The 5 classic non-overloadable operators in C++."},{symbol:"`= () [] ->`",meaning:"The 4 operators that MUST be member functions (never `friend`/free functions)."}],rememberHook:"5 Untouchables: `:: . .* ?: sizeof`. 4 Member-Only: `= () [] ->` (Assignment, Call, Subscript, Arrow).",checkQuestion:"Why does `a[2] = 55` require `operator[]` to return `int&` rather than `int`, and which 4 operators cannot be `friend` functions?"},{title:"UML Sequence & Collaboration (Communication) Diagrams",subtopics:["Lifelines & Activation Bars","Synchronous vs Asynchronous Arrows","Dashed Reply, Self-Message & <<create>> / X Destruction","Found & Lost Messages","Collaboration Diagram Hierarchical Numbering (1:, 1.1:)"],analogy:"Sequence Diagrams are like a movie script printed vertically—actors stand in columns at the top and messages bounce left-to-right as time ticks DOWNWARD. Collaboration Diagrams are the exact same conversation drawn as a floor map—objects sit wherever they fit and each arrow wears a step number (`1:`, `1.1:`, `2:`) so you know who spoke when.",explanation:"Both **Sequence Diagrams** and **Collaboration (Communication) Diagrams** are UML interaction diagrams capturing the exact same runtime message flow from two angles. In a Sequence Diagram, each participant sits at the top as an underlined box (`objName : ClassName`) above a vertical dashed **Lifeline**, with time progressing top-to-bottom; narrow vertical **Activation bars** show when an object is actively executing a method. A **Synchronous Call** uses a solid line with a filled triangle arrowhead (the caller waits until a dashed open-arrow **Reply** returns), whereas an **Asynchronous Signal** uses an open lined arrowhead (fire-and-forget). A **Self-message** loops back onto the same lifeline, `<<create>>` spawns a lifeline partway down, an `X` at the bottom of a lifeline marks object destruction (`~Destructor`), a **Found message** starts from a filled circle (unknown sender), and a **Lost message** ends at a filled circle (unhandled target). A Collaboration Diagram drops the vertical time axis, draws structural **Links** between objects, and numbers every arrow hierarchically (`1:`, `1.1:`, `1.2:`, `2:`) to preserve call nesting and order.",snippet:`// C++ trace matching Sequence: User --1:login()--> Auth --1.1:check()--> DB
// Sequence Diagram checklist:
//  - Top boxes: objectName : ClassName (underlined)
//  - Vertical dashed lifeline + thin activation rectangle
//  - Solid filled arrow ----->  : Synchronous call (waits for reply)
//  - Lined/open arrow  ------>  : Asynchronous signal (fire-and-forget)
//  - Dashed arrow      <- - - - : Reply / return value
//  - Lifeline ends with X       : Object destroyed (~Destructor)`,examples:[{label:"Normal: Tracing Nested Sync Calls (1: -> 1.1: -> Reply)",code:`#include <iostream>
using namespace std;

struct DB { bool check() { cout << "1.1:DB::check\\n"; return true; } };
struct Auth {
    DB db;
    bool login() {
        cout << "1:Auth::login\\n";
        bool ok = db.check();
        cout << "<-- reply to User: " << ok << "\\n";
        return ok;
    }
};

int main() {
    Auth auth;
    auth.login();
    return 0;
}`,expectedOutput:`1:Auth::login
1.1:DB::check
<-- reply to User: 1`,whyItWorks:"`User` remains blocked on its activation bar during `1:login()` while `Auth` synchronously waits for `1.1:check()` to return before sending the dashed reply back."},{label:"Edge/Gotcha Trap: Dynamic <<create>> and X Destruction on Heap Object",code:`#include <iostream>
using namespace std;

struct Session {
    Session()  { cout << "<<create>> Session\\n"; }
    ~Session() { cout << "X destroy Session\\n"; }
};

int main() {
    cout << "Before create\\n";
    Session* s = new Session(); // Lifeline starts lower on diagram!
    delete s;                   // Lifeline terminates with X!
    return 0;
}`,expectedOutput:`Before create
<<create>> Session
X destroy Session`,whyItWorks:"Unlike objects present at the top of a Sequence Diagram, `new Session()` places its lifeline box lower down at the `<<create>>` arrow and ends it early with an `X` at `delete s`."},{label:"Practical Scenario: Collaboration Hierarchical Labels (1:, 1.1:, 2:)",code:`#include <iostream>
using namespace std;

void step1_1() { cout << "1.1: validateCard()\\n"; }
void step1()   { cout << "1: pay()\\n"; step1_1(); }
void step2()   { cout << "2: printReceipt()\\n"; }

int main() {
    step1(); // Nested sub-call is 1.1
    step2(); // Next top-level peer call is 2
    return 0;
}`,expectedOutput:`1: pay()
1.1: validateCard()
2: printReceipt()`,whyItWorks:"Collaboration Diagrams preserve nesting via dot-notation (`1.1:` runs inside `1:` before `2:` starts), making Sequence and Collaboration diagrams 1-to-1 equivalents."}],symbolBreakdown:[{symbol:"`Solid filled arrow ----->`",meaning:"Synchronous message: caller blocks on its activation bar until reply returns."},{symbol:"`Dashed arrow <- - - -`",meaning:"Return / Reply message handing control back to caller."},{symbol:"X on Lifeline",meaning:"Object destruction (equivalent to `delete` / `~Destructor`)."},{symbol:"1:, 1.1:, 2: labels",meaning:"Sequence numbering used in Collaboration Diagrams where there is no vertical time axis."}],rememberHook:"Sequence = TIME vertical (who came first by height). Collaboration = LINKS + NUMBERS (`1:`, `1.1:`, `2:`). Both carry identical behavior!",checkQuestion:"How do you distinguish a Synchronous call, Asynchronous call, and Reply arrow in a Sequence Diagram, and how does Collaboration numbering encode nested calls?"}],memoryHooks:[{question:"Can you overload two functions that differ ONLY in return type (`int foo(int)` and `double foo(int)`)?",answer:"No! Compile error. Overload resolution ignores return type because callers can ignore return values like `foo(5);`."},{question:"Which 5 operators can NEVER be overloaded in C++?",answer:"Scope `::`, dot `.`, pointer-to-member `.*`, ternary `?:`, and `sizeof`."},{question:"Why must `operator[]`, `=`, `()`, and `->` be member functions instead of `friend` functions?",answer:"Because C++ requires their left-hand operand to be an actual object of the class (`*this`), preventing strange conversions like `5 = obj`."},{question:"How does the compiler distinguish `++obj` (prefix) from `obj++` (postfix) when writing operator overloads?",answer:"Prefix takes no extra parameter (`operator++()`), while postfix takes a dummy unused `int` (`operator++(int)`)."}],predictBeforeRun:{prompt:"What happens when this code tries to construct `Config cfg;`?",brokenCode:`#include <iostream>
using namespace std;

class Config {
    int port;
public:
    Config() { port = 80; }
    Config(int p = 8080) { port = p; }
    int get() const { return port; }
};

int main() {
    Config cfg;
    cout << cfg.get() << endl;
    return 0;
}`,fixedCode:`class Config {
    int port;
public:
    Config(int p = 8080) { port = p; } // One ctor handles both Config a; and Config b(90);
    int get() const { return port; }
};`,options:["Prints 80 (0-arg constructor always wins)","Prints 8080 (default argument constructor always wins)","Compile error: call to `Config::Config()` is ambiguous","Runtime crash due to stack overflow"],correctIndex:2,explanation:"Both `Config()` and `Config(int p = 8080)` can be called with zero arguments! Declaring them together compiles until you write `Config cfg;`, at which point the compiler throws an ambiguity error."},visualizerSteps:[{step:1,line:10,caption:"Constructing `Complex a(3, 4)` and `Complex b(1, -2)` on the stack.",codeExcerpt:"Complex a(3, 4), b(1, -2);",cells:[{id:"v-a",name:"a",type:"Complex",value:"{re: 3, im: 4}",address:"0x200",region:"stack"},{id:"v-b",name:"b",type:"Complex",value:"{re: 1, im: -2}",address:"0x208",region:"stack"}]},{step:2,line:11,caption:"`a + b` dispatches to `a.operator+(b)`: `this` points to `a` (`0x200`) and `rhs` aliases `b` (`0x208`).",codeExcerpt:"Complex sum = a + b; // calls a.operator+(b)",cells:[{id:"v-this",name:"this",type:"const Complex*",value:"0x200",address:"0x1F0",region:"stack",pointsTo:"v-a"},{id:"v-a",name:"a",type:"Complex",value:"{re: 3, im: 4}",address:"0x200",region:"stack"},{id:"v-b",name:"b (rhs)",type:"Complex",value:"{re: 1, im: -2}",address:"0x208",region:"stack"},{id:"v-sum",name:"sum",type:"Complex",value:"{re: 4, im: 2}",address:"0x210",region:"stack",note:"Returned by value"}]},{step:3,line:12,caption:"`Complex prev = a++;` invokes `a.operator++(0)` returning the OLD copy `{3, 4}` while mutating `a` to `{4, 5}`.",codeExcerpt:"Complex prev = a++;",cells:[{id:"v-a",name:"a (mutated)",type:"Complex",value:"{re: 4, im: 5}",address:"0x200",region:"stack"},{id:"v-prev",name:"prev (snapshot)",type:"Complex",value:"{re: 3, im: 4}",address:"0x218",region:"stack",note:"Pre-increment copy"}]}],parsons:{prompt:"Assemble a `Vector2` class with binary `+`, unary `-`, and scalar `friend` left-multiplication `k * v`.",lines:["class Vector2 {","    int x, y;","public:","    Vector2(int a = 0, int b = 0) : x(a), y(b) {}","    Vector2 operator-() const { return Vector2(-x, -y); }","    Vector2 operator+(const Vector2& r) const { return Vector2(x + r.x, y + r.y); }","    friend Vector2 operator*(int k, const Vector2& v);","};","Vector2 operator*(int k, const Vector2& v) { return Vector2(k * v.x, k * v.y); }"],correctOrder:[0,1,2,3,4,5,6,7,8],hint:"Inside `Vector2`, place constructor, unary `-`, binary `+`, and `friend` declaration for `k * v`, then define the friend function outside."},challenge:{title:"Complex Number Calculator with Unary, Binary & Friend Operators",prompt:"Implement a `Complex` class in Classic C++:\n- Members: `int re, im;` with `Complex(int r = 0, int i = 0)`.\n- Overload binary `+` (member): adds `re` and `im`.\n- Overload unary `-` (member): negates both `re` and `im`.\n- Overload binary `==` (member): returns `bool` (`re == rhs.re && im == rhs.im`).\n- Overload `friend Complex operator*(int k, const Complex& c)`: scales both parts by `k`.\n- Overload `friend ostream& operator<<(ostream& out, const Complex& c)`: prints `re+imi` if `im >= 0`, or `re-imi` (e.g., `3+4i` or `3-2i`).\n\nIn `main()`, read `r1 i1 r2 i2 k`. Compute `sum = a + b`, `neg = -a`, `scaled = k * b`, and print lines:\nLine 1: `sum`\nLine 2: `neg`\nLine 3: `scaled`\nLine 4: `1` if `a == b` else `0`.",starterFiles:{"main.cpp":`#include <iostream>
using namespace std;

class Complex {
    int re, im;
public:
    Complex(int r = 0, int i = 0) : re(r), im(i) {}
    // TODO: operator+, unary operator-, operator==
    // TODO: friend operator*(int, const Complex&) and friend operator<<(ostream&, const Complex&)
};

int main() {
    int r1, i1, r2, i2, k;
    if (!(cin >> r1 >> i1 >> r2 >> i2 >> k)) return 0;

    Complex a(r1, i1), b(r2, i2);
    cout << (a + b) << "\\n";
    cout << (-a) << "\\n";
    cout << (k * b) << "\\n";
    cout << (a == b ? 1 : 0) << "\\n";
    return 0;
}
`},solutionCode:`#include <iostream>
using namespace std;

class Complex {
    int re, im;
public:
    Complex(int r = 0, int i = 0) : re(r), im(i) {}
    Complex operator+(const Complex& rhs) const {
        return Complex(re + rhs.re, im + rhs.im);
    }
    Complex operator-() const {
        return Complex(-re, -im);
    }
    bool operator==(const Complex& rhs) const {
        return re == rhs.re && im == rhs.im;
    }
    friend Complex operator*(int k, const Complex& c);
    friend ostream& operator<<(ostream& out, const Complex& c);
};

Complex operator*(int k, const Complex& c) {
    return Complex(k * c.re, k * c.im);
}

ostream& operator<<(ostream& out, const Complex& c) {
    if (c.im >= 0) out << c.re << "+" << c.im << "i";
    else out << c.re << c.im << "i";
    return out;
}

int main() {
    int r1, i1, r2, i2, k;
    if (!(cin >> r1 >> i1 >> r2 >> i2 >> k)) return 0;

    Complex a(r1, i1), b(r2, i2);
    cout << (a + b) << "\\n";
    cout << (-a) << "\\n";
    cout << (k * b) << "\\n";
    cout << (a == b ? 1 : 0) << "\\n";
    return 0;
}
`,testCases:[{id:"tc-10-1",tier:"basic",label:"Positive and negative imaginary parts",stdin:"3 4 1 -6 2",expectedStdout:`4-2i
-3-4i
2-12i
0
`},{id:"tc-10-2",tier:"edge",label:"Equal complex numbers and zero scale",stdin:"5 -2 5 -2 0",expectedStdout:`10-4i
-5+2i
0+0i
1
`},{id:"tc-10-3",tier:"stress",label:"Zero vector & negative scalar",stdin:"0 0 -3 7 -4",expectedStdout:`-3+7i
0+0i
12-28i
0
`,isHidden:!0}],localSanitizerCommand:"clang++ -Wall -Wextra -std=c++17 main.cpp -o app && ./app",bugTag:"linker-syntax"},auditAi:{title:"Fix Invalid Overloads & Operator Mistakes",context:"Inspect this `Meter` class written by a student trying to overload `+` and `[]`.",lines:["class Meter {","    int val[2];","public:","    Meter(int a = 0, int b = 0) { val[0] = a; val[1] = b; }","    Meter operator+(const Meter& rhs) const { return Meter(val[0]+rhs.val[0], val[1]+rhs.val[1]); }","    friend int& operator[](Meter& m, int idx);","    bool operator::(int x) const { return val[0] == x; }","};"],acceptedLines:[5,6],explanation:"Line 6 fails because `operator[]` is one of the 4 member-only operators (`=`, `()`, `[]`, `->`) and CANNOT be a `friend` function. Line 7 fails because `::` is one of the 5 non-overloadable operators in C++ (`::`, `.`, `.*`, `?:`, `sizeof`).",fixSnippet:`int& operator[](int idx) { return val[idx]; } // Member-only!
bool equalsFirst(int x) const { return val[0] == x; } // Cannot overload ::`,bugTag:"linker-syntax"},feynman:{question:"Explain why `operator<<` (printing to `cout`) MUST be overloaded as a `friend` (free function) instead of a member of your `Complex` class, and list 3 operators that cannot be overloaded.",rubricKeywords:["left","cout","friend","sizeof"],sampleChecklist:["Explained that in `cout << c`, the left operand is `ostream` (cout), not `Complex`, so a `Complex` member cannot have `cout` as `*this`.","Explained that making `operator<<(ostream&, const Complex&)` a `friend` accepts both operands while still reading private members.","Named at least three non-overloadable operators (e.g., `::`, `.`, `.*`, `?:`, `sizeof`)."]},drawers:{oaPatterns:['MCQ classic: "Which operator returns an unused dummy `int`?" -> Postfix `++`/`--` (`operator++(int)`).',"UML exam question: Compare Sequence Diagram vs Collaboration Diagram (same information, isomorphic: Sequence emphasizes time-ordering via Y-axis, Collaboration emphasizes structural object links + message numbers)."],underTheHood:["Operator overloading adds zero runtime overhead—`a + b` compiles directly into a static call `Complex::operator+(a, b)` at compile time.","Name mangling encodes parameter types (NOT return types) into linker symbol names like `_ZN7ComplexplERKS_`, which is why return-only overloads collide."]}},{id:"ch-11",chapterNumber:11,trackId:3,title:"Inheritance, Diamond Virtual Base & UML State/Activity Diagrams",subtitle:"Inheritance: 5 Inheritance Types, 3x3 Visibility Matrix, Constructor Order & Behavioral UML",mentalModel:'Inheritance lets a `Derived` class reuse and extend a `Base` class ("IS-A" relationship). Think of a family heirloom: `public` inheritance keeps public things public, `private` inheritance locks everything inherited into the basement, `virtual` inheritance stops the Diamond Problem from putting two grandfathers inside one grandson, and constructors build from the foundation (`Base`) up while destructors tear down from the roof (`Derived`) down.',keyTakeaways:["Five Inheritance forms: Single (`A->B`), Multilevel (`A->B->C`), Multiple (`A,B->C`), Hierarchical (`A->B,C`), Hybrid (combination—often forms a Diamond `A->B`, `A->C`, `B,C->D`).","3x3 Visibility Matrix: `private` Base members are NEVER directly accessible in Derived. Under `public` inheritance: public->public, protected->protected. Under `protected`: public/protected->protected. Under `private`: public/protected->private.","Constructor / Destructor Order: Base constructor runs FIRST, then Derived constructor (`Derived(int j) : Base(j) {}`). Destructors run in EXACT REVERSE (Derived first, Base last).","Members NOT inherited: Constructors, Destructors, `operator=`, and `friend` declarations. Multiple inheritance ambiguity (`b.foo()` vs `c.foo()`) is fixed via scope resolution (`d.BaseA::foo()`).","The Diamond Problem gives `D` two duplicate copies of `A` unless `B` and `C` inherit `class B : virtual public A`—making `A` a shared `virtual base class`.","UML State Chart Diagrams model an OBJECT's lifecycle (`Initial -> State -> Transition [guard] / Action -> Final`, Composite/Concurrent superstates); UML Activity Diagrams model a WORKFLOW (`Decision <>`, `Fork/Join` thick bars, `Swimlanes` for responsibility)."],conceptSteps:[{title:"The 5 Inheritance Types & The 3x3 Visibility Matrix",subtopics:["5 Inheritance Types (Single, Multilevel, Multiple, Hierarchical, Hybrid)","class (: private) vs struct (: public) Default Inheritance","3x3 Visibility Ceiling Matrix","Why private Base Members Stay Locked Forever","IS-A vs Implementation Inheritance"],analogy:'When inheriting a family house: `private` inheritance means "these inherited rooms are mine privately—nobody outside or even my future kids can walk in". `protected` inheritance means "only my direct/future descendants can use these rooms". `public` inheritance keeps the original doors open.',explanation:"C++ supports five inheritance patterns: **Single** (`B -> D`), **Multilevel** (`A -> B -> C`), **Multiple** (`A, B -> C`), **Hierarchical** (`A -> B, A -> C`), and **Hybrid** (combining forms, such as the Diamond). When `Derived` inherits from `Base`, the inheritance access specifier acts as a **visibility ceiling** (`min(memberAccess, inheritanceMode)`): `public` inheritance keeps `public` as `public` and `protected` as `protected` (true **IS-A** substitutability); `protected` inheritance downgrades `Base`'s `public` members to `protected` inside `Derived`; `private` inheritance locks BOTH `public` and `protected` members of `Base` as `private` inside `Derived` so grandchildren cannot see them! Crucially, `private` members of `Base` are NEVER directly accessible inside any `Derived` class regardless of inheritance mode (you must use `protected` or `public` getters/setters). Also watch the default trap: `class D : B` defaults to `private`, whereas `struct D : B` defaults to `public`!",snippet:`class Base {
public:    int pub;
protected: int prot;
private:   int priv;   // NEVER directly accessible in any Derived class!
};

class PubChild : public Base {
    // pub -> public, prot -> protected, priv -> hidden
};
class ProtChild : protected Base {
    // pub -> protected, prot -> protected, priv -> hidden
};
class PrivChild : private Base {
    // pub -> private, prot -> private, priv -> hidden
    // Grandchild of PrivChild sees NOTHING from Base!
};`,examples:[{label:"Normal: public Inheritance Preserves IS-A Access for Callers & Children",code:`#include <iostream>
using namespace std;

class Vehicle {
protected: int wheels = 4;
public:    int speed = 60;
};
class Car : public Vehicle {
public:
    void info() const { cout << "wheels=" << wheels << " speed=" << speed << "\\n"; }
};

int main() {
    Car c;
    c.info();
    cout << "Outside speed=" << c.speed << "\\n";
    return 0;
}`,expectedOutput:`wheels=4 speed=60
Outside speed=60`,whyItWorks:"`public` inheritance keeps `wheels` `protected` (usable inside `Car`) and `speed` `public` (readable from `main()`)."},{label:"Edge/Gotcha Trap: private Inheritance Blocks Grandchildren & main()",code:`#include <iostream>
using namespace std;

class Base { public: int x = 42; };
class PrivChild : Base { // class default = private inheritance!
public:
    int readX() const { return x; } // Accessible ONLY inside PrivChild
};
class GrandChild : public PrivChild {
    // int fail() { return x; } // ERROR: x became private in PrivChild!
};

int main() {
    PrivChild p;
    // cout << p.x; // ERROR: x is private in PrivChild!
    cout << p.readX() << "\\n";
    return 0;
}`,expectedOutput:"42",whyItWorks:"Writing `class PrivChild : Base` defaults to `private` inheritance, capping `Base::x` to `private` inside `PrivChild` so both `main()` and `GrandChild` are locked out."},{label:"Practical Scenario: protected Inheritance Hides Base API from Outside",code:`#include <iostream>
using namespace std;

class Account {
public:
    int balance = 500;
};
class Savings : protected Account {
public:
    int getBal() const { return balance; }
};
class PremiumSavings : public Savings {
public:
    void bonus() { balance += 100; } // Still accessible to grandchild!
};

int main() {
    PremiumSavings ps;
    ps.bonus();
    cout << ps.getBal() << "\\n";
    return 0;
}`,expectedOutput:"600",whyItWorks:"`protected` inheritance hides `balance` from `main()` (`ps.balance` fails), while still letting `Savings` and its descendant `PremiumSavings` read and update it."}],symbolBreakdown:[{symbol:": public Base",meaning:"True IS-A inheritance: `Base` `public` stays `public`, `Base` `protected` stays `protected`."},{symbol:": protected Base",meaning:"Downgrades `Base` `public` members to `protected` inside `Derived`."},{symbol:": private Base",meaning:"Default for `class`; locks all inherited `Base` members as `private` to `Derived`."}],rememberHook:"Inheritance specifier = Maximum Visibility Cap! `private` base members stay locked in `Base` forever.",checkQuestion:"If `class D : protected B` inherits from `B`, what access level do `B`'s `public`, `protected`, and `private` members have inside `D` and in `D`'s child?"},{title:"Base-to-Derived Constructor Order & Non-Inherited Members",subtopics:["Base-First Construction & Reverse Destruction","Passing Arguments via : Base(x) Initializer List","Multiple Inheritance Base Construction Order","4 Non-Inherited Members (Ctor, Dtor, operator=, friend)","Disambiguating Multiple Parents with obj.BaseA::fn()"],analogy:"You cannot hang curtains (`Derived`) before pouring the concrete foundation (`Base`)! So C++ ALWAYS builds `Base` first (passing args with an initializer list `: Base(x)`), then `Derived`. When demolishing the house (`}`), you strip the curtains (`~Derived`) before breaking the foundation (`~Base`).",explanation:"Whenever you construct a `Derived` object, C++ runs the `Base` constructor BEFORE the `Derived` constructor body executes—if `Base` lacks a zero-argument default constructor, `Derived` MUST forward arguments up through its member initializer list (`Derived(int x, int y) : Base(x), extra(y)`). In **Multiple Inheritance** (`class Bat : public Mammal, public Winged`), base constructors execute left-to-right in the class declaration header order (`Mammal`, then `Winged`, then `Bat`), regardless of how you order them in the initializer list! Destructors always unwind in exact reverse (`~Bat`, `~Winged`, `~Mammal`). Four things are NEVER inherited automatically by `Derived`: Constructors, Destructors, `operator=`, and `friend` grants. Finally, if two base classes in Multiple Inheritance share a method name `show()`, calling `d.show()` triggers an ambiguity error unless you qualify it with scope resolution (`d.BaseA::show()`).",snippet:`class Base {
protected:
    int id;
public:
    Base(int x) : id(x) { cout << "1.Base(" << id << ")\\n"; }
    ~Base() { cout << "4.~Base\\n"; }
    void show() const { cout << "Base:" << id << "\\n"; }
};

class Derived : public Base {
    int extra;
public:
    Derived(int x, int y) : Base(x), extra(y) {
        cout << "2.Derived(" << extra << ")\\n";
    }
    ~Derived() { cout << "3.~Derived\\n"; }
};`,examples:[{label:"Normal: Base-First Ctor & Derived-First Dtor Lifecycle",code:`#include <iostream>
using namespace std;

struct Base {
    Base(int x) { cout << "1.Base(" << x << ")\\n"; }
    ~Base()     { cout << "4.~Base\\n"; }
};
struct Derived : Base {
    Derived(int x, int y) : Base(x) { cout << "2.Derived(" << y << ")\\n"; }
    ~Derived() { cout << "3.~Derived\\n"; }
};

int main() {
    Derived d(10, 20);
    return 0;
}`,expectedOutput:`1.Base(10)
2.Derived(20)
3.~Derived
4.~Base`,whyItWorks:"The initializer list `: Base(10)` builds the `Base` subobject first before `Derived`'s body runs; at `}`, `~Derived()` tears down before `~Base()`."},{label:"Edge/Gotcha Trap: Multiple Inheritance Resolving Ambiguity with Base::",code:`#include <iostream>
using namespace std;

struct Printer { void start() { cout << "Printing\\n"; } };
struct Scanner { void start() { cout << "Scanning\\n"; } };
struct AllInOne : public Printer, public Scanner {};

int main() {
    AllInOne aio;
    // aio.start();         // ERROR: ambiguous between Printer::start and Scanner::start!
    aio.Printer::start();
    aio.Scanner::start();
    return 0;
}`,expectedOutput:`Printing
Scanning`,whyItWorks:"When two base classes define identical method names, qualifying with `obj.BaseClass::method()` tells the compiler unambiguously which parent subobject to call."},{label:"Practical Scenario: Multiple Base Header Order Beats Initializer Order",code:`#include <iostream>
using namespace std;

struct A { A() { cout << "A "; } ~A() { cout << "~A "; } };
struct B { B() { cout << "B "; } ~B() { cout << "~B "; } };
struct C : public A, public B {
    C() : B(), A() { cout << "C | "; } // Header order A, B wins over B(), A()!
    ~C() { cout << "~C "; }
};

int main() {
    C obj;
    return 0;
}`,expectedOutput:"A B C | ~C ~B ~A ",whyItWorks:"C++ ignores the order written in `C() : B(), A()` and always constructs bases in left-to-right inheritance header order (`A`, then `B`, then `C`) and destroys in exact reverse."}],symbolBreakdown:[{symbol:"Derived(x, y) : Base(x)",meaning:"Member initializer list passes arguments up to the chosen `Base` constructor BEFORE `Derived` body runs."},{symbol:"obj.Base::show()",meaning:"Qualified call picks a specific `Base` version when multiple parents share the same method name."}],rememberHook:"Construct Bottom-Up (`Base -> Derived`). Destroy Top-Down (`~Derived -> ~Base`). Initializer list `: Base(arg)` runs BEFORE `Derived {}`!",checkQuestion:"Which 4 things are NOT inherited by a derived class, and what determines construction order in `class C : public A, public B`?"},{title:"Hybrid Diamond Problem & Virtual Base Classes",subtopics:["The Diamond Inheritance Ambiguity","Duplicate Base Subobjects Without virtual","virtual public Base Solution","Most-Derived Class Initializes Virtual Base Directly","Intermediate Base Calls to Virtual Base Skipped"],analogy:'Imagine `Person` -> `Student` and `Person` -> `Worker`, and `TeachingAssistant` inherits from BOTH `Student` and `Worker`. Without `virtual`, `TeachingAssistant` literally ends up with TWO separate `Person::age` fields inside its memory—causing `ta.age` to crash compile with "request for member age is ambiguous"! Putting `virtual public Person` on both parents tells C++ to share ONE grandfather.',explanation:"In a Diamond hierarchy (`Person` at top, `Student` and `Worker` in middle, `TA` at bottom), normal inheritance embeds one `Person` copy inside `Student` and a second `Person` copy inside `Worker`—so `TA` has two `Person::id` fields (`sizeof(TA)` grows, and `ta.id` is ambiguous!). Marking both middle parents with `virtual` (`class Student : virtual public Person`, `class Worker : virtual public Person`) merges both paths into **one single shared `Person` subobject** inside `TA`. Because neither `Student` nor `Worker` owns that shared base alone, C++ enforces a special construction rule: the **most-derived class (`TA`)** constructs the `virtual` base `Person` directly (`TA(int i) : Person(i), Student(i), Worker(i)`), and the `Person(i)` calls inside `Student` and `Worker` are automatically skipped when building a `TA`!",snippet:`class Person {
public:
    int id;
    Person(int i = 0) : id(i) {}
};
class Student : virtual public Person { public: Student(int i) : Person(i) {} };
class Worker  : virtual public Person { public: Worker(int i)  : Person(i) {} };

class TA : public Student, public Worker {
public:
    // Most-derived class initializes the ONE shared virtual base Person:
    TA(int i) : Person(i), Student(i), Worker(i) {}
};`,examples:[{label:"Normal: virtual Base Shares Single Grandfather Copy Cleanly",code:`#include <iostream>
using namespace std;

struct Person {
    int id;
    Person(int i) : id(i) { cout << "Person(" << i << ") "; }
};
struct Student : virtual public Person { Student(int i) : Person(i + 1) {} };
struct Worker  : virtual public Person { Worker(int i)  : Person(i + 2) {} };
struct TA : public Student, public Worker {
    TA(int i) : Person(i), Student(i), Worker(i) {}
};

int main() {
    TA ta(100);
    cout << "ta.id=" << ta.id << "\\n";
    return 0;
}`,expectedOutput:"Person(100) ta.id=100",whyItWorks:"`TA` invokes `Person(100)` once directly; `Student`'s `Person(101)` and `Worker`'s `Person(102)` are skipped because `TA` is the most-derived class, leaving one unambiguous `ta.id == 100`."},{label:"Edge/Gotcha Trap: Non-Virtual Diamond Creates Two Copies & Ambiguity",code:`#include <iostream>
using namespace std;

struct Base { int x = 1; };
struct Left  : Base {};
struct Right : Base {};
struct Join  : Left, Right {};

int main() {
    Join j;
    // j.x = 5;           // ERROR: ambiguous! Two Base::x copies exist!
    j.Left::x = 10;
    j.Right::x = 20;
    cout << j.Left::x << " " << j.Right::x << "\\n";
    return 0;
}`,expectedOutput:"10 20",whyItWorks:"Without `virtual`, `Join` contains two distinct `Base` subobjects (`Left::x` and `Right::x`), which can hold completely different values (`10` vs `20`) and make unqualified `j.x` illegal."},{label:"Practical Scenario: Virtual Base Constructs Before Non-Virtual Bases",code:`#include <iostream>
using namespace std;

struct VBase { VBase() { cout << "1.VBase "; } };
struct NonV  { NonV()  { cout << "2.NonV ";  } };
struct Mid   : virtual VBase {};
struct Leaf  : public NonV, public Mid { Leaf() { cout << "3.Leaf\\n"; } };

int main() {
    Leaf l;
    return 0;
}`,expectedOutput:"1.VBase 2.NonV 3.Leaf",whyItWorks:"Even though `NonV` appears first in `Leaf`'s inheritance list, C++ always initializes all `virtual` base classes BEFORE any non-virtual base classes."}],symbolBreakdown:[{symbol:"virtual public Person",meaning:"Shares one single `Person` subobject across diamond branches instead of duplicating it."},{symbol:"TA(int i) : Person(i), ...",meaning:"In virtual inheritance, the bottom class directly invokes the virtual base constructor once."}],rememberHook:"Diamond = 2 Grandfathers -> Ambiguous! Fix = `virtual public Base` on BOTH middle classes, constructed once by the bottom class.",checkQuestion:"Why does `TA(int i)` invoke `Person(i)` directly in virtual inheritance, and what happens to `Student` and `Worker`'s calls to `Person(...)`?"},{title:"UML State Chart vs Activity Diagrams",subtopics:["State Chart Lifecycle (Initial, States, Final Bullseye)","Transitions: Event [Guard] / Action & Self-Transitions","Composite & Concurrent Dashed Superstates","Activity Diagram Workflow (Decision <>, Fork/Join Bars)","Swimlanes & Time Events"],analogy:"A **State Chart Diagram** tracks ONE object's mood over time (an ATM: `Idle --[cardInserted]/readCard--> PINEntry --[valid]--> Menu`). An **Activity Diagram** tracks a TEAM's assembly line (`[Customer]` swipes card | `[Bank]` verifies PIN | `[Warehouse]` ships item), using thick black bars to Fork parallel work and Join them back together.",explanation:"**State Chart Diagrams** model the event-driven lifecycle of a **single object** (such as an `Order` or `ATM`): execution starts at a filled black circle (`Initial`), sits inside rounded-rectangle **States**, moves along arrows labeled `Event [Guard] / Action` (or loops back via a **self-transition**), and ends at a bullseye circle (`Final`). Complex State Charts group sub-states inside **Composite superstates** or split independent parallel sub-machines inside a superstate using dashed lines (**Concurrent states**). By contrast, **Activity Diagrams** model a **step-by-step workflow or algorithm** across participants: actions flow from rounded boxes through **Decision/Merge diamonds** (`<>` with `[guard]`/`[else]`), split into parallel branches at a thick black **Fork** bar, wait for all parallel branches to complete at a thick **Join** bar, wait on hourglass **Time Events**, and organize columns or rows into **Swimlanes** to show which actor or component owns each step.",snippet:`// UML Unit 3 Cheat Sheet (State Chart vs Activity):
// State Chart (focus: ONE object's states & events):
//   [*] ---> Idle --"insertCard [valid] / readChip"--> Active ---> (o)
//   - Self-transition: arrow loops back to same state
//   - Dashed divider inside superstate = Concurrent sub-states
//
// Activity Diagram (focus: process workflow & parallelism):
//   - Swimlanes (columns): e.g. | User | System | Payment |
//   - Fork bar: 1 arrow in -> 2+ parallel threads out
//   - Join bar: 2+ parallel threads in -> waits for ALL -> 1 out
//   - Diamond <> with [else] guards = Decision / Merge`,examples:[{label:"Normal: C++ State Machine Mirroring State Chart Transitions",code:`#include <iostream>
using namespace std;

enum class State { IDLE, ACTIVE, DONE };
int main() {
    State st = State::IDLE;
    bool validCard = true;
    if (st == State::IDLE && validCard) { // Event [Guard] / Action
        cout << "Action: readChip()\\n";
        st = State::ACTIVE;
    }
    if (st == State::ACTIVE) st = State::DONE;
    cout << "Final state=" << (st == State::DONE) << "\\n";
    return 0;
}`,expectedOutput:`Action: readChip()
Final state=1`,whyItWorks:"Every State Chart arrow `Event [Guard] / Action` translates directly to an `if (currentState && guard)` check running the side-effect action and updating `st`."},{label:"Edge/Gotcha Trap: Activity Diagram Fork/Join vs Decision Diamond",code:`#include <iostream>
using namespace std;

int main() {
    // Decision <> takes ONLY ONE branch ([ok] vs [else]), whereas Fork runs BOTH!
    bool inStock = true;
    if (inStock) { // Fork: chargeCard() AND reserveItem() both execute before Join
        cout << "[Fork] chargeCard() + reserveItem() -> [Join] shipOrder()\\n";
    } else {
        cout << "[Decision] cancelOrder()\\n";
    }
    return 0;
}`,expectedOutput:"[Fork] chargeCard() + reserveItem() -> [Join] shipOrder()",whyItWorks:"Exams often swap Decision (`<>`, mutually exclusive `if/else` paths) with Fork/Join (thick bar splitting into concurrent tasks that all synchronize before continuing)."},{label:"Practical Scenario: Swimlane Responsibility Mapping Across 3 Actors",code:`#include <iostream>
using namespace std;

int main() {
    cout << "[User] submitOrder -> [Payment] verifyCard -> [Warehouse] packBox\\n";
    return 0;
}`,expectedOutput:"[User] submitOrder -> [Payment] verifyCard -> [Warehouse] packBox",whyItWorks:"Swimlanes partition an Activity Diagram into vertical/horizontal lanes (`User`, `Payment`, `Warehouse`) so crossing a lane boundary immediately highlights cross-team handoffs."}],symbolBreakdown:[{symbol:"Event [Guard] / Action",meaning:"State transition label: trigger event, optional boolean condition, and side-effect action."},{symbol:"Thick Black Bar (Fork/Join)",meaning:"Activity Diagram synchronization splitting sequential flow into concurrent flows and waiting to merge."},{symbol:"Swimlanes",meaning:"Columns or rows in an Activity Diagram assigning actions to specific actors/components."}],rememberHook:"State Chart = ONE object changing modes (waiting on Events). Activity Diagram = Flow of steps (Fork/Join + Swimlanes).",checkQuestion:"When should you choose a State Chart Diagram over an Activity Diagram, and how does a Fork/Join bar differ from a Decision diamond?"}],memoryHooks:[{question:"If `class D : protected B` inherits from `class B`, what visibility do `B`'s `public` members have inside `D`?",answer:"They become `protected` inside `D` (accessible to `D` and `D`'s children, hidden from `main()`)."},{question:"In `class C : public A, public B`, in what order do constructors and destructors execute?",answer:"Constructors run `A()` -> `B()` -> `C()`; destructors run in exact reverse: `~C()` -> `~B()` -> `~A()`."},{question:"Name the 4 things a Derived class does NOT inherit from Base.",answer:"Constructors, Destructors, copy assignment operator (`operator=`), and `friend` declarations."},{question:"How does `virtual` inheritance solve the Diamond Problem?",answer:"It ensures only ONE shared instance of the top grandparent `Base` exists inside the bottom `Derived` object, eliminating ambiguous member access."}],predictBeforeRun:{prompt:"Trace the exact output of creating and destroying `Child c(5)`:",brokenCode:`#include <iostream>
using namespace std;

class Parent {
public:
    Parent(int x) { cout << "P(" << x << ") "; }
    ~Parent() { cout << "~P "; }
};

class Child : public Parent {
public:
    Child(int x) : Parent(x * 2) { cout << "C(" << x << ") "; }
    ~Child() { cout << "~C "; }
};

int main() {
    Child c(5);
    return 0;
}`,fixedCode:"// Code is valid! Base builds first, Derived destroys first.",options:["C(5) P(10) ~C ~P","P(10) C(5) ~P ~C","P(10) C(5) ~C ~P","C(5) P(5) ~P ~C"],correctIndex:2,explanation:"`Parent(5 * 2)` builds first -> `P(10) `, then `Child` body runs -> `C(5) `. At `return 0`, `c` unwinds in exact reverse: `~Child()` -> `~C `, then `~Parent()` -> `~P `."},visualizerSteps:[{step:1,line:5,caption:"Without `virtual` inheritance, `BadTA` physically stores TWO separate `Person` subobjects inside one `BadTA` block -> `ta.id` is AMBIGUOUS!",codeExcerpt:"class BadTA : public Student, public Worker {};",cells:[{id:"v-p1",name:"BadTA::Student::Person::id",type:"int",value:"101",address:"0x300",region:"ub",note:"Duplicate copy #1"},{id:"v-p2",name:"BadTA::Worker::Person::id",type:"int",value:"202",address:"0x308",region:"ub",note:"Duplicate copy #2 -> Ambiguous!"}]},{step:2,line:8,caption:"With `virtual public Person`, `TA` stores ONE shared `Person` subobject plus `vbase` offset pointers in `Student` and `Worker`.",codeExcerpt:"class Student : virtual public Person {};",cells:[{id:"v-sv",name:"Student.vptr->Person",type:"offset",value:"+16B",address:"0x400",region:"stack",pointsTo:"v-shared"},{id:"v-wv",name:"Worker.vptr->Person",type:"offset",value:"+8B",address:"0x408",region:"stack",pointsTo:"v-shared"},{id:"v-shared",name:"Person::id (SHARED)",type:"int",value:"77",address:"0x410",region:"stack",note:"One unambiguous copy!"}],abiNote:"ta.id resolves cleanly to 0x410 whether accessed via Student*, Worker*, or TA*."}],parsons:{prompt:"Order the lines to solve the Diamond Problem cleanly using `virtual` base inheritance.",lines:["class Device {","public:","    int power;","    Device(int p) : power(p) {}","};","class Scanner : virtual public Device { public: Scanner(int p) : Device(p) {} };","class Printer : virtual public Device { public: Printer(int p) : Device(p) {} };","class Copier : public Scanner, public Printer {","public:","    Copier(int p) : Device(p), Scanner(p), Printer(p) {}","};"],correctOrder:[0,1,2,3,4,5,6,7,8,9,10],hint:"Define `Device` first, then `Scanner` and `Printer` with `: virtual public Device`, then `Copier` calling `: Device(p), Scanner(p), Printer(p)`."},challenge:{title:"Diamond Hybrid Account (`Savings` + `Checking` -> `SmartAccount`)",prompt:'Model a diamond bank hierarchy using `virtual` base inheritance:\n- `class Account`: `protected: int ownerId;` constructor `Account(int id) : ownerId(id) {}`, method `int getId() const { return ownerId; }`.\n- `class Savings : virtual public Account`: `protected: int saveBal;` constructor `Savings(int id, int s)`, method `void addSave(int x)`.\n- `class Checking : virtual public Account`: `protected: int checkBal;` constructor `Checking(int id, int c)`, method `void addCheck(int x)`.\n- `class SmartAccount : public Savings, public Checking`: constructor `SmartAccount(int id, int s, int c)` (initialize `Account(id)`, `Savings(id, s)`, `Checking(id, c)`), method `int totalBalance() const { return saveBal + checkBal; }`.\n\nIn `main()`, read `id s c addS addC`, construct `SmartAccount acc(id, s, c)`, call `acc.addSave(addS)` and `acc.addCheck(addC)`, and print `acc.getId() << " " << acc.totalBalance() << "\\n"`.',starterFiles:{"main.cpp":`#include <iostream>
using namespace std;

// TODO: Account, virtual Savings, virtual Checking, SmartAccount

int main() {
    int id, s, c, addS, addC;
    if (!(cin >> id >> s >> c >> addS >> addC)) return 0;

    SmartAccount acc(id, s, c);
    acc.addSave(addS);
    acc.addCheck(addC);
    cout << acc.getId() << " " << acc.totalBalance() << "\\n";
    return 0;
}
`},solutionCode:`#include <iostream>
using namespace std;

class Account {
protected:
    int ownerId;
public:
    Account(int id = 0) : ownerId(id) {}
    int getId() const { return ownerId; }
};

class Savings : virtual public Account {
protected:
    int saveBal;
public:
    Savings(int id, int s) : Account(id), saveBal(s) {}
    void addSave(int x) { saveBal += x; }
};

class Checking : virtual public Account {
protected:
    int checkBal;
public:
    Checking(int id, int c) : Account(id), checkBal(c) {}
    void addCheck(int x) { checkBal += x; }
};

class SmartAccount : public Savings, public Checking {
public:
    SmartAccount(int id, int s, int c)
        : Account(id), Savings(id, s), Checking(id, c) {}
    int totalBalance() const { return saveBal + checkBal; }
};

int main() {
    int id, s, c, addS, addC;
    if (!(cin >> id >> s >> c >> addS >> addC)) return 0;

    SmartAccount acc(id, s, c);
    acc.addSave(addS);
    acc.addCheck(addC);
    cout << acc.getId() << " " << acc.totalBalance() << "\\n";
    return 0;
}
`,testCases:[{id:"tc-11-1",tier:"basic",label:"Single shared ownerId + combined balance",stdin:"101 500 200 50 -30",expectedStdout:`101 720
`},{id:"tc-11-2",tier:"edge",label:"Zero initial balances",stdin:"7 0 0 100 250",expectedStdout:`7 350
`},{id:"tc-11-3",tier:"stress",label:"Negative adjustment",stdin:"999 1000 500 -400 -100",expectedStdout:`999 1000
`,isHidden:!0}],localSanitizerCommand:"clang++ -Wall -Wextra -std=c++17 main.cpp -o app && ./app",bugTag:"linker-syntax"},auditAi:{title:"Fix Access Matrix & Diamond Ambiguity Bugs",context:"An AI generated this inheritance snippet that fails to compile for two classic reasons.",lines:["class Top { public: int val; };","class Left : public Top {};","class Right : public Top {};","class Bottom : public Left, public Right {};","class Secret : private Top {};","int main() {","    Bottom b; b.val = 10;","    Secret s; return s.val;","}"],acceptedLines:[6,7],explanation:"Line 7 (`b.val = 10;`) is ambiguous because `Left` and `Right` did not use `virtual public Top`, giving `Bottom` two `val` fields. Line 8 (`s.val`) fails because `Secret : private Top` downgraded `Top::val` to `private`, hiding it from `main()`.",fixSnippet:`class Left : virtual public Top {};
class Right : virtual public Top {};
class Secret : public Top {}; // Keep public if main() needs s.val`,bugTag:"linker-syntax"},feynman:{question:"Explain in your own words what causes the Diamond Problem in Multiple Inheritance, how `virtual` fixes it, and how a UML State Chart differs from an Activity Diagram.",rubricKeywords:["ambiguous","virtual","state","activity"],sampleChecklist:["Explained that without `virtual`, the bottom class inherits two duplicate copies of the grandparent, making member access ambiguous.","Explained that `virtual public Base` on both middle classes merges them into one shared grandparent subobject.","Distinguished State Chart (tracks ONE object lifecycle across events/guards) from Activity Diagram (tracks workflow actions, swimlanes, and fork/join concurrency)."]},drawers:{oaPatterns:["Classic exam trace: Draw the constructor/destructor call sequence for `class C : public A, virtual public B`—remember `virtual` bases ALWAYS construct BEFORE non-virtual bases (`B` -> `A` -> `C`)!","Visibility table MCQs love testing `protected` inheritance followed by `main()` trying to read an originally `public` Base member."],underTheHood:["Non-virtual inheritance simply lays `Base` bytes right before `Derived` bytes in memory (`[Base][Derived]`).","Virtual inheritance adds a hidden virtual-base offset pointer (`vbase` / vtable slot) so intermediate classes can locate the single shared `Base` at runtime regardless of where it ends up in `TA`."]}},{id:"ch-12",chapterNumber:12,trackId:3,title:"Virtual Functions, Runtime Polymorphism & Abstract Classes",subtitle:"Runtime Polymorphism: Early vs Late Binding, vtable/vptr, virtual ~Base(), Pure Virtual & Interfaces",mentalModel:"Without `virtual`, C++ looks at the LABEL on a pointer (`Base* p`) at compile time (Early Binding) and calls `Base::speak()` even if `p` actually holds a `Dog`. Putting `virtual` on the Base method puts a small dispatch table (`vptr -> vtable`) inside every object so C++ looks inside the REAL object at runtime (Late/Dynamic Binding) and lets `Dog` bark!",keyTakeaways:["Early (Static) Binding happens at compile time (normal methods, overloading). Late (Dynamic) Binding happens at runtime via a `Base*` pointer or `Base&` reference to a `virtual` function.","Why Polymorphism fails without `virtual` OR without a pointer/reference: calling via a `Base*` calls `Base::fn()` unless `fn()` is marked `virtual`; passing `Base obj` by value slices off Derived parts (Object Slicing!).","Pure Virtual Function (`virtual double area() const = 0;`) makes a class **Abstract**: you CANNOT instantiate it directly (`Shape s;` fails), though you CAN create `Shape*` pointers/references and even write an optional out-of-class default body.","Golden Rule of Polymorphic Inheritance: if a class has ANY `virtual` function, ALWAYS give it a `virtual ~Base() {}` destructor—otherwise `delete basePtr;` skips `~Derived()` and leaks memory!","Crucial rules: `virtual` functions CANNOT be `static` (no `this` / `vptr`) and CANNOT be constructors (an object has no vtable until construction begins). `override` catches accidental signature mismatches at compile time."],conceptSteps:[{title:"Early vs Late Binding & The `virtual` / `override` Mechanics",subtopics:["Static (Early) vs Dynamic (Late) Binding","Base* Pointer & Base& Reference Dispatch","virtual Keyword Inheritance & override Safety Check","Virtual Destructor (~Base) Preventing Memory Leaks","When Polymorphism Silently Falls Back to Early Binding"],analogy:'Imagine putting a "Vehicle" sticker on a Ferrari. Without `virtual`, the valet only reads the sticker ("Vehicle") and drives it at 20 mph (Early Binding). With `virtual`, the valet looks under the hood (`vptr -> vtable`), discovers it is actually a Ferrari (`Dog`), and drives it as a Ferrari (Late Binding)!',explanation:"C++ supports two kinds of method dispatch. **Early (Static) Binding** resolves calls at compile time using the *declared pointer or variable type* (`Animal* p` calls `Animal::staticSound()` even when `p` actually points to a `Dog`). **Late (Dynamic) Binding** happens when you mark the Base method `virtual` AND invoke it through a `Base*` pointer or `Base&` reference: at runtime the CPU looks up the real object's overridden function (`Dog::speak()`). Once a method is declared `virtual` in `Base`, it remains `virtual` in every descendant automatically; adding `override` in `Derived` tells the compiler to verify your parameter list, `const` qualifier, and name match `Base` exactly instead of silently creating a new unrelated overload! Most importantly, whenever a class has ANY `virtual` function, ALWAYS declare `virtual ~Base() {}`—otherwise `delete basePtr;` uses early binding, skips `~Derived()`, and leaks `Derived`'s heap resources.",snippet:`class Animal {
public:
    void staticSound() const { cout << "Generic\\n"; }       // Early bound!
    virtual void speak() const { cout << "Animal...\\n"; }  // Late bound!
    virtual ~Animal() {}                                    // ALWAYS virtual in base!
};

class Dog : public Animal {
public:
    void staticSound() const { cout << "DogStatic\\n"; }
    void speak() const override { cout << "Woof!\\n"; }
};

// Animal* p = new Dog();
// p->staticSound();  // Prints "Generic" (looks at pointer type Animal*)
// p->speak();        // Prints "Woof!"  (looks at real object Dog via vtable)
// delete p;          // Runs ~Dog() then ~Animal() cleanly!`,examples:[{label:"Normal: Polymorphic Dispatch via Base* and Base&",code:`#include <iostream>
using namespace std;

struct Animal {
    void tag() const { cout << "AnimalTag "; }
    virtual void speak() const { cout << "...\\n"; }
    virtual ~Animal() {}
};
struct Dog : Animal {
    void tag() const { cout << "DogTag "; }
    void speak() const override { cout << "Woof!\\n"; }
};

int main() {
    Animal* p = new Dog();
    p->tag();   // Non-virtual -> Early bound to Animal*
    p->speak(); // Virtual -> Late bound to Dog
    delete p;
    return 0;
}`,expectedOutput:"AnimalTag Woof!",whyItWorks:"`tag()` is non-virtual so the compiler binds it statically to `Animal::tag()`; `speak()` is `virtual` so `p->speak()` dispatches dynamically at runtime to `Dog::speak()`."},{label:"Edge/Gotcha Trap: Virtual Destructor Runs ~Derived() Before ~Base()",code:`#include <iostream>
using namespace std;

struct Base {
    virtual ~Base() { cout << "~Base\\n"; }
};
struct Derived : Base {
    ~Derived() override { cout << "~Derived "; }
};

int main() {
    Base* p = new Derived();
    delete p; // Without virtual ~Base(), ~Derived() would be skipped!
    return 0;
}`,expectedOutput:"~Derived ~Base",whyItWorks:"Making `~Base()` `virtual` dispatches `delete p` through the vtable to `~Derived()` first, which then automatically chains to `~Base()`."},{label:"Practical Scenario: Heterogeneous Animal& Array / Container",code:`#include <iostream>
using namespace std;

struct Shape {
    virtual void draw() const = 0;
    virtual ~Shape() {}
};
struct Circle : Shape { void draw() const override { cout << "O "; } };
struct Box    : Shape { void draw() const override { cout << "[] "; } };

int main() {
    Circle c; Box b;
    Shape* scene[2] = {&c, &b};
    for (Shape* s : scene) s->draw();
    return 0;
}`,expectedOutput:"O [] ",whyItWorks:"One uniform `Shape*` array invokes the right `draw()` method on each distinct concrete subclass at runtime."}],symbolBreakdown:[{symbol:"virtual void speak()",meaning:"Enables Late/Dynamic Binding through `Base*` pointers and `Base&` references."},{symbol:"override",meaning:"Compile-time safety check verifying this method truly matches a `virtual` `Base` method."},{symbol:"virtual ~Animal() {}",meaning:"Ensures `delete basePtr;` runs `Derived` destructor first instead of leaking `Derived` resources."}],rememberHook:"Pointer type controls NON-virtual calls (Early). Real object type controls VIRTUAL calls (Late). No `Base*`/`Base&` or no `virtual` = NO dynamic dispatch!",checkQuestion:"Why does `p->tag()` print `AnimalTag` while `p->speak()` prints `Woof!`, and what bug happens if `~Base()` is not `virtual`?"},{title:"Pure Virtual Functions, Abstract Classes & Object Slicing",subtopics:["Pure Virtual Syntax (= 0)","Abstract Base Classes vs Concrete Subclasses","Interface Pattern (Pure Virtual Only)","Optional Body for Pure Virtual Functions","Object Slicing When Passing Base by Value"],analogy:'Can you draw a generic "Shape" on paper without knowing whether it is a Circle or Square? No! `Shape` is an **Abstract Class** because `virtual double area() = 0;` says: "Every real subclass MUST define `area()` before you are allowed to instantiate it." An Abstract Class with ONLY pure virtual methods and no data acts as an **Interface**.',explanation:"Adding `= 0` to a `virtual` declaration (`virtual double area() const = 0;`) creates a **Pure Virtual Function**, turning its owning class into an **Abstract Class**. You cannot instantiate an abstract class directly (`Shape s;` is a compile error), and any subclass that forgets to override *every* inherited pure virtual function stays abstract itself. However, you CAN declare `Shape*` pointers and `Shape&` references to concrete subclasses (`Shape* p = new Rect(3, 4);`), and a pure virtual function CAN even have an optional out-of-class body (`void Shape::draw() { ... }`) invoked explicitly via `Shape::draw()`. Finally, beware **Object Slicing**: passing a `Derived` object into a function taking `Base obj` **by value** copies only the `Base` portion into a fresh `Base` stack object, slicing off all `Derived` fields and resetting its `vptr` to `Base`—always pass polymorphic parameters as `const Base&` or `Base*`!",snippet:`class Shape {                           // Abstract Base Class
public:
    virtual double area() const = 0;    // Pure virtual ("= 0")
    virtual void info() const { cout << "Shape area="; } // Concrete helper allowed!
    virtual ~Shape() {}
};

class Rect : public Shape {
    double w, h;
public:
    Rect(double a, double b) : w(a), h(b) {}
    double area() const override { return w * h; } // Now Rect is concrete!
};

// Shape s;         // ERROR: cannot instantiate abstract class!
// Shape* p = new Rect(3, 4);  // OK! Dynamic polymorphism via Base*`,examples:[{label:"Normal: Abstract Shape Interface Implemented by Concrete Rect",code:`#include <iostream>
using namespace std;

class Shape {
public:
    virtual double area() const = 0;
    virtual ~Shape() {}
};
class Rect : public Shape {
    double w, h;
public:
    Rect(double a, double b) : w(a), h(b) {}
    double area() const override { return w * h; }
};

int main() {
    Shape* p = new Rect(3, 4);
    cout << "Area=" << p->area() << "\\n";
    delete p;
    return 0;
}`,expectedOutput:"Area=12",whyItWorks:"`Rect` overrides `area()` so it becomes concrete and instantiable, while `Shape* p` dispatches `p->area()` polymorphically."},{label:"Edge/Gotcha Trap: Object Slicing by Value vs const Base&",code:`#include <iostream>
using namespace std;

struct Base {
    virtual void who() const { cout << "Base\\n"; }
    virtual ~Base() {}
};
struct Child : Base {
    void who() const override { cout << "Child\\n"; }
};

void byVal(Base b)        { b.who(); } // SLICES Child into a Base!
void byRef(const Base& b) { b.who(); } // Preserves Child vptr!

int main() {
    Child c;
    byVal(c);
    byRef(c);
    return 0;
}`,expectedOutput:`Base
Child`,whyItWorks:"Passing `c` by value to `byVal(Base b)` constructs a brand-new `Base` object, slicing off `Child` and binding `b.who()` to `Base`; passing by `const Base&` keeps `c` intact."},{label:"Practical Scenario: Pure Virtual Function with Out-of-Class Default Body",code:`#include <iostream>
using namespace std;

struct Logger {
    virtual void log(const char* msg) = 0;
    virtual ~Logger() {}
};
void Logger::log(const char* msg) { cout << "[LOG] " << msg << "\\n"; }

struct ConsoleLogger : Logger {
    void log(const char* msg) override { Logger::log(msg); } // Reuses base helper!
};

int main() {
    ConsoleLogger cl;
    Logger& ref = cl;
    ref.log("Ready");
    return 0;
}`,expectedOutput:"[LOG] Ready",whyItWorks:"`Logger` remains abstract because of `= 0`, yet subclasses can explicitly call `Logger::log(msg)` to reuse shared default logic."}],symbolBreakdown:[{symbol:"= 0;",meaning:"Pure specifier marking a method abstract; subclass MUST override or remain abstract itself."},{symbol:"`Shape*` / `Shape&`",meaning:"Valid pointer/reference to an abstract base; avoids Object Slicing."},{symbol:"Virtual Destructor",meaning:"Essential in every abstract interface so heap objects delete completely."}],rememberHook:"One `= 0` makes a class Abstract (cannot construct directly, pointers OK). Zero `= 0` overrides left = Concrete class!",checkQuestion:"What is Object Slicing and how do you avoid it, and can a pure virtual function still have a body?"},{title:"Under the Hood: `vptr`, `vtable`, and Why No `virtual static` or `virtual Ctor`",subtopics:["Per-Class vtable (Array of Function Pointers)","Per-Object Hidden vptr & sizeof Increase","Why static Functions Cannot Be virtual (No this/vptr)","Why Constructors Cannot Be virtual (vptr Not Initialized Yet)","Virtual Calls Inside Constructors & Destructors"],analogy:"Every object of a polymorphic class carries one invisible secret pointer (`vptr`, 4 or 8 bytes) pointing to its class's shared dispatch menu (`vtable`). That explains BOTH exam rules effortlessly: (1) Why can't `static` be `virtual`? Because `static` has no object (`this`), so it has no `vptr` menu! (2) Why can't a Constructor be `virtual`? Because the constructor is what WRITES the `vptr` in the first place!",explanation:"Under the hood, whenever a class defines or inherits at least one `virtual` method, the compiler builds ONE static **vtable** (table of function pointers) per class in read-only memory and silently inserts a hidden **`vptr`** pointer inside every object of that class—which increases `sizeof(Class)` by one pointer (`4` or `8` bytes). When `p->speak()` runs, the CPU follows `p->vptr[slot]` to jump to the active override. This layout immediately explains two classic rules: `static` methods cannot be `virtual` because they have no `this` object (and therefore no `vptr`), and constructors cannot be `virtual` because the constructor itself initializes `vptr`! Also beware calling a `virtual` method *inside* a constructor or destructor: while `Base()` runs, `Derived` isn't constructed yet, and while `~Base()` runs, `Derived` is already destroyed—so `vptr` points to `Base`'s vtable and calls `Base`'s version, NOT `Derived`'s!",snippet:`class Base {
public:
    // virtual static void f();   // ERROR: static has no 'this' or vptr!
    // virtual Base() {}          // ERROR: vptr is set UP by the ctor!
    virtual ~Base() {}            // OK & REQUIRED for safe delete p!
};`,examples:[{label:"Normal: Observing Hidden vptr Increasing sizeof(Class)",code:`#include <iostream>
using namespace std;

struct Plain   { int x; void f() {} };
struct Poly    { int x; virtual void f() {} };

int main() {
    cout << "sizeof(Plain)=" << sizeof(Plain)
         << " sizeof(Poly)=" << sizeof(Poly) << "\\n";
    return 0;
}`,expectedOutput:"sizeof(Plain)=4 sizeof(Poly)=16 (or 8 on 32-bit)",whyItWorks:"`Plain` holds only `int x` (`4` bytes), whereas adding `virtual void f()` inserts a hidden `vptr` (`8` bytes on 64-bit, padded to `16` bytes total)."},{label:"Edge/Gotcha Trap: Virtual Call Inside Base Constructor Calls Base Version",code:`#include <iostream>
using namespace std;

struct Base {
    Base() { init(); } // Calls Base::init(), NOT Derived::init()!
    virtual void init() { cout << "Base::init\\n"; }
    virtual ~Base() {}
};
struct Derived : Base {
    void init() override { cout << "Derived::init\\n"; }
};

int main() {
    Derived d;
    return 0;
}`,expectedOutput:"Base::init",whyItWorks:"During `Base()`, `Derived` fields aren't initialized yet, so C++ sets `vptr` to `Base`'s vtable; calling `Derived::init()` prematurely would touch uninitialized `Derived` state."},{label:"Practical Scenario: Virtual Clone Pattern Replacing Virtual Constructors",code:`#include <iostream>
using namespace std;

struct Doc {
    virtual Doc* clone() const = 0; // Virtual copy idiom!
    virtual void type() const = 0;
    virtual ~Doc() {}
};
struct Pdf : Doc {
    Doc* clone() const override { return new Pdf(*this); }
    void type() const override { cout << "PDF\\n"; }
};

int main() {
    Doc* a = new Pdf();
    Doc* b = a->clone(); // Polymorphic copy without knowing concrete type!
    b->type();
    delete a; delete b;
    return 0;
}`,expectedOutput:"PDF",whyItWorks:"Since constructors cannot be `virtual`, C++ uses a virtual `clone()` method returning `new Concrete(*this)` to copy an object polymorphically through a `Base*` pointer."}],symbolBreakdown:[{symbol:"vptr",meaning:"Hidden per-object pointer added whenever a class has at least 1 `virtual` method (increases `sizeof`)."},{symbol:"vtable",meaning:"Static array of function pointers generated once per class containing `virtual` methods."}],rememberHook:"No `virtual static` (no `this`). No `virtual ctor` (`vptr` not built yet). YES `virtual ~dtor` (destroy bottom-up safely!).",checkQuestion:"Why does `sizeof(Poly)` grow when you add a `virtual` function, and why do `virtual` calls inside `Base()` invoke `Base`'s method instead of `Derived`'s?"}],memoryHooks:[{question:"Why does `delete basePtr;` cause Undefined Behavior / memory leak if `~Base()` is NOT `virtual`?",answer:"Without `virtual`, `delete basePtr` uses early binding on the `Base*` type and ONLY executes `~Base()`, skipping `~Derived()` completely!"},{question:"Can an Abstract Class have a constructor and non-virtual concrete methods?",answer:"Yes! Derived constructors call the abstract Base constructor to initialize Base fields, and concrete helper methods work normally."},{question:"What happens to `sizeof(Obj)` the moment you add a single `virtual` function to an otherwise empty class?",answer:"Its size grows (typically from 1 byte to 4 or 8 bytes) because the object must store the hidden `vptr` pointing to its `vtable`."},{question:"Can a Pure Virtual function (`= 0`) ever have a body in C++?",answer:"Yes, outside the class (`void Base::f() { ... }`), though the class STILL remains abstract and Derived classes must still override it (calling `Base::f()` explicitly if they want)."}],predictBeforeRun:{prompt:"Notice `greet()` is NON-virtual while `area()` IS `virtual`. What does `p->greet()` + `p->area()` print?",brokenCode:`#include <iostream>
using namespace std;

class Shape {
public:
    void greet() const { cout << "Shape:"; }
    virtual int area() const { return 0; }
    virtual ~Shape() {}
};

class Square : public Shape {
    int s;
public:
    Square(int n) : s(n) {}
    void greet() const { cout << "Square:"; }
    int area() const override { return s * s; }
};

int main() {
    Shape* p = new Square(5);
    p->greet();
    cout << p->area() << endl;
    delete p;
    return 0;
}`,fixedCode:"// Mark greet() virtual in Shape if you want Square::greet() dynamically.",options:["Square:25","Shape:0","Shape:25","Compile error: cannot call Square methods through Shape*"],correctIndex:2,explanation:"`greet()` is NOT `virtual`, so `p->greet()` uses Early Binding on `Shape*` and prints `Shape:`. `area()` IS `virtual`, so `p->area()` follows `vptr` to `Square::vtable` and returns `25`!"},visualizerSteps:[{step:1,line:20,caption:"`Shape* p = new Square(5);` creates a `Square` on the Heap containing a hidden `vptr` pointing to `Square::vtable` and field `s = 5`.",codeExcerpt:"Shape* p = new Square(5);",cells:[{id:"v-p",name:"p",type:"Shape*",value:"0xA00",address:"0x120",region:"stack",pointsTo:"v-sq",note:"Static type is Shape*"},{id:"v-sq",name:"Heap Square [vptr | s]",type:"Square",value:"[->Square::vtable | s=5]",address:"0xA00",region:"heap",pointsTo:"v-vt"},{id:"v-vt",name:"Square::vtable",type:"fn*[]",value:"[&Square::area, &Square::~Square]",address:"0x040",region:"static",note:"Shared by all Squares"}]},{step:2,line:21,caption:"`p->greet()` has NO vtable slot -> compiler hardcodes `Shape::greet(p)` (`Shape:`). `p->area()` reads `p->vptr[0]` -> jumps to `Square::area` (`25`).",codeExcerpt:"p->greet(); cout << p->area();",cells:[{id:"v-call1",name:"Early Bind: greet()",type:"direct",value:"Shape::greet()",address:"0x010",region:"static",note:"Ignores real type"},{id:"v-call2",name:"Late Bind: area()",type:"vptr[0]",value:"Square::area() -> 25",address:"0x040",region:"static",note:"Dynamic dispatch!"}],abiNote:"Because ~Shape() is virtual, delete p dispatches via vtable slot [1] -> runs ~Square() first, then ~Shape()."}],parsons:{prompt:"Order the lines to create an Abstract `Payroll` interface (`= 0` + `virtual ~Payroll`) and a concrete `Salaried` subclass.",lines:["class Employee {","public:","    virtual int pay() const = 0;","    virtual ~Employee() {}","};","class Salaried : public Employee {","    int monthly;","public:","    Salaried(int m) : monthly(m) {}","    int pay() const override { return monthly; }","};"],correctOrder:[0,1,2,3,4,5,6,7,8,9,10],hint:"Define the abstract base `Employee` with `= 0` and `virtual ~Employee() {}`, then inherit `Salaried` and override `pay()`."},challenge:{title:"Polymorphic Shape Area Dispatcher (`Shape*` + Pure Virtual)",prompt:"Build an Abstract Base Class `Shape` with:\n- `virtual int area() const = 0;`\n- `virtual ~Shape() {}`\n\nDerive two concrete classes:\n1. `Rect(int w, int h)` -> `area()` returns `w * h`.\n2. `Tri(int b, int h)` -> `area()` returns `(b * h) / 2`.\n\nIn `main()`, read `n`, then `n` commands (`R w h` or `T b h`). Store each allocated `new Rect(...)` or `new Tri(...)` inside `Shape* shapes[50];` (base pointer array!). Sum all areas polymorphically (`total += shapes[i]->area()`), print each individual area separated by spaces on line 1 (or trailing newline), print `total` on line 2, and `delete shapes[i];` for every object cleanly.",starterFiles:{"main.cpp":`#include <iostream>
using namespace std;

// TODO: Abstract class Shape with virtual area() = 0 and virtual ~Shape() {}
// TODO: Rect and Tri classes overriding area()

int main() {
    int n;
    if (!(cin >> n)) return 0;

    Shape* shapes[50];
    for (int i = 0; i < n; i++) {
        char kind;
        int a, b;
        cin >> kind >> a >> b;
        // TODO: allocate Rect or Tri into shapes[i]
    }

    int total = 0;
    for (int i = 0; i < n; i++) {
        int ar = shapes[i]->area();
        total += ar;
        cout << ar << (i + 1 == n ? "\\n" : " ");
    }
    cout << total << "\\n";

    for (int i = 0; i < n; i++) {
        delete shapes[i];
    }
    return 0;
}
`},solutionCode:`#include <iostream>
using namespace std;

class Shape {
public:
    virtual int area() const = 0;
    virtual ~Shape() {}
};

class Rect : public Shape {
    int w, h;
public:
    Rect(int a, int b) : w(a), h(b) {}
    int area() const override { return w * h; }
};

class Tri : public Shape {
    int b, h;
public:
    Tri(int base, int height) : b(base), h(height) {}
    int area() const override { return (b * h) / 2; }
};

int main() {
    int n;
    if (!(cin >> n)) return 0;

    Shape* shapes[50];
    for (int i = 0; i < n; i++) {
        char kind;
        int a, b;
        cin >> kind >> a >> b;
        if (kind == 'R') shapes[i] = new Rect(a, b);
        else shapes[i] = new Tri(a, b);
    }

    int total = 0;
    for (int i = 0; i < n; i++) {
        int ar = shapes[i]->area();
        total += ar;
        cout << ar << (i + 1 == n ? "\\n" : " ");
    }
    cout << total << "\\n";

    for (int i = 0; i < n; i++) {
        delete shapes[i];
    }
    return 0;
}
`,testCases:[{id:"tc-12-1",tier:"basic",label:"Mixed Rectangles and Triangles",stdin:`3
R 4 5
T 6 4
R 3 3`,expectedStdout:`20 12 9
41
`},{id:"tc-12-2",tier:"edge",label:"Single shape",stdin:`1
T 10 3`,expectedStdout:`15
15
`},{id:"tc-12-3",tier:"stress",label:"Multiple mixed shapes",stdin:`5
R 10 10
T 8 5
R 2 7
T 4 4
R 1 9`,expectedStdout:`100 20 14 8 9
151
`,isHidden:!0}],localSanitizerCommand:"clang++ -Wall -Wextra -std=c++17 -fsanitize=address main.cpp -o app && ./app",bugTag:"memory-leak"},auditAi:{title:"Catch Three Polymorphism Traps",context:"Find the lines causing compile error, object slicing / leak, or missing override in this snippet.",lines:["class Plugin {","public:","    virtual void run() = 0;","    ~Plugin() {}","};","class Audio : public Plugin {","public:","    void run() override {}","};","void boot(Plugin p) { p.run(); }"],acceptedLines:[3,9],explanation:"Line 4 (`~Plugin() {}`) is NOT `virtual`, so deleting an `Audio` through a `Plugin*` leaks any resources `Audio` owns. Line 10 (`void boot(Plugin p)`) fails to compile AND tries to pass an Abstract class by value (Object Slicing!)—it MUST take `Plugin& p` or `Plugin* p`.",fixSnippet:`virtual ~Plugin() {}
void boot(Plugin& p) { p.run(); }`,bugTag:"object-lifetime"},feynman:{question:"Explain how `vptr` and `vtable` achieve Late Binding when calling `basePtr->draw()`, why a virtual destructor is mandatory in polymorphic bases, and why `virtual` cannot decorate `static` methods or constructors.",rubricKeywords:["vtable","vptr","destructor","constructor"],sampleChecklist:["Explained `vptr` (per-object pointer) -> `vtable` (per-class function table) resolving the true dynamic type at runtime.","Explained that without `virtual ~Base()`, `delete basePtr` only runs `~Base()` and skips `~Derived()`.","Explained why `static` (no `this`/`vptr`) and constructors (`vptr` not initialized yet) cannot be `virtual`."]},drawers:{oaPatterns:['Favorite exam question: "Can an abstract class be instantiated? Can we have a pointer/reference to it?" -> No object (`Shape s;`), YES pointer/reference (`Shape* p;`).',"If a Derived class does NOT override ALL pure virtual functions of its Base, the Derived class ALSO becomes abstract!"],underTheHood:["Every `virtual` call costs one pointer load (`obj->vptr`), one indexed table lookup (`vptr[slot]`), and an indirect call—tiny (~1–2 ns), so use `virtual` whenever runtime polymorphism is needed.","Calling a virtual method inside a constructor calls the current class's version, NOT any subclass override, because the subclass hasn't been constructed yet!"]}}],a=[{id:"ch-13",chapterNumber:13,trackId:4,title:"Generic Programming: Function & Class Templates",subtitle:"Templates: template <class T>, Multiple Type Params, Static Instantiation & Template Specialization",mentalModel:"Think of a C++ template as a rubber stamp / cookie cutter for code: instead of writing `maxInt()`, `maxFloat()`, and `maxString()` by hand, you write ONE blueprint `template <class T> T myMax(T a, T b)` and whenever you call `myMax(3, 7)` or `myMax(2.5, 9.1)`, the compiler stamps out a separate type-checked C++ function for that exact type automatically!",keyTakeaways:["`template <class T>` and `template <typename T>` mean the EXACT same thing when declaring template type parameters (`T` is a placeholder filled at compile time).","Templates support multiple parameters (`template <class T1, class T2>`) and non-type arguments (`template <class T, int SIZE>`), letting you build type-safe fixed containers like `Stack<int, 100>`.","Instantiation Trap: Each distinct type gets its OWN compiled copy! That means `Box<int>::count` and `Box<double>::count` are TWO SEPARATE `static` variables!","Non-template overload beats template: if you provide BOTH `void print(int x)` and `template <class T> void print(T x)`, calling `print(5)` picks the exact `int` function; calling `print<int>(5)` forces the template.","Unlike normal `.cpp`/`.h` functions, template definitions belong in headers because the compiler must see the full template body at every call site to stamp out code."],conceptSteps:[{title:"Function Templates (`template <class T>`) & Multiple Parameters",subtopics:["DRY Principle & template <class T> vs <typename T>","Compile-Time Type Deduction","Explicit Type Argument (<double>)","Multiple Type Parameters (<class T1, class T2>)","Header Visibility Rule for Templates"],analogy:'Writing `swapInt(int&, int&)`, `swapDouble(double&, double&)`, and `swapChar(char&, char&)` violates DRY ("Don\'t Repeat Yourself"). A Function Template lets you write ONE `mySwap(T& a, T& b)` where the compiler substitutes `T` wherever you use it.',explanation:"A **Function Template** starts with `template <class T>` (or identically `template <typename T>`) where `T` is a compile-time placeholder, NOT a runtime variant type. When you call `myMax(10, 25)`, the compiler inspects both arguments, deduces `T = int`, and secretly generates a full type-checked `int myMax(int, int)` function binary; calling `myMax(2.5, 9.1)` stamps out a second `double` version automatically! Watch out for mixed argument types: calling `myMax(3, 7.5)` fails deduction because `3` asks for `T = int` while `7.5` asks for `T = double`. You solve that either by forcing the type explicitly at the call site (`myMax<double>(3, 7.5)`) or by declaring multiple template parameters (`template <class T1, class T2>`). Unlike normal `.cpp` functions, template definitions must stay visible in headers because the compiler needs the full body at every call site to stamp out concrete versions.",snippet:`#include <iostream>
using namespace std;

template <class T>
T myMax(T a, T b) {
    return (a > b) ? a : b;
}

template <class T1, class T2>
void showPair(T1 first, T2 second) {
    cout << "(" << first << ", " << second << ")\\n";
}

int main() {
    cout << myMax(10, 25) << "\\n";         // Deduced T = int
    cout << myMax<double>(3, 7.5) << "\\n"; // Explicit T = double (mixed args!)
    showPair(101, "Alice");                 // T1 = int, T2 = const char*
    return 0;
}`,examples:[{label:"Normal: Generic Swap Working on Both int and string",code:`#include <iostream>
#include <string>
using namespace std;

template <typename T>
void mySwap(T& a, T& b) {
    T tmp = a; a = b; b = tmp;
}

int main() {
    int x = 5, y = 9;
    string s1 = "Hi", s2 = "Bye";
    mySwap(x, y);
    mySwap(s1, s2);
    cout << x << "," << y << " | " << s1 << "," << s2 << "\\n";
    return 0;
}`,expectedOutput:"9,5 | Bye,Hi",whyItWorks:"The compiler stamps out two separate functions (`mySwap<int>` and `mySwap<string>`) from one template blueprint, both modifying caller variables via references."},{label:"Edge/Gotcha Trap: Mixed Argument Types Solved with Explicit <double>",code:`#include <iostream>
using namespace std;

template <class T>
T pickMax(T a, T b) { return (a > b) ? a : b; }

int main() {
    // pickMax(3, 7.5);         // ERROR: conflicting deduction (int vs double)!
    cout << pickMax<double>(3, 7.5) << "\\n";
    return 0;
}`,expectedOutput:"7.5",whyItWorks:"Passing `<double>` explicitly turns off deduction and tells the compiler to instantiate `pickMax<double>`, cleanly promoting `3` to `3.0`."},{label:"Practical Scenario: Heterogeneous Key-Value Printer with Two Type Params",code:`#include <iostream>
#include <string>
using namespace std;

template <class K, class V>
void logEntry(const K& key, const V& val) {
    cout << "[" << key << "] => " << val << "\\n";
}

int main() {
    logEntry("CPU", 92.5);
    logEntry(404, "Not Found");
    return 0;
}`,expectedOutput:`[CPU] => 92.5
[404] => Not Found`,whyItWorks:"Using two independent placeholders `K` and `V` lets the first and second arguments deduce completely different types simultaneously."}],symbolBreakdown:[{symbol:"template <class T>",meaning:"Declares a generic type placeholder `T` (identical to `template <typename T>`)."},{symbol:"myMax<double>(3, 7.5)",meaning:"Explicit template instantiation at call site when `int` & `double` otherwise conflict."},{symbol:"template <class T1, class T2>",meaning:"Allows different types for parameters (e.g., key and value)."}],rememberHook:"Mixed arguments (`int`, `double`) break implicit deduction on a single `T`: write `fn<double>(a, b)` OR use two parameters `<class T1, class T2>`!",checkQuestion:"Why does `myMax(3, 7.5)` fail to compile with a single `T`, and what are the two clean ways to fix it?"},{title:"Class Templates (`Stack<T>`) & Out-of-Class Method Definitions",subtopics:["Generic Class Blueprints","Non-Type Template Parameters (int CAP = 50)","Default Template Arguments","Explicit <Type> Object Instantiation","Out-of-Class Method Syntax (template + Class<T>::)"],analogy:"A lunchbox factory can mold identical lunchboxes for `int` scores, `double` prices, or `string` names just by swapping the label on the blueprint: `Stack<int>` vs `Stack<string>`.",explanation:"A **Class Template** lets an entire data structure store any element type `T` with zero code duplication and full compile-time type safety. You can even mix type parameters with **non-type compile-time constants** (`template <class T, int CAP = 50>`) so `T arr[CAP]` lives directly inside the object without heap overhead, and supply default arguments (`= 50`) so `Stack<int>` uses capacity `50` automatically. Remember two strict syntax rules in classic C++: when declaring an object you MUST provide the type in angle brackets (`Stack<int> s;`, never `Stack s;`), and if you define any member method OUTSIDE the class body, you MUST repeat the full `template <class T, int CAP>` header above it AND qualify the class name as `Stack<T, CAP>::push(...)`.",snippet:`template <class T, int CAP = 50>
class Stack {
    T arr[CAP];
    int topIdx;
public:
    Stack() : topIdx(-1) {}
    void push(const T& x);
    T pop() { return arr[topIdx--]; }
    bool empty() const { return topIdx < 0; }
};

// Out-of-class member definition REQUIRES template header + Stack<T, CAP>::
template <class T, int CAP>
void Stack<T, CAP>::push(const T& x) {
    if (topIdx + 1 < CAP) arr[++topIdx] = x;
}`,examples:[{label:"Normal: Generic Stack<int> and Stack<string> from One Class Template",code:`#include <iostream>
#include <string>
using namespace std;

template <class T, int CAP = 10>
class Stack {
    T arr[CAP];
    int topIdx = -1;
public:
    void push(const T& x) { if (topIdx + 1 < CAP) arr[++topIdx] = x; }
    T pop() { return arr[topIdx--]; }
};

int main() {
    Stack<int> nums;
    Stack<string, 4> words;
    nums.push(10); nums.push(20);
    words.push("C++");
    cout << nums.pop() << " " << words.pop() << "\\n";
    return 0;
}`,expectedOutput:"20 C++",whyItWorks:"`Stack<int>` uses the default `CAP = 10` while `Stack<string, 4>` overrides `CAP = 4`, generating two distinct type-safe stack classes."},{label:"Edge/Gotcha Trap: Out-of-Class Method Requires Full template + <T, CAP>::",code:`#include <iostream>
using namespace std;

template <class T, int CAP>
class Buffer {
    T data[CAP];
public:
    void set(int i, T val);
    T get(int i) const { return data[i]; }
};

template <class T, int CAP>
void Buffer<T, CAP>::set(int i, T val) { data[i] = val; }

int main() {
    Buffer<double, 3> b;
    b.set(0, 3.14);
    cout << b.get(0) << "\\n";
    return 0;
}`,expectedOutput:"3.14",whyItWorks:"Omitting `template <class T, int CAP>` or writing `Buffer::set` instead of `Buffer<T, CAP>::set` fails to compile; repeating both links the definition cleanly."},{label:"Practical Scenario: Fixed-Size Generic Ring/Pair Box with Default Type",code:`#include <iostream>
using namespace std;

template <class T1 = int, class T2 = double>
struct Pair {
    T1 first;
    T2 second;
    void print() const { cout << first << ":" << second << "\\n"; }
};

int main() {
    Pair<> def{7, 2.5};          // Uses default int, double
    Pair<char, int> custom{'A', 99};
    def.print();
    custom.print();
    return 0;
}`,expectedOutput:`7:2.5
A:99`,whyItWorks:"Default template type parameters let `Pair<>` fall back to `Pair<int, double>`, while `Pair<char, int>` overrides both cleanly."}],symbolBreakdown:[{symbol:"template <class T, int CAP = 50>",meaning:"Mixes a type parameter `T` with a compile-time integer constant `CAP` (default `50`)."},{symbol:"Stack<int> s;",meaning:"Explicitly instantiates the `Stack` class template for `int`."},{symbol:"Stack<T, CAP>::push",meaning:"Required scope qualification when writing a template method outside its class."}],rememberHook:"Every Class Template method defined outside needs TWO tags: `template <class T>` above AND `ClassName<T>::` on the name!",checkQuestion:"What two pieces of syntax are mandatory whenever you define a class template method outside its class body?"},{title:"Separate `static` Members per Type, Overload Priority & Specialization",subtopics:["Separate Static Storage per Instantiation","Out-of-Class Static Template Definition","Non-Template Function Overload Priority","Forcing Template with fn<int>()","Explicit Template Specialization (template <>)"],analogy:"When `Counter<T>` is stamped for `int` and again for `double`, the compiler generates TWO completely distinct C++ classes (`Counter_int` and `Counter_double`). Therefore `Counter<int>::hits` and `Counter<double>::hits` have SEPARATE memory addresses!",explanation:"Because a template is a code generator, every unique type argument produces an independent compiled class with its own `static` variables—so incrementing `Tracker<int>::created` never touches `Tracker<double>::created`, and the external static definition itself needs `template <class T> int Tracker<T>::created = 0;`. When resolving calls, C++ obeys a strict priority rule: if BOTH a regular non-template function (`void show(int)`) and a function template (`template <class T> void show(T)`) match equally well, the compiler picks the **exact non-template function** first (unless you explicitly force the template with `show<int>(5)`). Finally, when one specific type needs special logic—such as comparing `const char*` C-strings with `strcmp` instead of comparing pointer addresses—you write an **Explicit Template Specialization** starting with `template <>`.",snippet:`template <class T>
class Tracker {
public:
    static int created;
    Tracker() { created++; }
};
template <class T>
int Tracker<T>::created = 0;

// Tracker<int> a, b;   -> Tracker<int>::created == 2
// Tracker<double> c;   -> Tracker<double>::created == 1 (SEPARATE static var!)`,examples:[{label:"Normal: Independent static Counters per Instantiated Type",code:`#include <iostream>
using namespace std;

template <class T>
struct Tracker {
    static int count;
    Tracker() { count++; }
};
template <class T> int Tracker<T>::count = 0;

int main() {
    Tracker<int> a, b;
    Tracker<double> c;
    cout << Tracker<int>::count << " " << Tracker<double>::count << "\\n";
    return 0;
}`,expectedOutput:"2 1",whyItWorks:"`Tracker<int>` and `Tracker<double>` compile into two separate classes, so `a` and `b` share `Tracker<int>::count` (`2`) while `c` increments `Tracker<double>::count` (`1`)."},{label:"Edge/Gotcha Trap: Non-Template Overload Beats Template by Default",code:`#include <iostream>
using namespace std;

void show(int x) { cout << "Exact int: " << x << "\\n"; }

template <class T>
void show(T x) { cout << "Template: " << x << "\\n"; }

int main() {
    show(5);       // Calls non-template!
    show<int>(5);  // Forces template!
    show(3.5);     // Calls template (T = double)
    return 0;
}`,expectedOutput:`Exact int: 5
Template: 5
Template: 3.5`,whyItWorks:"Overload resolution prefers an exact non-template match (`void show(int)`) over generating a template instance, unless `<int>` explicitly requests the template."},{label:"Practical Scenario: Explicit Specialization (template <>) for const char*",code:`#include <iostream>
#include <cstring>
using namespace std;

template <class T>
bool sameVal(T a, T b) { return a == b; }

template <>
bool sameVal<const char*>(const char* a, const char* b) {
    return strcmp(a, b) == 0;
}

int main() {
    char s1[] = "hi", s2[] = "hi";
    cout << sameVal(4, 4) << " " << sameVal<const char*>(s1, s2) << "\\n";
    return 0;
}`,expectedOutput:"1 1",whyItWorks:"Generic `a == b` on `const char*` would compare two different array addresses (`0`), whereas `template <>` swaps in `strcmp` for C-strings while keeping `==` for numbers."}],symbolBreakdown:[{symbol:"Tracker<int>::created",meaning:"Each instantiated type `T` allocates its own independent `static` variable."},{symbol:"template <>",meaning:"Explicit template specialization overriding behavior for one specific concrete type."}],rememberHook:"One blueprint -> N separate generated classes (`int` != `double`), so N separate `static` variables!",checkQuestion:"If both `void f(int)` and `template <class T> void f(T)` exist, which runs for `f(10)`, and why do `Tracker<int>::count` and `Tracker<double>::count` not share memory?"}],memoryHooks:[{question:"Is there any difference between `template <class T>` and `template <typename T>` here?",answer:"No! For template type parameters, `class` and `typename` are 100% interchangeable."},{question:"If `Box<int>` runs 3 times and `Box<float>` runs 2 times, what are `Box<int>::count` and `Box<float>::count`?",answer:"3 and 2! Each template specialization (`Box<int>` vs `Box<float>`) gets its own separate `static` variable."},{question:"Why does `myMax(3, 4.5)` fail to compile if `template <class T> T myMax(T a, T b)` takes a single `T`?",answer:"Because parameter 1 deduces `T = int` and parameter 2 deduces `T = double`—conflicting deductions! Call `myMax<double>(3, 4.5)` or use two type parameters `<class T1, class T2>`."},{question:"When both `void show(int)` and `template <class T> void show(T)` exist, which runs for `show(42)`?",answer:"The exact non-template function `void show(int)` wins unless you force `show<int>(42)`."}],predictBeforeRun:{prompt:"Trace `Box<int>` and `Box<char>` sharing a template `static int hits` variable. What does `main()` print?",brokenCode:`#include <iostream>
using namespace std;

template <class T>
class Box {
public:
    static int hits;
    Box() { hits++; }
};
template <class T>
int Box<T>::hits = 0;

int main() {
    Box<int> a, b, c;
    Box<char> d;
    cout << Box<int>::hits << " " << Box<char>::hits << endl;
    return 0;
}`,fixedCode:"// Valid Classic C++! Each instantiated class gets its own static counter.",options:["4 4","3 1","1 3","Compile error: static members cannot appear inside templates"],correctIndex:1,explanation:"`Box<int>` and `Box<char>` stamp out TWO independent classes! Constructing `a, b, c` increments `Box<int>::hits` to `3`, while `d` increments `Box<char>::hits` to `1`."},visualizerSteps:[{step:1,line:14,caption:"At compile time, `Box<int> a, b, c;` stamps out `class Box_int` with its own `Box<int>::hits` slot in static memory.",codeExcerpt:"Box<int> a, b, c;",cells:[{id:"v-hi",name:"Box<int>::hits",type:"static int",value:"3",address:"0x080",region:"static",note:"Belongs ONLY to Box<int>"}]},{step:2,line:15,caption:"`Box<char> d;` stamps out a SECOND class `Box_char` with its own independent static slot `Box<char>::hits = 1`.",codeExcerpt:"Box<char> d;",cells:[{id:"v-hi",name:"Box<int>::hits",type:"static int",value:"3",address:"0x080",region:"static"},{id:"v-hc",name:"Box<char>::hits",type:"static int",value:"1",address:"0x084",region:"static",note:"Separate address!"}]}],parsons:{prompt:"Arrange the lines to define a generic `Pair<K, V>` class template with an out-of-class constructor and getter.",lines:["template <class K, class V>","class Pair {","    K key;","    V val;","public:","    Pair(K k, V v);","    V getVal() const { return val; }","};","template <class K, class V>","Pair<K, V>::Pair(K k, V v) : key(k), val(v) {}"],correctOrder:[0,1,2,3,4,5,6,7,8,9],hint:"Start with `template <class K, class V>` and `class Pair`, close with `};`, then repeat `template <class K, class V>` before `Pair<K, V>::Pair(...)`."},challenge:{title:"Generic `Stack<T>` & `arrayMax<T>` Template Toolbox",prompt:'Implement two Classic C++ templates:\n1. Function template `template <class T> T arrayMax(const T arr[], int n)` returning the maximum element of `arr` (`n >= 1`).\n2. Class template `template <class T> class Stack` holding up to 100 items with:\n   - `Stack() : topIdx(-1) {}`\n   - `void push(const T& val)`\n   - `T pop()` (returns popped top element)\n   - `int size() const { return topIdx + 1; }`\n\nIn `main()`, read `n`, then `n` integers (`int` array), then `m`, then `m` strings (`string` array). Push the integers into `Stack<int>` and read `m` strings into a `string` array + `Stack<string>`:\n- Line 1: `arrayMax(intArr, n)` followed by `" "` and all `Stack<int>` elements popped in LIFO order separated by spaces.\n- Line 2: `arrayMax(strArr, m)` followed by `" "` and all `Stack<string>` elements popped in LIFO order separated by spaces.',starterFiles:{"main.cpp":`#include <iostream>
#include <string>
using namespace std;

// TODO: template <class T> T arrayMax(const T arr[], int n)
// TODO: template <class T> class Stack (push, pop, size)

int main() {
    int n;
    if (!(cin >> n)) return 0;
    int nums[100];
    Stack<int> sInt;
    for (int i = 0; i < n; i++) {
        cin >> nums[i];
        sInt.push(nums[i]);
    }

    int m;
    cin >> m;
    string words[100];
    Stack<string> sStr;
    for (int i = 0; i < m; i++) {
        cin >> words[i];
        sStr.push(words[i]);
    }

    cout << arrayMax(nums, n);
    while (sInt.size() > 0) cout << " " << sInt.pop();
    cout << "\\n";

    cout << arrayMax(words, m);
    while (sStr.size() > 0) cout << " " << sStr.pop();
    cout << "\\n";
    return 0;
}
`},solutionCode:`#include <iostream>
#include <string>
using namespace std;

template <class T>
T arrayMax(const T arr[], int n) {
    T best = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > best) best = arr[i];
    }
    return best;
}

template <class T>
class Stack {
    T data[100];
    int topIdx;
public:
    Stack() : topIdx(-1) {}
    void push(const T& val) {
        if (topIdx + 1 < 100) data[++topIdx] = val;
    }
    T pop() {
        return data[topIdx--];
    }
    int size() const { return topIdx + 1; }
};

int main() {
    int n;
    if (!(cin >> n)) return 0;
    int nums[100];
    Stack<int> sInt;
    for (int i = 0; i < n; i++) {
        cin >> nums[i];
        sInt.push(nums[i]);
    }

    int m;
    cin >> m;
    string words[100];
    Stack<string> sStr;
    for (int i = 0; i < m; i++) {
        cin >> words[i];
        sStr.push(words[i]);
    }

    cout << arrayMax(nums, n);
    while (sInt.size() > 0) cout << " " << sInt.pop();
    cout << "\\n";

    cout << arrayMax(words, m);
    while (sStr.size() > 0) cout << " " << sStr.pop();
    cout << "\\n";
    return 0;
}
`,testCases:[{id:"tc-13-1",tier:"basic",label:"Ints and strings max + LIFO stack pop",stdin:`3
10 40 25
3
alpha zebra mango`,expectedStdout:`40 25 40 10
zebra mango zebra alpha
`},{id:"tc-13-2",tier:"edge",label:"Single element each",stdin:`1
-7
1
oops`,expectedStdout:`-7 -7
oops oops
`},{id:"tc-13-3",tier:"stress",label:"Larger mixed batch",stdin:`5
5 1 9 3 7
4
cat dog bat ant`,expectedStdout:`9 7 3 9 1 5
dog ant bat dog cat
`,isHidden:!0}],localSanitizerCommand:"clang++ -Wall -Wextra -std=c++17 main.cpp -o app && ./app",bugTag:"linker-syntax"},auditAi:{title:"Fix Broken Template Syntax & Deduction Conflict",context:"Debug the template declaration and deduction bugs in this snippet.",lines:["template <class T>","T addSame(T a, T b) { return a + b; }","template <class T>","class Box {","    T x;","public:","    void set(T v);","};","void Box<T>::set(T v) { x = v; }","int main() { return (int)addSame(3, 4.5); }"],acceptedLines:[8,9],explanation:"Line 9 (`void Box<T>::set(T v)`) forgot `template <class T>` right above the out-of-class member definition. Line 10 (`addSame(3, 4.5)`) passes both an `int` and a `double` for a single `T`, failing template argument deduction (`addSame<double>(3, 4.5)` fixes it).",fixSnippet:`template <class T>
void Box<T>::set(T v) { x = v; }
// and call: addSame<double>(3, 4.5);`,bugTag:"linker-syntax"},feynman:{question:"Explain how C++ compiles a Function/Class Template when called with two different types (`int` and `double`), including what happens to any `static` variables inside a class template.",rubricKeywords:["compile time","instantiate","separate","static"],sampleChecklist:["Explained that templates are compile-time blueprints—the compiler stamps out concrete versions only for the types actually used.","Explained that `Box<int>` and `Box<double>` produce distinct generated classes.","Stated that each instantiated class gets its own independent copy of any `static` data member."]},drawers:{oaPatterns:["Classic template quiz: why does `template <class T> T max(T, T)` fail on `max(5, 3.2)`? Because C++ template deduction does NOT perform implicit conversions—you must write `max<double>(5, 3.2)` or use two type parameters.","Class template syntax check: `Stack s;` without `<int>` fails in Classic C++!"],underTheHood:["Template instantiation happens during compilation before linking. If you instantiate `Stack<int>` in 5 `.cpp` files, the linker merges identical weak template symbols cleanly.","Watch out for code bloat: instantiating a huge class template for 20 different types generates 20 copies of its compiled methods in the binary."]}},{id:"ch-14",chapterNumber:14,trackId:4,title:"Exception Handling, File Streams (<fstream>) & Architectural UML",subtitle:"Exceptions & File I/O: try/throw/catch, Standard <exception>, Streams, Random Seek & Package/Component/Deployment UML",mentalModel:"Exceptions separate normal logic from disaster recovery: when a deep helper hits an impossible error (`throw`), execution cleanly unwinds the stack—running destructors automatically (C++ RAII, so you don't even need Java's `finally`!)—until it lands in the matching `catch` net. Streams treat keyboard, screen, and disk files identically as byte pipes (`cin`/`cout`/`ifstream`/`ofstream`), and Package/Component/Deployment UML diagrams map folders, binaries, and physical servers.",keyTakeaways:["Exception syntax: `try { ... throw err; } catch (const DerivedEx& e) { ... } catch (...) { ... }`. Always put SPECIFIC `catch` handlers BEFORE general/base handlers and ALWAYS put `catch(...)` LAST.","Re-throwing & C++ vs Java: inside a `catch`, write bare `throw;` (NOT `throw e;`, which slices subclasses!) to forward the exact original exception upward. Standard C++ uses **RAII destructors** instead of Java `throws` clauses or `finally` blocks (`try`/`catch` is pure C++).","Standard `<exception>` hierarchy: `std::exception` -> `bad_alloc`, `logic_error` (`out_of_range`, `invalid_argument`), `runtime_error`. Custom exceptions inherit `public exception` and override `const char* what() const throw() { ... }` (or `noexcept` in C++11+).","File Streams (`<fstream>`, runnable C++ header vs old Turbo `<fstream.h>`): `ofstream` writes (`ios::out`), `ifstream` reads (`ios::in`), `fstream` does both. Modes: `ios::app` (append), `ios::ate` (start at end, seekable), `ios::binary` (raw bytes via `write`/`read`), `ios::trunc` (wipe).","Random access cursors: `seekg` / `tellg` move/read the **get** (input) cursor; `seekp` / `tellp` move/read the **put** (output) cursor, using offsets from `ios::beg`, `ios::cur`, or `ios::end`. Check `eof()`, `fail()`, `bad()`, `good()`, and reset flags with `clear()`.","Architectural UML (Unit 4): **Package Diagram** groups classes into namespaces/folders (`<<import>>` public merge vs `<<access>>` private); **Component Diagram** shows deployable modules with lollipop (provided) & socket (required) interfaces; **Deployment Diagram** draws 3D Node cubes for hardware/servers hosting Artifacts."],conceptSteps:[{title:"`try / throw / catch`, Stack Unwinding & Custom `<exception>`",subtopics:["try / throw / catch Control Flow","Stack Unwinding & RAII Destructors","Catching Specific-First & Catch-All (...) Last","Catch by const Reference & Bare throw; Rethrow","Custom std::exception & what()"],analogy:"Imagine juggling balls on the 3rd floor (`helper()`): if one ball catches fire, you `throw` it straight into the safety net waiting on the 1st floor (`catch` in `main()`), and every staircase door (`}` destructors) slams shut cleanly along the way (Stack Unwinding)! Put small targeted nets ABOVE the giant catch-all net `catch (...)`, or the catch-all steals everything.",explanation:"C++ exception handling isolates normal execution inside `try { ... }`, signals synchronous runtime failures (`bad_alloc`, `out_of_range`, invalid input) with `throw`, and handles them inside `catch` blocks up the call stack. The instant `throw` executes, C++ walks backward out of active function frames (**Stack Unwinding**), automatically running destructors (`~Class()`) for every local stack object along the way—which is why C++ uses **RAII** destructors instead of Java's `finally` block or `throws` declarations! Always order `catch` blocks from most specific derived class down to `catch (const exception& e)` and place `catch (...)` strictly LAST so the catch-all doesn't swallow earlier handlers. Always catch objects by `const` reference (`const exception& e`) to prevent **Object Slicing**, and if a handler needs to pass the error upward, write bare `throw;` (NOT `throw e;`, which re-throws a sliced copy!). Custom exceptions inherit `public exception` and override `const char* what() const noexcept override`.",snippet:`#include <iostream>
#include <exception>
using namespace std;

class NegAmountEx : public exception {
public:
    const char* what() const noexcept override { return "Negative deposit!"; }
};

void deposit(int amt) {
    if (amt < 0) throw NegAmountEx(); // Specific custom exception
    if (amt == 0) throw 400;          // Primitive int throw
}

int main() {
    try {
        deposit(-10);
    } catch (const NegAmountEx& e) {
        cout << "Caught: " << e.what() << "\\n";
    } catch (int code) {
        cout << "Code: " << code << "\\n";
    } catch (...) {                   // Catch-all MUST be last!
        cout << "Unknown error\\n";
    }
    return 0;
}`,examples:[{label:"Normal: Custom std::exception Subclass & Ordered Catch Handlers",code:`#include <iostream>
#include <stdexcept>
using namespace std;

int safeDiv(int a, int b) {
    if (b == 0) throw runtime_error("Division by zero");
    return a / b;
}

int main() {
    try {
        cout << safeDiv(10, 0) << "\\n";
    } catch (const runtime_error& e) {
        cout << "Handled: " << e.what() << "\\n";
    } catch (...) {
        cout << "Fallback\\n";
    }
    return 0;
}`,expectedOutput:"Handled: Division by zero",whyItWorks:"`safeDiv` throws `runtime_error`; control jumps straight to `catch (const runtime_error& e)` before reaching `catch (...)`, printing `e.what()` without slicing."},{label:"Edge/Gotcha Trap: Stack Unwinding Runs RAII Destructors & Bare throw; Preserves Type",code:`#include <iostream>
#include <stdexcept>
using namespace std;

struct FileGuard {
    ~FileGuard() { cout << "RAII closed!\\n"; }
};

void inner() {
    FileGuard fg;
    throw out_of_range("bad index");
}

int main() {
    try {
        try { inner(); }
        catch (const exception&) { cout << "Logged\\n"; throw; } // Bare rethrow!
    } catch (const out_of_range& e) {
        cout << "Outer caught: " << e.what() << "\\n";
    }
    return 0;
}`,expectedOutput:`RAII closed!
Logged
Outer caught: bad index`,whyItWorks:"Unwinding out of `inner()` runs `~FileGuard()` automatically (replacing `finally`), and bare `throw;` preserves the true `out_of_range` type for the outer `catch`."},{label:"Practical Scenario: Catching Primitive & Fallback Errors Safely",code:`#include <iostream>
using namespace std;

void checkPin(int pin) {
    if (pin < 0) throw 401;
    if (pin == 0) throw "Zero PIN forbidden";
}

int main() {
    for (int p : {-1, 0}) {
        try { checkPin(p); }
        catch (int err) { cout << "Code " << err << "\\n"; }
        catch (...) { cout << "Catch-all triggered\\n"; }
    }
    return 0;
}`,expectedOutput:`Code 401
Catch-all triggered`,whyItWorks:"Integer `-1` matches `catch (int err)` cleanly, while the `const char*` thrown for `0` falls through to `catch (...)` at the end."}],symbolBreakdown:[{symbol:"try { ... }",meaning:"Protected block where thrown exceptions can jump directly to matching `catch` blocks."},{symbol:"catch (const NegAmountEx& e)",meaning:"Catches by `const` reference to prevent object slicing and avoid extra copies."},{symbol:"catch (...)",meaning:"Wildcard catch-all handler; MUST appear as the final `catch` block or it shadows later catches."},{symbol:"throw;",meaning:"Inside a `catch` block, rethrows the exact active exception preserving its true type."}],rememberHook:"Catch SPECIFIC first, BASE next, `catch(...)` LAST. Always catch exceptions by `const&`, and never worry about `finally` because C++ destructors unwind automatically!",checkQuestion:"Why is `throw;` better than `throw e;` inside a `catch (const exception& e)` block, and how does C++ replace Java's `finally`?"},{title:"File Streams (`<fstream>`), Open Modes & Error State Flags",subtopics:["ofstream / ifstream / fstream (<fstream>)","Open Modes (in, out, app, ate, trunc, binary)","is_open() Validation & Safe Read Loop (while (fin >> x))","Why while (!fin.eof()) Repeats Last Record","Stream Flags (good, eof, fail, bad) & clear()"],analogy:"`cin` and `cout` are streams bolted to the keyboard and terminal; `ifstream` and `ofstream` from `<fstream>` are the EXACT SAME pipes plugged into a disk file instead! You even use `<<` and `>>` and `getline()` the exact same way.",explanation:"Modern C++ uses `<fstream>` (never legacy `<fstream.h>`): `ofstream` writes to files (`ios::out` default), `ifstream` reads from files (`ios::in` default), and `fstream` supports both. Always verify `if (!fin.is_open())` immediately after opening so you don't silently read from a missing file. Master the mode flags: `ios::app` forces EVERY write to the end of the file, `ios::ate` starts at the end once yet lets you seek backward, `ios::trunc` wipes existing content (default for `ofstream`), and `ios::binary` disables newline translation for raw byte I/O. Most importantly, NEVER write `while (!fin.eof())` before extracting data: `eofbit` only turns `true` AFTER a read hits past the end of the file, causing your loop to process the previous variable a second time! Writing `while (fin >> val)` or `while (getline(fin, line))` attempts the read first and enters the body only when it succeeds; afterward, call `fin.clear()` to reset `eofbit`/`failbit` before re-seeking.",snippet:`#include <fstream>
using namespace std;

// 1. Write lines to a file:
ofstream fout("scores.txt", ios::out);
if (fout.is_open()) {
    fout << "Alice 95\\nBob 88\\n";
    fout.close();
}

// 2. Read cleanly until EOF (avoids the !fin.eof() duplicate-last-line bug!):
ifstream fin("scores.txt", ios::in);
string name; int sc;
while (fin >> name >> sc) {
    // Process each valid record
}
fin.clear(); // Resets eofbit/failbit before re-seeking!`,examples:[{label:"Normal: Reading Records Safely with StringStream / Stream Pattern",code:`#include <iostream>
#include <sstream>
#include <string>
using namespace std;

int main() {
    istringstream fin("Alice 95\\nBob 88\\n"); // Same istream extraction as ifstream!
    string name; int sc;
    while (fin >> name >> sc) {
        cout << name << ":" << sc << "\\n";
    }
    return 0;
}`,expectedOutput:`Alice:95
Bob:88`,whyItWorks:"`while (fin >> name >> sc)` tests the stream state AFTER attempting extraction, so when EOF is reached after `88`, the loop exits cleanly without printing `Bob` twice."},{label:"Edge/Gotcha Trap: Why while (!fin.eof()) Duplicates the Last Value",code:`#include <iostream>
#include <sstream>
using namespace std;

int main() {
    istringstream fin("10 20");
    int x = 0;
    while (!fin.eof()) {
        fin >> x; // After reading 20, eof() is STILL false! Next >> fails & leaves x=20!
        cout << x << " ";
    }
    return 0;
}`,expectedOutput:"10 20 20",whyItWorks:"Reading `20` stops right at the end without triggering `eofbit` yet, so the loop runs one extra time, `fin >> x` fails leaving `x == 20`, and `20` prints twice!"},{label:"Practical Scenario: Resetting Stream Error Flags with clear()",code:`#include <iostream>
#include <sstream>
using namespace std;

int main() {
    istringstream fin("42");
    int x;
    while (fin >> x) cout << "Read=" << x << " ";
    cout << "eof=" << fin.eof() << " ";
    fin.clear(); // Must clear eofbit/failbit before seeking back!
    fin.seekg(0, ios::beg);
    fin >> x;
    cout << "ReRead=" << x << "\\n";
    return 0;
}`,expectedOutput:"Read=42 eof=1 ReRead=42",whyItWorks:"Once the `while` loop hits EOF, `eofbit` and `failbit` are set; calling `fin.clear()` restores `good()` state so `seekg(0, ios::beg)` and a second read succeed."}],symbolBreakdown:[{symbol:"ofstream / ifstream / fstream",meaning:"Output (write), Input (read), and Bidirectional file streams in `<fstream>`."},{symbol:"ios::app vs ios::ate",meaning:"`app` forces EVERY write to the end; `ate` only positions initially at end (allows seeking back)."},{symbol:"while (fin >> x)",meaning:"Safe read loop checking stream state AFTER attempting extraction (never `!fin.eof()` alone)."},{symbol:"fin.clear()",meaning:"Clears `eofbit`/`failbit` flags so an already-open stream can `seekg()` and read again."}],rememberHook:"Use `while (fin >> x)`—NEVER `while (!fin.eof())` (`eof()` only flips AFTER a failed read past the end!).",checkQuestion:"What is the difference between `ios::app` and `ios::ate`, and why does `while (!fin.eof())` often duplicate the last item?"},{title:"Random File Access (`seekg`/`seekp`, `tellg`/`tellp`) & Binary Records",subtopics:["Get Pointer (seekg / tellg) vs Put Pointer (seekp / tellp)","Anchors: ios::beg, ios::cur, ios::end","Measuring File Size via seekg(0, ios::end) + tellg()","Binary Record I/O (write / read + reinterpret_cast)","Fixing Byte-Offset Jumps"],analogy:"Text streams read sequentially like a cassette tape. Binary random-access streams work like a vinyl record needle: `tellg()` tells you which byte groove the read needle is on, and `seekg(offset, origin)` lifts and drops the needle directly at the byte you want!",explanation:"Sequential files force you to scan every byte from the start, whereas random-access binary streams jump straight to any record in `O(1)` time. Remember the letter mnemonic: **`g` = get** (the input/read cursor: `seekg`, `tellg`) and **`p` = put** (the output/write cursor: `seekp`, `tellp`). `seekg(offset, dir)` moves the cursor relative to one of three anchors: `ios::beg` (byte `0` at file start), `ios::cur` (current cursor position, supporting negative offsets like `-4`), or `ios::end` (one byte past the end, great for computing file size with `seekg(0, ios::end); long bytes = tellg();`). For fixed-size binary structs or arrays (`ios::binary`), use `write(reinterpret_cast<const char*>(&rec), sizeof(rec))` and `read(reinterpret_cast<char*>(&rec), sizeof(rec))` so record `k` sits cleanly at byte offset `k * sizeof(rec)`.",snippet:`// Binary random-access example:
fstream bio("data.bin", ios::out | ios::in | ios::binary | ios::trunc);
int nums[3] = {10, 20, 30};
bio.write((char*)nums, sizeof(nums));

bio.seekg(1 * sizeof(int), ios::beg); // Jump directly to index 1!
int mid = 0;
bio.read((char*)&mid, sizeof(mid));   // mid == 20!`,examples:[{label:"Normal: Jumping Directly to Record Index via seekg(idx * sizeof, ios::beg)",code:`#include <iostream>
#include <sstream>
using namespace std;

int main() {
    stringstream bio(ios::in | ios::out | ios::binary);
    int nums[3] = {10, 20, 30};
    bio.write(reinterpret_cast<const char*>(nums), sizeof(nums));
    bio.seekg(2 * sizeof(int), ios::beg); // Jump straight to index 2!
    int third = 0;
    bio.read(reinterpret_cast<char*>(&third), sizeof(third));
    cout << "Index 2 = " << third << "\\n";
    return 0;
}`,expectedOutput:"Index 2 = 30",whyItWorks:"Multiplying index `2` by `sizeof(int)` lands the get cursor directly on the 3rd integer in the binary stream without reading `10` or `20`."},{label:"Edge/Gotcha Trap: Computing Total Byte Length & Overwriting with seekp",code:`#include <iostream>
#include <sstream>
using namespace std;

int main() {
    stringstream ss("HelloWorld");
    ss.seekg(0, ios::end);
    cout << "Bytes=" << ss.tellg() << " ";
    ss.seekp(5, ios::beg); // Move put pointer over 'W'
    ss << "C++!!";
    cout << ss.str() << "\\n";
    return 0;
}`,expectedOutput:"Bytes=10 HelloC++!!",whyItWorks:'`seekg(0, ios::end)` plus `tellg()` reports `10` bytes, and `seekp(5, ios::beg)` moves the write cursor to byte `5` to overwrite `"World"` in place with `"C++!!"`.'},{label:"Practical Scenario: Relative Backward Jump with ios::cur",code:`#include <iostream>
#include <sstream>
using namespace std;

int main() {
    istringstream iss("ABCDE");
    char a, b;
    iss.seekg(3, ios::beg);  // At 'D' (pos 3)
    iss.get(a);              // Reads 'D', pos becomes 4
    iss.seekg(-2, ios::cur); // Step back 2 bytes -> pos 2 ('C')
    iss.get(b);
    cout << a << " " << b << " pos=" << iss.tellg() << "\\n";
    return 0;
}`,expectedOutput:"D C pos=3",whyItWorks:"`ios::cur` anchors relative to the current get cursor (`4 + (-2) = 2`), reading `C` and leaving `tellg()` at `3`."}],symbolBreakdown:[{symbol:"seekg / tellg",meaning:"Move or query the GET (read) pointer inside an input stream."},{symbol:"seekp / tellp",meaning:"Move or query the PUT (write) pointer inside an output stream."},{symbol:"ios::beg / cur / end",meaning:"Reference anchor for positive/negative byte offsets (beginning, current, end)."}],rememberHook:"`g` = Get (Read cursor). `p` = Put (Write cursor). Always `clear()` EOF flags before rewinding with `seekg(0, ios::beg)`!",checkQuestion:"How do you jump directly to record `k` of a binary file of `Student` structs, and how do you compute a file's size in bytes using `seekg` and `tellg`?"},{title:"UML Package, Component & Deployment Diagrams",subtopics:["Package Diagram Folders & Visibility (+, -)","<<import>> (Public) vs <<access>> (Private) Dependencies","Component Diagram (<<component>> Tabbed Box)","Lollipop Provided (O-) vs Socket Required (C-) Interfaces","Deployment Diagram 3D Nodes (Device vs Execution Env) & Artifacts"],analogy:"When an app grows to 500 classes, Class Diagrams become unreadable spaghetti. **Package Diagrams** put classes into labeled folders (`GUI`, `Database`) linked by `<<import>>` or `<<access>>`. **Component Diagrams** show plug-and-play executable modules plugging balls into sockets (interfaces). **Deployment Diagrams** draw 3D physical cubes (`WebServer`, `CloudDB`) showing which computer hardware runs which component!",explanation:"Large systems require architectural UML views beyond individual classes. **Package Diagrams** group related classes or sub-packages into tabbed folders representing logical namespaces, marking members `+` (`public`) or `-` (`private`); a dashed `<<import>>` dependency merges imported public names into the target's public namespace (transitive), whereas `<<access>>` lets the package use them privately without re-exporting them. **Component Diagrams** model replaceable modular software units (`<<component>>` or a rectangle with two small tabs), exposing a **lollipop** circle (`O-`) for every interface the component *provides* and a **half-moon socket** (`C-`) for every interface it *requires*—connecting lollipop to socket represents assembly wiring. Finally, **Deployment Diagrams** map software to real-world infrastructure using 3D **Node** cubes—either physical hardware **Devices** (`<<device>>` Server) or nested **Execution Environments** (`<<executionEnvironment>>` Docker/OS)—hosting deployed binary **Artifacts** (`app.exe`, `lib.so`) linked by communication paths.",snippet:`// Unit 4 Architectural UML Summary:
//   - Package Diagram   : Folders organizing logical namespaces (<<import>> vs <<access>>)
//   - Component Diagram : Logical modular blocks + Lollipop (Provided) / Socket (Required)
//   - Deployment Diagram: Physical 3D Node cubes (Servers/Devices) + deployed Artifacts`,examples:[{label:"Normal: Mapping C++ Namespaces to Package <<import>> vs <<access>>",code:`#include <iostream>
using namespace std;

namespace CoreMath { int add(int a, int b) { return a + b; } }
namespace PublicAPI {
    using namespace CoreMath; // Like <<import>>: exposes add() publicly
}
namespace InternalSvc {
    int run() { return CoreMath::add(4, 6); } // Like <<access>>: private usage only
}

int main() {
    cout << PublicAPI::add(2, 3) << " " << InternalSvc::run() << "\\n";
    return 0;
}`,expectedOutput:"5 10",whyItWorks:"`PublicAPI` re-exports `CoreMath` symbols (`<<import>>` behavior), while `InternalSvc` uses `CoreMath` internally without exposing it to callers (`<<access>>` behavior)."},{label:"Edge/Gotcha Trap: Component Lollipop (Provided) + Socket (Required) Wiring",code:`#include <iostream>
using namespace std;

struct IPayment { virtual int charge(int cents) = 0; virtual ~IPayment() {} }; // Interface
struct StripeComp : IPayment { // Lollipop (O-): PROVIDES IPayment
    int charge(int c) override { return c; }
};
struct CartComp {              // Socket (C-): REQUIRES IPayment
    IPayment* svc;
    explicit CartComp(IPayment* p) : svc(p) {}
    void checkout(int c) { cout << "Charged " << svc->charge(c) << "\\n"; }
};

int main() {
    StripeComp provider;
    CartComp consumer(&provider); // Wires Lollipop into Socket!
    consumer.checkout(500);
    return 0;
}`,expectedOutput:"Charged 500",whyItWorks:"`StripeComp` provides `IPayment` (lollipop), and `CartComp` requires `IPayment*` (socket), allowing modular replacement without coupling `CartComp` to Stripe."},{label:"Practical Scenario: Deployment Mapping (Node -> Execution Env -> Artifact)",code:`#include <iostream>
#include <string>
using namespace std;

struct Node { string hw, env, artifact; };

int main() {
    Node web{"CloudVM-01", "Ubuntu-24.04", "api_server.bin"};
    cout << "[" << web.hw << "] runs [" << web.env << "] hosting " << web.artifact << "\\n";
    return 0;
}`,expectedOutput:"[CloudVM-01] runs [Ubuntu-24.04] hosting api_server.bin",whyItWorks:"In a UML Deployment Diagram, physical Device nodes contain Execution Environments which in turn host concrete deployed Artifacts."}],symbolBreakdown:[{symbol:"`<<import>>` vs `<<access>>`",meaning:"Package dependency: public import (transitive) vs private access (non-transitive)."},{symbol:"Lollipop O- vs Socket C-",meaning:"Component Diagram: Provided interface (ball) matches Required interface (socket)."},{symbol:"3D Node Cube",meaning:"Deployment Diagram physical hardware or execution runtime hosting software artifacts."}],rememberHook:"Package = Folders (Logical code). Component = Plug-in Modules (Ball & Socket). Deployment = 3D Hardware Cubes (Where binaries run!).",checkQuestion:"What is the difference between `<<import>>` and `<<access>>` in a Package Diagram, and which UML symbol represents a Provided vs Required Component interface?"}],memoryHooks:[{question:"Why does C++ NOT need a `finally` keyword like Java?",answer:"Because C++ uses RAII—when an exception unwinds the stack, destructors (`~FileGuard()`, `~vector()`) run automatically and deterministically for every stack object!"},{question:"What bug happens if you place `catch (...)` BEFORE `catch (const out_of_range& e)`?",answer:"Compiler error (or unreachable warning): `catch (...)` swallows EVERY exception, so specific handlers beneath it can never run."},{question:"What is the difference between `fin.seekg(-4, ios::end)` and `fin.seekp(0, ios::beg)`?",answer:"`seekg` moves the GET (read) pointer 4 bytes before the end of the file; `seekp` moves the PUT (write) pointer back to byte 0."},{question:"Why is `while (!fin.eof()) { fin >> x; cout << x; }` a classic bug?",answer:"`eof()` only becomes true AFTER a read tries to go past the end—so on the last token, `eof()` is still false, the next `fin >> x` fails, and the loop prints the old `x` twice!"}],predictBeforeRun:{prompt:"Trace what this exception + `try/catch` block prints when `check(-5)` executes:",brokenCode:`#include <iostream>
using namespace std;

void check(int x) {
    try {
        if (x < 0) throw x;
    } catch (int v) {
        cout << "Inner:" << v << " ";
        throw; // Rethrow original!
    }
}

int main() {
    try {
        check(-5);
    } catch (int v) {
        cout << "Outer:" << v << endl;
    } catch (...) {
        cout << "Any" << endl;
    }
    return 0;
}`,fixedCode:"// Valid! Inner catch handles and uses throw; to propagate to Outer catch.",options:["Inner:-5 Any","Inner:-5 Outer:-5","Outer:-5","Compile error: cannot use empty throw;"],correctIndex:1,explanation:"`check(-5)` throws `-5`, caught by the inner `catch (int v)` (`Inner:-5 `). Bare `throw;` rethrows the exact `int` `-5` upward, where `main()`'s matching `catch (int v)` catches it (`Outer:-5`) before `catch (...)`."},visualizerSteps:[{step:1,line:5,caption:"Writing `\"AB\\nCD\"` opens `note.txt` with `ofstream` and places byte `'A'` at offset `0`, `'B'` at `1`, `'\\n'` at `2`, `'C'` at `3`.",codeExcerpt:'ofstream fout("note.txt"); fout << "AB\\nCD";',cells:[{id:"v-f0",name:"byte[0..4]",type:"file bytes",value:"'A' 'B' '\\n' 'C' 'D'",address:"disk:0",region:"static",note:"tellp() == 5"}]},{step:2,line:10,caption:"`fin.seekg(3, ios::beg)` moves the GET cursor directly to byte 3 (`'C'`) without reading `'A'` or `'B'`.",codeExcerpt:"fin.seekg(3, ios::beg); char ch; fin.get(ch);",cells:[{id:"v-cur",name:"get_cursor (seekg)",type:"pos",value:"offset 3 -> reads 'C'",address:"disk:3",region:"stack",note:"Random access!"}]}],parsons:{prompt:"Order the lines to safely open a file, write text, rewind/open for reading, and handle invalid input with `try/throw/catch`.",lines:["try {","    int val;","    cin >> val;",'    if (val < 0) throw "Negative value";','    ofstream fout("log.txt");','    fout << val << "\\n";',"    fout.close();","} catch (const char* msg) {",'    cout << "Error: " << msg << "\\n";',"}"],correctOrder:[0,1,2,3,4,5,6,7,8,9],hint:"Wrap the check and `ofstream` write inside `try { ... }`, throw on `val < 0`, then handle with `catch (const char* msg)`."},challenge:{title:"Safe Grade Archiver: Validation & `<fstream>` Write / Seek / Read",prompt:'Build a Safe File Stream Archiver in Classic C++ (`<fstream>`):\n1. Write `bool isValidScore(int s)`: returns `true` if `0 <= s && s <= 100`, else `false` (note: in desktop C++ you can throw custom `BadScoreEx`, while this browser WASI sandbox uses `-fno-exceptions` status checks).\n2. Read `n`, then read `n` integer scores. Open `"valid_scores.txt"` using `ofstream fout("valid_scores.txt", ios::out | ios::trunc)`.\n3. Write each valid score (`ok << "\\n"`) to `fout`, counting `validCount` and `rejectedCount`. Close `fout`.\n4. Reopen `"valid_scores.txt"` using `ifstream fin("valid_scores.txt")`. Loop cleanly with `while (fin >> x)` (NEVER `!fin.eof()`) to sum all saved scores.\n5. Call `fin.clear(); fin.seekg(0, ios::end);` and check `long bytes = (long)fin.tellg();`, then close `fin`.\n6. Print `validCount`, `rejectedCount`, `sum`, and `(bytes > 0 ? 1 : 0)` space-separated on one line.',starterFiles:{"main.cpp":`#include <iostream>
#include <fstream>
using namespace std;

// Note: Desktop g++/clang++ runs try/throw/catch natively; browser WASI compiles with -fno-exceptions,
// so this live lab exercises safe validation + <fstream> open/write/seekg/tellg!
bool isValidScore(int s) {
    // TODO: return true when 0 <= s <= 100
    return false;
}

int main() {
    int n;
    if (!(cin >> n)) return 0;

    ofstream fout("valid_scores.txt", ios::out | ios::trunc);
    int validCount = 0, rejectedCount = 0;
    for (int i = 0; i < n; i++) {
        int s;
        cin >> s;
        // TODO: check isValidScore(s), write valid score to fout, update counts
    }
    fout.close();

    ifstream fin("valid_scores.txt");
    int sum = 0, x = 0;
    // TODO: read safely with while (fin >> x), then clear() + seekg(0, ios::end) + tellg()
    fin.clear();
    fin.seekg(0, ios::end);
    long bytes = (long)fin.tellg();
    fin.close();

    cout << validCount << " " << rejectedCount << " " << sum << " " << (bytes > 0 ? 1 : 0) << "\\n";
    return 0;
}
`},solutionCode:`#include <iostream>
#include <fstream>
using namespace std;

bool isValidScore(int s) {
    return s >= 0 && s <= 100;
}

int main() {
    int n;
    if (!(cin >> n)) return 0;

    ofstream fout("valid_scores.txt", ios::out | ios::trunc);
    int validCount = 0, rejectedCount = 0;
    for (int i = 0; i < n; i++) {
        int s;
        cin >> s;
        if (isValidScore(s)) {
            fout << s << "\\n";
            validCount++;
        } else {
            rejectedCount++;
        }
    }
    fout.close();

    ifstream fin("valid_scores.txt");
    int sum = 0, x = 0;
    while (fin >> x) {
        sum += x;
    }
    fin.clear();
    fin.seekg(0, ios::end);
    long bytes = (long)fin.tellg();
    fin.close();

    cout << validCount << " " << rejectedCount << " " << sum << " " << (bytes > 0 ? 1 : 0) << "\\n";
    return 0;
}
`,testCases:[{id:"tc-14-1",tier:"basic",label:"Mix of valid and out-of-range scores",stdin:`5
80 -5 100 120 45`,expectedStdout:`3 2 225 1
`},{id:"tc-14-2",tier:"edge",label:"All scores invalid -> empty file (bytes == 0)",stdin:`2
-1 101`,expectedStdout:`0 2 0 0
`},{id:"tc-14-3",tier:"stress",label:"Boundary 0 and 100 scores",stdin:`4
0 100 50 -99`,expectedStdout:`3 1 150 1
`,isHidden:!0}],localSanitizerCommand:"clang++ -Wall -Wextra -std=c++17 main.cpp -o app && ./app",bugTag:"object-lifetime"},auditAi:{title:"Fix Catch Order & EOF Loop Bugs",context:"Inspect these two classic C++ exception and file stream bugs.",lines:["try {",'    ifstream fin("nums.txt");',"    int x;","    while (!fin.eof()) { fin >> x; sum += x; }","} catch (...) {",'    cout << "Any\\n";',"} catch (const runtime_error& e) {",'    cout << e.what() << "\\n";',"}"],acceptedLines:[3,4],explanation:"Line 4 (`while (!fin.eof())`) reads the last value twice on EOF—use `while (fin >> x)` instead. Line 5 places `catch (...)` BEFORE `catch (const runtime_error& e)`, making line 7 unreachable and failing compilation.",fixSnippet:`while (fin >> x) { sum += x; }
// ... put specific catch FIRST, catch(...) LAST:
} catch (const runtime_error& e) {
    cout << e.what() << "\\n";
} catch (...) {
    cout << "Any\\n";
}`,bugTag:"object-lifetime"},feynman:{question:"Explain why `catch (...)` must go last, why `while (fin >> x)` beats `while (!fin.eof())`, and how Package, Component, and Deployment UML diagrams differ.",rubricKeywords:["catch","eof","component","deployment"],sampleChecklist:["Explained that `catch (...)` intercepts every exception so any catch after it is unreachable.","Explained that `eof()` is only set AFTER a failed read, so `while (!fin.eof())` processes the final item twice.","Contrasted Package (logical namespaces), Component (modular interfaces with ball/socket), and Deployment (physical 3D hardware nodes)."]},drawers:{oaPatterns:["If your program `throw`s an exception with NO matching `catch`, `std::terminate()` is called and the program aborts immediately.","Exam favorite on `<fstream>` inheritance: `ios` is a **virtual base class** of both `istream` and `ostream` so `iostream` (Diamond!) carries only ONE stream buffer state."],underTheHood:["Modern zero-cost C++ exceptions have ZERO runtime speed overhead along the non-throwing fast path—tables outside hot code map instruction addresses to `catch` handlers.","`ios::binary` prevents OS newline translation (`\\n` <-> `\\r\\n`), which otherwise corrupts byte offsets passed to `seekg()` and raw structs written via `write()`."]}},{id:"ch-15",chapterNumber:15,trackId:4,title:"Classic STL: Containers, Iterators, Algorithms & Functors",subtitle:"STL: Sequence/Associative/Adaptor Containers, Iterators, <algorithm>/<numeric> & Functors",mentalModel:"Think of the Standard Template Library (STL) as a factory made of 4 snap-together Lego parts: **Containers** are storage crates (`vector`, `list`, `deque`, `set`, `map`, `stack`), **Iterators** are smart pointers walking `[begin(), end())`, **Algorithms** are robotic arms (`sort`, `find`, `count`, `accumulate`, `transform`) that work on ANY crate using iterators, and **Functors** are customizable function objects (`struct` with `operator()`) that configure those robots.",keyTakeaways:["4 Pillars of STL: (1) **Containers** (data structures), (2) **Iterators** (universal `[begin(), end())` glue), (3) **Algorithms** (`<algorithm>`, `<numeric>`), (4) **Functors** (`operator()` objects + `<functional>`).","Sequence Containers: `vector` (contiguous dynamic array, fast $O(1)$ random access + `push_back`), `deque` (fast front & back push/pop), `list` (doubly-linked list, $O(1)$ mid insert/erase, NO `[]`, has `.sort()`), `forward_list` (singly-linked), `array<T,N>` (fixed size).","Associative Containers (self-balancing Red-Black Trees, ALWAYS sorted!): `set` (unique keys), `multiset` (duplicate keys allowed), `map<K,V>` (unique sorted key-value pairs), `multimap` (duplicate keys). Adaptors (`stack` LIFO, `queue` FIFO, `priority_queue` max-heap) wrap another container and expose NO iterators!","Iterators: `begin()` points to first element, `end()` points ONE PAST the last (never dereference `end()`!). Helpers: `rbegin()/rend()` (reverse), `advance(it, n)`, `next(it, n)`, `prev(it, n)`, `inserter(cont, pos)`.","Core Algorithms & Functors: `sort(b, e)`, `reverse(b, e)`, `find(b, e, v)`, `count(b, e, v)`, `*max_element(b, e)`, `*min_element(b, e)`, `accumulate(b, e, init)` (in `<numeric>`!), `merge(...)`, `transform(...)`, plus Functors like `greater<int>()` or custom `struct` with `operator()`."],conceptSteps:[{title:"Sequence Containers (`vector`, `deque`, `list`) & Container Adaptors",subtopics:["vector Contiguous O(1) Random Access & Reallocation","deque Double-Ended push_front/push_back","list Doubly-Linked O(1) Splice/Erase & .sort()","forward_list & Fixed array<T, N>","Adaptors (stack, queue, priority_queue) & Void pop()"],analogy:"Pick the crate that fits the job: `vector` is a row of numbered lockers (instant `v[5]`, fast `push_back`, slow front-insert). `deque` is a train open at BOTH ends (`push_front` AND `push_back`). `list` is a paperchain where snipping/adding in the middle is instant (`O(1)`) using an iterator, though you can't jump straight to `l[5]`. `stack` (plates: LIFO) and `queue` (ticket line: FIFO) hide iterators completely so you obey strict order!",explanation:"STL sequence containers store elements linearly in insertion order, trading off random indexing against front/middle edits. `std::vector<T>` stores elements contiguously in one heap buffer (`O(1)` `v[i]` and amortized `O(1)` `push_back`), but exceeding `capacity()` reallocates a larger buffer and invalidates existing pointers and iterators! `std::deque<T>` supports `O(1)` `push_front`, `push_back`, and `dq[i]`. `std::list<T>` is a doubly-linked list (`forward_list` is singly-linked) with `O(1)` middle insert/erase given an iterator, NO `[]` indexing, and its own `.sort()` member because `std::sort` requires random-access iterators; `std::array<T, N>` wraps fixed-size stack arrays safely. Finally, `stack` (LIFO), `queue` (FIFO), and `priority_queue` (max-heap) are **Container Adaptors** wrapping `deque`/`vector`: they expose NO iterators, and remember `pop()` returns `void` so always read `top()`/`front()` BEFORE calling `pop()`!",snippet:`#include <vector>
#include <list>
#include <deque>
#include <stack>
using namespace std;

vector<int> v;
v.push_back(10); v.push_back(20);       // Random access v[0], fast tail append

deque<int> dq;
dq.push_front(5); dq.push_back(15);     // Fast BOTH front and back!

list<int> lst;
lst.push_back(3); lst.push_front(1);
lst.sort();                             // Note: list has its OWN .sort()!

stack<int> st;                          // LIFO adaptor: push / top / pop (void!)
st.push(99); int topVal = st.top(); st.pop();`,examples:[{label:"Normal: vector, deque & list.sort() Working Together",code:`#include <iostream>
#include <vector>
#include <deque>
#include <list>
using namespace std;

int main() {
    vector<int> v{10, 20};
    deque<int> dq{5}; dq.push_front(1); dq.push_back(9);
    list<int> lst{30, 10, 20}; lst.sort();
    cout << v[1] << " | " << dq.front() << "," << dq.back() << " | " << lst.front() << "\\n";
    return 0;
}`,expectedOutput:"20 | 1,9 | 10",whyItWorks:"`vector` indexes directly with `v[1]`, `deque` inserts at both ends (`1` and `9`), and `list` uses its built-in `lst.sort()` to put `10` first."},{label:"Edge/Gotcha Trap: stack::pop() Returns void & priority_queue Is Max-Heap",code:`#include <iostream>
#include <stack>
#include <queue>
using namespace std;

int main() {
    stack<int> st; st.push(10); st.push(25);
    int topEl = st.top(); st.pop(); // Read top() BEFORE pop()!
    priority_queue<int> pq;
    pq.push(5); pq.push(40); pq.push(12);
    cout << "stack=" << topEl << " pq_top=" << pq.top() << "\\n";
    return 0;
}`,expectedOutput:"stack=25 pq_top=40",whyItWorks:"`st.pop()` returns `void` so `int x = st.pop();` fails to compile; `priority_queue<int>` keeps the largest element (`40`) on top by default."},{label:"Practical Scenario: Reserving vector Capacity to Prevent Reallocation",code:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v;
    v.reserve(4); // Pre-allocate space for 4 ints so pointers stay valid!
    v.push_back(7); v.push_back(8);
    int* p = &v[0];
    v.push_back(9); v.push_back(10);
    cout << "size=" << v.size() << " cap=" << v.capacity() << " *p=" << *p << "\\n";
    return 0;
}`,expectedOutput:"size=4 cap=4 *p=7",whyItWorks:"Calling `v.reserve(4)` allocates capacity `4` upfront so subsequent `push_back` calls do not reallocate the buffer or dangle `p`."}],symbolBreakdown:[{symbol:"`vector<T>`",meaning:"Contiguous dynamic array; `O(1)` `v[i]`, fast `push_back`, supports random-access iterators."},{symbol:"`deque<T>`",meaning:"Double-ended queue; `O(1)` `push_front` AND `push_back`, plus `dq[i]` access."},{symbol:"`list<T>`",meaning:"Doubly-linked list; `O(1)` insert/erase anywhere via iterator, NO `v[i]`, uses `lst.sort()`."},{symbol:"`stack<T>` / `queue<T>`",meaning:"Container adaptors restricting access to LIFO/FIFO; `st.pop()` returns `void`!"}],rememberHook:"`std::sort(lst.begin(), lst.end())` FAILS on `list` because `list` lacks random-access iterators—call `lst.sort()`! And `stack::pop()` returns `void` (read `top()` FIRST!).",checkQuestion:"Why does `std::sort(lst.begin(), lst.end())` fail on `std::list`, and why must you call `st.top()` before `st.pop()` on a `stack`?"},{title:"Associative Containers (`set`, `multiset`, `map`, `multimap`)",subtopics:["Red-Black Tree O(log n) Sorted Storage","set (Unique) vs multiset (Duplicates Allowed)","map<K, V> Auto-Insertion Trap with m[key]","Safe Read-Only Lookup with m.find(key) != m.end()","multimap Using insert(make_pair(k, v)) (No [])"],analogy:"A `set` is a self-alphabetizing guest list that quietly ignores duplicates (`insert(5)` twice keeps one `5`). A `map<string, int>` is a sorted phonebook (`name -> number`) where `freq[word]++` automatically inserts `0` on first sight and increments it!",explanation:'STL associative containers (`set`, `multiset`, `map`, `multimap`) store keys inside balanced Red-Black Trees, keeping every element **automatically sorted in ascending order** with `O(log n)` insertion, lookup, and erasure. `set` and `map` enforce unique keys (inserting a duplicate key into a `set` is ignored), whereas `multiset` and `multimap` allow duplicate keys. Watch out for two classic traps: first, `m[key]` on a `map` inserts a default-initialized entry (`0` or `""`) if `key` was missing—so for read-only checks or `const` maps, ALWAYS write `m.find(key) != m.end()` (or `m.count(key)`) instead! Second, `multimap` allows multiple values per key so it does NOT support `mm[key]` at all—insert entries with `mm.insert(make_pair(k, v))` or `mm.emplace(k, v)`.',snippet:`#include <set>
#include <map>
#include <string>
using namespace std;

set<int> s;
s.insert(30); s.insert(10); s.insert(30); // Stored sorted & unique: {10, 30}

map<string, int> counts;
counts["apple"]++;                        // Auto-inits to 0, then increments to 1
counts["banana"] = 5;

if (counts.find("cherry") == counts.end()) {
    // Safe lookup: does NOT accidentally insert "cherry" -> 0!
}`,examples:[{label:"Normal: Sorted Unique set & Word Frequency map",code:`#include <iostream>
#include <set>
#include <map>
#include <string>
using namespace std;

int main() {
    set<int> s{30, 10, 30, 20};
    for (int x : s) cout << x << " ";
    map<string, int> freq;
    freq["hi"]++; freq["hi"]++; freq["bye"]++;
    cout << "| hi=" << freq["hi"] << " bye=" << freq["bye"] << "\\n";
    return 0;
}`,expectedOutput:"10 20 30 | hi=2 bye=1",whyItWorks:'`set` discards the duplicate `30` and iterates in sorted order (`10 20 30`); `map` auto-creates `"hi"` at `0` on first `[]` access and increments it twice to `2`.'},{label:"Edge/Gotcha Trap: m[missing] Mutates the Map Size vs m.find()",code:`#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    map<string, int> m{{"a", 1}};
    bool found = (m.find("ghost") != m.end());
    cout << "After find size=" << m.size() << " found=" << found << " ";
    int val = m["ghost"]; // Mutates map by inserting {"ghost", 0}!
    cout << "After [] size=" << m.size() << " val=" << val << "\\n";
    return 0;
}`,expectedOutput:"After find size=1 found=0 After [] size=2 val=0",whyItWorks:'`m.find("ghost")` leaves `m.size()` at `1`, whereas reading `m["ghost"]` silently inserts a default `0` entry and increases `m.size()` to `2`.'},{label:"Practical Scenario: multimap Grouping Duplicate Keys with equal_range",code:`#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    multimap<string, int> scores;
    scores.insert(make_pair("Ana", 85));
    scores.insert(make_pair("Ana", 92));
    auto range = scores.equal_range("Ana");
    for (auto it = range.first; it != range.second; ++it) {
        cout << it->first << ":" << it->second << " ";
    }
    return 0;
}`,expectedOutput:"Ana:85 Ana:92 ",whyItWorks:'`multimap` forbids `[]` because one key maps to multiple values; `equal_range("Ana")` returns the `[first, second)` iterator pair covering all entries for `"Ana"`.'}],symbolBreakdown:[{symbol:"`set<T>` / `multiset<T>`",meaning:"Sorted collection of keys (`set` = unique only; `multiset` = duplicates allowed)."},{symbol:"`map<K, V>` / `multimap<K, V>`",meaning:"Sorted `key -> value` pairs (`pair.first` = key, `pair.second` = value)."},{symbol:"m.find(k) != m.end()",meaning:"Safe `O(log n)` lookup returning an iterator without inserting missing keys."}],rememberHook:"`map[k]` CREATES a key if missing (`0`)! Use `map.find(k)` when only peeking. `set` and `map` ALWAYS stay sorted!",checkQuestion:'Why does checking `if (m["x"] == 0)` accidentally change `m.size()`, and why does `multimap` not provide `operator[]`?'},{title:"Iterators (`begin`/`end`, `advance`, `next`, `inserter`)",subtopics:["Half-Open Range [begin(), end())","Why Dereferencing *end() Is Undefined Behavior","Reverse Iterators (rbegin() / rend())","Iterator Helpers (advance, next, prev)","Stream/Insert Adapters (back_inserter, inserter)"],analogy:"An iterator is a universal bookmark finger pointing into ANY container. `begin()` points to item #0; `end()` points to an invisible wall ONE STEP PAST the last item (`[begin, end)` half-open range), which is why `it != c.end()` stops right after the final real element!",explanation:"Iterators decouple STL containers from STL algorithms so one `find` or `copy` works identically across `vector`, `list`, and `set`. Every range `[first, last)` is **half-open**: `begin()` points to the first real element (or equals `end()` if empty), while `end()` is a sentinel pointing **one past the last element**—NEVER dereference `*c.end()`! Reverse traversal uses `rbegin()` (last element) and `rend()` (before first), advancing with `++rit`. The `<iterator>` header adds `advance(it, n)` (mutates `it` in place, working even on `list` iterators that lack `it + n`), `next(it, n)` / `prev(it, n)` (returns a new shifted iterator without altering `it`), and output adapters `back_inserter(dest)` / `inserter(dest, pos)` so algorithms like `copy` and `merge` grow `dest` instead of overflowing.",snippet:`vector<int> v; v.push_back(10); v.push_back(20); v.push_back(30);

for (vector<int>::iterator it = v.begin(); it != v.end(); ++it) {
    cout << *it << " "; // 10 20 30 (*it dereferences iterator)
}

vector<int>::iterator second = next(v.begin(), 1); // Points to 20
// Reverse walk: v.rbegin() -> 30, 20, 10 -> v.rend()`,examples:[{label:"Normal: Forward Iteration & Reverse rbegin()/rend() Walk",code:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v{10, 20, 30};
    for (auto it = v.begin(); it != v.end(); ++it) cout << *it << " ";
    cout << "| ";
    for (auto rit = v.rbegin(); rit != v.rend(); ++rit) cout << *rit << " ";
    return 0;
}`,expectedOutput:"10 20 30 | 30 20 10 ",whyItWorks:"Notice `++rit` moves backward from `30` to `10` because `rbegin()`/`rend()` invert increment direction automatically."},{label:"Edge/Gotcha Trap: Using advance()/next() on list (Which Lacks it + 2)",code:`#include <iostream>
#include <list>
#include <iterator>
using namespace std;

int main() {
    list<int> lst{100, 200, 300, 400};
    auto it = lst.begin();
    // it + 2; // ERROR: list has Bidirectional iterators, not Random-Access!
    advance(it, 2);
    cout << *it << " prev=" << *prev(it, 1) << " next=" << *next(it, 1) << "\\n";
    return 0;
}`,expectedOutput:"300 prev=200 next=400",whyItWorks:"`advance(it, 2)` steps `it` forward twice in place to `300`, while `prev(it, 1)` and `next(it, 1)` return shifted copies without moving `it`."},{label:"Practical Scenario: Growing an Empty Container via back_inserter & inserter",code:`#include <iostream>
#include <vector>
#include <algorithm>
#include <iterator>
using namespace std;

int main() {
    vector<int> src{1, 2, 3}, dst;
    copy(src.begin(), src.end(), back_inserter(dst)); // Safe push_back!
    inserter(dst, next(dst.begin(), 1)) = 99;
    for (int x : dst) cout << x << " ";
    return 0;
}`,expectedOutput:"1 99 2 3 ",whyItWorks:"Writing into an empty `dst.begin()` would crash out of bounds; `back_inserter(dst)` turns each assignment inside `copy` into `dst.push_back(...)`."}],symbolBreakdown:[{symbol:"v.begin() / v.end()",meaning:"Half-open range `[begin, end)`: NEVER dereference `*v.end()`!"},{symbol:"v.rbegin() / v.rend()",meaning:"Reverse iterators: `++rit` walks backward from last element to first."},{symbol:"advance(it, n) / next(it, n)",meaning:"Shifts any iterator safely; `next` returns a new iterator without mutating `it`."}],rememberHook:"`[begin(), end())` is HALF-OPEN: `begin()` is the first element, `end()` is the SENTINEL AFTER the last (never `*end()`!).",checkQuestion:"Why does `it + 2` work on `vector` yet fail on `list`, and how do `advance`/`next` fix it?"},{title:"STL Algorithms (`<algorithm>`, `<numeric>`) & Functors (`operator()`)",subtopics:["sort, reverse, find, count & max_element/min_element","accumulate in <numeric> (0 vs 0LL Type Trap)","merge & transform with Output Iterators","Functors (Callable struct with operator())","Built-in Functors (<functional>: greater<T>())"],analogy:"An STL **Functor** (Function Object) is simply a tiny `struct` that overloads `operator()`, turning an object into something you can call like a function (`Multiplier times2(2); times2(5) -> 10`)! Even better: unlike plain function pointers, a functor can carry state inside fields (`int factor`) and the compiler can `inline` it effortlessly inside `transform` or `sort`!",explanation:"STL algorithms operate on `[begin, end)` iterator pairs cleanly without knowing the underlying container. In `<algorithm>`, know `sort(b, e)` (or `sort(b, e, greater<int>())` for descending), `reverse(b, e)`, `find(b, e, val)` / `find_if(b, e, pred)` (returns `end()` if missing), `count(b, e, val)` / `count_if(b, e, pred)`, `*max_element(b, e)` / `*min_element(b, e)` (remember they return **iterators**, so dereference with `*`!), `merge(b1, e1, b2, e2, back_inserter(out))` (merges two already-sorted ranges), and `transform(b, e, out, functor)`. Meanwhile, `accumulate(b, e, init)` lives in `<numeric>`—crucially, the type of `init` determines the accumulator type, so pass `0LL` instead of `0` for 64-bit sums! Finally, a **Functor** is any `struct`/`class` overloading `operator()`, giving algorithms stateful, inlineable callbacks alongside `<functional>` helpers like `greater<int>()`.",snippet:`#include <algorithm>
#include <numeric>
#include <functional>
using namespace std;

struct AddOffset {
    int k;
    AddOffset(int off) : k(off) {}
    int operator()(int x) const { return x + k; } // Functor!
};

// sort(v.begin(), v.end(), greater<int>()); // Built-in functor from <functional>
// int total = accumulate(v.begin(), v.end(), 0); // Lives in <numeric>!
// transform(v.begin(), v.end(), v.begin(), AddOffset(10));`,examples:[{label:"Normal: sort Descending with greater<int>(), *max_element & count_if",code:`#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>
using namespace std;

int main() {
    vector<int> v{4, 1, 9, 3, 9};
    sort(v.begin(), v.end(), greater<int>());
    int mx = *max_element(v.begin(), v.end());
    int nines = count(v.begin(), v.end(), 9);
    cout << "top=" << v[0] << " mx=" << mx << " count9=" << nines << "\\n";
    return 0;
}`,expectedOutput:"top=9 mx=9 count9=2",whyItWorks:"`greater<int>()` reverses `sort` into descending order (`9,9,4,3,1`), `*max_element` dereferences the iterator to `9`, and `count` counts `2` occurrences."},{label:"Edge/Gotcha Trap: accumulate(b, e, 0) Overflows 64-Bit Sums Without 0LL",code:`#include <iostream>
#include <vector>
#include <numeric>
using namespace std;

int main() {
    vector<long long> big{1500000000LL, 1500000000LL};
    long long okSum = accumulate(big.begin(), big.end(), 0LL); // 0LL forces 64-bit!
    cout << okSum << "\\n";
    return 0;
}`,expectedOutput:"3000000000",whyItWorks:"`accumulate` uses the type of its 3rd argument (`init`) for internal addition; passing `0` (`int`) overflows at ~2.14B even when stored in a `long long`, whereas `0LL` keeps 64-bit precision."},{label:"Practical Scenario: Stateful Functor Inside transform & merge",code:`#include <iostream>
#include <vector>
#include <algorithm>
#include <iterator>
using namespace std;

struct AddOffset {
    int k;
    explicit AddOffset(int off) : k(off) {}
    int operator()(int x) const { return x + k; }
};

int main() {
    vector<int> a{1, 5}, b{2, 4}, merged;
    merge(a.begin(), a.end(), b.begin(), b.end(), back_inserter(merged));
    transform(merged.begin(), merged.end(), merged.begin(), AddOffset(10));
    for (int x : merged) cout << x << " ";
    return 0;
}`,expectedOutput:"11 12 14 15 ",whyItWorks:"`merge` combines two sorted ranges into `{1, 2, 4, 5}`, and `transform` applies the stateful functor `AddOffset(10)` in place to yield `11 12 14 15`."}],symbolBreakdown:[{symbol:"operator()(int x)",meaning:"Makes any `struct`/`class` callable as a Functor (`f(x)`) while holding state."},{symbol:"`greater<int>()`",meaning:"Standard binary functor from `<functional>` sorting descending."},{symbol:"`*max_element(b, e)`",meaning:"Returns an iterator to max element—dereference with `*` to read the value."},{symbol:"accumulate(b, e, init)",meaning:"In `<numeric>`; sums elements starting from `init` (type of `init` sets return type!)."}],rememberHook:"`sort`, `find`, `count`, `max_element` -> `<algorithm>`. `accumulate` -> `<numeric>`. `greater<T>()` -> `<functional>`. Functor = `struct` with `operator()`!",checkQuestion:"Which header owns `accumulate`, why does `accumulate(v.begin(), v.end(), 0)` fail on sums above 2.14 billion, and why must you dereference `*max_element`?"}],memoryHooks:[{question:"Why does `std::sort(myList.begin(), myList.end())` fail to compile for `std::list<int>`?",answer:"`std::sort` requires Random-Access Iterators (`it + n`), which `vector`/`deque` have, whereas `list` only has Bidirectional Iterators. Use `myList.sort()` instead!"},{question:"Which header does `accumulate()` live in, and why does `accumulate(v.begin(), v.end(), 0)` overflow on large numbers?",answer:"It lives in `<numeric>` (not `<algorithm>`). Passing `0` (an `int`) forces `int` addition; pass `0LL` when summing big integers!"},{question:"Why does `*max_element(v.begin(), v.end())` need the asterisk `*`?",answer:"Because `max_element` returns an **iterator** pointing to the maximum item (or `end()` if empty), not the value directly."},{question:"What turns an ordinary C++ `struct` into an STL Functor, and what advantage does it have over a raw function pointer?",answer:"Overloading `operator()` makes instances callable like functions (`obj(x)`), AND it can store private configuration state (like an offset or threshold) and be easily inlined by the compiler."}],predictBeforeRun:{prompt:"Look carefully at `sort` with `greater<int>()`, `accumulate`, and `map::count` in this STL snippet. What does it print?",brokenCode:`#include <iostream>
#include <vector>
#include <map>
#include <algorithm>
#include <numeric>
#include <functional>
using namespace std;

int main() {
    vector<int> v;
    v.push_back(4); v.push_back(1); v.push_back(7);
    sort(v.begin(), v.end(), greater<int>());

    map<int, int> m;
    m[10] = 1;
    bool hasFive = (m[5] > 0);
    int sum = accumulate(v.begin(), v.end(), 0);
    cout << v[0] << " " << hasFive << " " << m.size() << " " << sum << endl;
    return 0;
}`,fixedCode:"// Use (m.find(5) != m.end()) instead of m[5] if you want m.size() to stay 1!",options:["1 0 1 12","7 0 2 12","7 1 2 12","7 0 1 12"],correctIndex:1,explanation:"`greater<int>()` sorts descending -> `v[0]` is `7`. Reading `m[5]` silently INSERTS key `5` with value `0`, so `hasFive` is `0`, `m.size()` becomes `2` (both `5` and `10`), and `accumulate` sums `7+4+1 = 12`!"},visualizerSteps:[{step:1,line:11,caption:"After `sort(v.begin(), v.end(), greater<int>())`, `v` holds `[7, 4, 1]` contiguously on the Heap while `v.begin()` points to `7` and `v.end()` points one step past `1`.",codeExcerpt:"sort(v.begin(), v.end(), greater<int>());",cells:[{id:"v-buf",name:"v heap buffer",type:"int[3]",value:"[7, 4, 1]",address:"0xC00",region:"heap",note:"Sorted descending"},{id:"v-beg",name:"v.begin()",type:"iterator",value:"0xC00 (*=7)",address:"0x110",region:"stack",pointsTo:"v-buf"},{id:"v-end",name:"v.end()",type:"iterator",value:"0xC0C (PAST END)",address:"0x118",region:"stack",note:"Do NOT dereference!"}]},{step:2,line:16,caption:"Evaluating `m[5]` inserted `{5, 0}` into the `map` Red-Black Tree alongside `{10, 1}`, bumping `m.size()` from `1` to `2`!",codeExcerpt:"bool hasFive = (m[5] > 0);",cells:[{id:"v-m1",name:"map node 1",type:"pair<const int,int>",value:"{5 : 0}",address:"0xD20",region:"heap",note:"Created silently by m[5]!"},{id:"v-m2",name:"map node 2",type:"pair<const int,int>",value:"{10 : 1}",address:"0xD00",region:"heap"}]}],parsons:{prompt:"Order the lines to square only even numbers in a `vector` using a Functor `IsEven`, `count_if`, `sort`, and `accumulate`.",lines:["struct IsEven {","    bool operator()(int x) const { return x % 2 == 0; }","};","int main() {","    vector<int> v(4);","    v[0] = 5; v[1] = 2; v[2] = 8; v[3] = 3;","    sort(v.begin(), v.end());","    int evens = count_if(v.begin(), v.end(), IsEven());","    int total = accumulate(v.begin(), v.end(), 0);","}"],correctOrder:[0,1,2,3,4,5,6,7,8,9],hint:"Define the `IsEven` functor struct first, then fill `v`, `sort`, run `count_if` with `IsEven()`, and sum with `accumulate`."},challenge:{title:"STL Analytics Engine: Vector, Map, Functor & Algorithms",prompt:"Use Classic C++ STL (`<vector>`, `<map>`, `<algorithm>`, `<numeric>`, `<functional>`) to analyze `n` integer scores:\n1. Read `n`, then read `n` integers into a `vector<int> v` and also count each integer's frequency in `map<int, int> freq`.\n2. Write a stateful Functor `struct AboveK` taking `int k` in its constructor with `bool operator()(int x) const { return x >= k; }`.\n3. Read threshold `k`.\n4. Compute:\n   - `sortedDesc`: copy `v`, sort descending with `greater<int>()`, print space-separated on Line 1.\n   - Line 2: `totalSum` (using `accumulate`), `maxVal` (using `*max_element`), and `passingCount` (using `count_if` with `AboveK(k)`), space-separated.\n   - Line 3: Print every distinct score and its count from `freq` in ascending key order as `key:count` separated by spaces.",starterFiles:{"main.cpp":`#include <iostream>
#include <vector>
#include <map>
#include <algorithm>
#include <numeric>
#include <functional>
using namespace std;

// TODO: Define functor struct AboveK

int main() {
    int n;
    if (!(cin >> n)) return 0;

    vector<int> v(n);
    map<int, int> freq;
    for (int i = 0; i < n; i++) {
        cin >> v[i];
        freq[v[i]]++;
    }
    int k;
    cin >> k;

    // TODO: Sort v descending with greater<int>(), compute accumulate / *max_element / count_if
    // TODO: Print sorted line, summary stats line, and sorted freq map line
    return 0;
}
`},solutionCode:`#include <iostream>
#include <vector>
#include <map>
#include <algorithm>
#include <numeric>
#include <functional>
using namespace std;

struct AboveK {
    int k;
    AboveK(int threshold) : k(threshold) {}
    bool operator()(int x) const { return x >= k; }
};

int main() {
    int n;
    if (!(cin >> n)) return 0;

    vector<int> v(n);
    map<int, int> freq;
    for (int i = 0; i < n; i++) {
        cin >> v[i];
        freq[v[i]]++;
    }
    int k;
    cin >> k;

    sort(v.begin(), v.end(), greater<int>());
    for (int i = 0; i < n; i++) {
        cout << v[i] << (i + 1 == n ? "\\n" : " ");
    }

    int totalSum = accumulate(v.begin(), v.end(), 0);
    int maxVal = *max_element(v.begin(), v.end());
    int passing = (int)count_if(v.begin(), v.end(), AboveK(k));
    cout << totalSum << " " << maxVal << " " << passing << "\\n";

    bool first = true;
    for (map<int, int>::const_iterator it = freq.begin(); it != freq.end(); ++it) {
        if (!first) cout << " ";
        cout << it->first << ":" << it->second;
        first = false;
    }
    cout << "\\n";
    return 0;
}
`,testCases:[{id:"tc-15-1",tier:"basic",label:"Descending sort, stats, and sorted frequency map",stdin:`6
40 90 40 75 90 40
75`,expectedStdout:`90 90 75 40 40 40
375 90 3
40:3 75:1 90:2
`},{id:"tc-15-2",tier:"edge",label:"Single negative element",stdin:`1
-5
0`,expectedStdout:`-5
-5 -5 0
-5:1
`},{id:"tc-15-3",tier:"stress",label:"All duplicates passing threshold",stdin:`4
50 50 50 50
50`,expectedStdout:`50 50 50 50
200 50 4
50:4
`,isHidden:!0}],localSanitizerCommand:"clang++ -Wall -Wextra -std=c++17 main.cpp -o app && ./app",bugTag:"dangling-pointer"},auditAi:{title:"Fix Classic STL Iterator & Algorithm Mistakes",context:"Spot two fatal STL bugs in this code using `std::list`, `std::vector`, and `std::max_element`.",lines:["list<int> lst;","lst.push_back(3); lst.push_back(1);","sort(lst.begin(), lst.end());","vector<int> v;","v.push_back(10); v.push_back(20);","int m = max_element(v.begin(), v.end());","cout << m << endl;"],acceptedLines:[2,5],explanation:"Line 3 fails to compile because `std::sort` needs random-access iterators, which `std::list` lacks—call `lst.sort();`. Line 6 fails because `max_element(...)` returns an iterator, NOT an `int`—write `int m = *max_element(v.begin(), v.end());`.",fixSnippet:`lst.sort();
int m = *max_element(v.begin(), v.end());`,bugTag:"linker-syntax"},feynman:{question:"Explain the 4 pillars of STL (Containers, Iterators, Algorithms, Functors), why `std::sort` fails on `std::list`, and when to choose `vector` vs `deque` vs `set` vs `map`.",rubricKeywords:["container","iterator","algorithm","functor"],sampleChecklist:["Named all 4 components (Containers, Iterators, Algorithms, Functors) and how `[begin, end)` decouples algorithms from containers.","Explained that `std::list` uses bidirectional iterators so `std::sort` fails—you must call `lst.sort()`.","Contrasted `vector` (random access, back push), `deque` (front+back push), `set` (unique sorted keys), and `map` (sorted key-value dictionary)."]},drawers:{oaPatterns:["Classic STL trap: erasing inside a `vector`/`map` loop with `for (it = v.begin(); it != v.end(); ++it) v.erase(it);` causes UB because `erase` invalidates `it`—assign `it = v.erase(it);` instead!","`stack::pop()`, `queue::pop()`, and `priority_queue::pop()` all return `void`—always read `.top()` or `.front()` BEFORE calling `.pop()`."],underTheHood:["Iterators are zero-overhead abstractions: `vector<int>::iterator` optimizes straight down to raw pointer arithmetic in `-O2` assembly!","Standard `set` and `map` nodes are heap-allocated Red-Black Tree nodes, guaranteeing $O(\\log n)$ worst-case lookup and preserving iterators across unrelated inserts."]}}],s=[{id:"ch-16",chapterNumber:16,trackId:5,title:"Complexity, Dynamic Structs & Linked Lists",subtitle:"ADT, Big-O/Omega/Theta, Search/Sort, Self-Referential Structs & Circular/Sparse Lists",mentalModel:"Think of an array like lockers bolted to a wall (instant jump to locker #i, slow to insert in the middle), while a Linked List is a treasure-hunt chain of clues on sticky notes anywhere in heap memory: each clue holds data plus the next address pointer.",keyTakeaways:["ADT = Type + Function Names + Behaviour (hides implementation: Array vs Linked List behind the same List interface).","Asymptotic bounds: O(g) = worst-case upper ceiling, Omega(g) = best-case lower floor, Theta(g) = tight exact growth; Insertion Sort is O(n) best vs O(n^2) worst.","Self-referential struct: struct Node { int data; Node* next; }; allocated dynamically with new and freed with delete (C: malloc/free).","Singly Linked List gives O(1) front insert; Doubly Linked List adds prev for O(1) two-way unlink; Circular Linked List sets last->next = head (traverse with do..while).","Core Unit 2 List Applications: Sparse Matrix (Triplet [r,c,v] + Fast Transpose), Polynomial Addition (coeff, exp), and Josephus Elimination Circle."],conceptSteps:[{title:"1. ADT & Asymptotic Complexity (O, Omega, Theta)",subtopics:["ADT Interface vs Implementation","Space Complexity S(P) = C + S_P(I)","Count Variable & Step-Frequency Table","Big-O / Big-Omega / Big-Theta Bounds","Transitivity & Transpose Rule","Linear O(n) vs Binary Search O(log n)"],analogy:"An ADT is a car dashboard (steering, brake, gas) — you know WHAT each control does without caring whether the engine runs on petrol or electricity. Asymptotic analysis measures how fast travel time grows as the highway gets longer.",explanation:"An **Abstract Data Type (ADT)** bundles a data domain, operation names, and behavioral rules while hiding internal storage (for instance, a `List` ADT can be backed by a contiguous array or a pointer-based linked list). Algorithm resource analysis splits into **Space Complexity** `S(P) = C + S_P(I)` — fixed code/scalar space `C` plus instance-dependent space `S_P(I)` such as dynamic buffers or recursion call frames — and **Time Complexity**, derived by summing `steps_per_execution * frequency` via the Count Variable or Table Method. Because machine speeds vary, we drop low-order terms and constant multipliers to classify growth rates as `n` scales: **Big-O** `O(g(n))` gives an asymptotic upper ceiling (`f(n) <= c * g(n)` for `n >= n0`, worst-case bound), **Big-Omega** `Omega(g(n))` gives an asymptotic lower floor (`f(n) >= c * g(n)`, best-case floor), and **Big-Theta** `Theta(g(n))` sandwiches `f(n)` tightly from both sides (`c1 * g(n) <= f(n) <= c2 * g(n)`). All three relations are reflexive and transitive, and obey the **Transpose Rule** (`f = O(g)` if and only if `g = Omega(f)`). A classic payoff is **Binary Search**: halving a sorted `n`-element array every iteration reduces remaining candidates as `n, n/2, n/4, ..., 1`, taking `k = floor(log2(n)) + 1` steps (`O(log n)` time, `O(1)` space), beating Linear Search (`O(n)`). Edge cases include empty arrays (`n == 0`), missing targets, and signed integer overflow in `(low + high) / 2` — always write `low + (high - low) / 2`!",snippet:`// Linear Search: O(n) unsorted  |  Binary Search: O(log n) sorted
int binarySearch(const int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,examples:[{label:"Normal Trace: Binary Search O(log n) on Sorted Array",code:`#include <iostream>
using namespace std;

int binarySearch(const int a[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == key) return mid;
        if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    int arr[] = {4, 11, 18, 25, 39, 52};
    cout << "Index of 25: " << binarySearch(arr, 6, 25) << "\\n";
    return 0;
}`,expectedOutput:"Index of 25: 3",whyItWorks:"Mid 0..5 hits `a[2]=18 < 25` -> `low=3`; mid 3..5 hits `a[4]=39 > 25` -> `high=3`; mid 3..3 matches `a[3]=25` in just 3 probes."},{label:"Edge / Trap Case: Empty Array & Missing Key Overflow Guard",code:`#include <iostream>
using namespace std;

int safeSearch(const int a[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == key) return mid;
        if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    int single[] = {10};
    cout << safeSearch(single, 0, 10) << " " << safeSearch(single, 1, 99) << "\\n";
    return 0;
}`,expectedOutput:"-1 -1",whyItWorks:"When `n == 0`, `high = -1 < low = 0`, so the loop never reads `a[0]`; when absent, `low` crosses `high` cleanly and returns `-1`."},{label:"Interview Scenario: First Occurrence (Lower Bound) With Duplicates",code:`#include <iostream>
using namespace std;

int firstOccurrence(const int a[], int n, int key) {
    int low = 0, high = n - 1, ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == key) { ans = mid; high = mid - 1; }
        else if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return ans;
}

int main() {
    int arr[] = {2, 5, 5, 5, 9};
    cout << "First 5 at index: " << firstOccurrence(arr, 5, 5) << "\\n";
    return 0;
}`,expectedOutput:"First 5 at index: 1",whyItWorks:"Instead of returning immediately on `a[mid] == 5`, saving `ans = mid` and tightening `high = mid - 1` keeps binary-searching left in `O(log n)` time."}],symbolBreakdown:[{symbol:"O(g(n))",meaning:"Big-O: asymptotic UPPER bound (worst-case growth ceiling)"},{symbol:"Omega(g(n))",meaning:"Big-Omega: asymptotic LOWER bound (best-case floor)"},{symbol:"Theta(g(n))",meaning:"Big-Theta: tight bound when upper and lower growth match"},{symbol:"low + (high - low) / 2",meaning:"Safe midpoint formula that avoids signed int overflow"}],rememberHook:"Big-O = Overhead ceiling, Omega = Optimistic floor, Theta = Tight squeeze! Binary search cuts the phonebook in half every step -> `O(log n)`.",checkQuestion:"Why does `low + (high - low) / 2` prevent signed integer overflow, and what distinguishes `Big-O` from `Big-Theta`? Ready for Topic 2?"},{title:"2. Bubble vs Insertion Sort & Self-Referential Structs",subtopics:["Bubble Sort & Early-Exit Swap Flag","Insertion Sort O(n) Best vs O(n^2) Worst","Self-Referential struct Node","Arrow Operator (->) vs (*ptr).field","Dynamic Heap Allocation (new / delete)","NULL Sentinel & Memory Leaks"],analogy:"Insertion Sort arranges playing cards in your hand one card at a time — if the deck is already sorted, each card needs just 1 quick check (`O(n)` best case!). A Linked List node is a scavenger-hunt clue holding a value plus the heap address of the next clue.",explanation:"Bubble Sort repeatedly compares adjacent pairs and bubbles the largest element to the end in `n - 1` passes (`O(n²)` worst and average; `O(n)` best only if you add an early-exit `swapped` flag). Insertion Sort maintains a sorted left prefix `arr[0..i-1]` and shifts larger elements one slot right until `key = arr[i]` fits in place: on already-sorted input the inner `while` stops immediately (`O(n)` best case), while reverse-sorted input performs `1 + 2 + ... + (n - 1) = n(n - 1)/2` shifts (`O(n²)` worst case, `O(1)` auxiliary space). Unlike arrays, linked structures grow dynamically without copying whole blocks by using a **self-referential struct**: a `struct Node` cannot contain a full `Node` by value (which would require infinite bytes), so it embeds a fixed-size pointer `` `Node* next` `` storing the heap address of the next `Node`. Allocate nodes on the heap with `new Node`, access fields through `` `temp->data` `` (shorthand for `` `(*temp).data` ``), always initialize `` `temp->next = NULL` `` (or `nullptr`) so traversals terminate cleanly instead of chasing garbage addresses, and release nodes with `delete` to prevent memory leaks.",snippet:`struct Node {
    int data;
    Node* next;   // self-referential pointer to next Node
};

Node* createNode(int val) {
    Node* temp = new Node;  // Heap allocation (C equivalent: malloc)
    temp->data = val;
    temp->next = NULL;
    return temp;
}`,examples:[{label:"Normal Trace: Insertion Sort Shifting Key Into Sorted Prefix",code:`#include <iostream>
using namespace std;

int main() {
    int a[] = {9, 4, 7, 1}, n = 4;
    for (int i = 1; i < n; i++) {
        int key = a[i], j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "");
    return 0;
}`,expectedOutput:"1 4 7 9",whyItWorks:"Each `a[i]` shifts only elements strictly greater than `key` right by one index (`a[j + 1] = a[j]`), keeping Insertion Sort stable and `O(1)` in-place."},{label:"Edge / Trap Case: Heap Node Sentinel Initialization & Delete",code:`#include <iostream>
using namespace std;

struct Node { int data; Node* next; };

int main() {
    Node* head = new Node{10, NULL};
    head->next = new Node{20, NULL};
    for (Node* cur = head; cur != NULL; cur = cur->next)
        cout << cur->data << " ";
    while (head != NULL) { Node* tmp = head; head = head->next; delete tmp; }
    return 0;
}`,expectedOutput:"10 20 ",whyItWorks:"Initializing `next = NULL` stops the `for` loop cleanly after `20`, and saving `tmp` before advancing `head` frees both heap nodes without Use-After-Free."},{label:"Interview Scenario: Early-Exit Bubble Sort Pass Counter (O(n) Best)",code:`#include <iostream>
using namespace std;

int countBubblePasses(int a[], int n) {
    int passes = 0;
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        passes++;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; swapped = true; }
        }
        if (!swapped) break;
    }
    return passes;
}

int main() {
    int sorted[] = {1, 2, 3, 4, 5};
    cout << "Passes on sorted: " << countBubblePasses(sorted, 5) << "\\n";
    return 0;
}`,expectedOutput:"Passes on sorted: 1",whyItWorks:"A single pass with zero swaps proves the array is already sorted, terminating Bubble Sort in `O(n)` instead of wasting all `n - 1` passes."}],symbolBreakdown:[{symbol:"Node* next",meaning:"Pointer to the same struct type (allowed because pointers always have fixed size)"},{symbol:"->",meaning:"Arrow operator: dereferences pointer and accesses member (`(*temp).data`)"},{symbol:"new Node / delete p",meaning:"C++ heap allocation & deallocation (replaces `malloc`/`free`)"},{symbol:"NULL",meaning:"Sentinel pointer indicating end of chain (`0x0`)"}],rememberHook:"A struct cannot contain a whole copy of itself (infinite size!), so it holds a POINTER to itself: `Node* next`.",checkQuestion:"Why does Insertion Sort run in `O(n)` on sorted input, and why must a self-referential struct store `Node* next` instead of `Node next`? Ready for Topic 3?"},{title:"3. Singly, Doubly, Circular & Cursor Linked Lists",subtopics:["Singly Linked List & FindPrevious","Pointer Wiring Order Rule","Doubly Linked List O(1) Unlink","Circular Linked List (do..while)","Cursor Linked List Array Pool","Head/Tail/Empty Boundary Guards"],analogy:"Singly linked = one-way subway line; Doubly linked = two-way avenue with forward and U-turn signs; Circular linked = a roundabout where the last exit loops straight back to Gate 1; Cursor list = numbered lockers simulating pointers inside a static array.",explanation:"In a **Singly Linked List (SLL)**, front insertion takes `O(1)` (`newNode->next = head; head = newNode`), while deleting an arbitrary key `x` takes `O(n)` because you must walk with `FindPrevious(x)` to rewire the predecessor forward link. Follow the **Golden Wiring Order**: link the NEW node into the chain FIRST before overwriting `head` or `` `prev->next` ``, or you drop the remaining nodes into a permanent memory leak! A **Doubly Linked List (DLL)** adds a `prev` pointer so unlinking a known node `*p` runs in `O(1)` without searching backward — just guard the two boundary cases where `p == head` (`p->prev == NULL`) or `p` is the tail (`p->next == NULL`). A **Circular Linked List (CLL)** connects `tail->next = head`, leaving zero `NULL` links when non-empty; therefore traversals use `do { ... cur = cur->next; } while (cur != head);` after an empty-list `head == NULL` guard, and single-node deletion checks `head->next == head`. Finally, when heap pointers are unavailable (embedded systems or static pools), a **Cursor Linked List** packs nodes into a fixed `cursorspace[]` array of `{ element, next }` indices, using `cursorspace[0].next` as the freelist head (`cursorAlloc` / `cursorFree`).",snippet:`struct DNode {
    int data;
    DNode* prev;
    DNode* next;
};

// Unlink middle node p in O(1) when p is neither head nor NULL
void unlinkMiddle(DNode* p) {
    p->prev->next = p->next;
    p->next->prev = p->prev;
    delete p;
}`,examples:[{label:"Normal Trace: SLL Safe Front Insertion & Traversal",code:`#include <iostream>
using namespace std;

struct Node { int data; Node* next; };

void pushFront(Node*& head, int val) {
    Node* n = new Node{val, head}; // wire n->next BEFORE moving head!
    head = n;
}

int main() {
    Node* head = NULL;
    pushFront(head, 10);
    pushFront(head, 20);
    pushFront(head, 30);
    for (Node* cur = head; cur != NULL; cur = cur->next)
        cout << cur->data << (cur->next ? " -> " : " -> NULL");
    return 0;
}`,expectedOutput:"30 -> 20 -> 10 -> NULL",whyItWorks:"Passing `Node*& head` by reference updates the caller `head`, and wiring `n->next = head` before `head = n` preserves the rest of the chain."},{label:"Edge / Trap Case: Doubly Linked Unlink Handling Head & Tail",code:`#include <iostream>
using namespace std;

struct DNode { int data; DNode* prev; DNode* next; };

void unlinkSafe(DNode*& head, DNode* p) {
    if (!p) return;
    if (p->prev) p->prev->next = p->next;
    else head = p->next;
    if (p->next) p->next->prev = p->prev;
    delete p;
}

int main() {
    DNode* a = new DNode{1, NULL, NULL};
    DNode* b = new DNode{2, a, NULL};
    a->next = b;
    DNode* head = a;
    unlinkSafe(head, a); // unlinking head safely!
    cout << "New head: " << head->data << " prev=" << (head->prev == NULL) << "\\n";
    delete head;
    return 0;
}`,expectedOutput:"New head: 2 prev=1",whyItWorks:"Checking `if (p->prev)` and `if (p->next)` prevents dereferencing `NULL` when deleting the first (`head`) or last node."},{label:"Interview Scenario: Fast/Slow Pointer Middle of SLL in O(n), O(1)",code:`#include <iostream>
using namespace std;

struct Node { int data; Node* next; };

int main() {
    Node e{5, NULL}, d{4, &e}, c{3, &d}, b{2, &c}, a{1, &b};
    Node *slow = &a, *fast = &a;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
    }
    cout << "Middle: " << slow->data << "\\n";
    return 0;
}`,expectedOutput:"Middle: 3",whyItWorks:"Moving `fast` 2 steps per 1 step of `slow` lands `slow` at the exact midpoint when `fast` hits the end, requiring only one pass and `O(1)` extra space."}],symbolBreakdown:[{symbol:"p->prev->next",meaning:"Updates the predecessor node so it skips over `p`"},{symbol:"do..while (cur != head)",meaning:"Visits `head` first, then stops cleanly after circling back"},{symbol:"cursorspace[0]",meaning:"Head index of unused slots in an array-based Cursor Linked List"}],rememberHook:"Rule of Order when splicing a node in: wire the NEW node links FIRST, THEN overwrite `head` or `prev->next` — otherwise you lose the rest of the chain forever!",checkQuestion:"Why must a Circular Linked List traversal guard `head == NULL` and use `do..while (cur != head)` instead of `while (cur != NULL)`? Ready for Topic 4?"},{title:"4. Classic List Applications: Sparse Matrix, Polynomials & Josephus",subtopics:["Sparse Matrix Triplet [r, c, v]","Naive vs Fast Transpose O(cols + terms)","Polynomial Linked List (coeff, exp)","Two-Pointer Exponent Merge O(m + n)","Josephus Elimination Circle","Single-Survivor & k=1 Edge Cases"],analogy:"Storing a 1000x1000 matrix with 5 non-zero numbers as a full grid is like printing a million-page book for 5 words; a Triplet table stores only those 5 coordinates. Adding two polynomials is a two-finger merge of sorted exponent lists.",explanation:"Three classic DSA applications showcase why structured lists beat naive grids: (1) **Sparse Matrix Triplet** stores `{totalRows, totalCols, nonZeroCount}` in header row `A[0]` and non-zero `{row, col, val}` entries in `A[1..t]`, shrinking storage from `R * C` to `3 * (t + 1)`. Naive transpose scans all `t` terms for every column in `O(cols * t)`, whereas **Fast Transpose** counts `rowTerms[col]` and computes prefix sums `startPos[col]` so each entry drops directly into its destination index in `O(cols + t)` time! (2) **Polynomial Addition** stores terms sorted by descending exponent `(coeff, exp)` and merges two lists in `O(m + n)` time: copy the higher exponent directly, or add coefficients when exponents match (skipping the term if `coeffSum == 0`!). (3) **Josephus Elimination Circle** links `n` players in a Circular Linked List and walks `k - 1` steps per round (`prev`, `cur`), unlinking `cur` until `cur->next == cur` in `O(n * k)` time (always guarding `n == 1` where zero eliminations occur).",snippet:`struct Term {
    int row;
    int col;
    int val;
};

// Triplet row 0 holds metadata: {totalRows, totalCols, nonZeroCount}
// Followed by actual non-zero entries sorted in row-major order.`,examples:[{label:"Normal Trace: Polynomial Addition Two-Pointer Merge (With Zero Cancel)",code:`#include <iostream>
#include <vector>
using namespace std;

struct PolyTerm { int coeff, exp; };

int main() {
    vector<PolyTerm> A = {{3, 4}, {2, 2}, {5, 0}};
    vector<PolyTerm> B = {{4, 3}, {-2, 2}, {1, 0}};
    size_t i = 0, j = 0;
    while (i < A.size() && j < B.size()) {
        if (A[i].exp > B[j].exp) { cout << A[i].coeff << "x^" << A[i].exp << " "; i++; }
        else if (B[j].exp > A[i].exp) { cout << B[j].coeff << "x^" << B[j].exp << " "; j++; }
        else {
            int s = A[i].coeff + B[j].coeff;
            if (s != 0) cout << s << "x^" << A[i].exp << " ";
            i++; j++;
        }
    }
    return 0;
}`,expectedOutput:"3x^4 4x^3 6x^0 ",whyItWorks:"The `2x^2` and `-2x^2` terms cancel to `0` (`s != 0` skips emitting a zero term), while all other terms merge in one `O(m + n)` pass."},{label:"Edge / Trap Case: Fast Transpose O(cols + terms) Prefix Offsets",code:`#include <iostream>
#include <vector>
using namespace std;

struct Triplet { int r, c, v; };

int main() {
    vector<Triplet> A = {{3, 4, 3}, {0, 2, 5}, {1, 0, 8}, {2, 2, 7}};
    int cols = A[0].c, terms = A[0].v;
    vector<int> count(cols, 0), start(cols, 1);
    for (int i = 1; i <= terms; i++) count[A[i].c]++;
    for (int c = 1; c < cols; c++) start[c] = start[c - 1] + count[c - 1];
    vector<Triplet> T(terms + 1);
    T[0] = {cols, A[0].r, terms};
    for (int i = 1; i <= terms; i++) {
        int pos = start[A[i].c]++;
        T[pos] = {A[i].c, A[i].r, A[i].v};
    }
    for (int i = 1; i <= terms; i++)
        cout << "(" << T[i].r << "," << T[i].c << "," << T[i].v << ") ";
    return 0;
}`,expectedOutput:"(0,1,8) (2,0,5) (2,2,7) ",whyItWorks:"`start[col]` precomputes each column bucket start after header row `0`, placing all transposed entries in row-major order in `O(cols + terms)` time."},{label:"Interview Scenario: Josephus O(n) Recurrence Cross-Check",code:`#include <iostream>
using namespace std;

int josephusSurvivor(int n, int k) {
    int pos = 0; // 0-indexed survivor for n = 1
    for (int i = 2; i <= n; i++) {
        pos = (pos + k) % i;
    }
    return pos + 1; // convert back to 1-indexed ID
}

int main() {
    cout << "Survivor(n=5, k=3): " << josephusSurvivor(5, 3) << "\\n";
    return 0;
}`,expectedOutput:"Survivor(n=5, k=3): 4",whyItWorks:"While a Circular List directly lists every eliminated ID in `O(n * k)`, the DP recurrence `pos = (pos + k) % i` predicts the final survivor in `O(n)` time and `O(1)` space."}],symbolBreakdown:[{symbol:"Triplet[0]",meaning:"Header record storing matrix dimensions and non-zero element count"},{symbol:"Fast Transpose",meaning:"Precomputes `startingPos[col]` array to place transposed entries in one pass"},{symbol:"head->next == head",meaning:"Circular list termination condition: exactly 1 survivor remains"}],rememberHook:"Triplet Row 0 = Header Meta; Poly Add = Two-finger Merge on exponents; Josephus = Circular List step `k - 1`, unlink `k`-th!",checkQuestion:"How does Fast Transpose avoid scanning all non-zero terms for each column, and what edge cases must Polynomial Addition and Josephus handle? Ready for the memory hooks and challenge?"}],memoryHooks:[{question:"Why does Binary Search require an Array rather than a Singly Linked List for O(log n)?",answer:"Binary search needs O(1) random access to arr[mid]; jumping to mid in a linked list takes O(n) walking!"},{question:"What happens if you assign head = newNode BEFORE setting newNode->next = head?",answer:"The old list address in head is overwritten, dropping the entire existing list into a permanent memory leak!"},{question:"In a Sparse Matrix Triplet array, what does row index 0 store?",answer:"Header metadata: A[0].row = total rows, A[0].col = total columns, A[0].val = total non-zero elements."}],predictBeforeRun:{prompt:"Trace what happens when inserting `val = 99` at the front of an existing Singly Linked List `head` (currently `10 -> 20 -> NULL`):",brokenCode:`void insertFront(Node*& head, int val) {
    Node* n = new Node;
    n->data = val;
    head = n;
    n->next = head;
}`,fixedCode:`void insertFront(Node*& head, int val) {
    Node* n = new Node;
    n->data = val;
    n->next = head;
    head = n;
}`,options:["Prints 99 10 20","Creates a self-loop 99 -> 99 -> 99... and leaks 10 -> 20 forever","Throws a compile error on n->next = head","Reverses the list to 20 -> 10 -> 99"],correctIndex:1,explanation:"Setting `head = n` BEFORE `n->next = head` makes `n->next` point back to `n` itself! Every traversal loops forever on 99, while `10 -> 20` is lost with no pointer left."},visualizerSteps:[{step:1,line:1,caption:"Allocate two heap nodes and link head(10) -> second(20) -> head (Circular)",codeExcerpt:"head->next = second; second->next = head;",cells:[{id:"head",name:"head",type:"Node*",value:"0x2000",address:"0x1000",region:"stack",pointsTo:"n1"},{id:"n1",name:"Node(10)",type:"Node",value:"{10, next:0x2020}",address:"0x2000",region:"heap",pointsTo:"n2"},{id:"n2",name:"Node(20)",type:"Node",value:"{20, next:0x2000}",address:"0x2020",region:"heap",pointsTo:"n1",note:"Circular back-edge"}],abiNote:"Circular Linked List has zero NULL pointers when non-empty."},{step:2,line:2,caption:"Unlink Node(20) cleanly: redirect head->next to n2->next (0x2000) before delete",codeExcerpt:"head->next = victim->next; delete victim;",cells:[{id:"head",name:"head",type:"Node*",value:"0x2000",address:"0x1000",region:"stack",pointsTo:"n1"},{id:"n1",name:"Node(10)",type:"Node",value:"{10, next:0x2000}",address:"0x2000",region:"heap",pointsTo:"n1",note:"head->next == head -> 1 left!"},{id:"n2",name:"victim",type:"Node",value:"FREED",address:"0x2020",region:"ub",note:"Returned via delete"}]}],parsons:{prompt:"Arrange the lines to safely delete the target node matching key in a Singly Linked List (handling front or middle match) without leaking memory:",lines:["Node* cur = head; Node* prev = NULL;","while (cur != NULL && cur->data != key) { prev = cur; cur = cur->next; }","if (cur == NULL) return;","if (prev == NULL) head = cur->next; else prev->next = cur->next;","delete cur;"],correctOrder:[0,1,2,3,4],hint:"Track cur and prev together, bail out if not found, bypass cur (updating head if prev is NULL), and delete cur last."},challenge:{title:"Circular Linked List: Josephus Circle Simulator",prompt:"Read two integers `n` and `k` (`n >= 1`, `k >= 1`). Build a **Circular Linked List** of `n` nodes numbered `1` through `n` using a self-referential `struct Node` and `new`. Repeatedly count `k` steps (skip `k - 1` nodes from current, eliminate the `k`-th node with `delete`) until one node remains (`cur->next == cur`). Print the eliminated IDs separated by spaces on the first line (or `Eliminated: none` if `n == 1`) as `Eliminated: 3 1 5 2 4`, and on the second line print `Survivor: X`. Delete the final survivor before exiting so zero bytes leak!",starterFiles:{"main.cpp":`#include <iostream>
using namespace std;

struct Node {
    int id;
    Node* next;
};

int main() {
    int n, k;
    if (!(cin >> n >> k)) return 0;

    // 1. Build circular linked list 1 -> 2 -> ... -> n -> 1

    // 2. Eliminate every k-th node until 1 survivor remains

    // 3. Print "Eliminated: ..." and "Survivor: X", then delete survivor
    return 0;
}
`},solutionCode:`#include <iostream>
using namespace std;

struct Node {
    int id;
    Node* next;
};

int main() {
    int n, k;
    if (!(cin >> n >> k)) return 0;

    Node* head = NULL;
    Node* tail = NULL;
    for (int i = 1; i <= n; i++) {
        Node* temp = new Node;
        temp->id = i;
        if (head == NULL) {
            head = temp;
            tail = temp;
            temp->next = head;
        } else {
            tail->next = temp;
            tail = temp;
            tail->next = head;
        }
    }

    cout << "Eliminated:";
    if (n == 1) {
        cout << " none" << endl;
    } else {
        Node* cur = head;
        Node* prev = tail;
        while (cur->next != cur) {
            for (int step = 1; step < k; step++) {
                prev = cur;
                cur = cur->next;
            }
            cout << " " << cur->id;
            prev->next = cur->next;
            Node* victim = cur;
            cur = prev->next;
            delete victim;
        }
        cout << endl;
        head = cur;
    }

    cout << "Survivor: " << head->id << endl;
    delete head;
    return 0;
}
`,testCases:[{id:"tc-1",tier:"basic",label:"Classic Josephus n=5, k=3",stdin:`5 3
`,expectedStdout:`Eliminated: 3 1 5 2
Survivor: 4`},{id:"tc-2",tier:"edge",label:"Single person n=1, k=4",stdin:`1 4
`,expectedStdout:`Eliminated: none
Survivor: 1`},{id:"tc-3",tier:"stress",label:"Step k=1 sequential sweep (n=6)",stdin:`6 1
`,expectedStdout:`Eliminated: 1 2 3 4 5
Survivor: 6`}],localSanitizerCommand:"g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app",bugTag:"memory-leak"},auditAi:{title:"Audit AI Code: Circular List Traversal & Deletion Bug",context:"The code tries to print all nodes in a Circular Linked List and free a Singly/Circular list, but hits an infinite loop / UAF.",lines:["void printCLL(Node* head) {","    if (head == NULL) return;","    Node* cur = head;","    while (cur != NULL) {",'        cout << cur->data << " ";',"        cur = cur->next;","    }","}"],acceptedLines:[3],explanation:'A non-empty Circular Linked List NEVER reaches NULL! `while (cur != NULL)` spins forever around the ring. Use `do { cout << cur->data << " "; cur = cur->next; } while (cur != head);` instead.',fixSnippet:`do {
    cout << cur->data << " ";
    cur = cur->next;
} while (cur != head);`,bugTag:"dangling-pointer"},feynman:{question:"Explain why Insertion Sort beats Bubble Sort on nearly sorted input, and compare Array List vs Singly Linked List vs Doubly Linked List on access time, insertion, and memory.",rubricKeywords:["O(n)","shift","pointer","prev","random access","O(1)"],sampleChecklist:["State Insertion Sort runs in O(n) best-case when already sorted vs Bubble Sort O(n^2) unless flag-optimized.","Arrays give O(1) index lookup via base + i*size, but O(n) middle insert/delete due to shifting.","Linked lists allow O(1) splice with a pointer, but need O(n) sequential traversal to locate an index and extra pointer storage."]},drawers:{oaPatterns:["Fast/Slow Pointer (Tortoise & Hare) finds the middle of a Singly Linked List or detects a cycle in O(n) time and O(1) space.","Sparse Matrix Fast Transpose builds rowSize[col] and startPos[col] counts so each non-zero jumps directly to its final slot in O(cols + terms).","Polynomial Addition merges two sorted linked lists by comparing expA vs expB just like Merge Sort."],underTheHood:["Every malloc/new block carries hidden heap allocator header metadata (~8-16 bytes) plus pointer alignment, so storing tiny `int`s in a Linked List uses 3-4x more RAM than an int array.","Sequential array scans hit CPU L1 cache prefetching; linked-list pointer chasing scatters across heap pages causing cache misses."]}},{id:"ch-17",chapterNumber:17,trackId:5,title:"Stacks, Queues, Deques & Priority Queues",subtitle:"LIFO Stacks, Tower of Hanoi, Infix-Postfix, Circular Queue, Deque & Priority Queue",mentalModel:"A Stack is a vertical Pringles can (Last In, First Out at top), while a Circular Queue is a rotating luggage carousel where rear wraps back to slot 0 using modulo arithmetic.",keyTakeaways:["Stack (LIFO): push/pop/peek operate strictly at top (O(1)). Underflow if top == -1; Overflow if top == SIZE - 1.","Recursion runs on the CPU Call Stack using Activation Records (params, locals, return address); Tower of Hanoi takes 2^n - 1 moves.","Infix-to-Postfix & Postfix Evaluation both run in O(N) with a stack; remember opnd2 pops FIRST, opnd1 pops SECOND before opnd1 op opnd2.","Linear Queue wastes freed front slots forever; Circular Queue fixes this using (rear + 1) % CAP == front (one guard slot empty or count tracking).","Deque supports insert/delete at both front and rear (Input/Output Restricted); Priority Queue serves highest-priority element first (O(log n) Binary Heap vs O(n) sorted list)."],conceptSteps:[{title:"1. Stack ADT, Call Frames & Tower of Hanoi",subtopics:["LIFO Stack ADT (push/pop/peek)","Array vs Linked Stack O(1) Ops","Underflow & Overflow Guards","CPU Call Stack & Activation Records","Tower of Hanoi 2^n - 1 Derivation","Base Case n == 0 Recursion Safety"],analogy:"A Stack is a vertical Pringles can where only the top chip is reachable. When function A calls B which calls C, the CPU drops a sticky-note Activation Record onto the Call Stack so C knows exact local values and which instruction line to return to.",explanation:"A **Stack** enforces **LIFO (Last-In, First-Out)**: `push` inserts onto the top, `pop` removes from the top, and `peek` reads the top without removing it — all in strict `O(1)` time. An array-backed stack starts at `top = -1`: popping when `top == -1` triggers **Underflow**, while pushing when `top == CAP - 1` triggers **Overflow**. A linked stack prepends nodes at `head` (`newNode->next = top; top = newNode;`) so capacity grows dynamically until heap exhaustion (`O(1)` time, `O(n)` space). Every recursive function runs on the implicit CPU **Call Stack**, pushing an **Activation Record** (parameters, local variables, return address) per call. **Tower of Hanoi** moves `n` disks from `src` to `dest` via `temp` by solving `n - 1` disks `src -> temp`, moving disk `n` `src -> dest`, and moving `n - 1` `temp -> dest`. Because `T(n) = 2*T(n - 1) + 1` with `T(0) = 0`, expanding yields `1 + 2 + 4 + ... + 2^(n-1) = 2^n - 1` moves (`O(2^n)` time, `O(n)` call-stack space). Always include the `n == 0` base case to avoid infinite recursion and stack overflow.",snippet:`void hanoi(int n, char src, char dest, char temp) {
    if (n == 0) return;
    hanoi(n - 1, src, temp, dest);   // move top n-1 out of the way
    cout << "Move disk " << n << " from " << src << " to " << dest << endl;
    hanoi(n - 1, temp, dest, src);   // stack n-1 onto destination
}`,examples:[{label:"Normal Trace: Array Stack Push, Peek & LIFO Pop Sequence",code:`#include <iostream>
using namespace std;

int main() {
    int st[4], top = -1;
    st[++top] = 10; st[++top] = 20; st[++top] = 30;
    cout << "Peek: " << st[top] << " | Pop order: ";
    while (top >= 0) cout << st[top--] << " ";
    return 0;
}`,expectedOutput:"Peek: 30 | Pop order: 30 20 10 ",whyItWorks:"Pre-increment `++top` places each item at `0, 1, 2`, and post-decrement `top--` yields items in strict Last-In, First-Out order."},{label:"Edge / Trap Case: Underflow & Overflow Guarded Array Stack",code:`#include <iostream>
using namespace std;

int main() {
    const int CAP = 2;
    int st[CAP], top = -1;
    auto push = [&](int x) { if (top == CAP - 1) cout << "Overflow "; else st[++top] = x; };
    auto pop = [&]() { if (top == -1) cout << "Underflow "; else top--; };
    pop();
    push(5); push(8); push(13);
    cout << "Top=" << st[top] << "\\n";
    return 0;
}`,expectedOutput:"Underflow Overflow Top=8",whyItWorks:"Checking `top == -1` before decrementing and `top == CAP - 1` before incrementing blocks out-of-bounds reads/writes on `st[-1]` and `st[2]`."},{label:"Interview Scenario: Tower of Hanoi Move Count & 2-Disk Trace",code:`#include <iostream>
using namespace std;

void hanoi(int n, char s, char d, char t, int& moves) {
    if (n == 0) return;
    hanoi(n - 1, s, t, d, moves);
    cout << n << ":" << s << "->" << d << " ";
    moves++;
    hanoi(n - 1, t, d, s, moves);
}

int main() {
    int moves = 0;
    hanoi(2, 'A', 'C', 'B', moves);
    cout << "| Total=" << moves << "\\n";
    return 0;
}`,expectedOutput:"1:A->B 2:A->C 1:B->C | Total=3",whyItWorks:"For `n = 2`, recursion executes `2^2 - 1 = 3` moves, never placing a larger disk onto a smaller one."}],symbolBreakdown:[{symbol:"top == -1",meaning:"Stack empty condition (underflow guard before `pop`)"},{symbol:"2^n - 1",meaning:"Exact minimum moves required by Tower of Hanoi for `n` disks"},{symbol:"Activation Record",meaning:"Stack frame holding return address, arguments, and local variables"}],rememberHook:'Hanoi 3-step chant: "n-1 from S to T, biggest S to D, n-1 from T to D!" — total moves = `2^n - 1`.',checkQuestion:"Why does Tower of Hanoi take `2^n - 1` moves yet only `O(n)` call-stack space at any moment? Ready for Topic 2?"},{title:"2. Balanced Brackets, Infix-to-Postfix & RPN Evaluation",subtopics:["Balanced Parentheses Matching","Precedence & Associativity Rules","Infix-to-Postfix Shunting Stack","Right-Associative ^ Exception","Postfix RPN Evaluation Order (opnd2 First)","Single-Pass O(N) Time & Space"],analogy:"Humans write `3 + 4 * 2` (operators in the middle, needing parentheses); calculators love Postfix `3 4 2 * +` because operands meet their operators immediately left-to-right with zero parentheses!",explanation:"Three foundational stack algorithms all run in `O(N)` time and `O(N)` worst-case stack space because each token is pushed and popped at most once: (1) **Balanced Brackets** pushes opening symbols `(`, `[`, `{` and on any closing symbol verifies the stack is non-empty and its top matches the matching opener before popping — checking `st.empty()` at the end catches unclosed openers! (2) **Infix-to-Postfix** emits operands immediately, pushes `(`, pops until `(` on `)` (discarding both), and when scanning an operator `op` pops any stacked operator with higher precedence — or equal precedence if `op` is left-associative (`+`, `-`, `*`, `/`), while skipping equal-precedence pop for right-associative `^` — before pushing `op`, then flushes remaining operators. (3) **Postfix (RPN) Evaluation** pushes numeric operands and on an operator pops the RIGHT operand `opnd2` FIRST and the LEFT operand `opnd1` SECOND, computes `opnd1 op opnd2`, and pushes the result. Reversing `opnd1` and `opnd2` breaks non-commutative `-` and `/`, and integer division by zero must be guarded.",snippet:`// Postfix evaluation: WATCH THE POP ORDER for '-' and '/'!
int opnd2 = pop();   // top of stack is ALWAYS the RIGHT operand
int opnd1 = pop();   // second item is the LEFT operand
int res = 0;
if (tok == '-') res = opnd1 - opnd2;
else if (tok == '/') res = opnd1 / opnd2;
push(res);`,examples:[{label:"Normal Trace: Infix-to-Postfix + Evaluation of (2+3)*4",code:`#include <iostream>
#include <string>
using namespace std;

int prec(char c) { return (c == '*' || c == '/') ? 2 : (c == '+' || c == '-') ? 1 : 0; }

int main() {
    string in = "(2+3)*4", post, ops;
    for (char c : in) {
        if (c >= '0' && c <= '9') post += c;
        else if (c == '(') ops.push_back(c);
        else if (c == ')') { while (ops.back() != '(') { post += ops.back(); ops.pop_back(); } ops.pop_back(); }
        else { while (!ops.empty() && ops.back() != '(' && prec(ops.back()) >= prec(c)) { post += ops.back(); ops.pop_back(); } ops.push_back(c); }
    }
    while (!ops.empty()) { post += ops.back(); ops.pop_back(); }
    cout << "Postfix: " << post << "\\n";
    return 0;
}`,expectedOutput:"Postfix: 23+4*",whyItWorks:"`(` traps `+` inside the sub-expression until `)` flushes `+` into `23+`, then `*` waits for `4` and flushes at the end."},{label:"Edge / Trap Case: Pop Order on Non-Commutative Subtraction & Division",code:`#include <iostream>
using namespace std;

int main() {
    int st[10], top = -1;
    st[++top] = 8; // pushed first -> LEFT operand (opnd1)
    st[++top] = 2; // pushed second -> RIGHT operand (opnd2)
    int opnd2 = st[top--];
    int opnd1 = st[top--];
    cout << "8 2 - => " << (opnd1 - opnd2) << ", 8 2 / => " << (opnd1 / opnd2) << "\\n";
    return 0;
}`,expectedOutput:"8 2 - => 6, 8 2 / => 4",whyItWorks:"Because `2` was pushed after `8`, the first pop yields `opnd2 = 2` and the second pop yields `opnd1 = 8`, computing `8 - 2 = 6` rather than `-6`."},{label:"Interview Scenario: Next Greater Element via Monotonic Stack O(n)",code:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> a = {4, 5, 2, 10}, nge(4, -1), st;
    for (int i = 0; i < 4; i++) {
        while (!st.empty() && a[st.back()] < a[i]) {
            nge[st.back()] = a[i];
            st.pop_back();
        }
        st.push_back(i);
    }
    for (int x : nge) cout << x << " ";
    return 0;
}`,expectedOutput:"5 10 10 -1 ",whyItWorks:"Every index enters and leaves the stack at most once, resolving each waiting element as soon as a larger value arrives in `O(n)` total time."}],symbolBreakdown:[{symbol:"opnd2 then opnd1",meaning:'For `"8 2 -"`, `2` was pushed last so `2` pops first -> compute `8 - 2 = 6`'},{symbol:"prec(stackTop) >= prec(op)",meaning:"Left-associative operators (`+ - * /`) pop equal-or-higher precedence first"}],rememberHook:"Top of stack is RIGHTY (`opnd2`)! Swap `opnd1` and `opnd2` on subtraction/division and `8 2 -` turns into `-6`!",checkQuestion:"Why does the Shunting algorithm use `>=` for `+ - * /` yet strictly `>` for right-associative `^`, and why does `opnd2` pop before `opnd1`? Ready for Topic 3?"},{title:"3. Linear vs Circular Queue & FCFS Scheduling",subtopics:["FIFO Queue Operations","Linear Queue False-Full Trap","Circular Queue Modulo Wrap (% CAP)","Sentinel Empty/Full State (-1 Reset)","Count-Based vs 1-Guard-Slot Full Check","FCFS Turnaround & Waiting Time"],analogy:"A straight ticket queue moves toward the back wall until `rear` hits the end even if 4 front seats just emptied! Bend the queue into a circular carousel (`% CAP`) and `rear` wraps back to index `0` cleanly.",explanation:"A **Queue** enforces **FIFO (First-In, First-Out)**: `enqueue` inserts at `rear` and `dequeue` removes from `front` in `O(1)` time (`O(CAP)` space). A naive linear array queue increments `front++` on dequeue and `rear++` on enqueue; once `rear == CAP - 1`, it reports full even if slots `0..front-1` are empty (unless you shift all elements in `O(n)`). A **Circular Queue (Ring Buffer)** wraps both pointers using `(idx + 1) % CAP` in `O(1)` with zero shifting. With `-1` empty sentinel (`front = rear = -1`), enqueue sets `front = 0` on the first item, full is `(rear + 1) % CAP == front`, and dequeue resets `front = rear = -1` when `front == rear` (the last item leaves!). Alternatively, tracking `size` lets you use all `CAP` slots without sacrificing a guard slot. In OS **FCFS CPU Scheduling**, a ready queue processes arrivals in order: Completion Time `CT`, Turnaround Time `TAT = CT - AT`, and Waiting Time `WT = TAT - BT`.",snippet:`const int CAP = 5;
int cq[CAP], front = -1, rear = -1;

bool isFull()  { return (rear + 1) % CAP == front; }
bool isEmpty() { return front == -1; }

void enqueue(int x) {
    if (isFull()) return;
    if (isEmpty()) front = 0;
    rear = (rear + 1) % CAP;
    cq[rear] = x;
}`,examples:[{label:"Normal Trace: Circular Queue Wrap-Around Reuse of Freed Slots",code:`#include <iostream>
using namespace std;

int main() {
    const int CAP = 3;
    int q[CAP], f = -1, r = -1;
    auto enq = [&](int x) {
        if ((r + 1) % CAP == f) return;
        if (f == -1) f = 0;
        r = (r + 1) % CAP; q[r] = x;
    };
    auto deq = [&]() {
        int val = q[f];
        if (f == r) f = r = -1; else f = (f + 1) % CAP;
        return val;
    };
    enq(10); enq(20); enq(30);
    cout << deq() << " ";
    enq(40); // wraps rear to index 0!
    cout << deq() << " " << deq() << " " << deq() << "\\n";
    return 0;
}`,expectedOutput:"10 20 30 40",whyItWorks:"After `10` leaves index `0`, `enqueue(40)` computes `r = (2 + 1) % 3 = 0` and reuses slot `0` without shifting `20` or `30`."},{label:"Edge / Trap Case: Resetting front = rear = -1 on Last Dequeue",code:`#include <iostream>
using namespace std;

int main() {
    const int CAP = 4;
    int q[CAP], f = 0, r = 0;
    q[0] = 99;
    // Dequeue sole remaining element:
    if (f == r) { f = -1; r = -1; }
    else f = (f + 1) % CAP;
    cout << "isEmpty=" << (f == -1) << " isFull=" << ((r + 1) % CAP == f) << "\\n";
    return 0;
}`,expectedOutput:"isEmpty=1 isFull=0",whyItWorks:"Without resetting `f = r = -1` when `f == r`, `f` advances to `1` while `r` stays `0`, falsely triggering `(r + 1) % CAP == f` (Full!) on an empty queue."},{label:"Interview Scenario: FCFS Queue Waiting & Turnaround Times",code:`#include <iostream>
using namespace std;

int main() {
    int at[] = {0, 1, 2}, bt[] = {4, 3, 2}, time = 0, sumWT = 0;
    for (int i = 0; i < 3; i++) {
        if (time < at[i]) time = at[i];
        time += bt[i];
        int tat = time - at[i];
        sumWT += (tat - bt[i]);
    }
    cout << "Total WT: " << sumWT << "\\n";
    return 0;
}`,expectedOutput:"Total WT: 8",whyItWorks:"Jobs finish at `4, 7, 9`, giving Turnaround Times `4, 6, 7` and Waiting Times `0 + 3 + 5 = 8`."}],symbolBreakdown:[{symbol:"(rear + 1) % CAP == front",meaning:"Circular queue is full when next `rear` slot collides with `front`"},{symbol:"front == rear == -1",meaning:"Reset both indices to `-1` when the last item dequeues"},{symbol:"TAT = CT - AT",meaning:"CPU Turnaround Time = Completion Time minus Arrival Time"}],rememberHook:"Whenever an array queue needs wrap-around, think `% CAP`! Reset `front = rear = -1` when the last item leaves.",checkQuestion:"Why does a Circular Queue reset `front = rear = -1` when `front == rear` during dequeue, and how does `% CAP` prevent `O(n)` shifting? Ready for Topic 4?"},{title:"4. Deque & Priority Queue Variants",subtopics:["Double-Ended Queue (Deque) 4 Ops","Input-Restricted vs Output-Restricted","Circular Backward Wrap ((idx - 1 + CAP) % CAP)","Ascending vs Descending Priority Queue","Array/List vs Binary Heap Trade-offs","Sliding Window Max Monotonic Deque"],analogy:"A Deque is a two-door train car where passengers enter or exit from either front or rear, while an ER Triage Priority Queue lets critical patients jump straight to the front regardless of arrival time.",explanation:"A **Deque (Double-Ended Queue)** supports `insertFront`, `insertRear`, `deleteFront`, and `deleteRear` all in `O(1)` time using a circular array or doubly linked list. Watch the backward wrap trap in a circular array: decrementing `front` at `0` in C++ gives `-1 % CAP == -1`, so always write `(front - 1 + CAP) % CAP`! Variants restrict one end: **Input-Restricted Deque** allows insertion at ONE end (`rear`) and deletion at BOTH; **Output-Restricted Deque** allows deletion at ONE end (`front`) and insertion at BOTH. A **Priority Queue (PQ)** serves the minimum-key (**Ascending PQ**) or maximum-key (**Descending PQ**) element first rather than strict FIFO: an unsorted list gives `O(1)` insert and `O(n)` extract, a sorted list flips that to `O(n)` insert and `O(1)` extract, while a **Binary Heap** balances both at `O(log n)` insert/extract and `O(1)` peek.",snippet:`// Priority Queue complexity trade-off (Ascending / Descending):
// Unsorted Array/List: O(1) push, O(n) extractMin
// Sorted Array/List:   O(n) push, O(1) extractMin
// Binary Heap:         O(log n) push, O(log n) extractMin, O(1) peek`,examples:[{label:"Normal Trace: Circular Deque Front & Rear Operations",code:`#include <iostream>
using namespace std;

int main() {
    const int CAP = 5;
    int dq[CAP], f = -1, r = -1;
    auto pushFront = [&](int x) {
        if (f == -1) f = r = 0;
        else f = (f - 1 + CAP) % CAP;
        dq[f] = x;
    };
    auto pushRear = [&](int x) {
        if (f == -1) f = r = 0;
        else r = (r + 1) % CAP;
        dq[r] = x;
    };
    pushRear(20); pushFront(10); pushRear(30);
    cout << "Front=" << dq[f] << " Rear=" << dq[r] << "\\n";
    return 0;
}`,expectedOutput:"Front=10 Rear=30",whyItWorks:"`pushFront(10)` wraps `f` safely from `0` to `(0 - 1 + 5) % 5 = 4`, placing `10` ahead of `20` and `30` in `O(1)`."},{label:"Edge / Trap Case: C++ Negative Modulo Trap on Backward Wrap",code:`#include <iostream>
using namespace std;

int main() {
    int CAP = 5, front = 0;
    int buggy = (front - 1) % CAP;         // -1 in C++ -> UB array index!
    int safe  = (front - 1 + CAP) % CAP;   // 4 -> valid circular index!
    cout << "buggy=" << buggy << " safe=" << safe << "\\n";
    return 0;
}`,expectedOutput:"buggy=-1 safe=4",whyItWorks:"C++ `%` preserves the dividend sign (`-1 % 5 == -1`), so adding `+ CAP` before `% CAP` keeps backward wrap indices in `[0, CAP - 1]`."},{label:"Interview Scenario: Sliding Window Maximum Using Monotonic Deque O(n)",code:`#include <iostream>
#include <deque>
#include <vector>
using namespace std;

int main() {
    vector<int> a = {1, 3, -1, -3, 5, 3}, out;
    deque<int> dq; // stores indices in strictly decreasing value order
    int k = 3;
    for (int i = 0; i < (int)a.size(); i++) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) out.push_back(a[dq.front()]);
    }
    for (int x : out) cout << x << " ";
    return 0;
}`,expectedOutput:"3 3 5 5 ",whyItWorks:"Popping expired indices from the front and dominated smaller values from the back keeps the current window maximum at `dq.front()` in `O(n)` total time."}],symbolBreakdown:[{symbol:"Input-Restricted",meaning:"1 insert end (`rear`), 2 delete ends (`front` & `rear`)"},{symbol:"Output-Restricted",meaning:"2 insert ends (`front` & `rear`), 1 delete end (`front`)"},{symbol:"(front - 1 + CAP) % CAP",meaning:"Safe backward circular wrap preventing `-1` array index in C++"}],rememberHook:"IN-put restricted = 1 IN; OUT-put restricted = 1 OUT! Always add `+ CAP` before `% CAP` when moving `front` backward.",checkQuestion:"Why does a Binary Heap Priority Queue beat both unsorted and sorted arrays for mixed push/extract workloads, and why does backward circular wrap need `+ CAP`? Ready for the memory hooks and challenge?"}],memoryHooks:[{question:"In a Circular Queue with capacity CAP (1-slot guard), how do you test if it is FULL?",answer:"(rear + 1) % CAP == front."},{question:"Evaluating postfix `9 3 /`, which popped value is the dividend and which is the divisor?",answer:"3 pops first (opnd2 = divisor), 9 pops second (opnd1 = dividend), computing opnd1 / opnd2 = 9 / 3 = 3."},{question:"How many total moves does Tower of Hanoi take for n = 4 disks?",answer:"2^4 - 1 = 15 moves."}],predictBeforeRun:{prompt:'What does this Postfix Evaluator compute for `"5 2 - 4 *"`?',brokenCode:`// Suppose code mistakenly writes: push(opnd2 - opnd1) on '-'
int b = pop(); // 2
int a = pop(); // 5
push(b - a);   // WRONG order!
// then multiplies by 4`,fixedCode:`int opnd2 = pop(); // 2
int opnd1 = pop(); // 5
push(opnd1 - opnd2); // 5 - 2 = 3`,options:["12","-12 (because b - a computed 2 - 5 = -3 before * 4)","7","Stack underflow"],correctIndex:1,explanation:"Popping `2` then `5` and computing `b - a` gives `2 - 5 = -3`, so multiplying by `4` yields `-12` instead of `(5 - 2) * 4 = 12`!"},visualizerSteps:[{step:1,line:1,caption:"Infix `(2+3)*4` -> scan `2`, `+`, `3`: operands go straight to output `23`, `+` waits on opStack",codeExcerpt:'opStack = ["(", "+"]; postfix = "23";',cells:[{id:"op0",name:"opStack[0]",type:"char",value:"'('",address:"0x3000",region:"stack"},{id:"op1",name:"opStack[1]",type:"char",value:"'+'",address:"0x3001",region:"stack",note:"top = 1"},{id:"out",name:"postfix",type:"string",value:'"23"',address:"0x4000",region:"heap"}]},{step:2,line:2,caption:"Hit `)` -> pop `+` to output and discard `(`, then `*` enters empty stack; final flush -> `23+4*`",codeExcerpt:'while (top != "(") out += pop(); pop();',cells:[{id:"op0",name:"opStack[0]",type:"char",value:"'*'",address:"0x3000",region:"stack",note:"top = 0"},{id:"out",name:"postfix",type:"string",value:'"23+4*"',address:"0x4000",region:"heap",note:"Evaluates to (2+3)*4 = 20"}]}],parsons:{prompt:"Order the steps inside the Infix-to-Postfix loop when the scanned token `ch` is an operator (+, -, *, /):",lines:["while (top >= 0 && opStack[top] != '(' && prec(opStack[top]) >= prec(ch)) {","    postfix += opStack[top--];","}","opStack[++top] = ch;"],correctOrder:[0,1,2,3],hint:"Pop all higher-or-equal precedence operators before `(` first, close the loop, then push the new operator."},challenge:{title:"Stack Lab: Infix-to-Postfix Converter & Evaluator",prompt:"Read one whitespace-free arithmetic expression containing single-digit operands (`0`-`9`), `+`, `-`, `*`, `/`, `(`, and `)`. First verify parentheses are balanced using a stack: if unbalanced, print `Error: Unbalanced` and exit. Otherwise convert the infix expression to postfix using a character stack, print `Postfix: <expr>`, then evaluate the postfix expression using an integer stack and print `Result: <val>`.",starterFiles:{"main.cpp":`#include <iostream>
#include <string>
using namespace std;

int prec(char op) {
    if (op == '*' || op == '/') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

int main() {
    string expr;
    if (!(cin >> expr)) return 0;

    // 1. Validate balanced '(' and ')' using a stack
    // 2. Convert infix -> postfix string
    // 3. Evaluate postfix using an integer stack (opnd2 first, opnd1 second!)
    return 0;
}
`},solutionCode:`#include <iostream>
#include <string>
using namespace std;

int prec(char op) {
    if (op == '*' || op == '/') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

int main() {
    string expr;
    if (!(cin >> expr)) return 0;

    int bal = 0;
    for (int i = 0; i < (int)expr.size(); i++) {
        if (expr[i] == '(') bal++;
        else if (expr[i] == ')') {
            bal--;
            if (bal < 0) {
                cout << "Error: Unbalanced" << endl;
                return 0;
            }
        }
    }
    if (bal != 0) {
        cout << "Error: Unbalanced" << endl;
        return 0;
    }

    char opStack[256];
    int opTop = -1;
    string postfix = "";

    for (int i = 0; i < (int)expr.size(); i++) {
        char c = expr[i];
        if (c >= '0' && c <= '9') {
            postfix += c;
        } else if (c == '(') {
            opStack[++opTop] = c;
        } else if (c == ')') {
            while (opTop >= 0 && opStack[opTop] != '(') {
                postfix += opStack[opTop--];
            }
            if (opTop >= 0) opTop--;
        } else {
            while (opTop >= 0 && opStack[opTop] != '(' && prec(opStack[opTop]) >= prec(c)) {
                postfix += opStack[opTop--];
            }
            opStack[++opTop] = c;
        }
    }
    while (opTop >= 0) {
        postfix += opStack[opTop--];
    }

    int valStack[256];
    int valTop = -1;
    for (int i = 0; i < (int)postfix.size(); i++) {
        char c = postfix[i];
        if (c >= '0' && c <= '9') {
            valStack[++valTop] = c - '0';
        } else {
            int opnd2 = valStack[valTop--];
            int opnd1 = valStack[valTop--];
            int r = 0;
            if (c == '+') r = opnd1 + opnd2;
            else if (c == '-') r = opnd1 - opnd2;
            else if (c == '*') r = opnd1 * opnd2;
            else if (c == '/') r = opnd1 / opnd2;
            valStack[++valTop] = r;
        }
    }

    cout << "Postfix: " << postfix << endl;
    cout << "Result: " << valStack[valTop] << endl;
    return 0;
}
`,testCases:[{id:"tc-1",tier:"basic",label:"Precedence + parentheses (2+3)*4-6/2",stdin:`(2+3)*4-6/2
`,expectedStdout:`Postfix: 23+4*62/-
Result: 17`},{id:"tc-2",tier:"edge",label:"Unbalanced closing bracket",stdin:`(8+2)*3)
`,expectedStdout:"Error: Unbalanced"},{id:"tc-3",tier:"stress",label:"Nested non-commutative ops ((9-3)*(4+2))/6",stdin:`((9-3)*(4+2))/6
`,expectedStdout:`Postfix: 93-42+*6/
Result: 6`}],localSanitizerCommand:"g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app",bugTag:"signed-overflow"},auditAi:{title:"Audit AI Code: Circular Queue Full vs Wrap Bug",context:"The Circular Queue uses `(rear + 1) % maxSize`, yet enqueue fails or overwrites front on wrap-around.",lines:["void enqueue(int q[], int& front, int& rear, int maxSize, int val) {",'    if ((rear + 1) % maxSize == front) { cout << "Full" << endl; return; }',"    if (front == -1) front = 0;","    rear = rear + 1;","    q[rear] = val;","}"],acceptedLines:[3],explanation:"Line 4 updates `rear = rear + 1;` without `% maxSize`, so once `rear` reaches `maxSize - 1`, incrementing writes out of bounds into `q[maxSize]` instead of wrapping back to `0`!",fixSnippet:"rear = (rear + 1) % maxSize;",bugTag:"signed-overflow"},feynman:{question:"Why does a simple array Queue waste slots after dequeues, how does a Circular Queue solve it, and why do calculators prefer Postfix over Infix?",rubricKeywords:["modulo","wrap","front","rear","parentheses","precedence"],sampleChecklist:["Linear queues advance front past slots 0..front-1 and hit rear == SIZE - 1 even when slots sit empty at the front.","Circular Queue wraps indices cleanly with (idx + 1) % CAP in O(1) without shifting elements.","Postfix eliminates parentheses and precedence ambiguity so a single O(N) stack scan evaluates the whole expression."]},drawers:{oaPatterns:["Monotonic Stack finds Next Greater Element or Largest Rectangle in Histogram in O(n) time.","Sliding Window Maximum uses a Monotonic Deque (insert/delete both ends) to maintain current window max in O(1) amortized per element.","Implement a Queue using Two Stacks (inbox + outbox) -> amortized O(1) enqueue & dequeue."],underTheHood:["Lock-free SPSC (Single-Producer Single-Consumer) audio and network rings in OS kernels are literally Circular Queues using atomic head/tail modulo power-of-2 capacity (`& (CAP - 1)`)."]}},{id:"ch-18",chapterNumber:18,trackId:5,title:"Trees, Traversals, BST, AVL & Heaps",subtitle:"Catalan Counts, DFS/BFS Traversals, BST Insert/Delete, AVL 4 Rotations & Heap Sort",mentalModel:"Think of a Binary Search Tree as an upside-down sorted hierarchy (left < root < right), an AVL tree as a strict self-balancing tightrope walker (|HL - HR| <= 1), and a Heap as a corporate tournament bracket packed tightly inside a flat array.",keyTakeaways:["A tree with N nodes has N - 1 edges. Binary trees of n nodes form Catalan C(2n,n)/(n+1) unlabeled shapes (x n! labeled); max nodes at height H (levels) is 2^H - 1.","4 Traversals: Preorder (Root-L-R: copy tree/prefix), Inorder (L-Root-R: sorted BST output!), Postorder (L-R-Root: delete nodes bottom-up/postfix), Level-Order (BFS via Queue).","BST Delete has 3 cases: 0 children (delete leaf), 1 child (bypass), 2 children (copy Inorder Successor/Predecessor and delete that duplicate).","AVL Trees keep BalanceFactor = height(L) - height(R) in {-1, 0, +1} via 4 rotations: Single Outside (LL -> Right, RR -> Left) and Double Inside (LR -> Left-then-Right, RL -> Right-then-Left).","Binary Heap in array[0..n-1]: left = 2i+1, right = 2i+2, parent = (i-1)/2, leaves start at n/2. Build Max-Heap is O(N) bottom-up; Heap Sort is O(N log N) in-place."],conceptSteps:[{title:"1. Tree Terminology, Formulas & Binary Tree Shapes",subtopics:["N Nodes -> N - 1 Edges","Height H & Max Nodes 2^H - 1","Full vs Perfect vs Complete vs Skewed","Catalan Number C(2n,n)/(n+1)","Left-Child Right-Sibling Representation","0-Indexed Array Heap Formulas"],analogy:"Unlike nature, computer science trees grow upside-down from Root at level 0 down to Leaves; a General N-ary Tree compresses cleanly into a 2-pointer Binary Tree using First-Child on the left and Next-Sibling on the right.",explanation:"Every connected acyclic **Tree** with `N` nodes has exactly `N - 1` edges (every non-root node owns one parent edge). Using node-level height `H` (empty = `0`, single root = `1`), level `L` holds at most `2^(L - 1)` nodes and a Binary Tree of height `H` holds at most `2^H - 1` nodes — giving minimum height `floor(log2(N)) + 1` (`O(log N)`). Know the four classic shapes: **Full (Strictly Binary)** (every node has `0` or `2` children), **Perfect** (all leaves sit at identical depth, `N = 2^H - 1`), **Complete** (all levels full except possibly the bottom, filled strictly left-to-right so an array stores it with zero gaps!), and **Skewed** (every node has `1` child, degrading to an `O(N)` linked list). Distinct unlabeled binary trees on `n` nodes follow the **Catalan Number** `C(2n, n) / (n + 1)` (`n = 3 -> 5`, `n = 4 -> 14`; multiply by `n!` for labeled trees). Any General Tree converts to a Binary Tree via **Left-Child Right-Sibling**, while a Complete Binary Tree maps directly into `array[0..n-1]` using `left = 2*i + 1`, `right = 2*i + 2`, `parent = (i - 1) / 2` (with leaves starting at index `n / 2`).",snippet:`// Array Binary Heap index formulas (0-indexed array of size n):
int leftChild(int i)  { return 2 * i + 1; }
int rightChild(int i) { return 2 * i + 2; }
int parentIdx(int i)  { return (i - 1) / 2; }
// First leaf sits at index (n / 2), so internal nodes are 0 .. (n/2 - 1)`,examples:[{label:"Normal Trace: Array-Backed Complete Binary Tree Children & Parent",code:`#include <iostream>
using namespace std;

int main() {
    int tree[] = {50, 30, 70, 20, 40, 60}; // n = 6
    int i = 1; // value 30
    cout << "Node=" << tree[i]
         << " Parent=" << tree[(i - 1) / 2]
         << " Left=" << tree[2 * i + 1]
         << " Right=" << tree[2 * i + 2] << "\\n";
    return 0;
}`,expectedOutput:"Node=30 Parent=50 Left=20 Right=40",whyItWorks:"In a 0-indexed Complete Binary Tree, level-order packing guarantees `2*i + 1` and `2*i + 2` locate exact children in `O(1)` without storing any pointers."},{label:"Edge / Trap Case: Catalan Count & First Leaf Boundary (n = 0, 1, 3)",code:`#include <iostream>
using namespace std;

long long catalan(int n) {
    long long res = 1;
    for (int i = 0; i < n; i++) res = res * 2 * (2 * i + 1) / (i + 2);
    return res;
}

int main() {
    cout << "C(0)=" << catalan(0) << " C(3)=" << catalan(3)
         << " firstLeaf(n=1)=" << (1 / 2) << "\\n";
    return 0;
}`,expectedOutput:"C(0)=1 C(3)=5 firstLeaf(n=1)=0",whyItWorks:"`catalan(0) = 1` (the empty tree), `catalan(3) = 5` distinct 3-node shapes, and for `n = 1` index `n / 2 = 0` is already a leaf (zero internal nodes!)."},{label:"Interview Scenario: Left-Child Right-Sibling General Tree Traversal",code:`#include <iostream>
using namespace std;

struct LCRS { int val; LCRS* child; LCRS* sibling; };

void printTree(LCRS* node) {
    if (!node) return;
    cout << node->val << " ";
    printTree(node->child);
    printTree(node->sibling);
}

int main() {
    LCRS c3{4, NULL, NULL}, c2{3, NULL, &c3}, c1{2, NULL, &c2}, root{1, &c1, NULL};
    printTree(&root); // root 1 has 3 children: 2, 3, 4
    return 0;
}`,expectedOutput:"1 2 3 4 ",whyItWorks:"`child` descends to the first child while `sibling` walks horizontally across siblings, representing arbitrary-degree trees with just two pointers per node."}],symbolBreakdown:[{symbol:"C(2n,n)/(n+1)",meaning:"Catalan number of unlabeled binary trees with `n` nodes (`n = 3 -> 5` trees)"},{symbol:"2*i + 1, 2*i + 2",meaning:"0-based Complete Binary Tree child formulas inside a flat array"},{symbol:"Left-Child Right-Sibling",meaning:"Turns any N-ary general tree into a standard 2-pointer binary node"}],rememberHook:"N nodes -> N - 1 edges; Catalan counts binary shapes; Complete trees pack flat into `2i+1`, `2i+2` with zero pointers!",checkQuestion:"Why does a Complete Binary Tree require zero pointers when stored in an array, and how many unlabeled trees exist for `n = 3` nodes? Ready for Topic 2?"},{title:"2. DFS Traversals (Pre/In/Post), BFS & BST Operations",subtopics:["Preorder / Inorder / Postorder DFS","Level-Order BFS via Queue","BST Property (Left < Node < Right)","BST Search & Min/Max O(h)","BST Delete 0 / 1 / 2 Children","Postorder Safe Tree Destruction"],analogy:"Preorder introduces the boss before the team; Inorder reads keys sorted left-to-right; Postorder cleans up the children before freeing the parent; Level-Order sweeps floor-by-floor with a queue.",explanation:"Depth-First Search traverses a binary tree in three permutations of Root (`V`), Left (`L`), and Right (`R`): **Preorder (`V-L-R`)** copies or serializes structure, **Inorder (`L-V-R`)** visits BST keys in ascending sorted order, and **Postorder (`L-R-V`)** evaluates expression trees or frees memory bottom-up (deleting parent BEFORE children causes Use-After-Free!). **Level-Order (BFS)** uses a FIFO Queue to visit depth by depth (`O(N)` time, `O(W)` max-width space). A **Binary Search Tree (BST)** enforces `Left < Node < Right` everywhere: search, `findMin` (follow `left`), `findMax` (follow `right`), and insert take `O(h)` time — `O(log N)` balanced, degrading to `O(N)` on skewed sorted input. **BST Deletion** has three cases: `0` children (delete leaf, return `NULL`), `1` child (return the lone non-NULL child to bypass the node), and `2` children (locate the **Inorder Successor** — leftmost node in `root->right` — copy its key into `root->key`, then recursively delete that duplicate successor, which has at most `1` right child!).",snippet:`Node* deleteBST(Node* root, int key) {
    if (root == NULL) return NULL;
    if (key < root->key) root->left = deleteBST(root->left, key);
    else if (key > root->key) root->right = deleteBST(root->right, key);
    else {
        if (root->left == NULL)  { Node* t = root->right; delete root; return t; }
        if (root->right == NULL) { Node* t = root->left;  delete root; return t; }
        Node* succ = root->right;
        while (succ->left != NULL) succ = succ->left;
        root->key = succ->key;
        root->right = deleteBST(root->right, succ->key);
    }
    return root;
}`,examples:[{label:"Normal Trace: BST Inorder Sorted Output & Level-Order BFS",code:`#include <iostream>
#include <queue>
using namespace std;

struct Node { int key; Node *left, *right; };

void inorder(Node* r) { if (!r) return; inorder(r->left); cout << r->key << " "; inorder(r->right); }

int main() {
    Node n20{20,NULL,NULL}, n40{40,NULL,NULL}, n30{30,&n20,&n40}, n70{70,NULL,NULL}, root{50,&n30,&n70};
    cout << "In: "; inorder(&root);
    cout << "| BFS: ";
    queue<Node*> q; q.push(&root);
    while (!q.empty()) {
        Node* cur = q.front(); q.pop();
        cout << cur->key << " ";
        if (cur->left) q.push(cur->left);
        if (cur->right) q.push(cur->right);
    }
    return 0;
}`,expectedOutput:"In: 20 30 40 50 70 | BFS: 50 30 70 20 40 ",whyItWorks:"Inorder (`L-V-R`) emits sorted keys `20..70`, while the FIFO queue emits level 0 (`50`), level 1 (`30 70`), and level 2 (`20 40`)."},{label:"Edge / Trap Case: Deleting Root With 2 Children & Skewed Empty Guard",code:`#include <iostream>
using namespace std;

struct Node { int key; Node *left, *right; };

Node* del(Node* r, int k) {
    if (!r) return NULL;
    if (k < r->key) r->left = del(r->left, k);
    else if (k > r->key) r->right = del(r->right, k);
    else {
        if (!r->left) { Node* t = r->right; delete r; return t; }
        if (!r->right) { Node* t = r->left; delete r; return t; }
        Node* s = r->right; while (s->left) s = s->left;
        r->key = s->key; r->right = del(r->right, s->key);
    }
    return r;
}

int main() {
    Node* r = new Node{50, new Node{30, NULL, NULL}, new Node{70, new Node{60, NULL, NULL}, NULL}};
    r = del(r, 50); // replaces 50 with Inorder Successor 60!
    r = del(r, 999); // missing key safe no-op
    cout << "New root: " << r->key << " right=" << r->right->key << "\\n";
    return 0;
}`,expectedOutput:"New root: 60 right=70",whyItWorks:"The Inorder Successor `60` has `left == NULL`, so copying `60` to `r->key` and deleting `60` from `r->right` keeps the BST invariant intact."},{label:"Interview Scenario: Validate BST Using Range Bounds (minVal, maxVal)",code:`#include <iostream>
#include <climits>
using namespace std;

struct Node { int key; Node *left, *right; };

bool isValidBST(Node* r, long long lo, long long hi) {
    if (!r) return true;
    if (r->key <= lo || r->key >= hi) return false;
    return isValidBST(r->left, lo, r->key) && isValidBST(r->right, r->key, hi);
}

int main() {
    Node bad{25, NULL, NULL}, left{10, NULL, &bad}, root{20, &left, NULL};
    // Trap: 25 > 10 locally, yet 25 > 20 violates root!
    cout << "Valid BST? " << isValidBST(&root, LLONG_MIN, LLONG_MAX) << "\\n";
    return 0;
}`,expectedOutput:"Valid BST? 0",whyItWorks:"Propagating strict `(lo, hi)` bounds catches deep violations like `25` sitting inside the left subtree of `20`, using `LLONG_MIN/MAX` to avoid `INT_MIN/MAX` edge collisions."}],symbolBreakdown:[{symbol:"succ->left != NULL",meaning:"Finds smallest node in right subtree (Inorder Successor)"},{symbol:"Inorder (L-V-R)",meaning:"Always emits BST keys in sorted ascending order in `O(N)`"},{symbol:"Postorder (L-R-V)",meaning:"Frees children BEFORE parent so `delete` never causes Use-After-Free"}],rememberHook:"2-child BST delete trick: steal the value of the smallest kid on your RIGHT (`succ`), then delete the duplicate! And always free trees in Postorder.",checkQuestion:"Why is checking only `root->left->key < root->key < root->right->key` insufficient to validate a BST, and how does 2-child BST deletion pick a replacement? Ready for Topic 3?"},{title:"3. AVL Trees: Balance Factor & 4 Rotations (LL, RR, LR, RL)",subtopics:["Skewed BST Degeneration Problem","Balance Factor BF = H(L) - H(R)","Single Outside Rotations (LL, RR)","Double Inside Rotations (LR, RL)","Child-Before-Parent Height Update","Guaranteed O(log N) Height"],analogy:"When a BST leans like the Tower of Pisa (`|HL - HR| > 1`), an AVL tree snaps the spine straight with a 1-step Outside Rotation (LL or RR) or a 2-step Inside Zig-Zag Rotation (LR or RL).",explanation:"Inserting sorted keys `10, 20, 30, ...` into a plain BST builds a skewed chain with `O(N)` lookup. An **AVL Tree** restores `O(log N)` worst-case height by enforcing **Balance Factor** `BF = height(left) - height(right)` in `{-1, 0, +1}` at every node (`height(NULL) = 0`). After inserting or deleting recursively, unwind upward, refresh heights, and inspect `BF`: (1) `BF == +2` means **Left-heavy** — if `BF(node->left) >= 0` (or `key < node->left->key`), it is **LL** so perform a single **Right Rotation**; if `BF(node->left) < 0` (zig-zag), it is **LR** so Left-rotate `node->left` first, then Right-rotate `node`. (2) `BF == -2` means **Right-heavy** — if `BF(node->right) <= 0`, it is **RR** so perform a single **Left Rotation**; if `BF(node->right) > 0`, it is **RL** so Right-rotate `node->right` first, then Left-rotate `node`. Crucially, inside `rotateRight(y)`, `y` drops to become `x->right`, so you MUST call `updateHeight(y)` BEFORE `updateHeight(x)` — otherwise `x` reads `y`'s stale pre-rotation height! Each rotation takes `O(1)` time.",snippet:`Node* rotateRight(Node* y) {
    Node* x = y->left;
    Node* T2 = x->right;
    x->right = y;      // x rises as new subtree root
    y->left = T2;      // T2 stays cleanly between x and y
    updateHeight(y);   // always update lower child y BEFORE new root x!
    updateHeight(x);
    return x;
}`,examples:[{label:"Normal Trace: AVL LL Insertion (30 -> 20 -> 10) Fixed by Right Rotation",code:`#include <iostream>
#include <algorithm>
using namespace std;

struct AVL { int k, h; AVL *l, *r; };
int ht(AVL* n) { return n ? n->h : 0; }
AVL* rotR(AVL* y) {
    AVL* x = y->l; AVL* T2 = x->r;
    x->r = y; y->l = T2;
    y->h = 1 + max(ht(y->l), ht(y->r));
    x->h = 1 + max(ht(x->l), ht(x->r));
    return x;
}

int main() {
    AVL n10{10, 1, NULL, NULL}, n20{20, 2, &n10, NULL}, n30{30, 3, &n20, NULL};
    AVL* root = rotR(&n30);
    cout << "Root=" << root->k << " L=" << root->l->k << " R=" << root->r->k << " H=" << root->h << "\\n";
    return 0;
}`,expectedOutput:"Root=20 L=10 R=30 H=2",whyItWorks:"Single Right Rotation lifts `20` to root with `10` left and `30` right, dropping tree height from `3` down to `2` with all balance factors `0`."},{label:"Edge / Trap Case: LR Double Rotation (30 -> 10 -> 20 Zig-Zag)",code:`#include <iostream>
#include <algorithm>
using namespace std;

struct AVL { int k, h; AVL *l, *r; };
int ht(AVL* n) { return n ? n->h : 0; }
void upd(AVL* n) { n->h = 1 + max(ht(n->l), ht(n->r)); }
AVL* rotL(AVL* x) { AVL* y = x->r; x->r = y->l; y->l = x; upd(x); upd(y); return y; }
AVL* rotR(AVL* y) { AVL* x = y->l; y->l = x->r; x->r = y; upd(y); upd(x); return x; }

int main() {
    AVL n20{20, 1, NULL, NULL}, n10{10, 2, NULL, &n20}, n30{30, 3, &n10, NULL};
    n30.l = rotL(n30.l);       // step 1: straighten 10->20 into 20->10 (LL)
    AVL* root = rotR(&n30);    // step 2: right-rotate 30
    cout << "LR Root=" << root->k << " L=" << root->l->k << " R=" << root->r->k << "\\n";
    return 0;
}`,expectedOutput:"LR Root=20 L=10 R=30",whyItWorks:"A single Right Rotation on an LR zig-zag leaves the tree tilted right; Left-rotating `10` first converts LR into LL, then Right-rotating `30` balances it."},{label:"Interview Scenario: Preserving Inner Subtree T2 During Rotation",code:`#include <iostream>
using namespace std;

struct AVL { int k; AVL *l, *r; };

int main() {
    // Before rotateRight(30): x=20 has right child T2=25 (between 20 and 30!)
    AVL t2{25, NULL, NULL}, n10{10, NULL, NULL}, n20{20, &n10, &t2}, n30{30, &n20, NULL};
    AVL* y = &n30; AVL* x = y->l; AVL* T2 = x->r;
    x->r = y; y->l = T2;
    cout << "New root=" << x->k << ", 30's left=" << y->l->k << "\\n";
    return 0;
}`,expectedOutput:"New root=20, 30's left=25",whyItWorks:"Because `20 < 25 < 30`, detaching `T2 (25)` from `20->right` and re-attaching it to `30->left` preserves strict BST ordering across the rotation."}],symbolBreakdown:[{symbol:"BF = H(L) - H(R)",meaning:"`+2` means Left-heavy (LL or LR); `-2` means Right-heavy (RR or RL)"},{symbol:"updateHeight(y) first",meaning:"`y` dropped below `x`, so `y` height must refresh before `x` recalculates"}],rememberHook:"LL tilts left -> pull RIGHT; RR tilts right -> pull LEFT; LR/RL zig-zags -> straighten child FIRST, then pull root!",checkQuestion:"Why must `updateHeight(y)` run before `updateHeight(x)` inside `rotateRight(y)`, and why does an LR case require two rotations? Ready for Topic 4?"},{title:"4. Heaps, Reheap Up/Down & Heap Sort O(N log N)",subtopics:["Heap Order vs BST Order","Reheap Up (Insert O(log N))","Reheap Down / maxHeapify (O(log N))","Bottom-Up Build-Heap O(N) Proof","In-Place Heap Sort O(N log N), O(1) Space","Stability & Cache Trade-offs"],analogy:"In a Max-Heap tournament bracket, every parent must beat both children — inserting drops a rookie at the bottom leaf and promotes upward (Reheap Up), while extracting the winner drops a leaf to index 0 and sinks downward (Reheap Down).",explanation:"Unlike a BST (`Left < Root < Right`), a **Binary Heap** enforces only **Heap Order**: in a Max-Heap `a[parent] >= a[child]` (and `<=` in a Min-Heap), guaranteeing `O(1)` peek at the extremum at index `0`. Inserting appends at `a[n]` and swaps with `(i - 1) / 2` (**Reheap Up**) in `O(log N)` worst-case time. Extracting swaps `a[0]` with `a[n - 1]`, decrements `n`, and sinks index `0` toward its larger child (**Reheap Down** / `maxHeapify`) in `O(log N)`. Crucially, building a heap bottom-up by calling `maxHeapify` from the last non-leaf `i = n / 2 - 1` down to `0` runs in **`O(N)` linear time** (not `O(N log N)`) because half the nodes are leaves (`0` work), a quarter sit 1 step above leaves, and `sum(h / 2^h) <= 2`! **Heap Sort** builds the Max-Heap (`O(N)`), then loops `end = n - 1` down to `1` swapping `a[0]` with `a[end]` and calling `maxHeapify(a, end, 0)`, giving guaranteed `O(N log N)` worst-case time and `O(1)` extra space (note: Heap Sort is **not stable**, and guards `n <= 1` cleanly).",snippet:`void maxHeapify(int a[], int n, int i) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) {
        int tmp = a[i]; a[i] = a[largest]; a[largest] = tmp;
        maxHeapify(a, n, largest);
    }
}`,examples:[{label:"Normal Trace: Bottom-Up Build Max-Heap & Full Heap Sort",code:`#include <iostream>
#include <utility>
using namespace std;

void heapify(int a[], int n, int i) {
    int lg = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && a[l] > a[lg]) lg = l;
    if (r < n && a[r] > a[lg]) lg = r;
    if (lg != i) { swap(a[i], a[lg]); heapify(a, n, lg); }
}

int main() {
    int a[] = {4, 10, 3, 5, 1}, n = 5;
    for (int i = n / 2 - 1; i >= 0; i--) heapify(a, n, i);
    for (int end = n - 1; end > 0; end--) { swap(a[0], a[end]); heapify(a, end, 0); }
    for (int x : a) cout << x << " ";
    return 0;
}`,expectedOutput:"1 3 4 5 10 ",whyItWorks:"Building the Max-Heap (`[10, 5, 3, 4, 1]`) takes `O(N)` and extracting `a[0]` to `a[end]` `n - 1` times sorts in-place in `O(N log N)`."},{label:"Edge / Trap Case: Reheap Up Insert & n=1 Single-Element Boundary",code:`#include <iostream>
#include <vector>
#include <utility>
using namespace std;

void heapPush(vector<int>& h, int val) {
    h.push_back(val);
    int i = (int)h.size() - 1;
    while (i > 0 && h[(i - 1) / 2] < h[i]) {
        swap(h[(i - 1) / 2], h[i]);
        i = (i - 1) / 2;
    }
}

int main() {
    vector<int> h;
    heapPush(h, 15); // n = 1 -> loop i > 0 stops safely
    heapPush(h, 40);
    cout << "Max=" << h[0] << " size=" << h.size() << "\\n";
    return 0;
}`,expectedOutput:"Max=40 size=2",whyItWorks:"The `i > 0` guard stops `Reheap Up` cleanly at root `0` without computing `(-1) / 2` on a single-element heap."},{label:"Interview Scenario: Streaming K-th Largest Element Using Min-Heap O(N log K)",code:`#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {3, 2, 1, 5, 6, 4};
    int k = 2;
    priority_queue<int, vector<int>, greater<int> > minH;
    for (int x : nums) {
        minH.push(x);
        if ((int)minH.size() > k) minH.pop();
    }
    cout << k << "-th largest: " << minH.top() << "\\n";
    return 0;
}`,expectedOutput:"2-th largest: 5",whyItWorks:"Keeping a Min-Heap capped at size `K` discards smaller elements in `O(log K)` per item, leaving the `K`-th largest element sitting at `minH.top()`."}],symbolBreakdown:[{symbol:"n / 2 - 1 down to 0",meaning:"Last non-leaf node down to root builds Max-Heap in `O(N)`"},{symbol:"O(N log N)",meaning:"Worst-case Heap Sort complexity (unlike QuickSort `O(N²)`)"}],rememberHook:"BST checks `Left < Root < Right` (sorted lookup). Heap only checks `Parent >= Kids` (instant max/min peek at index `0`!).",checkQuestion:"Why is bottom-up `buildHeap` `O(N)` instead of `O(N log N)`, and why do we use a Min-Heap (not Max-Heap) of size `K` for streaming `K`-th largest? Ready for the memory hooks and challenge?"}],memoryHooks:[{question:"If an AVL node has BF = +2 and its left child has BF = -1, which rotation fixes it?",answer:"LR (Left-Right Double Rotation): Left-rotate the left child first, then Right-rotate the root."},{question:"In a heap stored in array `a[0..9]`, what is the parent index of node `i = 7`?",answer:"(7 - 1) / 2 = 3."},{question:"Which traversal safely deletes every node of a binary tree without touching freed pointers?",answer:"Postorder (Left, Right, then delete Root last)!"}],predictBeforeRun:{prompt:"When calling `rotateRight(y)`, why MUST `updateHeight(y)` run BEFORE `updateHeight(x)`?",brokenCode:`x->right = y;
y->left = T2;
updateHeight(x); // computed using STALE height of y!
updateHeight(y);`,fixedCode:`x->right = y;
y->left = T2;
updateHeight(y); // y is now child of x -> update child first
updateHeight(x); // x now reads fresh height of y`,options:["Order does not matter","`y` became a child of `x`, so updating `x` first uses `y`'s stale pre-rotation height and leaves AVL balance factors wrong!","Compile error because x is a pointer","Both heights always stay equal"],correctIndex:1,explanation:"After rotating right, `y` sits inside `x->right`. If `x` updates its height before `y` updates its own, `x` reads `y`'s old height and corrupts future BalanceFactor checks!"},visualizerSteps:[{step:1,line:1,caption:"Insert `30, 20, 10` into AVL: node 30 hits BF = +2 (LL outside case)",codeExcerpt:"BF(30) = H(20->10) - H(NULL) = 2 - 0 = +2",cells:[{id:"n30",name:"Node(30)",type:"AVLNode",value:"BF=+2, H=3",address:"0x2000",region:"heap",pointsTo:"n20",note:"UNBALANCED (LL)"},{id:"n20",name:"Node(20)",type:"AVLNode",value:"BF=+1, H=2",address:"0x2020",region:"heap",pointsTo:"n10"},{id:"n10",name:"Node(10)",type:"AVLNode",value:"BF=0, H=1",address:"0x2040",region:"heap"}]},{step:2,line:2,caption:"Single Right Rotation lifts `20` as root with `10` left and `30` right (all BF = 0)",codeExcerpt:"root = rotateRight(node30);",cells:[{id:"n20",name:"Node(20)",type:"AVLNode",value:"BF=0, H=2",address:"0x2020",region:"heap",note:"New balanced root"},{id:"n10",name:"Node(10)",type:"AVLNode",value:"BF=0, H=1",address:"0x2040",region:"heap"},{id:"n30",name:"Node(30)",type:"AVLNode",value:"BF=0, H=1",address:"0x2000",region:"heap"}]}],parsons:{prompt:"Order the lines for in-place Max-Heap Sort (`heapSort(int a[], int n)`) after `maxHeapify` is defined:",lines:["for (int i = n / 2 - 1; i >= 0; i--) maxHeapify(a, n, i);","for (int end = n - 1; end > 0; end--) {","    int tmp = a[0]; a[0] = a[end]; a[end] = tmp;","    maxHeapify(a, end, 0);","}"],correctOrder:[0,1,2,3,4],hint:"First build the max-heap bottom-up from n/2 - 1 down to 0, then repeatedly swap a[0] to a[end] and re-heapify root 0 over size `end`."},challenge:{title:"BST Lab: Build, Delete Node & Compute Traversals + Height",prompt:"Read `n`, followed by `n` integers to insert into a Binary Search Tree (ignore duplicates if any), then read one key `delKey` to delete from the BST using standard 0/1/2-child deletion (Inorder Successor for 2 children). Print three lines:\n`Inorder:` followed by space-separated keys (or ` empty` if tree is empty),\n`Preorder:` followed by space-separated keys (or ` empty`),\n`Height: X` using **node-level height** (`empty tree = 0`, single leaf = `1`).\nFree all remaining nodes using Postorder deletion before exiting.",starterFiles:{"main.cpp":`#include <iostream>
using namespace std;

struct Node {
    int key;
    Node* left;
    Node* right;
};

Node* insertBST(Node* root, int k) {
    if (root == NULL) {
        Node* n = new Node;
        n->key = k; n->left = NULL; n->right = NULL;
        return n;
    }
    if (k < root->key) root->left = insertBST(root->left, k);
    else if (k > root->key) root->right = insertBST(root->right, k);
    return root;
}

int main() {
    int n;
    if (!(cin >> n)) return 0;
    Node* root = NULL;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        root = insertBST(root, x);
    }
    int delKey;
    cin >> delKey;

    // TODO: delete delKey, print Inorder, Preorder, Height, and freeTree(root)
    return 0;
}
`},solutionCode:`#include <iostream>
using namespace std;

struct Node {
    int key;
    Node* left;
    Node* right;
};

Node* insertBST(Node* root, int k) {
    if (root == NULL) {
        Node* n = new Node;
        n->key = k; n->left = NULL; n->right = NULL;
        return n;
    }
    if (k < root->key) root->left = insertBST(root->left, k);
    else if (k > root->key) root->right = insertBST(root->right, k);
    return root;
}

Node* deleteBST(Node* root, int key) {
    if (root == NULL) return NULL;
    if (key < root->key) {
        root->left = deleteBST(root->left, key);
    } else if (key > root->key) {
        root->right = deleteBST(root->right, key);
    } else {
        if (root->left == NULL) {
            Node* temp = root->right;
            delete root;
            return temp;
        }
        if (root->right == NULL) {
            Node* temp = root->left;
            delete root;
            return temp;
        }
        Node* succ = root->right;
        while (succ->left != NULL) succ = succ->left;
        root->key = succ->key;
        root->right = deleteBST(root->right, succ->key);
    }
    return root;
}

void inorder(Node* root) {
    if (root == NULL) return;
    inorder(root->left);
    cout << " " << root->key;
    inorder(root->right);
}

void preorder(Node* root) {
    if (root == NULL) return;
    cout << " " << root->key;
    preorder(root->left);
    preorder(root->right);
}

int height(Node* root) {
    if (root == NULL) return 0;
    int lh = height(root->left);
    int rh = height(root->right);
    return 1 + (lh > rh ? lh : rh);
}

void freeTree(Node* root) {
    if (root == NULL) return;
    freeTree(root->left);
    freeTree(root->right);
    delete root;
}

int main() {
    int n;
    if (!(cin >> n)) return 0;
    Node* root = NULL;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        root = insertBST(root, x);
    }
    int delKey;
    cin >> delKey;

    root = deleteBST(root, delKey);

    cout << "Inorder:";
    if (root == NULL) cout << " empty";
    else inorder(root);
    cout << endl;

    cout << "Preorder:";
    if (root == NULL) cout << " empty";
    else preorder(root);
    cout << endl;

    cout << "Height: " << height(root) << endl;
    freeTree(root);
    return 0;
}
`,testCases:[{id:"tc-1",tier:"basic",label:"Delete 2-child root (50) with Inorder Successor 60",stdin:`7
50 30 70 20 40 60 80
50
`,expectedStdout:`Inorder: 20 30 40 60 70 80
Preorder: 60 30 20 40 70 80
Height: 3`},{id:"tc-2",tier:"edge",label:"Delete sole node leaving empty tree",stdin:`1
42
42
`,expectedStdout:`Inorder: empty
Preorder: empty
Height: 0`},{id:"tc-3",tier:"stress",label:"Delete 1-child node + unbalanced branch",stdin:`6
10 5 15 12 20 18
15
`,expectedStdout:`Inorder: 5 10 12 18 20
Preorder: 10 5 18 12 20
Height: 3`}],localSanitizerCommand:"g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app",bugTag:"dangling-pointer"},auditAi:{title:"Audit AI Code: Postorder Cleanup Use-After-Free",context:"The destructor helper tries to recursively free every node in a BST, but causes Use-After-Free.",lines:["void destroyTree(Node* root) {","    if (root == NULL) return;","    delete root;","    destroyTree(root->left);","    destroyTree(root->right);","}"],acceptedLines:[2],explanation:"Calling `delete root` in Preorder (line 3) frees the node BEFORE reading `root->left` and `root->right` on lines 4-5 (Use-After-Free!). Free children FIRST (Postorder), then `delete root` last.",fixSnippet:`destroyTree(root->left);
destroyTree(root->right);
delete root;`,bugTag:"dangling-pointer"},feynman:{question:"Why do AVL rotations keep BST search O(log n), and what happens to BST delete when a node has two children?",rubricKeywords:["BalanceFactor","skewed","O(log n)","successor","predecessor","rotation"],sampleChecklist:["An unbalanced BST degenerates to a skewed O(n) list on sorted inserts; AVL restores |H_L - H_R| <= 1 in O(1) rotations so height stays O(log n).","Deleting a 2-child node copies the Inorder Successor (min of right subtree) or Inorder Predecessor (max of left subtree) and deletes the duplicate leaf/1-child node."]},drawers:{oaPatterns:["Validate BST: pass `(minBound, maxBound)` recursively instead of checking only immediate left/right children.","K-th Largest / Streaming Top-K: maintain a Min-Heap of fixed size K in O(N log K).","Lowest Common Ancestor (LCA) in BST: follow both keys together until they split left vs right."],underTheHood:["Databases use B+ Trees (wide fan-out nodes sized to 4KB/16KB disk pages) instead of binary AVL trees so 100 million keys resolve in just 3-4 disk reads."]}},{id:"ch-19",chapterNumber:19,trackId:5,title:"Hashing, Graphs, Topological Sort, MST & Dijkstra",subtitle:"Open Addressing & Chaining, Adjacency Matrix/List, Kahn DAG Sort, Prim/Kruskal & Shortest Path",mentalModel:"Hashing turns any key into an O(1) array locker number with a backup plan for collisions; Graphs map networks where Kahn counts prerequisites, Prim/Kruskal wire all cities cheaply, and Dijkstra finds the fastest route when all roads have non-negative cost.",keyTakeaways:["Hash table size M should be prime! Load factor alpha = keys / M. Separate Chaining stores linked lists per bucket; Open Addressing probes inside the table.","Probing trade-offs: Linear Probing (h + i)%M suffers Primary Clustering; Quadratic (h + i^2)%M avoids primary runs (Secondary Clustering); Double Hashing (h1 + i*h2)%M uses a non-zero step h2 = R - (k % R).","Graph Representations: Adjacency Matrix uses O(V^2) space (O(1) edge check, great for dense graphs); Adjacency List uses O(V + E) space (best for sparse graphs).","Topological Sort (DAG only!) via Kahn Algorithm counts indegree[], repeatedly outputs indegree-0 vertices and decrements neighbors in O(V + E) — if visited < V, a cycle exists!","MST (|V|-1 edges) grows greedily via Prim (best for dense) or sorted-edge Union-Find Kruskal (best for sparse). Dijkstra computes single-source shortest paths ONLY for non-negative edge weights."],conceptSteps:[{title:"1. Hash Functions & Collision Resolution (Chaining vs Probing)",subtopics:["Modulo, Mid-Square & Fold Hashing","Load Factor alpha = keys / M","Separate Chaining (Buckets)","Linear Probing & Primary Clustering","Quadratic Probing (h + i^2) % M","Double Hashing h2 = R - (k % R)"],analogy:"A Hash Function maps student IDs directly to locker slots in `O(1)`. When two IDs hash to locker #3, Separate Chaining hangs a basket of nodes on locker #3, while Open Addressing walks down the hallway checking backup lockers until one is empty.",explanation:"Hash tables achieve `O(1)` average lookup/insert (`O(n)` worst-case if all keys collide). Classic hash functions include **Modulo Division** `k % M` (pick prime `M` so keys distribute evenly), **Mid-Square** (square `k` and extract middle digits), **Fold Shift / Fold Boundary** (split key digits into chunks and sum), and **Key Offset** (`floor(k / M)`). Performance tracks **Load Factor** `alpha = keys / M`: **Separate Chaining** links colliding keys in per-bucket lists (tolerates `alpha > 1`, costs extra node pointers), whereas **Open Addressing** probes inside the array (needs `alpha < 0.7`, plus tombstone markers on deletion so searches do not stop prematurely!). Probe strategies differ sharply: **Linear Probing** `(h + i) % M` clumps adjacent filled slots into long blocks (**Primary Clustering**); **Quadratic Probing** `(h + i*i) % M` breaks linear runs, though keys sharing a home bucket still follow identical probe trails (**Secondary Clustering**; requires prime `M` and `alpha <= 0.5` to guarantee finding a slot); **Double Hashing** `(h1 + i * h2) % M` eliminates both by making step size key-dependent via `h2 = R - (k % R)` (prime `R < M`), which stays in `[1..R]` and NEVER returns `0`!",snippet:`int doubleHashProbe(int table[], int M, int R, int key) {
    int h1 = key % M;
    int h2 = R - (key % R);       // guaranteed in [1 .. R], NEVER 0!
    for (int i = 0; i < M; i++) {
        int idx = (h1 + i * h2) % M;
        if (table[idx] == -1) return idx;   // -1 marks empty slot
    }
    return -1;
}`,examples:[{label:"Normal Trace: Linear Probing vs Double Hashing Collision Slot",code:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    int M = 7, R = 5;
    vector<int> lin(M, -1), dbl(M, -1);
    int keys[] = {10, 17, 24}; // all have k % 7 == 3!
    for (int k : keys) {
        int h = k % M;
        int i = 0; while (lin[(h + i) % M] != -1) i++;
        lin[(h + i) % M] = k;
        int h2 = R - (k % R), j = 0;
        while (dbl[(h + j * h2) % M] != -1) j++;
        dbl[(h + j * h2) % M] = k;
    }
    cout << "Linear slot of 24: 5 (" << lin[5] << ") | Double Hash slot of 24: 4 (" << dbl[4] << ")\\n";
    return 0;
}`,expectedOutput:"Linear slot of 24: 5 (24) | Double Hash slot of 24: 4 (24)",whyItWorks:"All three keys collide at bucket `3`: Linear Probing packs `3, 4, 5` into one contiguous cluster, while Double Hashing jumps by `h2(17)=3` to `6` and `h2(24)=1` to `4`."},{label:"Edge / Trap Case: Tombstone Marker Needed on Open-Addressing Delete",code:`#include <iostream>
using namespace std;

int main() {
    // -1 = EMPTY, -2 = TOMBSTONE (deleted)
    int tab[5] = {-1, 11, -2, 21, -1}; // 11, 16, 21 all hashed to slot 1; 16 deleted!
    int idx = 1, key = 21;
    bool found = false;
    for (int i = 0; i < 5; i++) {
        int pos = (idx + i) % 5;
        if (tab[pos] == -1) break;          // stops ONLY at truly empty -1
        if (tab[pos] == key) { found = true; break; }
    }
    cout << "Found 21 past deleted slot? " << found << "\\n";
    return 0;
}`,expectedOutput:"Found 21 past deleted slot? 1",whyItWorks:'If deleting `16` wrote `-1` instead of tombstone `-2`, searching for `21` would halt at slot `2` and falsely report "not found"!'},{label:"Interview Scenario: Two-Sum in O(n) Expected Time With Hash Table",code:`#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

int main() {
    vector<int> a = {2, 7, 11, 15};
    int target = 9;
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)a.size(); i++) {
        int need = target - a[i];
        if (seen.count(need)) {
            cout << "Indices: " << seen[need] << " " << i << "\\n";
            break;
        }
        seen[a[i]] = i;
    }
    return 0;
}`,expectedOutput:"Indices: 0 1",whyItWorks:"Checking `seen.count(target - a[i])` replaces the `O(n²)` inner scan with an `O(1)` average hash lookup."}],symbolBreakdown:[{symbol:"R - (key % R)",meaning:"Second hash step (prime `R < M`) guaranteed `>= 1` so probing never stalls on `h1`"},{symbol:"Primary Clustering",meaning:"Adjacent filled blocks grow together under Linear Probing, slowing searches"},{symbol:"alpha = keys / M",meaning:"Load factor; chaining works even with `alpha > 1`, open addressing degrades near `1.0`"}],rememberHook:"Never let Double Hashing `h2` return `0`! `R - (k % R)` or `1 + (k % R)` guarantees movement.",checkQuestion:"Why does Double Hashing fail if `h2(k) = k % R`, and why must Open Addressing use tombstones instead of resetting deleted slots to EMPTY? Ready for Topic 2?"},{title:"2. Graph Representations & Topological Sort (Kahn DAG Algorithm)",subtopics:["Directed/Undirected & Weighted Graphs","Adjacency Matrix O(V^2) vs Adj List O(V + E)","Directed Acyclic Graph (DAG)","Kahn Indegree Queue Algorithm","O(V + E) Complexity Derivation","Cycle Detection via Visited Count < V"],analogy:"Course prerequisites form a Directed Acyclic Graph (DAG): you can only enroll in a class once every prerequisite pointing into it is finished — meaning its remaining unmet prerequisite count (`indegree`) hits `0`.",explanation:"A graph `G = (V, E)` stores connections in two standard ways: an **Adjacency Matrix** `adj[V][V]` checks whether edge `(u, v)` exists in `O(1)` but costs `O(V²)` memory and `O(V²)` traversal (best for dense graphs); an **Adjacency List** `vector<vector<int>> adj(V)` takes `O(V + E)` memory and visits neighbors in `O(V + E)` (best for sparse graphs). A **Topological Sort** linearly orders a **DAG** so every directed edge `u -> v` places `u` before `v`. **Kahn Algorithm** computes `indegree[v]` for every vertex, pushes all `indegree == 0` vertices into a FIFO Queue, and repeatedly pops `u`, appends `u` to `order`, decrements `indegree[v]` for each outgoing neighbor `v`, and pushes `v` once `indegree[v] == 0`. Every vertex enters the queue at most once and every edge is relaxed once, yielding `O(V + E)` time and `O(V)` queue/indegree space. Edge case: if `order.size() < V` when the queue empties (including an empty queue at start when every vertex has `indegree >= 1`), the graph contains a **cycle** and has NO valid topological order!",snippet:`// Kahn's Topological Sort (O(V + E) with Adjacency List + Queue)
while (!q.empty()) {
    int u = q.front(); q.pop();
    order.push_back(u);
    for (int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        indegree[v]--;
        if (indegree[v] == 0) q.push(v);
    }
}
// If ((int)order.size() != V) -> Graph contains a cycle (not a DAG)!`,examples:[{label:"Normal Trace: Kahn DAG Topological Sort on 4-Course Prerequisite Graph",code:`#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int V = 4;
    vector<vector<int> > adj(V);
    vector<int> indeg(V, 0);
    auto add = [&](int u, int v) { adj[u].push_back(v); indeg[v]++; };
    add(0, 1); add(0, 2); add(1, 3); add(2, 3);
    queue<int> q;
    for (int i = 0; i < V; i++) if (indeg[i] == 0) q.push(i);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        cout << u << " ";
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    return 0;
}`,expectedOutput:"0 1 2 3 ",whyItWorks:"Only course `0` starts with `indegree == 0`; unlocking `0` drops `1` and `2` to `0`, and finishing both unlocks `3` in `O(V + E)`."},{label:"Edge / Trap Case: Cycle Detection When order.size() < V",code:`#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int V = 3; // cycle 0 -> 1 -> 2 -> 0
    vector<vector<int> > adj = {{1}, {2}, {0}};
    vector<int> indeg(V, 1);
    queue<int> q;
    for (int i = 0; i < V; i++) if (indeg[i] == 0) q.push(i);
    int done = 0;
    while (!q.empty()) { int u = q.front(); q.pop(); done++; for (int v : adj[u]) if (--indeg[v] == 0) q.push(v); }
    cout << (done < V ? "Cycle detected!" : "Valid DAG") << "\\n";
    return 0;
}`,expectedOutput:"Cycle detected!",whyItWorks:"Every node inside a directed cycle waits on another cycle node (`indegree >= 1`), so `q` empties with `done = 0 < V`."},{label:"Interview Scenario: Course Schedule Feasibility With Disconnected Component",code:`#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int V = 4; // component A: 0->1, component B: 2->3 (disconnected!)
    vector<vector<int> > adj = {{1}, {}, {3}, {}};
    vector<int> indeg = {0, 1, 0, 1};
    queue<int> q;
    for (int i = 0; i < V; i++) if (indeg[i] == 0) q.push(i);
    int count = 0;
    while (!q.empty()) { int u = q.front(); q.pop(); count++; for (int v : adj[u]) if (--indeg[v] == 0) q.push(v); }
    cout << "Can finish all courses: " << (count == V) << "\\n";
    return 0;
}`,expectedOutput:"Can finish all courses: 1",whyItWorks:"Seeding `q` with ALL initial `indeg == 0` vertices handles disconnected components automatically in one `O(V + E)` pass."}],symbolBreakdown:[{symbol:"indegree[v]",meaning:"Number of incoming edges (unmet prerequisites) still pointing into `v`"},{symbol:"order.size() != V",meaning:"Proves a cycle trapped remaining nodes with `indegree > 0`"}],rememberHook:"No DAG, no Topo Sort! Leftover nodes after Kahn Queue empties (`count < V`) = Cycle Proof.",checkQuestion:"When do you choose an Adjacency List over an Adjacency Matrix, and how does Kahn Algorithm prove a directed graph contains a cycle? Ready for Topic 3?"},{title:"3. Minimum Spanning Tree: Prim vs Kruskal (Greedy)",subtopics:["Spanning Tree |V| - 1 Edges Property","Cut Property Intuition","Prim Algorithm (Dense Graphs)","Kruskal Algorithm (Sparse Graphs)","Disjoint Set Union-Find (Path Compression)","Disconnected Graph & Cycle Guards"],analogy:"To connect `V` towns with fiber cable at minimum total cost and zero redundant loops (`V - 1` cables): Prim plants a seed in Town 0 and grows one outward tree, while Kruskal sorts every cable from cheapest up and skips any cable whose endpoints are already connected.",explanation:"A **Spanning Tree** connects all `|V|` vertices of an undirected connected graph using exactly `|V| - 1` edges and zero cycles; a **Minimum Spanning Tree (MST)** minimizes the sum of edge weights. Both greedy algorithms work by the **Cut Property** (the cheapest edge crossing any partition of vertices is always safe for an MST): **Prim Algorithm** maintains one growing tree starting from an arbitrary vertex and repeatedly picks the cheapest edge connecting a visited vertex to an unvisited vertex (`O(V²)` using an adjacency matrix scan, or `O(E log V)` with a min-heap — ideal for dense graphs). **Kruskal Algorithm** sorts all `E` edges ascending (`O(E log E)`), then iterates through edges and adds `(u, v)` only if `findSet(u) != findSet(v)` via **Disjoint Set Union-Find** (with path compression and union by rank/size, each `find`/`union` is `O(alpha(V))`, nearly `O(1)`), stopping early once `edgesUsed == V - 1` — ideal for sparse graphs. Edge case: if fewer than `V - 1` edges are added, the input graph is disconnected (only a spanning forest exists).",snippet:`// MST Summary Check:
// Vertices = V  -->  MST ALWAYS selects exactly (V - 1) edges!
// Kruskal edge check via Union-Find:
// if (findSet(u) != findSet(v)) { unionSet(u, v); mstCost += w; }`,examples:[{label:"Normal Trace: Kruskal MST With Path-Compressed Union-Find",code:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Edge { int u, v, w; };
int findRoot(vector<int>& p, int x) { return p[x] == x ? x : (p[x] = findRoot(p, p[x])); }

int main() {
    int V = 4;
    vector<Edge> edges = {{0,1,10}, {0,2,6}, {0,3,5}, {1,3,15}, {2,3,4}};
    sort(edges.begin(), edges.end(), [](const Edge& a, const Edge& b){ return a.w < b.w; });
    vector<int> p(V); for (int i = 0; i < V; i++) p[i] = i;
    int cost = 0, used = 0;
    for (auto& e : edges) {
        int ru = findRoot(p, e.u), rv = findRoot(p, e.v);
        if (ru != rv) { p[ru] = rv; cost += e.w; used++; if (used == V - 1) break; }
    }
    cout << "MST Cost=" << cost << " Edges=" << used << "\\n";
    return 0;
}`,expectedOutput:"MST Cost=19 Edges=3",whyItWorks:"Sorting picks `(2,3,4)`, `(0,3,5)`, skips `(0,2,6)` because `findRoot(0)==findRoot(2)`, and adds `(0,1,10)` to reach `V - 1 = 3` edges (`4 + 5 + 10 = 19`)."},{label:"Edge / Trap Case: Disconnected Graph Detection (used < V - 1)",code:`#include <iostream>
#include <vector>
using namespace std;

int findR(vector<int>& p, int x) { return p[x] == x ? x : (p[x] = findR(p, p[x])); }

int main() {
    int V = 4; // only edge 0-1 exists; vertices 2, 3 are isolated
    vector<int> p = {0, 1, 2, 3};
    int used = 0;
    if (findR(p, 0) != findR(p, 1)) { p[0] = 1; used++; }
    cout << (used == V - 1 ? "Connected MST" : "No Spanning Tree (Disconnected)") << "\\n";
    return 0;
}`,expectedOutput:"No Spanning Tree (Disconnected)",whyItWorks:"Checking `used == V - 1` after processing all edges detects disconnected graphs where only a partial spanning forest can be built."},{label:"Interview Scenario: Prim Min-Heap MST Selection Step",code:`#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int V = 3;
    vector<vector<pair<int,int> > > adj = {{{1,4},{2,1}}, {{0,4},{2,2}}, {{0,1},{1,2}}};
    vector<bool> vis(V, false);
    priority_queue<pair<int,int>, vector<pair<int,int> >, greater<pair<int,int> > > pq;
    pq.push({0, 0});
    int mst = 0;
    while (!pq.empty()) {
        auto [w, u] = pq.top(); pq.pop();
        if (vis[u]) continue;
        vis[u] = true; mst += w;
        for (auto [v, ew] : adj[u]) if (!vis[v]) pq.push({ew, v});
    }
    cout << "Prim MST Cost=" << mst << "\\n";
    return 0;
}`,expectedOutput:"Prim MST Cost=3",whyItWorks:"Skipping already-visited stale entries (`if (vis[u]) continue;`) ensures Prim adds edges `0-2 (1)` and `2-1 (2)` for total `3` in `O(E log V)`."}],symbolBreakdown:[{symbol:"|V| - 1 edges",meaning:"Adding one more edge creates a cycle; removing one disconnects the graph"},{symbol:"findSet(u) != findSet(v)",meaning:"Guards against adding an edge whose endpoints are already connected"}],rememberHook:"Prim = Plant 1 seed & grow tree; Kruskal = Keep cheapest edges globally (skip cycles via Union-Find)!",checkQuestion:"Why does Prim shine on dense graphs while Kruskal shines on sparse graphs, and how does `findSet(u) != findSet(v)` prevent cycles? Ready for Topic 4?"},{title:"4. Dijkstra Single-Source Shortest Path (Non-Negative Weights)",subtopics:["Greedy Distance Locking Intuition","Edge Relaxation Formula","O(V^2) Dense vs O(E log V) Heap","INF + Weight Overflow Guard","Stale Heap Entry Skip","Why Negative Edges Break Dijkstra"],analogy:"Imagine water flooding out from `src` along pipes whose lengths match edge weights: the next dry town reached earliest (`min dist[u]`) can be locked in permanently because no detour through non-negative pipes can ever arrive sooner.",explanation:"**Dijkstra Algorithm** finds shortest paths from a single source `src` to every vertex in `O(V²)` (adjacency matrix scan for dense graphs) or `O((V + E) log V)` (min-heap for sparse graphs), using `O(V)` distance/visited arrays. Initialize `dist[src] = 0` and all others to `INF`. Each round, pick the unvisited vertex `u` with minimum `dist[u]` and lock `visited[u] = true`. Then **relax** every outgoing edge `(u, v, w)`: if `dist[u] != INF` and `dist[u] + w < dist[v]`, update `dist[v] = dist[u] + w`. Two critical edge cases: (1) guard `dist[u] != INF` (or use `INF = 1e9` with `long long` sums) to prevent signed integer overflow on `INF + w`; (2) **never run Dijkstra when negative edge weights exist** — once `u` is locked, a later negative edge could discover a cheaper path into `u` and Dijkstra would ignore it (use Bellman-Ford `O(V * E)` instead). With `priority_queue`, skip stale popped pairs via `if (d > dist[u]) continue;`.",snippet:`// Edge relaxation step inside Dijkstra:
if (!visited[v] && dist[u] != INF && dist[u] + weight < dist[v]) {
    dist[v] = dist[u] + weight;
}`,examples:[{label:"Normal Trace: Dijkstra O(E log V) Shortest Paths With Shortcut Relaxation",code:`#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    const int INF = 1000000000;
    int V = 4;
    vector<vector<pair<int,int> > > adj = {{{1,2},{2,8}}, {{2,3},{3,10}}, {{3,1}}, {}};
    vector<int> dist(V, INF); dist[0] = 0;
    priority_queue<pair<int,int>, vector<pair<int,int> >, greater<pair<int,int> > > pq;
    pq.push({0, 0});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; pq.push({dist[v], v}); }
    }
    for (int d : dist) cout << d << " ";
    return 0;
}`,expectedOutput:"0 2 5 6 ",whyItWorks:"Locking `1` at `dist=2` relaxes `2` from `8` down to `5`, which then relaxes `3` from `12` down to `6` via `0->1->2->3`."},{label:"Edge / Trap Case: Disconnected Vertex INF Guard & Stale Entry Skip",code:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    const int INF = 1000000000;
    int dist[3] = {0, 4, INF}; // vertex 2 is unreachable
    int u = 2, w = 5;
    if (dist[u] != INF && dist[u] + w < dist[1]) dist[1] = dist[u] + w;
    cout << "dist[1]=" << dist[1] << " dist[2]=" << (dist[2] == INF ? "INF" : "ok") << "\\n";
    return 0;
}`,expectedOutput:"dist[1]=4 dist[2]=INF",whyItWorks:"Checking `dist[u] != INF` (and breaking early in O(V^2) Dijkstra when `dist[u] == INF`) prevents `INF + w` overflow on unreachable components."},{label:"Interview Scenario: Network Delay Time (Max of Shortest Paths)",code:`#include <iostream>
#include <vector>
#include <queue>
#include <algorithm>
using namespace std;

int main() {
    const int INF = 1e9;
    int N = 3, K = 0;
    vector<vector<pair<int,int> > > adj = {{{1,1},{2,4}}, {{2,2}}, {}};
    vector<int> dist(N, INF); dist[K] = 0;
    priority_queue<pair<int,int>, vector<pair<int,int> >, greater<pair<int,int> > > pq;
    pq.push({0, K});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; pq.push({dist[v], v}); }
    }
    int ans = *max_element(dist.begin(), dist.end());
    cout << "Broadcast time=" << (ans == INF ? -1 : ans) << "\\n";
    return 0;
}`,expectedOutput:"Broadcast time=3",whyItWorks:"Signal reaches node `1` at `t=1` and node `2` via `0->1->2` at `t=3`, so `max(dist[]) = 3` is the time all nodes receive the packet."}],symbolBreakdown:[{symbol:"dist[u] != INF",meaning:"Prevents integer overflow when adding weight to an unreachable `INF` node"},{symbol:"if (d > dist[u]) continue;",meaning:"Discards outdated priority-queue duplicates in `O(1)` instead of relaxing twice"},{symbol:"Non-negative only",meaning:"Greedy lock assumes path lengths never shrink later"}],rememberHook:"Dijkstra = Greedy water flood (`O(V²)` or `O(E log V)`), strictly NON-NEGATIVE weights only!",checkQuestion:"Why does Dijkstra break if any edge has negative weight, and why is `if (d > dist[u]) continue;` essential in heap-based Dijkstra? Ready for the memory hooks and challenge?"}],memoryHooks:[{question:"Why does Double Hashing use `h2(k) = R - (k % R)` instead of `k % R`?",answer:"Because `k % R` returns 0 whenever k is a multiple of R, leaving probe offset 0 stuck on the same colliding slot forever!"},{question:"What happens in Kahn Topological Sort if `visitedCount < V` when the queue empties?",answer:"The directed graph contains a cycle, so no valid topological ordering exists!"},{question:"How many edges are in any Minimum Spanning Tree of a connected graph with 9 vertices and 25 edges?",answer:"V - 1 = 8 edges."}],predictBeforeRun:{prompt:"Trace Dijkstra on directed graph `0->1 (w=5)`, `0->2 (w=10)`, `2->1 (w=-8)`. Why does Dijkstra produce the WRONG shortest distance to vertex `1`?",brokenCode:`// Round 1 picks u=0 -> sets dist[1]=5, dist[2]=10
// Round 2 picks min unvisited u=1 (dist=5), marks visited[1]=true!
// Round 3 picks u=2 (dist=10) -> sees 2->1 (-8): 10 + (-8) = 2 < 5`,fixedCode:`// Standard Dijkstra refuses/breaks on negative edges because Round 2 already locked visited[1]=true at dist=5.
// Use Bellman-Ford when negative weights can exist.`,options:["It prints dist[1] = 2 accurately","Dijkstra locks vertex 1 at cost 5 before discovering the negative shortcut 0->2->1 (cost 2)!","It enters an infinite loop","Prim fixes it automatically"],correctIndex:1,explanation:"Because Dijkstra greedily finalizes the smallest unvisited distance (`dist[1] = 5`), it assumes no later path through `2` (currently at `10`) can ever shrink below `5` — which fails when edge `2 -> 1` has negative weight `-8`!"},visualizerSteps:[{step:1,line:1,caption:"Hash Table M=7 Linear Probing insert {10, 17}: 10%7=3 fills slot 3; 17%7=3 collides -> probes (3+1)%7 = slot 4",codeExcerpt:"h(10)=3 -> slot[3]=10; h(17)=3 busy -> slot[4]=17",cells:[{id:"s3",name:"table[3]",type:"int",value:"10",address:"0x500C",region:"heap",note:"Home bucket for both"},{id:"s4",name:"table[4]",type:"int",value:"17",address:"0x5010",region:"heap",note:"1 collision probe (Primary Cluster)"}]},{step:2,line:2,caption:"Dijkstra from src=0: lock min unvisited u=1 (dist=2), relax 1->2 (w=3) -> dist[2] drops from 8 to 5",codeExcerpt:"if (dist[1] + 3 < dist[2]) dist[2] = 5;",cells:[{id:"d0",name:"dist[0]",type:"int",value:"0 (locked)",address:"0x6000",region:"stack"},{id:"d1",name:"dist[1]",type:"int",value:"2 (locked)",address:"0x6004",region:"stack"},{id:"d2",name:"dist[2]",type:"int",value:"5 (was 8)",address:"0x6008",region:"stack",note:"Relaxed via 0->1->2"}]}],parsons:{prompt:"Order the lines for Kahn Topological Sort (DAG) after `indegree[]` has been filled and `0`-indegree vertices pushed to `q`:",lines:["int count = 0;","while (!q.empty()) {","    int u = q.front(); q.pop(); count++;","    for (int i = 0; i < (int)adj[u].size(); i++) {","        if (--indegree[adj[u][i]] == 0) q.push(adj[u][i]);","    }","}"],correctOrder:[0,1,2,3,4,5,6],hint:"Initialize count, loop while queue is non-empty, pop u and increment count, then decrement neighbor indegrees pushing zeros."},challenge:{title:"Graph Shortest Path: Dijkstra Solver (Classic C++ & <vector>)",prompt:"Read `V`, `E`, and starting vertex `src` (`0`-indexed vertices `0 .. V-1`), followed by `E` directed weighted edges `u v w` (where `w >= 0`). Run **Dijkstra Algorithm** to compute shortest distances from `src` to every vertex `0 .. V-1`. Print one line:\n`Distances:` followed by space-separated distances for `0 .. V-1`, printing `INF` for any unreachable vertex (example: `Distances: 0 2 5 INF`). Guard against `INF + w` overflow!",starterFiles:{"main.cpp":`#include <iostream>
#include <vector>
using namespace std;

const int INF = 1000000000;

int main() {
    int V, E, src;
    if (!(cin >> V >> E >> src)) return 0;

    vector<vector<int> > cost(V, vector<int>(V, INF));
    for (int i = 0; i < V; i++) cost[i][i] = 0;

    for (int i = 0; i < E; i++) {
        int u, v, w;
        cin >> u >> v >> w;
        if (w < cost[u][v]) cost[u][v] = w;
    }

    // TODO: Run Dijkstra O(V^2) using dist[] and visited[] vectors
    // Print: Distances: d0 d1 ... (use INF text if unreachable)
    return 0;
}
`},solutionCode:`#include <iostream>
#include <vector>
using namespace std;

const int INF = 1000000000;

int main() {
    int V, E, src;
    if (!(cin >> V >> E >> src)) return 0;

    vector<vector<int> > cost(V, vector<int>(V, INF));
    for (int i = 0; i < V; i++) cost[i][i] = 0;

    for (int i = 0; i < E; i++) {
        int u, v, w;
        cin >> u >> v >> w;
        if (w < cost[u][v]) cost[u][v] = w;
    }

    vector<int> dist(V, INF);
    vector<bool> visited(V, false);
    dist[src] = 0;

    for (int step = 0; step < V; step++) {
        int u = -1;
        for (int i = 0; i < V; i++) {
            if (!visited[i] && (u == -1 || dist[i] < dist[u])) {
                u = i;
            }
        }
        if (u == -1 || dist[u] == INF) break;
        visited[u] = true;

        for (int v = 0; v < V; v++) {
            if (!visited[v] && cost[u][v] != INF) {
                if (dist[u] + cost[u][v] < dist[v]) {
                    dist[v] = dist[u] + cost[u][v];
                }
            }
        }
    }

    cout << "Distances:";
    for (int i = 0; i < V; i++) {
        if (dist[i] >= INF) cout << " INF";
        else cout << " " << dist[i];
    }
    cout << endl;
    return 0;
}
`,testCases:[{id:"tc-1",tier:"basic",label:"4-node weighted graph with relaxation shortcut",stdin:`4 5 0
0 1 2
0 2 8
1 2 3
1 3 10
2 3 1
`,expectedStdout:"Distances: 0 2 5 6"},{id:"tc-2",tier:"edge",label:"Disconnected unreachable vertex prints INF",stdin:`4 2 0
0 1 4
1 2 6
`,expectedStdout:"Distances: 0 4 10 INF"},{id:"tc-3",tier:"stress",label:"Non-zero source vertex (src=2) & parallel edge min",stdin:`5 6 2
2 0 7
2 1 1
1 3 2
1 3 9
3 4 3
0 4 20
`,expectedStdout:"Distances: 7 1 0 3 6"}],localSanitizerCommand:"g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app",bugTag:"signed-overflow"},auditAi:{title:"Audit AI Code: Double Hashing Zero-Offset Stall",context:"The table has size M = 11. Keys like 10 crash into an infinite probe cycle or stay trapped on one bucket.",lines:["int probe(int table[], int key) {","    int h1 = key % 11;","    int h2 = key % 5;","    for (int i = 0; i < 11; i++) {","        int idx = (h1 + i * h2) % 11;","        if (table[idx] == -1) return idx;","    }","    return -1;","}"],acceptedLines:[2],explanation:"When `key` is a multiple of 5 (e.g., `10` or `25`), line 3 computes `h2 = key % 5 = 0`! Every iteration evaluates `(h1 + i * 0) % 11 = h1`, re-checking the exact same occupied slot 11 times. Use `5 - (key % 5)` or `1 + (key % 5)`.",fixSnippet:"int h2 = 5 - (key % 5);",bugTag:"uninitialized-var"},feynman:{question:"Compare Separate Chaining vs Linear Probing vs Double Hashing, and distinguish Topological Sort, MST (Prim/Kruskal), and Dijkstra by what problem each solves.",rubricKeywords:["clustering","chaining","DAG","spanning tree","non-negative","shortest path"],sampleChecklist:["Chaining puts linked buckets outside the table; Linear Probing scans linearly (Primary Clustering); Double Hashing adds non-zero second hash h2(k) to spread probes.","Topological Sort orders a DAG so prerequisites come first (O(V+E), detects cycles).","Prim & Kruskal build a minimum-weight Spanning Tree of V-1 edges connecting all vertices; Dijkstra finds shortest paths from one source on non-negative edges."]},drawers:{oaPatterns:["Two-Sum / Subarray Sum = K uses a Hash Map for O(1) complement lookups.","Course Schedule I/II is directly Kahn Topological Sort (detect cycle / return ordering).","Network Delay Time is Dijkstra Single-Source Shortest Path returning max(dist[])."],underTheHood:["Modern C++ STL unordered_map uses Separate Chaining (buckets of singly-linked nodes) and rehashes into a ~2x larger prime/power bucket array whenever load factor > max_load_factor (1.0).","Dijkstra with an Indexed Binary Heap avoids stale duplicates inside STL priority_queue while keeping O(E log V)."]}}],r=[{id:"ch-20",chapterNumber:20,trackId:6,title:"Recurrences, Master Theorem & Divide & Conquer",subtitle:"Algorithm Specs, Loop Rules, Master Method, Merge/QuickSort, Strassen, MaxMin, Closest Pair & Convex Hull",mentalModel:"Think of Divide & Conquer like running a tournament bracket: split the problem into smaller equal brackets, solve each sub-bracket independently, and fuse their winners at the merge table — while Master Theorem predicts total cost just by comparing split fan-out vs merge work.",keyTakeaways:["Algorithms require 6 traits: Input (>=0), Output (>=1), Unambiguous, Finiteness, Feasibility, and Language-Independence.","Master Theorem solves T(n) = aT(n/b) + f(n) (a >= 1, b > 1) by comparing f(n) against watershed n^(log_b a): Case 1 leaves dominate -> Theta(n^log_b a), Case 2 tie -> Theta(n^log_b a * log^(k+1) n), Case 3 root dominates -> Theta(f(n)).","Merge Sort achieves guaranteed Theta(n log n) in best/avg/worst cases (O(n) temp space); QuickSort runs Theta(n log n) best/avg in-place, but Theta(n^2) worst-case on sorted input without randomized pivot.","Strassen trims 2x2 block matrix multiplications from 8 down to 7 (T(n) = 7T(n/2) + Theta(n^2) -> Theta(n^2.8074)); D&C MaxMin cuts comparisons to (3n/2) - 2.","Closest Pair runs in O(n log n) by checking at most 7 neighbors inside a y-sorted middle 2d strip; Convex Hull runs in O(n log n) via Graham Scan or D&C upper/lower bridge merge (Jarvis March O(nh))."],conceptSteps:[{title:"1. Loop Counting Rules, Recurrences & Master Theorem",subtopics:["Iterative Loop & Branch Rules","Substitution & Recursion Tree Methods","Master Theorem Watershed n^(log_b a)","Case 1, Case 2 (log^k n) & Case 3","Regularity Condition & Non-Geometric Recurrences","Unbalanced Split T(n/3) + T(2n/3) + cn"],analogy:"Imagine hiring `a` managers who each shrink work by factor `b` at every level: Master Theorem simply asks who does more total work — the army of leaf workers at the bottom (`n^(log_b a)`), the merge boss at the root (`f(n)`), or both tied evenly across every floor!",explanation:"To analyze iterative code, count dominant steps with four rules: a loop runs `iterations * body`, nested loops multiply bounds, consecutive blocks take `max`, and `if/else` takes `max(if, else)` (plus condition cost). For recursive code `T(n) = a * T(n / b) + f(n)` (`a >= 1`, `b > 1`), **Substitution** guesses a bound and proves it by induction, **Recursion Tree** sums per-level costs down to `log_b(n)` leaves, and **Master Theorem** classifies `f(n)` against the leaf watershed `n^(log_b a)` instantly: **Case 1** (`f(n)` is polynomially smaller, `O(n^(log_b a - eps))`) -> leaves dominate, `Theta(n^(log_b a))`; **Case 2** (`f(n) = Theta(n^(log_b a) * log^k n)` for `k >= 0`) -> balanced across all `log n` levels, `Theta(n^(log_b a) * log^(k + 1) n)`; **Case 3** (`f(n)` is polynomially larger AND regularity `a * f(n / b) <= c * f(n)` holds for some `c < 1`) -> root dominates, `Theta(f(n))`. Edge cases: Master Theorem does NOT apply when `f(n)` differs by only a `log n` gap (like `2T(n/2) + n / log n`), when splits are subtractive (`2T(n - 1) + 1 = Theta(2^n)`), or when subproblems have unequal sizes (`T(n/3) + T(2n/3) + c*n` -> recursion tree gives `O(n log n)`).",snippet:`// Master Theorem Quick Reference: let crit = log_b(a)
// 1. T(n) = 7T(n/2) + n^2  -> n^log_2(7) = n^2.81 > n^2 -> Case 1: Theta(n^2.81)
// 2. T(n) = 4T(n/2) + n^2  -> n^log_2(4) = n^2 == n^2   -> Case 2: Theta(n^2 log n)
// 3. T(n) = 3T(n/2) + n^2  -> n^log_2(3) = n^1.58 < n^2 -> Case 3: Theta(n^2)
// 4. T(n) = 2T(n/2) + nlogn -> f(n) = n^1 * log^1 n     -> Case 2: Theta(n log^2 n)`,examples:[{label:"Normal Trace: Recursion Tree Step Counter Matching Master Theorem Case 2",code:`#include <iostream>
using namespace std;

int work(int n) {
    if (n <= 1) return 1;
    return 2 * work(n / 2) + n; // T(n) = 2T(n/2) + n => Theta(n log n)
}

int main() {
    cout << "T(8)=" << work(8) << " T(16)=" << work(16) << "\\n";
    return 0;
}`,expectedOutput:"T(8)=32 T(16)=80",whyItWorks:"At `n = 8`, `log2(8) = 3` levels each do `n = 8` merge work (`3 * 8 = 24`) plus `8` leaf calls = `32`, matching `n * (log2(n) + 1)`."},{label:"Edge / Trap Case: Subtractive T(n-1) vs Halving T(n/2) Recurrences",code:`#include <iostream>
using namespace std;

int expTree(int n) { return (n <= 0) ? 1 : 2 * expTree(n - 1) + 1; } // 2^n!
int logTree(int n) { return (n <= 1) ? 1 : logTree(n / 2) + 1; }      // log n!

int main() {
    cout << "n=5: 2T(n-1)+1=" << expTree(5) << " T(n/2)+1=" << logTree(5) << "\\n";
    return 0;
}`,expectedOutput:"n=5: 2T(n-1)+1=63 T(n/2)+1=3",whyItWorks:"Master Theorem only handles `n / b` geometric shrinks; `2T(n - 1) + 1` shrinks by `-1` so its tree explodes to `2^(n+1) - 1` (`Theta(2^n)`)."},{label:"Interview Scenario: Harmonic Loop Sieve Pattern O(n log n)",code:`#include <iostream>
using namespace std;

int main() {
    int n = 8, ops = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = i; j <= n; j += i) ops++;
    }
    cout << "Harmonic ops for n=8: " << ops << "\\n";
    return 0;
}`,expectedOutput:"Harmonic ops for n=8: 20",whyItWorks:"Inner loop runs `n/1 + n/2 + ... + n/n = n * H_n`, which looks `O(n²)` at a glance yet sums tightly to `Theta(n log n)`."}],symbolBreakdown:[{symbol:"a >= 1, b > 1",meaning:"Number of recursive subcalls (`a`) and input shrink divisor per call (`b`)"},{symbol:"n^(log_b a)",meaning:"Critical watershed exponent representing total work across recursion leaves"},{symbol:"f(n) * log n",meaning:"Case 2 tie adds a `log n` factor (generalizes to `log^(k+1) n` when `f` has `log^k n`)"}],rememberHook:"Compare `f(n)` vs `n^(log_b a)`: Leaves win -> Case 1; Exact Tie -> multiply by `log n` (Case 2); Root `f(n)` wins -> Case 3!",checkQuestion:"Why does `T(n) = 2T(n/2) + n log n` give `Theta(n log^2 n)`, and why does Master Theorem NOT apply to `T(n) = 2T(n - 1) + 1`? Ready for Topic 2?"},{title:"2. Merge Sort, Quick Sort & D&C MaxMin",subtopics:["Merge Sort Guaranteed Theta(n log n)","Stability Check (L[i] <= R[j])","QuickSort Partition & Pivot Choice","QuickSort Theta(n^2) Worst vs Randomized Pivot","D&C MaxMin (3n/2) - 2 Comparisons","In-Place vs O(n) Auxiliary Buffer"],analogy:"Merge Sort splits blindly at `mid` and does its sorting work while zipping sorted halves together; QuickSort does its heavy partitioning UP FRONT around a pivot so subarrays never need a merge step.",explanation:"**Merge Sort** splits `[l..r]` at `mid` (`T(n) = 2T(n/2) + Theta(n) -> Theta(n log n)` in best, average, and worst cases) and merges two sorted runs using `O(n)` temporary heap buffers (`L[]`, `R[]`, plus `O(log n)` call stack). Using `L[i] <= R[j]` preserves **stability** (equal keys stay in original left-before-right order); watch the base case `if (l >= r) return;` because `l <= r` recurses infinitely on 1-element slices! **QuickSort** partitions elements around a pivot so smaller keys sit left and larger sit right: balanced splits run in `Theta(n log n)` with `O(log n)` stack space, while already-sorted or all-equal input with a fixed endpoint pivot produces `(0, n - 1)` splits costing `Theta(n²)` time and `O(n)` stack depth — fixed by randomized or median-of-three pivot selection. **D&C MaxMin** handles `size == 1` (`0` comparisons) and `size == 2` (`1` comparison), and combines two halves in `2` comparisons (`max` and `min`), giving `C(n) = 2C(n/2) + 2 = (3n/2) - 2` comparisons (25% fewer than naive `2n - 2`!).",snippet:`void mergeHalves(int a[], int l, int m, int r) {
    int n1 = m - l + 1, n2 = r - m;
    int* L = new int[n1];
    int* R = new int[n2];
    for (int i = 0; i < n1; i++) L[i] = a[l + i];
    for (int j = 0; j < n2; j++) R[j] = a[m + 1 + j];
    int i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
        a[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    }
    while (i < n1) a[k++] = L[i++];
    while (j < n2) a[k++] = R[j++];
    delete[] L;
    delete[] R;
}`,examples:[{label:"Normal Trace: Merge Sort & D&C MaxMin Exact Comparison Count",code:`#include <iostream>
using namespace std;

pair<int,int> maxMin(const int a[], int l, int r, int& cmp) {
    if (l == r) return {a[l], a[l]};
    if (l + 1 == r) { cmp++; return (a[l] < a[r]) ? make_pair(a[l], a[r]) : make_pair(a[r], a[l]); }
    int m = l + (r - l) / 2;
    auto L = maxMin(a, l, m, cmp), R = maxMin(a, m + 1, r, cmp);
    cmp += 2;
    return {min(L.first, R.first), max(L.second, R.second)};
}

int main() {
    int a[] = {54, 26, 93, 17, 77, 31, 44, 55}; int cmp = 0;
    auto mm = maxMin(a, 0, 7, cmp); // n = 8 -> (3*8/2) - 2 = 10 comparisons!
    cout << "Min=" << mm.first << " Max=" << mm.second << " Cmp=" << cmp << "\\n";
    return 0;
}`,expectedOutput:"Min=17 Max=93 Cmp=10",whyItWorks:"For `n = 8`, four base pairs use `4` comparisons and three combines use `6`, totaling `10 = (3*8/2) - 2` vs `14` in a linear scan."},{label:"Edge / Trap Case: Lomuto Partition Pivot & Duplicate Stability Trap",code:`#include <iostream>
#include <utility>
using namespace std;

int partitionLomuto(int a[], int l, int r) {
    int pivot = a[r], i = l - 1;
    for (int j = l; j < r; j++) {
        if (a[j] <= pivot) swap(a[++i], a[j]);
    }
    swap(a[i + 1], a[r]);
    return i + 1;
}

int main() {
    int sorted[] = {1, 2, 3, 4}; // worst-case input for last-element pivot!
    int p = partitionLomuto(sorted, 0, 3);
    cout << "Pivot index on sorted input: " << p << " (left=3, right=0)\\n";
    return 0;
}`,expectedOutput:"Pivot index on sorted input: 3 (left=3, right=0)",whyItWorks:"Always choosing `a[r]` on sorted input splits `[0..2]` and `[]` (`(n - 1, 0)`), degrading QuickSort to `O(n²)` unless randomized or mid-pivot is used."},{label:"Interview Scenario: Counting Inversions via Merge Sort in O(n log n)",code:`#include <iostream>
#include <vector>
using namespace std;

long long mergeCount(vector<int>& a, int l, int m, int r) {
    vector<int> L(a.begin() + l, a.begin() + m + 1), R(a.begin() + m + 1, a.begin() + r + 1);
    size_t i = 0, j = 0; int k = l; long long inv = 0;
    while (i < L.size() && j < R.size()) {
        if (L[i] <= R[j]) a[k++] = L[i++];
        else { a[k++] = R[j++]; inv += (long long)(L.size() - i); }
    }
    while (i < L.size()) a[k++] = L[i++];
    while (j < R.size()) a[k++] = R[j++];
    return inv;
}

long long countInv(vector<int>& a, int l, int r) {
    if (l >= r) return 0;
    int m = l + (r - l) / 2;
    return countInv(a, l, m) + countInv(a, m + 1, r) + mergeCount(a, l, m, r);
}

int main() {
    vector<int> a = {2, 4, 1, 3, 5};
    cout << "Inversions: " << countInv(a, 0, 4) << "\\n";
    return 0;
}`,expectedOutput:"Inversions: 3",whyItWorks:"Whenever `R[j] < L[i]`, every remaining item `L[i..end]` exceeds `R[j]`, counting `(n1 - i)` inversions at once in `O(n log n)` total time."}],symbolBreakdown:[{symbol:"L[i] <= R[j]",meaning:"Using `<=` preserves stability (equal keys keep original left-before-right order)"},{symbol:"(3n/2) - 2",meaning:"Exact worst-case comparisons for D&C `MaxMin` (vs `2n - 2` straightforward)"}],rememberHook:"Merge Sort = Stable & guaranteed `O(n log n)` with `O(n)` buffer; QuickSort = In-place `O(log n)` stack but `O(n²)` worst case without pivot randomization.",checkQuestion:"Why does `L[i] <= R[j]` guarantee Merge Sort stability, and how does Merge Sort count array inversions in `O(n log n)`? Ready for Topic 3?"},{title:"3. Strassen Matrix Multiplication (7 Multiplications)",subtopics:["Naive O(N^3) vs 8-Call Block D&C","Strassen 7 Products P1..P7","Quadrant Recombination C11..C22","Master Theorem 7T(N/2) + O(N^2)","Exponent log2(7) = 2.8074","Padding & Floating-Point Trade-Offs"],analogy:"Multiplying two 2x2 sub-blocks normally calls for 8 recursive matrix multiplications (`ae+bg`, `af+bh`, `ce+dg`, `cf+dh`). Volker Strassen found 7 clever add-then-multiply formulas (`P1..P7`) that trade cheap `O(N²)` additions for 1 fewer expensive recursion.",explanation:"Both the standard triple loop and naive 8-call block D&C (`T(N) = 8T(N/2) + Theta(N²)`) run in `Theta(N³)` because `N^(log_2 8) = N³`. Strassen partitions each `N x N` matrix into four `(N/2) x (N/2)` quadrants (`A = [a b; c d]`, `B = [e f; g h]`) and computes only **7 recursive products**: `P1 = a(f - h)`, `P2 = (a + b)h`, `P3 = (c + d)e`, `P4 = d(g - e)`, `P5 = (a + d)(e + h)`, `P6 = (b - d)(g + h)`, `P7 = (a - c)(e + f)`. Recombining gives `C11 = P5 + P4 - P2 + P6`, `C12 = P1 + P2`, `C21 = P3 + P4`, `C22 = P1 + P5 - P3 - P7`. Because `T(N) = 7T(N/2) + Theta(N²)`, Master Theorem Case 1 drops runtime to `Theta(N^(log_2 7)) = Theta(N^2.8074)` (`O(N²)` workspace per level). Edge cases and practical caveats: odd/non-power-of-two dimensions require zero-padding to the next power of 2 (or peeling last rows/cols), high constant factor from 18 matrix additions/subtractions makes Strassen slower than tiled `O(N³)` loops for small `N`, and subtracting large blocks worsens floating-point rounding error.",snippet:`// Strassen 2x2 block recombination from 7 sub-products P1..P7:
// C11 = P5 + P4 - P2 + P6   |   C12 = P1 + P2
// C21 = P3 + P4             |   C22 = P1 + P5 - P3 - P7
// Complexity: T(N) = 7T(N/2) + O(N^2) => O(N^log2(7)) = O(N^2.8074)`,examples:[{label:"Normal Trace: 2x2 Strassen 7-Product Verification",code:`#include <iostream>
using namespace std;

int main() {
    int a=1, b=2, c=3, d=4, e=5, f=6, g=7, h=8;
    int P1 = a*(f-h), P2 = (a+b)*h, P3 = (c+d)*e, P4 = d*(g-e);
    int P5 = (a+d)*(e+h), P6 = (b-d)*(g+h), P7 = (a-c)*(e+f);
    int C11 = P5 + P4 - P2 + P6, C12 = P1 + P2;
    int C21 = P3 + P4,           C22 = P1 + P5 - P3 - P7;
    cout << C11 << " " << C12 << "\\n" << C21 << " " << C22 << "\\n";
    return 0;
}`,expectedOutput:`19 22
43 50`,whyItWorks:"Seven scalar products `P1..P7` reconstruct exact `[[1,2],[3,4]] * [[5,6],[7,8]] = [[19,22],[43,50]]` with 7 multiplications instead of 8."},{label:"Edge / Trap Case: Zero-Padding Non-Power-of-Two Matrix (3x3 -> 4x4)",code:`#include <iostream>
#include <vector>
using namespace std;

int nextPow2(int n) { int p = 1; while (p < n) p <<= 1; return p; }

int main() {
    int n = 3, m = nextPow2(n);
    vector<vector<int> > A(m, vector<int>(m, 0));
    A[0][0] = 2; A[1][1] = 3; A[2][2] = 4;
    cout << "Padded size=" << m << "x" << m << " padCorner=" << A[3][3] << "\\n";
    return 0;
}`,expectedOutput:"Padded size=4x4 padCorner=0",whyItWorks:"Zero-padding `3x3` matrices to `4x4` guarantees exact `N / 2` splits at every recursion level without changing top-left `3x3` output values."},{label:"Interview Scenario: Hybrid Crossover Threshold for Cache Efficiency",code:`#include <iostream>
using namespace std;

int mulOpsStrassen(int n, int threshold) {
    if (n <= threshold) return n * n * n; // base O(N^3) loop hits L1 cache
    return 7 * mulOpsStrassen(n / 2, threshold);
}

int main() {
    cout << "Pure naive(64)=" << 64*64*64
         << " Hybrid(threshold=16)=" << mulOpsStrassen(64, 16) << "\\n";
    return 0;
}`,expectedOutput:"Pure naive(64)=262144 Hybrid(threshold=16)=200704",whyItWorks:"Stopping Strassen recursion at a cache-friendly threshold avoids excessive sub-matrix allocations and additions on small blocks while keeping asymptotic gains on huge `N`."}],symbolBreakdown:[{symbol:"7T(N/2)",meaning:"Reducing branching factor `8 -> 7` shrinks exponent from `log2(8)=3` to `log2(7)=2.8074`"},{symbol:"C11..C22",meaning:"Reconstructs all 4 quadrants purely by adding/subtracting the 7 products `P1..P7`"}],rememberHook:"Naive = 8 calls -> `N^(log2 8) = N^3`. Strassen = 7 calls -> `N^(log2 7) = N^2.8074`!",checkQuestion:"Why does reducing recursive sub-calls from `8` to `7` beat `O(N^3)` asymptotically, yet why do real libraries switch back to naive loops for small matrices? Ready for Topic 4?"},{title:"4. Closest Pair of Points & Convex Hull (Graham / Jarvis / D&C)",subtopics:["Closest Pair Divide & Strip Filter","7-Point Geometric Strip Bound","Graham Scan O(n log n) Left-Turn Stack","Jarvis March O(nh) Gift Wrapping","D&C Hull Upper & Lower Bridges","Collinear & Degenerate Input Edge Cases"],analogy:"Shrink-wrapping nails on a wooden board touches only the outer rim nails (Convex Hull); air-traffic radar splits airspace down the middle and cross-checks only planes inside a narrow center corridor of width `2*d` (Closest Pair).",explanation:"For **Closest Pair of Points**, sort by `x`, split at `P[n/2]`, recursively compute `d = min(dl, dr)`, collect points with `|x - x_mid| < d` into `strip[]`, and sort `strip[]` by `y`: inside any `d x 2d` box split by the midline, each half-square of side `d/2` can hold at most 1 point (pigeonhole principle), so each point only checks at most **7 subsequent `y`-neighbors** (`O(n)` strip scan -> `O(n log n)` total with pre-sorted `y`, or `O(n log² n)` if re-sorting inside). Watch `n <= 3` base brute-force and duplicate points (`d = 0`). For **2D Convex Hull**: **Graham Scan** picks the lowest-left anchor, sorts by polar angle (`O(n log n)`), and pushes onto a stack while popping any right/collinear turn (`cross(p, q, r) <= 0`); **Jarvis March** (Gift Wrapping) steps counter-clockwise around outer vertices in `O(n * h)` (`h` = hull size — faster than Graham when `h` is tiny, `O(n²)` when all `n` points sit on a circle); **Divide & Conquer Hull** merges non-overlapping left and right circular hulls via **upper and lower tangent bridges** in `O(n log n)`. Use `long long` inside cross products to avoid 32-bit overflow!",snippet:`// Cross product orientation check (p -> q -> r) for Graham Scan:
// > 0 : Counter-Clockwise (Left turn - KEEP on hull stack)
// <= 0: Clockwise / Collinear (Right turn - POP previous point)
long long cross(long long px, long long py, long long qx, long long qy, long long rx, long long ry) {
    return (qx - px) * (ry - py) - (qy - py) * (rx - px);
}`,examples:[{label:"Normal Trace: Monotone Chain / Graham Left-Turn Convex Hull",code:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Pt { long long x, y; };
long long cross(Pt p, Pt q, Pt r) { return (q.x - p.x)*(r.y - p.y) - (q.y - p.y)*(r.x - p.x); }

int main() {
    vector<Pt> pts = {{0,0}, {2,0}, {1,1}, {2,2}, {0,2}}, hull;
    sort(pts.begin(), pts.end(), [](Pt a, Pt b){ return a.x < b.x || (a.x == b.x && a.y < b.y); });
    for (auto p : pts) {
        while (hull.size() >= 2 && cross(hull[hull.size()-2], hull.back(), p) <= 0) hull.pop_back();
        hull.push_back(p);
    }
    int t = hull.size() + 1;
    for (int i = (int)pts.size() - 2; i >= 0; i--) {
        while ((int)hull.size() >= t && cross(hull[hull.size()-2], hull.back(), pts[i]) <= 0) hull.pop_back();
        hull.push_back(pts[i]);
    }
    hull.pop_back();
    cout << "Hull vertices: " << hull.size() << " (interior (1,1) dropped)\\n";
    return 0;
}`,expectedOutput:"Hull vertices: 4 (interior (1,1) dropped)",whyItWorks:"The `cross <= 0` pop condition discards interior point `(1, 1)` and keeps strictly the 4 outer corners of the `2x2` square in `O(n log n)`."},{label:"Edge / Trap Case: Closest Pair Cross-Midline Strip & 64-Bit Cross Guard",code:`#include <iostream>
#include <cmath>
using namespace std;

int main() {
    // Left half best d=10, Right half best d=10, yet cross-midline pair (4,0)-(6,0) is d=2!
    double dl = 10.0, dr = 10.0, d = min(dl, dr);
    double stripDist = hypot(6.0 - 4.0, 0.0 - 0.0);
    d = min(d, stripDist);
    long long bigCross = (1000000LL) * (1000000LL); // overflows 32-bit int!
    cout << "Closest d=" << d << " bigCrossOK=" << (bigCross > 0) << "\\n";
    return 0;
}`,expectedOutput:"Closest d=2 bigCrossOK=1",whyItWorks:"Checking the `2*d` strip around `x_mid = 5` catches the `(4, 0)-(6, 0)` pair missed by left and right halves independently, and `long long` prevents overflow."},{label:"Interview Scenario: Jarvis March O(nh) vs Graham Scan O(n log n) Comparison",code:`#include <iostream>
using namespace std;

int main() {
    int n = 1024;
    int grahamOps = n * 10; // ~ n * log2(n)
    int jarvisTriangle = n * 3, jarvisCircle = n * n;
    cout << "Triangle h=3 -> Jarvis(" << jarvisTriangle << ") < Graham(" << grahamOps
         << "); Circle h=n -> Jarvis(" << jarvisCircle << ")\\n";
    return 0;
}`,expectedOutput:"Triangle h=3 -> Jarvis(3072) < Graham(10240); Circle h=n -> Jarvis(1048576)",whyItWorks:"Jarvis March depends linearly on output hull size `h`, making it `O(n)` when `h` is constant yet quadratic `O(n²)` when all points sit on the hull."}],symbolBreakdown:[{symbol:"At most 7 points",meaning:"Max points inside a `d x 2d` rectangle separated by at least `d` in each half-plane"},{symbol:"O(nh)",meaning:"Jarvis March wrapping runtime: fast when hull `h` is tiny, `O(n²)` on a circle (`h = n`)"},{symbol:"Upper & Lower Bridges",meaning:"Tangent lines stitching left & right hulls in D&C Convex Hull"}],rememberHook:"Closest Pair strip = Check at most 7 `y`-neighbors! Hull Trio = Graham (`O(n log n)` stack), Jarvis (`O(nh)` wrap), D&C (upper/lower bridge).",checkQuestion:"Why do you only need to inspect at most 7 subsequent points in the Closest Pair `y`-sorted strip, and when does Jarvis March beat Graham Scan? Ready for the memory hooks and challenge?"}],memoryHooks:[{question:"Solve T(n) = 4T(n/2) + n^2 using Master Theorem.",answer:"n^(log_2 4) = n^2 matches f(n) = n^2 -> Case 2 gives Theta(n^2 log n)!"},{question:"Why does the Closest Pair y-sorted strip loop NOT take O(n^2) time?",answer:"Each point only checks neighbors whose y-gap is < d, which geometry limits to at most 7 subsequent points -> O(n)!"},{question:"When is Jarvis March faster or slower than Graham Scan for Convex Hull?",answer:"Jarvis is O(nh): faster when h is small (e.g. h = 3 -> O(n)), slower than Graham O(n log n) when h = Theta(n) on a circle (O(n^2))."}],predictBeforeRun:{prompt:"Apply Master Theorem to Strassen vs Standard D&C Matrix Multiplication: `T(n) = 7T(n/2) + n^2` vs `T(n) = 8T(n/2) + n^2`. Which Case applies and what is Strassen's complexity?",brokenCode:'// Tempting guess: "f(n) = n^2 is huge, so Case 3 makes it Theta(n^2)!"',fixedCode:"// Compute watershed: n^(log_2 7) = n^2.8074. Since n^2 = O(n^(2.8074 - eps)), leaves dominate!",options:["Case 3 -> Theta(n^2)","Case 2 -> Theta(n^2 log n)","Case 1 -> Theta(n^(log_2 7)) ~ Theta(n^2.8074)","Master Theorem does not apply"],correctIndex:2,explanation:"Because `a = 7, b = 2`, the leaf term `n^(log_2 7) = n^2.8074` grows polynomially faster than `f(n) = n^2`. Thus Case 1 dominates, yielding `Theta(n^2.8074)`."},visualizerSteps:[{step:1,line:1,caption:"Merge Sort splits `[54, 26, 93, 17]` recursively down to 1-element sorted leaves `[54] [26] [93] [17]`",codeExcerpt:"mergeSort(a, 0, 1); mergeSort(a, 2, 3);",cells:[{id:"c0",name:"L_half",type:"subarray",value:"[54, 26]",address:"0x7000",region:"stack",note:"Splits to [54] and [26]"},{id:"c1",name:"R_half",type:"subarray",value:"[93, 17]",address:"0x7010",region:"stack",note:"Splits to [93] and [17]"}]},{step:2,line:2,caption:"Unwinding merges sorted runs `[26, 54]` + `[17, 93]` into `[17, 26, 54, 93]` using temporary L[] and R[] buffers",codeExcerpt:"mergeHalves(a, 0, 1, 3);",cells:[{id:"L",name:"temp L[]",type:"int[2]",value:"[26, 54]",address:"0x8000",region:"heap",note:"Freed via delete[]"},{id:"R",name:"temp R[]",type:"int[2]",value:"[17, 93]",address:"0x8010",region:"heap",note:"Freed via delete[]"},{id:"A",name:"a[0..3]",type:"int[4]",value:"[17, 26, 54, 93]",address:"0x7000",region:"stack"}]}],parsons:{prompt:"Order the D&C `maxMin(a, l, r)` steps when `r - l > 1` (after base cases size 1 and size 2):",lines:["int mid = l + (r - l) / 2;","Pair leftRes = maxMin(a, l, mid);","Pair rightRes = maxMin(a, mid + 1, r);","res.mx = (leftRes.mx > rightRes.mx) ? leftRes.mx : rightRes.mx;","res.mn = (leftRes.mn < rightRes.mn) ? leftRes.mn : rightRes.mn;"],correctOrder:[0,1,2,3,4],hint:"Compute mid first, conquer left [l..mid] and right [mid+1..r], then combine max and min with 2 comparisons."},challenge:{title:"Divide & Conquer Lab: Merge Sort + D&C MaxMin",prompt:"Read `n` (`n >= 1`) followed by `n` integers. Use **Divide and Conquer Merge Sort** to sort the array ascending AND compute `Min` and `Max` via a **recursive D&C `findMaxMin(a, l, r)`** function (`size 1`, `size 2` base cases, split at `mid` otherwise). Print:\nLine 1: `Sorted:` followed by space-separated sorted values,\nLine 2: `Min: <min> Max: <max>`. Free any heap arrays allocated during Merge Sort.",starterFiles:{"main.cpp":`#include <iostream>
#include <vector>
using namespace std;

struct MinMax {
    int mn;
    int mx;
};

MinMax findMaxMin(const vector<int>& a, int l, int r) {
    // TODO: Base cases (l == r) and (l + 1 == r), else recurse & combine
    MinMax res = {a[l], a[l]};
    return res;
}

void mergeSort(vector<int>& a, int l, int r) {
    // TODO: Divide at mid, recurse, allocate temp L/R or merge cleanly
}

int main() {
    int n;
    if (!(cin >> n) || n <= 0) return 0;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    MinMax mm = findMaxMin(a, 0, n - 1);
    mergeSort(a, 0, n - 1);

    cout << "Sorted:";
    for (int i = 0; i < n; i++) cout << " " << a[i];
    cout << endl;
    cout << "Min: " << mm.mn << " Max: " << mm.mx << endl;
    return 0;
}
`},solutionCode:`#include <iostream>
#include <vector>
using namespace std;

struct MinMax {
    int mn;
    int mx;
};

MinMax findMaxMin(const vector<int>& a, int l, int r) {
    MinMax res;
    if (l == r) {
        res.mn = a[l];
        res.mx = a[l];
        return res;
    }
    if (l + 1 == r) {
        if (a[l] < a[r]) {
            res.mn = a[l];
            res.mx = a[r];
        } else {
            res.mn = a[r];
            res.mx = a[l];
        }
        return res;
    }
    int mid = l + (r - l) / 2;
    MinMax left = findMaxMin(a, l, mid);
    MinMax right = findMaxMin(a, mid + 1, r);
    res.mn = (left.mn < right.mn) ? left.mn : right.mn;
    res.mx = (left.mx > right.mx) ? left.mx : right.mx;
    return res;
}

void mergeHalves(vector<int>& a, int l, int m, int r) {
    int n1 = m - l + 1;
    int n2 = r - m;
    int* L = new int[n1];
    int* R = new int[n2];
    for (int i = 0; i < n1; i++) L[i] = a[l + i];
    for (int j = 0; j < n2; j++) R[j] = a[m + 1 + j];

    int i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) a[k++] = L[i++];
        else a[k++] = R[j++];
    }
    while (i < n1) a[k++] = L[i++];
    while (j < n2) a[k++] = R[j++];

    delete[] L;
    delete[] R;
}

void mergeSort(vector<int>& a, int l, int r) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeSort(a, l, mid);
    mergeSort(a, mid + 1, r);
    mergeHalves(a, l, mid, r);
}

int main() {
    int n;
    if (!(cin >> n) || n <= 0) return 0;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    MinMax mm = findMaxMin(a, 0, n - 1);
    mergeSort(a, 0, n - 1);

    cout << "Sorted:";
    for (int i = 0; i < n; i++) cout << " " << a[i];
    cout << endl;
    cout << "Min: " << mm.mn << " Max: " << mm.mx << endl;
    return 0;
}
`,testCases:[{id:"tc-20-1",tier:"basic",label:"9-element unsorted D&C slide array",stdin:`9
54 26 93 17 77 31 44 55 20
`,expectedStdout:`Sorted: 17 20 26 31 44 54 55 77 93
Min: 17 Max: 93`},{id:"tc-20-2",tier:"edge",label:"Single element array",stdin:`1
-42
`,expectedStdout:`Sorted: -42
Min: -42 Max: -42`},{id:"tc-20-3",tier:"stress",label:"Negative duplicates & reverse order",stdin:`6
10 -5 10 0 -99 3
`,expectedStdout:`Sorted: -99 -5 0 3 10 10
Min: -99 Max: 10`}],localSanitizerCommand:"g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app",bugTag:"signed-overflow"},auditAi:{title:"Audit AI Code: Binary Search & Merge Base-Case Trap",context:"The AI wrote Merge Sort, but when `l == r` (single-element subarray) it recurses infinitely and blows the stack!",lines:["void mergeSort(int a[], int l, int r) {","    if (l <= r) {","        int mid = l + (r - l) / 2;","        mergeSort(a, l, mid);","        mergeSort(a, mid + 1, r);","        mergeHalves(a, l, mid, r);","    }","}"],acceptedLines:[1],explanation:"Line 2 uses `l <= r` instead of `l < r`! When `l == r` (1 element), `mid = l` and `mergeSort(a, l, mid)` calls `mergeSort(a, l, l)` forever -> Stack Overflow.",fixSnippet:"if (l < r) {",bugTag:"signed-overflow"},feynman:{question:"How does Master Theorem tell whether the leaves or the merge step dominate, and why does Strassen reduce matrix multiplication from O(N^3) to O(N^2.8074)?",rubricKeywords:["log_b","leaves","Strassen","7","8","Master"],sampleChecklist:["Master Theorem compares f(n) against leaf work n^(log_b a): smaller -> Case 1 leaves win, equal -> Case 2 multiply by log n, larger -> Case 3 f(n) wins.","Standard D&C matrix multiplication makes 8 recursive calls on N/2 blocks (log2 8 = 3 -> N^3), while Strassen uses algebra to compute only 7 recursive products P1..P7 (log2 7 = 2.8074)."]},drawers:{oaPatterns:["Inversion Count in an array piggybacks directly on Merge Sort: whenever R[j] < L[i], add (n1 - i) inversions in O(n log n)!","QuickSelect finds the K-th smallest element in O(n) average time by recursing into ONLY ONE side of Partition."],underTheHood:["CPUs switch from Strassen/Merge recursion to naive loop-tiled base cases around N <= 32..64 because L1 cache hits make small O(N^3)/O(N^2) loops faster than recursive function calls."]}},{id:"ch-21",chapterNumber:21,trackId:6,title:"Greedy Algorithms: Knapsack, Huffman & MST",subtitle:"Greedy-Choice Property, Fractional Knapsack, Prefix-Free Huffman Codes, Prim vs Kruskal",mentalModel:"Greedy is a one-way express train: at every station pick the best-looking deal right now, lock it in forever (never backtrack), and keep rolling — guaranteed optimal ONLY when both Greedy-Choice and Optimal Substructure hold.",keyTakeaways:["Two requirements for a Greedy proof: (1) Greedy-Choice Property (local optimum extends to global optimum) and (2) Optimal Substructure; decisions are Feasible, Locally Optimal, and Unalterable.","Fractional Knapsack allows taking slices 0 <= x_i <= 1: sorting by Value/Weight ratio (p_i / w_i) descending gives the exact optimal profit in O(n log n). (Warning: Greedy FAILS for 0/1 Knapsack!)","Huffman Coding builds an optimal Prefix-Free binary code tree bottom-up using a Min-Heap: repeatedly extract the 2 lowest-frequency nodes and merge them (n - 1 merges) in O(n log n).","Minimum Spanning Tree (MST) connects V vertices with V - 1 edges at minimal weight: Prim grows 1 connected tree outward (best on dense graphs), Kruskal sorts all E edges and uses Union-Find cycle checks (best on sparse graphs)."],conceptSteps:[{title:"1. Greedy Components & Fractional vs 0/1 Knapsack Trap",subtopics:["5 Greedy Design Components","Greedy-Choice & Optimal Substructure","Fractional Knapsack Value/Weight Sort","Exact Cross-Multiplication Comparator","O(n log n) Time & O(1) Extra Space","Why Greedy Fails 0/1 Knapsack"],analogy:"Gold dust can be poured out by the gram (Fractional Knapsack -> always scoop the highest price-per-gram dust first!), whereas sealed laptops cannot be sawed in half (0/1 Knapsack -> Greedy leaves awkward leftover gap space!).",explanation:"A **Greedy Algorithm** builds a solution step by step using five components: Candidate Set, Selection Function, Feasibility Check, Objective Function, and Solution Check. Each choice is feasible, locally optimal, and irrevocable (never backtracks). Greedy guarantees a global optimum ONLY when BOTH the **Greedy-Choice Property** (some optimal solution contains the first greedy choice) and **Optimal Substructure** hold. In **Fractional Knapsack**, items can be split (`0 <= x_i <= 1`): compute density `v_i / w_i`, sort items descending in `O(n log n)` (using exact 64-bit integer cross-multiplication `(long long)a.v * b.w > (long long)b.v * a.w` so integer division does not truncate ratios!), then pack full items while `w_i <= rem` and take fraction `rem / w_i` of the first item that overflows, stopping in `O(n)` (`O(n log n)` total time, `O(1)` auxiliary space). Edge cases: `W == 0` (profit `0`), `sum(w_i) <= W` (take everything), and **0/1 Knapsack** where Greedy FAILS (e.g., `W = 50` with `(w=10,v=60), (20,100), (30,120)`: ratio-first picks `10 + 20 = 160` plus unused `20` gap instead of `20 + 30 = 220`!).",snippet:`// Sort items descending by value/weight ratio without floating-point rounding bugs:
// (itemA.value / itemA.weight) > (itemB.value / itemB.weight)
// Cross-multiply cleanly: (long long)a.v * b.w > (long long)b.v * a.w`,examples:[{label:"Normal Trace: Fractional Knapsack Descending Ratio Sort & Partial Slice",code:`#include <iostream>
#include <vector>
#include <algorithm>
#include <iomanip>
using namespace std;

struct Item { int w, v; };

int main() {
    vector<Item> it = {{18, 25}, {15, 24}, {10, 15}};
    int W = 20;
    sort(it.begin(), it.end(), [](Item a, Item b){ return (long long)a.v * b.w > (long long)b.v * a.w; });
    double prof = 0.0;
    for (auto x : it) {
        if (x.w <= W) { prof += x.v; W -= x.w; }
        else { prof += (double)x.v * W / x.w; break; }
    }
    cout << fixed << setprecision(2) << prof << "\\n";
    return 0;
}`,expectedOutput:"31.50",whyItWorks:"Ratios `1.60 > 1.50 > 1.39` pick item `(15, 24)` completely and `5/10` of `(10, 15)` for exact optimal `31.50`."},{label:"Edge / Trap Case: Greedy Ratio Failure on 0/1 Whole-Item Knapsack",code:`#include <iostream>
using namespace std;

int main() {
    // W = 50; items: (10,60 ratio 6), (20,100 ratio 5), (30,120 ratio 4)
    int greedy01 = 60 + 100;  // takes 10+20=30 kg; 30 kg item does not fit remaining 20 kg!
    int optimal01 = 100 + 120; // skips ratio-6 item to fill all 50 kg (20+30)!
    cout << "Greedy 0/1=" << greedy01 << " vs True Optimal=" << optimal01 << "\\n";
    return 0;
}`,expectedOutput:"Greedy 0/1=160 vs True Optimal=220",whyItWorks:"When items cannot be fractured, taking the highest-ratio item `(10, 60)` strands `20` units of capacity unusable, proving 0/1 Knapsack needs DP or Branch & Bound."},{label:"Interview Scenario: Activity Selection by Earliest Finish Time O(n log n)",code:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<pair<int,int> > act = {{1, 4}, {3, 5}, {0, 6}, {5, 7}, {8, 9}}; // {start, end}
    sort(act.begin(), act.end(), [](auto a, auto b){ return a.second < b.second; });
    int picked = 0, lastEnd = -1;
    for (auto [s, e] : act) {
        if (s >= lastEnd) { picked++; lastEnd = e; }
    }
    cout << "Max non-overlapping activities: " << picked << "\\n";
    return 0;
}`,expectedOutput:"Max non-overlapping activities: 3",whyItWorks:"Picking the activity that finishes earliest (`1..4`, `5..7`, `8..9`) maximizes remaining timeline for future intervals (`O(n log n)`)."}],symbolBreakdown:[{symbol:"0 <= x_i <= 1",meaning:"Fraction taken of item `i` in Fractional Knapsack (`0/1` restricts `x_i` to `{0, 1}`)"},{symbol:"a.v * b.w > b.v * a.w",meaning:"Exact integer comparison of value-to-weight ratios without rounding error"}],rememberHook:"Dust/Sugar/Oil = Fractional = Greedy ratio sort `O(n log n)`. Bricks/Laptops = 0/1 = NOT Greedy (needs DP)!",checkQuestion:"Why does cross-multiplying `a.v * b.w > b.v * a.w` beat floating-point or `int` division, and why does Greedy fail 0/1 Knapsack? Ready for Topic 2?"},{title:"2. Huffman Coding & Prefix-Free Compression Trees",subtopics:["Fixed-Length vs Variable-Length Encoding","Prefix-Free Leaf Property","Min-Priority Queue n - 1 Merges","Weighted Path Cost B(T) = sum(f * depth)","O(n log n) Complexity Derivation","Single-Symbol Edge Case"],analogy:"In English text, `e` appears constantly while `z` is rare: give `e` a 1-bit shortcut (`0`) and `z` a longer code (`1100`), AND place every character strictly at a tree LEAF so no codeword is ever the prefix of another!",explanation:'Fixed-width encoding of `n` unique symbols requires `ceil(log2 n)` bits per symbol regardless of skew. **Prefix-Free Codes** guarantee no codeword forms the prefix of any other codeword, allowing instantaneous left-to-right decoding (`0` = left child, `1` = right child) with zero delimiter bits. **Huffman Algorithm** inserts all `n` character-frequency pairs into a **Min-Heap** `Q`, then loops `n - 1` times: extract the two lowest-frequency nodes `x` and `y`, allocate an internal node `z` with `z.freq = x.freq + y.freq` (`z.left = x`, `z.right = y`), and push `z` back into `Q`. Total work is `O(n)` build + `(n - 1)` pairs of `O(log n)` heap pops/pushes = **`O(n log n)` time** (`O(n)` tree space; `O(n)` time if frequencies arrive pre-sorted using two queues!). Total encoded length equals `B(T) = sum(freq(c) * depth(c))`. Edge case: if the input has only `n = 1` unique symbol, assign a 1-bit code `"0"` (`depth = 1`) instead of an empty 0-bit string!',snippet:`// Huffman Cost Check (Example: a:45, b:13, c:12, d:16, e:9, f:5)
// Fixed 3-bit cost = 100k * 3 = 300,000 bits
// Huffman lengths: a=1(0), c=3(100), b=3(101), d=3(111), f=4(1100), e=4(1101)
// Huffman bits = (45*1 + 13*3 + 12*3 + 16*3 + 9*4 + 5*4) * 1000 = 224,000 bits (~25% saved!)`,examples:[{label:"Normal Trace: Computing Optimal Huffman Bit Cost via Min-Heap",code:`#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    int freqs[] = {45, 13, 12, 16, 9, 5};
    priority_queue<int, vector<int>, greater<int> > pq(freqs, freqs + 6);
    int totalBits = 0;
    while (pq.size() > 1) {
        int x = pq.top(); pq.pop();
        int y = pq.top(); pq.pop();
        totalBits += x + y; // every merge pushes leaves 1 bit deeper!
        pq.push(x + y);
    }
    cout << "Optimal total bits (x1000): " << totalBits << "\\n";
    return 0;
}`,expectedOutput:"Optimal total bits (x1000): 224",whyItWorks:"Each internal merge cost `x + y` equals the sum of leaf frequencies below it, so summing all `n - 1` merge weights equals `sum(f(c) * depth(c)) = 224`!"},{label:"Edge / Trap Case: Single Unique Character Alphabet (n = 1)",code:`#include <iostream>
#include <string>
using namespace std;

int main() {
    int uniqueChars = 1, countA = 10;
    string codeA = (uniqueChars == 1) ? "0" : "";
    cout << "Code='" << codeA << "' Bits=" << (countA * (int)codeA.size()) << "\\n";
    return 0;
}`,expectedOutput:"Code='0' Bits=10",whyItWorks:'With 1 unique symbol, the merge loop runs `0` times leaving a 0-depth root; explicitly assigning `"0"` ensures each occurrence emits 1 decodable bit.'},{label:"Interview Scenario: Prefix-Free Bitstream Decoding Walkthrough",code:`#include <iostream>
#include <string>
using namespace std;

struct HNode { char ch; HNode *l, *r; };

int main() {
    HNode f{'f',NULL,NULL}, e{'e',NULL,NULL}, fe{'*',&f,&e}, a{'a',NULL,NULL}, root{'*',&a,&fe};
    string bits = "0110"; // a=0, f=10, e=11 -> "0"='a', "11"='e', "0"='a'
    HNode* cur = &root;
    for (char b : bits) {
        cur = (b == '0') ? cur->l : cur->r;
        if (!cur->l && !cur->r) { cout << cur->ch; cur = &root; }
    }
    return 0;
}`,expectedOutput:"aea",whyItWorks:"Because valid characters sit strictly at leaves (`!cur->l && !cur->r`), bitstreams decode deterministically left-to-right in `O(bits)` time with zero ambiguity."}],symbolBreakdown:[{symbol:"n - 1 merges",meaning:"Combining 2 subtrees reduces queue count by `1` each step until `1` root remains"},{symbol:"Prefix-Free",meaning:"All characters sit ONLY at leaves, never internal ancestors"}],rememberHook:"Frequent chars = Shallow leaves (short bits). Rare chars = Deep leaves (long bits). Always extract 2 mins from Min-Heap!",checkQuestion:"Why does summing every internal node merge weight `x + y` give the exact Huffman total bit cost `B(T)`, and why must symbols live strictly at leaves? Ready for Topic 3?"},{title:"3. Minimum Spanning Trees: Prim vs Kruskal (Union-Find)",subtopics:["MST Cut Property Proof","Prim Single-Tree Growth (Dense O(V^2) / O(E log V))","Kruskal Sorted-Forest Approach (Sparse O(E log E))","Disjoint Set Path Compression + Rank","Self-Loop & Parallel-Edge Handling","Tie-Breaking & Multiple Valid MSTs"],analogy:"Prim builds ONE connected spiderweb outward from a chosen starting vertex; Kruskal gathers a forest of cheap disconnected twigs anywhere on the map and rejects any twig whose endpoints already connect via Union-Find.",explanation:"Both **Prim** and **Kruskal** greedily build a Minimum Spanning Tree of `|V| - 1` edges with identical optimal total weight (distinct MST shapes can exist only when edge weights tie). Why are both greedy choices safe? By the **Cut Property**, for any split `(S, V - S)` of the graph, the minimum-weight edge crossing between `S` and `V - S` can always be included in some MST. **Prim Algorithm** grows `S` starting from one seed vertex by repeatedly picking the lightest edge leaving `S` (`O(V²)` with an array/matrix for dense graphs `E ~ V²`, or `O(E log V)` with a min-heap). **Kruskal Algorithm** ignores self-loops (`u == v`), keeps the cheapest among parallel edges automatically via sorting all `E` edges in `O(E log E)` time, and merges components when `findRoot(u) != findRoot(v)` using Disjoint Set **Union-Find** with path compression (and union by rank/size) in near-`O(1)` amortized time per edge — ideal for sparse graphs (`E ~ V`). Stop early once `edgesUsed == V - 1`!",snippet:`int findRoot(int parent[], int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]]; // path compression halving
        x = parent[x];
    }
    return x;
}
// Kruskal loop stops early as soon as edgesUsed == V - 1`,examples:[{label:"Normal Trace: Kruskal Union-Find With Path Halving & Early Stop",code:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Edge { int u, v, w; };
int findR(int p[], int x) { while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; } return x; }

int main() {
    int V = 4, p[4] = {0, 1, 2, 3}, cost = 0, used = 0;
    vector<Edge> E = {{0,1,1}, {1,2,2}, {0,2,3}, {2,3,4}, {0,3,5}};
    sort(E.begin(), E.end(), [](Edge a, Edge b){ return a.w < b.w; });
    for (auto e : E) {
        int ru = findR(p, e.u), rv = findR(p, e.v);
        if (ru != rv) { p[ru] = rv; cost += e.w; if (++used == V - 1) break; }
    }
    cout << "MST=" << cost << " edges=" << used << "\\n";
    return 0;
}`,expectedOutput:"MST=7 edges=3",whyItWorks:"Edges `(0,1,1)`, `(1,2,2)`, and `(2,3,4)` span all 4 vertices while skipping `(0,2,3)` and breaking early before inspecting `(0,3,5)`."},{label:"Edge / Trap Case: Self-Loops & Parallel Edges Filtered Automatically",code:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Edge { int u, v, w; };
int findR(int p[], int x) { return p[x] == x ? x : (p[x] = findR(p, p[x])); }

int main() {
    int p[2] = {0, 1}, cost = 0;
    vector<Edge> E = {{0,0,1}, {0,1,9}, {0,1,4}}; // self-loop w=1, parallel w=9 & w=4!
    sort(E.begin(), E.end(), [](Edge a, Edge b){ return a.w < b.w; });
    for (auto e : E) {
        int ru = findR(p, e.u), rv = findR(p, e.v);
        if (ru != rv) { p[ru] = rv; cost += e.w; }
    }
    cout << "Clean MST=" << cost << "\\n";
    return 0;
}`,expectedOutput:"Clean MST=4",whyItWorks:"`findR(0) == findR(0)` rejects the self-loop `(0,0,1)`, and sorting selects parallel edge `4` first so `9` is rejected as a cycle!"},{label:"Interview Scenario: Min Cost to Connect Points (Dense V=4 Prim Scan O(V^2))",code:`#include <iostream>
#include <vector>
#include <cstdlib>
using namespace std;

int main() {
    int x[] = {0, 2, 3, 5}, y[] = {0, 2, 10, 2}, V = 4;
    vector<int> minE(V, 1e9); vector<bool> vis(V, false);
    minE[0] = 0; int total = 0;
    for (int step = 0; step < V; step++) {
        int u = -1;
        for (int i = 0; i < V; i++) if (!vis[i] && (u == -1 || minE[i] < minE[u])) u = i;
        vis[u] = true; total += minE[u];
        for (int v = 0; v < V; v++) {
            int d = abs(x[u] - x[v]) + abs(y[u] - y[v]);
            if (!vis[v] && d < minE[v]) minE[v] = d;
        }
    }
    cout << "Manhattan MST=" << total << "\\n";
    return 0;
}`,expectedOutput:"Manhattan MST=15",whyItWorks:"On complete geometric graphs (`E = V*(V-1)/2`), `O(V²)` Prim avoids building/sorting `O(V²)` edges (`O(V² log V)`) and runs in `O(V²)` time and `O(V)` space."}],symbolBreakdown:[{symbol:"FIND-SET(u) != FIND-SET(v)",meaning:"Prevents adding any edge that closes a cycle inside the growing MST forest"},{symbol:"Prim (Dense) vs Kruskal (Sparse)",meaning:"Prim keeps 1 connected tree; Kruskal maintains disjoint forest components"}],rememberHook:"Kruskal = Sort Edges + Union-Find (Sparse). Prim = Grow 1 Vertex Set via Min-Heap / Array (Dense). Both finish at `V - 1` edges!",checkQuestion:"Why does `O(V^2)` array-based Prim beat Kruskal on a complete graph of `V` points, and how does Union-Find automatically skip self-loops and slower parallel edges? Ready for the memory hooks and challenge?"}],memoryHooks:[{question:"Why does Fractional Knapsack fail on 0/1 Knapsack if items cannot be split?",answer:"A greedy high-ratio item may leave an awkward leftover gap that cannot take another whole item, whereas two slightly lower-ratio items could pack the capacity completely!"},{question:"How many total Extract-Min calls happen in Huffman Coding for n unique characters?",answer:"n - 1 iterations x 2 extracts per iteration = 2(n - 1) Extract-Min operations -> O(n log n)."},{question:"What distinguishes a Prefix Code from a non-prefix variable code like {0, 1, 10, 11}?",answer:'In {0, 1, 10, 11}, codeword "1" is a prefix of "10" and "11", making decoding ambiguous!'}],predictBeforeRun:{prompt:"Given capacity `W = 20` and 3 items `(w=18, p=25)`, `(w=15, p=24)`, `(w=10, p=15)`: which item does Fractional Knapsack pick FIRST and what is the maximum profit?",brokenCode:"// Wrong naive greed: pick largest raw profit P1=25 (weight 18), leaving 2/15 of P2: 25 + 3.2 = 28.2",fixedCode:"// Sort by p/w ratio descending: item2 (1.6) > item3 (1.5) > item1 (1.39)!",options:["Item 1 first -> 28.20","Item 2 first (ratio 1.60), then 5/10 of Item 3 (ratio 1.50) -> 31.50","Item 3 first -> 27.00","Item 1 + Item 3 -> 40.00"],correctIndex:1,explanation:"Ratios are Item 1: `25/18 = 1.39`, Item 2: `24/15 = 1.60`, Item 3: `15/10 = 1.50`. Greedy picks full Item 2 (`w=15, p=24`), leaving `5` units from Item 3 (`5/10 * 15 = 7.5`), giving `31.50`!"},visualizerSteps:[{step:1,line:1,caption:"Huffman Queue Q = [f:5, e:9, c:12, b:13, d:16, a:45] -> merge 2 smallest: f:5 + e:9 = z14",codeExcerpt:"z = node(left=f:5, right=e:9, freq=14); Insert(Q, z);",cells:[{id:"q0",name:"z14",type:"HuffNode",value:"freq=14 (f+e)",address:"0x2100",region:"heap",note:"Merged f(0) + e(1)"},{id:"q1",name:"c, b, d, a",type:"MinHeap",value:"12, 13, 16, 45",address:"0x2120",region:"heap"}]},{step:2,line:2,caption:"After merging c+b=25, z14+d=30, z25+z30=55, root z100 links a:45 on bit `0` and rest on bit `1`",codeExcerpt:"root = node(left=a:45, right=z55, freq=100);",cells:[{id:"rt",name:"root(100)",type:"HuffNode",value:"a=0 (depth 1), e=1101 (depth 4)",address:"0x2180",region:"heap",note:"Total bits: 224,000"}]}],parsons:{prompt:"Order the lines for Greedy Fractional Knapsack after items are already sorted descending by value/weight ratio:",lines:["double totalProfit = 0.0; int rem = cap;","for (int i = 0; i < n && rem > 0; i++) {","    if (items[i].w <= rem) { rem -= items[i].w; totalProfit += items[i].v; }","    else { totalProfit += items[i].v * ((double)rem / items[i].w); rem = 0; }","}"],correctOrder:[0,1,2,3,4],hint:"Initialize totalProfit and rem, loop while items and capacity remain, take full items when w <= rem or take exact fractional slice otherwise."},challenge:{title:"Greedy Lab: Fractional Knapsack & Ratio Sorter",prompt:"Read `n` (`n >= 1`) and knapsack capacity `W` (`W >= 0`), followed by `n` pairs `w_i v_i` (positive integer weight & profit). Solve **Fractional Knapsack** greedily by sorting items descending by `v_i / w_i` ratio (using exact integer cross-multiplication `(long long)a.v * b.w > (long long)b.v * a.w`). Print `MaxProfit: X.XX` formatted to exactly **2 decimal places** using `<iomanip>` (`fixed << setprecision(2)`).",starterFiles:{"main.cpp":`#include <iostream>
#include <vector>
#include <algorithm>
#include <iomanip>
using namespace std;

struct Item {
    int w;
    int v;
};

int main() {
    int n, W;
    if (!(cin >> n >> W)) return 0;
    vector<Item> items(n);
    for (int i = 0; i < n; i++) cin >> items[i].w >> items[i].v;

    // TODO: Sort descending by v/w ratio, accumulate profit greedily,
    // and print: MaxProfit: X.XX
    return 0;
}
`},solutionCode:`#include <iostream>
#include <vector>
#include <algorithm>
#include <iomanip>
using namespace std;

struct Item {
    int w;
    int v;
};

bool cmpRatio(const Item& a, const Item& b) {
    return (long long)a.v * b.w > (long long)b.v * a.w;
}

int main() {
    int n, W;
    if (!(cin >> n >> W)) return 0;
    vector<Item> items(n);
    for (int i = 0; i < n; i++) cin >> items[i].w >> items[i].v;

    sort(items.begin(), items.end(), cmpRatio);

    double profit = 0.0;
    int rem = W;
    for (int i = 0; i < n && rem > 0; i++) {
        if (items[i].w <= rem) {
            profit += items[i].v;
            rem -= items[i].w;
        } else {
            profit += (double)items[i].v * rem / items[i].w;
            rem = 0;
        }
    }

    cout << "MaxProfit: " << fixed << setprecision(2) << profit << endl;
    return 0;
}
`,testCases:[{id:"tc-21-1",tier:"basic",label:"DAA Unit 3 slide example (W=20, 3 items -> 31.50)",stdin:`3 20
18 25
15 24
10 15
`,expectedStdout:"MaxProfit: 31.50"},{id:"tc-21-2",tier:"edge",label:"Zero knapsack capacity W=0",stdin:`2 0
5 50
10 100
`,expectedStdout:"MaxProfit: 0.00"},{id:"tc-21-3",tier:"stress",label:"5 items C=100 slide problem (164.00)",stdin:`5 100
10 20
20 30
30 66
40 40
50 60
`,expectedStdout:"MaxProfit: 164.00"}],localSanitizerCommand:"g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app",bugTag:"signed-overflow"},auditAi:{title:"Audit AI Code: Integer Division Ratio Truncation Bug",context:"The comparator tries to sort Fractional Knapsack items by profit/weight ratio, but drops fractions and sorts wrong!",lines:["bool cmp(const Item& a, const Item& b) {","    int r1 = a.v / a.w;","    int r2 = b.v / b.w;","    return r1 > r2;","}"],acceptedLines:[1,2],explanation:"Lines 2-3 use `int` division `a.v / a.w`! Both `25 / 18` (`1.388`) and `24 / 15` (`1.60`) and `15 / 10` (`1.50`) truncate to `1`, destroying ratio order! Use `(long long)a.v * b.w > (long long)b.v * a.w` (or `double`).",fixSnippet:"return (long long)a.v * b.w > (long long)b.v * a.w;",bugTag:"signed-overflow"},feynman:{question:"Explain when Greedy works vs fails (using Fractional vs 0/1 Knapsack), and how Huffman builds a prefix-free compression tree.",rubricKeywords:["Fractional","0/1","ratio","prefix","Min-Heap","O(n log n)"],sampleChecklist:["Fractional Knapsack has Greedy Choice + Optimal Substructure so sorting by value/weight guarantees optimal profit in O(n log n), whereas 0/1 Knapsack cannot split items so greedy ratio fails.","Huffman inserts frequencies into a Min-Priority Queue, merges the 2 smallest nodes (n - 1) times assigning 0 left / 1 right, guaranteeing all characters sit at leaves (prefix-free)."]},drawers:{oaPatterns:["Activity Selection / Meeting Rooms sorts intervals by EARLIEST finish time (or sweeps start/end events) in O(n log n).","Job Sequencing with Deadlines sorts by profit descending and assigns each job to the latest free slot <= deadline."],underTheHood:["DEFLATE (used inside PNG, ZIP, HTTP gzip) pairs LZ77 back-references with canonical Huffman coding tables."]}},{id:"ch-22",chapterNumber:22,trackId:6,title:"Dynamic Programming: 0/1 Knapsack, LCS, MCM, OBST & Floyd-Warshall",subtitle:"Optimal Substructure, Overlapping Subproblems, Tabulation, Tracebacks & All-Pairs Shortest Path",mentalModel:"If Recursion forgets what it already computed (recomputing Fibonacci(5) a thousand times), Dynamic Programming keeps a scratchpad table: solve tiny subproblems once bottom-up, look them up in O(1), and walk backward along arrows to reconstruct the optimal answer!",keyTakeaways:["DP applies whenever a problem has BOTH (1) Optimal Substructure (Bellman Principle) and (2) Overlapping Subproblems.","0/1 Knapsack DP: B[i, w] = max(B[i-1, w], v_i + B[i-1, w - w_i]) in O(n*W) time & space; traceback checks B[i, k] != B[i-1, k] to list chosen items.","Matrix Chain Multiplication (MCM): m[i, j] = min_{i <= k < j}(m[i, k] + m[k+1, j] + p[i-1]*p[k]*p[j]) filled diagonally by chain length l = 2..n in O(n^3) time, O(n^2) space.","Longest Common Subsequence (LCS): c[i, j] = c[i-1, j-1]+1 if X[i]==Y[j] else max(c[i-1, j], c[i, j-1]) in O(mn); traceback recovers string in O(m+n).","OBST minimizes search cost sum(level * freq) in O(n^3) (O(n^2) via Knuth monotonicity); Floyd-Warshall relaxes dist[i][j] via intermediate vertex k = 1..V in O(V^3) (allows negative edges, detects negative cycle if dist[i][i] < 0)."],conceptSteps:[{title:"1. 0/1 Knapsack DP & Item Traceback (O(nW))",subtopics:["Optimal Substructure & Overlapping Subproblems","2D Table B[i][w] Take vs Skip","Pseudo-Polynomial O(n * W) Complexity","Backward Item Traceback Rule","1D Rolling-Array Backward Loop Trap","Zero-Capacity & Heavy-Item Guards"],analogy:'Imagine packing a suitcase for every integer capacity `0..W`, one item at a time: for item `i`, ask "Is my total value higher leaving item `i` out (`B[i-1][w]`), OR making `w_i` space for it (`v_i + B[i-1][w - w_i]`)?"',explanation:"Dynamic Programming applies whenever a problem satisfies **Optimal Substructure** (optimal solution builds from optimal sub-solutions) and **Overlapping Subproblems** (naive recursion recomputes identical states exponentially, whereas DP caches each `(i, w)` once). Unlike Fractional Knapsack, 0/1 Knapsack forbids splitting items (`x_i` in `{0, 1}`), so Greedy fails. Initialize row `0` and column `0` of `B[n + 1][W + 1]` to `0`. For `i = 1..n` and `w = 1..W`, if `w_i > w`, item `i` cannot fit so copy `B[i - 1][w]`; otherwise set `B[i][w] = max(B[i - 1][w], v_i + B[i - 1][w - w_i])`. Filling takes `O(n * W)` pseudo-polynomial time and space (since `W` is a numeric value, not input bit-length!). To reconstruct chosen items in `O(n)` time, walk backward from `(n, W)`: whenever `B[i][k] != B[i - 1][k]`, item `i` was definitely packed, so record `i` and shrink `k -= w_i`; otherwise skip `i`. Need `O(W)` space? Collapse to a 1D `dp[W + 1]` looping `cap` **backward** from `W` down to `w_i` — looping forward would reuse item `i` multiple times (turning 0/1 into Unbounded Knapsack!).",snippet:`// 0/1 Knapsack Traceback from i = n, k = W:
for (int i = n, k = W; i > 0 && k > 0; i--) {
    if (B[i][k] != B[i - 1][k]) {
        chosen.push_back(i);   // item i was packed!
        k -= wt[i - 1];
    }
}`,examples:[{label:"Normal Trace: 0/1 Knapsack Table + Item Traceback",code:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n = 3, W = 50, w[] = {10, 20, 30}, v[] = {60, 100, 120};
    vector<vector<int> > B(n + 1, vector<int>(W + 1, 0));
    for (int i = 1; i <= n; i++)
        for (int c = 1; c <= W; c++)
            B[i][c] = (w[i-1] <= c) ? max(B[i-1][c], v[i-1] + B[i-1][c - w[i-1]]) : B[i-1][c];
    cout << "Max=" << B[n][W] << " Items:";
    for (int i = n, k = W; i > 0; i--)
        if (B[i][k] != B[i-1][k]) { cout << " " << i; k -= w[i-1]; }
    return 0;
}`,expectedOutput:"Max=220 Items: 3 2",whyItWorks:"DP skips ratio-best item `1` `(10, 60)` and packs items `2` and `3` `(20 + 30 = 50)` for `220`, and traceback spots both via `B[i][k] != B[i-1][k]`."},{label:"Edge / Trap Case: Forward vs Backward Loop in 1D Space-Optimized Knapsack",code:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    int W = 6, w = 2, v = 5;
    vector<int> wrong(W + 1, 0), right(W + 1, 0);
    for (int c = w; c <= W; c++) wrong[c] = max(wrong[c], v + wrong[c - w]); // BUG: reuses item!
    for (int c = W; c >= w; c--) right[c] = max(right[c], v + right[c - w]); // SAFE: 0/1 only!
    cout << "Forward(unbounded)=" << wrong[W] << " Backward(0/1)=" << right[W] << "\\n";
    return 0;
}`,expectedOutput:"Forward(unbounded)=15 Backward(0/1)=5",whyItWorks:"Looping `c` backward reads `right[c - w]` strictly from the previous item row; looping forward reads values already updated by the current item."},{label:"Interview Scenario: Partition Equal Subset Sum via 1D Boolean DP",code:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> a = {1, 5, 11, 5};
    int sum = 22, target = sum / 2;
    vector<bool> dp(target + 1, false); dp[0] = true;
    for (int x : a) for (int c = target; c >= x; c--) dp[c] = dp[c] || dp[c - x];
    cout << "Can partition equally? " << dp[target] << "\\n";
    return 0;
}`,expectedOutput:"Can partition equally? 1",whyItWorks:"Equal partition reduces directly to 0/1 Knapsack subset sum with capacity `totalSum / 2`, returning `true` because `1 + 5 + 5 = 11`."}],symbolBreakdown:[{symbol:"B[i][k] != B[i-1][k]",meaning:"Proves max profit at row `i` could not have been achieved without item `i`"},{symbol:"O(n * W)",meaning:"Pseudo-polynomial: linear in item count `n` and integer capacity `W`"}],rememberHook:"Item DP row = Take (`v_i + B[i-1][w-w_i]`) vs Skip (`B[i-1][w]`). 1D optimization MUST loop capacity `W` BACKWARD!",checkQuestion:"Why is `O(n * W)` called pseudo-polynomial, and why does a 1D rolling-array 0/1 Knapsack loop capacity `W` backward instead of forward? Ready for Topic 2?"},{title:"2. Longest Common Subsequence (LCS) + O(m+n) Traceback",subtopics:["Subsequence vs Contiguous Substring","Why Brute Force Is Exponential O(2^m)","2D Table c[m+1][n+1] Recurrence","Diagonal Match vs Up/Left Mismatch","O(m + n) Arrow Traceback","Space Compression & Edit Distance"],analogy:"Compare two DNA strands `X` and `Y` cell-by-cell on a grid: when letters MATCH (`X[i]==Y[j]`), step diagonally `+1` and keep the letter; when they DIFFER, carry forward the better score from above or left.",explanation:'A **subsequence** preserves relative left-to-right order without requiring contiguous characters (unlike a substring). Brute-forcing all `2^m` subsequences of `X` (`O(n * 2^m)`) explodes quickly, whereas DP solves prefixes `(i, j)` in **`O(m * n)` time and space** (`m = |X|`, `n = |Y|`). Initialize row `0` and column `0` (`c[0][j] = c[i][0] = 0` for empty prefix). Transition: if `X[i - 1] == Y[j - 1]`, extend the prior prefix diagonal `c[i][j] = c[i - 1][j - 1] + 1`; otherwise drop one character from either string, `c[i][j] = max(c[i - 1][j], c[i][j - 1])`. To reconstruct the actual LCS string in **`O(m + n)` time**, start at `(m, n)`: if `X[i - 1] == Y[j - 1]`, prepend `X[i - 1]` and step `(i - 1, j - 1)`; else move to whichever of `(i - 1, j)` or `(i, j - 1)` holds the larger value. Edge cases: empty string (`m == 0` or `n == 0` -> `0`) and zero common characters (`""`). If only length is needed, rolling 2 rows shrinks space to `O(min(m, n))`.',snippet:`// LCS recurrence on 1-based DP indices for strings X (len m) and Y (len n):
if (X[i - 1] == Y[j - 1]) c[i][j] = c[i - 1][j - 1] + 1;   // diagonal match!
else c[i][j] = (c[i - 1][j] >= c[i][j - 1]) ? c[i - 1][j] : c[i][j - 1];`,examples:[{label:"Normal Trace: LCS Table Fill & O(m + n) String Reconstruction",code:`#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    string X = "ABCB", Y = "BDCAB";
    int m = X.size(), n = Y.size();
    vector<vector<int> > c(m + 1, vector<int>(n + 1, 0));
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            c[i][j] = (X[i-1] == Y[j-1]) ? c[i-1][j-1] + 1 : max(c[i-1][j], c[i][j-1]);
    string lcs; int i = m, j = n;
    while (i > 0 && j > 0) {
        if (X[i-1] == Y[j-1]) { lcs.push_back(X[i-1]); i--; j--; }
        else if (c[i-1][j] >= c[i][j-1]) i--; else j--;
    }
    reverse(lcs.begin(), lcs.end());
    cout << "Len=" << c[m][n] << " LCS=" << lcs << "\\n";
    return 0;
}`,expectedOutput:"Len=3 LCS=BCB",whyItWorks:'Diagonal matches accumulate `3` and walking backward from `(4, 5)` recovers `"BCB"` in reverse before reversing in `O(m + n)`.'},{label:"Edge / Trap Case: Subsequence (Non-Contiguous) vs Substring & Disjoint Input",code:`#include <iostream>
#include <vector>
#include <string>
using namespace std;

int lcsLen(const string& a, const string& b) {
    int m = a.size(), n = b.size();
    vector<int> prev(n + 1, 0), cur(n + 1, 0);
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++)
            cur[j] = (a[i-1] == b[j-1]) ? prev[j-1] + 1 : max(prev[j], cur[j-1]);
        prev.swap(cur);
    }
    return prev[n];
}

int main() {
    cout << "Gapped=" << lcsLen("ACE", "ABCDE") << " Disjoint=" << lcsLen("XYZ", "ABC") << "\\n";
    return 0;
}`,expectedOutput:"Gapped=3 Disjoint=0",whyItWorks:'Rolling 2 rows computes LCS length in `O(n)` space: `"ACE"` skips `B` and `D` cleanly (`3`), while disjoint strings return `0`.'},{label:"Interview Scenario: Minimum Deletions + Insertions to Convert X -> Y",code:`#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    string X = "heap", Y = "pea";
    int m = X.size(), n = Y.size();
    vector<vector<int> > c(m + 1, vector<int>(n + 1, 0));
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            c[i][j] = (X[i-1] == Y[j-1]) ? c[i-1][j-1] + 1 : max(c[i-1][j], c[i][j-1]);
    int lcs = c[m][n]; // "ea" (len 2)
    cout << "Deletions=" << (m - lcs) << " Insertions=" << (n - lcs) << "\\n";
    return 0;
}`,expectedOutput:"Deletions=2 Insertions=1",whyItWorks:'Keeping the LCS `"ea"` intact minimizes edits: delete `h, p` (`4 - 2 = 2`) and insert `p` (`3 - 2 = 1`).'}],symbolBreakdown:[{symbol:"Diagonal + 1",meaning:"Matching pair extends the LCS of prefixes `X[1..i-1]`, `Y[1..j-1]` by `1`"},{symbol:"O(m*n) / O(m+n)",meaning:"Table fill takes `O(mn)`; arrow traceback collects actual LCS string in `O(m+n)`"}],rememberHook:"Same letter -> Diagonal + 1! Different -> `max(Up, Left)`. Used in DNA alignment and Unix `diff`!",checkQuestion:"How does LCS differ from Longest Common Substring in its mismatch transition, and why does traceback run in `O(m + n)` instead of `O(m * n)`? Ready for Topic 3?"},{title:"3. Matrix Chain Multiplication (MCM) & Optimal BST (OBST)",subtopics:["Parenthesization Cost Gap (10x+)","MCM Interval DP m[i][j] & Split s[i][j]","Diagonal Chain-Length Loop Order (l = 2..n)","Optimal BST Cost With Subtree Weight Sum","O(n^3) Time / O(n^2) Space & Knuth O(n^2)","Single-Matrix & Unbalanced Key Edge Cases"],analogy:"Parenthesizing `(AB)C` vs `A(BC)` changes scalar multiplications from `7,500` to `75,000` (10x slower!), just as placing the most-searched word at a dictionary BST root cuts average lookup depth dramatically.",explanation:"Both **Matrix Chain Multiplication (MCM)** and **Optimal Binary Search Tree (OBST)** use **Interval DP** over subranges `[i..j]`, filling an upper-triangular `n x n` table diagonally by chain length `l = 2..n` so every shorter subproblem `[i..k]` and `[k + 1..j]` is already solved before `[i..j]` reads them (`O(n³)` time, `O(n²)` space). In **MCM**, matrices `A_1..A_n` have dimensions `p[i - 1] x p[i]` (`p` has length `n + 1`): base `m[i][i] = 0`, and testing split `k` (`i <= k < j`) gives cost `m[i][k] + m[k + 1][j] + p[i - 1] * p[k] * p[j]`, saving optimal split `s[i][j] = k` for recursive parenthesization (watch out: `n = 1` matrix needs `0` multiplications, and `p[i-1]*p[k]*p[j]` can overflow `int` on large dimensions!). In **OBST**, sorted keys `k_1 < ... < k_n` have search frequencies `freq[1..n]`: choosing root `k` (`i <= k <= j`) shifts both subtrees one level deeper, adding `+ sum_{t=i..j} freq[t]` to `cost[i][k - 1] + cost[k + 1][j]` (reducing to `O(n²)` with Knuth's root-monotonicity optimization!).",snippet:`// MCM 3-loop diagonal fill (length l from 2 to n):
for (int l = 2; l <= n; l++) {
    for (int i = 1; i <= n - l + 1; i++) {
        int j = i + l - 1;
        m[i][j] = INF;
        for (int k = i; k < j; k++) {
            int q = m[i][k] + m[k + 1][j] + p[i - 1] * p[k] * p[j];
            if (q < m[i][j]) { m[i][j] = q; s[i][j] = k; }
        }
    }
}`,examples:[{label:"Normal Trace: MCM Optimal Scalar Cost & Split Reconstruction",code:`#include <iostream>
#include <vector>
#include <string>
using namespace std;

string parens(const vector<vector<int> >& s, int i, int j) {
    if (i == j) return "A" + to_string(i);
    return "(" + parens(s, i, s[i][j]) + parens(s, s[i][j] + 1, j) + ")";
}

int main() {
    int p[] = {10, 100, 5, 50}, n = 3; // A1:10x100, A2:100x5, A3:5x50
    vector<vector<int> > m(n + 1, vector<int>(n + 1, 0)), s(n + 1, vector<int>(n + 1, 0));
    for (int l = 2; l <= n; l++)
        for (int i = 1; i <= n - l + 1; i++) {
            int j = i + l - 1; m[i][j] = 1e9;
            for (int k = i; k < j; k++) {
                int q = m[i][k] + m[k+1][j] + p[i-1]*p[k]*p[j];
                if (q < m[i][j]) { m[i][j] = q; s[i][j] = k; }
            }
        }
    cout << "MinOps=" << m[1][n] << " Order=" << parens(s, 1, n) << "\\n";
    return 0;
}`,expectedOutput:"MinOps=7500 Order=((A1A2)A3)",whyItWorks:"`((A1A2)A3)` costs `10*100*5 + 10*5*50 = 7,500` ops, beating `(A1(A2A3))` (`75,000`) by `10x`."},{label:"Edge / Trap Case: Single-Matrix Chain (n = 1) & OBST Root Frequency Shift",code:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    // OBST on sorted keys with frequencies [34, 8, 50] -> root at key 3 (50) saves depth!
    int freq[] = {0, 34, 8, 50}, n = 3;
    vector<vector<int> > C(n + 2, vector<int>(n + 2, 0));
    for (int i = 1; i <= n; i++) C[i][i] = freq[i];
    for (int l = 2; l <= n; l++)
        for (int i = 1; i <= n - l + 1; i++) {
            int j = i + l - 1, wsum = 0; C[i][j] = 1e9;
            for (int t = i; t <= j; t++) wsum += freq[t];
            for (int k = i; k <= j; k++) C[i][j] = min(C[i][j], C[i][k-1] + C[k+1][j] + wsum);
        }
    cout << "SingleMCM=0 | OBST MinCost=" << C[1][n] << "\\n";
    return 0;
}`,expectedOutput:"SingleMCM=0 | OBST MinCost=142",whyItWorks:"Putting key `3 (freq 50)` at depth 1, key `1 (freq 34)` at depth 2, and key `2 (freq 8)` at depth 3 costs `50*1 + 34*2 + 8*3 = 142`, minimizing weighted search depth."},{label:"Interview Scenario: Burst Balloons / Optimal Triangulation Interval DP Pattern",code:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    // Same MCM interval DP pattern: solve shorter ranges [l..r] before wider ones!
    vector<int> b = {1, 3, 1, 5, 8, 1};
    int n = 4;
    vector<vector<int> > dp(n + 2, vector<int>(n + 2, 0));
    for (int len = 1; len <= n; len++)
        for (int l = 1; l <= n - len + 1; l++) {
            int r = l + len - 1;
            for (int k = l; k <= r; k++)
                dp[l][r] = max(dp[l][r], dp[l][k-1] + b[l-1]*b[k]*b[r+1] + dp[k+1][r]);
        }
    cout << "Max burst coins: " << dp[1][n] << "\\n";
    return 0;
}`,expectedOutput:"Max burst coins: 167",whyItWorks:"Choosing the LAST balloon `k` to burst inside `[l..r]` decouples `[l..k-1]` and `[k+1..r]` into independent subintervals just like MCM split `k`!"}],symbolBreakdown:[{symbol:"p[i-1] * p[k] * p[j]",meaning:"Cost to multiply left block (`p[i-1] x p[k]`) by right block (`p[k] x p[j]`)"},{symbol:"+ sum(p_m)",meaning:"OBST adds subtree weight sum because left/right subtrees drop `1` level deeper under root `k`"}],rememberHook:"MCM & OBST both try EVERY split `k` between `i` and `j` in 3 nested loops (length -> start -> split) = `O(n³)`!",checkQuestion:"Why must MCM iterate by increasing chain length `l = 2..n` rather than row-by-row, and why does OBST add `+ sum(freq[i..j])` at each split? Ready for Topic 4?"},{title:"4. Floyd-Warshall All-Pairs Shortest Path (O(V^3))",subtopics:["All-Pairs Shortest Path DP State","Why k Loop MUST Be Outermost","Negative Edge Weight Support","Negative Cycle Detection (dist[i][i] < 0)","INF + Negative Edge Overflow Guard","O(V^3) Time & O(V^2) Space"],analogy:'Dijkstra explores from 1 airport; Floyd-Warshall lets every city `k = 0..V-1` take a turn as an allowed layover hub: "Is flying `i -> k -> j` using hubs `{0..k}` cheaper than my best route using only `{0..k-1}`?"',explanation:"**Floyd-Warshall** computes shortest paths between ALL `(i, j)` vertex pairs in **`O(V³)` time and `O(V²)` space**. Define DP state `dist[k][i][j]` = shortest path from `i` to `j` using intermediate vertices only from `{0..k}`; because stage `k` only reads stage `k - 1`, it compresses in-place to 2D `dist[i][j]`. Initialize `dist[i][i] = 0`, `dist[i][j] = min_edge_weight(i, j)`, and `INF` when no direct edge exists. **Crucial Invariant**: loop `k` MUST sit on the **OUTSIDE** of `i` and `j` — putting `k` inside tests un-settled multi-hop paths prematurely and misses shortcuts! Unlike Dijkstra, Floyd-Warshall supports **negative edge weights** cleanly (simply guard `dist[i][k] != INF && dist[k][j] != INF` so unreachable `INF + (-w)` never looks smaller than `INF` or overflows!). After all `V` phases finish, checking `dist[i][i] < 0` for any `i` detects a **negative-weight cycle**!",snippet:`for (int k = 0; k < V; k++) {
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            if (dist[i][k] != INF && dist[k][j] != INF &&
                dist[i][k] + dist[k][j] < dist[i][j]) {
                dist[i][j] = dist[i][k] + dist[k][j];
            }
        }
    }
}`,examples:[{label:"Normal Trace: All-Pairs Relaxation Through Intermediate Hub k",code:`#include <iostream>
using namespace std;

int main() {
    const int INF = 1e9, V = 3;
    int d[3][3] = {{0, 4, 11}, {6, 0, 2}, {3, INF, 0}};
    for (int k = 0; k < V; k++)
        for (int i = 0; i < V; i++)
            for (int j = 0; j < V; j++)
                if (d[i][k] != INF && d[k][j] != INF && d[i][k] + d[k][j] < d[i][j])
                    d[i][j] = d[i][k] + d[k][j];
    cout << "0->2=" << d[0][2] << " 2->1=" << d[2][1] << "\\n";
    return 0;
}`,expectedOutput:"0->2=6 2->1=7",whyItWorks:"Hub `k = 1` relaxes `0 -> 1 -> 2` from `11` down to `6`, and hub `k = 0` relaxes `2 -> 0 -> 1` from `INF` down to `3 + 4 = 7`."},{label:"Edge / Trap Case: Negative Edge + Negative Cycle Detection (d[i][i] < 0)",code:`#include <iostream>
using namespace std;

int main() {
    const int INF = 1e9, V = 3;
    int d[3][3] = {{0, 1, INF}, {INF, 0, -2}, {-1, INF, 0}}; // cycle 0->1->2->0 = -2!
    for (int k = 0; k < V; k++)
        for (int i = 0; i < V; i++)
            for (int j = 0; j < V; j++)
                if (d[i][k] != INF && d[k][j] != INF && d[i][k] + d[k][j] < d[i][j])
                    d[i][j] = d[i][k] + d[k][j];
    bool negCycle = false;
    for (int i = 0; i < V; i++) if (d[i][i] < 0) negCycle = true;
    cout << "Negative cycle? " << negCycle << " (d[0][0]=" << d[0][0] << ")\\n";
    return 0;
}`,expectedOutput:"Negative cycle? 1 (d[0][0]=-2)",whyItWorks:"Every vertex starts with `d[i][i] = 0`; any round-trip dropping `d[i][i]` below `0` proves a negative-weight cycle exists."},{label:"Interview Scenario: Transitive Closure / Reachability (Warshall Boolean Matrix)",code:`#include <iostream>
using namespace std;

int main() {
    int V = 4;
    int reach[4][4] = {{1,1,0,0}, {0,1,1,0}, {0,0,1,1}, {0,0,0,1}}; // 0->1->2->3
    for (int k = 0; k < V; k++)
        for (int i = 0; i < V; i++)
            for (int j = 0; j < V; j++)
                reach[i][j] = reach[i][j] || (reach[i][k] && reach[k][j]);
    cout << "Can 0 reach 3? " << reach[0][3] << " | Can 3 reach 0? " << reach[3][0] << "\\n";
    return 0;
}`,expectedOutput:"Can 0 reach 3? 1 | Can 3 reach 0? 0",whyItWorks:"Replacing `+` and `<` with `&&` and `||` turns Floyd-Warshall into Warshall's Transitive Closure computing full reachability in `O(V³)`."}],symbolBreakdown:[{symbol:"k loop OUTSIDE i, j",meaning:"Crucial! Stage `k` computes paths using intermediate vertices in `{0..k}` only"},{symbol:"dist[i][k] != INF",meaning:"Prevents `INF + negative_edge` false relaxation or `INF + INF` overflow"},{symbol:"dist[i][i] < 0",meaning:"Diagonal drops negative iff vertex `i` lies on a negative-weight cycle"}],rememberHook:"Floyd-Warshall = Triple loop with `k` on the OUTSIDE (K-I-J = Keep `k` outside!), `O(V³)`, handles negative edges, `dist[i][i] < 0` catches negative cycles!",checkQuestion:"Why must `k` wrap `i` and `j` in Floyd-Warshall, and how do we guard against `INF` arithmetic bugs and detect negative cycles? Ready for the memory hooks and challenge?"}],memoryHooks:[{question:"In Matrix Chain Multiplication `(A_10x100 * B_100x5 * C_5x50)`, why does `((AB)C)` beat `(A(BC))`?",answer:"((AB)C) does 10*100*5 + 10*5*50 = 7,500 multiplications, whereas (A(BC)) does 100*5*50 + 10*100*50 = 75,000 (10x more!)."},{question:"How does 0/1 Knapsack DP traceback know whether item `i` was chosen?",answer:"If B[i][k] != B[i-1][k], item i MUST be inside the optimal bag (subtract w_i from k and continue upward)."},{question:"In Floyd-Warshall, what goes wrong if you put loop `k` inside `i` and `j` instead of outermost?",answer:"You mix un-relaxed paths before earlier hubs k-1 finish settling, missing multi-hop shortcuts!"}],predictBeforeRun:{prompt:"For 0/1 Knapsack with `W = 5` and 4 items `(w=2,v=3), (w=3,v=4), (w=4,v=5), (w=5,v=6)`, what is `B[4][5]` and which items are selected?",brokenCode:`// Greedy ratio sort picks (2,3) [ratio 1.5], remaining cap 3 fits (3,4) -> happens to match here;
// Wait: what if item 4 had (w=5, v=6)? Greedy picks (2,3) first? Let's trace exact DP!`,fixedCode:"// Row 1: 0 0 3 3 3 3 | Row 2: 0 0 3 4 4 7 | Row 3: 0 0 3 4 5 7 | Row 4: 0 0 3 4 5 7",options:["MaxValue = 6, Items = {4}","MaxValue = 7, Items = {1, 2} (weights 2 + 3 = 5, values 3 + 4 = 7)","MaxValue = 8, Items = {1, 3}","MaxValue = 9, Items = {2, 3}"],correctIndex:1,explanation:"At `B[4][5] = 7`: `B[4][5] == B[3][5]` (skip 4), `B[3][5] == B[2][5]` (skip 3), `B[2][5] (7) != B[1][5] (3)` -> take Item 2 (`k = 5-3 = 2`), `B[1][2] (3) != B[0][2] (0)` -> take Item 1. Selected: `{1, 2}` with value `7`!"},visualizerSteps:[{step:1,line:1,caption:'LCS("ABCB", "BDCAB"): Row 1 (`A`) matches `A` at col 4 (`c[1][4] = c[0][3] + 1 = 1`)',codeExcerpt:"if (X[0] == Y[3]) c[1][4] = c[0][3] + 1;",cells:[{id:"c14",name:"c[1][4]",type:"int",value:"1 (diag match A)",address:"0x9010",region:"stack",note:"Row A vs Col A"},{id:"c25",name:"c[2][5]",type:"int",value:"2 (diag match B)",address:"0x9024",region:"stack"}]},{step:2,line:2,caption:"Bottom-right cell `c[4][5] = 3` (`B == B`), traceback follows matches -> `BCB` in O(m+n)",codeExcerpt:'c[4][5] = c[3][4] + 1 = 3; // LCS = "BCB"',cells:[{id:"c33",name:"c[3][3]",type:"int",value:"2 (diag match C)",address:"0x9030",region:"stack"},{id:"c45",name:"c[4][5]",type:"int",value:'3 -> "BCB"',address:"0x9048",region:"stack",note:"Final LCS length = 3"}]}],parsons:{prompt:"Order the lines for the DP LCS table fill (`c[0..m][0..n]` already zero-initialized on row 0 and col 0):",lines:["for (int i = 1; i <= m; i++) {","    for (int j = 1; j <= n; j++) {","        if (X[i - 1] == Y[j - 1]) c[i][j] = c[i - 1][j - 1] + 1;","        else c[i][j] = (c[i - 1][j] >= c[i][j - 1]) ? c[i - 1][j] : c[i][j - 1];","    }","}"],correctOrder:[0,1,2,3,4,5],hint:"Loop i from 1..m, loop j from 1..n, match adds 1 to diagonal c[i-1][j-1], mismatch takes max of top and left."},challenge:{title:"DP Lab: 0/1 Knapsack Solver + Item Traceback",prompt:"Read `n` (`n >= 1`) and capacity `W` (`W >= 0`), followed by `n` item pairs `w_i v_i`. Build the bottom-up `dp[n+1][W+1]` table for **0/1 Knapsack** (`O(nW)`), then trace back from `(n, W)` to find the exact selected item indices (`1`-based). If multiple subsets tie, prefer standard traceback (`dp[i][k] != dp[i-1][k]` -> take `i` and set `k -= w[i-1]`). Print:\nLine 1: `MaxValue: <val>`\nLine 2: `Selected:` followed by ascending space-separated `1`-based indices (or ` none` if empty).",starterFiles:{"main.cpp":`#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, W;
    if (!(cin >> n >> W)) return 0;
    vector<int> w(n), v(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> v[i];

    // TODO: Fill dp[n+1][W+1] bottom-up, traceback selected 1-based indices,
    // and print MaxValue & Selected.
    return 0;
}
`},solutionCode:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, W;
    if (!(cin >> n >> W)) return 0;
    vector<int> w(n), v(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> v[i];

    vector<vector<int> > dp(n + 1, vector<int>(W + 1, 0));

    for (int i = 1; i <= n; i++) {
        for (int cap = 1; cap <= W; cap++) {
            if (w[i - 1] <= cap) {
                int take = v[i - 1] + dp[i - 1][cap - w[i - 1]];
                int skip = dp[i - 1][cap];
                dp[i][cap] = (take > skip) ? take : skip;
            } else {
                dp[i][cap] = dp[i - 1][cap];
            }
        }
    }

    vector<int> selected;
    int k = W;
    for (int i = n; i >= 1 && k > 0; i--) {
        if (dp[i][k] != dp[i - 1][k]) {
            selected.push_back(i);
            k -= w[i - 1];
        }
    }
    reverse(selected.begin(), selected.end());

    cout << "MaxValue: " << dp[n][W] << endl;
    cout << "Selected:";
    if (selected.empty()) cout << " none";
    else {
        for (int i = 0; i < (int)selected.size(); i++) cout << " " << selected[i];
    }
    cout << endl;
    return 0;
}
`,testCases:[{id:"tc-22-1",tier:"basic",label:"Unit 3 slide example (W=5, 4 items -> 7, Items 1 2)",stdin:`4 5
2 3
3 4
4 5
5 6
`,expectedStdout:`MaxValue: 7
Selected: 1 2`},{id:"tc-22-2",tier:"edge",label:"All items exceed capacity -> none selected",stdin:`2 3
5 10
4 20
`,expectedStdout:`MaxValue: 0
Selected: none`},{id:"tc-22-3",tier:"stress",label:"Unit 3 Ex 1 (n=4, W=8 -> 8, Items 2 4)",stdin:`4 8
2 1
3 2
4 5
5 6
`,expectedStdout:`MaxValue: 8
Selected: 2 4`}],localSanitizerCommand:"g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app",bugTag:"uninitialized-var"},auditAi:{title:"Audit AI Code: Floyd-Warshall Loop Ordering & INF Overflow",context:"The AI put vertex loop `k` innermost and skipped the `INF` check when relaxing negative edges.",lines:["for (int i = 0; i < V; i++) {","    for (int j = 0; j < V; j++) {","        for (int k = 0; k < V; k++) {","            if (dist[i][k] + dist[k][j] < dist[i][j])","                dist[i][j] = dist[i][k] + dist[k][j];","        }","    }","}"],acceptedLines:[0,2,3],explanation:"Two critical bugs: (1) Intermediate vertex loop `k` MUST be the outermost loop so stage `k` can rely on complete `k-1` paths! (2) Line 4 adds `dist[i][k] + dist[k][j]` without checking `!= INF`, causing signed integer overflow!",fixSnippet:`for (int k = 0; k < V; k++)
    for (int i = 0; i < V; i++)
        for (int j = 0; j < V; j++)
            if (dist[i][k] != INF && dist[k][j] != INF && dist[i][k] + dist[k][j] < dist[i][j])
                dist[i][j] = dist[i][k] + dist[k][j];`,bugTag:"signed-overflow"},feynman:{question:"What two properties must hold to use Dynamic Programming, and how does DP compare against both Divide & Conquer and Greedy?",rubricKeywords:["Optimal Substructure","Overlapping","table","bottom-up","Greedy","Divide"],sampleChecklist:["DP requires Optimal Substructure and Overlapping Subproblems so each subproblem is computed once and stored in a table.","Divide & Conquer solves independent subproblems recursively top-down without sharing a table; Greedy locks one irreversible local choice without computing subproblem tables."]},drawers:{oaPatterns:["Space-Optimized 0/1 Knapsack shrinks the 2D table down to a 1D array `dp[W+1]` looping capacity `cap` BACKWARD from `W` down to `w[i]`.","Edit Distance (Levenshtein) extends the LCS grid with Insert / Delete / Replace transitions in O(mn)."],underTheHood:["Rolling-array DP keeps only 2 rows (or 1 backward row) in L1 cache instead of allocating multi-megabyte 2D tables."]}},{id:"ch-23",chapterNumber:23,trackId:6,title:"Backtracking, Branch & Bound, Randomization & P/NP",subtitle:"N-Queens, Subset Sum, LCBB Knapsack/TSP, Las Vegas/Monte Carlo, Rabin-Karp, Vertex Cover & NPC",mentalModel:"Backtracking is a maze explorer dropping breadcrumbs and backing up on dead ends; Branch & Bound brings a GPS bound estimate to prune bad branches before even entering them; and P vs NP divides what computers solve fast from what only verifies fast.",keyTakeaways:["Backtracking uses DFS on a State-Space Tree with a Feasibility check to find ALL/first valid solutions (N-Queens O(N!), Sum of Subsets O(2^N), Hamiltonian Circuit O(N!)).","Branch & Bound uses a Priority Queue / BFS with Bounding Functions (c_hat upper bound, u integer bound) to prune non-optimal branches on Optimization problems (LCBB 0/1 Knapsack, TSP).","Randomized Algorithms split into Las Vegas (ALWAYS correct, expected runtime e.g. Randomized QuickSort O(n log n)) and Monte Carlo (fixed deterministic runtime O(k), tiny error probability (1/2)^k).","Rabin-Karp matches string patterns via rolling hash t_{s+1} = (d(t_s - T[s+1]*h) + T[s+m+1]) mod q in O(n+m) average (verify characters on hash hits to discard Spurious Hits).","Complexity Classes: P (poly-time solvable) <= NP (poly-time verifiable); NP-Complete = NP intersect NP-Hard (e.g. SAT, Vertex Cover, Hamiltonian Cycle, 0/1 Knapsack). 2-Approx Vertex Cover picks edge (u,v) and adds BOTH."],conceptSteps:[{title:"1. Backtracking: N-Queens, Sum of Subsets & Hamiltonian Cycle",subtopics:["State-Space Tree DFS + Feasibility","N-Queens Diagonal |dr| == |dc|","N=1,2,3,4 Solutions & O(N!) Bound","Sum of Subsets Lookahead Pruning O(2^N)","Hamiltonian Circuit Closing Edge Check","Bitmask O(1) N-Queens Optimization"],analogy:"Think of Sudoku or a dark maze: place one valid step if `isSafe`, dive deeper recursively, and whenever every branch below hits a dead wall, undo your last placement (backtrack!) and try the next candidate.",explanation:"**Backtracking** systematically explores a **State-Space Tree** in **DFS** order, pruning invalid partial paths immediately with a **Feasibility Function** instead of generating all brute-force leaves (`O(N!)` or `O(2^N)` worst-case, much faster in practice; `O(N)` call-stack space). In **N-Queens**, place one queen per row `0..N-1`: column `col` is safe iff no earlier row `r < row` shares `board[r] == col` or a diagonal (`abs(r - row) == abs(board[r] - col)`). `N = 1` has `1` solution, `N = 2` and `N = 3` have `0`, and `N = 4` yields `(2, 4, 1, 3)` and `(3, 1, 4, 2)`. In **Sum of Subsets**, sort weights ascending and prune whenever `curSum + w[i] > target` OR `curSum + remainingSum < target` (impossible to reach `target` even taking everything left!). In **Hamiltonian Circuit**, extend path `x[0..k]` along edges to unvisited vertices and require an edge from `x[N - 1]` back to `x[0]` at depth `N`.",snippet:`bool isSafe(const vector<int>& board, int row, int col) {
    for (int r = 0; r < row; r++) {
        int c = board[r];
        if (c == col || abs(r - row) == abs(c - col)) return false;
    }
    return true;
}`,examples:[{label:"Normal Trace: 4-Queens Backtracking Finding All Valid Solutions",code:`#include <iostream>
#include <vector>
#include <cstdlib>
using namespace std;

bool ok(const vector<int>& b, int r, int c) {
    for (int i = 0; i < r; i++) if (b[i] == c || abs(i - r) == abs(b[i] - c)) return false;
    return true;
}
void solve(int r, int n, vector<int>& b, int& cnt) {
    if (r == n) { cnt++; return; }
    for (int c = 0; c < n; c++) if (ok(b, r, c)) { b[r] = c; solve(r + 1, n, b, cnt); }
}

int main() {
    vector<int> b(4, -1); int cnt = 0;
    solve(0, 4, b, cnt);
    cout << "4-Queens solutions: " << cnt << "\\n";
    return 0;
}`,expectedOutput:"4-Queens solutions: 2",whyItWorks:"Backtracking prunes attacked columns/diagonals early and discovers strictly the two symmetric 4-Queens boards (`2 4 1 3` and `3 1 4 2`)."},{label:"Edge / Trap Case: Sum of Subsets Bounding & N=2,3 Zero-Solution Check",code:`#include <iostream>
#include <vector>
using namespace std;

void subsetSum(const vector<int>& w, int idx, int cur, int rem, int M, int& hits) {
    if (cur == M) { hits++; return; }
    if (idx == (int)w.size() || cur > M || cur + rem < M) return; // dual pruning!
    subsetSum(w, idx + 1, cur + w[idx], rem - w[idx], M, hits);
    subsetSum(w, idx + 1, cur, rem - w[idx], M, hits);
}

int main() {
    vector<int> w = {5, 10, 12, 13, 15, 18}; int hits = 0, rem = 73;
    subsetSum(w, 0, 0, rem, 30, hits);
    cout << "Subsets summing to 30: " << hits << "\\n";
    return 0;
}`,expectedOutput:"Subsets summing to 30: 3",whyItWorks:"Checking `cur > M` and `cur + rem < M` cuts dead branches early and returns all `3` valid subsets (`5+10+15`, `5+12+13`, `12+18`)."},{label:"Interview Scenario: O(1) Bitmask N-Queens Conflict Check",code:`#include <iostream>
using namespace std;

int solveMask(int r, int n, int cols, int d1, int d2) {
    if (r == n) return 1;
    int avail = ((1 << n) - 1) & ~(cols | d1 | d2), total = 0;
    while (avail) {
        int bit = avail & -avail; // lowest set safe column bit
        avail -= bit;
        total += solveMask(r + 1, n, cols | bit, (d1 | bit) << 1, (d2 | bit) >> 1);
    }
    return total;
}

int main() {
    cout << "8-Queens bitmask count: " << solveMask(0, 8, 0, 0, 0) << "\\n";
    return 0;
}`,expectedOutput:"8-Queens bitmask count: 92",whyItWorks:"Bitmasks shift diagonals `(d1 | bit) << 1` and `(d2 | bit) >> 1` across rows, checking all conflicts in `O(1)` bitwise CPU instructions."}],symbolBreakdown:[{symbol:"abs(r - row) == abs(c - col)",meaning:"Diagonal attack test: two squares share a diagonal iff `|dr| == |dc|`"},{symbol:"Backtracking vs B&B",meaning:"Backtracking uses DFS + feasibility (all/valid solutions); B&B uses BFS/LC + bounding (optimization)"}],rememberHook:"Queen diagonal formula: `|row1 - row2| == |col1 - col2|`! And remember `N = 2` and `N = 3` Queens have `0` solutions.",checkQuestion:"Why can Sum of Subsets prune immediately when `cur + remaining < target`, and how does bitmasking reduce N-Queens `isSafe()` from `O(N)` to `O(1)`? Ready for Topic 2?"},{title:"2. Branch & Bound: Live/E/Dead Nodes, LCBB Knapsack & TSP",subtopics:["Live Node, E-Node & Dead Node","FIFO / LIFO / Least-Cost (LCBB) Search","Upper Bound c_hat vs Best Solution","0/1 Knapsack Fractional Bound Pruning","TSP Matrix Row/Column Reduction Bound","Strict Optimization Pruning Edge Cases"],analogy:"If your best vacation package found so far costs 500 dollars, and entering Road B already guarantees a minimum toll of 550 dollars even under the most optimistic estimate, kill (prune) Road B right at the gate without walking down it!",explanation:"**Branch & Bound (B&B)** solves **optimization** problems by maintaining a global best objective (`bestProfit` for max or `bestCost` for min) and pruning any subtree whose optimistic bound cannot beat it. In the state-space tree, a **Live Node** is generated and waiting in the frontier, the **E-Node** is currently expanding its children, and a **Dead Node** is either completely expanded or killed by the **Bounding Function**. Unlike pure DFS Backtracking, **Least-Cost Branch & Bound (LCBB)** uses a **Priority Queue** to expand the most promising Live Node first: for **0/1 Knapsack LCBB**, sort items descending by `v_i / w_i`, compute each node's fractional upper bound `bound(u) = u.profit + fractionalFill(W - u.weight)` (and integer lower bound `bestProfit`), and push child `v` ONLY if `v.weight <= W` and `v.bound > bestProfit`. For **Traveling Salesperson (TSP) B&B**, reduce every row and column of the cost matrix so each row/column has a `0`; the sum of subtracted constants gives a tight lower bound at each city transition `(i -> j)`, pruning whenever `bound >= bestTourCost`.",snippet:`// 0/1 Knapsack B&B Upper Bound (Fractional completion from current node u):
// bound(u) = u.profit + fractional fill of remaining capacity W - u.weight
// If (v.bound > maxProfit) Q.push(v);   // else KILL (prune) subtree!`,examples:[{label:"Normal Trace: LCBB 0/1 Knapsack With Priority Queue & Upper-Bound Pruning",code:`#include <iostream>
#include <queue>
#include <vector>
using namespace std;

struct Node { int lvl, prof, wt; double bnd; };
struct Cmp { bool operator()(const Node& a, const Node& b) const { return a.bnd < b.bnd; } };

double bound(int lvl, int prof, int wt, int n, int W, const int w[], const int v[]) {
    if (wt > W) return 0;
    double b = prof; int rem = W - wt;
    for (int i = lvl; i < n; i++) {
        if (w[i] <= rem) { rem -= w[i]; b += v[i]; }
        else { b += (double)v[i] * rem / w[i]; break; }
    }
    return b;
}

int main() {
    int n = 3, W = 50, w[] = {10, 20, 30}, v[] = {60, 100, 120}; // sorted by v/w!
    priority_queue<Node, vector<Node>, Cmp> pq;
    pq.push({0, 0, 0, bound(0, 0, 0, n, W, w, v)});
    int best = 0;
    while (!pq.empty()) {
        Node u = pq.top(); pq.pop();
        if (u.bnd <= best || u.lvl == n) continue;
        int i = u.lvl;
        if (u.wt + w[i] <= W) {
            best = max(best, u.prof + v[i]);
            double bIn = bound(i + 1, u.prof + v[i], u.wt + w[i], n, W, w, v);
            if (bIn > best) pq.push({i + 1, u.prof + v[i], u.wt + w[i], bIn});
        }
        double bOut = bound(i + 1, u.prof, u.wt, n, W, w, v);
        if (bOut > best) pq.push({i + 1, u.prof, u.wt, bOut});
    }
    cout << "LCBB Optimal 0/1 Profit=" << best << "\\n";
    return 0;
}`,expectedOutput:"LCBB Optimal 0/1 Profit=220",whyItWorks:"Sorting by `v/w` makes `bound()` a valid optimistic ceiling; skipping `10` (`bOut = 220`) explores `(20, 30)` to reach `best = 220` and prunes inferior branches."},{label:"Edge / Trap Case: Strict vs Non-Strict Pruning & Overweight Child Guard",code:`#include <iostream>
using namespace std;

int main() {
    int best = 100, childWeight = 12, W = 10;
    double childUpperBound = 100.0; // ties current best!
    bool pushChild = (childWeight <= W) && (childUpperBound > best);
    cout << "Push tied/overweight node? " << pushChild << "\\n";
    return 0;
}`,expectedOutput:"Push tied/overweight node? 0",whyItWorks:"An infeasible overweight node (`childWeight > W`) or a node whose optimistic upper bound only ties (`<= best`) can never beat `best` and must be pruned immediately."},{label:"Interview Scenario: TSP Matrix Row-Reduction Lower Bound Step",code:`#include <iostream>
using namespace std;

int main() {
    const int INF = 1e9;
    int cost[3][3] = {{INF, 10, 15}, {12, INF, 8}, {7, 9, INF}};
    int lowerBound = 0;
    for (int r = 0; r < 3; r++) {
        int mn = INF;
        for (int c = 0; c < 3; c++) if (cost[r][c] < mn) mn = cost[r][c];
        lowerBound += mn;
        for (int c = 0; c < 3; c++) if (cost[r][c] != INF) cost[r][c] -= mn;
    }
    cout << "Root Row-Reduced Lower Bound=" << lowerBound << "\\n";
    return 0;
}`,expectedOutput:"Root Row-Reduced Lower Bound=25",whyItWorks:"Every valid TSP tour must leave each of the 3 cities once, so subtracting each row minimum (`10 + 8 + 7 = 25`) proves no tour can cost less than `25`."}],symbolBreakdown:[{symbol:"E-node vs Live vs Dead",meaning:"E-node = currently expanding; Live = waiting in queue; Dead = pruned or finished"},{symbol:"Optimization Only",meaning:"Branch & Bound strictly targets optimization problems using cost/utility bounds"}],rememberHook:'Backtracking = DFS + Feasibility ("Can this still work?"). Branch & Bound = Priority Queue + Bounding ("Can this beat my best score?").',checkQuestion:"Why must items be sorted by `v / w` descending before computing the 0/1 Knapsack Branch & Bound upper bound, and when does a Live Node become Dead? Ready for Topic 3?"},{title:"3. Randomization (Las Vegas / Monte Carlo) & Rabin-Karp",subtopics:["Las Vegas vs Monte Carlo Algorithms","Randomized QuickSort O(n log n) Expected","Hiring Problem O(log n) Expected Hires","Rabin-Karp Rolling Hash Formula","C++ Negative Modulo Wrap (t < 0 -> t += q)","Spurious Hits vs Exact Verification"],analogy:"Las Vegas bets until it ALWAYS wins (runtime varies, answer never lies); Monte Carlo walks away after `k` rounds (runtime fixed, tiny chance of error). Rabin-Karp scans text by sliding a numeric hash window instead of comparing letters one by one!",explanation:"**Randomized Algorithms** break adversarial worst-case inputs into two families: **Las Vegas** algorithms ALWAYS produce the exact right answer while randomizing runtime — e.g., **Randomized QuickSort** picks a random pivot in `[l..r]` for `O(n log n)` expected time on ANY input, and the **Hiring Problem** (`O(n * c_i + m * c_h)`) drops average hires `m` from `n` down to `H_n = O(log n)` under random candidate order; **Monte Carlo** algorithms finish in deterministic `O(k)` time with a small bounded error probability (like `(1/2)^k` in randomized primality tests, shrinkable via independent trials). **Rabin-Karp String Matching** slides a length-`m` window across length-`n` text (`n >= m`) using polynomial rolling hash `h = d^(m - 1) mod q` and `t_{s + 1} = (d * (t_s - T[s] * h) + T[s + m]) mod q`. Whenever `p == t_s`, you MUST compare characters `T[s..s+m-1] == P` to discard **Spurious Hits** (hash collisions mod `q`). Average runtime is `O(n + m)`, while pathological all-colliding strings degrade to `O(n * m)`. Crucial C++ edge case: after subtracting `T[s] * h`, `t` can become negative, so ALWAYS run `if (t < 0) t += q;`!",snippet:`// Rabin-Karp Rolling Hash Slide (base d, prime q):
t = (d * (t - (int)T[s] * h) + (int)T[s + m]) % q;
if (t < 0) t += q;   // C++ % can return negative after subtraction! Always wrap!`,examples:[{label:"Normal Trace: Rabin-Karp Rolling Hash Matching & Spurious Hit Filter",code:`#include <iostream>
#include <string>
using namespace std;

int main() {
    string T = "31415926535", P = "26";
    int n = T.size(), m = P.size(), d = 10, q = 11, h = 10 % q, p = 0, t = 0;
    for (int i = 0; i < m; i++) { p = (d * p + (P[i]-'0')) % q; t = (d * t + (T[i]-'0')) % q; }
    int spurious = 0, exact = -1;
    for (int s = 0; s <= n - m; s++) {
        if (p == t) {
            if (T.compare(s, m, P) == 0) exact = s; else spurious++;
        }
        if (s < n - m) { t = (d * (t - (T[s]-'0') * h) + (T[s+m]-'0')) % q; if (t < 0) t += q; }
    }
    cout << "Exact index=" << exact << " Spurious hits=" << spurious << "\\n";
    return 0;
}`,expectedOutput:"Exact index=6 Spurious hits=3",whyItWorks:"Windows `15`, `59`, and `92` all hash to `4 mod 11` (`26 % 11 = 4`), so character verification rejects those `3` Spurious Hits and reports true match index `6`."},{label:"Edge / Trap Case: C++ Negative Modulo Wrap in Rolling Hash",code:`#include <iostream>
using namespace std;

int main() {
    int d = 256, q = 101, t = 10, outChar = 'z', h = 10, inChar = 'a';
    int raw = (d * (t - outChar * h) + inChar) % q;
    int fixed = raw; if (fixed < 0) fixed += q;
    cout << "raw=" << raw << " wrapped=" << fixed << "\\n";
    return 0;
}`,expectedOutput:"raw=-9 wrapped=92",whyItWorks:"Because C++ `%` keeps negative signs (`-9`), skipping `if (t < 0) t += q;` misses valid hash matches (`92 != -9`)."},{label:"Interview Scenario: Randomized QuickSort & Monte Carlo Error Scaling",code:`#include <iostream>
#include <cmath>
using namespace std;

int main() {
    // 10 independent Monte Carlo trials each with <= 1/2 error -> (1/2)^10 < 0.001
    double err10 = pow(0.5, 10);
    // Expected hires out of n = 1024 candidates in random order ~ ln(1024) + 0.577
    double expHires = log(1024.0) + 0.577;
    cout << "MC error(k=10)=" << err10 << " ExpHires(1024)=" << (int)expHires << "\\n";
    return 0;
}`,expectedOutput:"MC error(k=10)=0.000976562 ExpHires(1024)=7",whyItWorks:"Independent Monte Carlo repetitions shrink error exponentially `(1/2)^k`, while random arrival order shrinks `1024` worst-case hires down to `~7` (`O(log n)`)."}],symbolBreakdown:[{symbol:"Las Vegas vs Monte Carlo",meaning:"LV: always exact, expected time. MC: bounded time `O(k)`, error probability e.g. `(1/2)^k`"},{symbol:"Spurious Hit",meaning:"Window hash matches pattern hash `mod q`, yet characters differ -> verify loop catches it"}],rememberHook:"Remember `if (t < 0) t += q;` in C++ Rabin-Karp — subtraction inside `% q` goes negative unless re-wrapped!",checkQuestion:"Why does Rabin-Karp need an `O(m)` string comparison whenever `p == t`, and how do Las Vegas and Monte Carlo algorithms trade correctness vs runtime? Ready for Topic 4?"},{title:"4. Complexity Classes (P, NP, NP-Hard, NP-Complete) & Vertex Cover",subtopics:["Class P (Poly-Time Solvable)","Class NP (Poly-Time Verifiable)","Polynomial-Time Reduction (A <=_p B)","NP-Hard vs NP-Complete (SAT, VC, HamCycle)","2-Approximation Vertex Cover Algorithm","Why Adding Both Endpoints Gives <= 2 * OPT"],analogy:"Solving a giant jigsaw puzzle might take forever (`NP`), yet checking whether a finished puzzle matches the box picture takes 2 seconds (polynomial verifier). **NP-Complete** is the master skeleton key: solve ONE fast and every `NP` problem unlocks (`P = NP`)!",explanation:'**Class P** holds decision problems solvable in deterministic polynomial time `O(n^k)` (Binary Search, Merge Sort, MST, Dijkstra). **Class NP** holds decision problems whose proposed solution ("certificate") can be **verified** in polynomial time — every `P` problem sits in `NP` (`P <= NP`) because you can ignore the certificate and re-solve it fast. A problem `B` is **NP-Hard** if every problem `A` in `NP` reduces to `B` in polynomial time (`A <=_p B`, meaning `B` is at least as hard as all of `NP`, even if `B` is not in `NP` itself!). **NP-Complete (NPC)** = `NP intersect NP-Hard`: the hardest decision problems inside `NP`, including **SAT (Boolean Satisfiability)**, **Vertex Cover**, **Hamiltonian Cycle**, and **0/1 Knapsack (Decision)**. Because no poly-time exact solver is known for NPC, **Approximation Algorithms** guarantee bounded quality in polynomial time: **`Approx-Vertex-Cover`** picks any uncovered edge `(u, v)`, adds **BOTH** `u` and `v` to cover `C`, and discards all edges touching `u` or `v` (`O(V + E)`). Why does `|C| <= 2 * |C*|` hold on EVERY graph? The picked edges share no endpoints (a matching `M`), so any optimal cover `C*` must include at least `1` vertex per edge (`|C*| >= |M|`), while `C` adds `2` vertices per edge (`|C| = 2 * |M| <= 2 * |C*|`)!',snippet:`// 2-Approximation Vertex Cover:
// Pick uncovered edge (u, v) -> add BOTH u and v to C -> remove edges touching u or v.
// Why 2x bound? Any optimal cover MUST pick at least 1 of {u, v} for every matched edge!`,examples:[{label:"Normal Trace: 2-Approximation Vertex Cover in O(V + E)",code:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    int V = 4;
    vector<pair<int,int> > edges = {{0,1}, {1,2}, {2,3}, {1,3}};
    vector<bool> inCover(V, false);
    for (auto [u, v] : edges) {
        if (!inCover[u] && !inCover[v]) { inCover[u] = true; inCover[v] = true; }
    }
    cout << "Cover vertices:";
    for (int i = 0; i < V; i++) if (inCover[i]) cout << " " << i;
    return 0;
}`,expectedOutput:"Cover vertices: 0 1 2 3",whyItWorks:"Edge `(0,1)` adds `{0,1}` covering `(1,2)` and `(1,3)`, then `(2,3)` adds `{2,3}`: size `4 <= 2 * OPT` (`OPT = 2`, vertices `{1, 3}` or `{1, 2}` plus `3`)."},{label:"Edge / Trap Case: Why Greedy Highest-Degree Fails 2-Approx vs Edge-Pair",code:`#include <iostream>
using namespace std;

int main() {
    // Polynomial verifier for Hamiltonian Cycle certificate in O(V) time:
    int V = 4, path[] = {0, 1, 2, 3};
    int adj[4][4] = {{0,1,0,1}, {1,0,1,0}, {0,1,0,1}, {1,0,1,0}};
    bool valid = true, seen[4] = {false};
    for (int i = 0; i < V; i++) {
        if (seen[path[i]] || !adj[path[i]][path[(i + 1) % V]]) valid = false;
        seen[path[i]] = true;
    }
    cout << "Certificate verified in O(V): " << valid << "\\n";
    return 0;
}`,expectedOutput:"Certificate verified in O(V): 1",whyItWorks:"Even though **finding** a Hamiltonian Cycle is NP-Complete, **verifying** a candidate cycle takes `O(V)` linear time, placing Hamiltonian Cycle inside `NP`."},{label:"Interview Scenario: 3-SAT Certificate Verification & Reduction Direction",code:`#include <iostream>
using namespace std;

int main() {
    // Clause 1: (x1 OR !x2 OR x3), Clause 2: (!x1 OR x2 OR x3)
    bool x1 = true, x2 = false, x3 = false;
    bool c1 = x1 || !x2 || x3;
    bool c2 = !x1 || x2 || x3;
    cout << "3-SAT satisfied? " << (c1 && c2) << "\\n";
    return 0;
}`,expectedOutput:"3-SAT satisfied? 0",whyItWorks:"Evaluating any assignment takes `O(clauses)` (showing `3-SAT` is in `NP`), while proving `B` is NP-Hard reduces a KNOWN NPC problem `A` into `B` (`A <=_p B`), never backwards!"}],symbolBreakdown:[{symbol:"NPC = NP ∩ NP-Hard",meaning:"Hardest problems in `NP`; solving one in poly-time proves `P = NP`"},{symbol:"SAT / VC / HamCycle",meaning:"Classic NP-Complete decision problems reducible to one another in polynomial time"},{symbol:"|C| <= 2 * |C*|",meaning:"Guaranteed approximation ratio of `Approx-Vertex-Cover` via disjoint edge matching"}],rememberHook:"P = Solve Fast; NP = Verify Fast; NPC = Hardest in NP (SAT, Vertex Cover, Ham-Cycle). Vertex Cover approx adds BOTH endpoints for a `2x` guarantee!",checkQuestion:"Which direction does a polynomial reduction go to prove problem `B` is NP-Hard (`A <=_p B` or `B <=_p A`), and why does adding both endpoints of uncovered edges guarantee `|C| <= 2 * |C*|`? Ready for the memory hooks and challenge?"}],memoryHooks:[{question:"In Rabin-Karp (`Text = 31415926535, Pattern = 26, Q = 11`), what is a Spurious Hit?",answer:"A window like `15`, `59`, or `92` whose `mod 11` hash equals `26 mod 11 = 4`, yet its actual digits are not `26`!"},{question:"Why are `N = 2` and `N = 3` impossible in N-Queens?",answer:"On 2x2 or 3x3 boards, placing queens without sharing rows, columns, or diagonals leaves too few safe squares for all N queens."},{question:"State the 1-line difference between Las Vegas and Monte Carlo randomized algorithms.",answer:"Las Vegas always produces the right answer (random runtime); Monte Carlo finishes in deterministic time (small chance of wrong answer)."}],predictBeforeRun:{prompt:"Suppose `Approx-Vertex-Cover` runs on a single edge `1 -- 2` (`|C*| = 1`). Why does the algorithm output `{1, 2}` of size `2` instead of picking just `1`?",brokenCode:"// Suppose we greedily add BOTH endpoints u and v of uncovered edge (u, v):",fixedCode:"// Adding BOTH endpoints guarantees at most 2 * |C*| on ANY graph, because optimal C* needs >= 1 endpoint per chosen disjoint edge.",options:["It makes a mistake and fails to cover the graph","Picking both endpoints guarantees covering the edge without solving NP-Hard choices, keeping size <= 2 * OPT across all graphs","Adding only u always produces optimal vertex cover on general graphs","Complexity becomes O(2^V)"],correctIndex:1,explanation:"Choosing an arbitrary edge's endpoints picks a disjoint matching of edges; even the optimal cover `C*` had to pick at least 1 vertex from every matched pair, so adding both (`2` per pair) can never exceed `2 * |C*|` while running in polynomial `O(V + E)` time!"},visualizerSteps:[{step:1,line:1,caption:"4-Queens Backtracking places Q1 at `(row=1, col=1)`: Row 2 dead-ends at `(2,3)` and `(2,4)` -> backtracks all the way to Row 1!",codeExcerpt:"board[0] = 0 -> dead end at row 2; backtrack board[0] = 1;",cells:[{id:"q1",name:"Q1 (dead)",type:"pos",value:"row 1, col 1 -> backtrack",address:"0xA000",region:"ub",note:"No safe row 3/4 completion"},{id:"q1ok",name:"Q1 (ok)",type:"pos",value:"row 1, col 2",address:"0xA004",region:"stack",note:"Next column shift"}]},{step:2,line:2,caption:"First 4-Queens solution discovered: `(2, 4, 1, 3)` — and second symmetrical solution `(3, 1, 4, 2)`!",codeExcerpt:"Solution 1: [2, 4, 1, 3] | Solution 2: [3, 1, 4, 2]",cells:[{id:"s1",name:"sol 1",type:"int[4]",value:"[2, 4, 1, 3]",address:"0xA020",region:"heap",note:"Zero row/col/diag conflicts"},{id:"s2",name:"sol 2",type:"int[4]",value:"[3, 1, 4, 2]",address:"0xA030",region:"heap"}]}],parsons:{prompt:"Order the recursive N-Queens Backtracking solver lines (trying `col = 0 .. N - 1` at `row`):",lines:["if (row == n) { count++; return; }","for (int col = 0; col < n; col++) {","    if (isSafe(board, row, col)) {","        board[row] = col;","        solve(board, row + 1, n, count);","    }","}"],correctOrder:[0,1,2,3,4,5,6],hint:"Check base case row == n first, then iterate columns 0..n-1, test isSafe, assign board[row] = col, and recurse row + 1."},challenge:{title:"Backtracking Lab: N-Queens Solver (Count & First Placement)",prompt:"Read one integer `n` (`1 <= n <= 10`). Use **Backtracking** to explore all valid N-Queens placements (row `0 .. n-1`, column `0 .. n-1` in lexicographical order) such that no two queens share the same column or diagonal. Print:\nLine 1: `Count: <totalSolutions>`\nLine 2: `First:` followed by space-separated **1-indexed** column positions of the lexicographically first solution (e.g. `First: 2 4 1 3` for `n=4`), or `First: none` if `Count` is `0` (`n=2` or `n=3`).",starterFiles:{"main.cpp":`#include <iostream>
#include <vector>
#include <cstdlib>
using namespace std;

bool isSafe(const vector<int>& board, int row, int col) {
    // TODO: Check column conflict and |r - row| == |c - col| diagonal conflict
    return false;
}

void backtrack(int row, int n, vector<int>& board, int& solCount, vector<int>& firstSol) {
    // TODO: Base case row == n, else try col = 0 .. n - 1
}

int main() {
    int n;
    if (!(cin >> n)) return 0;

    vector<int> board(n, -1);
    vector<int> firstSol;
    int solCount = 0;

    backtrack(0, n, board, solCount, firstSol);

    cout << "Count: " << solCount << endl;
    cout << "First:";
    if (firstSol.empty()) cout << " none";
    else {
        for (int i = 0; i < n; i++) cout << " " << (firstSol[i] + 1);
    }
    cout << endl;
    return 0;
}
`},solutionCode:`#include <iostream>
#include <vector>
#include <cstdlib>
using namespace std;

bool isSafe(const vector<int>& board, int row, int col) {
    for (int r = 0; r < row; r++) {
        int c = board[r];
        if (c == col || abs(r - row) == abs(c - col)) return false;
    }
    return true;
}

void backtrack(int row, int n, vector<int>& board, int& solCount, vector<int>& firstSol) {
    if (row == n) {
        solCount++;
        if (solCount == 1) firstSol = board;
        return;
    }
    for (int col = 0; col < n; col++) {
        if (isSafe(board, row, col)) {
            board[row] = col;
            backtrack(row + 1, n, board, solCount, firstSol);
            board[row] = -1;
        }
    }
}

int main() {
    int n;
    if (!(cin >> n)) return 0;

    vector<int> board(n, -1);
    vector<int> firstSol;
    int solCount = 0;

    backtrack(0, n, board, solCount, firstSol);

    cout << "Count: " << solCount << endl;
    cout << "First:";
    if (firstSol.empty()) cout << " none";
    else {
        for (int i = 0; i < n; i++) cout << " " << (firstSol[i] + 1);
    }
    cout << endl;
    return 0;
}
`,testCases:[{id:"tc-23-1",tier:"basic",label:"Classic 4-Queens -> Count 2, First 2 4 1 3",stdin:`4
`,expectedStdout:`Count: 2
First: 2 4 1 3`},{id:"tc-23-2",tier:"edge",label:"Impossible 3-Queens -> Count 0, First none",stdin:`3
`,expectedStdout:`Count: 0
First: none`},{id:"tc-23-3",tier:"stress",label:"8-Queens -> 92 solutions, lexicographically first",stdin:`8
`,expectedStdout:`Count: 92
First: 1 5 8 6 3 7 2 4`}],localSanitizerCommand:"g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app",bugTag:"signed-overflow"},auditAi:{title:"Audit AI Code: Rabin-Karp Negative Modulo & Spurious Hit Bug",context:"The AI rolled the Rabin-Karp hash without wrapping negative remainders and accepted hash equality without checking characters!",lines:["for (int s = 0; s <= n - m; s++) {","    if (p == t) {",'        cout << "Match at " << s << endl;',"    }","    if (s < n - m) {","        t = (d * (t - T[s] * h) + T[s + m]) % q;","    }","}"],acceptedLines:[1,5],explanation:'Two bugs: (1) Line 2 prints `"Match"` on hash equality `p == t` WITHOUT verifying `T[s..s+m-1] == P[0..m-1]`, mistaking Spurious Hits for true matches! (2) Line 6 forgets `if (t < 0) t += q;` after C++ `%` on a negative subtraction.',fixSnippet:`if (p == t && T.compare(s, m, P) == 0) cout << "Match at " << s << endl;
if (s < n - m) {
    t = (d * (t - T[s] * h) + T[s + m]) % q;
    if (t < 0) t += q;
}`,bugTag:"signed-overflow"},feynman:{question:"Distinguish Backtracking from Branch & Bound, contrast Las Vegas vs Monte Carlo algorithms, and explain P, NP, NP-Hard, and NP-Complete in plain English.",rubricKeywords:["DFS","bounding","Las Vegas","Monte Carlo","verify","NP-Complete"],sampleChecklist:["Backtracking searches DFS with feasibility checks (all solutions); Branch & Bound searches optimization trees with bounding functions in a priority queue to prune suboptimal subtrees.","Las Vegas is always right with expected runtime; Monte Carlo finishes in deterministic time with small error probability.","P solves in polynomial time; NP verifies certificates in polynomial time; NP-Complete sits in both NP and NP-Hard (SAT, Vertex Cover, Hamiltonian Cycle)."]},drawers:{oaPatterns:["Bitmasking diagonals (`cols`, `diag1`, `diag2`) cuts N-Queens `isSafe()` from O(N) down to O(1) per cell!","KMP uses an O(m) LPS prefix table to guarantee strict O(n+m) worst-case string search without Rabin-Karp spurious collisions."],underTheHood:["Production SAT solvers (CDCL) combine Backtracking with conflict-driven clause learning and unit propagation to solve millions of Boolean variables despite worst-case NP-Completeness."]}}],o=[{id:"ch-41",chapterNumber:13,trackId:11,language:"python",title:"Data Science Lifecycle, NumPy Linear Algebra & Random Sampling",subtitle:"6-step DS process, 4 Vs of Big Data, strides/stack/split/where & np.linalg / np.random",mentalModel:"Think of NumPy arrays as super-powered memory grids: slicing creates a zero-copy camera lens over the same RAM (`strides`), `np.linalg` solves whole systems of linear equations in one C-accelerated call, and `np.where` acts as a vectorized `if/else` across millions of cells at once.",keyTakeaways:["The 6-step Data Science workflow runs sequentially (with feedback loops): Set Goal -> Retrieve Data -> Data Preparation (Cleansing/Integrating/Transforming) -> Data Exploration (EDA) -> Data Modeling -> Presentation & Automation.","Big Data is characterized by the **4 Vs**: **Volume** (terabytes+), **Velocity** (real-time streams), **Variety** (structured/text/video), and **Veracity** (noise/accuracy).","`ndarray` performance comes from `strides` (byte jumps to next row/col) and zero-copy views (`base`), while `concatenate`, `vstack`/`hstack`, `split`/`hsplit`/`vsplit`, `where`, and `sort` reshape data cleanly.","`np.linalg` handles matrix algebra (`matrix_rank`, `trace`, `det`, `inv`, `solve`, `eig`) and `np.random` samples distributions (`choice`, `normal`, `binomial`, `poisson`, `uniform`)."],conceptSteps:[{title:"1. The 6-Step Data Science Process & 4 Vs of Big Data",subtopics:["Research Goal & Project Charter","Data Retrieval (Internal & External)","Data Preparation (Clean, Join, Transform)","Exploratory Data Analysis (EDA)","Modeling & Presentation / Automation","4 Vs: Volume, Velocity, Variety, Veracity"],analogy:"Cooking without preparing ingredients ruins the dish — in Data Science, **Data Preparation** consumes around 80% of real engineering time before Modeling even begins!",explanation:"Every end-to-end data project follows six structured stages with feedback loops. First, you define the **Research Goal & Project Charter** so you know what business question you are answering. Next, you **Retrieve Data** from internal databases or external APIs, then enter **Data Preparation** where you fix missing values, tame outliers, deduplicate rows, join schemas, and normalize units. After that, **Exploratory Data Analysis (EDA)** uncovers patterns via charts and summary statistics before **Data Modeling** trains and evaluates predictive models. Finally, **Presentation & Automation** delivers dashboards or production pipelines. At web scale, datasets are described by the **4 Vs**: **Volume** (terabytes or petabytes), **Velocity** (streaming real-time events), **Variety** (tables, text, images, video), and **Veracity** (noise, missing fields, and trustworthiness).",snippet:`stages = [
    "Research Goal", "Data Retrieval",
    "Data Preparation (Clean/Join/Transform)",
    "EDA", "Modeling", "Present & Automate"
]
print("Most time-intensive:", stages[2])`,examples:[{label:"Normal: Tracking 6-Stage Pipeline Progress",code:`stages = ["Goal", "Retrieve", "Prepare", "EDA", "Model", "Present"]
hours = {"Goal": 2, "Retrieve": 4, "Prepare": 24, "EDA": 5, "Model": 4, "Present": 1}
prep_share = round(hours["Prepare"] / sum(hours.values()) * 100, 1)
print("Stages:", len(stages), "| Prep %:", prep_share)`,expectedOutput:"Stages: 6 | Prep %: 60.0",whyItWorks:"Summing stage hours shows how Data Preparation dominates project effort compared to model fitting."},{label:"Edge/Trap: Skipping Preparation Corrupts Averages",code:`raw_ages = [22, 25, -999, 28, None]
clean_ages = [a for a in raw_ages if a is not None and 0 < a < 120]
print("Raw mean:", round(sum(x for x in raw_ages if x is not None) / 4, 1))
print("Clean mean:", round(sum(clean_ages) / len(clean_ages), 1))`,expectedOutput:`Raw mean: -231.0
Clean mean: 25.0`,whyItWorks:"Sentinel error codes like `-999` and `None` wreck downstream stats unless Data Preparation filters or imputes them first."},{label:"Real Mini-Scenario: Classifying Workload by the 4 Vs",code:`stream = {"size_tb": 12, "events_per_sec": 5000, "formats": ["json", "img"], "null_rate": 0.18}
profile = {
    "Volume": f"{stream['size_tb']}TB",
    "Velocity": f"{stream['events_per_sec']}/s",
    "Variety": len(stream["formats"]),
    "Veracity_loss": f"{int(stream['null_rate'] * 100)}%",
}
print(profile)`,expectedOutput:"{'Volume': '12TB', 'Velocity': '5000/s', 'Variety': 2, 'Veracity_loss': '18%'}",whyItWorks:"Mapping real telemetry metrics directly onto Volume, Velocity, Variety, and Veracity helps size storage and cleaning pipelines."}],symbolBreakdown:[{symbol:"Data Preparation",meaning:"Cleansing, outlier handling, merging & transforming raw fields (~80% of effort)"},{symbol:"4 Vs",meaning:"Volume (size), Velocity (speed), Variety (formats), Veracity (noise/trust)"},{symbol:"EDA",meaning:"Graphical & statistical exploration before fitting any ML model"}],rememberHook:"Goal -> Retrieve -> Prepare (80% effort!) -> EDA -> Model -> Present; scale = 4 Vs.",checkQuestion:"Can you name all 6 Data Science lifecycle stages and explain what each of the 4 Vs measures? Ready for Topic 2?"},{title:"2. NumPy Internals: strides, nbytes, Transpose (.T), Stack & Split",subtopics:["ndarray shape, dtype & nbytes","Zero-Copy Views & strides","Transpose (.T) via Stride Swap","np.concatenate, np.vstack & np.hstack","np.split vs np.array_split","Vectorized np.where(cond, x, y)"],analogy:"`arr.T` does not physically rearrange RAM — it just swaps the `strides` tuple (row-step vs column-step) instantaneously like rotating a camera lens!",explanation:"A NumPy `ndarray` stores a contiguous buffer in memory and tracks `shape` (dimensions), `dtype` (element type), `nbytes` (`size * itemsize`), and `strides` (how many bytes to jump to reach the next element along each axis). Because slicing and `.T` (transpose) only adjust `strides` and offsets, they create **zero-copy views** (`view.base is original`), meaning modifying a view modifies the original array! To combine arrays, use `np.concatenate((a, b), axis=0/1)` or shortcuts `np.vstack` (stack rows vertically) and `np.hstack` (stack columns horizontally). To divide arrays, `np.split` requires exact equal parts and raises `ValueError` otherwise, whereas `np.array_split` handles uneven sizes gracefully. Finally, `np.where(cond, x, y)` applies fast vectorized `if/else` across entire arrays without Python loops.",snippet:`import numpy as np

a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6]])
stacked = np.vstack((a, b))          # 3x2 vertical stack
parts = np.array_split(stacked, 2)   # Uneven split OK!
flagged = np.where(a > 2, 1, 0)      # Vectorized if/else
print(stacked.shape, a.nbytes, flagged.tolist())`,examples:[{label:"Normal: vstack, hstack & Vectorized np.where",code:`import numpy as np

top = np.array([[10, 20], [30, 40]])
row = np.array([[50, 60]])
vert = np.vstack((top, row))
labels = np.where(vert >= 35, "HIGH", "LOW")
print("Shape:", vert.shape, "| Labels row 2:", labels[2].tolist())`,expectedOutput:"Shape: (3, 2) | Labels row 2: ['HIGH', 'HIGH']",whyItWorks:"`vstack` appends `row` along axis 0 to give `(3, 2)`, and `np.where` evaluates every cell in C speed without a `for` loop."},{label:"Edge/Trap: np.split Fails Unevenly & .T Shares Memory",code:`import numpy as np

arr = np.array([[1, 2, 3], [4, 5, 6]])
t_view = arr.T
t_view[0, 1] = 99   # Mutates arr[1, 0]!
chunks = np.array_split(np.arange(5), 2)
print("Original arr[1,0]:", arr[1, 0], "| Uneven sizes:", [len(c) for c in chunks])`,expectedOutput:"Original arr[1,0]: 99 | Uneven sizes: [3, 2]",whyItWorks:"`.T` returns a zero-copy view sharing RAM (`t_view.base is arr`), and `array_split` splits 5 items into `[3, 2]` where `np.split` would raise `ValueError`."},{label:"Real Mini-Scenario: Batching Sensor Readings & Clamping Spikes",code:`import numpy as np

readings = np.array([18.5, 22.0, 999.0, 21.0, 19.5])
cleaned = np.where(readings > 100.0, np.nan, readings)
batches = np.array_split(cleaned, 2)
print("Batch counts:", [len(b) for b in batches], "| NaNs:", int(np.isnan(cleaned).sum()))`,expectedOutput:"Batch counts: [3, 2] | NaNs: 1",whyItWorks:"`np.where` masks out the `999.0` sensor spike as `NaN` in one pass, and `array_split` safely chunks odd-length telemetry."}],symbolBreakdown:[{symbol:"a.strides",meaning:"Bytes stepped per dimension (enables zero-copy views & instant .T)"},{symbol:"np.vstack / np.hstack",meaning:"Stack arrays vertically (axis 0 rows) or horizontally (axis 1 columns)"},{symbol:"np.array_split(a, k)",meaning:"Splits into k chunks without crashing on uneven lengths"},{symbol:"np.where(c, T, F)",meaning:"Element-wise vectorized ternary selection"}],rememberHook:"`.T` is a zero-copy stride swap (mutations affect original!); `np.split` fails on uneven sizes while `np.array_split` never fails!",checkQuestion:"Why does mutating `arr.T` change `arr` too, and when should you pick `np.array_split` over `np.split`? Ready for Topic 3?"},{title:"3. NumPy Linear Algebra: np.linalg (det, inv, solve, rank & eig)",subtopics:["np.trace & matrix_rank","Determinant (det) & Singular Matrix Trap","inv(A) vs np.linalg.solve(A, b)","np.linalg.matrix_power(A, k)","Eigenvalues & Eigenvectors (np.linalg.eig)"],analogy:"Never invert a matrix with `inv(A) @ b` just to solve `Ax = b` when `np.linalg.solve(A, b)` is faster and much more numerically accurate!",explanation:"Linear algebra drives regression, PCA, and neural networks. Use `np.trace(A)` to sum the main diagonal and `np.linalg.matrix_rank(A)` to count linearly independent rows or columns. `np.linalg.det(A)` computes the determinant, which checks invertibility: if `det == 0` (or near `1e-12`), the matrix is **Singular** and cannot be inverted! When invertible, `np.linalg.inv(A)` computes `A^(-1)`, `np.linalg.matrix_power(A, k)` raises `A` to the `k`-th matrix power (`A @ A @ ...`, NOT element-wise `A ** k`!), `np.linalg.solve(A, b)` solves `Ax = b` directly via LU factorization, and `np.linalg.eig(A)` returns `(eigenvalues, eigenvectors)`.",snippet:`import numpy as np

A = np.array([[2.0, 1.0], [1.0, 3.0]])
b = np.array([5.0, 10.0])

print("Rank:", np.linalg.matrix_rank(A))  # 2
print("Det:", round(np.linalg.det(A), 2))# 5.0
x = np.linalg.solve(A, b)                # [1., 3.]
vals, vecs = np.linalg.eig(A)
print("Solve:", x, "Eigenvals:", np.round(vals, 2))`,examples:[{label:"Normal: Solving Ax = b, Rank, Power & Eigenvalues",code:`import numpy as np

A = np.array([[2.0, 1.0], [1.0, 3.0]])
b = np.array([5.0, 10.0])
x = np.linalg.solve(A, b)
A2 = np.linalg.matrix_power(A, 2)
print("x:", x.tolist(), "| trace(A):", np.trace(A), "| A2[0,0]:", A2[0, 0])`,expectedOutput:"x: [1.0, 3.0] | trace(A): 5.0 | A2[0,0]: 5.0",whyItWorks:"`solve(A, b)` finds `x = [1, 3]` directly (`2*1 + 1*3 = 5`, `1*1 + 3*3 = 10`), and `matrix_power(A, 2)` computes `A @ A` rather than element-wise `A ** 2`."},{label:"Edge/Trap: Singular Matrix (det == 0) Raises LinAlgError",code:`import numpy as np

S = np.array([[1.0, 2.0], [2.0, 4.0]])   # Row 2 is 2 * Row 1!
print("Rank:", np.linalg.matrix_rank(S), "| Det:", round(float(np.linalg.det(S)), 6))
try:
    np.linalg.inv(S)
except np.linalg.LinAlgError as err:
    print("Caught:", err)`,expectedOutput:`Rank: 1 | Det: 0.0
Caught: Singular matrix`,whyItWorks:"Because row 2 is a scalar multiple of row 1, rank drops to 1 and `det == 0`, so `inv(S)` throws `LinAlgError`."},{label:"Real Mini-Scenario: Solving Pricing Mix from Two Receipts",code:`import numpy as np

# Receipt 1: 3 coffees + 2 muffins = 230
# Receipt 2: 1 coffee  + 4 muffins = 210
coeffs = np.array([[3.0, 2.0], [1.0, 4.0]])
totals = np.array([230.0, 210.0])
coffee, muffin = np.linalg.solve(coeffs, totals)
print(f"Coffee={coffee:.0f}, Muffin={muffin:.0f}")`,expectedOutput:"Coffee=50, Muffin=40",whyItWorks:"Encoding linear constraints into matrix `coeffs` and vector `totals` lets `np.linalg.solve` recover exact unit prices in one call."}],symbolBreakdown:[{symbol:"np.linalg.det(A)",meaning:"Determinant — near 0 means singular / non-invertible matrix"},{symbol:"np.linalg.solve(A, b)",meaning:"Solves linear system Ax = b accurately without explicit inv()"},{symbol:"matrix_power(A, k)",meaning:"True matrix multiplication `A @ A ...` `k` times (unlike element-wise `A ** k`)"},{symbol:"np.linalg.eig(A)",meaning:"Returns eigenvalues and unit eigenvectors"}],rememberHook:"If `abs(det(A)) < 1e-9`, the matrix is Singular (`rank < n`) and has no `inv()` or unique `solve()`!",checkQuestion:"Why is `np.linalg.solve(A, b)` preferred over `np.linalg.inv(A) @ b`, and how does `matrix_power(A, 2)` differ from `A ** 2`? Ready for Topic 4?"},{title:"4. Probability Distributions with np.random (Generator API)",subtopics:["default_rng(seed) Reproducibility","uniform & normal (Gaussian Bell Curve)","binomial (Successes in n Trials)","poisson (Event Rate) & exponential (Wait Time)","choice(arr, size, replace=False)"],analogy:"Simulating dice (`choice`), coin-flip streaks (`binomial`), or natural heights (`normal`) in one line lets you run Monte Carlo experiments cleanly.",explanation:"Modern NumPy recommends creating an isolated generator via `rng = np.random.default_rng(seed)` so your experiments stay reproducible without mutating global random state. Key continuous distributions include `rng.uniform(low, high, size)` (flat range), `rng.normal(loc, scale, size)` (Gaussian bell curve with mean `loc` and standard deviation `scale`), and `rng.exponential(scale, size)` (inter-arrival wait times). Key discrete distributions include `rng.binomial(n, p, size)` (number of successes in `n` independent trials), `rng.poisson(lam, size)` (rare event arrivals per window), and `rng.choice(arr, size, replace=False)` (sampling without replacement, like shuffling unique winners).",snippet:`import numpy as np

rng = np.random.default_rng(42)
heights = rng.normal(loc=170.0, scale=6.0, size=4)
flips = rng.binomial(n=10, p=0.5, size=3)
sample = rng.choice(["A", "B", "C", "D"], size=2, replace=False)
print(np.round(heights, 1), flips, sample)`,examples:[{label:"Normal: Reproducible Gaussian & Poisson Sampling",code:`import numpy as np

r1 = np.random.default_rng(7)
r2 = np.random.default_rng(7)
print("Same seed match:", np.array_equal(r1.normal(0, 1, 3), r2.normal(0, 1, 3)))
print("Poisson sample len:", len(r1.poisson(lam=4.0, size=5)))`,expectedOutput:`Same seed match: True
Poisson sample len: 5`,whyItWorks:"Two `default_rng(7)` generators initialized with the same seed produce the exact same sequence of random draws."},{label:"Edge/Trap: choice(..., replace=False) Exceeding Pool Size",code:`import numpy as np

rng = np.random.default_rng(1)
pool = ["A", "B", "C"]
try:
    rng.choice(pool, size=5, replace=False)
except ValueError as err:
    safe_pick = rng.choice(pool, size=min(5, len(pool)), replace=False)
    print("Caught ->", err, "| Safe len:", len(safe_pick))`,expectedOutput:"Caught -> Cannot take a larger sample than population when replace is False | Safe len: 3",whyItWorks:"Without replacement (`replace=False`), you cannot draw more unique items than exist in `pool`; clamping `size` to `len(pool)` prevents crashes."},{label:"Real Mini-Scenario: Monte Carlo A/B Conversion Estimate",code:`import numpy as np

rng = np.random.default_rng(42)
# 1000 daily sessions, 5% conversion rate, simulated over 365 days
daily_conversions = rng.binomial(n=1000, p=0.05, size=365)
print("Expected ~50/day -> Avg:", round(float(daily_conversions.mean()), 1))`,expectedOutput:"Expected ~50/day -> Avg: 50.1",whyItWorks:"`rng.binomial(n=1000, p=0.05, size=365)` models a full year of daily signups around mean `n * p = 50`."}],symbolBreakdown:[{symbol:"default_rng(seed)",meaning:"Modern reproducible NumPy random number generator"},{symbol:"normal(loc, scale)",meaning:"Gaussian distribution with mean=loc and std=scale"},{symbol:"binomial(n, p) / poisson(lam)",meaning:"Discrete success count in n trials / arrival rate per interval"},{symbol:"choice(..., replace=False)",meaning:"Unique random draw without duplicate picks"}],rememberHook:"Always pass a fixed seed (`default_rng(42)`) for reproducibility, and clamp `size <= len(pool)` when `replace=False`!",checkQuestion:"Why is `default_rng(seed)` preferred over legacy `np.random.seed()`, and when does `choice(..., replace=False)` raise `ValueError`? Ready for Memory Trace & Lab 41?"}],memoryHooks:[{question:"What are the 4 Vs of Big Data?",answer:"Volume, Velocity, Variety, Veracity."},{question:"What happens if `np.linalg.det(A) == 0` and you call `np.linalg.inv(A)`?",answer:"`LinAlgError: Singular matrix` — rows are linearly dependent so rank < n."},{question:"Why prefer `np.split` vs `np.array_split`?",answer:"`split` fails if array length is not evenly divisible; `array_split` distributes remainder cleanly."}],predictBeforeRun:{prompt:"What does `np.where(np.array([2, -5, 8, 0]) > 0, 1, -1)` produce?",brokenCode:`import numpy as np
arr = np.array([2, -5, 8, 0])
print(np.where(arr > 0, 1, -1).tolist())`,fixedCode:"np.where returns 1 wherever condition is True and -1 otherwise.",options:["[1, 0, 1, 0]","[1, -1, 1, -1]","[True, False, True, False]","TypeError"],correctIndex:1,explanation:"`2 > 0` and `8 > 0` become `1`, while `-5` and `0` (`0 > 0` is False) become `-1`, giving `[1, -1, 1, -1]`."},visualizerSteps:[{step:1,line:3,caption:"Vectorized `strides`: `A` (2x2 float64 = 32 bytes) accesses `A.T` cleanly by swapping stride step sizes (16, 8) -> (8, 16) with zero copy.",codeExcerpt:"A_T = A.T  # swaps strides only",cells:[{id:"buf",name:"RAM Buffer",type:"float64[4]",value:"[2.0, 1.0, 1.0, 3.0]",address:"0xA100",region:"heap",note:"32 contiguous bytes"},{id:"st",name:"A.T.strides",type:"tuple",value:"(8, 16)",address:"0xA140",region:"stack",note:"Zero-copy transposed view"}]},{step:2,line:6,caption:"`np.linalg.solve(A, b)` solves `2x + y = 5`, `x + 3y = 10` directly via LU factorization without forming `inv(A)`.",codeExcerpt:"x = np.linalg.solve(A, b)",cells:[{id:"sol",name:"x",type:"ndarray(2,)",value:"[1.0, 3.0]",address:"0xA200",region:"heap",note:"Exact linear solution"}]}],parsons:{prompt:"Order the lines to check matrix invertibility safely before solving Ax = b:",lines:["import numpy as np","det = np.linalg.det(A)","if abs(det) > 1e-9:","    x = np.linalg.solve(A, b)","else: x = None"],correctOrder:[0,1,2,3,4],hint:"Import NumPy -> compute det -> guard abs(det) > tolerance -> solve -> fallback."},challenge:{title:"DS Lab 1: Matrix Diagnostics, Solver & Vectorized Mask",prompt:"Read integer `n` on Line 1, then `n` rows of `n` floats (matrix `A`), then 1 line of `n` floats (vector `b`).\nPrint exactly 3 lines:\n1. `rank=<int> det=<float:.2f> trace=<float:.2f>` (clamp `-0.00` to `0.00` when `abs(v) < 1e-9`)\n2. If `abs(det) > 1e-9`, print `solve=` + space-separated solution `np.linalg.solve(A, b)` formatted to 2 decimals (`1.00 3.00`); otherwise print `SINGULAR`\n3. Flatten `A` row-major (`A.ravel()`) and use `np.where(..., 1, 0)` to mark entries strictly `> 0`, printing `masked=<list>` (e.g. `masked=[1, 0, 1, 1]`).",starterFiles:{"main.py":`import numpy as np

n = int(input())
A = np.array([list(map(float, input().split())) for _ in range(n)])
b = np.array(list(map(float, input().split())))

def clean_zero(v):
    return 0.0 if abs(v) < 1e-9 else float(v)

# TODO: compute rank, det, trace; print line 1
# TODO: check abs(det) > 1e-9 -> solve Ax=b or SINGULAR
# TODO: print masked=[...] using np.where(A.ravel() > 0, 1, 0)
`},solutionCode:`import numpy as np

n = int(input())
A = np.array([list(map(float, input().split())) for _ in range(n)])
b = np.array(list(map(float, input().split())))

def clean_zero(v):
    return 0.0 if abs(v) < 1e-9 else float(v)

rank = int(np.linalg.matrix_rank(A))
det = clean_zero(np.linalg.det(A))
tr = clean_zero(np.trace(A))
print(f"rank={rank} det={det:.2f} trace={tr:.2f}")

if abs(det) > 1e-9:
    x = np.linalg.solve(A, b)
    fmt = " ".join(f"{clean_zero(v):.2f}" for v in x)
    print(f"solve={fmt}")
else:
    print("SINGULAR")

masked = np.where(A.ravel() > 0, 1, 0).tolist()
print(f"masked={masked}")
`,testCases:[{id:"tc-41-1",tier:"basic",label:"Invertible 2x2 system solved cleanly",stdin:`2
2 1
1 3
5 10
`,expectedStdout:`rank=2 det=5.00 trace=5.00
solve=1.00 3.00
masked=[1, 1, 1, 1]`},{id:"tc-41-2",tier:"edge",label:"Singular linearly dependent matrix",stdin:`2
1 2
2 4
3 6
`,expectedStdout:`rank=1 det=0.00 trace=5.00
SINGULAR
masked=[1, 1, 1, 1]`},{id:"tc-42-3-hidden-41",tier:"stress",label:"3x3 matrix with negatives and zero entries",stdin:`3
1 0 -2
0 2 0
0 0 4
4 6 8
`,expectedStdout:`rank=3 det=8.00 trace=7.00
solve=8.00 3.00 2.00
masked=[1, 0, 0, 0, 1, 0, 0, 0, 1]`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot NumPy Split & Linear Algebra Pitfalls",context:"Select ALL buggy lines below.",lines:["import numpy as np","A = np.array([[1, 2], [2, 4]])","x = np.linalg.inv(A) @ np.array([3, 6])","parts = np.split(np.arange(5), 2)","mask = np.where(A > 0, 1, 0)"],acceptedLines:[2,3],explanation:"Line 3 crashes with `LinAlgError: Singular matrix` because `det(A) == 0`; Line 4 crashes with `ValueError: array split does not result in an equal division` because 5 cannot split into 2 equal parts (`np.array_split` fixes it!).",fixSnippet:`if abs(np.linalg.det(A)) > 1e-9:
    x = np.linalg.solve(A, b)
parts = np.array_split(np.arange(5), 2)`,bugTag:"python-logic"},feynman:{question:"Explain the 6 steps of the Data Science lifecycle, why `np.linalg.solve` beats explicit `inv()`, and how `np.where` + `strides` make NumPy fast.",rubricKeywords:["prepare","eda","strides","determinant","singular","where"],sampleChecklist:["Goal -> Retrieve -> Data Preparation -> EDA -> Modeling -> Presentation/Automation.","det == 0 means Singular (no unique inverse); solve(A, b) is numerically more accurate than inv(A) @ b.","strides let views and transposes reuse the same RAM buffer with zero copies."]},drawers:{oaPatterns:['Check `arr.flags["OWNDATA"]` or `arr.base is not None` to test whether a NumPy slice is sharing memory with a parent array!'],underTheHood:["NumPy calls BLAS/LAPACK routines in C/Fortran inside `np.linalg` — releasing Python overhead entirely during matrix solves."]}},{id:"ch-42",chapterNumber:14,trackId:11,language:"python",title:"Debugging (pdb), Testing (unittest), JSON Schemas & IEEE-754 Floats",subtitle:"pdb commands, unittest.TestCase & fixtures, python -m venv, JSON validation & Decimal math",mentalModel:"Printing `print(x)` is guessing in the dark; `pdb` freezes time inside a crashing stack frame so you can inspect variables live, `unittest` builds a repeatable safety net, and `Decimal` stops binary floating-point rounding (`0.1 + 0.2 = 0.30000000000000004`) from ruining money math!",keyTakeaways:["Know the 3 bug classes: **Syntax Errors** (caught at parse time), **Runtime Errors / Exceptions** (`ZeroDivisionError`, `KeyError`), and **Logical Bugs** (runs cleanly but wrong answer!).","`pdb` (`breakpoint()`) inspects live execution: `n` (**n**ext line over calls), `s` (**s**tep into function), `c` (**c**ontinue), `l` (**l**ist source), `w` (**w**here stack trace), `p expr` (**p**rint), and `pdb.pm()` for post-mortem after a crash.","`unittest.TestCase` organizes checks into `test_*` methods using `assertEqual`, `assertRaises`, and per-test `setUp()` / `tearDown()` fixtures; isolate dependencies per project with `python -m venv .venv`.",'IEEE-754 binary floats cannot represent `0.1` or `0.2` exactly: NEVER write `0.1 + 0.2 == 0.3`! Compare floats with `math.isclose(a, b)` or use `decimal.Decimal("0.1")` for exact financial totals.'],conceptSteps:[{title:"1. Debugging with pdb & Post-Mortem Inspection",subtopics:["breakpoint() vs python -m pdb","n (Step Over) vs s (Step Into)","r (Return) & c (Continue)","w (Where Call Stack) & l (List Source)","p expr (Print) & pdb.pm() Post-Mortem"],analogy:"When a plane crashes, investigators read the black-box recorder (`pdb.pm()`); when stepping live, `n` hops over subroutines while `s` dives inside them.",explanation:"Printing variables everywhere leaves clutter behind; Python's built-in **`pdb`** debugger freezes execution right at the suspect line so you can inspect every frame live. Insert **`breakpoint()`** (built-in since Python 3.7, replacing `import pdb; pdb.set_trace()`) or start a script via `python -m pdb app.py`. Inside the `(Pdb)` prompt, `n` (**next**) runs the current line stepping OVER function calls, while `s` (**step**) dives INSIDE the called function. Use `r` (**return**) to finish the current function, `c` (**continue**) to resume until the next breakpoint, `w` (**where**) to view the call stack, `l` (**list**) to view surrounding source, `p expr` to evaluate expressions, and `pdb.pm()` to inspect the exact stack frame after an uncaught crash.",snippet:`# Cheat sheet inside (Pdb) prompt:
# n -> step OVER function call to next line
# s -> step INTO function call body
# w -> print full call stack (Where am I?)
# p total -> print expression value live
# c -> continue until next breakpoint()
def calc_discount(price, pct):
    # breakpoint()
    return price * (1 - pct / 100.0)
print(calc_discount(200, 15))`,examples:[{label:"Normal: Inspecting Intermediate Steps Cleanly",code:`def apply_tax(amount, rate):
    tax = round(amount * rate, 2)
    # In pdb: p tax  -> inspect before returning
    return round(amount + tax, 2)

print("Total:", apply_tax(200.0, 0.18))`,expectedOutput:"Total: 236.0",whyItWorks:"Splitting `tax` onto its own line gives `pdb` a clean stopping point where `p tax` reveals intermediate math before returning."},{label:"Edge/Trap: Stepping Over (n) vs Stepping Into (s) a Buggy Helper",code:`def discount_rate(tier):
    return 20 if tier == "VIP" else 5

def final_price(price, tier):
    # Pressing 'n' skips discount_rate; pressing 's' enters it!
    pct = discount_rate(tier.strip())
    return price * (1 - pct / 100)

print(final_price(100, " VIP "))`,expectedOutput:"80.0",whyItWorks:'If `tier` had trailing spaces, stepping INTO `discount_rate` with `s` reveals why `" VIP "` failed equality before `.strip()` fixed it.'},{label:"Real Mini-Scenario: Post-Mortem Traceback Inspection Pattern",code:`import traceback

def divide_batch(nums, denom):
    return [n / denom for n in nums]

try:
    divide_batch([10, 20], 0)
except ZeroDivisionError as err:
    tb_lines = traceback.format_exc().strip().splitlines()
    print("Last line:", tb_lines[-1])`,expectedOutput:"Last line: ZeroDivisionError: division by zero",whyItWorks:"In an interactive shell, calling `pdb.pm()` right after an unhandled exception drops you onto the failing frame shown at the bottom of the traceback."}],symbolBreakdown:[{symbol:"breakpoint()",meaning:"Drops execution into interactive pdb debugger prompt"},{symbol:"n vs s",meaning:"n executes current line stepping OVER calls; s enters INSIDE the call"},{symbol:"w / p expr",meaning:"Prints full call stack / evaluates variable or expression live"},{symbol:"pdb.pm()",meaning:"Post-mortem debug at the exact traceback frame after a crash"}],rememberHook:"`n` steps over, `s` steps into, `w` shows stack frames, `c` continues, `pdb.pm()` inspects crashes!",checkQuestion:"When would you press `s` instead of `n` in `pdb`, and what does `pdb.pm()` let you inspect? Ready for Topic 2?"},{title:"2. Automated Testing with unittest & Virtual Environments (venv)",subtopics:["python -m venv .venv Isolation","unittest.TestCase & test_* Prefix","setUp() & tearDown() Per-Test Fixtures","assertEqual, assertTrue & assertAlmostEqual","with self.assertRaises(Exc):"],analogy:"`venv` gives every project its own clean toolbox so upgrading Pandas for Project B never breaks Project A!",explanation:"Before installing packages, create an isolated environment with `python -m venv .venv` so dependencies never collide across projects. To guard code against regressions, Python's built-in **`unittest`** framework uses classes inheriting from `unittest.TestCase`. Only methods starting with **`test_`** are discovered and executed! To avoid shared-state pollution across tests, put fresh setup in **`setUp()`** (runs before EVERY test method) and cleanup in **`tearDown()`** (runs after EVERY test method). Verify outputs with `self.assertEqual(got, exp)`, `self.assertTrue(...)`, and confirm failure paths with `with self.assertRaises(ValueError): ...`.",snippet:`import unittest

class TestMath(unittest.TestCase):
    def setUp(self):
        self.nums = [10, 20, 30]

    def test_sum(self):
        self.assertEqual(sum(self.nums), 60)

    def test_zero_div(self):
        with self.assertRaises(ZeroDivisionError):
            _ = 10 / 0

suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestMath)
print("Tests loaded:", suite.countTestCases())`,examples:[{label:"Normal: Running a TestCase Programmatically",code:`import io, unittest

class TestCalc(unittest.TestCase):
    def setUp(self):
        self.items = [5, 10, 15]
    def test_total(self):
        self.assertEqual(sum(self.items), 30)

res = unittest.TextTestRunner(stream=io.StringIO()).run(
    unittest.defaultTestLoader.loadTestsFromTestCase(TestCalc)
)
print("Ran:", res.testsRun, "| OK:", res.wasSuccessful())`,expectedOutput:"Ran: 1 | OK: True",whyItWorks:"`TestLoader` discovers `test_total`, calls `setUp()` first, runs the assertion, and reports `wasSuccessful() == True`."},{label:"Edge/Trap: Missing test_ Prefix Is Silently Skipped",code:`import unittest

class TestNamingTrap(unittest.TestCase):
    def check_broken(self):      # Wrong prefix! Never runs!
        self.assertEqual(1, 999)
    def test_real(self):
        self.assertEqual(2 + 2, 4)

suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestNamingTrap)
print("Discovered count:", suite.countTestCases())`,expectedOutput:"Discovered count: 1",whyItWorks:"`unittest` only loads methods starting with `test_`, so `check_broken` is completely ignored — always start test methods with `test_`!"},{label:"Real Mini-Scenario: Verifying Negative Price Guard with assertRaises",code:`import io, unittest

def set_price(p):
    if p < 0:
        raise ValueError("negative price")
    return p

class TestPricing(unittest.TestCase):
    def test_rejects_negative(self):
        with self.assertRaises(ValueError):
            set_price(-10)

res = unittest.TextTestRunner(stream=io.StringIO()).run(
    unittest.defaultTestLoader.loadTestsFromTestCase(TestPricing)
)
print("Error guard passed:", res.wasSuccessful())`,expectedOutput:"Error guard passed: True",whyItWorks:"`with self.assertRaises(ValueError):` passes ONLY when `set_price(-10)` throws `ValueError`, catching missing validation immediately."}],symbolBreakdown:[{symbol:"python -m venv .venv",meaning:"Creates isolated project-local Python + pip environment"},{symbol:"setUp(self) / tearDown(self)",meaning:"Fixture hooks executed freshly before/after every test_* method"},{symbol:"assertRaises(Exc)",meaning:"Passes ONLY if the expected exception is thrown"}],rememberHook:"Only methods named `test_*` get executed by `unittest`! Isolate fresh fixtures in `setUp()`.",checkQuestion:"Why does `setUp()` run before EVERY test method instead of once, and why is `check_sum()` skipped by `unittest`? Ready for Topic 3?"},{title:"3. JSON Parsing & Schema Validation Boundaries",subtopics:["json.loads() & json.dumps()","Handling json.JSONDecodeError","Container & Required Key Checks","The isinstance(True, int) Bool Trap","Domain Range Validation (qty >= 1)"],analogy:"External JSON is untrusted baggage at airport security: `json.loads()` only checks syntax (`{}` matches), NOT whether required fields or positive numbers exist!",explanation:'Calling `json.loads(text)` turns JSON text into Python dicts, lists, strings, numbers, booleans, and `None`, raising `json.JSONDecodeError` on syntax errors like single quotes, trailing commas, or unclosed braces. However, valid JSON syntax does NOT guarantee valid business data! Always validate the **schema** after parsing: check the outer container type (`isinstance(data, list)`), check required keys (`"qty" in item`), verify exact field types — watching out for Python\'s inheritance trap where `isinstance(True, int)` evaluates to **`True`** (always add `not isinstance(x, bool)`!) — and enforce domain bounds such as `qty >= 1`.',snippet:`import json

raw = '[{"item": "Book", "qty": 2}]'
data = json.loads(raw)
valid = isinstance(data, list) and all(
    isinstance(d, dict) and isinstance(d.get("qty"), int)
    and not isinstance(d.get("qty"), bool) and d["qty"] >= 1
    for d in data
)
print("Valid JSON payload:", valid)`,examples:[{label:"Normal: Parsing & Validating a Clean Order List",code:`import json

payload = '[{"sku": "KB-1", "qty": 3}]'
items = json.loads(payload)
total_qty = sum(row["qty"] for row in items)
print("Parsed count:", len(items), "| Total qty:", total_qty)`,expectedOutput:"Parsed count: 1 | Total qty: 3",whyItWorks:"Double-quoted valid JSON parses cleanly via `json.loads` into a Python `list` of `dict` records ready for aggregation."},{label:"Edge/Trap: Single Quotes (JSONDecodeError) & Bool-as-Int Trap",code:`import json

try:
    json.loads("{'qty': 2}")   # Single quotes are INVALID JSON!
except json.JSONDecodeError:
    print("Blocked bad JSON syntax")

qty = True
print("isinstance(True, int):", isinstance(qty, int), "| Strict int:", type(qty) is int)`,expectedOutput:`Blocked bad JSON syntax
isinstance(True, int): True | Strict int: False`,whyItWorks:"JSON strictly requires double quotes, and `bool` subclasses `int` in Python so `isinstance(True, int)` silently returns `True` unless you reject `bool`."},{label:"Real Mini-Scenario: Filtering Valid API Records at Ingestion",code:`import json

raw = '[{"id": 1, "qty": 2}, {"id": 2, "qty": true}, {"id": 3, "qty": 0}]'
records = json.loads(raw)
valid = [
    r for r in records
    if isinstance(r.get("qty"), int) and not isinstance(r.get("qty"), bool) and r["qty"] >= 1
]
print("Accepted IDs:", [r["id"] for r in valid])`,expectedOutput:"Accepted IDs: [1]",whyItWorks:"Record 2 (`qty: true`) fails the `not isinstance(..., bool)` check and record 3 (`qty: 0`) fails `qty >= 1`, leaving only valid record 1."}],symbolBreakdown:[{symbol:"json.loads(s)",meaning:"Parses JSON string into Python dicts/lists/primitives"},{symbol:"not isinstance(x, bool)",meaning:"Crucial check because bool inherits from int in Python!"},{symbol:"JSONDecodeError",meaning:"Exception thrown on invalid JSON syntax (single quotes, trailing commas)"}],rememberHook:"In Python, `isinstance(True, int)` is `True`! Always reject `bool` and enforce domain bounds after `json.loads()`.",checkQuestion:"Why does `json.loads(\"{'a': 1}\")` fail, and why must integer schema validators check `not isinstance(x, bool)`? Ready for Topic 4?"},{title:"4. IEEE-754 Floating-Point Limits, math.isclose & Decimal",subtopics:["Binary IEEE-754 Float Representation","Why 0.1 + 0.2 != 0.3","math.isclose(a, b, rel_tol=1e-9)",'decimal.Decimal("0.1") from Strings',"The Decimal(0.1) Float-Copy Trap"],analogy:"Just like `1 / 3` repeats forever in base-10 (`0.3333...`), `0.1` repeats forever in base-2 binary (`0.000110011...`) — storing a tiny rounded approximation!",explanation:'Standard Python `float` values use 64-bit IEEE-754 binary fractions. Because `0.1` and `0.2` have no exact finite representation in base-2, `0.1 + 0.2` equals `0.30000000000000004`, so `(0.1 + 0.2) == 0.3` returns **`False`**! Never compare floats with raw `==` for scientific or financial totals. For scientific calculations, use **`math.isclose(a, b, rel_tol=1e-9)`** to allow tiny rounding tolerance. For money, invoices, and tax calculations, use **`from decimal import Decimal`** initialized from **strings** like `Decimal("0.1")` — NEVER pass a binary float like `Decimal(0.1)`, because that copies the binary rounding error straight into Decimal!',snippet:`import math
from decimal import Decimal

print("Float == :", (0.1 + 0.2) == 0.3)          # False!
print("isclose  :", math.isclose(0.1 + 0.2, 0.3))# True
print("Decimal  :", Decimal("0.1") + Decimal("0.2") == Decimal("0.3")) # True`,examples:[{label:"Normal: Comparing Floats with math.isclose",code:`import math

total = 0.1 + 0.2
print("Raw equal:", total == 0.3, "| isclose:", math.isclose(total, 0.3))`,expectedOutput:"Raw equal: False | isclose: True",whyItWorks:"`math.isclose` checks whether the tiny `5.55e-17` IEEE-754 difference falls within relative tolerance `1e-9`."},{label:"Edge/Trap: Passing Float vs String into Decimal()",code:`from decimal import Decimal

bad = Decimal(0.1)      # Copies IEEE-754 binary approximation!
good = Decimal("0.1")   # Exact base-10 value!
print("From float:", str(bad)[:12], "| From str:", good)`,expectedOutput:"From float: 0.1000000000 | From str: 0.1",whyItWorks:'`Decimal(0.1)` converts the already-imprecise binary float `0.10000000000000000555...`, whereas `Decimal("0.1")` parses base-10 digits cleanly.'},{label:"Real Mini-Scenario: Exact Invoice Subtotal + 18% GST Rounding",code:`from decimal import Decimal, ROUND_HALF_UP

price = Decimal("19.99")
qty = Decimal("3")
subtotal = price * qty
total = (subtotal * Decimal("1.18")).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
print("Subtotal:", subtotal, "| Final Bill:", total)`,expectedOutput:"Subtotal: 59.97 | Final Bill: 70.76",whyItWorks:'Using string-initialized `Decimal` with `.quantize(Decimal("0.01"))` guarantees exact cent-level accounting with zero binary drift.'}],symbolBreakdown:[{symbol:"math.isclose(a, b)",meaning:"Safe tolerance-based float comparison"},{symbol:'Decimal("0.1")',meaning:"Exact base-10 decimal arithmetic (must pass string!)"},{symbol:'quantize(Decimal("0.01"))',meaning:"Rounds monetary Decimal totals cleanly to 2 decimal places"},{symbol:"IEEE-754",meaning:"Hardware binary float standard where 0.1 + 0.2 != 0.3"}],rememberHook:'Pass STRINGS to `Decimal("0.1")`; passing `Decimal(0.1)` copies the IEEE-754 float error right into Decimal!',checkQuestion:'Why does `Decimal(0.1)` fail exactness while `Decimal("0.1")` succeeds, and when should you use `math.isclose` vs `Decimal`? Ready for Memory Trace & Lab 42?'}],memoryHooks:[{question:"What is the difference between `n` and `s` in `pdb`?",answer:"`n` executes the line stepping over function calls; `s` steps inside the called function body."},{question:"Why does `(0.1 + 0.2) == 0.3` return `False` in Python?",answer:"IEEE-754 binary floats cannot store 0.1 or 0.2 cleanly, resulting in `0.30000000000000004`."},{question:"Why check `not isinstance(x, bool)` when validating `int` in JSON?",answer:"Because `bool` is a subclass of `int` (`isinstance(True, int) == True`)!"}],predictBeforeRun:{prompt:'What does `isinstance(True, int) and Decimal("0.1") + Decimal("0.2") == Decimal("0.3")` evaluate to?',brokenCode:`from decimal import Decimal
print(isinstance(True, int), Decimal("0.1") + Decimal("0.2") == Decimal("0.3"))`,fixedCode:"bool subclasses int, and Decimal exact base-10 strings add cleanly.",options:["False True","True False","True True","False False"],correctIndex:2,explanation:'`bool` inherits from `int` (`isinstance(True, int)` is `True`), AND `Decimal("0.1") + Decimal("0.2")` equals exact `Decimal("0.3")`, printing `True True`!'},visualizerSteps:[{step:1,line:3,caption:'IEEE-754 float `0.1 + 0.2` rounds in binary to `0.30000000000000004`, failing `== 0.3`, while `Decimal("0.1")` stores exact digits `(1, -1)`.',codeExcerpt:'exact = Decimal("0.1") + Decimal("0.2")',cells:[{id:"flt",name:"0.1 + 0.2 (float)",type:"float",value:"0.30000000000000004",address:"0xB100",region:"heap",note:"Binary rounding tail"},{id:"dec",name:"Decimal total",type:"Decimal",value:"Decimal('0.3')",address:"0xB140",region:"heap",note:"Exact base-10 precision"}]},{step:2,line:5,caption:"Schema guard inspects each JSON dict: non-bool int `qty >= 1` and valid non-negative decimal string `price`.",codeExcerpt:"not isinstance(q, bool) and isinstance(q, int)",cells:[{id:"sch",name:"schema_valid",type:"bool",value:"True",address:"0xB180",region:"stack",note:"Safe boundary validated"}]}],parsons:{prompt:"Order the lines to parse untrusted JSON safely and add exact Decimal prices:",lines:["import json","from decimal import Decimal","items = json.loads(raw_text)",'total = sum(Decimal(str(it["price"])) * it["qty"] for it in items)','print(f"{total:.2f}")'],correctOrder:[0,1,2,3,4],hint:"Imports -> parse JSON -> sum Decimal totals -> formatted print."},challenge:{title:"Engineering Lab: Safe JSON Schema Validator & Exact Decimal Checkout",prompt:'Read Line 1 (`raw_json`) and Line 2 (`expected_str`).\nValidate & compute strictly in this order:\n1. Parse `raw_json` with `json.loads()`. If `json.JSONDecodeError`, print `INVALID_JSON` and exit.\n2. Verify payload is a `list` of `dict`s where every dict has:\n   - `"price"`: string/int/float (NOT bool) convertible to non-negative `Decimal(str(...))`\n   - `"qty"`: strict `int` (`isinstance(q, int) and not isinstance(q, bool)`) with `q >= 1`\n   If any check fails, print `SCHEMA_ERROR` and exit.\n3. Compute `exact = sum(Decimal(str(x["price"])) * x["qty"] ...)` and float sum `flt = sum(float(x["price"]) * x["qty"] ...)`, then print:\n`total={exact:.2f} exact_match={exact == Decimal(expected_str)} close_float={math.isclose(flt, float(expected_str))}`',starterFiles:{"main.py":`import json
import math
from decimal import Decimal, InvalidOperation

raw_json = input()
expected_str = input().strip()

# TODO: parse JSON -> INVALID_JSON on JSONDecodeError
# TODO: validate list of dicts with valid non-bool price >= 0 and non-bool int qty >= 1 -> SCHEMA_ERROR
# TODO: compute Decimal total & float total and print formatted line
`},solutionCode:`import json
import math
from decimal import Decimal, InvalidOperation

raw_json = input()
expected_str = input().strip()

try:
    data = json.loads(raw_json)
except json.JSONDecodeError:
    print("INVALID_JSON")
    raise SystemExit(0)

if not isinstance(data, list):
    print("SCHEMA_ERROR")
    raise SystemExit(0)

exact = Decimal("0")
flt = 0.0
for item in data:
    if not isinstance(item, dict) or "price" not in item or "qty" not in item:
        print("SCHEMA_ERROR")
        raise SystemExit(0)
    q = item["qty"]
    p_raw = item["price"]
    if isinstance(q, bool) or not isinstance(q, int) or q < 1 or isinstance(p_raw, bool):
        print("SCHEMA_ERROR")
        raise SystemExit(0)
    try:
        p_dec = Decimal(str(p_raw))
    except (InvalidOperation, ValueError):
        print("SCHEMA_ERROR")
        raise SystemExit(0)
    if p_dec < 0:
        print("SCHEMA_ERROR")
        raise SystemExit(0)
    exact += p_dec * q
    flt += float(p_raw) * q

exp_dec = Decimal(expected_str)
print(f"total={exact:.2f} exact_match={exact == exp_dec} close_float={math.isclose(flt, float(expected_str))}")
`,testCases:[{id:"tc-42-1",tier:"basic",label:"Classic IEEE-754 0.10 + 0.20 == 0.30 exact Decimal check",stdin:`[{"price": "0.10", "qty": 1}, {"price": "0.20", "qty": 1}]
0.30
`,expectedStdout:"total=0.30 exact_match=True close_float=True"},{id:"tc-42-2",tier:"edge",label:"Malformed JSON caught cleanly",stdin:`{broken_json
0.00
`,expectedStdout:"INVALID_JSON"},{id:"tc-42-3",tier:"stress",label:"Schema validation rejects bool qty or qty < 1",stdin:`[{"price": "19.99", "qty": 0}]
0.00
`,expectedStdout:"SCHEMA_ERROR",isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot unittest & Floating-Point Money Bugs",context:"Select ALL buggy lines below.",lines:["import unittest","from decimal import Decimal","class CalcTests(unittest.TestCase):","    def check_tax(self):","        self.assertEqual(Decimal(0.1) + Decimal(0.2), Decimal(0.3))","        assert (0.1 + 0.2) == 0.3"],acceptedLines:[3,4,5],explanation:'Line 4 does NOT start with `test_`, so `unittest` silently skips it! Line 5 passes binary floats `0.1` instead of strings `"0.1"` into `Decimal()`; Line 6 uses raw `==` on IEEE-754 floats (`0.1 + 0.2 != 0.3`).',fixSnippet:`    def test_tax(self):
        self.assertEqual(Decimal("0.1") + Decimal("0.2"), Decimal("0.3"))
        self.assertTrue(math.isclose(0.1 + 0.2, 0.3))`,bugTag:"python-logic"},feynman:{question:'Explain `pdb` navigation (`n` vs `s` vs `w`), why `unittest` requires `test_*` methods, and why financial code MUST use `Decimal("...")` instead of binary `float`.',rubricKeywords:["pdb","step","unittest","ieee","decimal","schema"],sampleChecklist:["n steps over calls, s steps into calls, w shows the stack traceback.","unittest discovers methods prefixed with test_ and runs setUp before each.",'Binary IEEE-754 floats cannot represent 0.1 exactly; Decimal("0.1") avoids rounding error.']},drawers:{oaPatterns:["In interviews, if asked how to test code throwing an exception, cite `with self.assertRaises(ValueError): ...` — NEVER write bare `try/except` inside tests where forgetting `self.fail()` hides missing errors!"],underTheHood:['Python runs `bool` as `class bool(int)` (`True == 1`, `False == 0`) — which is why `isinstance(True, int)` is `True` and JSON `{"qty": true}` sneaks past naive `isinstance(q, int)` checks!']}},{id:"ch-43",chapterNumber:15,trackId:11,language:"python",title:"Pandas GroupBy, Feature Encoding, Big Data Patterns & EDA Plots",subtitle:"split-apply-combine, Nominal vs Ordinal/One-Hot Encoding, Dask/Sparse/MapReduce & Matplotlib EDA",mentalModel:"Think of `groupby` as **Split -> Apply -> Combine**: slice a table into mini-tables per category, summarize each mini-table (`mean`, `count`), and glue the summaries back together. And think of **One-Hot Encoding** as turning text categories into binary indicator columns — dropping 1 redundant column to avoid the Dummy Variable Trap!",keyTakeaways:['`df.groupby("col").agg(["count", "mean"])` implements **Split-Apply-Combine**, transforming group columns into the result index (call `.reset_index()` if you need flat columns).',"Encode categorical features carefully: **Ordinal** (`Low < Med < High`) maps to ordered numbers `[0, 1, 2]`, while **Nominal** (`Chennai`, `Delhi`, `Mumbai`) MUST use **One-Hot Encoding** (`pd.get_dummies(col, drop_first=True)`) so ML models don't invent fake ordering or suffer multicollinearity (**Dummy Variable Trap**).","When data exceeds RAM, use **chunking / out-of-core tools (`Dask`, `bcolz`)**, **online mini-batch algorithms**, **MapReduce**, or **sparse matrices** (storing only non-zero entries).","EDA classifies plots into **Univariate** (1 variable: `hist`, `box`), **Bivariate** (2 variables: `scatter`, grouped `bar`), and **Multivariate** (3+ variables: `subplot` grids, pairplots, colored scatter)."],conceptSteps:[{title:"1. Pandas GroupBy (Split-Apply-Combine) & Handling Missing Values",subtopics:['pd.to_numeric(..., errors="coerce")',"fillna() Imputation vs dropna()","Split-Apply-Combine Pattern",'groupby(col).agg(["count", "mean"])',"Flattening Index with reset_index()"],analogy:"Sorting exam papers into separate piles by Department (`Split`), averaging each pile (`Apply`), and writing a summary report table (`Combine`).",explanation:'Before grouping data, clean broken values so aggregates do not silently skew or crash. Call `pd.to_numeric(s, errors="coerce")` to turn invalid text like `"NA"` into `NaN`, then either impute missing entries with `df["col"].fillna(df["col"].mean())` or drop incomplete rows with `df.dropna()`. Once clean, `df.groupby("dept")["salary"].agg(["count", "mean"])` implements **Split-Apply-Combine**, splitting rows by key, applying multiple aggregates per bucket, and combining the results into a summary DataFrame (call `.reset_index()` if you want flat columns again).',snippet:`import pandas as pd

df = pd.DataFrame({
    "dept": ["Eng", "Eng", "Sales"],
    "sal": [120.0, 200.0, None]
})
df["sal"] = df["sal"].fillna(df["sal"].mean())
summary = df.groupby("dept")["sal"].agg(["count", "mean"])
print(summary)`,examples:[{label:"Normal: Mean Imputation + GroupBy Aggregation",code:`import pandas as pd

df = pd.DataFrame({"dept": ["Eng", "Eng", "Sales"], "sal": [120.0, 200.0, None]})
df["sal"] = df["sal"].fillna(df["sal"].mean())
out = df.groupby("dept")["sal"].agg(["count", "mean"]).reset_index()
print(out.to_dict(orient="records"))`,expectedOutput:"[{'dept': 'Eng', 'count': 2, 'mean': 160.0}, {'dept': 'Sales', 'count': 1, 'mean': 160.0}]",whyItWorks:"`fillna` fills `Sales` with the column mean `160.0`, then `groupby` computes both `count` and `mean` per department and `reset_index()` restores `dept` as a regular column."},{label:"Edge/Trap: Coercing Dirty Strings Before Grouping",code:`import pandas as pd

df = pd.DataFrame({"team": ["A", "A", "B"], "pts": ["10", "bad", "20"]})
df["pts"] = pd.to_numeric(df["pts"], errors="coerce")
print("NaNs:", int(df["pts"].isna().sum()), "| Sums:", df.groupby("team")["pts"].sum().to_dict())`,expectedOutput:"NaNs: 1 | Sums: {'A': 10.0, 'B': 20.0}",whyItWorks:'`errors="coerce"` converts `"bad"` cleanly to `NaN` instead of crashing, and Pandas `sum()` skips `NaN` automatically.'},{label:"Real Mini-Scenario: Regional Revenue & Average Order Report",code:`import pandas as pd

orders = pd.DataFrame({
    "region": ["North", "South", "North", "South"],
    "amt": [250.0, 400.0, 350.0, 200.0]
})
report = orders.groupby("region")["amt"].agg(["count", "sum", "mean"])
print(report.loc["North"].to_dict())`,expectedOutput:"{'count': 2.0, 'sum': 600.0, 'mean': 300.0}",whyItWorks:'Passing `["count", "sum", "mean"]` to `.agg()` computes all three business metrics in a single grouped pass.'}],symbolBreakdown:[{symbol:"pd.to_numeric(..., coerce)",meaning:"Converts bad text strings cleanly to NaN instead of crashing"},{symbol:"fillna(val)",meaning:"Replaces NaN entries with mean, median, or domain default"},{symbol:"groupby(k).agg([...])",meaning:"Runs multiple aggregates per group cleanly in one pass"},{symbol:"reset_index()",meaning:"Turns grouped index keys back into normal columns"}],rememberHook:"Clean `NaN`s first -> Split by key -> Apply aggregate (`count`, `mean`, `sum`) -> Combine (+ `reset_index()` if flat)!",checkQuestion:'What does `errors="coerce"` do in `pd.to_numeric()`, and why call `.reset_index()` after `groupby`? Ready for Topic 2?'},{title:"2. Nominal vs Ordinal Encoding & The Dummy Variable Trap",subtopics:["Ordinal Categories (Ordered Numbers)","Nominal Categories (Unordered Labels)","One-Hot Encoding with pd.get_dummies","Dummy Variable Trap (Perfect Collinearity)","drop_first=True (K to K - 1 Columns)"],analogy:"Encoding `{Red=1, Green=2, Blue=3}` tricks a model into thinking `Blue > Red` and `Average(Red, Blue) == Green` — nonsense! One-Hot gives each Nominal color its own 0/1 switch.",explanation:"Machine learning models need numbers, not raw text, so how you encode categories matters deeply. **Ordinal** categories have a genuine rank order (`Small < Medium < Large`), so mapping them to `0, 1, 2` preserves ordering accurately. **Nominal** categories have NO intrinsic order (`Chennai`, `Delhi`, `Mumbai`), so assigning integers creates fake distance relationships. Instead, use **One-Hot Encoding** via `pd.get_dummies(series, drop_first=True, dtype=int)`. With `K` distinct cities, keeping all `K` binary columns creates the **Dummy Variable Trap** because `c1 + c2 + c3 == 1` on every row (perfect multicollinearity that breaks linear/logistic regression!). Setting `drop_first=True` emits `K - 1` columns, where all zeros represent the dropped baseline city cleanly.",snippet:`import pandas as pd

cities = pd.Series(["Chennai", "Delhi", "Mumbai", "Chennai"])
# 3 cities -> drop_first=True emits 2 columns (Delhi, Mumbai)
# When both are 0, model knows city == Chennai!
ohe = pd.get_dummies(cities, drop_first=True, dtype=int)
print(list(ohe.columns), ohe.shape)`,examples:[{label:"Normal: Ordinal Mapping vs One-Hot drop_first=True",code:`import pandas as pd

df = pd.DataFrame({"size": ["Small", "Large"], "city": ["Chennai", "Delhi"]})
df["size_ord"] = df["size"].map({"Small": 0, "Medium": 1, "Large": 2})
ohe = pd.get_dummies(df["city"], drop_first=True, dtype=int)
print("Ord:", df["size_ord"].tolist(), "| OHE cols:", list(ohe.columns))`,expectedOutput:"Ord: [0, 2] | OHE cols: ['Delhi']",whyItWorks:"Ordered sizes map to `[0, 2]` while unordered cities expand to `K - 1` binary columns (`Chennai` is implied when `Delhi == 0`)."},{label:"Edge/Trap: Demonstrating Full K Dummy Column Collinearity",code:`import pandas as pd

colors = pd.Series(["Red", "Green", "Blue"])
full = pd.get_dummies(colors, drop_first=False, dtype=int)
row_sums = full.sum(axis=1).tolist()
safe = pd.get_dummies(colors, drop_first=True, dtype=int)
print("Full sums always 1:", row_sums, "| Safe cols:", safe.shape[1])`,expectedOutput:"Full sums always 1: [1, 1, 1] | Safe cols: 2",whyItWorks:"Every row in `full` sums to `1`, meaning `Red = 1 - Green - Blue` (exact collinearity); `drop_first=True` removes that redundancy."},{label:"Real Mini-Scenario: Encoding Mixed Customer Features for ML",code:`import pandas as pd

customers = pd.DataFrame({
    "tier": ["Bronze", "Gold", "Silver"],
    "plan": ["Free", "Pro", "Pro"]
})
customers["tier_num"] = customers["tier"].map({"Bronze": 1, "Silver": 2, "Gold": 3})
encoded = pd.get_dummies(customers.drop(columns=["tier"]), drop_first=True, dtype=int)
print(encoded.to_dict(orient="records"))`,expectedOutput:"[{'tier_num': 1, 'plan_Pro': 0}, {'tier_num': 3, 'plan_Pro': 1}, {'tier_num': 2, 'plan_Pro': 1}]",whyItWorks:"Combining ordinal `.map()` for `tier` and `get_dummies(drop_first=True)` for `plan` yields an all-numeric feature matrix free of fake ordering or collinearity."}],symbolBreakdown:[{symbol:"Ordinal",meaning:"Ordered categories (map cleanly to 0, 1, 2...)"},{symbol:"Nominal",meaning:"Unordered labels -> require One-Hot binary columns"},{symbol:"drop_first=True",meaning:"Drops 1 of K columns to avoid Dummy Variable Trap collinearity"}],rememberHook:"K distinct Nominal categories -> `K` full dummy columns (trap!) OR `K - 1` with `drop_first=True`!",checkQuestion:"Why is integer encoding bad for Nominal labels like cities, and how does `drop_first=True` prevent the Dummy Variable Trap? Ready for Topic 3?"},{title:"3. Scaling Beyond RAM: Out-of-Core, Sparse, Dask & MapReduce",subtopics:["Chunking (chunksize) & Online partial_fit","Out-of-Core Engines (Dask & bcolz)","MapReduce (Map -> Shuffle -> Reduce)","Sparse Matrices (CSR / COO Pairs)"],analogy:"You don't try to swallow a whole buffet in one bite — read huge CSVs in streaming **chunks** or store mostly-zero matrices as coordinate pairs (**Sparse**)!",explanation:"Standard Pandas loads the entire dataset into RAM, which crashes with `MemoryError` on multi-gigabyte files. Four engineering patterns scale beyond physical memory. First, **Chunking & Online Mini-Batch Learning** streams slices (`pd.read_csv(..., chunksize=10000)`) and updates models incrementally (`partial_fit`). Second, **Out-of-Core / Columnar tools** like `Dask` (lazy parallel task graphs) and `bcolz` (compressed chunks) operate on data residing on disk. Third, **MapReduce** distributes work across machines by running `Map` per shard, shuffling identical keys together, and running `Reduce` to aggregate. Fourth, **Sparse Matrices** (CSR/COO) store only `(row, col, non_zero_value)` coordinates, cutting RAM 10x to 1000x on NLP bag-of-words or user-item matrices.",snippet:`# Concept: Sparse representation vs Dense storage
dense = [0, 0, 0, 9, 0, 0, 0, 4, 0, 0]
sparse_pairs = [(i, v) for i, v in enumerate(dense) if v != 0]
print("Stored pairs only:", sparse_pairs) # [(3, 9), (7, 4)]`,examples:[{label:"Normal: Sparse Coordinate Storage vs Dense Array",code:`dense = [0, 0, 5, 0, 0, 0, 0, 8, 0, 0]
coo = [(i, v) for i, v in enumerate(dense) if v != 0]
rebuilt = [0] * len(dense)
for i, v in coo:
    rebuilt[i] = v
print("Sparse entries:", len(coo), "| Exact match:", rebuilt == dense)`,expectedOutput:"Sparse entries: 2 | Exact match: True",whyItWorks:"Storing only the 2 non-zero `(index, value)` pairs skips all 8 zeros while reconstructing the exact original vector losslessly."},{label:"Edge/Trap: Streaming Chunked Mean Without Loading Full List",code:`def stream_chunks(n_total, size):
    for start in range(0, n_total, size):
        yield list(range(start + 1, min(start + size, n_total) + 1))

total_sum, total_cnt = 0, 0
for chunk in stream_chunks(10, 3):
    total_sum += sum(chunk)
    total_cnt += len(chunk)
print("Streaming mean:", total_sum / total_cnt)`,expectedOutput:"Streaming mean: 5.5",whyItWorks:"Even when an uneven final chunk arrives (`[10]`), tracking running `total_sum` and `total_cnt` computes the exact global mean in `O(1)` RAM."},{label:"Real Mini-Scenario: Mini MapReduce Word Frequency Count",code:`from collections import defaultdict

docs = ["data science scales", "big data scales fast"]
mapped = [(w, 1) for doc in docs for w in doc.split()]
shuffled = defaultdict(list)
for k, v in mapped:
    shuffled[k].append(v)
reduced = {k: sum(vs) for k, vs in sorted(shuffled.items())}
print(reduced)`,expectedOutput:"{'big': 1, 'data': 2, 'fast': 1, 'scales': 2, 'science': 1}",whyItWorks:"Each document emits `(word, 1)` pairs (`Map`), groups by key (`Shuffle`), and sums counts per key (`Reduce`) just like Hadoop/Spark."}],symbolBreakdown:[{symbol:"Dask / bcolz",meaning:"Chunked/compressed out-of-core arrays exceeding physical RAM"},{symbol:"chunksize / partial_fit",meaning:"Streams CSV rows in batches for out-of-core online updates"},{symbol:"MapReduce",meaning:"Distributed Map -> Shuffle-by-Key -> Reduce aggregation"},{symbol:"Sparse Matrix",meaning:"Skips zeros to cut RAM 10x-1000x on NLP / recommendation data"}],rememberHook:"Out-of-memory fix toolkit: Chunking + Online Learning, Dask/bcolz, Sparse matrices, and MapReduce!",checkQuestion:"When do Sparse matrices save the most RAM, and how do Map, Shuffle, and Reduce work together? Ready for Topic 4?"},{title:"4. Matplotlib & DataFrame EDA (Univariate, Bivariate, Multivariate)",subtopics:["plt.plot, Labels, Title & Grid","plt.subplot(rows, cols, idx) Grids","Univariate Plots (hist, box & IQR)","Bivariate Plots (scatter, bar, line, area, pie)","Multivariate Views (Hue Scatter & Heatmaps)"],analogy:"Always visualize distributions before computing summary metrics — two completely different datasets (**Anscombe's Quartet**) can share identical mean and variance!",explanation:'In `matplotlib.pyplot as plt`, build clean figures using `plt.plot(x, y, marker="o", linestyle="--")`, label axes via `plt.xlabel()`, `plt.ylabel()`, and `plt.title()`, toggle `plt.grid(True)`, and arrange multi-panel views with `plt.subplot(rows, cols, idx)`. Pandas DataFrames wrap these directly with `df.plot(kind=...)`. EDA splits charts by variable count: **Univariate** plots inspect 1 column (`hist` for shape/skew, `box` for median, IQR, and outliers), **Bivariate** plots inspect 2 columns (`scatter` for correlation, `bar`/`barh`, `line`, `area`, `pie`), and **Multivariate** plots inspect 3 or more columns via hue-colored scatter plots, pairplots, or correlation heatmaps.',snippet:`# Standard EDA plot taxonomy in Pandas + Matplotlib:
# plt.subplot(1, 2, 1); df["salary"].plot(kind="hist", title="Univariate")
# plt.subplot(1, 2, 2); df.plot(kind="scatter", x="exp", y="salary")
eda_kinds = {"univariate": ["hist", "box"], "bivariate": ["scatter", "bar", "line"]}
print(eda_kinds["univariate"])`,examples:[{label:"Normal: Selecting Plot Kinds by Variable Count",code:`def pick_plot(num_vars, has_numeric_pair=True):
    if num_vars == 1:
        return "hist / box (Univariate)"
    if num_vars == 2:
        return "scatter (Bivariate)" if has_numeric_pair else "bar (Bivariate)"
    return "hue-scatter / heatmap (Multivariate)"

print(pick_plot(1), "|", pick_plot(2), "|", pick_plot(3))`,expectedOutput:"hist / box (Univariate) | scatter (Bivariate) | hue-scatter / heatmap (Multivariate)",whyItWorks:"Matching chart type to variable count and data type prevents misleading visuals like line plots on unordered categories."},{label:"Edge/Trap: Same Mean & Range, Totally Different Distribution",code:`import pandas as pd

a = pd.Series([10, 10, 10, 50, 50, 50])   # Bimodal extremes
b = pd.Series([28, 29, 30, 30, 31, 32])   # Tightly centered
print("Means:", a.mean(), b.mean(), "| Stds:", round(a.std(), 1), round(b.std(), 1))`,expectedOutput:"Means: 30.0 30.0 | Stds: 21.9 1.4",whyItWorks:"Both series share mean `30.0`, yet a histogram or box plot immediately exposes `a` as bimodal while `b` clusters around `30`."},{label:"Real Mini-Scenario: Computing Box-Plot Outliers via IQR Rule",code:`import pandas as pd

salaries = pd.Series([40, 42, 45, 48, 50, 52, 120])
q1, q3 = salaries.quantile(0.25), salaries.quantile(0.75)
iqr = q3 - q1
upper_fence = q3 + 1.5 * iqr
outliers = salaries[salaries > upper_fence].tolist()
print(f"IQR={iqr}, Upper={upper_fence}, Outliers={outliers}")`,expectedOutput:"IQR=7.5, Upper=62.25, Outliers=[120]",whyItWorks:"A box plot flags points above `Q3 + 1.5 * IQR` as dots, cleanly isolating `120` as an outlier above `62.25`."}],symbolBreakdown:[{symbol:"plt.subplot(r, c, i)",meaning:"Places chart #i inside an r-by-c multi-plot grid"},{symbol:"Univariate (hist/box)",meaning:"Inspects single-column spread, skewness, IQR, and outliers"},{symbol:"Bivariate (scatter/bar)",meaning:"Inspects correlation or group differences across 2 columns"},{symbol:"Multivariate",meaning:"Visualizes 3+ features simultaneously (hue scatter, correlation heatmap)"}],rememberHook:"`hist`/`box` = 1 variable (Univariate); `scatter`/`bar` = 2 variables (Bivariate); hue/heatmap = 3+ (Multivariate)!",checkQuestion:"Why can two datasets have the same mean yet look completely different on a histogram or box plot? Ready for Memory Trace & Lab 43?"}],memoryHooks:[{question:"Why pass `drop_first=True` in `pd.get_dummies()`?",answer:"To drop 1 redundant dummy column out of K categories and prevent the Dummy Variable Trap (perfect multicollinearity)."},{question:"Name 3 techniques for datasets larger than RAM.",answer:"Chunking/online mini-batch learning, Dask/bcolz out-of-core storage, sparse matrices, and MapReduce."},{question:"Which plots diagnose Univariate outliers vs Bivariate correlation?",answer:"`boxplot` / `hist` for Univariate distributions; `scatter` plot for Bivariate correlation."}],predictBeforeRun:{prompt:'If a column `city` has 4 unique values (`["BLR", "CHN", "DEL", "MUM"]`), how many columns does `pd.get_dummies(city, drop_first=True)` return?',brokenCode:`import pandas as pd
s = pd.Series(["BLR", "CHN", "DEL", "MUM"])
print(pd.get_dummies(s, drop_first=True).shape[1])`,fixedCode:"K - 1 columns (4 - 1 = 3).",options:["4","3","2","1"],correctIndex:1,explanation:"With `K = 4` unique nominal values, `drop_first=True` removes the first sorted level (`BLR`) and keeps `K - 1 = 3` dummy columns."},visualizerSteps:[{step:1,line:4,caption:'`fillna(mean)` imputes missing `NaN` values (`140.0`) before `groupby("dept")` splits rows cleanly.',codeExcerpt:'df["salary"] = df["salary"].fillna(mean_sal)',cells:[{id:"imp",name:"Imputed Mean",type:"float",value:"140.0",address:"0xC100",region:"heap",note:"Replaces NA safely"}]},{step:2,line:8,caption:"`pd.get_dummies(..., drop_first=True)` expands 3 cities into 2 non-redundant binary indicator columns.",codeExcerpt:'ohe = pd.get_dummies(df["city"], drop_first=True)',cells:[{id:"ohe",name:"ohe.shape[1]",type:"int",value:"2",address:"0xC140",region:"stack",note:"K - 1 avoids Dummy Trap"}]}],parsons:{prompt:"Order the lines to parse missing numbers cleanly, impute the column mean, and run groupby:",lines:["import pandas as pd",'df["salary"] = pd.to_numeric(df["salary"], errors="coerce")','mean_val = df["salary"].mean()','df["salary"] = df["salary"].fillna(0.0 if pd.isna(mean_val) else mean_val)','res = df.groupby("dept")["salary"].agg(["count", "mean"])'],correctOrder:[0,1,2,3,4],hint:"Import -> coerce numeric -> compute mean -> fillna -> groupby + agg."},challenge:{title:"DS Lab 2: Pandas Missing Imputation, GroupBy & One-Hot Pipeline",prompt:'Read integer `n`, then `n` CSV lines `dept,city,salary` (note `salary` may be `NA`).\n1. Parse into a Pandas DataFrame, converting `salary` via `pd.to_numeric(..., errors="coerce")`.\n2. Replace `NaN` salaries with the overall column mean (`0.0` if all entries are `NaN`).\n3. Run `df.groupby("dept")["salary"].agg(["count", "mean"])` sorted alphabetically by `dept`, printing one line per department:\n   `<dept>:count=<int>,mean=<float:.1f>`\n4. Run `pd.get_dummies(df["city"], drop_first=True)` and print final line:\n   `ohe_cols=<int>`',starterFiles:{"main.py":`import pandas as pd

n = int(input())
rows = [input().strip().split(",") for _ in range(n)]
df = pd.DataFrame(rows, columns=["dept", "city", "salary"])

# TODO: convert salary numeric (coerce), fillna with mean (0.0 if all NaN)
# TODO: groupby("dept")["salary"].agg(["count", "mean"]) sorted by dept and print
# TODO: print ohe_cols=<int> using pd.get_dummies(df["city"], drop_first=True)
`},solutionCode:`import pandas as pd

n = int(input())
rows = [input().strip().split(",") for _ in range(n)]
df = pd.DataFrame(rows, columns=["dept", "city", "salary"])

df["salary"] = pd.to_numeric(df["salary"], errors="coerce")
mean_sal = df["salary"].mean()
df["salary"] = df["salary"].fillna(0.0 if pd.isna(mean_sal) else mean_sal)

summary = df.groupby("dept")["salary"].agg(["count", "mean"]).sort_index()
for dept, row in summary.iterrows():
    print(f"{dept}:count={int(row['count'])},mean={float(row['mean']):.1f}")

ohe = pd.get_dummies(df["city"], drop_first=True)
print(f"ohe_cols={ohe.shape[1]}")
`,testCases:[{id:"tc-43-1",tier:"basic",label:"Impute single NA, aggregate 2 depts & 3 cities -> 2 OHE cols",stdin:`4
Eng,Chennai,120
Eng,Delhi,200
Sales,Chennai,NA
Sales,Mumbai,100
`,expectedStdout:`Eng:count=2,mean=160.0
Sales:count=2,mean=120.0
ohe_cols=2`},{id:"tc-43-2",tier:"edge",label:"Single unique city -> ohe_cols=0",stdin:`2
HR,Pune,80
HR,Pune,120
`,expectedStdout:`HR:count=2,mean=100.0
ohe_cols=0`},{id:"tc-43-3",tier:"stress",label:"All NA salaries gracefully default mean to 0.0",stdin:`2
Ops,BLR,NA
Ops,HYD,NA
`,expectedStdout:`Ops:count=2,mean=0.0
ohe_cols=1`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Data Leakage, Dummy Trap & Encoding Bugs",context:"Select ALL buggy lines below.",lines:["import pandas as pd",'df["color_id"] = df["color"].map({"Red": 1, "Blue": 2, "Green": 3})','X = pd.get_dummies(df["city"], drop_first=False)','df["sal"] = pd.to_numeric(df["sal"], errors="coerce")','df["sal"] = df["sal"].fillna(df["sal"].mean())'],acceptedLines:[1,2],explanation:"Line 2 forces artificial integer ordering (`Green > Red`) onto a **Nominal** color column (`One-Hot` needed!). Line 3 keeps all `K` dummy columns (`drop_first=False`), creating exact linear dependence (**Dummy Variable Trap**) for linear models!",fixSnippet:'ohe = pd.get_dummies(df[["color", "city"]], drop_first=True)',bugTag:"python-logic"},feynman:{question:"Explain Split-Apply-Combine in `groupby()`, why Nominal columns need One-Hot Encoding with `drop_first=True`, and how `Dask`/Sparse matrices solve datasets larger than RAM.",rubricKeywords:["split","nominal","ordinal","dummy","sparse","univariate"],sampleChecklist:["groupby splits into groups, applies agg functions, and combines results.","Nominal features lack order; drop_first=True removes 1 column to avoid multicollinearity.","Sparse matrices skip zeros, while Dask/chunking process data larger than memory."]},drawers:{oaPatterns:['Notice `groupby("k", as_index=False)` keeps the grouping column as a normal DataFrame column right away instead of pushing it into the row index!'],underTheHood:["Anscombe's Quartet famously has 4 tables with identical mean, variance, and correlation — reminding every engineer to run visual EDA plots alongside numbers."]}},{id:"ch-44",chapterNumber:16,trackId:11,language:"python",title:"Web Backends with Django: MVT, URL Routing, ORM, Forms & CSRF",subtitle:"virtualenv, startproject vs startapp, urls/views, Templates, Middleware, Migrations & CSRF security",mentalModel:"Think of Django **MVT** like a clean restaurant: **`urls.py`** is the host reading the URL and escorting the request to a table; the **View** (Python) fetches ingredients from the **Model** (SQL database via ORM), validates incoming order **Forms** (checking **CSRF** security stamps), and renders the **Template** HTML plate back to the browser!",keyTakeaways:['Django uses **MVT** (**Model-View-Template**): `Model` manages SQL tables via ORM, `View` handles Python business logic (`HttpRequest -> HttpResponse`), and `Template` handles HTML presentation (Django itself plays the "Controller" via URL routing).',"Project setup runs `django-admin startproject mysite` (global settings + root `urls.py`) and `python manage.py startapp blog` (modular feature app registered in `INSTALLED_APPS`).",'Templates use `{{ variable }}` for output (HTML-auto-escaped against XSS!) and `{% if %}...{% endif %}` / `{% for %}...{% endfor %}` tags; every `<form method="post">` MUST embed `{% csrf_token %}` so Middleware blocks forged cross-site POST attacks (**403 Forbidden**).',"Schema updates use two commands: `python manage.py makemigrations` (creates migration diff files from `models.py`) followed by `python manage.py migrate` (executes SQL on the DB); custom field validators raise `ValidationError`."],conceptSteps:[{title:"1. MVT Architecture, startproject vs startapp & Request Lifecycle",subtopics:["MVT (Model-View-Template) vs MVC","startproject vs startapp & INSTALLED_APPS","WSGI / ASGI & Middleware Hooks","urls.py Path Routing & View Function","render(request, template, context) -> HttpResponse"],analogy:"A **Project** is the whole shopping mall (`settings.py`, root `urls.py`); each **App** (`blog`, `users`) is an individual store plugged into `INSTALLED_APPS`.",explanation:'Django follows **MVT (Model-View-Template)** rather than traditional MVC: the **Model** talks to SQL tables via ORM, the **View** holds Python request-handling logic, the **Template** renders HTML, and Django\'s own URL dispatcher acts as the Controller. When an HTTP request arrives over WSGI or ASGI, it first passes through **Middleware** hooks (sessions, authentication, CSRF checks). Next, `urls.py` matches the path pattern and calls the matching **View** function, which queries **Models** (`Article.objects.filter(...)`) and returns `render(request, "list.html", context)` as an `HttpResponse`.',snippet:`# Classic Django project setup & MVT flow:
# python -m venv .venv && django-admin startproject shop
# python manage.py startapp catalog   (add 'catalog' to INSTALLED_APPS)

# In catalog/urls.py:
# path("items/<int:item_id>/", views.item_detail, name="detail")
mvt = {"Model": "DB ORM", "View": "Request Logic", "Template": "HTML UI"}
print("MVT Core:", mvt["View"])`,examples:[{label:"Normal: Simulating URL Dispatch to a View",code:`def item_detail(item_id):
    db = {1: "Keyboard", 2: "Mouse"}
    return f"200 OK -> {db[item_id]}" if item_id in db else "404 Not Found"

routes = {"items/1": lambda: item_detail(1), "items/2": lambda: item_detail(2)}
print(routes["items/1"]())`,expectedOutput:"200 OK -> Keyboard",whyItWorks:'The URL dispatcher matches `"items/1"` and invokes `item_detail(1)`, which fetches from the model layer and returns an HTTP response.'},{label:"Edge/Trap: Unregistered App / Missing Route Returns 404",code:`installed_apps = {"catalog"}
routes = {"/catalog/items/": "catalog.views.list_items"}

def dispatch(app, path):
    if app not in installed_apps or path not in routes:
        return "404 Not Found"
    return f"200 -> {routes[path]}"

print(dispatch("blog", "/blog/posts/"), "|", dispatch("catalog", "/catalog/items/"))`,expectedOutput:"404 Not Found | 200 -> catalog.views.list_items",whyItWorks:"Creating an app with `startapp` without adding it to `INSTALLED_APPS` and `urls.py` causes Django to miss its routes and models."},{label:"Real Mini-Scenario: Middleware Pipeline Wrapping View Execution",code:`def auth_middleware(req):
    if not req.get("user"):
        return 401, "Login required"
    return 200, f"Welcome {req['user']}"

print(auth_middleware({"path": "/dash"}))
print(auth_middleware({"path": "/dash", "user": "Asha"}))`,expectedOutput:`(401, 'Login required')
(200, 'Welcome Asha')`,whyItWorks:"Middleware intercepts every incoming request before the View runs, short-circuiting unauthenticated requests cleanly."}],symbolBreakdown:[{symbol:"startproject vs startapp",meaning:"Creates site container vs modular reusable feature app"},{symbol:"Middleware",meaning:"Request/response hooks wrapping views (Auth, Security, CSRF)"},{symbol:"render(req, tmpl, ctx)",meaning:"Binds context dict into HTML template and returns HttpResponse"}],rememberHook:"MVC Controller == Django URL Dispatcher + Framework; Django View == MVC Controller logic!",checkQuestion:"What is the difference between `startproject` and `startapp`, and in what order do Middleware, `urls.py`, and Views run? Ready for Topic 2?"},{title:"2. Templates, Auto-Escaping & CSRF Security (403 Protection)",subtopics:["{{ expr }} Auto-Escaped Variables","XSS Prevention on Untrusted Text","{% for %} & {% if %} Control Tags","{% csrf_token %} on POST Forms","CsrfViewMiddleware & 403 Forbidden"],analogy:"`{% csrf_token %}` acts like an unforgeable cinema ticket stub tied to the user's session — an attacker website cannot guess that secret token when tricking a user's browser into posting!",explanation:"Inside Django HTML templates, double braces `{{ post.title }}` print variables and automatically HTML-escape special characters (`<` becomes `&lt;`), neutralizing `<script>` Cross-Site Scripting (XSS) injections by default. Brace-percent tags like `{% for p in posts %} ... {% endfor %}` and `{% if %} ... {% endif %}` handle control flow. On every state-changing `POST`, `PUT`, or `DELETE` HTML form, you MUST include `{% csrf_token %}`: Django's `CsrfViewMiddleware` verifies the token against the session cookie and immediately rejects forged requests with HTTP **`403 Forbidden`** before your view executes.",snippet:`# Example Django template snippet:
html_template = """
<form method="post" action="/create">
  {% csrf_token %}
  {% for field in form %}
    <label>{{ field.label }}</label> {{ field }}
  {% endfor %}
</form>
"""
print("CSRF protected:", "csrf_token" in html_template)`,examples:[{label:"Normal: Rendering Auto-Escaped Template Output",code:`import html

def render_greeting(username):
    safe = html.escape(username)
    return f"<h1>Hello, {safe}</h1>"

print(render_greeting("Asha"))`,expectedOutput:"<h1>Hello, Asha</h1>",whyItWorks:"Clean strings render normally inside `{{ username }}` HTML slots."},{label:"Edge/Trap: Auto-Escaping Neutralizes Script Tags + Missing CSRF 403",code:`import html

xss_input = "<script>alert(1)<\/script>"
print("Escaped:", html.escape(xss_input))

def csrf_check(method, token, expected):
    if method == "POST" and token != expected:
        return 403
    return 200

print("Missing CSRF status:", csrf_check("POST", None, "sec123"))`,expectedOutput:`Escaped: &lt;script&gt;alert(1)&lt;/script&gt;
Missing CSRF status: 403`,whyItWorks:"Auto-escaping turns `<script>` into inert text entities, while `CsrfViewMiddleware` rejects `POST` payloads missing the session token with `403`."},{label:"Real Mini-Scenario: Form Post Verification Before Mutating State",code:`session_token = "tok_9f8a"
post_req = {"method": "POST", "csrfmiddlewaretoken": "tok_9f8a", "title": "Note"}

if post_req["csrfmiddlewaretoken"] == session_token:
    print("201 Saved:", post_req["title"])
else:
    print("403 Forbidden")`,expectedOutput:"201 Saved: Note",whyItWorks:"Only when the submitted hidden form token matches the user's session token does the server allow the write to proceed."}],symbolBreakdown:[{symbol:"{{ expr }}",meaning:"Template variable interpolation (auto-HTML-escaped against XSS!)"},{symbol:"{% tag %}",meaning:"Template logic tag (`for`, `if`, `csrf_token`, `extends`)"},{symbol:"{% csrf_token %}",meaning:"Hidden cryptographic token preventing Cross-Site Request Forgery (403 if missing)"}],rememberHook:"Double braces `{{ }}` = auto-escaped variable; `{% %}` = logic tag; missing CSRF on POST -> `403 Forbidden`!",checkQuestion:"Why does `{{ user_input }}` stop basic XSS, and what status code does Django return if `{% csrf_token %}` is missing from a POST form? Ready for Topic 3?"},{title:"3. Models, ORM Queries & Two-Step Migrations",subtopics:["models.Model Fields & ForeignKey","admin.site.register() Instant Admin","makemigrations (Versioned Diff File)","migrate (Execute SQL DDL)","ORM .filter() & .order_by()"],analogy:"`makemigrations` writes the architectural blueprint (`0001_initial.py`); `migrate` actually pours the concrete SQL tables into SQLite or PostgreSQL!",explanation:'Django Models define database tables as Python classes inheriting from `models.Model`, using typed fields like `CharField`, `IntegerField`, `ForeignKey`, and `DateTimeField`. Registering a model in `admin.py` via `admin.site.register(Article)` generates a ready-to-use admin interface automatically. Whenever you create or modify `models.py`, you MUST run two commands in sequence: `python manage.py makemigrations` generates the Python migration diff file, and `python manage.py migrate` runs the actual SQL `CREATE TABLE` or `ALTER TABLE` statements against your database. Afterward, the ORM lets you query without raw SQL via `Article.objects.filter(views__gte=100).order_by("-views")`.',snippet:`# Concept: models.py -> makemigrations -> migrate
class ArticleSchema:
    fields = {"title": "CharField(max_length=120)", "views": "IntegerField(default=0)"}

# Query equivalents in Django ORM:
# Article.objects.filter(views__gte=100).order_by("-views")
print("Fields:", list(ArticleSchema.fields.keys()))`,examples:[{label:"Normal: ORM Filter & Descending Sort via SQLite Backing",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE article(id INT PRIMARY KEY, title TEXT, views INT);
INSERT INTO article VALUES (1, 'Intro', 50), (2, 'ORM', 240), (3, 'CSRF', 120);
""")
# Equivalent to Article.objects.filter(views__gte=100).order_by("-views")
rows = db.execute("SELECT title, views FROM article WHERE views >= 100 ORDER BY views DESC").fetchall()
print(rows)`,expectedOutput:"[('ORM', 240), ('CSRF', 120)]",whyItWorks:'Django\'s ORM compiles `.filter(views__gte=100).order_by("-views")` into parameterized SQL `WHERE views >= 100 ORDER BY views DESC`.'},{label:"Edge/Trap: Forgetting migrate After Editing models.py",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE article(id INT PRIMARY KEY, title TEXT)")
# Developer added 'views' in models.py, ran makemigrations, FORGOT migrate!
try:
    db.execute("SELECT views FROM article")
except sqlite3.OperationalError as err:
    print("DB crash:", err)`,expectedOutput:"DB crash: no such column: views",whyItWorks:"`makemigrations` only creates the migration file; until `migrate` runs, the database table still lacks the new column."},{label:"Real Mini-Scenario: Two-Step Migration Workflow Simulation",code:`import sqlite3

db = sqlite3.connect(":memory:")
migrations = [
    ("0001_initial", "CREATE TABLE post(id INTEGER PRIMARY KEY, title TEXT);"),
    ("0002_add_views", "ALTER TABLE post ADD COLUMN views INTEGER DEFAULT 0;"),
]
for name, sql in migrations:
    db.execute(sql)
db.execute("INSERT INTO post(title, views) VALUES ('Django', 15)")
print(db.execute("SELECT title, views FROM post").fetchall())`,expectedOutput:"[('Django', 15)]",whyItWorks:"Applying numbered migrations sequentially brings the database schema cleanly from `0001_initial` to `0002_add_views` without losing existing tables."}],symbolBreakdown:[{symbol:"models.Model",meaning:"ORM base class mapping Python classes to relational DB tables"},{symbol:"makemigrations",meaning:"Diffs models.py changes into versioned Python migration files"},{symbol:"migrate",meaning:"Executes pending migrations as real SQL DDL on database"},{symbol:".filter(x__gte=100)",meaning:"ORM lookup translating `__gte` into `>= 100` SQL safely"}],rememberHook:"Edit `models.py` -> `makemigrations` (record diff) -> `migrate` (apply SQL to DB)!",checkQuestion:"What breaks if you run `makemigrations` without running `migrate` afterward, and how does `views__gte=100` translate to SQL? Ready for Topic 4?"},{title:"4. Forms & Custom clean() Validators (ValidationError)",subtopics:["forms.Form & ModelForm Lifecycle","form.is_valid() & cleaned_data","Custom clean_<field>() Methods","Raising ValidationError Safely","HTTP 400 vs 201 / 302 Responses"],analogy:"Never trust HTML `minlength` in the browser (anybody can edit DevTools!) — Forms re-run `is_valid()` and custom `clean_<field>()` on the server before touching the DB.",explanation:'Django `forms.Form` and `ModelForm` sanitize and validate untrusted POST payloads via `form.is_valid()`. Built-in field types parse strings into Python ints, booleans, or dates, and writing `def clean_title(self):` lets you inspect `self.cleaned_data["title"]` and raise `forms.ValidationError("...")` if domain rules fail. Crucially, `cleaned_data` is only populated after validation succeeds! Only when `is_valid()` returns `True` should your view save the record and return HTTP **`201 Created`** (or `302 Redirect`), returning HTTP **`400 Bad Request`** (or re-rendering form errors) when validation fails.',snippet:`class ValidationError(Exception):
    pass

def validate_article_title(title):
    cleaned = title.strip()
    if len(cleaned) < 3:
        raise ValidationError("Title must be at least 3 chars")
    return cleaned

print("Clean:", validate_article_title("  Django Guide  "))`,examples:[{label:"Normal: Validating & Normalizing Title via clean_title",code:`class ValidationError(Exception):
    pass

def clean_title(raw):
    val = raw.strip()
    if len(val) < 3:
        raise ValidationError("Too short")
    return val

print("Saved:", clean_title("  ORM Basics  "))`,expectedOutput:"Saved: ORM Basics",whyItWorks:"`clean_title` strips leading/trailing whitespace, passes the length check, and returns the normalized value for `cleaned_data`."},{label:"Edge/Trap: Whitespace-Only Input Bypasses Naive len(raw) Check",code:`class ValidationError(Exception):
    pass

def clean_title(raw):
    val = raw.strip()
    if len(val) < 3:
        raise ValidationError("Title must have >= 3 non-space chars")
    return val

try:
    clean_title("     ")
except ValidationError as err:
    print("400 Bad Request ->", err)`,expectedOutput:"400 Bad Request -> Title must have >= 3 non-space chars",whyItWorks:'Five spaces have `len("     ") == 5`, so `.strip()` before checking length is essential to stop empty titles from entering the database.'},{label:"Real Mini-Scenario: Full Server-Side Form Validation Pipeline",code:`def submit_form(payload):
    errors = {}
    email = payload.get("email", "").strip()
    age = payload.get("age", 0)
    if "@" not in email:
        errors["email"] = "Invalid email"
    if not isinstance(age, int) or isinstance(age, bool) or age < 13:
        errors["age"] = "Must be 13+"
    return (400, errors) if errors else (201, {"email": email, "age": age})

print(submit_form({"email": "bad", "age": 10}))
print(submit_form({"email": "a@b.com", "age": 20}))`,expectedOutput:`(400, {'email': 'Invalid email', 'age': 'Must be 13+'})
(201, {'email': 'a@b.com', 'age': 20})`,whyItWorks:"Collecting field errors across all validators returns `400` with clear feedback on invalid input and `201` with `cleaned_data` on success."}],symbolBreakdown:[{symbol:"form.is_valid()",meaning:"Runs built-in types + custom clean_* checks -> True/False"},{symbol:"cleaned_data",meaning:"Normalized safe dictionary populated ONLY after validation succeeds"},{symbol:"ValidationError",meaning:"Standard Django exception attaching field-level error messages"}],rememberHook:"CSRF runs FIRST (`403` if bad); then Form validation (`400` on `ValidationError`); then Save (`201` / `302`)!",checkQuestion:"Why must server-side `clean_<field>()` run even when the HTML `<input>` already has `minlength`, and in what order do CSRF and Form validation run? Ready for Memory Trace & Lab 44?"}],memoryHooks:[{question:"What is the difference between `makemigrations` and `migrate`?",answer:"`makemigrations` generates Python schema migration files; `migrate` runs their SQL against the DB."},{question:"What HTTP error does Django return on a POST request missing a valid CSRF token?",answer:"`403 Forbidden` (blocked by `CsrfViewMiddleware` before the view even executes!)."},{question:"Contrast `{{ x }}` vs `{% if x %}` in Django Templates.",answer:"`{{ x }}` renders and auto-escapes a variable; `{% ... %}` executes control-flow/template tags."}],predictBeforeRun:{prompt:"Which two commands apply a newly added `published` column in `models.py` to your database?",brokenCode:`# Changed Article(models.Model) by adding: published = models.BooleanField(default=False)
# Now run in terminal:`,fixedCode:"python manage.py makemigrations && python manage.py migrate",options:["python manage.py runserver only","python manage.py migrate only","python manage.py makemigrations then python manage.py migrate","django-admin startapp models"],correctIndex:2,explanation:"Running `migrate` alone finds nothing new unless `makemigrations` first packages the `models.py` diff into a migration file!"},visualizerSteps:[{step:1,line:4,caption:"Request Middleware Pipeline: `POST /articles/create` hits `CsrfViewMiddleware` BEFORE reaching URL dispatcher/view -> `403` if token invalid.",codeExcerpt:'if method == "POST" and csrf != "1": return "403 CSRF_FAILED"',cells:[{id:"mw",name:"CsrfMiddleware",type:"hook",value:"PASS (token==1)",address:"0xD100",region:"stack",note:"Runs before view"}]},{step:2,line:8,caption:"URL Router maps `/articles/<slug>` dynamically and View runs Form validator (`ValidationError` -> `400`, success -> `201`).",codeExcerpt:'if path.startswith("/articles/"): slug = ...',cells:[{id:"rt",name:"Matched View",type:"str",value:"detail(slug)",address:"0xD140",region:"heap",note:"MVT dispatch"}]}],parsons:{prompt:"Order the Django POST handler lifecycle lines in exact execution sequence:",lines:['if csrf_token != "1": return "403 CSRF_FAILED"',"cleaned = title.strip()",'if len(cleaned) < 3: return "400 VALIDATION_ERROR"',"save_to_model(user, cleaned)",'return f"201 CREATED:{cleaned} by {user}"'],correctOrder:[0,1,2,3,4],hint:"Security Middleware (CSRF) -> Clean input -> Validate length -> Save ORM model -> 201 Response."},challenge:{title:"Web Backend Lab: MVT Router, CSRF Middleware & Form Validator",prompt:'Simulate a mini Django request dispatcher (`urls.py` + `CsrfMiddleware` + `View` + `Form` validator).\nRead integer `n`, then `n` lines formatted as `METHOD|PATH|CSRF_VALID|USER|TITLE`:\n- `GET /articles` -> `200 VIEW:articles`\n- `GET /articles/<slug>` (where `<slug>` is a non-empty single path segment containing no `/`) -> `200 VIEW:detail(<slug>)`\n- `POST /articles/create`:\n  1. If `CSRF_VALID != "1"` -> `403 CSRF_FAILED`\n  2. Else if `len(TITLE.strip()) < 3` -> `400 VALIDATION_ERROR`\n  3. Else -> `201 CREATED:<TITLE.strip()> by <USER>`\n- Everything else -> `404 NOT_FOUND`',starterFiles:{"main.py":`n = int(input())

def dispatch(method, path, csrf_valid, user, title):
    # TODO: handle GET /articles, GET /articles/<slug>, POST /articles/create (CSRF -> validate -> 201), else 404
    pass

for _ in range(n):
    m, p, c, u, t = input().split("|")
    print(dispatch(m, p, c, u, t))
`},solutionCode:`n = int(input())

def dispatch(method, path, csrf_valid, user, title):
    if method == "GET" and path == "/articles":
        return "200 VIEW:articles"
    if method == "GET" and path.startswith("/articles/"):
        slug = path[len("/articles/"):]
        if slug and "/" not in slug:
            return f"200 VIEW:detail({slug})"
        return "404 NOT_FOUND"
    if method == "POST" and path == "/articles/create":
        if csrf_valid != "1":
            return "403 CSRF_FAILED"
        cleaned = title.strip()
        if len(cleaned) < 3:
            return "400 VALIDATION_ERROR"
        return f"201 CREATED:{cleaned} by {user}"
    return "404 NOT_FOUND"

for _ in range(n):
    m, p, c, u, t = input().split("|")
    print(dispatch(m, p, c, u, t))
`,testCases:[{id:"tc-44-1",tier:"basic",label:"Route dispatch, dynamic slug & valid CSRF POST creation",stdin:`4
GET|/articles|0|anon|
GET|/articles/numpy-101|0|anon|
POST|/articles/create|0|raj|My Guide
POST|/articles/create|1|raj|  Django MVT  
`,expectedStdout:`200 VIEW:articles
200 VIEW:detail(numpy-101)
403 CSRF_FAILED
201 CREATED:Django MVT by raj`},{id:"tc-44-2",tier:"edge",label:"Whitespace-only title fails server ValidationError",stdin:`2
POST|/articles/create|1|ana|  hi 
GET|/articles/a/b|1|ana|
`,expectedStdout:`400 VALIDATION_ERROR
404 NOT_FOUND`},{id:"tc-44-3",tier:"stress",label:"Wrong HTTP method on /articles/create + empty trailing slash",stdin:`2
GET|/articles/|1|dev|
PUT|/articles/create|1|dev|Valid Title
`,expectedStdout:`404 NOT_FOUND
404 NOT_FOUND`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Django MVT & Form Security Bugs",context:"Select ALL buggy patterns in this conceptual Django view/template snippet.",lines:['# POST form HTML: <form method="post" action="/pay/">','#     <input name="amount">',"# </form>","def pay_view(request):",'    amt = int(request.POST["amount"])  # accepts negative values & skips Form','    return HttpResponse(f"Paid {amt}")'],acceptedLines:[0,4],explanation:'Line 1 omits `{% csrf_token %}` inside a POST form (fails CSRF protection / causes `403`); Line 5 trusts raw `request.POST["amount"]` without `Form.is_valid()` / non-negative validation (`ValueError` or negative transfer bug!).',fixSnippet:'<form method="post">{% csrf_token %}{{ form.as_p }}</form>',bugTag:"python-logic"},feynman:{question:"Trace a Django POST request from browser URL through Middleware (`csrf_token`), View, Form `ValidationError`, and ORM Models (`makemigrations` vs `migrate`).",rubricKeywords:["mvt","urls","middleware","csrf","makemigrations","migrate"],sampleChecklist:["urls.py maps paths to Views; Models manage SQL via ORM; Templates render auto-escaped HTML.","CsrfViewMiddleware rejects forged POSTs missing csrf_token with 403.","makemigrations creates schema diff files; migrate executes SQL on the database."]},drawers:{oaPatterns:["Classic Backend Interview Q: Why return `redirect()` (`302`) instead of directly rendering HTML after a successful `POST`? To follow the **PRG (Post/Redirect/Get)** pattern so hitting Refresh doesn't charge a user twice!"],underTheHood:["Django's ORM evaluates QuerySets lazily: `qs = Article.objects.filter(...)` triggers ZERO SQL queries until you iterate, slice, or call `len(qs)` / `list(qs)`!"]}}],l=[{id:"ch-45",chapterNumber:17,trackId:12,language:"python",title:"DBMS Architecture, ER Modeling & Relational Keys",subtitle:"ANSI/SPARC 3-schema, Data Independence, ER/EER cardinality/ISA & Referential Integrity",mentalModel:"Think of an **ER Diagram** as the architectural blueprint of a building (Entities = rooms, Attributes = measurements, Relationships = hallways), and the **Relational Model** as pouring those rooms into rigid spreadsheet **Tables** connected by unbreakable **Primary Key -> Foreign Key** locks!",keyTakeaways:["DBMS fixes flat-file drawbacks (redundancy, isolation, concurrent update anomalies, crash corruption) via centralized schema, Query Processor, Storage Manager, and **ANSI/SPARC 3-Schema Architecture** (External Views, Conceptual Schema, Internal Physical layout).","**Logical Data Independence** protects user views when conceptual tables change; **Physical Data Independence** protects conceptual schemas when disk storage/indexes change (far easier to achieve!).","Key hierarchy: **Superkey** (uniquely identifies rows, may hold extras) -> **Candidate Key** (minimal Superkey!) -> **Primary Key** (`NOT NULL` + unique, chosen by DBA) + **Alternate Keys** + **Foreign Key** (enforces Referential Integrity).","**Extended ER (EER)** adds `ISA` **Specialization/Generalization** (attribute inheritance, disjoint vs overlapping, total vs partial completeness) and **Aggregation** (treating a relationship set as a higher-level entity)."],conceptSteps:[{title:"1. File Systems vs DBMS & ANSI/SPARC 3-Schema Architecture",subtopics:["Flat-File Drawbacks (Redundancy & Anomalies)","ANSI/SPARC 3-Schema (External, Conceptual, Internal)","Logical vs Physical Data Independence","Query Processor (DDL/DML Compiler & Eval)","Storage Manager (Buffer, File, Auth, Transaction)"],analogy:"Storing records in scattered CSV files causes duplication and contradictions when someone changes an address in one file but not another — a DBMS acts as one guarded, synchronized vault!",explanation:"Flat-file systems suffer from data redundancy, isolation, concurrent update anomalies, and partial-write crashes. A **DBMS** separates data from application programs using the **ANSI/SPARC 3-Schema Architecture**. At the top sits the **External Level** (custom role-based Views hiding sensitive columns). In the middle sits the **Conceptual (Logical) Level** (tables, data types, keys, and integrity constraints). At the bottom sits the **Internal (Physical) Level** (heap files, B+ tree pages, and disk blocks). **Physical Data Independence** lets DBAs add indexes or move storage without touching queries (easy to achieve), while **Logical Data Independence** shields user Views when tables split or evolve. Inside the engine, the **Query Processor** parses DDL/DML and optimizes plans, while the **Storage Manager** coordinates the Buffer Pool, File allocation, Authorization, and Transactions.",snippet:`layers = [
    "External Level (Views / Role Filters)",
    "Conceptual Level (Tables, Keys, Constraints)",
    "Internal Level (Heap Files, B+ Trees, Disk Pages)",
]
print("Insulates physical tuning:", layers[1])`,examples:[{label:"Normal: External View Insulating Users from Table Details",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE emp(id INT PRIMARY KEY, name TEXT, salary INT);
INSERT INTO emp VALUES (1, 'Asha', 90000), (2, 'Ben', 80000);
CREATE VIEW public_dir AS SELECT id, name FROM emp;
""")
print(db.execute("SELECT * FROM public_dir").fetchall())`,expectedOutput:"[(1, 'Asha'), (2, 'Ben')]",whyItWorks:"The External View `public_dir` exposes only `(id, name)` while keeping `salary` hidden inside the Conceptual table."},{label:"Edge/Trap: Physical Data Independence via Index Creation",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users(id INT PRIMARY KEY, email TEXT)")
db.execute("INSERT INTO users VALUES (1, 'a@x.com'), (2, 'b@x.com')")
db.execute("CREATE INDEX idx_email ON users(email)")  # Physical layer change only!
print(db.execute("SELECT id FROM users WHERE email = 'b@x.com'").fetchone())`,expectedOutput:"(2,)",whyItWorks:"Adding a physical B-Tree index changes the Internal layer only — existing SQL queries keep running untouched (**Physical Data Independence**)."},{label:"Real Mini-Scenario: Logical Data Independence During Table Split",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE stu_core(id INT PRIMARY KEY, name TEXT);
CREATE TABLE stu_contact(id INT PRIMARY KEY, city TEXT);
INSERT INTO stu_core VALUES (1, 'Ria');
INSERT INTO stu_contact VALUES (1, 'Pune');
CREATE VIEW student_view AS
  SELECT c.id, c.name, k.city FROM stu_core c JOIN stu_contact k USING(id);
""")
print(db.execute("SELECT * FROM student_view").fetchall())`,expectedOutput:"[(1, 'Ria', 'Pune')]",whyItWorks:"Even after splitting `student` into two normalized tables at the Conceptual layer, redefining the External `student_view` keeps client queries unbroken."}],symbolBreakdown:[{symbol:"Physical Independence",meaning:"Change indexes/disk layout without rewriting table schemas or queries"},{symbol:"Logical Independence",meaning:"Add/split tables without breaking External Views"},{symbol:"Storage Manager",meaning:"Coordinates Buffer Pool, File allocation, Auth & Transactions"}],rememberHook:"External (Views) -> Conceptual (Logical Tables) -> Internal (Physical Disk Blocks); Physical Independence is easiest!",checkQuestion:"How do Logical Data Independence and Physical Data Independence differ across the 3 ANSI/SPARC layers? Ready for Topic 2?"},{title:"2. ER Modeling & Extended ER (Cardinalities, Weak Entities, ISA)",subtopics:["Simple, Composite, Multivalued & Derived Attributes","Relationship Cardinality (1:1, 1:M, M:M)","Partial vs Total Participation","Weak Entities & Identifying Owners","EER ISA Specialization/Generalization & Aggregation"],analogy:"A **Weak Entity** (like `OrderItem` or `Dependent`) has no standalone ID badge — it borrows identity from its **Identifying Owner** via a double-diamond identifying relationship!",explanation:"Entity-Relationship (ER) modeling maps real-world domains before creating SQL tables. Attributes can be Simple or Composite (`Name` split into `First` and `Last`), Single-valued or Multivalued (`{Phone}`, double oval), and Stored or Derived (`Age` computed from `DOB`, dashed oval). Relationships express **Cardinality** (`1:1`, `1:M`, `M:1`, `M:M`) and **Participation** (single line = Partial, double line = Total, meaning every `Employee` must belong to a `Department`). **Extended ER (EER)** adds `ISA` hierarchies — top-down **Specialization** (`Employee -> Engineer, Manager`, disjoint vs overlapping, total vs partial) and bottom-up **Generalization** — plus **Aggregation** to treat a relationship set itself as a higher-level entity.",snippet:`# ER-to-Relational Mapping Golden Rules:
# Regular Entity      -> Table with its PK
# Weak Entity         -> Table with Owner PK + Partial Key as composite PK
# 1:M Relationship    -> Put "1"-side PK as Foreign Key inside the "Many"-side table!
# M:M Relationship    -> Create a brand-new Junction Table(PK_A, PK_B)
print("1:M rule -> Foreign key goes on the MANY side!")`,examples:[{label:"Normal: Mapping a 1:M Relationship (Dept to Employee)",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE dept(did INT PRIMARY KEY, dname TEXT);
CREATE TABLE emp(eid INT PRIMARY KEY, ename TEXT, did INT REFERENCES dept(did));
INSERT INTO dept VALUES (10, 'Data');
INSERT INTO emp VALUES (1, 'Asha', 10), (2, 'Dev', 10);
""")
print(db.execute("SELECT ename FROM emp WHERE did = 10").fetchall())`,expectedOutput:"[('Asha',), ('Dev',)]",whyItWorks:"In `1:M` (`dept : emp`), placing `did` on the Many (`emp`) table avoids multivalued cells in `dept`."},{label:"Edge/Trap: Weak Entity Composite Primary Key",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE orders(oid INT PRIMARY KEY);
CREATE TABLE order_item(
  oid INT REFERENCES orders(oid),
  line_no INT,
  sku TEXT,
  PRIMARY KEY (oid, line_no)
);
INSERT INTO orders VALUES (100), (101);
INSERT INTO order_item VALUES (100, 1, 'Pen'), (101, 1, 'Book');
""")
print(db.execute("SELECT oid, line_no, sku FROM order_item").fetchall())`,expectedOutput:"[(100, 1, 'Pen'), (101, 1, 'Book')]",whyItWorks:"Partial key `line_no = 1` repeats across orders, so a Weak Entity MUST combine owner PK `oid` + partial key `line_no` as `(oid, line_no)`."},{label:"Real Mini-Scenario: M:M Junction Table (Students <-> Courses)",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE student(sid INT PRIMARY KEY, name TEXT);
CREATE TABLE course(cid TEXT PRIMARY KEY);
CREATE TABLE enroll(sid INT, cid TEXT, PRIMARY KEY(sid, cid));
INSERT INTO student VALUES (1, 'Kiran');
INSERT INTO course VALUES ('DB'), ('ML');
INSERT INTO enroll VALUES (1, 'DB'), (1, 'ML');
""")
print(db.execute("SELECT s.name, e.cid FROM student s JOIN enroll e USING(sid)").fetchall())`,expectedOutput:"[('Kiran', 'DB'), ('Kiran', 'ML')]",whyItWorks:"Because one student takes many courses and one course has many students (`M:M`), a dedicated `enroll(sid, cid)` junction table is mandatory."}],symbolBreakdown:[{symbol:"1:M Mapping",meaning:"Add PK of 1-side as Foreign Key in Many-side table"},{symbol:"M:M Mapping",meaning:"Cannot embed cleanly -> create dedicated junction table"},{symbol:"Weak Entity",meaning:"Total participation + partial key + owner PK = composite PK"},{symbol:"ISA Hierarchy",meaning:"EER specialization/generalization with attribute inheritance"}],rememberHook:"In `1:M`, the Foreign Key ALWAYS moves to the **Many (`M`)** side; `M:M` ALWAYS spawns a **junction table**!",checkQuestion:"Why does a Weak Entity need its Owner PK in its Primary Key, and how do `1:M` vs `M:M` map to SQL tables? Ready for Topic 3?"},{title:"3. Keys Hierarchy & Integrity Constraints",subtopics:["Superkey vs Candidate Key (Minimality)","Primary Key & Alternate Keys","Domain & Key Uniqueness Constraints","Entity Integrity (PK != NULL)","Referential Integrity & SQLite PRAGMA"],analogy:"Every `(ID, Email)` pair is a **Superkey** (too bulky); minimal `{ID}` and `{Email}` alone are **Candidate Keys**; pick `{ID}` as **Primary Key** and `{Email}` becomes an **Alternate Key**.",explanation:"A **Superkey** is any column set that uniquely identifies every row (including extra redundant columns). A **Candidate Key** is a minimal Superkey — removing any single column destroys uniqueness. The DBA picks one Candidate Key as the **Primary Key (PK)**, and the remaining Candidate Keys become **Alternate Keys**. Four constraints protect relational integrity: **Domain Constraints** enforce valid data types and ranges, **Entity Integrity** forbids `NULL` in any Primary Key column, **Key Uniqueness** rejects duplicate PK/`UNIQUE` keys, and **Referential Integrity** ensures every non-null **Foreign Key** matches an existing parent Primary Key.",snippet:`import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("PRAGMA foreign_keys = ON")  # CRITICAL in SQLite!
conn.execute("CREATE TABLE dept(id INT PRIMARY KEY, name TEXT)")
conn.execute("CREATE TABLE emp(id INT PRIMARY KEY, dept_id INT REFERENCES dept(id))")
conn.execute("INSERT INTO dept VALUES (1, 'CSE')")
conn.execute("INSERT INTO emp VALUES (101, 1)")
print(conn.execute("SELECT name FROM dept").fetchall())`,examples:[{label:"Normal: Enforcing Entity, Domain & Key Constraints",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE user(id INT PRIMARY KEY, email TEXT UNIQUE, age INT CHECK(age >= 0))")
db.execute("INSERT INTO user VALUES (1, 'a@b.com', 21)")
print(db.execute("SELECT * FROM user").fetchall())`,expectedOutput:"[(1, 'a@b.com', 21)]",whyItWorks:"`PRIMARY KEY` enforces Entity Integrity + uniqueness, `UNIQUE` preserves Alternate Key `email`, and `CHECK` enforces the domain constraint."},{label:"Edge/Trap: SQLite Ignores Foreign Keys Until PRAGMA foreign_keys = ON",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE dept(id INT PRIMARY KEY)")
db.execute("CREATE TABLE emp(id INT PRIMARY KEY, did INT REFERENCES dept(id))")
db.execute("INSERT INTO emp VALUES (1, 999)")  # Allowed silently before PRAGMA!
db.execute("PRAGMA foreign_keys = ON")
try:
    db.execute("INSERT INTO emp VALUES (2, 999)")
except sqlite3.IntegrityError as err:
    print("Blocked after PRAGMA:", err)`,expectedOutput:"Blocked after PRAGMA: FOREIGN KEY constraint failed",whyItWorks:"SQLite disables foreign key checks by default for backwards compatibility; `PRAGMA foreign_keys = ON` activates Referential Integrity enforcement."},{label:"Real Mini-Scenario: Distinguishing Superkey vs Minimal Candidate Key",code:`rows = [
    {"id": 1, "email": "a@x.com", "dept": "AI"},
    {"id": 2, "email": "b@x.com", "dept": "AI"},
]
def is_superkey(cols):
    seen = {tuple(r[c] for c in cols) for r in rows}
    return len(seen) == len(rows)

print("id+dept superkey?", is_superkey(["id", "dept"]))
print("dept alone superkey?", is_superkey(["dept"]))
print("id minimal?", is_superkey(["id"]) and not is_superkey([]))`,expectedOutput:`id+dept superkey? True
dept alone superkey? False
id minimal? True`,whyItWorks:"`{id, dept}` uniquely identifies rows (Superkey), but dropping `dept` leaves `{id}` still unique — proving `{id, dept}` is NOT minimal (not a Candidate Key)."}],symbolBreakdown:[{symbol:"Superkey vs Candidate Key",meaning:"Candidate Key is a MINIMAL Superkey (no removable column)"},{symbol:"Entity Integrity",meaning:"Primary Key attributes cannot contain NULL"},{symbol:"Referential Integrity",meaning:"Foreign Key must match an existing parent PK (or be NULL)"}],rememberHook:"Every Candidate Key is a Superkey, NOT vice versa! And SQLite ignores FKs until `PRAGMA foreign_keys = ON`!",checkQuestion:"Why is `{id, dept}` a Superkey yet NOT a Candidate Key, and what does `PRAGMA foreign_keys = ON` change in SQLite? Ready for Topic 4?"},{title:"4. Cascading Referential Actions (ON DELETE CASCADE / SET NULL)",subtopics:["ON DELETE RESTRICT / NO ACTION","ON DELETE CASCADE Auto-Cleanup","ON DELETE SET NULL Orphan Safe-Keep","ON UPDATE CASCADE Propagation"],analogy:"If a parent `Department` closes, should the DB **block** deletion (`RESTRICT`), **auto-delete** child records (`CASCADE`), or **clear** their FK (`SET NULL`)?",explanation:"When a child table declares `FOREIGN KEY (dept_id) REFERENCES dept(id)`, deleting or updating a referenced parent row needs an explicit rule. By default (`ON DELETE RESTRICT` or `NO ACTION`), the DBMS raises an `IntegrityError` if any child row points to that parent. Using **`ON DELETE CASCADE`** automatically deletes all referencing child rows whenever the parent row is deleted. Using **`ON DELETE SET NULL`** preserves the child records while setting their foreign key column to `NULL` (great when keeping historical orders after a user account is removed).",snippet:`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE dept(id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE emp(id INTEGER PRIMARY KEY, dept_id INTEGER REFERENCES dept(id) ON DELETE CASCADE);
INSERT INTO dept VALUES (10, 'AI');
INSERT INTO emp VALUES (1, 10), (2, 10);
DELETE FROM dept WHERE id = 10;
""")
print("Remaining emps:", db.execute("SELECT * FROM emp").fetchall())  # []`,examples:[{label:"Normal: ON DELETE CASCADE Cleans Child Rows",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE post(id INTEGER PRIMARY KEY);
CREATE TABLE comment(id INTEGER PRIMARY KEY, pid INTEGER REFERENCES post(id) ON DELETE CASCADE);
INSERT INTO post VALUES (1);
INSERT INTO comment VALUES (10, 1), (11, 1);
DELETE FROM post WHERE id = 1;
""")
print("Comments left:", db.execute("SELECT COUNT(*) FROM comment").fetchone()[0])`,expectedOutput:"Comments left: 0",whyItWorks:"Deleting `post(1)` cascades cleanly through the foreign key constraint and removes comments `10` and `11`."},{label:"Edge/Trap: Default RESTRICT Blocks Parent Deletion",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE dept(id INTEGER PRIMARY KEY);
CREATE TABLE emp(id INTEGER PRIMARY KEY, did INTEGER REFERENCES dept(id) ON DELETE RESTRICT);
INSERT INTO dept VALUES (5);
INSERT INTO emp VALUES (1, 5);
""")
try:
    db.execute("DELETE FROM dept WHERE id = 5")
except sqlite3.IntegrityError:
    print("Blocked: child emp still references dept 5")`,expectedOutput:"Blocked: child emp still references dept 5",whyItWorks:"`RESTRICT` refuses to delete the parent row while any referencing child row still exists."},{label:"Real Mini-Scenario: Preserving Audit Invoices via ON DELETE SET NULL",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE rep(id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE invoice(id INTEGER PRIMARY KEY, rep_id INTEGER REFERENCES rep(id) ON DELETE SET NULL, amt INT);
INSERT INTO rep VALUES (7, 'Sam');
INSERT INTO invoice VALUES (501, 7, 1200);
DELETE FROM rep WHERE id = 7;
""")
print("Invoice retained:", db.execute("SELECT * FROM invoice").fetchall())`,expectedOutput:"[(501, None, 1200)]",whyItWorks:"`ON DELETE SET NULL` removes the rep without destroying financial audit history, clearing `rep_id` to `NULL` (`None`)."}],symbolBreakdown:[{symbol:"PRAGMA foreign_keys = ON",meaning:"Activates real FK & cascade enforcement in SQLite"},{symbol:"ON DELETE CASCADE",meaning:"Deleting parent automatically deletes referencing child rows"},{symbol:"ON DELETE SET NULL",meaning:"Unlinks child FK cleanly without deleting child row"},{symbol:"ON DELETE RESTRICT",meaning:"Rejects parent deletion if any child row still references it"}],rememberHook:"In SQLite/Pyodide, ALWAYS run `PRAGMA foreign_keys = ON` first; choose `CASCADE` (delete children) vs `SET NULL` (keep children)!",checkQuestion:"When would you choose `ON DELETE SET NULL` over `ON DELETE CASCADE` in a real database schema? Ready for Memory Trace & Lab 45?"}],memoryHooks:[{question:"Differentiate Superkey vs Candidate Key.",answer:"A Superkey uniquely identifies tuples (may have redundant attributes); a Candidate Key is a minimal Superkey."},{question:"Where does the Foreign Key go when mapping a `1:M` ER relationship?",answer:"Always on the `M` (Many) side table, referencing the `1`-side Primary Key."},{question:"Why might SQLite allow inserting a bogus Foreign Key without error?",answer:"Because `PRAGMA foreign_keys = ON` is OFF by default per connection in SQLite!"}],predictBeforeRun:{prompt:"If `dept(id=1)` has 2 employees via `ON DELETE CASCADE`, what happens after `DELETE FROM dept WHERE id = 1` with `PRAGMA foreign_keys = ON`?",brokenCode:`# dept(1, 'CS'), emp(101, dept_id=1), emp(102, dept_id=1)
# DELETE FROM dept WHERE id = 1;`,fixedCode:"Both child employee rows are automatically deleted.",options:["Foreign key constraint error blocks DELETE","Employees stay with dept_id = 1","Both employees (101, 102) are automatically deleted too","Employees stay with dept_id = NULL"],correctIndex:2,explanation:"`ON DELETE CASCADE` propagates the parent deletion down to all referencing child rows cleanly."},visualizerSteps:[{step:1,line:3,caption:"`PRAGMA foreign_keys = ON` activates Referential Integrity: inserting `emp(dept_id=99)` when `dept 99` does not exist throws `IntegrityError`.",codeExcerpt:'INSERT INTO emp VALUES (5, "Bob", 99) -> FK_REJECT',cells:[{id:"fk",name:"FK Check (dept=99)",type:"Constraint",value:"REJECT (No parent!)",address:"0xE010",region:"stack",note:"Parent PK missing"}]},{step:2,line:7,caption:"`DELETE FROM dept WHERE id = 1` triggers `ON DELETE CASCADE`, removing linked child rows inside `emp`.",codeExcerpt:"DELETE FROM dept -> cascades to emp",cells:[{id:"cas",name:"Cascade Sweep",type:"Trigger",value:"Child rows deleted",address:"0xE050",region:"heap",note:"No orphan FKs left"}]}],parsons:{prompt:"Order the SQLite Python statements to enforce foreign keys and cascade deletes:",lines:["import sqlite3",'conn = sqlite3.connect(":memory:")','conn.execute("PRAGMA foreign_keys = ON")','conn.execute("CREATE TABLE dept(id INT PRIMARY KEY, name TEXT)")','conn.execute("CREATE TABLE emp(id INT PRIMARY KEY, dept_id INT REFERENCES dept(id) ON DELETE CASCADE)")'],correctOrder:[0,1,2,3,4],hint:"Import -> connect -> turn ON foreign_keys PRAGMA -> create parent table -> create child table referencing parent."},challenge:{title:"DBMS Lab 1: Relational Referential Integrity & ON DELETE CASCADE",prompt:"Using `sqlite3` in memory with **`PRAGMA foreign_keys = ON`**, create:\n- `dept(id INTEGER PRIMARY KEY, name TEXT NOT NULL)`\n- `emp(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept_id INTEGER NOT NULL REFERENCES dept(id) ON DELETE CASCADE)`\nRead integer `n`, then `n` commands:\n- `DEPT|<id>|<name>`: insert into `dept`\n- `EMP|<id>|<name>|<dept_id>`: try inserting into `emp`; if `sqlite3.IntegrityError` occurs, print `FK_REJECT:<id>`\n- `DEL_DEPT|<id>`: delete from `dept` where `id = <id>`\nFinally, query remaining employees joined with `dept` ordered by `emp.id ASC` and print `<emp_id>:<emp_name>:<dept_name>` (or `EMPTY` if none remain).",starterFiles:{"main.py":`import sqlite3

conn = sqlite3.connect(":memory:")
# TODO: enable PRAGMA foreign_keys = ON and create dept & emp tables

n = int(input())
for _ in range(n):
    parts = input().strip().split("|")
    cmd = parts[0]
    # TODO: handle DEPT, EMP (catch sqlite3.IntegrityError -> print FK_REJECT:<id>), DEL_DEPT

# TODO: SELECT emp.id, emp.name, dept.name FROM emp JOIN dept ON emp.dept_id = dept.id ORDER BY emp.id ASC
`},solutionCode:`import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("PRAGMA foreign_keys = ON")
conn.executescript("""
CREATE TABLE dept(
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL
);
CREATE TABLE emp(
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    dept_id INTEGER NOT NULL REFERENCES dept(id) ON DELETE CASCADE
);
""")

n = int(input())
for _ in range(n):
    parts = input().strip().split("|")
    cmd = parts[0]
    if cmd == "DEPT":
        conn.execute("INSERT INTO dept(id, name) VALUES (?, ?)", (int(parts[1]), parts[2]))
    elif cmd == "EMP":
        eid, ename, did = int(parts[1]), parts[2], int(parts[3])
        try:
            conn.execute("INSERT INTO emp(id, name, dept_id) VALUES (?, ?, ?)", (eid, ename, did))
        except sqlite3.IntegrityError:
            print(f"FK_REJECT:{eid}")
    elif cmd == "DEL_DEPT":
        conn.execute("DELETE FROM dept WHERE id = ?", (int(parts[1]),))

rows = conn.execute(
    "SELECT emp.id, emp.name, dept.name FROM emp JOIN dept ON emp.dept_id = dept.id ORDER BY emp.id ASC"
).fetchall()
if not rows:
    print("EMPTY")
else:
    for eid, ename, dname in rows:
        print(f"{eid}:{ename}:{dname}")
`,testCases:[{id:"tc-45-1",tier:"basic",label:"Valid FK insert, bad FK reject & cascade delete",stdin:`6
DEPT|1|CSE
DEPT|2|ECE
EMP|10|Asha|1
EMP|11|Vikram|99
EMP|12|Neha|2
DEL_DEPT|1
`,expectedStdout:`FK_REJECT:11
12:Neha:ECE`},{id:"tc-45-2",tier:"edge",label:"Deleting all parent departments leaves EMPTY table",stdin:`3
DEPT|5|AI
EMP|20|Rohan|5
DEL_DEPT|5
`,expectedStdout:"EMPTY"},{id:"tc-45-3",tier:"stress",label:"Duplicate Primary Key on EMP also raises IntegrityError cleanly",stdin:`4
DEPT|1|IT
EMP|1|Sam|1
EMP|1|Dup|1
EMP|2|Zoya|1
`,expectedStdout:`FK_REJECT:1
1:Sam:IT
2:Zoya:IT`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot SQLite FK & Parameterized SQL Bugs",context:"Select ALL buggy lines below.",lines:["import sqlite3",'db = sqlite3.connect(":memory:")','db.execute("CREATE TABLE c(id INT PRIMARY KEY, pid INT REFERENCES p(id))")',`name = "O'Reilly"`,`db.execute(f"INSERT INTO users VALUES ('{name}')")`],acceptedLines:[1,4],explanation:'Line 2 never runs `db.execute("PRAGMA foreign_keys = ON")`, so SQLite silently ignores every Foreign Key constraint! Line 5 uses string interpolation `f"...{name}..."` — crashing on quotes AND opening SQL Injection (`VALUES (?)`, `(name,)` fixes it!).',fixSnippet:`db.execute("PRAGMA foreign_keys = ON")
db.execute("INSERT INTO users VALUES (?)", (name,))`,bugTag:"python-logic"},feynman:{question:"Explain Physical vs Logical Data Independence, Candidate Key vs Superkey, and how 1:M vs M:M ER relationships convert into SQL tables.",rubricKeywords:["candidate","superkey","foreign","cascade","logical","physical"],sampleChecklist:["Physical independence changes disk/index layout without changing schema; logical protects views from schema edits.","Candidate key is a minimal superkey; Foreign Key enforces Referential Integrity.","1:M places PK on the Many side; M:M creates a separate junction table."]},drawers:{oaPatterns:["Always clarify: Entity Integrity = `PK != NULL`; Referential Integrity = `FK matches parent PK or is NULL`."],underTheHood:['Always pass parameters as tuples `execute("... WHERE id = ?", (x,))` — the SQL driver prepares and binds values outside SQL grammar, killing SQL Injection completely.']}},{id:"ch-46",chapterNumber:18,trackId:12,language:"python",title:"Relational Algebra, Calculus & SQL Query Translation",subtitle:"Select/Project/Rename, Set ops, Joins (Natural/Theta/Outer), Division (÷) & TRC/DRC",mentalModel:'SQL asks *what* you want; **Relational Algebra (RA)** is the assembly-language pipeline inside the DB query planner: filter rows horizontally (**Select `σ`**), slice columns vertically (**Project `π`**), glue matching tables (**Join `⋈`**), and check "every/all" requirements using **Division (`÷`)**!',keyTakeaways:["Core RA operators: **Selection $\\sigma_p(R)$** filters rows (`WHERE`), **Projection $\\pi_{cols}(R)$** selects & deduplicates columns (`SELECT DISTINCT`), **Rename $\\rho_x(R)$** aliases relations/columns (`AS`), plus **Cartesian Product $R \\times S$**, **Union $\\cup$**, and **Set Difference $-$** (requiring Union Compatibility: same arity & compatible column types).","Joins combine product + filter cleanly: **Theta Join $R \\bowtie_\\theta S$**, **Natural Join $R \\bowtie S$** (auto-matches shared column names and deduplicates them), and **Left / Right / Full Outer Joins** (preserving unmatched rows with `NULL` padding).",'**Relational Division ($R \\div S$)** answers "Find X associated with **EVERY** Y in $S$" (e.g., students enrolled in ALL required courses) — translated into SQL cleanly via **double `NOT EXISTS`** (or `GROUP BY ... HAVING COUNT(DISTINCT c) = (SELECT COUNT(*) FROM req)`).',"**Tuple Relational Calculus (TRC)** (`{t | P(t)}`) and **Domain Relational Calculus (DRC)** (`{<x, y> | P(x, y)}`) are **non-procedural** declarative counterparts to Relational Algebra; restrict formulas to **Safe Expressions** (finite answers only!)."],conceptSteps:[{title:"1. Unary & Binary Relational Algebra (σ, π, ρ, ∪, −, ×)",subtopics:["Selection σ (Horizontal Row Filter)","Projection π (Vertical Column Slice + Auto-Dedupe)","Rename ρ & Cartesian Product R × S","Set Union ∪, Intersection ∩ & Difference −","Union Compatibility Rule"],analogy:"`σ` is a horizontal row-scissors (`WHERE`); `π` is a vertical column-scissors (`SELECT DISTINCT`); `R × S` pairs EVERY row of `R` with EVERY row of `S`!",explanation:"Relational Algebra is a procedural set-based language underlying SQL query plans. Unary operators take one table: **Selection `σ_cond(R)`** keeps rows matching a predicate (`WHERE`), **Projection `π_cols(R)`** keeps only named columns (and because pure Relational Algebra works on mathematical Sets, `π` automatically removes duplicate rows just like `SELECT DISTINCT`!), and **Rename `ρ_x(R)`** aliases relations or columns. Binary operators combine two relations: **Cartesian Product `R × S`** pairs every row of `R` with every row of `S` (`|R| * |S|` rows), while **Union `∪`**, **Intersection `∩`**, and **Set Difference `−`** require **Union Compatibility** (same number of columns and compatible column domains).",snippet:`# SQL equivalents of Relational Algebra core ops:
# sigma_{age > 20}(Students)    -> SELECT * FROM Students WHERE age > 20;
# pi_{dept}(Students)           -> SELECT DISTINCT dept FROM Students;
# R - S (Set Difference)        -> SELECT id FROM R EXCEPT SELECT id FROM S;
r = {("A",), ("B",)}
s = {("B",)}
print("R - S =", r - s, "R x S size =", len(r) * len(s))`,examples:[{label:"Normal: Selection (σ) & Deduplicated Projection (π) in SQL",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE stu(id INT, dept TEXT, gpa REAL);
INSERT INTO stu VALUES (1,'AI',9.1), (2,'AI',8.2), (3,'SE',7.5);
""")
# pi_dept(sigma_{gpa > 8.0}(stu))
rows = db.execute("SELECT DISTINCT dept FROM stu WHERE gpa > 8.0").fetchall()
print(rows)`,expectedOutput:"[('AI',)]",whyItWorks:"`WHERE gpa > 8.0` performs Selection `σ`, and `SELECT DISTINCT dept` performs Set Projection `π` collapsing two `AI` rows into one."},{label:"Edge/Trap: Cartesian Product Size Explosion & Union Compatibility",code:`R = [(1, "A"), (2, "B"), (3, "C")]
S = [("X",), ("Y",)]
prod = [(r, s) for r in R for s in S]
print("Product rows:", len(prod), "| Union-compatible?", len(R[0]) == len(S[0]))`,expectedOutput:"Product rows: 6 | Union-compatible? False",whyItWorks:"`R × S` produces `3 * 2 = 6` tuples regardless of schema, whereas `R ∪ S` or `R − S` requires equal arity (`2 != 1` fails Union Compatibility)."},{label:"Real Mini-Scenario: Set Difference (R − S) for Unenrolled Students",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE all_stu(id INT); CREATE TABLE paid(id INT);
INSERT INTO all_stu VALUES (1),(2),(3);
INSERT INTO paid VALUES (1),(3);
""")
unpaid = db.execute("SELECT id FROM all_stu EXCEPT SELECT id FROM paid").fetchall()
print("Unpaid IDs:", unpaid)`,expectedOutput:"[(2,)]",whyItWorks:"SQL `EXCEPT` directly implements Relational Algebra Set Difference `all_stu − paid`."}],symbolBreakdown:[{symbol:"σ_cond(R)",meaning:"Selection: filters rows matching condition (SQL WHERE)"},{symbol:"π_cols(R)",meaning:"Projection: keeps columns & removes duplicate tuples (SELECT DISTINCT)"},{symbol:"R ∪ S / R − S",meaning:"Set Union & Set Difference (must share same arity & compatible domains)"},{symbol:"R × S",meaning:"Cartesian Product yielding |R| * |S| paired tuples"}],rememberHook:"`σ` = Rows (horizontal); `π` = Columns (vertical, auto-DISTINCT in pure RA); `∪`/`−` need Union Compatibility!",checkQuestion:"Why does pure Relational Algebra Projection `π` eliminate duplicates unlike plain `SELECT col`, and what does Union Compatibility require? Ready for Topic 2?"},{title:"2. Joins: Theta Join, Natural Join & Left/Right/Full Outer Joins",subtopics:["Theta Join (R ⋈_θ S) & Equijoin","Natural Join (R ⋈ S) Shared-Name Rule","Natural Join Degrading to R × S Trap","Left, Right & Full Outer Joins (NULL Padding)"],analogy:"Inner/Natural Joins drop orphan rows with no match; **Left Outer Join** keeps every row from the left table and fills unmatched right columns with `NULL`!",explanation:"A **Theta Join `R ⋈_θ S`** is simply `σ_θ(R × S)` — a Cartesian product filtered by a join condition `θ`. When `θ` equates columns with identical names across `R` and `S` and deduplicates those shared columns, it is a **Natural Join `R ⋈ S`**. Watch out for a classic exam trap: if `R` and `S` share NO column names, Natural Join matches on zero conditions and silently degrades into a full Cartesian Product `R × S`! When you must preserve unmatched rows instead of dropping them, use **Outer Joins** (`⟕` Left, `⟖` Right, `⟗` Full), which pad missing columns on the non-matching side with `NULL`.",snippet:`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE stu(id INT, name TEXT);
CREATE TABLE grade(id INT, marks INT);
INSERT INTO stu VALUES (1,'Asha'), (2,'Ben');
INSERT INTO grade VALUES (1, 95);
""")
print(db.execute("SELECT stu.name, grade.marks FROM stu LEFT JOIN grade USING(id)").fetchall())`,examples:[{label:"Normal: Natural Join vs Left Outer Join",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE stu(id INT, name TEXT);
CREATE TABLE grade(id INT, marks INT);
INSERT INTO stu VALUES (1,'Asha'), (2,'Ben');
INSERT INTO grade VALUES (1, 95);
""")
inner_res = db.execute("SELECT name, marks FROM stu NATURAL JOIN grade").fetchall()
left_res = db.execute("SELECT name, marks FROM stu LEFT JOIN grade USING(id)").fetchall()
print("Natural:", inner_res, "| Left:", left_res)`,expectedOutput:"Natural: [('Asha', 95)] | Left: [('Asha', 95), ('Ben', None)]",whyItWorks:"Natural Join drops `Ben` because he has no grade row, whereas `LEFT JOIN` keeps `Ben` with `marks = None` (`NULL`)."},{label:"Edge/Trap: Natural Join with Zero Shared Column Names Becomes R × S",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE a(x INT); CREATE TABLE b(y INT);
INSERT INTO a VALUES (1), (2);
INSERT INTO b VALUES (10), (20), (30);
""")
rows = db.execute("SELECT * FROM a NATURAL JOIN b").fetchall()
print("Row count:", len(rows), "| Sample:", rows[:2])`,expectedOutput:"Row count: 6 | Sample: [(1, 10), (1, 20)]",whyItWorks:"Because `a(x)` and `b(y)` share no column names, `NATURAL JOIN` returns all `2 * 3 = 6` Cartesian pairs."},{label:"Real Mini-Scenario: Finding Customers With Zero Orders via LEFT JOIN",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE cust(cid INT, name TEXT);
CREATE TABLE ord(oid INT, cid INT);
INSERT INTO cust VALUES (1,'Maya'), (2,'Leo');
INSERT INTO ord VALUES (100, 1);
""")
idle = db.execute("""
SELECT c.name FROM cust c LEFT JOIN ord o ON c.cid = o.cid
WHERE o.oid IS NULL
""").fetchall()
print("No-order customers:", idle)`,expectedOutput:"[('Leo',)]",whyItWorks:"A `LEFT JOIN` followed by `WHERE o.oid IS NULL` isolates left-table rows that had zero matches on the right."}],symbolBreakdown:[{symbol:"R ⋈ S (Natural Join)",meaning:"Matches on all shared column names automatically and dedupes them"},{symbol:"LEFT JOIN",meaning:"Keeps ALL left rows; puts NULL on missing right matches"},{symbol:"⋈_θ (Theta Join)",meaning:"Cartesian product filtered by arbitrary condition θ"}],rememberHook:"No shared column names -> Natural Join silently becomes `R × S` (`|R| * |S|` rows)! Use `LEFT JOIN` to keep unmatched rows.",checkQuestion:"What happens when two tables have no matching column names in a Natural Join, and how does `LEFT JOIN ... WHERE right.id IS NULL` find orphans? Ready for Topic 3?"},{title:"3. Relational Division (÷) & Double NOT EXISTS in SQL",subtopics:['Universal Quantification ("For ALL" / ÷)',"R(X, Y) ÷ S(Y) Semantics","Double NOT EXISTS Translation in SQL","GROUP BY + HAVING COUNT(DISTINCT) Alternative","Empty Divisor Edge Case"],analogy:'"Students who took **ALL** required courses" = "Students for whom **there does NOT exist** any required course they **did NOT** take!"',explanation:"Relational Division `R(X, Y) ÷ S(Y)` finds every `X` associated in `R` with **EVERY** `Y` present in `S` (for example, students enrolled in ALL required courses). Because SQL has no built-in `DIVIDE` operator, write `R ÷ S` cleanly using **double `NOT EXISTS`**: select each candidate `e1.student` such that there does NOT exist a required course `r` for which there does NOT exist an enrollment `(e1.student, r.course)`. Alternatively, when `enroll` has valid foreign keys into `req`, you can filter `WHERE course IN (SELECT course FROM req)`, group by `student`, and check `HAVING COUNT(DISTINCT course) = (SELECT COUNT(*) FROM req)`. Watch the edge case: if `req` is empty, double `NOT EXISTS` returns every student!",snippet:`-- Find students enrolled in EVERY course listed in req(course):
SELECT DISTINCT e1.student
FROM enroll e1
WHERE NOT EXISTS (
    SELECT 1 FROM req r
    WHERE NOT EXISTS (
        SELECT 1 FROM enroll e2
        WHERE e2.student = e1.student AND e2.course = r.course
    )
);`,examples:[{label:"Normal: Relational Division via Double NOT EXISTS in SQLite",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE req(course TEXT);
CREATE TABLE enroll(student TEXT, course TEXT);
INSERT INTO req VALUES ('DB'), ('OS');
INSERT INTO enroll VALUES ('Asha','DB'),('Asha','OS'),('Ben','DB');
""")
res = db.execute("""
SELECT DISTINCT e1.student FROM enroll e1
WHERE NOT EXISTS (
  SELECT 1 FROM req r WHERE NOT EXISTS (
    SELECT 1 FROM enroll e2 WHERE e2.student = e1.student AND e2.course = r.course
  )
)""").fetchall()
print("Took ALL required:", res)`,expectedOutput:"[('Asha',)]",whyItWorks:"`Asha` has enrollments for both `DB` and `OS`, whereas `Ben` is missing `OS` so the outer `NOT EXISTS` rejects `Ben`."},{label:"Edge/Trap: Extra Non-Required Courses Break Naive COUNT(*)",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE req(c TEXT); CREATE TABLE enr(s TEXT, c TEXT);
INSERT INTO req VALUES ('DB'), ('OS');
INSERT INTO enr VALUES ('Ben','DB'), ('Ben','AI'), ('Ben','DB'); -- 3 rows, missing OS!
""")
safe = db.execute("""
SELECT s FROM enr WHERE c IN (SELECT c FROM req)
GROUP BY s HAVING COUNT(DISTINCT c) = (SELECT COUNT(*) FROM req)
""").fetchall()
print("Safe COUNT(DISTINCT) result:", safe)`,expectedOutput:"Safe COUNT(DISTINCT) result: []",whyItWorks:"`Ben` had 3 rows (`DB`, `AI`, duplicate `DB`) yet missed `OS`; filtering `c IN (SELECT c FROM req)` and counting `DISTINCT c` prevents false positives."},{label:"Real Mini-Scenario: Suppliers Providing Every Critical Part",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE crit(part TEXT); CREATE TABLE sup(sid INT, part TEXT);
INSERT INTO crit VALUES ('CPU'),('RAM');
INSERT INTO sup VALUES (1,'CPU'),(1,'RAM'),(1,'SSD'),(2,'CPU');
""")
winners = db.execute("""
SELECT DISTINCT s1.sid FROM sup s1
WHERE NOT EXISTS (
  SELECT 1 FROM crit c WHERE NOT EXISTS (
    SELECT 1 FROM sup s2 WHERE s2.sid = s1.sid AND s2.part = c.part
  )
)""").fetchall()
print("Qualified suppliers:", winners)`,expectedOutput:"Qualified suppliers: [(1,)]",whyItWorks:"Supplier `1` supplies `CPU`, `RAM`, plus extra `SSD`; double `NOT EXISTS` verifies coverage of every required item in `crit`."}],symbolBreakdown:[{symbol:"R(X, Y) ÷ S(Y)",meaning:"Returns X values paired with EVERY Y value present in S"},{symbol:"Double NOT EXISTS",meaning:'Standard relational calculus "for all (∀)" SQL pattern'},{symbol:"COUNT(DISTINCT c)",meaning:"Alternative Division check after filtering c IN req"}],rememberHook:'`"For ALL"` in Relational Calculus/SQL = double negation (`NOT EXISTS ... NOT EXISTS`) or filtered `COUNT(DISTINCT)`!',checkQuestion:"Why can a naive `HAVING COUNT(*) = (SELECT COUNT(*) FROM req)` fail on duplicate or extra rows, and how does double `NOT EXISTS` solve Division? Ready for Topic 4?"},{title:"4. Tuple (TRC) & Domain Relational Calculus (DRC) + Safe Queries",subtopics:["Procedural RA vs Declarative Calculus","Tuple Relational Calculus {t | P(t)}","Domain Relational Calculus {<x, y> | P}","Quantifiers ∃ (EXISTS) & ∀ (FOR ALL)","Safe Expressions & Codd Equivalence Theorem"],analogy:"Relational Algebra tells the engine *steps to execute* (procedural); **Relational Calculus** writes mathematical set notation describing the desired *properties* (declarative)!",explanation:"In **Tuple Relational Calculus (TRC)**, variables represent entire tuples (rows), written `{t | t ∈ Student ∧ t.gpa > 8.5}`, using `∃` (there exists) and `∀` (for all). In **Domain Relational Calculus (DRC)**, variables range over single attribute values instead of whole rows, written `{<n> | ∃id, g (<id, n, g> ∈ Student ∧ g > 8.5)}`. An **unsafe expression** such as `{t | ¬(t ∈ Student)}` asks for every possible tuple NOT in the database — an infinite result! To prevent infinite answers, restrict formulas to **Safe Expressions** where every output value comes strictly from the database domain. By **Codd's Theorem**, Relational Algebra, Safe TRC, and Safe DRC all have identical expressive power.",snippet:`# Equivalence across RA, TRC, and SQL:
# RA : pi_{name}(sigma_{gpa > 8.5}(Student))
# TRC: {t.name | Student(t) AND t.gpa > 8.5}
# SQL: SELECT name FROM Student WHERE gpa > 8.5;
print("RA, Safe TRC, and Safe DRC have IDENTICAL expressive power (Codd Theorem)!")`,examples:[{label:"Normal: Translating TRC / DRC Predicates to Python Comprehensions",code:`students = [(1, "Asha", 9.1), (2, "Ben", 7.8), (3, "Ria", 8.9)]
# DRC: {<name> | exists id, gpa (<id, name, gpa> in students and gpa > 8.5)}
drc_out = [name for (_id, name, gpa) in students if gpa > 8.5]
print("DRC result:", drc_out)`,expectedOutput:"DRC result: ['Asha', 'Ria']",whyItWorks:"Unpacking `(_id, name, gpa)` mirrors DRC domain variables bound strictly to tuples inside `students` (safe expression)."},{label:"Edge/Trap: Unsafe Negation vs Bounded Safe Negation",code:`all_ids = {1, 2, 3}
banned = {2}
# UNSAFE: {x | x not in banned} -> infinite universe of integers!
# SAFE  : {x | x in all_ids and x not in banned}
safe_res = sorted(x for x in all_ids if x not in banned)
print("Bounded safe negation:", safe_res)`,expectedOutput:"Bounded safe negation: [1, 3]",whyItWorks:"Binding `x` with a positive domain predicate (`x in all_ids`) keeps the result finite, turning an unsafe formula into a safe query."},{label:"Real Mini-Scenario: Existential Quantifier (∃) Across Two Tables",code:`depts = [{"did": 10, "loc": "BLR"}, {"did": 20, "loc": "DEL"}]
emps = [{"name": "Asha", "did": 10}, {"name": "Dev", "did": 20}]
# TRC: {e.name | e in emps and exists d in depts (d.did == e.did and d.loc == "BLR")}
blr_emps = [e["name"] for e in emps if any(d["did"] == e["did"] and d["loc"] == "BLR" for d in depts)]
print("BLR staff:", blr_emps)`,expectedOutput:"BLR staff: ['Asha']",whyItWorks:"`any(...)` directly evaluates the existential quantifier `∃ d ∈ depts` matching the join condition."}],symbolBreakdown:[{symbol:"TRC {t | P(t)}",meaning:"Tuple Relational Calculus — variables bind to full rows"},{symbol:"DRC {<x,y> | P}",meaning:"Domain Relational Calculus — variables bind to individual column domains"},{symbol:"Unsafe Query",meaning:"E.g. NOT(R(t)) — produces infinite outside values (forbidden!)"},{symbol:"Codd Theorem",meaning:"RA, Safe TRC, and Safe DRC are equally expressive"}],rememberHook:"Codd's Theorem: Relational Algebra == Safe TRC == Safe DRC in expressive power; always bound negations for Safety!",checkQuestion:"What makes `{t | ¬(t ∈ Student)}` unsafe, and how do TRC and DRC differ in what their variables represent? Ready for Memory Trace & Lab 46?"}],memoryHooks:[{question:"Does pure Relational Algebra Projection `π` keep or drop duplicate rows?",answer:"Pure RA uses mathematical Sets, so `π` automatically eliminates duplicates (like `SELECT DISTINCT`)."},{question:"How do you write Relational Division ($R \\div S$) in SQL?",answer:'Double `NOT EXISTS`: "select X where NOT EXISTS required Y such that NOT EXISTS matching (X, Y) row" (or `GROUP BY ... HAVING COUNT = ...`).'},{question:"What is Codd's Completeness Theorem?",answer:"Relational Algebra, Safe Tuple Calculus (TRC), and Safe Domain Calculus (DRC) all share exact equal expressive power."}],predictBeforeRun:{prompt:"What happens if table `A` has `(3 rows)` and table `B` has `(4 rows)` with ZERO shared column names, and you run `SELECT * FROM A NATURAL JOIN B`?",brokenCode:`-- A(a_id, val) has 3 rows; B(b_id, tag) has 4 rows
SELECT COUNT(*) FROM A NATURAL JOIN B;`,fixedCode:"12 rows (Cartesian product A × B).",options:["Syntax Error","0 rows","7 rows","12 rows (full Cartesian product A x B)"],correctIndex:3,explanation:"When two tables share ZERO matching column names, `NATURAL JOIN` falls back cleanly to a full Cross Product (`3 * 4 = 12` rows)!"},visualizerSteps:[{step:1,line:4,caption:"Natural Join / Semijoin (`ANY`): `enroll JOIN req` matches any student taking `C1` OR `C2` (`Alice, Bob, Cara`).",codeExcerpt:"SELECT DISTINCT student FROM enroll JOIN req USING(course)",cells:[{id:"any",name:"Join Match",type:"Set",value:"{Alice, Bob, Cara}",address:"0xF010",region:"heap",note:"At least 1 required course"}]},{step:2,line:8,caption:"Relational Division (`ALL` = `enroll ÷ req`): Double `NOT EXISTS` checks every required course — only `Alice` took both `C1` and `C2`!",codeExcerpt:"WHERE NOT EXISTS (req WHERE NOT EXISTS (enroll))",cells:[{id:"all",name:"Division Result",type:"Set",value:"{Alice}",address:"0xF050",region:"heap",note:"Enrolled in EVERY req course"}]}],parsons:{prompt:"Arrange the SQL Relational Division query finding students taking ALL required courses:",lines:["SELECT DISTINCT s.student FROM enroll s","WHERE NOT EXISTS (","  SELECT 1 FROM req r WHERE NOT EXISTS (","    SELECT 1 FROM enroll e WHERE e.student = s.student AND e.course = r.course","  ));"],correctOrder:[0,1,2,3,4],hint:"Outer distinct student -> outer NOT EXISTS -> scan req r + inner NOT EXISTS -> match e.student and e.course."},challenge:{title:'DBMS Lab 2: SQL Join vs Relational Division ("At Least One" vs "ALL")',prompt:"Using `sqlite3` in memory, create:\n- `req(course TEXT PRIMARY KEY)`\n- `enroll(student TEXT, course TEXT, PRIMARY KEY(student, course))`\nRead:\n- Line 1: space-separated required course IDs (inserted into `req`)\n- Line 2: integer `m`, followed by `m` lines of `student,course` (insert with `INSERT OR IGNORE` into `enroll`)\nRun two SQL queries sorted alphabetically by `student` and print:\n1. `ANY:<comma-separated students or NONE>` — students taking AT LEAST ONE course in `req` (`INNER JOIN`)\n2. `ALL:<comma-separated students or NONE>` — students taking **EVERY** course in `req` (**Relational Division** `enroll ÷ req`! Hint: if `req` is non-empty, use double `NOT EXISTS` across `DISTINCT student FROM enroll`).",starterFiles:{"main.py":`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE req(course TEXT PRIMARY KEY);
CREATE TABLE enroll(student TEXT, course TEXT, PRIMARY KEY(student, course));
""")

req_courses = input().strip().split()
for c in req_courses:
    db.execute("INSERT OR IGNORE INTO req(course) VALUES (?)", (c,))

m = int(input())
for _ in range(m):
    stu, crs = input().strip().split(",")
    db.execute("INSERT OR IGNORE INTO enroll(student, course) VALUES (?, ?)", (stu, crs))

# TODO: Query 1 -> ANY (students taking >= 1 course in req, sorted ASC)
# TODO: Query 2 -> ALL (Relational Division: students taking EVERY course in req, sorted ASC)
`},solutionCode:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE req(course TEXT PRIMARY KEY);
CREATE TABLE enroll(student TEXT, course TEXT, PRIMARY KEY(student, course));
""")

req_courses = input().strip().split()
for c in req_courses:
    db.execute("INSERT OR IGNORE INTO req(course) VALUES (?)", (c,))

m = int(input())
for _ in range(m):
    stu, crs = input().strip().split(",")
    db.execute("INSERT OR IGNORE INTO enroll(student, course) VALUES (?, ?)", (stu, crs))

any_rows = [r[0] for r in db.execute(
    "SELECT DISTINCT e.student FROM enroll e JOIN req r ON e.course = r.course ORDER BY e.student ASC"
).fetchall()]

all_rows = [r[0] for r in db.execute("""
SELECT DISTINCT s.student
FROM enroll s
WHERE NOT EXISTS (
    SELECT 1 FROM req r
    WHERE NOT EXISTS (
        SELECT 1 FROM enroll e
        WHERE e.student = s.student AND e.course = r.course
    )
)
ORDER BY s.student ASC
""").fetchall()]

print("ANY:" + (",".join(any_rows) if any_rows else "NONE"))
print("ALL:" + (",".join(all_rows) if all_rows else "NONE"))
`,testCases:[{id:"tc-46-1",tier:"basic",label:"Natural Join vs Relational Division across 3 students",stdin:`C1 C2
5
Bob,C1
Alice,C1
Alice,C2
Cara,C2
Dave,C9
`,expectedStdout:`ANY:Alice,Bob,Cara
ALL:Alice`},{id:"tc-46-2",tier:"edge",label:"No student took every required course",stdin:`DB OS
3
Anu,DB
Raj,OS
Zed,ML
`,expectedStdout:`ANY:Anu,Raj
ALL:NONE`},{id:"tc-46-3",tier:"stress",label:"Extra electives do not break Relational Division match",stdin:`A B C
7
Meera,A
Meera,B
Meera,C
Meera,Z
Kabir,A
Kabir,B
Meera,C
`,expectedStdout:`ANY:Kabir,Meera
ALL:Meera`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Relational Algebra & Division Bugs",context:"Select ALL flawed SQL/RA queries below.",lines:["-- Goal: students enrolled in ALL required courses","SELECT student FROM enroll WHERE course IN (SELECT course FROM req);","-- Goal: safe TRC query","-- {t | NOT(t IN Student)}","SELECT DISTINCT student FROM enroll;"],acceptedLines:[1,3],explanation:"Line 2 uses `IN` which checks **ANY** (at least one) required course — NOT **ALL** required courses! Line 4 is an **Unsafe TRC expression** producing infinite tuples outside the `Student` relation.",fixSnippet:`SELECT DISTINCT s.student FROM enroll s WHERE NOT EXISTS (
  SELECT 1 FROM req r WHERE NOT EXISTS (
    SELECT 1 FROM enroll e WHERE e.student = s.student AND e.course = r.course));`,bugTag:"python-logic"},feynman:{question:"Explain how `σ`, `π`, `⋈`, and `÷` (Relational Division) work, why pure RA differs from SQL on duplicates, and what makes a TRC/DRC expression Unsafe.",rubricKeywords:["select","project","join","division","not exists","unsafe"],sampleChecklist:["Selection filters rows, Projection selects distinct columns, Natural Join matches shared columns.","Relational Division finds entities linked to EVERY target row via double NOT EXISTS.","Unsafe calculus expressions like NOT(R(t)) yield infinite results outside database domains."]},drawers:{oaPatterns:["Alternative SQL pattern for Division when `(student, course)` is unique: `SELECT e.student FROM enroll e JOIN req r USING(course) GROUP BY e.student HAVING COUNT(*) = (SELECT COUNT(*) FROM req)`."],underTheHood:["Relational Algebra Equivalence Rules let query optimizers push `σ` (selections) **below Joins** (`σ(R ⋈ S) ≡ σ(R) ⋈ S`), slashing intermediate row counts before expensive joins run!"]}},{id:"ch-47",chapterNumber:19,trackId:12,language:"python",title:"SQL Mastery: Constraints, Subqueries, Views, Triggers & PL/SQL",subtitle:"DDL/DML/TCL, WHERE vs HAVING, COUNT(*)/NULLs, Correlated EXISTS, Views, Triggers & Parse Lifecycle",mentalModel:"Think of a SQL query as an assembly line running **in reverse** of how you write it: `FROM/JOIN` builds rows -> `WHERE` filters individual rows -> `GROUP BY` buckets them -> `HAVING` filters whole buckets -> `SELECT` picks columns -> `ORDER BY` sorts! Meanwhile, **Triggers** attach automatic reaction scripts (`BEFORE`/`AFTER`) right onto table writes.",keyTakeaways:["SQL Sub-languages: **DDL** (`CREATE`, `ALTER`, `DROP`, `TRUNCATE` — structural), **DML** (`SELECT`, `INSERT`, `UPDATE`, `DELETE`), **DCL** (`GRANT`, `REVOKE`), and **TCL** (`COMMIT`, `ROLLBACK`, `SAVEPOINT`). Remember `DELETE` is row-logged & rollbackable; `TRUNCATE` resets pages quickly!","`COUNT(*)` counts ALL rows including `NULL`s; `COUNT(col)` skips `NULL`s; `COUNT(DISTINCT col)` counts unique non-null values! Filter single rows BEFORE grouping with **`WHERE`**, and aggregate buckets AFTER grouping with **`HAVING`**.","Set ops (`UNION` dedupes vs `UNION ALL` fast keep-all, `INTERSECT`, `MINUS`/`EXCEPT`); Correlated Subqueries re-run inner checks per outer row (`EXISTS` / `NOT EXISTS`, `IN`, `ANY`, `ALL`). **Views** restrict access (`WITH CHECK OPTION`, not always updatable if using joins/aggregates).","**PL/SQL** wraps procedural logic (`DECLARE`/`BEGIN`/`EXCEPTION`/`END`, `%TYPE`, cursors `%FOUND`/`%ROWCOUNT`, procedures `IN`/`OUT`, triggers `:OLD`/`:NEW`); SQL optimizers skip expensive **Hard Parsing** via Shared Pool **Soft Parses**."],conceptSteps:[{title:"1. Execution Order, WHERE vs HAVING & NULL Aggregate Traps",subtopics:["SQL Clause Execution Order (FROM -> LIMIT)","WHERE (Row Filter) vs HAVING (Group Filter)","SELECT Alias Visibility Trap","COUNT(*) vs COUNT(col) vs COUNT(DISTINCT)","NULL Skipping in SUM / AVG / MIN / MAX"],analogy:"You cannot filter `WHERE SUM(amt) > 500` because `WHERE` runs **BEFORE** `GROUP BY` even forms buckets — `HAVING` runs **AFTER**!",explanation:"Although SQL starts with `SELECT`, the engine actually evaluates clauses in this order: `FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT`. That execution order explains two classic bugs: `SELECT` column aliases cannot be referenced inside `WHERE` (because `SELECT` hasn't run yet!), and aggregate filters like `SUM(amt) > 500` belong in `HAVING` rather than `WHERE`. Also watch `NULL` behavior carefully: `COUNT(*)` counts every row including `NULL`s, whereas `COUNT(col)`, `SUM(col)`, `AVG(col)`, `MIN(col)`, and `MAX(col)` completely skip `NULL` rows — so `AVG(bonus)` divides by `COUNT(bonus)`, NOT total rows!",snippet:`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE emp(dept TEXT, bonus INT);
INSERT INTO emp VALUES ('AI', 100), ('AI', NULL), ('SE', 200);
""")
print(db.execute("SELECT COUNT(*), COUNT(bonus), AVG(bonus) FROM emp").fetchone())
# (3, 2, 150.0) -- AVG ignores NULL!`,examples:[{label:"Normal: WHERE Pre-Filter + GROUP BY + HAVING Post-Filter",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE sale(dept TEXT, amt INT);
INSERT INTO sale VALUES ('AI', 100), ('AI', 300), ('SE', 50), ('SE', 80);
""")
q = "SELECT dept, SUM(amt) FROM sale WHERE amt >= 60 GROUP BY dept HAVING SUM(amt) >= 200"
print(db.execute(q).fetchall())`,expectedOutput:"[('AI', 400)]",whyItWorks:"`WHERE amt >= 60` drops the `50` row first, `GROUP BY dept` sums the remaining rows (`AI: 400`, `SE: 80`), and `HAVING` keeps only `AI`."},{label:"Edge/Trap: COUNT(*) vs COUNT(col) vs AVG(col) With NULLs",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE score(v INT);
INSERT INTO score VALUES (10), (NULL), (20), (20);
""")
res = db.execute("SELECT COUNT(*), COUNT(v), COUNT(DISTINCT v), AVG(v) FROM score").fetchone()
print(res)`,expectedOutput:"(4, 3, 2, 16.666666666666668)",whyItWorks:"`COUNT(*)` sees 4 rows, `COUNT(v)` skips the `NULL` (3), `COUNT(DISTINCT v)` counts `{10, 20}` (2), and `AVG(v)` computes `(10+20+20)/3`."},{label:"Real Mini-Scenario: Replacing NULL with COALESCE Before Averaging",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE bonus(emp TEXT, val INT);
INSERT INTO bonus VALUES ('A', 300), ('B', NULL), ('C', 0);
""")
raw_avg, zero_avg = db.execute("SELECT AVG(val), AVG(COALESCE(val, 0)) FROM bonus").fetchone()
print("Skip NULL:", raw_avg, "| Treat NULL as 0:", zero_avg)`,expectedOutput:"Skip NULL: 150.0 | Treat NULL as 0: 100.0",whyItWorks:"`COALESCE(val, 0)` turns `NULL` into `0` before `AVG` divides across all 3 employees instead of only 2."}],symbolBreakdown:[{symbol:"COUNT(*) vs COUNT(col)",meaning:"COUNT(*) includes NULL rows; COUNT(col) skips NULLs"},{symbol:"WHERE vs HAVING",meaning:"WHERE filters raw rows pre-group; HAVING filters aggregated groups"},{symbol:"AVG(col)",meaning:"Divides sum by NON-NULL count (NOT COUNT(*))!"}],rememberHook:"`WHERE` filters rows BEFORE `GROUP BY`; `HAVING` filters buckets AFTER `GROUP BY`; `AVG` skips `NULL`!",checkQuestion:"Why does `AVG(col)` differ from `SUM(col) / COUNT(*)`, and why does `WHERE` reject aggregate functions? Ready for Topic 2?"},{title:"2. Subqueries (Correlated EXISTS), Set Ops & Updatable Views",subtopics:["Non-Correlated vs Correlated Subqueries","Short-Circuiting with EXISTS / NOT EXISTS","The NOT IN + NULL Silent Zero-Row Trap","UNION vs UNION ALL & INTERSECT / EXCEPT","Updatable vs Read-Only Views"],analogy:"`UNION ALL` simply glues two lists together fast (`O(n)`); `UNION` forces an extra sort or hash pass to remove duplicates.",explanation:"A **Non-correlated Subquery** (`WHERE sal > (SELECT AVG(sal) FROM emp)`) runs once independently, whereas a **Correlated Subquery** (`WHERE EXISTS (SELECT 1 FROM orders o WHERE o.cid = c.id)`) references the outer row (`c.id`) and short-circuits on the first match. Beware a notorious SQL trap: `x NOT IN (1, NULL)` evaluates `x != 1 AND x != NULL`, which becomes `UNKNOWN` under SQL three-valued logic and returns **ZERO rows**! Always prefer `NOT EXISTS` when the inner column can contain `NULL`. For Set operations, `UNION ALL` keeps all rows quickly while `UNION` deduplicates. **Views** encapsulate saved `SELECT`s (adding `WITH CHECK OPTION` validates inserts), but Views containing `GROUP BY`, `DISTINCT`, or multi-table joins are **non-updatable** directly.",snippet:`-- Trap: NOT IN returns ZERO rows if inner subquery contains even ONE NULL!
-- Safe replacement:
-- SELECT name FROM users u WHERE NOT EXISTS (SELECT 1 FROM banned b WHERE b.uid = u.id);
print("Prefer NOT EXISTS over NOT IN whenever nullable columns exist!")`,examples:[{label:"Normal: UNION vs UNION ALL Row Counts",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE a(x INT); CREATE TABLE b(x INT);
INSERT INTO a VALUES (1), (2);
INSERT INTO b VALUES (2), (3);
""")
u_dedup = db.execute("SELECT x FROM a UNION SELECT x FROM b").fetchall()
u_all = db.execute("SELECT x FROM a UNION ALL SELECT x FROM b").fetchall()
print("UNION:", len(u_dedup), "| UNION ALL:", len(u_all))`,expectedOutput:"UNION: 3 | UNION ALL: 4",whyItWorks:"`UNION` deduplicates shared `2` into 3 rows, whereas `UNION ALL` appends both result sets without deduplication."},{label:"Edge/Trap: NOT IN Returns 0 Rows When Subquery Has NULL",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE u(id INT); CREATE TABLE blk(id INT);
INSERT INTO u VALUES (1), (2), (3);
INSERT INTO blk VALUES (2), (NULL);
""")
bad = db.execute("SELECT id FROM u WHERE id NOT IN (SELECT id FROM blk)").fetchall()
good = db.execute("SELECT id FROM u WHERE NOT EXISTS (SELECT 1 FROM blk WHERE blk.id = u.id)").fetchall()
print("NOT IN:", bad, "| NOT EXISTS:", good)`,expectedOutput:"NOT IN: [] | NOT EXISTS: [(1,), (3,)]",whyItWorks:"`id != NULL` evaluates to `UNKNOWN`, poisoning the whole `AND` chain inside `NOT IN`; `NOT EXISTS` checks `blk.id = u.id` safely."},{label:"Real Mini-Scenario: Correlated Subquery Finding Above-Dept-Avg Earners",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE emp(name TEXT, dept TEXT, sal INT);
INSERT INTO emp VALUES ('A','AI',100), ('B','AI',200), ('C','SE',80), ('D','SE',90);
""")
top = db.execute("""
SELECT e.name FROM emp e
WHERE e.sal > (SELECT AVG(e2.sal) FROM emp e2 WHERE e2.dept = e.dept)
""").fetchall()
print("Above own dept avg:", top)`,expectedOutput:"[('B',), ('D',)]",whyItWorks:"The inner query recalculates average salary for each employee's own `e.dept` (`150` for AI, `85` for SE)."}],symbolBreakdown:[{symbol:"UNION vs UNION ALL",meaning:"UNION removes duplicates; UNION ALL keeps all rows faster"},{symbol:"NOT EXISTS vs NOT IN",meaning:"NOT EXISTS stays safe when subquery column can hold NULL"},{symbol:"Non-Updatable View",meaning:"Views with DISTINCT, GROUP BY, or Joins block direct DML writes"}],rememberHook:"`x NOT IN (1, NULL)` evaluates to UNKNOWN -> **0 rows**! Always use `NOT EXISTS` on nullable subqueries!",checkQuestion:"Why does `NOT IN` silently return zero rows when even one `NULL` appears in the subquery, and what makes a View non-updatable? Ready for Topic 3?"},{title:"3. PL/SQL Blocks, Cursors, Procedures & Triggers (BEFORE/AFTER)",subtopics:["PL/SQL Structure (DECLARE/BEGIN/EXCEPTION/END)","%TYPE Anchors & Explicit Cursors (%FOUND, %ROWCOUNT)","Stored Procedures (IN, OUT, IN OUT)","Triggers (BEFORE/AFTER + :OLD/:NEW)","SQLite CREATE TRIGGER Automation"],analogy:"A **Trigger** is a security camera wired directly to a table — even if an engineer runs an ad-hoc `INSERT` outside the app, `AFTER INSERT` automatically writes an audit log row!",explanation:"Procedural SQL extensions like Oracle/PostgreSQL **PL/SQL** wrap SQL inside `DECLARE ... BEGIN ... EXCEPTION ... END` blocks. Variables anchor to column types via `emp.sal%TYPE`, Explicit **Cursors** iterate multi-row queries (`OPEN`, `FETCH`, `CLOSE` with `%FOUND`, `%NOTFOUND`, `%ISOPEN`, `%ROWCOUNT`), and Stored Procedures accept `IN`, `OUT`, and `IN OUT` parameters. **Triggers** fire automatically `BEFORE` or `AFTER` an `INSERT`, `UPDATE`, or `DELETE`, inspecting `OLD` (`:OLD`) and `NEW` (`:NEW`) row values right inside the database engine (SQLite supports `CREATE TRIGGER` natively using `NEW.<col>` and `OLD.<col>`!).",snippet:`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE acct(id INT, bal INT);
CREATE TABLE log(msg TEXT);
CREATE TRIGGER trg_log AFTER INSERT ON acct
BEGIN
  INSERT INTO log VALUES ('OPEN:' || NEW.id || ':' || NEW.bal);
END;
INSERT INTO acct VALUES (7, 500);
""")
print(db.execute("SELECT * FROM log").fetchall())`,examples:[{label:"Normal: AFTER UPDATE Audit Trigger Recording OLD -> NEW",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE acct(id INT PRIMARY KEY, bal INT);
CREATE TABLE audit(txt TEXT);
CREATE TRIGGER trg_bal AFTER UPDATE OF bal ON acct
BEGIN
  INSERT INTO audit VALUES (OLD.bal || '->' || NEW.bal);
END;
INSERT INTO acct VALUES (1, 100);
UPDATE acct SET bal = 250 WHERE id = 1;
""")
print(db.execute("SELECT * FROM audit").fetchall())`,expectedOutput:"[('100->250',)]",whyItWorks:"The `AFTER UPDATE` trigger reads both `OLD.bal` and `NEW.bal` automatically whenever `acct.bal` changes."},{label:"Edge/Trap: BEFORE INSERT Trigger Raising Error to Block Bad Writes",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE item(id INT PRIMARY KEY, qty INT);
CREATE TRIGGER chk_qty BEFORE INSERT ON item
WHEN NEW.qty < 0
BEGIN
  SELECT RAISE(ABORT, 'negative qty blocked');
END;
""")
try:
    db.execute("INSERT INTO item VALUES (1, -5)")
except sqlite3.IntegrityError as err:
    print("Trigger blocked:", err)`,expectedOutput:"Trigger blocked: negative qty blocked",whyItWorks:"A `BEFORE` trigger can validate `NEW.qty` and call `RAISE(ABORT, ...)` to cancel invalid writes regardless of which client runs SQL."},{label:"Real Mini-Scenario: Cursor Batch Fetch Pattern in Python/SQLite",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("CREATE TABLE t(v INT); INSERT INTO t VALUES (10),(20),(30);")
cur = db.execute("SELECT v FROM t")
first_two = cur.fetchmany(2)
print("Fetched batch:", first_two, "| Remaining:", cur.fetchall())`,expectedOutput:"Fetched batch: [(10,), (20,)] | Remaining: [(30,)]",whyItWorks:"DB-API cursors mirror PL/SQL explicit cursors (`OPEN`/`FETCH`/`CLOSE`), streaming rows in bounded batches rather than loading everything at once."}],symbolBreakdown:[{symbol:"NEW / OLD (:NEW / :OLD)",meaning:"Access post-change / pre-change column values inside Triggers"},{symbol:"%TYPE / %ROWCOUNT",meaning:"PL/SQL column-type anchor & cursor row counter"},{symbol:"BEFORE vs AFTER Trigger",meaning:"BEFORE validates/modifies NEW; AFTER logs/propagates committed changes"}],rememberHook:"Triggers execute automatically inside the DB engine (`BEFORE` validates `NEW`; `AFTER` logs `OLD`/`NEW`) — zero app bypass possible!",checkQuestion:"Why use a `BEFORE` trigger vs an `AFTER` trigger, and what do `OLD` and `NEW` refer to on `INSERT`, `UPDATE`, and `DELETE`? Ready for Topic 4?"},{title:"4. Query Processing Lifecycle & Hard vs Soft Parse",subtopics:["Syntax & Semantic Checks","Shared Pool Plan Caching","Soft Parse (Cache Hit) vs Hard Parse (Cache Miss)","Cost-Based Optimizer (Stats & Join Order)","Row Source Generation & Execution"],analogy:"Reusing parameterized `WHERE id = ?` plans from the **Shared Pool** is like reading a cached GPS route (**Soft Parse**); building string-concatenated SQL forces full CPU re-routing (**Hard Parse**)!",explanation:"Every SQL query travels through a six-stage pipeline inside the engine. First comes the **Syntax Check** (valid SQL grammar), followed by the **Semantic Check** (tables, columns, and user privileges exist). Next, the engine hashes the SQL text to check the **Shared Pool**: a cache hit performs a fast **Soft Parse** reusing the compiled execution plan, whereas a cache miss triggers an expensive **Hard Parse**. During a Hard Parse, the **Cost-Based Optimizer** uses table statistics and histograms to choose between index scans vs full table scans and pick join order, hands the winning plan to **Row Source Generation**, and finally runs it in the **Execution Engine**. Parameterized bind variables (`?`) both maximize Soft Parses and block SQL Injection!",snippet:`# Parameterized queries maximize Soft Parses AND block SQL Injection:
sql_template = "SELECT * FROM orders WHERE cust = ?"
print("Cached plan key:", sql_template)`,examples:[{label:"Normal: Parameterized Binding Reuses One Plan Template",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("CREATE TABLE ord(id INT, cust TEXT); INSERT INTO ord VALUES (1,'Asha'),(2,'Ben');")
sql = "SELECT id FROM ord WHERE cust = ?"
print(db.execute(sql, ("Asha",)).fetchone(), db.execute(sql, ("Ben",)).fetchone())`,expectedOutput:"(1,) (2,)",whyItWorks:"Both queries share the exact same `sql` string with `?` bind parameters, maximizing plan cache reuse (**Soft Parse**)."},{label:"Edge/Trap: String Formatting Causes Hard Parses & SQL Injection",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("CREATE TABLE usr(name TEXT, role TEXT); INSERT INTO usr VALUES ('Asha','user'),('Root','admin');")
evil = "' OR '1'='1"
# Unsafe f-string alters query structure AND defeats plan caching:
bad = db.execute(f"SELECT name FROM usr WHERE name = '{evil}'").fetchall()
safe = db.execute("SELECT name FROM usr WHERE name = ?", (evil,)).fetchall()
print("Injected:", bad, "| Parameterized:", safe)`,expectedOutput:"Injected: [('Asha',), ('Root',)] | Parameterized: []",whyItWorks:"Parameter binding treats `evil` strictly as literal data after parsing, neutralizing SQL injection while keeping one cacheable SQL plan."},{label:"Real Mini-Scenario: Inspecting Optimizer Plan Choice via EXPLAIN QUERY PLAN",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("CREATE TABLE item(id INT PRIMARY KEY, tag TEXT); CREATE INDEX idx_tag ON item(tag);")
plan = db.execute("EXPLAIN QUERY PLAN SELECT id FROM item WHERE tag = 'sale'").fetchall()
print(plan[0][-1])`,expectedOutput:"SEARCH item USING INDEX idx_tag (tag=?)",whyItWorks:"The Optimizer chose `SEARCH ... USING INDEX idx_tag` instead of `SCAN item`, avoiding a full table scan."}],symbolBreakdown:[{symbol:"Soft Parse",meaning:"Query text + binds hit cached execution plan in Shared Pool"},{symbol:"Hard Parse",meaning:"Cache miss triggers full Optimizer cost search + plan generation"},{symbol:"Optimizer",meaning:"Uses table statistics to pick index vs full scan & join order"},{symbol:"WHERE col = ?",meaning:"Bind placeholder enabling Soft Parses AND blocking SQL injection"}],rememberHook:"Syntax -> Semantic -> Shared Pool (Soft vs Hard Parse) -> Optimizer -> Row Source Gen -> Execute; always use `?` binds!",checkQuestion:"Why do string-concatenated SQL queries hurt both Shared Pool Soft Parse rates and security? Ready for Memory Trace & Lab 47?"}],memoryHooks:[{question:"Why does `SELECT * FROM emp WHERE x NOT IN (SELECT y FROM t)` fail silently if `t.y` contains `NULL`?",answer:"SQL three-valued logic evaluates `x != NULL` as `UNKNOWN`, causing `NOT IN` to reject every row!"},{question:"Compare `DELETE` vs `TRUNCATE` vs `DROP`.",answer:"`DELETE` (DML) removes rows one-by-one and can `ROLLBACK`; `TRUNCATE` (DDL) deallocates all table pages fast; `DROP` deletes the entire schema + data."},{question:"Contrast a **Soft Parse** vs **Hard Parse**.",answer:"Soft Parse reuses an existing execution plan cached in the Shared Pool; Hard Parse must re-optimize join order & access paths from scratch."}],predictBeforeRun:{prompt:"Table `scores` has 4 rows: `(10), (NULL), (20), (30)`. What does `SELECT COUNT(*), COUNT(val), AVG(val) FROM scores` return?",brokenCode:`-- scores(val): 10, NULL, 20, 30
SELECT COUNT(*), COUNT(val), AVG(val) FROM scores;`,fixedCode:"(4, 3, 20.0)",options:["(4, 4, 15.0)","(4, 3, 20.0)","(3, 3, 20.0)","NULL"],correctIndex:1,explanation:"`COUNT(*)` counts all 4 rows (`4`), `COUNT(val)` skips `NULL` (`3`), and `AVG(val)` averages the 3 non-null numbers `(10+20+30)/3 = 20.0`!"},visualizerSteps:[{step:1,line:4,caption:"`CHECK(amount > 0)` rejects invalid negative/zero inserts BEFORE the row or trigger runs (`CHECK_REJECT`).",codeExcerpt:"amount INTEGER CHECK(amount > 0)",cells:[{id:"chk",name:"CHECK Guard",type:"Constraint",value:"amount > 0 verified",address:"0xE210",region:"stack",note:"Rejects <= 0"}]},{step:2,line:8,caption:"`AFTER INSERT ON orders` Trigger fires automatically per valid insert, writing `(NEW.cust, NEW.amount)` into `audit_log`.",codeExcerpt:"INSERT INTO audit_log VALUES (NEW.cust, NEW.amount)",cells:[{id:"trg",name:"Trigger audit_log",type:"AFTER INSERT",value:"Auto-logged row",address:"0xE250",region:"heap",note:"Runs inside DB engine"}]}],parsons:{prompt:"Order the SQL clauses matching logical execution and valid syntax:",lines:["SELECT cust, COUNT(*), SUM(amount) AS total","FROM orders","WHERE amount > 0","GROUP BY cust","HAVING SUM(amount) >= 100 ORDER BY total DESC;"],correctOrder:[0,1,2,3,4],hint:"SELECT -> FROM -> WHERE (row filter) -> GROUP BY -> HAVING + ORDER BY."},challenge:{title:"SQL Lab 3: CHECK Constraints, GROUP BY/HAVING & AFTER INSERT Trigger",prompt:"Using `sqlite3` in memory, set up:\n1. `orders(id INTEGER PRIMARY KEY AUTOINCREMENT, cust TEXT NOT NULL, amount INTEGER NOT NULL CHECK(amount > 0))`\n2. `audit_log(cust TEXT, amount INTEGER)`\n3. Trigger `trg_order_audit AFTER INSERT ON orders` that inserts `(NEW.cust, NEW.amount)` into `audit_log` automatically!\nRead Line 1: integer `min_total` (`HAVING` threshold), Line 2: integer `m`, then `m` lines of `BUY|<cust>|<amount>`:\n- Insert into `orders`; if `sqlite3.IntegrityError` (`CHECK` fails), print `CHECK_REJECT:<amount>`\nAfter processing all rows:\n- Print groups from `orders` matching `HAVING SUM(amount) >= min_total` ordered by `SUM(amount) DESC, cust ASC` as `<cust>:<count>:<sum>` (or `NO_VIP` if zero groups qualify).\n- Finally query `SELECT COUNT(*), COUNT(DISTINCT cust) FROM audit_log` and print `AUDIT:events=<count>,unique=<uniq>`.",starterFiles:{"main.py":`import sqlite3

db = sqlite3.connect(":memory:")
# TODO: create orders (with CHECK amount > 0), audit_log, and AFTER INSERT trigger trg_order_audit

min_total = int(input())
m = int(input())
for _ in range(m):
    _, cust, amt = input().strip().split("|")
    # TODO: INSERT INTO orders(cust, amount); on IntegrityError print f"CHECK_REJECT:{amt}"

# TODO: query orders GROUP BY cust HAVING SUM(amount) >= min_total ORDER BY SUM(amount) DESC, cust ASC
# TODO: query audit_log COUNT(*), COUNT(DISTINCT cust) and print AUDIT:events=...,unique=...
`},solutionCode:`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE orders(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cust TEXT NOT NULL,
    amount INTEGER NOT NULL CHECK(amount > 0)
);
CREATE TABLE audit_log(
    cust TEXT,
    amount INTEGER
);
CREATE TRIGGER trg_order_audit AFTER INSERT ON orders
BEGIN
    INSERT INTO audit_log(cust, amount) VALUES (NEW.cust, NEW.amount);
END;
""")

min_total = int(input())
m = int(input())
for _ in range(m):
    _, cust, amt = input().strip().split("|")
    try:
        db.execute("INSERT INTO orders(cust, amount) VALUES (?, ?)", (cust, int(amt)))
    except sqlite3.IntegrityError:
        print(f"CHECK_REJECT:{amt}")

groups = db.execute(
    """
    SELECT cust, COUNT(*), SUM(amount) AS total
    FROM orders
    GROUP BY cust
    HAVING SUM(amount) >= ?
    ORDER BY total DESC, cust ASC
    """,
    (min_total,),
).fetchall()

if not groups:
    print("NO_VIP")
else:
    for c, cnt, tot in groups:
        print(f"{c}:{cnt}:{tot}")

ev, uniq = db.execute("SELECT COUNT(*), COUNT(DISTINCT cust) FROM audit_log").fetchone()
print(f"AUDIT:events={ev},unique={uniq}")
`,testCases:[{id:"tc-47-1",tier:"basic",label:"CHECK rejection, HAVING ranking & Trigger verification",stdin:`150
5
BUY|Riya|100
BUY|Aman|200
BUY|Riya|-20
BUY|Riya|80
BUY|Dev|50
`,expectedStdout:`CHECK_REJECT:-20
Aman:1:200
Riya:2:180
AUDIT:events=4,unique=3`},{id:"tc-47-2",tier:"edge",label:"Zero groups satisfy HAVING threshold -> NO_VIP",stdin:`500
2
BUY|Asha|100
BUY|Asha|0
`,expectedStdout:`CHECK_REJECT:0
NO_VIP
AUDIT:events=1,unique=1`},{id:"tc-47-3",tier:"stress",label:"Tie-break equal totals alphabetically by cust ASC",stdin:`100
3
BUY|Zed|100
BUY|Amy|60
BUY|Amy|40
`,expectedStdout:`Amy:2:100
Zed:1:100
AUDIT:events=3,unique=2`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot WHERE vs HAVING & Nullable NOT IN Traps",context:"Select ALL buggy SQL queries below.",lines:["SELECT dept, COUNT(*) FROM emp WHERE SUM(sal) > 5000 GROUP BY dept;","SELECT dept, AVG(sal) FROM emp GROUP BY dept HAVING COUNT(*) >= 2;","SELECT name FROM stu WHERE id NOT IN (SELECT mentor_id FROM team); -- mentor_id can be NULL","SELECT name FROM stu UNION ALL SELECT name FROM alumni;"],acceptedLines:[0,2],explanation:"Line 1 puts aggregate `SUM(sal)` inside `WHERE` (invalid! Use `HAVING SUM(sal) > 5000` after `GROUP BY`). Line 3 uses `NOT IN` over nullable `mentor_id`, returning 0 rows whenever any `NULL` exists (`NOT EXISTS` is safe!).",fixSnippet:`SELECT dept, COUNT(*) FROM emp GROUP BY dept HAVING SUM(sal) > 5000;
SELECT name FROM stu s WHERE NOT EXISTS (SELECT 1 FROM team t WHERE t.mentor_id = s.id);`,bugTag:"python-logic"},feynman:{question:"Explain SQL logical execution order (`WHERE` vs `GROUP BY` vs `HAVING`), `COUNT(*)` vs `COUNT(col)`, Triggers (`BEFORE`/`AFTER`), and Hard vs Soft Parsing.",rubricKeywords:["having","where","count","trigger","not exists","soft parse"],sampleChecklist:["WHERE runs before GROUP BY on individual rows; HAVING filters aggregated groups afterward.","COUNT(*) counts NULLs; COUNT(col) excludes NULLs.","Triggers execute inside the DB automatically on writes; Soft Parse reuses cached plans from Shared Pool."]},drawers:{oaPatterns:['Top Interview Query ("2nd Highest Salary"): `SELECT MAX(sal) FROM emp WHERE sal < (SELECT MAX(sal) FROM emp)` handles duplicates + empty cleanly (`NULL` instead of crash)!'],underTheHood:["A View containing `WITH CHECK OPTION` validates inserts/updates through the View so no row is written that immediately disappears from the View's own `WHERE` filter!"]}},{id:"ch-48",chapterNumber:20,trackId:12,language:"python",title:"Normalization (1NF–BCNF/4NF), Attribute Closure & B+ Tree Indexing",subtitle:"Armstrong Axioms, X+ Candidate Keys, Lossless/Dependency Preservation & B-Tree vs B+ Tree",mentalModel:'Think of **Normalization** as eliminating copy-paste clutter from tables: every column should depend on **"The Key (`1NF`), The Whole Key (`2NF`), and Nothing But The Key (`3NF`/`BCNF`) — so help me Codd!"** Meanwhile, think of a **B+ Tree Index** as a book\'s multi-level table of contents whose bottom leaf pages are linked left-to-right for lightning-fast range scans.',keyTakeaways:["Unnormalized tables suffer **Insertion**, **Update**, and **Deletion Anomalies**. **Functional Dependency $X \\to Y$** means $X$ uniquely determines $Y$, governed by **Armstrong's Axioms** (Reflexivity, Augmentation, Transitivity).","Compute **Attribute Closure $X^+$** by starting with `res = set(X)` and repeatedly adding `RHS` whenever `LHS <= res`. If $X^+ = R$, $X$ is a **Superkey**; if minimal, $X$ is a **Candidate Key** (its attributes are **Prime**).","Normal Forms strictly tighten: **1NF** (atomic cells, no repeating groups) -> **2NF** (no Partial Dependency: proper subset of a Candidate Key -> non-prime attr) -> **3NF** (no Transitive Dependency: non-superkey -> non-prime attr) -> **BCNF** (for EVERY non-trivial FD $X \\to Y$, **$X$ MUST be a Superkey**!). **4NF** eliminates Multivalued Dependencies ($X \\twoheadrightarrow Y$).","**B-Tree vs B+ Tree**: B-Trees store row pointers inside internal nodes too; **B+ Trees** store pointers ONLY in **linked leaf nodes**, giving higher fanout (shallower tree!) and `O(log_B N + K)` sequential range scans (`BETWEEN a AND b`)."],conceptSteps:[{title:"1. Anomalies, Functional Dependencies & Attribute Closure (X+)",subtopics:["Insertion, Update & Deletion Anomalies","Functional Dependency X -> Y","Armstrong Axioms (Reflexivity, Augmentation, Transitivity)","Computing Attribute Closure X+","Finding Superkeys & Candidate Keys via X+"],analogy:"If a single table mixes `(StudentID, Name, DeptID, DeptHead)`, changing one `DeptHead` forces updating 500 student rows (**Update Anomaly**), and deleting the last student erases the department (**Deletion Anomaly**)!",explanation:"Unnormalized tables duplicate facts, causing **Insertion Anomalies** (cannot insert a new department without a student), **Update Anomalies** (partial edits leave contradictions), and **Deletion Anomalies** (deleting the last student wipes out department metadata). A **Functional Dependency `X -> Y`** means two rows sharing identical `X` values must also share identical `Y` values, governed by **Armstrong's Axioms** (Reflexivity, Augmentation, and Transitivity). To test whether `X` is a **Superkey** without guessing, compute its **Attribute Closure `X+`**: initialize `res = set(X)` and repeatedly add `RHS` whenever `LHS` is a subset of `res` until fixed. `X` is a Superkey iff `X+ == R` (all attributes), and a **Candidate Key** if no proper subset of `X` also closes to `R`.",snippet:`def attr_closure(X, fds):
    res = set(X)
    changed = True
    while changed:
        changed = False
        for lhs, rhs in fds:
            if lhs.issubset(res) and not rhs.issubset(res):
                res |= rhs
                changed = True
    return res

print(sorted(attr_closure("AB", [(set("AB"), set("C")), (set("C"), set("D"))])))`,examples:[{label:"Normal: Computing Transitive Attribute Closure X+",code:`def closure(x, fds):
    res = set(x)
    while True:
        added = [r for l, r in fds if l <= res and not r <= res]
        if not added:
            return sorted(res)
        for r in added:
            res |= r

fds = [(set("A"), set("B")), (set("B"), set("CD"))]
print("A+ =", closure("A", fds), "| Superkey for ABCD?", closure("A", fds) == list("ABCD"))`,expectedOutput:"A+ = ['A', 'B', 'C', 'D'] | Superkey for ABCD? True",whyItWorks:"Starting from `{A}`, `A -> B` adds `B`, then `B -> CD` adds `C` and `D`, proving `A` alone determines the entire relation `ABCD`."},{label:"Edge/Trap: Composite Candidate Key Where Neither Half Suffices",code:`def closure(x, fds):
    res = set(x)
    while any(l <= res and not r <= res for l, r in fds):
        for l, r in fds:
            if l <= res:
                res |= r
    return res

fds = [(set("AB"), set("C")), (set("C"), set("D")), (set("D"), set("A"))]
for k in ["A", "B", "AB", "BC"]:
    print(k, "-> Superkey?", closure(k, fds) == set("ABCD"))`,expectedOutput:`A -> Superkey? False
B -> Superkey? False
AB -> Superkey? True
BC -> Superkey? True`,whyItWorks:"`B` never appears on the RHS of any FD, so `B` MUST appear in every Candidate Key (`AB`, `BC`, `BD` are all Candidate Keys!)."},{label:"Real Mini-Scenario: Finding All Minimal Candidate Keys Programmatically",code:`from itertools import combinations

attrs = "ABCD"
fds = [(set("A"), set("B")), (set("B"), set("C"))]  # D not on RHS -> must be in every key!
def cl(x):
    r = set(x)
    while any(a <= r and not b <= r for a, b in fds):
        for a, b in fds:
            if a <= r: r |= b
    return r

keys = []
for sz in range(1, len(attrs) + 1):
    for comb in combinations(attrs, sz):
        s = set(comb)
        if cl(s) == set(attrs) and not any(k <= s for k in keys):
            keys.append(s)
print("Candidate Keys:", ["".join(sorted(k)) for k in keys])`,expectedOutput:"Candidate Keys: ['AD']",whyItWorks:"Testing subsets from smallest to largest and rejecting supersets of already-found keys finds every minimal Candidate Key cleanly."}],symbolBreakdown:[{symbol:"X -> Y",meaning:"Two rows sharing X values MUST share Y values"},{symbol:"X+ == R",meaning:"Proves attribute set X is a Superkey of relation R"},{symbol:"Armstrong Axioms",meaning:"Reflexivity, Augmentation, Transitivity (+ Union/Decomposition)"}],rememberHook:"To test whether `X` is a Superkey, NEVER guess — compute `X+` and check `X+ == R`!",checkQuestion:"Why must any attribute never appearing on the RHS of any FD belong to EVERY Candidate Key? Ready for Topic 2?"},{title:"2. The Normal Form Ladder: 1NF -> 2NF -> 3NF -> BCNF -> 4NF",subtopics:["1NF (Atomic Cells, No Repeating Groups)","2NF (Ban Partial Key Dependencies)","3NF (Ban Transitive Non-Prime Dependencies)","BCNF (Every LHS Must Be a Superkey)","4NF (Eliminate Multivalued Dependencies X ->> Y)"],analogy:'Memory rhyme taught worldwide: **"The Key (1NF), The Whole Key (2NF), And Nothing But The Key (3NF/BCNF)!"**',explanation:"Each Normal Form tightens schema discipline step by step. **1NF** requires atomic cell values with no comma-separated lists or repeating groups. **2NF** bans **Partial Dependencies**, meaning no proper subset of a Candidate Key can determine a non-prime attribute (note: tables with single-column keys are automatically in 2NF!). **3NF** bans **Transitive Dependencies**: for every non-trivial FD `X -> A`, either `X` is a Superkey OR `A` is a **Prime** attribute (part of some Candidate Key). **BCNF** removes even that Prime-RHS loophole: for EVERY non-trivial FD `X -> Y`, `X` MUST be a Superkey! Finally, **4NF** removes independent **Multivalued Dependencies (`X ->> Y`)** (like storing `{Course, Hobby}` for a student in one cross-product table).",snippet:`# Check BCNF for every non-trivial FD (L -> R):
# Violation iff (not R <= L) AND (closure(L) != All_Attrs)!
# Check 3NF allows exception if every attribute in (R - L) is Prime!
print("Every BCNF relation is automatically in 3NF -> 2NF -> 1NF!")`,examples:[{label:"Normal: Checking BCNF vs 3NF on Sample Functional Dependencies",code:`def is_bcnf(all_attrs, fds, cl_fn):
    for lhs, rhs in fds:
        if not rhs.issubset(lhs) and cl_fn(lhs) != all_attrs:
            return False, f"Violation: {''.join(sorted(lhs))} -> {''.join(sorted(rhs))}"
    return True, "BCNF OK"

cl = lambda x: set("ABC") if "AB" in "".join(sorted(x)) else set(x)
print(is_bcnf(set("ABC"), [(set("AB"), set("C")), (set("C"), set("B"))], cl))`,expectedOutput:"(False, 'Violation: C -> B')",whyItWorks:"Here Candidate Keys are `AB` and `AC` (so `B` is Prime -> 3NF holds!), yet `C -> B` fails BCNF because `C` is NOT a Superkey."},{label:"Edge/Trap: Single-Column Candidate Key Auto-Satisfies 2NF, Fails 3NF",code:`def check_3nf_single_pk(pk, fds):
    # Single-attr PK has no proper non-empty subset -> always 2NF!
    # Fails 3NF if non-key X -> non-prime Y:
    return [f"{l}->{r}" for l, r in fds if l != pk and r != pk]

print("3NF violations in Emp(ID, Dept, DeptHead):", check_3nf_single_pk("ID", [("ID", "Dept"), ("Dept", "DeptHead")]))`,expectedOutput:"3NF violations in Emp(ID, Dept, DeptHead): ['Dept->DeptHead']",whyItWorks:"`Emp` is already in 2NF because `{ID}` cannot have partial dependencies, yet `ID -> Dept -> DeptHead` violates 3NF (`Dept` is not a Superkey and `DeptHead` is non-prime)."},{label:"Real Mini-Scenario: Fixing 1NF Comma-List & 4NF Cross-Product",code:`# Unnormalized 1NF violation: (Student=1, Skills="Py,SQL")
raw = [(1, "Py,SQL"), (2, "SQL")]
nf1 = [(sid, skill) for sid, s in raw for skill in s.split(",")]
print("1NF atomic rows:", nf1)`,expectedOutput:"1NF atomic rows: [(1, 'Py'), (1, 'SQL'), (2, 'SQL')]",whyItWorks:'Splitting `"Py,SQL"` into separate atomic rows brings the table into 1NF (and putting `(sid, skill)` alone avoids 4NF multivalued cross-products).'}],symbolBreakdown:[{symbol:"2NF Ban",meaning:"No Proper-Subset-of-Candidate-Key -> Non-Prime Attribute"},{symbol:"3NF Rule",meaning:"L is Superkey OR (R - L) contains only Prime attributes"},{symbol:"BCNF Rule",meaning:"STRICT: L MUST be a Superkey for EVERY non-trivial L -> R"},{symbol:"4NF Rule",meaning:"Separates independent Multivalued Dependencies X ->> Y"}],rememberHook:"BCNF check is 1 rule: for any `L -> R` (where `R` not subset of `L`), is `L+ == R_all`? If NOT -> BCNF violation!",checkQuestion:"Can a table be in 3NF yet fail BCNF, and why is a table with a single-attribute Candidate Key automatically in 2NF? Ready for Topic 3?"},{title:"3. Lossless Join & Dependency Preservation",subtopics:["Spurious Tuples (Lossy Join Trap)","Lossless Join Test via (R1 ∩ R2)+","Dependency Preservation Meaning","3NF Synthesis vs BCNF Tradeoff"],analogy:"Chopping a table in half must guarantee you can glue the halves back with a **Natural Join** without inventing bogus phantom rows (**Lossless Join**)!",explanation:"Normalizing splits a big relation `R` into smaller tables `R1` and `R2`. A decomposition is a **Lossless Join** iff you can join `R1 ⋈ R2` back into the exact original rows of `R` without generating fake **spurious tuples**. The exact mathematical test: compute `(R1 ∩ R2)+` — the split is Lossless iff the shared attributes `R1 ∩ R2` form a **Superkey** of EITHER `R1` or `R2`! A decomposition is **Dependency-Preserving** if every original FD `L -> R` can be verified inside one single decomposed table without expensive cross-table joins. Every schema has a **3NF** decomposition that is BOTH Lossless and Dependency-Preserving, whereas **BCNF** always guarantees Lossless Join but may occasionally drop preservation of one cross-table FD.",snippet:`def is_lossless(r1, r2, fds):
    inter = set(r1) & set(r2)
    if not inter:
        return False
    cl = attr_closure(inter, fds)
    return set(r1).issubset(cl) or set(r2).issubset(cl)
print("Shared key -> Lossless!", is_lossless("ABC", "CD", [(set("C"), set("D"))]))`,examples:[{label:"Normal: Verifying Lossless Join via Shared Superkey",code:`def closure(x, fds):
    r = set(x)
    while any(a <= r and not b <= r for a, b in fds):
        for a, b in fds:
            if a <= r: r |= b
    return r

fds = [(set("A"), set("B")), (set("B"), set("C"))]
r1, r2 = set("AB"), set("BC")
inter = r1 & r2  # {'B'}
print("Inter:", inter, "| Lossless?", r1 <= closure(inter, fds) or r2 <= closure(inter, fds))`,expectedOutput:"Inter: {'B'} | Lossless? True",whyItWorks:"`R1 ∩ R2 = {B}`, and `B+ = {B, C}` covers `R2`, guaranteeing `R1 ⋈ R2` never produces spurious tuples."},{label:"Edge/Trap: Lossy Split Creates Spurious Phantom Rows",code:`orig = {(1, "AI", "Lab1"), (2, "AI", "Lab2")}
r1 = {(id_, dept) for id_, dept, _ in orig}
r2 = {(dept, lab) for _, dept, lab in orig}
rejoined = {(id_, d, lab) for id_, d in r1 for d2, lab in r2 if d == d2}
print("Orig count:", len(orig), "| Lossy rejoin count:", len(rejoined))`,expectedOutput:"Orig count: 2 | Lossy rejoin count: 4",whyItWorks:'Because `dept` (`"AI"`) is NOT a key of either `r1` or `r2`, joining on `dept` invents 2 bogus rows (`(1, AI, Lab2)` and `(2, AI, Lab1)`).'},{label:"Real Mini-Scenario: BCNF Lossless Split vs Lost Cross-Table FD",code:`# Classic R(A, B, C) with AB -> C and C -> B
# BCNF splits on C -> B into R1(C, B) and R2(A, C)
r1, r2 = set("CB"), set("AC")
print("Shared attr:", r1 & r2, "| R1 covers C->B?", {"C", "B"} <= r1)
print("AB->C preserved inside one table?", {"A", "B", "C"} <= r1 or {"A", "B", "C"} <= r2)`,expectedOutput:`Shared attr: {'C'} | R1 covers C->B? True
AB->C preserved inside one table? False`,whyItWorks:"`{C}` is a key of `R1(C, B)` so the BCNF split is Lossless, yet `AB -> C` spans both tables and is no longer preserved in a single table."}],symbolBreakdown:[{symbol:"Lossless Join Test",meaning:"`(R1 ∩ R2)+` must cover `R1` OR `R2`!"},{symbol:"3NF Synthesis",meaning:"Always achieves BOTH Lossless Join + Dependency Preservation"},{symbol:"BCNF Decomposition",meaning:"Always Lossless, removes ALL FD redundancy, may drop 1 FD"}],rememberHook:"Splitting `R` into `R1, R2` without `R1 ∩ R2` being a Superkey of one half creates bogus rows (**Lossy Join**)!",checkQuestion:"What exact condition on `R1 ∩ R2` guarantees a Lossless Join, and what tradeoff exists between 3NF and BCNF? Ready for Topic 4?"},{title:"4. Physical Indexes: Primary/Secondary, B+ Trees & Extendible Hashing",subtopics:["Primary (Sparse) vs Secondary (Dense) Index","B-Tree vs B+ Tree Internal & Leaf Nodes","Linked Leaves for O(log_B N + K) Range Scans","Hash Index O(1) Equality vs Range Failure","Extendible Hashing (Global/Local Depth)"],analogy:"Without an index, `WHERE id = 999` scans 10 million disk blocks (`O(N)`); a **B+ Tree** finds the block in 3 to 4 disk reads (`O(log_B N)`)!",explanation:"Databases index disk pages to avoid full table scans. A **Primary Index** sits on a physically sorted key file and can be **sparse** (one pointer per disk block), whereas a **Secondary Index** indexes an unsorted column and MUST be **dense** (one pointer per row). **B+ Trees** outperform classic B-Trees in database engines because internal nodes store ONLY routing keys (no payload pointers!), maximizing branching factor (fanout) so 3 to 4 levels index hundreds of millions of rows; meanwhile, all record pointers live in the **linked leaf nodes**, enabling ultra-fast `BETWEEN a AND b` range scans. **Hash Indexes** and **Extendible Hashing** (which grows buckets dynamically via `global_depth` prefix bits) give `O(1)` exact-match lookups (`=`) but cannot answer range queries.",snippet:`# Why B+ Trees beat Hash Indexes for range queries:
# Hash Index: O(1) for WHERE id = 50, FAILS on WHERE age BETWEEN 20 AND 30!
# B+ Tree   : O(log_B N) seek to leaf 20, then walk linked leaf pointers to 30!
print("Range query -> B+ Tree; Exact equality only -> Hash Index")`,examples:[{label:"Normal: B+ Tree Leaf Range Scan vs Binary Seek",code:`from bisect import bisect_left

# Simulated sorted B+ Tree leaf keys linked left-to-right:
leaves = [10, 15, 22, 28, 35, 41, 50]
idx = bisect_left(leaves, 20)
range_hits = []
while idx < len(leaves) and leaves[idx] <= 40:
    range_hits.append(leaves[idx])
    idx += 1
print("BETWEEN 20 AND 40:", range_hits)`,expectedOutput:"BETWEEN 20 AND 40: [22, 28, 35]",whyItWorks:"Seeking down the tree locates the start key (`22`), then walking linked leaf pointers sequentially collects the entire range without re-traversing the tree."},{label:"Edge/Trap: Sparse Index Only Works When File Is Sorted on Index Key",code:`blocks = [[10, 14, 19], [20, 25, 29], [30, 33, 38]]
sparse_idx = [(b[0], i) for i, b in enumerate(blocks)]  # 1 entry per block!
target = 25
blk = max(i for k, i in sparse_idx if k <= target)
print("Sparse index entries:", len(sparse_idx), "| Found in block:", blk, target in blocks[blk])`,expectedOutput:"Sparse index entries: 3 | Found in block: 1 True",whyItWorks:"Because rows are physically sorted by key across blocks, storing just the first key per block (`sparse_idx`) locates `25` in block `1` — impossible on unsorted secondary columns."},{label:"Real Mini-Scenario: Extendible Hashing Directory Prefix Lookup",code:`global_depth = 2
buckets = {"00": [4, 8], "01": [1], "10": [2, 6], "11": [3]}
def lookup_bucket(key):
    prefix = format(key, "04b")[-global_depth:]
    return prefix, buckets[prefix]

print("Key 6 ->", lookup_bucket(6))`,expectedOutput:"Key 6 -> ('10', [2, 6])",whyItWorks:"Extendible Hashing routes keys using the last `global_depth` hash bits and doubles the directory only when a bucket with `local_depth == global_depth` overflows."}],symbolBreakdown:[{symbol:"Sparse vs Dense Index",meaning:"Sparse = 1 entry/block (sorted file only); Dense = 1 entry/record"},{symbol:"B+ Tree Leaves",meaning:"Store ALL keys + record pointers, linked sequentially for range scans"},{symbol:"Hash Index",meaning:"O(1) equality lookup; useless for BETWEEN / LIKE prefix% ranges"},{symbol:"Extendible Hashing",meaning:"Dynamic hash directory using global_depth / local_depth bit prefixes"}],rememberHook:"B+ Tree keeps ONLY keys in internal nodes (high fanout!) and links ALL data pointers in leaves (`BETWEEN`); Hash indexes only accelerate `=`!",checkQuestion:"Why do B+ Trees have shallower depth than B-Trees of the same order, and why must a Secondary Index be dense rather than sparse? Ready for Memory Trace & Lab 48?"}],memoryHooks:[{question:"What exact condition defines **BCNF**?",answer:"For EVERY non-trivial Functional Dependency $X \\to Y$, $X$ must be a **Superkey** of the relation."},{question:"When is decomposing $R$ into $R_1$ and $R_2$ guaranteed **Lossless**?",answer:"When $(R_1 \\cap R_2)$ is a **Superkey** for either $R_1$ or $R_2$."},{question:"Why do PostgreSQL / MySQL InnoDB use **B+ Trees** instead of B-Trees or Hash Indexes as default?",answer:"Higher internal node fanout (shallower disk hops) AND linked leaf nodes enabling fast ordered range scans."}],predictBeforeRun:{prompt:"Relation `R(A, B, C, D)` has FDs `AB -> C` and `C -> D`. Is `C -> D` a BCNF violation?",brokenCode:`# R = {A, B, C, D}; FDs = { AB -> C, C -> D }
# Candidate Key = {A, B}`,fixedCode:"YES — C is not a Superkey (C+ = {C, D} != ABCD), so C -> D violates BCNF (and 3NF!).",options:["No — both C and D are prime","No — C is on the LHS so it is a key","Yes — C+ = {C, D}, so C is NOT a Superkey -> BCNF & 3NF violation","Only violates 2NF, not BCNF"],correctIndex:2,explanation:"Compute `C+ = {C, D}` — missing `A` and `B`! Since `C` is NOT a Superkey and `D` is non-prime (`AB` is the only Candidate Key), `C -> D` violates **3NF AND BCNF**!"},visualizerSteps:[{step:1,line:5,caption:"Attribute Closure fixed-point loop expands `AB+`: starts `{A, B}` -> triggers `AB->C` -> `{A, B, C}` -> triggers `C->D` -> `{A, B, C, D}` (Superkey!).",codeExcerpt:"AB -> {A,B,C} -> {A,B,C,D} == R",cells:[{id:"cl",name:"Closure(AB)",type:"Set",value:"{'A','B','C','D'}",address:"0xF100",region:"heap",note:"Superkey! (covers all R)"}]},{step:2,line:9,caption:"BCNF Violation Detector tests `C+ = {C, D} != {A,B,C,D}` -> flags `C->D` as a non-superkey determinant!",codeExcerpt:"if not rhs <= lhs and closure(lhs) != R: violate!",cells:[{id:"viol",name:"BCNF Violations",type:"list",value:"['C->D']",address:"0xF140",region:"heap",note:"Decompose R into CD, ABC"}]}],parsons:{prompt:"Order the Attribute Closure `X+` fixed-point loop in Python:",lines:["def closure(attrs, fds):","    res = set(attrs)","    while True:","        added = [rhs for lhs, rhs in fds if lhs <= res and not rhs <= res]","        if not added: return res","        for rhs in added: res |= rhs"],correctOrder:[0,1,2,3,4,5],hint:"Init res = set(attrs) -> fixed-point while loop -> find applicable FDs adding new attrs -> stop when empty -> union added."},challenge:{title:"DBMS Lab 4: Attribute Closure (X+) & BCNF Violation Detector",prompt:"Read:\n- Line 1: space-separated attributes of relation `R` (e.g. `A B C D`)\n- Line 2: integer `k`, followed by `k` FD lines formatted `LHS->RHS` (e.g. `AB->C`)\n- Last line: query attribute string `X` (e.g. `AB`)\nCompute & print exactly 3 lines:\n1. `closure=<sorted_letters>` (e.g. `closure=ABCD`)\n2. `superkey=<True/False>` (`closure == set(R)`)\n3. `bcnf_violations=<comma-separated sorted FD strings or NONE>` — every FD `LHS->RHS` that is non-trivial (`not set(RHS) <= set(LHS)`) AND where `closure(LHS) != set(R)`!",starterFiles:{"main.py":`R = set(input().strip().split())
k = int(input())
fds = []
for _ in range(k):
    raw = input().strip()
    lhs, rhs = raw.split("->")
    fds.append((raw, set(lhs), set(rhs)))
query_x = input().strip()

def compute_closure(start_set):
    # TODO: fixed-point expand start_set using fds
    pass

# TODO: print closure=..., superkey=..., and bcnf_violations=...
`},solutionCode:`R = set(input().strip().split())
k = int(input())
fds = []
for _ in range(k):
    raw = input().strip()
    lhs, rhs = raw.split("->")
    fds.append((raw, set(lhs), set(rhs)))
query_x = input().strip()

def compute_closure(start_set):
    res = set(start_set)
    changed = True
    while changed:
        changed = False
        for _, lhs, rhs in fds:
            if lhs.issubset(res) and not rhs.issubset(res):
                res |= rhs
                changed = True
    return res

cl = compute_closure(set(query_x))
print("closure=" + "".join(sorted(cl)))
print(f"superkey={cl == R}")

violations = sorted(
    raw for raw, lhs, rhs in fds
    if not rhs.issubset(lhs) and compute_closure(lhs) != R
)
print("bcnf_violations=" + (",".join(violations) if violations else "NONE"))
`,testCases:[{id:"tc-48-1",tier:"basic",label:"Transitive FD C->D flagged as BCNF violation; AB is Superkey",stdin:`A B C D
2
AB->C
C->D
AB
`,expectedStdout:`closure=ABCD
superkey=True
bcnf_violations=C->D`},{id:"tc-48-2",tier:"edge",label:"All LHS attributes are Superkeys -> BCNF clean (NONE)",stdin:`A B C
2
A->BC
B->A
B
`,expectedStdout:`closure=ABC
superkey=True
bcnf_violations=NONE`},{id:"tc-48-3",tier:"stress",label:"Trivial FD A->A ignored, partial query X not superkey",stdin:`A B C
3
A->A
AB->C
C->B
AC
`,expectedStdout:`closure=ABC
superkey=True
bcnf_violations=C->B`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Normalization & Indexing Conceptual Bugs",context:"Select ALL false/buggy statements or code lines below.",lines:["# Claim A: Every BCNF schema preserves 100% of original Functional Dependencies.","# Claim B: A Secondary Index on an unsorted column can be Sparse (1 entry/block).","# Claim C: Every Binary Lossless decomposition requires (R1 & R2)+ to cover R1 or R2.","# Claim D: B+ Trees link leaf pages sequentially for fast BETWEEN range queries."],acceptedLines:[0,1],explanation:"Line 1 (Claim A) is **FALSE**: BCNF guarantees Lossless Join, NOT always Dependency Preservation (**3NF** guarantees both!). Line 2 (Claim B) is **FALSE**: Sparse indexes ONLY work when the underlying data file is physically sorted on that search key — unsorted Secondary Indexes MUST be Dense!",fixSnippet:"# 3NF always preserves all FDs + Lossless Join; Secondary Indexes must ALWAYS be Dense!",bugTag:"python-logic"},feynman:{question:"Explain how Attribute Closure ($X^+$) finds Superkeys, contrast `2NF` vs `3NF` vs `BCNF`, and explain why DBs prefer `B+ Trees` over Hash or B-Tree indexes.",rubricKeywords:["closure","superkey","2nf","3nf","bcnf","leaf"],sampleChecklist:["Compute X+ iteratively via FDs; X+ == R proves Superkey.","2NF bans partial FDs, 3NF bans non-prime transitive FDs, BCNF requires every determinant to be a Superkey.","B+ Trees put pointers only in linked leaves, maximizing fanout and speeding range scans."]},drawers:{oaPatterns:["Classic Exam Shortcut: Check Candidate Keys by putting **attributes that NEVER appear on any FD RHS** into EVERY Candidate Key first — they can never be inferred from anything else!"],underTheHood:["MySQL InnoDB's **Clustered Index** literally stores the full row payload inside the B+ Tree leaf pages of the Primary Key (`PRIMARY KEY` lookups take 1 tree traversal, zero extra heap hops!)."]}},{id:"ch-49",chapterNumber:21,trackId:12,language:"python",title:"Transactions (ACID), Concurrency Control, ARIES Recovery & NoSQL",subtitle:"RAID/Slotted Pages, Conflict Serializability, 2PL/Deadlocks/MVCC, WAL/ARIES & NoSQL Stores",mentalModel:"Think of **ACID Transactions** as an all-or-nothing bank wire (`Atomicity`), where concurrent tellers lock rows cleanly (**Strict 2PL / Snapshot MVCC**) without crossing edges into a cycle (**Conflict Serializability**), and every edit is written to the **WAL Log BEFORE touching disk pages** so **ARIES** can replay/undo crashes seamlessly!",keyTakeaways:["Storage & RAID: **RAID 0** stripes for speed (0 redundancy), **RAID 1** mirrors disks, **RAID 5** distributes single parity across disks, **RAID 6** handles dual-disk failure. Variable-length records live cleanly inside **Slotted Pages** (header slot offsets + end-grown records).","**ACID**: **A**tomicity (all/nothing, Undo/Redo recovery), **C**onsistency (valid invariants), **I**solation (Concurrency Control prevents **Dirty Read**, **Lost Update**, **Non-Repeatable Read**, **Phantom Read**), **D**urability (WAL survives crash).","**Conflict Serializability**: Two ops `O_i, O_j` from different transactions on the same item conflict iff **at least one is a Write (`W`)**. Draw directed edge `Ti -> Tj`; schedule is Conflict-Serializable iff the **Precedence Graph is ACYCLIC**. Prevent schedules with deadlocks via **Strict 2PL**, **Wait-Die / Wound-Wait**, **Timestamp Ordering**, or **Snapshot Isolation / MVCC**.","**ARIES 3-Pass Crash Recovery** runs `(1) Analysis` (rebuilds Transaction Table + Dirty Page Table from last Checkpoint), `(2) Redo` (repeats history from `min(RecLSN)` checking `PageLSN`), and `(3) Undo` (rolls back active crash losers backwards logging **CLRs**). For horizontal web scale, **NoSQL** offers **Key-Value** (`Redis`), **Columnar** (`Cassandra`), **Document** (`MongoDB`), and **Graph** (`Neo4j`)."],conceptSteps:[{title:"1. Storage Hierarchy, RAID 0–6 & Slotted Page Layout",subtopics:["RAID 0 (Striping, Zero Redundancy)","RAID 1 (Mirroring) vs RAID 5 (Single Parity)","RAID 6 (Dual P+Q Parity)","Slotted Page Layout (Offsets + End-Grown Tuples)","Buffer Manager Pin Count & Dirty Flag"],analogy:"Think of a **Slotted Page** like a two-way bus: Slot metadata headers grow **forward** from the top while variable-length records grow **backward** from the bottom — letting records move internally without breaking external `RID` `(page_id, slot_num)` pointers!",explanation:"At the storage layer, **RAID** balances speed against fault tolerance: **RAID 0** stripes blocks across drives for speed with zero redundancy; **RAID 1** mirrors 100% of data (`50%` usable capacity); **RAID 5** distributes single parity across `N` drives (`(N - 1) / N` usable, survives 1 disk failure); and **RAID 6** uses dual P+Q parity (`(N - 2) / N` usable, survives 2 simultaneous failures). Inside 4KB/8KB disk pages, **Slotted Pages** store fixed slot offsets at the front and grow variable-length records backward from the end so compactions keep external `(page_id, slot_num)` IDs stable. Above disk, the **Buffer Manager** caches pages in RAM frames tracking `pin_count` (never evict while `pin_count > 0`) and `dirty` flags.",snippet:`raid = {
    "RAID 0": "Fast striping, 0 fault tolerance",
    "RAID 1": "Mirroring (50% capacity, 1+ disk safe)",
    "RAID 5": "Striped + 1 distributed parity (1 disk fail safe)",
    "RAID 6": "Striped + dual parity (2 simultaneous disk fails safe)",
}
print(raid["RAID 6"])`,examples:[{label:"Normal: Comparing Usable Capacity Across RAID Levels (4 x 2TB Disks)",code:`n, tb = 4, 2
usable = {
    "RAID 0": n * tb,
    "RAID 1": (n // 2) * tb,
    "RAID 5": (n - 1) * tb,
    "RAID 6": (n - 2) * tb,
}
print("Usable TB:", usable)`,expectedOutput:"Usable TB: {'RAID 0': 8, 'RAID 1': 4, 'RAID 5': 6, 'RAID 6': 4}",whyItWorks:"With 4 drives, RAID 5 sacrifices 1 drive of space for single parity, while RAID 6 sacrifices 2 drives for dual-failure tolerance."},{label:"Edge/Trap: Buffer Frame Eviction Blocked When pin_count > 0",code:`frames = [
    {"page": 10, "pin": 2, "dirty": True},
    {"page": 11, "pin": 0, "dirty": True},
]
evictable = [f["page"] for f in frames if f["pin"] == 0]
print("Can evict:", evictable)`,expectedOutput:"Can evict: [11]",whyItWorks:"Page `10` is actively pinned by 2 queries (`pin == 2`), so the Buffer Manager MUST choose an unpinned page (`pin == 0`, flushing first if `dirty`)."},{label:"Real Mini-Scenario: Slotted Page Compaction Preserving Stable RIDs",code:`page_size = 100
slots = {0: (80, 20), 1: None, 2: (40, 20)}  # Slot 1 deleted -> 20B hole!
# Compact slot 2 to offset 60; external RID (page=5, slot=2) stays unchanged!
slots[2] = (60, 20)
print("Stable slot 2 offset:", slots[2], "| Free top space:", 60)`,expectedOutput:"Stable slot 2 offset: (60, 20) | Free top space: 60",whyItWorks:"Indexes point to `(page_id, slot_num)`, so moving bytes inside the page only updates slot 2's internal offset without updating any B+ tree!"}],symbolBreakdown:[{symbol:"Slotted Page",meaning:"Offsets grow down, variable tuples grow up (stable Row IDs!)"},{symbol:"RAID 1 vs 5 vs 6",meaning:"Mirror (50%) vs 1-parity (N-1)/N vs 2-parity (N-2)/N"},{symbol:"Buffer Manager",meaning:"Caches disk pages in RAM frames via pin_count and dirty flags"}],rememberHook:"RAID 0 = 0 redundancy; RAID 1 = Mirror; RAID 5 = 1 failure; RAID 6 = 2 simultaneous failures; never evict `pin_count > 0`!",checkQuestion:"How does a Slotted Page compact deleted records without breaking B+ Tree indexes, and why does RAID 6 survive two simultaneous drive failures? Ready for Topic 2?"},{title:"2. ACID, Anomalies & Precedence Graph (Conflict Serializability)",subtopics:["ACID Properties & Transaction States","Dirty Read, Lost Update, Unrepeatable & Phantom Read","Conflict Rule (Same Item, Diff TX, >=1 Write)","Precedence Graph Cycle Check"],analogy:"If Transaction `T1` writes `X` before `T2` reads `X` (`T1 -> T2`), AND `T2` writes `Y` before `T1` reads `Y` (`T2 -> T1`), they form an impossible time-loop cycle (`T1 <-> T2`) — NOT Conflict Serializable!",explanation:"**ACID** stands for **Atomicity** (all-or-nothing), **Consistency** (valid invariants), **Isolation** (concurrent execution looks serial), and **Durability** (committed changes survive crashes). Weak isolation permits **Dirty Reads** (reading uncommitted writes that later abort), **Lost Updates**, **Unrepeatable Reads** (same row changes mid-transaction), and **Phantom Reads** (new matching rows appear on re-query). To check **Conflict Serializability**, scan pairs `(op_i, op_j)` with `i < j`: two operations from different transactions on the **same item `X`** conflict iff **at least one is a Write (`W`)** — `R-R` never conflicts! Draw directed edge `Ti -> Tj` for every conflict; a schedule is Conflict Serializable iff its **Precedence Graph is ACYCLIC**.",snippet:`# Conflict Matrix between T_i (earlier) and T_j (later) on SAME item X:
# R_i(X), R_j(X) -> NO conflict (reads commute!)
# R_i(X), W_j(X) -> Conflict (T_i -> T_j)
# W_i(X), R_j(X) -> Conflict (T_i -> T_j)
# W_i(X), W_j(X) -> Conflict (T_i -> T_j)
print("Only Read-Read never conflicts!")`,examples:[{label:"Normal: Building Precedence Graph Edges from a Schedule",code:`sched = [("T1", "R", "X"), ("T2", "W", "X"), ("T2", "R", "Y"), ("T1", "R", "Y")]
edges = set()
for i in range(len(sched)):
    for j in range(i + 1, len(sched)):
        t1, o1, item1 = sched[i]
        t2, o2, item2 = sched[j]
        if t1 != t2 and item1 == item2 and ("W" in (o1, o2)):
            edges.add((t1, t2))
print("Conflict edges:", sorted(edges))`,expectedOutput:"Conflict edges: [('T1', 'T2')]",whyItWorks:"`R1(Y)` and `R2(Y)` do NOT conflict, leaving only `T1 -> T2` (`R1(X)` before `W2(X)`) — acyclic, so equivalent to serial `T1 -> T2`!"},{label:"Edge/Trap: Cycle Means NOT Conflict Serializable",code:`sched = [("T1", "R", "X"), ("T2", "W", "X"), ("T2", "W", "Y"), ("T1", "R", "Y")]
edges = {
    (sched[i][0], sched[j][0])
    for i in range(len(sched)) for j in range(i + 1, len(sched))
    if sched[i][0] != sched[j][0] and sched[i][2] == sched[j][2] and "W" in (sched[i][1], sched[j][1])
}
has_cycle = any((b, a) in edges for a, b in edges)
print("Edges:", sorted(edges), "| Cycle?", has_cycle)`,expectedOutput:"Edges: [('T1', 'T2'), ('T2', 'T1')] | Cycle? True",whyItWorks:"`T1 -> T2` on `X` plus `T2 -> T1` on `Y` forms a 2-node cycle, proving no serial order has identical conflict ordering."},{label:"Real Mini-Scenario: Atomic SQLite Transaction Rollback on Error",code:`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE bank(id INT PRIMARY KEY, bal INT CHECK(bal >= 0))")
db.execute("INSERT INTO bank VALUES (1, 100), (2, 100)")
try:
    with db:
        db.execute("UPDATE bank SET bal = bal + 150 WHERE id = 2")
        db.execute("UPDATE bank SET bal = bal - 150 WHERE id = 1")  # Fails CHECK!
except sqlite3.IntegrityError:
    pass
print("Balances unchanged:", db.execute("SELECT * FROM bank").fetchall())`,expectedOutput:"Balances unchanged: [(1, 100), (2, 100)]",whyItWorks:"`with db:` wraps both updates in an atomic transaction; when the second fails `CHECK(bal >= 0)`, SQLite rolls back the first automatically."}],symbolBreakdown:[{symbol:"Dirty Read",meaning:"Reading uncommitted data written by a transaction that later rolls back"},{symbol:"Precedence Graph",meaning:"Directed graph of conflicting order edges Ti -> Tj"},{symbol:"Acyclic <=> Serializable",meaning:"Topological sort exists giving an equivalent serial run order"}],rememberHook:"Two ops on same item by different TX conflict iff **at least one is `W`**; **cycle = NOT Conflict Serializable**!",checkQuestion:"Why do `R1(X)` and `R2(X)` never add an edge to a Precedence Graph, and what does a cycle prove? Ready for Topic 3?"},{title:"3. Locking (Strict 2PL), Deadlock Prevention & MVCC",subtopics:["Two-Phase Locking (Growing vs Shrinking)","Strict 2PL & Cascadeless Schedules","Deadlock Prevention (Wait-Die vs Wound-Wait)","Multiple Granularity (IS, IX, SIX)","MVCC / Snapshot Isolation (Readers != Writers)"],analogy:"Strict **2PL** never drops ANY write lock until `COMMIT` — stopping dirty reads cold! And **Wait-Die** makes young transactions abort (`Die`) rather than block older ones, guaranteeing zero deadlocks!",explanation:"**Two-Phase Locking (2PL)** guarantees conflict serializability by splitting every transaction into a **Growing Phase** (acquire locks only) and a **Shrinking Phase** (release locks only). **Strict 2PL** goes further by holding all exclusive (`X`) write locks until `COMMIT` or `ABORT`, preventing dirty reads and **cascading aborts**. To prevent deadlocks without cycle detection, **Wait-Die** (non-preemptive: older waits, younger aborts/`Dies` keeping its original timestamp) and **Wound-Wait** (preemptive: older aborts/`Wounds` younger, younger waits) impose a strict timestamp direction. Hierarchical locking uses intention locks (`IS`, `IX`, `SIX`). Modern engines like PostgreSQL and MySQL InnoDB also use **MVCC (Multi-Version Concurrency Control)** / **Snapshot Isolation**: writers create new row versions so readers read a consistent snapshot without ever blocking writers!",snippet:`# Wait-Die vs Wound-Wait (let T_old have smaller Timestamp, e.g. TS(1) < TS(5)):
# Wait-Die (Non-preemptive):
#   Old requests lock held by Young -> Old WAITS
#   Young requests lock held by Old -> Young DIES (aborts + keeps same TS!)
# Wound-Wait (Preemptive):
#   Old requests lock held by Young -> Young is WOUNDED (aborted!)
print("Both guarantee zero Deadlock cycles via Timestamp ordering!")`,examples:[{label:"Normal: Simulating Wait-Die vs Wound-Wait Decisions",code:`def resolve_lock(req_ts, holder_ts, mode):
    req_is_older = req_ts < holder_ts
    if mode == "wait-die":
        return "WAIT" if req_is_older else "DIE (abort requester)"
    return "WOUND (abort holder)" if req_is_older else "WAIT"

print("Old asks Young (wait-die):", resolve_lock(1, 5, "wait-die"))
print("Old asks Young (wound-wait):", resolve_lock(1, 5, "wound-wait"))`,expectedOutput:`Old asks Young (wait-die): WAIT
Old asks Young (wound-wait): WOUND (abort holder)`,whyItWorks:"Wait-Die only lets older transactions wait (`req_ts < holder_ts`), whereas Wound-Wait lets older transactions preempt younger holders."},{label:"Edge/Trap: Wait-For Graph Deadlock Cycle Detection",code:`# T1 waits for T2; T2 waits for T1 -> Deadlock!
waits_for = {"T1": {"T2"}, "T2": {"T1"}}
deadlock = any(b in waits_for and a in waits_for[b] for a, bs in waits_for.items() for b in bs)
print("Deadlock detected:", deadlock)`,expectedOutput:"Deadlock detected: True",whyItWorks:"Even under Strict 2PL, two transactions requesting locks in opposite orders (`A then B` vs `B then A`) form a cycle in the Wait-For Graph."},{label:"Real Mini-Scenario: MVCC Snapshot Versioning (Readers Never Block)",code:`versions = [(1, 100), (5, 250)]  # (commit_ts, balance)
def read_snapshot(snap_ts):
    valid = [val for ts, val in versions if ts <= snap_ts]
    return valid[-1]

print("Reader @ TS=3:", read_snapshot(3), "| Reader @ TS=6:", read_snapshot(6))`,expectedOutput:"Reader @ TS=3: 100 | Reader @ TS=6: 250",whyItWorks:"Under MVCC, a reader starting at `TS=3` sees the committed `100` version even while a writer commits `250` at `TS=5`."}],symbolBreakdown:[{symbol:"Strict 2PL",meaning:"Holds Exclusive locks until Commit/Abort -> prevents cascading aborts"},{symbol:"Wait-Die / Wound-Wait",meaning:"Timestamp-ordered deadlock prevention (young keeps TS on restart!)"},{symbol:"IS / IX / SIX",meaning:"Intention locks for fast Multiple Granularity (DB -> Table -> Row)"},{symbol:"MVCC / Snapshot",meaning:"Writers keep version chains so readers never block writers"}],rememberHook:"Strict 2PL holds X-locks to Commit; **Wait-Die**: Old waits, Young dies; **Wound-Wait**: Old wounds Young; **MVCC**: Readers never block writers!",checkQuestion:"Why must a restarted transaction in Wait-Die keep its ORIGINAL timestamp instead of getting a fresh one, and how does MVCC keep readers unblocked? Ready for Topic 4?"},{title:"4. WAL, ARIES 3-Pass Recovery & NoSQL Families",subtopics:["Steal / No-Force Buffer Policy","Write-Ahead Logging (WAL) Rule","ARIES Phase 1: Analysis (Checkpoint + DPT)","ARIES Phase 2: Redo (PageLSN) & Phase 3: Undo (CLRs)","4 NoSQL Families (KV, Column, Document, Graph)"],analogy:"**Write-Ahead Logging (WAL)** writes edits into a sequential crash-proof diary **BEFORE** overwriting actual DB pages on disk — so even if power dies mid-update, **ARIES** knows exactly what to **Redo** and what to **Undo**!",explanation:"High-speed databases use a **Steal / No-Force** buffer policy: dirty uncommitted pages may be written to disk (`Steal`), and committed pages don't have to flush to disk immediately (`No-Force`) as long as the **WAL** log record hits disk first! After a crash, **ARIES** recovers in three exact passes. First, **Analysis** scans forward from the last Checkpoint to rebuild the Active Transaction Table and Dirty Page Table (`RecLSN`). Second, **Redo** repeats history forward from the smallest `RecLSN`, skipping any page whose `PageLSN >= log.LSN` (idempotent!). Third, **Undo** rolls back active uncommitted loser transactions backward, writing **CLRs** (Compensation Log Records) so even a crash during recovery never repeats undo work. Beyond SQL, **NoSQL** scales horizontally via **Key-Value** (`Redis`), **Column-Family** (`Cassandra`), **Document** (`MongoDB`), and **Graph** (`Neo4j`).",snippet:`aries_phases = ["Analysis (find losers + DPT)", "Redo (repeat history via PageLSN)", "Undo (rollback losers + log CLRs)"]
nosql_map = {"Key-Value": "Redis", "Column": "Cassandra", "Document": "MongoDB", "Graph": "Neo4j"}
print(aries_phases[0], "| Graph DB:", nosql_map["Graph"])`,examples:[{label:"Normal: Choosing Between the 4 NoSQL Data Models",code:`def pick_nosql(workload):
    return {
        "session_cache": "Key-Value (Redis)",
        "time_series_wide": "Column-Family (Cassandra)",
        "nested_json_catalog": "Document (MongoDB)",
        "social_shortest_path": "Graph (Neo4j)",
    }[workload]

print(pick_nosql("nested_json_catalog"), "|", pick_nosql("social_shortest_path"))`,expectedOutput:"Document (MongoDB) | Graph (Neo4j)",whyItWorks:"Document stores index flexible JSON schemas naturally, whereas Graph stores traverse multi-hop relationships in `O(degree)` without joins."},{label:"Edge/Trap: ARIES Redo Idempotency Check (PageLSN >= log.LSN)",code:`page_lsn = 50
log_records = [(40, "SET x=1"), (50, "SET x=2"), (60, "SET x=3")]
reapplied = [lsn for lsn, _ in log_records if page_lsn < lsn]
print("Skipped <=50, Reapplied:", reapplied)`,expectedOutput:"Skipped <=50, Reapplied: [60]",whyItWorks:"Because `PageLSN == 50` proves logs `40` and `50` already reached the disk page before the crash, Redo only reapplies `LSN 60`."},{label:"Real Mini-Scenario: Mini ARIES 3-Pass Crash Recovery Simulation",code:`logs = [
    (1, "T1", "W", "A", 10, 20),
    (2, "T2", "W", "B", 50, 99),
    (3, "T1", "COMMIT", None, None, None),
]
# Analysis: T1 committed, T2 is an active loser!
# Redo: apply all writes -> A=20, B=99
state = {"A": 10, "B": 50}
losers = {"T1", "T2"}
for _, tx, op, k, old, new in logs:
    if op == "W": state[k] = new
    elif op == "COMMIT": losers.discard(tx)
# Undo losers backwards:
for _, tx, op, k, old, new in reversed(logs):
    if tx in losers and op == "W": state[k] = old
print("Recovered:", state, "| Undone TXs:", sorted(losers))`,expectedOutput:"Recovered: {'A': 20, 'B': 50} | Undone TXs: ['T2']",whyItWorks:"Analysis identifies `T2` as uncommitted, Redo repeats all logged writes (`A=20, B=99`), and Undo reverses `T2` back to `B=50` while keeping committed `T1`."}],symbolBreakdown:[{symbol:"WAL (Write-Ahead Log)",meaning:"Must flush undo/redo log records to disk BEFORE dirty data page writes"},{symbol:"ARIES Analysis/Redo/Undo",meaning:"Reconstructs state -> replays history idempotently -> rolls back uncommitted"},{symbol:"CLR",meaning:"Compensation Log Record written during Undo so recovery is crash-safe"},{symbol:"4 NoSQL Models",meaning:"Key-Value (Redis), Column (Cassandra), Document (MongoDB), Graph (Neo4j)"}],rememberHook:"WAL = Log to disk BEFORE Data page! ARIES = **Analysis -> Redo -> Undo** (exact order!); `PageLSN >= log.LSN` skips Redo.",checkQuestion:"Why does ARIES Redo repeat history even for loser transactions before Undo rolls them back, and when do you pick Graph vs Document NoSQL? Ready for Memory Trace & Lab 49?"}],memoryHooks:[{question:"Which 4 concurrency anomalies violate weak isolation?",answer:"Dirty Read, Lost Update, Unrepeatable Read, and Phantom Read."},{question:"How does **Wound-Wait** prevent Deadlocks cleanly?",answer:"When an Older transaction needs a lock held by a Younger one, it preempts (**wounds**) the younger transaction instead of waiting."},{question:"Name the 3 phases of **ARIES Crash Recovery** in order.",answer:"Analysis -> Redo (repeat history using LSN/PageLSN) -> Undo (rollback active uncommitted transactions with CLRs)."}],predictBeforeRun:{prompt:"Schedule `S = W1(X) R2(X) W2(Y) R1(Y)`. Is `S` Conflict Serializable?",brokenCode:`# Ops: W1(X)  R2(X)  W2(Y)  R1(Y)
# Edges on X: T1 -> T2
# Edges on Y: T2 -> T1`,fixedCode:"NO — Cycle T1 -> T2 -> T1 makes Conflict Serializability False.",options:["Yes — T1 always finishes first","Yes — R and W on Y do not conflict","No — W1(X)->R2(X) adds T1->T2 and W2(Y)->R1(Y) adds T2->T1 (Cycle!)","Only fails if both touch X"],correctIndex:2,explanation:"`W1(X)` before `R2(X)` creates `T1->T2`, and `W2(Y)` before `R1(Y)` creates `T2->T1`. A 2-cycle means `S` is **NOT Conflict Serializable**!"},visualizerSteps:[{step:1,line:5,caption:"Conflict Scanner pairs `(W1(X), R2(X))` and `(W2(Y), R1(Y))` because different transactions touch the same item with at least one Write.",codeExcerpt:'if tx_i != tx_j and item_i == item_j and ("W" in (op_i, op_j)): add_edge',cells:[{id:"edg",name:"Directed Edges",type:"Graph",value:"T1->T2, T2->T1",address:"0xG100",region:"heap",note:"Same item + >=1 W"}]},{step:2,line:9,caption:"Kahn / DFS Cycle Check finds remaining in-degree > 0 (`T1` & `T2` mutually blocked) -> `SERIALIZABLE=False`.",codeExcerpt:"serializable = (visited_count == len(txs))",cells:[{id:"ser",name:"SERIALIZABLE",type:"bool",value:"False (Cycle!)",address:"0xG140",region:"stack",note:"Unsafe concurrent schedule"}]}],parsons:{prompt:"Order the lines to build the Conflict Precedence Graph edges cleanly:",lines:["edges = set()","for i in range(len(ops)):","    op1, tx1, item1 = ops[i]","    for j in range(i + 1, len(ops)):","        op2, tx2, item2 = ops[j]",'        if tx1 != tx2 and item1 == item2 and ("W" in (op1, op2)): edges.add((tx1, tx2))'],correctOrder:[0,1,2,3,4,5],hint:"Init empty edge set -> outer loop i -> unpack i -> inner loop j > i -> unpack j -> check different tx, same item, at least one W."},challenge:{title:"DBMS Lab 5: Precedence Graph Builder & Conflict Serializability Checker",prompt:"Read one line of space-separated schedule operations like `W1(X) R2(X) W2(Y) R1(Y)` (each token has format `<R|W><tx_num>(<item>)`, e.g. `R12(BAL)`).\nRules:\n- For every pair `i < j` with `tx_i != tx_j`, `item_i == item_j`, and at least one operation equal to `W`, add directed edge `tx_i -> tx_j`.\n- Collect all participating transactions (`T<tx_num>`) and check whether the directed Precedence Graph is acyclic.\nPrint exactly 2 lines:\n1. Unique sorted edges `T<from>->T<to>` comma-joined (sorted numerically by `(from_num, to_num)`), or `NO_EDGES` if none.\n2. `SERIALIZABLE=<True/False>` (`True` iff acyclic, `False` if any cycle exists).",starterFiles:{"main.py":`import re

tokens = input().strip().split()
ops = []
for tok in tokens:
    m = re.fullmatch(r"([RW])(\\d+)\\(([^)]+)\\)", tok)
    op, tx, item = m.group(1), int(m.group(2)), m.group(3)
    ops.append((op, tx, item))

# TODO: build unique edges set((tx_i, tx_j)) for conflicts (tx_i != tx_j, same item, >= 1 'W')
# TODO: run Kahn's topological sort or DFS cycle check across all distinct txs
# TODO: print sorted edges (T1->T2,...) or NO_EDGES, then SERIALIZABLE=<True/False>
`},solutionCode:`import re
from collections import deque

tokens = input().strip().split()
ops = []
txs = set()
for tok in tokens:
    m = re.fullmatch(r"([RW])(\\d+)\\(([^)]+)\\)", tok)
    op, tx, item = m.group(1), int(m.group(2)), m.group(3)
    ops.append((op, tx, item))
    txs.add(tx)

edges = set()
for i in range(len(ops)):
    op1, tx1, it1 = ops[i]
    for j in range(i + 1, len(ops)):
        op2, tx2, it2 = ops[j]
        if tx1 != tx2 and it1 == it2 and ("W" in (op1, op2)):
            edges.add((tx1, tx2))

sorted_edges = sorted(edges)
print(",".join(f"T{u}->T{v}" for u, v in sorted_edges) if sorted_edges else "NO_EDGES")

adj = {t: [] for t in txs}
indeg = {t: 0 for t in txs}
for u, v in sorted_edges:
    adj[u].append(v)
    indeg[v] += 1

q = deque([t for t in txs if indeg[t] == 0])
visited = 0
while q:
    u = q.popleft()
    visited += 1
    for v in adj[u]:
        indeg[v] -= 1
        if indeg[v] == 0:
            q.append(v)

print(f"SERIALIZABLE={visited == len(txs)}")
`,testCases:[{id:"tc-49-1",tier:"basic",label:"Cycle T1 <-> T2 fails Conflict Serializability",stdin:`W1(X) R2(X) W2(Y) R1(Y)
`,expectedStdout:`T1->T2,T2->T1
SERIALIZABLE=False`},{id:"tc-49-2",tier:"edge",label:"Read-Read operations never conflict -> NO_EDGES + Serializable",stdin:`R1(X) R2(X) R3(X)
`,expectedStdout:`NO_EDGES
SERIALIZABLE=True`},{id:"tc-49-3",tier:"stress",label:"Interleaved DAG T1->T2->T3 (acyclic) IS Conflict Serializable",stdin:`R1(A) W2(A) R2(B) W3(B) W1(C) R3(C)
`,expectedStdout:`T1->T2,T1->T3,T2->T3
SERIALIZABLE=True`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot ACID, Concurrency & ARIES Recovery Bugs",context:"Select ALL false claims below.",lines:["# Claim A: Two reads R1(X) and R2(X) create a conflict edge T1 -> T2.","# Claim B: Strict 2PL releases exclusive locks as soon as the final Write finishes, BEFORE COMMIT.","# Claim C: WAL requires flushing log records to disk BEFORE overwriting dirty database pages.","# Claim D: ARIES runs Analysis -> Redo -> Undo in that exact order."],acceptedLines:[0,1],explanation:"Line 1 (Claim A) is **FALSE**: Reads commute cleanly (`Read-Read` NEVER conflicts!). Line 2 (Claim B) is **FALSE**: Regular 2PL allows early release, whereas **Strict 2PL** MUST hold exclusive (`X`) locks until **COMMIT/ABORT** so no other TX can read uncommitted dirty writes!",fixSnippet:"# Only W-R, R-W, W-W conflict; Strict 2PL holds ALL X-locks until COMMIT/ABORT!",bugTag:"python-logic"},feynman:{question:"Explain how Precedence Graphs decide Conflict Serializability, contrast Strict 2PL vs Snapshot MVCC, and trace ARIES Analysis -> Redo -> Undo after a crash.",rubricKeywords:["precedence","cycle","strict 2pl","mvcc","wal","aries"],sampleChecklist:["Conflicting ops (same item, diff TX, >=1 Write) build edges; acyclic DAG means Conflict Serializable.","Strict 2PL holds exclusive locks until commit; MVCC serves readers snapshot versions without blocking writers.","WAL writes log before dirty page flush; ARIES runs Analysis -> Redo -> Undo using LSNs and CLRs."]},drawers:{oaPatterns:["Remember: Every **Conflict-Serializable** schedule is **View-Serializable**, NOT vice versa (**Blind Writes** like `W2(X)` can make a schedule View-Serializable even with a precedence cycle)!"],underTheHood:["Why does PostgreSQL run **MVCC** `VACUUM`? Because updating/deleting a row marks the old tuple dead rather than overwriting it in place, keeping snapshots fast until `VACUUM` reclaims dead tuple slots!"]}}],c=[{id:"ch-50",chapterNumber:22,trackId:13,language:"python",title:"Supervised Learning: Regression, Overfitting & Evaluation Metrics",subtitle:"Train/Test split, Data Leakage, Bias-Variance, Gradient Descent, Sigmoid & Precision/Recall/F1",mentalModel:"Think of **Underfitting (High Bias)** as studying zero notes before an exam, **Overfitting (High Variance)** as memorizing exact practice-test answers word-for-word (ace practice, bomb unseen questions!), and **Data Leakage** as accidentally peeking at test answers while scaling training features!",keyTakeaways:["Machine Learning splits into **Supervised** (labeled `X -> y`: Regression continuous, Classification discrete), **Unsupervised** (unlabeled structure: Clustering, PCA), and **Reinforcement Learning** (reward-driven sequential policies).","ALWAYS run `train_test_split` **BEFORE** fitting scalers (`StandardScaler`, `MinMaxScaler`) or imputers — fitting a scaler on the whole dataset leaks Test mean/std into Training (**Data Leakage**!).","**Linear Regression** optimizes weights via **Gradient Descent** (`w -= lr * grad`) minimizing MSE ($\\frac{1}{n}\\sum(y - \\hat{y})^2$); **Logistic Regression** maps scores via **Sigmoid** $\\sigma(z) = \\frac{1}{1+e^{-z}}$ minimizing Binary Cross-Entropy.",'NEVER trust raw **Accuracy** on imbalanced data (99% healthy, 1% fraud -> predicting "healthy" always scores 99%!). Use **Confusion Matrix** (`TP, FP, FN, TN`), **Precision** ($\\frac{TP}{TP+FP}$), **Recall** ($\\frac{TP}{TP+FN}$), and **$F_1$** ($\\frac{2PR}{P+R}$).'],conceptSteps:[{title:"1. Data Leakage, Feature Scaling & Bias-Variance Tradeoff",subtopics:["Train / Validation / Test Split Discipline","Data Leakage via Full-Dataset Scaling","StandardScaler (.fit on Train, .transform on Test)","Underfitting (High Bias) vs Overfitting (High Variance)","Remedies (More Data, Regularization, Pruning, CV)"],analogy:"Standardizing (`(x - mean) / std`) across ALL rows before splitting lets test-set extremes shift your training scale — always `.fit()` strictly on `X_train`, then only `.transform()` on `X_val` and `X_test`!",explanation:"Before training any model, split data into Training, Validation, and Test sets so your final evaluation remains an honest unseen exam. Fitting scalers or imputers on the entire dataset before splitting leaks test-set mean and standard deviation into training (**Data Leakage**), artificially inflating validation scores. Beyond leakage, diagnose model generalization via the **Bias-Variance Tradeoff**: **High Bias (Underfitting)** happens when a model is too simple (like fitting a straight line to a parabola), causing high error on BOTH Train and Test. **High Variance (Overfitting)** happens when a model memorizes training noise (like an unconstrained depth-30 Decision Tree), giving near-100% Train accuracy yet poor Test accuracy. Fix overfitting with more training data, `L1`/`L2` regularization, shallow depth limits, or cross-validation.",snippet:`import numpy as np

X_train = np.array([10.0, 20.0, 30.0])
X_test = np.array([40.0])

# SAFE: compute stats from X_train ONLY!
mu, sigma = X_train.mean(), X_train.std()
X_train_scaled = (X_train - mu) / sigma
X_test_scaled = (X_test - mu) / sigma
print("Scaled test safely:", round(float(X_test_scaled[0]), 2))`,examples:[{label:"Normal: Train-Only Standardization Without Data Leakage",code:`import numpy as np

X_train = np.array([10.0, 20.0, 30.0])
X_test = np.array([50.0])
mu, sd = X_train.mean(), X_train.std()
print("Train mu/sd:", round(float(mu), 1), round(float(sd), 2))
print("Test z-score:", round(float((X_test[0] - mu) / sd), 2))`,expectedOutput:`Train mu/sd: 20.0 8.16
Test z-score: 3.67`,whyItWorks:"Computing `mu` and `sd` solely from `X_train` keeps `X_test` completely unseen during `.fit()`, then `.transform()` applies those exact training parameters."},{label:"Edge/Trap: Leaky Scaling Shifts Training Values Using Test Outlier",code:`import numpy as np

X_train = np.array([10.0, 20.0, 30.0])
X_test = np.array([1000.0])
leaky_all = np.concatenate([X_train, X_test])
print("Leaky mean:", leaky_all.mean(), "| Safe train mean:", X_train.mean())`,expectedOutput:"Leaky mean: 265.0 | Safe train mean: 20.0",whyItWorks:"Fitting on the combined dataset lets one test outlier drag the mean from `20.0` to `265.0`, corrupting every scaled training point."},{label:"Real Mini-Scenario: Diagnosing Bias vs Variance From Train/Test Errors",code:`def diagnose(train_err, val_err):
    if train_err > 0.20 and val_err > 0.20:
        return "High Bias (Underfitting)"
    if val_err - train_err > 0.15:
        return "High Variance (Overfitting)"
    return "Well-Balanced Fit"

print(diagnose(0.28, 0.30), "|", diagnose(0.01, 0.24))`,expectedOutput:"High Bias (Underfitting) | High Variance (Overfitting)",whyItWorks:"High error on both sets signals underfitting, whereas near-zero train error paired with a large validation gap signals overfitting."}],symbolBreakdown:[{symbol:"Data Leakage",meaning:"Test distribution stats sneaking into preprocessing/training"},{symbol:"Underfitting (Bias)",meaning:"High Train error AND high Test error (model too simple)"},{symbol:"Overfitting (Variance)",meaning:"Tiny Train error, huge Test error (memorized training noise)"}],rememberHook:"Split FIRST, `.fit()` on Train ONLY, `.transform()` on Train & Test; high Train+Test error = Bias, Train<<Test error = Variance!",checkQuestion:"Why does fitting `StandardScaler` before `train_test_split` cause Data Leakage, and how do train vs validation errors distinguish Bias from Variance? Ready for Topic 2?"},{title:"2. Linear Regression, Gradient Descent & Logistic Sigmoid",subtopics:["Linear Regression y_hat = w^T x + b","MSE, RMSE & R^2 Goodness-of-Fit","Gradient Descent Update (w -= η * grad)","Learning Rate η Too Small vs Diverging","Logistic Sigmoid σ(z) = 1 / (1 + e^(-z))"],analogy:"**Gradient Descent** walks downhill blindfolded: feel the slope (**gradient** `∇L`) and step in the opposite direction weighted by Learning Rate `η`!",explanation:"Linear Regression predicts continuous targets via `y_hat = w^T x + b`, minimizing **Mean Squared Error (MSE)** and scored by **R^2 = 1 - sum((y - y_hat)^2) / sum((y - y_mean)^2)**, where `1.0` is a perfect fit and `0.0` is no better than predicting the constant mean. Iterative optimization updates weights with **Gradient Descent**: `w -= lr * grad`. Too tiny a learning rate `η` crawls slowly, while too large an `η` overshoots the valley and diverges! For binary classification, **Logistic Regression** passes the linear logit `z = w^T x + b` through the **Sigmoid** function `σ(z) = 1 / (1 + exp(-z))` into `(0, 1)` probabilities, minimizing Binary Cross-Entropy and predicting `1` when probability `>= threshold` (`0.5` default).",snippet:`import numpy as np

def sigmoid(z):
    return 1.0 / (1.0 + np.exp(-z))

logits = np.array([-2.0, 0.0, 2.0])
probs = sigmoid(logits)
print("Probs:", np.round(probs, 3))  # [0.119, 0.5, 0.881]`,examples:[{label:"Normal: Sigmoid Probabilities & R^2 Computation",code:`import math

def sigmoid(z):
    return 1.0 / (1.0 + math.exp(-z))

y = [10.0, 20.0, 30.0]
y_hat = [11.0, 19.0, 30.0]
ss_res = sum((a - b) ** 2 for a, b in zip(y, y_hat))
mean_y = sum(y) / len(y)
ss_tot = sum((a - mean_y) ** 2 for a in y)
print("R2:", round(1 - ss_res / ss_tot, 3), "| sig(0):", sigmoid(0))`,expectedOutput:"R2: 0.99 | sig(0): 0.5",whyItWorks:"`R^2` compares model squared error (`2.0`) against baseline variance (`200.0`) giving `0.99`, and `sigmoid(0)` always equals `0.5`."},{label:"Edge/Trap: Overshooting Minimum With Too-Large Learning Rate η",code:`def step_gd(lr, steps=4):
    w = 4.0   # Minimize L(w) = w^2, grad = 2*w
    for _ in range(steps):
        w = w - lr * (2 * w)
    return round(w, 2)

print("Good lr=0.2 ->", step_gd(0.2), "| Diverging lr=1.2 ->", step_gd(1.2))`,expectedOutput:"Good lr=0.2 -> 0.52 | Diverging lr=1.2 -> 15.37",whyItWorks:"With `lr = 0.2`, `w` shrinks smoothly toward `0`; with `lr = 1.2`, each step jumps past `0` to a larger magnitude (`4 -> -5.6 -> 7.84...`)."},{label:"Real Mini-Scenario: Fitting 1D Line Weight via 3 Gradient Descent Steps",code:`x, y = [1.0, 2.0, 3.0], [2.0, 4.0, 6.0]  # True slope w = 2.0
w, lr = 0.0, 0.1
for _ in range(5):
    grad = sum(2 * (w * xi - yi) * xi for xi, yi in zip(x, y)) / len(x)
    w -= lr * grad
print("Learned slope w:", round(w, 3))`,expectedOutput:"Learned slope w: 1.999",whyItWorks:"Subtracting `lr * d(MSE)/dw` rapidly steers `w` from `0.0` to the exact true slope `2.0`."}],symbolBreakdown:[{symbol:"w = w - lr * grad",meaning:"Gradient Descent step downhill on loss surface"},{symbol:"R^2 Score",meaning:"Fraction of target variance explained by model (1.0 = perfect)"},{symbol:"Sigmoid σ(z)",meaning:"Squashes (-inf, +inf) scores cleanly into (0, 1) probabilities"}],rememberHook:"Learning rate `η` too tiny -> slow convergence; `η` too large -> overshoots and diverges! `sigmoid(0) == 0.5`.",checkQuestion:"What happens when the Gradient Descent learning rate `η` is too large, and what range of outputs does Sigmoid produce? Ready for Topic 3?"},{title:"3. Decision Trees (Gini / Entropy) & K-Nearest Neighbors (KNN)",subtopics:["KNN Lazy Distance Voting (Euclidean)","Why KNN Requires Feature Scaling","Decision Tree Recursive Splitting","Gini Impurity (1 - sum(p_i ** 2)) & Entropy","Controlling Overfitting via max_depth"],analogy:"**KNN** needs ZERO training equation — it saves points and votes using the `K` closest neighbors at prediction time (lazy learner, very sensitive to feature scale!).",explanation:"Because **KNN** computes Euclidean distances (`sqrt(sum((a - b) ** 2))`), unscaled Salary (`100,000`) completely swamps Age (`25`) unless features are scaled first! Choosing `K` balances noise (`K = 1` overfits) vs smoothing (`K` too large underfits). Meanwhile, **Decision Trees** are scale-invariant because each split only thresholds one feature at a time, picking splits that maximize Information Gain by lowering **Gini Impurity** (`1 - sum(p_i ** 2)`) or **Entropy** (`-sum(p_i * log2(p_i))`). A pure leaf has `Gini == 0.0` and `Entropy == 0.0`, while a 50/50 binary split has maximum `Gini == 0.5` and `Entropy == 1.0`. Cap `max_depth` or `min_samples_leaf` so trees do not memorize noise!",snippet:`import numpy as np
# Gini impurity of a 50/50 split vs pure 100/0 leaf:
def gini(counts):
    p = np.array(counts) / sum(counts)
    return float(1.0 - np.sum(p ** 2))
print("50/50 Gini:", gini([5, 5]), "| Pure Gini:", gini([10, 0]))`,examples:[{label:"Normal: Comparing Gini Impurity & Entropy Across Splits",code:`import math

def gini(counts):
    tot = sum(counts)
    return round(1.0 - sum((c / tot) ** 2 for c in counts if c), 3)

def entropy(counts):
    tot = sum(counts)
    return round(-sum((c / tot) * math.log2(c / tot) for c in counts if c), 3)

print("50/50 -> Gini:", gini([5, 5]), "Ent:", entropy([5, 5]))
print("90/10 -> Gini:", gini([9, 1]), "Ent:", entropy([9, 1]))`,expectedOutput:`50/50 -> Gini: 0.5 Ent: 1.0
90/10 -> Gini: 0.18 Ent: 0.469`,whyItWorks:"Balanced 50/50 nodes maximize impurity (`Gini=0.5`, `Entropy=1.0`), whereas skewed 90/10 nodes drop sharply toward `0.0`."},{label:"Edge/Trap: Unscaled Salary Dominates KNN Distance Over Age",code:`import math

a = (25, 50000)   # (age, salary)
b = (65, 50000)   # 40 years older, same salary!
c = (25, 50100)   # Same age, 100 higher salary!
d_age_diff = math.dist(a, b)
d_sal_diff = math.dist(a, c)
print("Dist(age+40):", d_age_diff, "| Dist(sal+100):", d_sal_diff)`,expectedOutput:"Dist(age+40): 40.0 | Dist(sal+100): 100.0",whyItWorks:"Without feature scaling, a tiny `100` currency shift outweighs a massive `40`-year age difference (`100.0 > 40.0`), distorting KNN neighbors."},{label:"Real Mini-Scenario: 3-NN Majority Vote Classifier",code:`import math

train = [((1.0, 1.0), "A"), ((1.2, 0.9), "A"), ((5.0, 5.0), "B"), ((4.8, 5.2), "B")]
query = (1.5, 1.2)
nearest = sorted(train, key=lambda row: math.dist(row[0], query))[:3]
votes = [label for _, label in nearest]
pred = max(set(votes), key=votes.count)
print("3-NN votes:", votes, "-> Pred:", pred)`,expectedOutput:"3-NN votes: ['A', 'A', 'B'] -> Pred: A",whyItWorks:'Sorting stored training points by Euclidean distance to `query` and taking the majority label among the top `K = 3` yields `"A"`.'}],symbolBreakdown:[{symbol:"KNN Scaling Rule",meaning:"MUST normalize features before Euclidean distance voting"},{symbol:"Gini = 0",meaning:"Pure leaf node where all samples share 1 class (max 0.5 for 2 classes)"},{symbol:"max_depth",meaning:"Key hyperparameter preventing Decision Tree overfitting"}],rememberHook:"Trees do NOT care about feature scaling; KNN, SVM, Linear/Logistic Regression & Neural Nets ALL DO!",checkQuestion:"Why does KNN break on unscaled features while Decision Trees remain unaffected, and what Gini value means a pure leaf? Ready for Topic 4?"},{title:"4. Confusion Matrix, Precision, Recall, F1 & Threshold Tuning",subtopics:["Why Accuracy Misleads on Imbalanced Data","Confusion Matrix (TP, FP, FN, TN)","Precision = TP / (TP + FP) vs Recall = TP / (TP + FN)","F1 Harmonic Mean = 2 * P * R / (P + R)","Threshold Tuning Precision-Recall Tradeoff"],analogy:'**Precision** asks: "When the fire alarm rings, how often is there actually a fire?" **Recall** asks: "Out of all real fires, how many did our alarm catch?"',explanation:"On imbalanced datasets (like 99% healthy and 1% fraud), predicting `\"healthy\"` every time scores 99% **Accuracy** while catching zero fraud! Always inspect the **Confusion Matrix**: `TP` (true=`1`, pred=`1`), `FP` (false alarm: true=`0`, pred=`1`), `FN` (missed positive: true=`1`, pred=`0`), and `TN` (true=`0`, pred=`0`). **Precision** (`TP / (TP + FP)`) measures positive prediction quality (crucial for spam filters so real emails aren't blocked). **Recall** (`TP / (TP + FN)`) measures positive coverage (crucial for cancer or fraud screening so positives aren't missed). Raising the probability threshold raises Precision and lowers Recall; **F1 Score** (`2 * P * R / (P + R)`) uses the harmonic mean so a terrible score in either metric pulls F1 sharply down.",snippet:`import numpy as np
y_t = np.array([1, 0, 1, 1, 0])
y_p = np.array([1, 1, 1, 0, 0])
tp = int(np.sum((y_t == 1) & (y_p == 1)))
fp = int(np.sum((y_t == 0) & (y_p == 1)))
fn = int(np.sum((y_t == 1) & (y_p == 0)))
prec = tp / (tp + fp)
rec = tp / (tp + fn)
print(f"P={prec:.2f} R={rec:.2f} F1={2*prec*rec/(prec+rec):.2f}")`,examples:[{label:"Normal: Computing Precision, Recall & F1 From Predictions",code:`y_true = [1, 0, 1, 1, 0]
y_pred = [1, 1, 1, 0, 0]
tp = sum(t == 1 and p == 1 for t, p in zip(y_true, y_pred))
fp = sum(t == 0 and p == 1 for t, p in zip(y_true, y_pred))
fn = sum(t == 1 and p == 0 for t, p in zip(y_true, y_pred))
prec, rec = tp / (tp + fp), tp / (tp + fn)
f1 = 2 * prec * rec / (prec + rec)
print(f"P={prec:.2f} R={rec:.2f} F1={f1:.2f}")`,expectedOutput:"P=0.67 R=0.67 F1=0.67",whyItWorks:"With `TP=2`, `FP=1`, and `FN=1`, both Precision (`2/3`) and Recall (`2/3`) equal `0.67`, giving harmonic mean `F1 = 0.67`."},{label:"Edge/Trap: Arithmetic Mean vs Harmonic Mean F1 on Imbalanced P/R",code:`p, r = 1.0, 0.02
arith = (p + r) / 2
f1 = 2 * p * r / (p + r)
print(f"Misleading avg={arith:.2f} | Honest F1={f1:.3f}")`,expectedOutput:"Misleading avg=0.51 | Honest F1=0.039",whyItWorks:"Even with `100%` Precision, missing `98%` of positives (`Recall=0.02`) drives harmonic mean `F1` down to `0.039` instead of `0.51`."},{label:"Real Mini-Scenario: Sweeping Probability Thresholds for Recall vs Precision",code:`probs = [0.9, 0.6, 0.4, 0.2]
y_true = [1, 0, 1, 0]
for th in [0.5, 0.35]:
    preds = [1 if p >= th else 0 for p in probs]
    tp = sum(t == 1 and p == 1 for t, p in zip(y_true, preds))
    fp = sum(t == 0 and p == 1 for t, p in zip(y_true, preds))
    fn = sum(t == 1 and p == 0 for t, p in zip(y_true, preds))
    print(f"th={th}: Prec={tp/(tp+fp):.2f}, Rec={tp/(tp+fn):.2f}")`,expectedOutput:`th=0.5: Prec=0.50, Rec=0.50
th=0.35: Prec=0.67, Rec=1.00`,whyItWorks:"Lowering the decision threshold from `0.5` to `0.35` catches the `0.4` positive case, boosting Recall from `0.50` to `1.00`."}],symbolBreakdown:[{symbol:"Precision = TP/(TP+FP)",meaning:"Minimizing False Positives (spam filter shouldn't block real mail)"},{symbol:"Recall = TP/(TP+FN)",meaning:"Minimizing False Negatives (cancer/fraud detection)"},{symbol:"F1 Score",meaning:"Harmonic mean 2*P*R/(P+R) balancing Precision & Recall cleanly"}],rememberHook:"Spam filter prioritizes **Precision** (no lost real emails); Disease/fraud detector prioritizes **Recall** (catch every case)!",checkQuestion:"Why does F1 use the harmonic mean instead of a simple average of Precision and Recall, and how does lowering threshold affect Recall? Ready for Memory Trace & Lab 50?"}],memoryHooks:[{question:"Why is Accuracy dangerous on a 99% negative dataset?",answer:"A dumb classifier always outputting `0` gets 99% Accuracy while having **0.0 Recall** on real positives!"},{question:"How do you prevent preprocessing **Data Leakage**?",answer:"Split Train/Test first, then fit scalers/imputers ONLY on `X_train` and apply `.transform()` to `X_test`."},{question:"What diagnoses Overfitting vs Underfitting?",answer:"Overfitting: very low Train error + high Test error; Underfitting: high Train AND high Test error."}],predictBeforeRun:{prompt:"A cancer detector predicts `[0, 0, 0, 0]` on ground truth `[0, 0, 0, 1]`. What are Accuracy and Recall?",brokenCode:"# y_true = [0, 0, 0, 1], y_pred = [0, 0, 0, 0]",fixedCode:"Accuracy = 0.75, Recall = 0.00.",options:["Accuracy = 1.00, Recall = 1.00","Accuracy = 0.75, Recall = 1.00","Accuracy = 0.75, Recall = 0.00","Accuracy = 0.25, Recall = 0.50"],correctIndex:2,explanation:"`3` of `4` negatives match (`TN = 3`), giving `Accuracy = 3/4 = 0.75`, while `TP = 0, FN = 1` gives `Recall = 0 / (0 + 1) = 0.00`!"},visualizerSteps:[{step:1,line:5,caption:"Thresholding `y_pred = (probs >= th)` converts continuous Sigmoid probabilities into binary `{0, 1}` predictions.",codeExcerpt:"y_pred = (probs >= th).astype(int)",cells:[{id:"prb",name:"y_prob",type:"ndarray",value:"[0.9, 0.4, 0.7, 0.2]",address:"0xH100",region:"heap",note:"Model confidences"},{id:"prd",name:"y_pred (th=0.5)",type:"ndarray",value:"[1, 0, 1, 0]",address:"0xH140",region:"heap",note:"Binary decisions"}]},{step:2,line:9,caption:"Confusion Matrix counts `(TP, FP, FN, TN)` vectorially via NumPy boolean masks to compute Precision, Recall & F1 safely.",codeExcerpt:"f1 = 2 * prec * rec / (prec + rec)",cells:[{id:"cm",name:"F1 Harmonic Mean",type:"float",value:"0.800",address:"0xH180",region:"stack",note:"Zero-div guarded"}]}],parsons:{prompt:"Order the safe ML preprocessing + metric computation steps without Data Leakage:",lines:["X_train, X_test, y_train, y_test = split(X, y)","mu, std = X_train.mean(axis=0), X_train.std(axis=0)","X_train_s, X_test_s = (X_train - mu) / std, (X_test - mu) / std","model.fit(X_train_s, y_train)","score = evaluate_f1(y_test, model.predict(X_test_s))"],correctOrder:[0,1,2,3,4],hint:"Split first -> compute stats ONLY from X_train -> transform both -> fit model -> evaluate on test."},challenge:{title:"ML Lab 1: Vectorized Confusion Matrix, Precision, Recall & F1 Scorer",prompt:"Read 3 lines:\n- Line 1: space-separated ground-truth binary labels `0`/`1` (`y_true`)\n- Line 2: space-separated predicted probabilities in `[0.0, 1.0]` (`y_prob`)\n- Line 3: classification threshold float `th`\nUsing NumPy:\n1. Set `y_pred = (y_prob >= th).astype(int)`.\n2. Compute `TP`, `FP`, `FN`, `TN`.\n3. Compute `acc = (TP + TN) / len(y_true)`, `prec = TP / (TP + FP)` (0.0 if denom==0), `rec = TP / (TP + FN)` (0.0 if denom==0), and `f1 = 2 * prec * rec / (prec + rec)` (0.0 if `prec + rec == 0`).\nPrint 2 lines:\n1. `TP=<int> FP=<int> FN=<int> TN=<int>`\n2. `acc=<float:.3f> prec=<float:.3f> rec=<float:.3f> f1=<float:.3f>`",starterFiles:{"main.py":`import numpy as np

y_true = np.array(list(map(int, input().split())))
y_prob = np.array(list(map(float, input().split())))
th = float(input())

# TODO: compute y_pred = (y_prob >= th).astype(int)
# TODO: compute TP, FP, FN, TN and guarded acc, prec, rec, f1
# TODO: print both formatted summary lines
`},solutionCode:`import numpy as np

y_true = np.array(list(map(int, input().split())))
y_prob = np.array(list(map(float, input().split())))
th = float(input())

y_pred = (y_prob >= th).astype(int)
tp = int(np.sum((y_true == 1) & (y_pred == 1)))
fp = int(np.sum((y_true == 0) & (y_pred == 1)))
fn = int(np.sum((y_true == 1) & (y_pred == 0)))
tn = int(np.sum((y_true == 0) & (y_pred == 0)))

acc = (tp + tn) / len(y_true)
prec = tp / (tp + fp) if (tp + fp) > 0 else 0.0
rec = tp / (tp + fn) if (tp + fn) > 0 else 0.0
f1 = (2 * prec * rec) / (prec + rec) if (prec + rec) > 0 else 0.0

print(f"TP={tp} FP={fp} FN={fn} TN={tn}")
print(f"acc={acc:.3f} prec={prec:.3f} rec={rec:.3f} f1={f1:.3f}")
`,testCases:[{id:"tc-50-1",tier:"basic",label:"Balanced predictions with threshold=0.5",stdin:`1 0 1 1 0 0
0.9 0.6 0.8 0.3 0.2 0.1
0.5
`,expectedStdout:`TP=2 FP=1 FN=1 TN=2
acc=0.667 prec=0.667 rec=0.667 f1=0.667`},{id:"tc-50-2",tier:"edge",label:"Zero positive predictions safely guard Precision/Recall/F1 = 0.000",stdin:`0 0 0 1
0.1 0.2 0.3 0.4
0.9
`,expectedStdout:`TP=0 FP=0 FN=1 TN=3
acc=0.750 prec=0.000 rec=0.000 f1=0.000`},{id:"tc-50-3",tier:"stress",label:"Boundary probability == threshold counts as Positive (>= th)",stdin:`1 1 0 0
0.50 0.49 0.50 0.10
0.50
`,expectedStdout:`TP=1 FP=1 FN=1 TN=1
acc=0.500 prec=0.500 rec=0.500 f1=0.500`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Data Leakage & Zero-Division Bugs",context:"Select ALL buggy lines in this ML pipeline.",lines:["import numpy as np","scaler_mean, scaler_std = X_all.mean(), X_all.std()","X_train_s = (X_train - scaler_mean) / scaler_std","prec = tp / (tp + fp)  # assume tp == 0 and fp == 0 possible","y_pred = (probs >= 0.5).astype(int)"],acceptedLines:[1,3],explanation:"Line 2 leaks Test set mean/std into training (`scaler_mean` MUST be computed on `X_train` ONLY!). Line 4 throws `ZeroDivisionError` when a strict threshold makes zero positive predictions (`tp + fp == 0`).",fixSnippet:`mu, sd = X_train.mean(), X_train.std()
prec = tp / (tp + fp) if (tp + fp) > 0 else 0.0`,bugTag:"python-logic"},feynman:{question:"Explain Preprocessing Data Leakage, Bias-Variance tradeoff, and why imbalanced classification needs Precision/Recall/F1 over raw Accuracy.",rubricKeywords:["leakage","bias","variance","precision","recall","f1"],sampleChecklist:["Fit scalers strictly on X_train before transforming X_test.","High Bias = underfitting; High Variance = overfitting.","Imbalanced data inflates Accuracy; Precision tracks false alarms, Recall tracks missed positives, F1 balances both."]},drawers:{oaPatterns:["Remember: Regularization (`L1`/`L2`) shrinks weights on noisy features; dropping threshold increases Recall while decreasing Precision!"],underTheHood:["Logistic Regression uses the convex log-loss (Binary Cross-Entropy) instead of MSE because MSE combined with Sigmoid produces a non-convex surface with flat local plateaus."]}},{id:"ch-51",chapterNumber:23,trackId:13,language:"python",title:"Unsupervised Learning, Regularization, Cross-Validation & Ensembles",subtitle:"k-Fold CV, L1/L2 Regularization, K-Means Clustering (Inertia), PCA & Random Forest vs Boosting",mentalModel:`Think of **K-Means** as dropping $K$ magnets onto a scatter plot and repeating "claim nearest points -> jump magnet to center of your points" until settled; think of **Bagging (Random Forest)** as polling 100 independent doctors in parallel, while **Boosting (XGBoost)** passes each previous doctor's mistakes to the next specialist sequentially!`,keyTakeaways:["**$k$-Fold Cross-Validation** splits training data into $k$ slices, training/validating $k$ times so no lucky single split biases hyperparameter selection (keep Test set completely untouched for final reporting!).","**Regularization** prevents huge overfitted weights: **L1 (Lasso)** adds $\\lambda \\sum |w_i|$ pushing noisy weights to **exact zero** (built-in feature selection!); **L2 (Ridge)** adds $\\lambda \\sum w_i^2$ shrinking weights smoothly toward zero.","**K-Means Clustering** alternates (1) **Assignment** (`argmin_j ||x_i - c_j||^2`) and (2) **Centroid Update** (`mean` of assigned points), minimizing within-cluster sum of squares (**WCSS / Inertia**). Pick $K$ with the **Elbow Method**.","**PCA** projects correlated features onto orthogonal eigenvectors of maximum variance; **Bagging / Random Forests** average parallel bootstrapped trees (cuts **Variance**), while **Gradient Boosting** trains sequential trees on residual errors (cuts **Bias**)."],conceptSteps:[{title:"1. k-Fold Cross-Validation & L1 (Lasso) vs L2 (Ridge) Regularization",subtopics:["k-Fold Cross-Validation Rotation","Keeping Final Test Set Untouched","L1 (Lasso) Sparse Penalty (λ * sum|w|)","L2 (Ridge) Smooth Shrinkage (λ * sum(w^2))"],analogy:"**L1 Lasso** acts like a ruthless minimalist shrinking clutter weights all the way to **`0.0`**, deleting useless columns automatically; **L2 Ridge** trims every weight gently without dropping correlated features.",explanation:"Never tune hyperparameters (`max_depth`, `alpha`) directly on your final Test set, or your test accuracy becomes optimistically biased. Instead, use **k-Fold Cross-Validation** (typically `k = 5` or `10`): slice the Training set into `k` folds, train on `k - 1` folds, validate on the remaining fold, and average across all `k` rotations. To prevent huge overfitted weights, add a **Regularization** penalty scaled by `λ`: **L1 (Lasso)** adds `λ * sum(|w_i|)`, whose sharp diamond constraint corners force weak weights to **exact zero** (built-in feature selection!), while **L2 (Ridge)** adds `λ * sum(w_i ** 2)`, whose circular contour smoothly shrinks correlated weights together without zeroing them out.",snippet:`w = [2.0, -3.0, 0.5]
lam = 0.1
l1_pen = lam * sum(abs(x) for x in w)
l2_pen = lam * sum(x * x for x in w)
print(f"L1={l1_pen:.2f}, L2={l2_pen:.2f}")`,examples:[{label:"Normal: Comparing L1 vs L2 Penalties on Weight Vector",code:`weights = [3.0, -2.0, 0.1]
lam = 0.1
l1 = round(lam * sum(abs(w) for w in weights), 3)
l2 = round(lam * sum(w ** 2 for w in weights), 3)
print("L1 penalty:", l1, "| L2 penalty:", l2)`,expectedOutput:"L1 penalty: 0.51 | L2 penalty: 1.301",whyItWorks:"`L2` squares larger weights (`3.0 ** 2 = 9.0`) so it penalizes outlier weights heavily while barely penalizing tiny weights (`0.1 ** 2 = 0.01`)."},{label:"Edge/Trap: L1 Shrinks Tiny Noisy Weights to Exact Zero",code:`def soft_threshold(w, lam):
    if w > lam: return w - lam
    if w < -lam: return w + lam
    return 0.0

raw_w = [2.5, 0.08, -0.05, -1.8]
l1_w = [round(soft_threshold(w, 0.1), 2) for w in raw_w]
print("L1 pruned weights:", l1_w)`,expectedOutput:"L1 pruned weights: [2.4, 0.0, 0.0, -1.7]",whyItWorks:"Because L1 has constant slope `+-λ` near `0`, small noisy weights (`0.08`, `-0.05`) snap cleanly to `0.0` (sparse feature selection)."},{label:"Real Mini-Scenario: Generating 5-Fold CV Train/Val Index Splits",code:`n = 10
k = 5
fold_sz = n // k
for fold in range(k):
    val_idx = list(range(fold * fold_sz, (fold + 1) * fold_sz))
    train_idx = [i for i in range(n) if i not in val_idx]
    if fold == 0:
        print("Fold 0 val:", val_idx, "| train len:", len(train_idx))`,expectedOutput:"Fold 0 val: [0, 1] | train len: 8",whyItWorks:"Each of the 5 rotations holds out a fresh 2-sample validation slice (`20%`) and trains on the remaining 8 samples (`80%`)."}],symbolBreakdown:[{symbol:"k-Fold CV",meaning:"Rotates validation slice k times across Training set before Test eval"},{symbol:"L1 (Lasso)",meaning:"Penalizes |w| -> forces irrelevant weights to exact 0"},{symbol:"L2 (Ridge)",meaning:"Penalizes `w ** 2` -> smooth shrinkage against multicollinearity"}],rememberHook:"L1 = diamond sparse (`w -> 0` feature selection); L2 = circle smooth shrinkage; never tune hyperparameters on Test!",checkQuestion:"Why does L1 produce exact zeros while L2 shrinks weights smoothly, and why keep the Test set untouched during k-Fold CV? Ready for Topic 2?"},{title:"2. K-Means Clustering, Centroids & WCSS Inertia",subtopics:["Assignment Step (argmin ||P - C||^2)","Centroid Update Step (Cluster Mean)","WCSS / Inertia Objective","Elbow Method for Picking K","Scaling Sensitivity & Spherical Assumption"],analogy:"Imagine placing `K` pizza delivery hubs: every house orders from the closest hub (Assignment), then each hub relocates to the average `(mean_x, mean_y)` of its customers (Update)!",explanation:"**K-Means** is an unsupervised clustering algorithm that groups `n` unlabeled points around `K` centroids `C`. It alternates two steps until centroids stop moving: **Assignment** assigns each point `P[i]` to its closest centroid `j = argmin ||P[i] - C[j]||^2`, and **Update** moves each centroid `C[j]` to the arithmetic mean of points assigned to cluster `j`. Fit quality is measured by **WCSS (Inertia)** = `sum(||P_i - C_label||^2)`. Watch two classic traps: Inertia shrinks monotonically as `K` grows (reaching `0` when `K == n`), so use the **Elbow Method** rather than minimizing Inertia blindly — and ALWAYS scale features first so large-unit features don't dominate distance!",snippet:`import numpy as np
P = np.array([[0.0, 0.0], [2.0, 0.0], [10.0, 10.0]])
C = np.array([[0.0, 0.0], [9.0, 9.0]])
d2 = ((P[:, None, :] - C[None, :, :]) ** 2).sum(axis=2)
labels = np.argmin(d2, axis=1)
print("Cluster assignments:", labels.tolist())  # [0, 0, 1]`,examples:[{label:"Normal: One Assignment + Centroid Update Iteration",code:`import numpy as np

P = np.array([[0.0, 0.0], [2.0, 0.0], [10.0, 10.0]])
C = np.array([[0.0, 0.0], [9.0, 9.0]])
d2 = ((P[:, None, :] - C[None, :, :]) ** 2).sum(axis=2)
labels = np.argmin(d2, axis=1)
new_C = np.array([P[labels == j].mean(axis=0) for j in range(2)])
print("Labels:", labels.tolist(), "| New centroids:", new_C.tolist())`,expectedOutput:"Labels: [0, 0, 1] | New centroids: [[1.0, 0.0], [10.0, 10.0]]",whyItWorks:"Points `(0,0)` and `(2,0)` attach to centroid `0`, pulling its new center to `(1,0)`, while `(10,10)` pulls centroid `1` to `(10,10)`."},{label:"Edge/Trap: Inertia Drops to Zero When K == N (Use Elbow Method!)",code:`pts = [0.0, 1.0, 10.0]
# K = 1 -> centroid at mean=3.67 -> high WCSS
# K = 3 -> every point is its own centroid -> WCSS = 0.0!
c1 = sum(pts) / len(pts)
wcss_k1 = round(sum((x - c1) ** 2 for x in pts), 2)
wcss_k3 = 0.0
print("K=1 WCSS:", wcss_k1, "| K=3 WCSS:", wcss_k3)`,expectedOutput:"K=1 WCSS: 60.67 | K=3 WCSS: 0.0",whyItWorks:"Minimizing WCSS directly would always pick `K = N` (`0.0` error, zero clustering!), which is why we look for the **Elbow** bend instead."},{label:"Real Mini-Scenario: Computing Cluster WCSS Inertia Cleanly",code:`pts = [(0, 0), (2, 0), (9, 10), (11, 10)]
centroids = [(1, 0), (10, 10)]
labels = [0, 0, 1, 1]
wcss = sum((x - centroids[l][0]) ** 2 + (y - centroids[l][1]) ** 2 for (x, y), l in zip(pts, labels))
print("Total WCSS / Inertia:", wcss)`,expectedOutput:"Total WCSS / Inertia: 4",whyItWorks:"Summing squared Euclidean distances from all 4 points to their assigned centroids gives `1 + 1 + 1 + 1 = 4`."}],symbolBreakdown:[{symbol:"P[:, None] - C[None, :]",meaning:"NumPy broadcasting computing all (N x K) pairwise differences cleanly"},{symbol:"WCSS / Inertia",meaning:"Sum of squared distances from every point to its assigned centroid"},{symbol:"Elbow Method",meaning:"Plot Inertia vs K and pick the bend where gains flatten sharply"}],rememberHook:"K-Means assumes roughly spherical clusters, breaks without feature scaling, and uses the Elbow Method (NOT `min(WCSS)`) to pick `K`!",checkQuestion:"Why does `WCSS` always drop to `0` when `K == N`, and why must features be scaled before running K-Means? Ready for Topic 3?"},{title:"3. PCA (Principal Component Analysis) & Dimensionality Reduction",subtopics:["Centering Features (X - X.mean(axis=0))","Covariance Matrix Σ = (X^T X) / (n - 1)","Eigenvalues & Orthogonal Eigenvectors","Explained Variance Ratio (λ_i / sum(λ))","Projecting Onto Top-k Components"],analogy:"Photographing a 3D fish from its broadest side keeps maximum shape information in 2D — **PCA** rotates axes to find the orthogonal directions with largest variance!",explanation:"**PCA** compresses `d` correlated features into `k` uncorrelated **Principal Components** while retaining maximum variance. First, **center** (and usually standardize!) the data (`Xc = X - X.mean(axis=0)`) so large-scale columns cannot dominate PC1. Second, compute the symmetric **Covariance Matrix** (`np.cov(Xc, rowvar=False)`). Third, compute eigenvalues and orthogonal eigenvectors via `np.linalg.eigh(cov)` and sort descending by eigenvalue `λ_i`. Each ratio `λ_i / sum(λ)` measures the fraction of total variance captured by component `i`. Finally, project `Xc @ top_k_eigenvectors` to reduce dimensionality cleanly.",snippet:`import numpy as np
X = np.array([[1.0, 2.0], [2.0, 4.0], [3.0, 6.0]])
Xc = X - X.mean(axis=0)
cov = np.cov(Xc, rowvar=False)
evals, _ = np.linalg.eigh(cov)
evals = np.sort(evals)[::-1]
print("Top PC variance share:", round(float(evals[0] / evals.sum()), 3))  # 1.0!`,examples:[{label:"Normal: Explained Variance Ratio on Perfectly Collinear Columns",code:`import numpy as np

X = np.array([[1.0, 2.0], [2.0, 4.0], [3.0, 6.0]])  # col2 == 2 * col1!
Xc = X - X.mean(axis=0)
evals, _ = np.linalg.eigh(np.cov(Xc, rowvar=False))
evals = np.sort(evals)[::-1]
ratio = evals / evals.sum()
print("PC1 share:", round(float(ratio[0]), 3), "| PC2 share:", round(float(ratio[1]), 3))`,expectedOutput:"PC1 share: 1.0 | PC2 share: 0.0",whyItWorks:"Because `col2 = 2 * col1`, all data lies on one 1D line, so PC1 captures `100%` of variance and PC2 captures `0%`."},{label:"Edge/Trap: Forgetting to Scale Different Units Hijacks PC1",code:`import numpy as np

# Age in [20..30], Income in [50000..90000]:
X = np.array([[20.0, 50000.0], [25.0, 70000.0], [30.0, 90000.0]])
raw_var = np.var(X, axis=0)
X_std = (X - X.mean(axis=0)) / X.std(axis=0)
std_var = np.var(X_std, axis=0)
print("Raw vars:", raw_var.tolist(), "| Standardized vars:", np.round(std_var, 1).tolist())`,expectedOutput:"Raw vars: [16.666666666666668, 266666666.66666666] | Standardized vars: [1.0, 1.0]",whyItWorks:"Without standardization, Income variance (`2.67e8`) completely eclipses Age variance (`16.7`), forcing PC1 to ignore Age."},{label:"Real Mini-Scenario: Projecting 2D Points Onto 1D Principal Axis",code:`import numpy as np

X = np.array([[1.0, 2.0], [2.0, 4.0], [3.0, 6.0]])
Xc = X - X.mean(axis=0)
evals, evecs = np.linalg.eigh(np.cov(Xc, rowvar=False))
pc1 = evecs[:, np.argmax(evals)]
proj_1d = Xc @ pc1
print("1D coordinates:", np.round(proj_1d, 3).tolist())`,expectedOutput:"1D coordinates: [-2.236, 0.0, 2.236]",whyItWorks:"Multiplying centered `Xc` by the top eigenvector `pc1 = [1/sqrt(5), 2/sqrt(5)]` maps `(-1,-2), (0,0), (1,2)` cleanly to `[-sqrt(5), 0, +sqrt(5)]`."}],symbolBreakdown:[{symbol:"Centering (X - mean)",meaning:"Mandatory Step 1 before computing Covariance / PCA"},{symbol:"Eigenvalues (λ)",meaning:"Variance captured along each orthogonal Principal Component"},{symbol:"Xc @ pc_top_k",meaning:"Projects d-dimensional centered points down to k dimensions"}],rememberHook:"ALWAYS center and scale features before PCA so large-unit columns do not hijack PC1!",checkQuestion:"Why must you center (and usually standardize) features before PCA, and what does `λ_1 / sum(λ)` tell you? Ready for Topic 4?"},{title:"4. Ensemble Learning: Bagging (Random Forest) vs Boosting (XGBoost)",subtopics:["Bootstrap Sampling (~63.2% Unique Rows)","Bagging & Random Forest Feature Subsets","Reducing Variance via Parallel Averaging","Boosting (AdaBoost / Gradient Boosting / XGBoost)","Reducing Bias via Sequential Residual Fitting"],analogy:"**Random Forest** builds 100 deep independent trees on random subsamples + feature subsets and averages votes (**Variance killer**); **Gradient Boosting** trains tiny shallow trees sequentially where each tree fixes prior errors (**Bias killer**)!",explanation:"A single deep Decision Tree suffers from **High Variance**: nudging a few rows can flip the whole tree. **Bagging (Bootstrap Aggregating)** draws `N` rows **with replacement** (`~63.2%` unique rows per sample, leaving `~36.8%` Out-of-Bag!) and trains independent trees **in parallel**, averaging their predictions to slash **Variance**. **Random Forests** strengthen Bagging by considering only a random subset of features at every split so dominant features cannot make all trees identical. By contrast, **Boosting (AdaBoost, Gradient Boosting, XGBoost, LightGBM)** trains shallow trees **sequentially**, fitting each new tree to the previous ensemble's residual errors to systematically crush **Bias**!",snippet:`ensembles = {
    "Bagging / RandomForest": "Parallel trees on bootstrap samples + random feature subset -> reduces VARIANCE",
    "Boosting / XGBoost": "Sequential trees fitting prior residual errors -> reduces BIAS",
}
print(ensembles["Bagging / RandomForest"])`,examples:[{label:"Normal: Averaging Independent Noisy Predictors Cuts Variance",code:`preds = [9.0, 11.0, 10.5, 9.5]  # 4 independent bootstrapped trees, true=10.0
bagged = sum(preds) / len(preds)
print("Individual errors:", [abs(p - 10.0) for p in preds], "| Bagged error:", abs(bagged - 10.0))`,expectedOutput:"Individual errors: [1.0, 1.0, 0.5, 0.5] | Bagged error: 0.0",whyItWorks:"Averaging independent noisy predictions cancels out opposite variance errors, stabilizing the final output."},{label:"Edge/Trap: Out-of-Bag (~36.8%) Rows in Bootstrap Sampling",code:`import math

# Probability a row is NEVER picked in N draws with replacement: (1 - 1/N)^N -> 1/e
n = 1000
oob_fraction = (1 - 1 / n) ** n
print(f"Expected OOB ~ {1/math.e:.3f} | N={n} gives {oob_fraction:.3f}")`,expectedOutput:"Expected OOB ~ 0.368 | N=1000 gives 0.368",whyItWorks:"Each bootstrap tree skips roughly `36.8%` of rows, giving Random Forests a free built-in Out-of-Bag validation set!"},{label:"Real Mini-Scenario: Sequential Residual Fitting in Gradient Boosting",code:`y_true = [10.0, 20.0, 30.0]
pred = [20.0, 20.0, 20.0]           # Base prediction = mean(y)
lr = 0.5
residuals = [yt - p for yt, p in zip(y_true, pred)]   # [-10, 0, +10]
# Tree 1 fits residuals; update pred += lr * tree1_pred:
pred = [p + lr * r for p, r in zip(pred, residuals)]
print("Residuals:", residuals, "| Updated preds:", pred)`,expectedOutput:"Residuals: [-10.0, 0.0, 10.0] | Updated preds: [15.0, 20.0, 25.0]",whyItWorks:"Each boosting round predicts the remaining residuals `(y - pred)` and nudges `pred` closer to `y_true` weighted by learning rate `lr`."}],symbolBreakdown:[{symbol:"Bootstrap Sample",meaning:"Sampling N rows WITH replacement (~63.2% unique rows per tree)"},{symbol:"Random Forest",meaning:"Bagging + random subset of features at every split (parallel)"},{symbol:"Gradient Boosting",meaning:"Sequential additive trees minimizing residual loss gradients"}],rememberHook:"Bagging / Random Forest = **Parallel**, cuts **Variance**; Boosting / XGBoost = **Sequential**, cuts **Bias**!",checkQuestion:"Why does Random Forest sample a random subset of features at each split instead of just bootstrapping rows, and how does Boosting reduce Bias sequentially? Ready for Memory Trace & Lab 51?"}],memoryHooks:[{question:"How do **L1 (Lasso)** and **L2 (Ridge)** behave differently on redundant weights?",answer:"L1 drives weak weights to exact `0.0` (sparse feature selection); L2 shrinks weights smoothly toward zero without eliminating them."},{question:"Contrast **Random Forest** vs **Gradient Boosting**.",answer:"Random Forest builds independent bootstrapped trees in **parallel** to reduce **Variance**; Boosting builds **sequential** trees correcting prior residuals to reduce **Bias**."},{question:"Why does naive K-Means Inertia NOT pick the optimal K directly by minimizing WCSS?",answer:"Inertia strictly decreases as K increases (reaching `0` when `K == N`), so we inspect the Elbow curve instead."}],predictBeforeRun:{prompt:"For 2D points `(0,0)` and `(4,0)` assigned to Cluster 0 alongside current centroid `(10,10)`, what is the updated centroid `new_C[0]`?",brokenCode:"# Assigned points in cluster 0: [(0, 0), (4, 0)], previous centroid = (10, 10)",fixedCode:"(2.0, 0.0) — the mean of assigned points only!",options:["(4.67, 3.33)","(2.0, 0.0)","(10.0, 10.0)","(4.0, 0.0)"],correctIndex:1,explanation:"During the **Update** step, the old centroid position is discarded (unless a cluster receives ZERO points) and `new_C[0]` moves directly to the mean of its assigned points: `((0+4)/2, (0+0)/2) = (2.0, 0.0)`."},visualizerSteps:[{step:1,line:5,caption:"E-Step (Assign): Compute `(N x K)` squared Euclidean distances via broadcasting and assign each point via `np.argmin(..., axis=1)`.",codeExcerpt:"labels = np.argmin(dists_sq, axis=1)",cells:[{id:"lbl",name:"labels",type:"ndarray",value:"[0, 0, 1, 1]",address:"0xH200",region:"heap",note:"Nearest cluster index"}]},{step:2,line:9,caption:"M-Step (Update & Inertia): Mean of each cluster shifts centroids cleanly; WCSS sums squared distances to new centroids.",codeExcerpt:"inertia = sum(||P[i] - new_C[labels[i]]||^2)",cells:[{id:"inrt",name:"WCSS Inertia",type:"float",value:"2.00",address:"0xH240",region:"stack",note:"Tight cluster dispersion"}]}],parsons:{prompt:"Order the NumPy K-Means single update step lines cleanly:",lines:["dists_sq = ((P[:, None, :] - C[None, :, :]) ** 2).sum(axis=2)","labels = np.argmin(dists_sq, axis=1)","new_C = np.array([P[labels == j].mean(axis=0) if np.any(labels == j) else C[j] for j in range(k)])","inertia = float(np.sum((P - new_C[labels]) ** 2))"],correctOrder:[0,1,2,3],hint:"Pairwise squared distances -> argmin labels -> mean update per cluster (guarding empty clusters) -> WCSS inertia."},challenge:{title:"ML Lab 2: Vectorized K-Means Assignment, Update & WCSS Inertia",prompt:"Implement one complete K-Means Assignment + Centroid Update + Inertia evaluation in NumPy:\n- Line 1: integers `n k`\n- Next `n` lines: `x y` float coordinates of points `P`\n- Next `k` lines: `cx cy` float coordinates of initial centroids `C`\nSteps:\n1. Compute squared Euclidean distance from each point `P[i]` to each centroid `C[j]` and assign `labels = np.argmin(dists_sq, axis=1)`.\n2. Update each centroid `j` (`0..k-1`): mean of points assigned to `j` (if a cluster receives 0 points, keep `C[j]` unchanged!).\n3. Compute updated WCSS inertia `sum(||P[i] - new_C[labels[i]]||^2)`.\nPrint:\n- Line 1: `labels=` + space-separated integer labels (e.g. `labels=0 0 1 1`)\n- Next `k` lines: `c<j>=<x:.2f>,<y:.2f>`\n- Final line: `inertia=<float:.2f>`",starterFiles:{"main.py":`import numpy as np

n, k = map(int, input().split())
P = np.array([list(map(float, input().split())) for _ in range(n)])
C = np.array([list(map(float, input().split())) for _ in range(k)])

# TODO: compute pairwise squared distances -> labels = np.argmin(..., axis=1)
# TODO: update new_C per cluster (guarding empty clusters!), then compute inertia
# TODO: print labels=..., c<j>=..., inertia=...
`},solutionCode:`import numpy as np

n, k = map(int, input().split())
P = np.array([list(map(float, input().split())) for _ in range(n)])
C = np.array([list(map(float, input().split())) for _ in range(k)])

dists_sq = ((P[:, None, :] - C[None, :, :]) ** 2).sum(axis=2)
labels = np.argmin(dists_sq, axis=1)

new_C = np.array([
    P[labels == j].mean(axis=0) if np.any(labels == j) else C[j]
    for j in range(k)
])
inertia = float(np.sum((P - new_C[labels]) ** 2))

print("labels=" + " ".join(str(int(x)) for x in labels))
for j in range(k):
    print(f"c{j}={new_C[j, 0]:.2f},{new_C[j, 1]:.2f}")
print(f"inertia={inertia:.2f}")
`,testCases:[{id:"tc-51-1",tier:"basic",label:"Two separated 2D point clusters converge cleanly",stdin:`4 2
0 0
2 0
10 10
12 10
1 1
11 11
`,expectedStdout:`labels=0 0 1 1
c0=1.00,0.00
c1=11.00,10.00
inertia=4.00`},{id:"tc-51-2",tier:"edge",label:"Empty cluster gracefully keeps original centroid instead of NaN",stdin:`2 2
0 0
0 2
0 1
100 100
`,expectedStdout:`labels=0 0
c0=0.00,1.00
c1=100.00,100.00
inertia=2.00`},{id:"tc-51-3",tier:"stress",label:"Three clusters with fractional mean coordinates",stdin:`4 3
0 0
3 0
0 3
10 10
0 0
10 10
50 50
`,expectedStdout:`labels=0 0 0 1
c0=1.00,1.00
c1=10.00,10.00
c2=50.00,50.00
inertia=12.00`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Clustering, Regularization & CV Traps",context:"Select ALL buggy lines/claims below.",lines:["# A: Tune k-Fold CV alpha using y_test so we pick the highest test accuracy before final report.","means = np.array([P[labels == j].mean(axis=0) for j in range(k)])  # what if 0 points in j?","# C: L1 Lasso drives noisy coefficients toward exact 0, performing automatic feature selection.","# D: Random Forest trains trees sequentially to minimize residual errors like XGBoost."],acceptedLines:[0,1,3],explanation:"Line 1 leaks `y_test` during hyperparameter tuning (CV MUST run inside Training data only!). Line 2 produces `NaN` warnings/values whenever a K-Means cluster gets zero points (`if np.any(labels == j)` guard needed!). Line 4 swaps Bagging vs Boosting: Random Forest runs **parallel** bootstrapped trees to cut Variance, whereas Gradient Boosting/XGBoost runs sequentially!",fixSnippet:"# Guard empty clusters & keep X_test/y_test locked until final evaluation!",bugTag:"python-logic"},feynman:{question:"Explain $k$-Fold Cross-Validation, L1 vs L2 regularization, the 2-step K-Means loop (plus Inertia/Elbow), and Random Forest vs Gradient Boosting.",rubricKeywords:["fold","l1","l2","centroid","inertia","variance"],sampleChecklist:["k-Fold rotates validation splits inside training data without touching the test set.","L1 drives weights to 0 for feature selection; L2 shrinks all weights smoothly.","K-Means alternates assignment & centroid mean update minimizing WCSS inertia.","Random Forest bags parallel trees (cuts variance); Boosting stacks sequential residual learners (cuts bias)."]},drawers:{oaPatterns:['Interview Classic: "What happens if K-Means features are unscaled (Age 20..60 vs Income 20k..200k)?" Euclidean distance ignores Age completely — ALWAYS standardize features before K-Means or PCA!'],underTheHood:["**K-Means++** improves vanilla random initialization by picking subsequent centroids with probability proportional to $D(x)^2$ (squared distance to nearest existing centroid), avoiding bad local minima."]}}];export{s as D,c as M,n as O,e as T,t as a,i as b,a as c,r as d,o as e,l as f};
