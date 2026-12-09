const e=[{id:"ch-00",chapterNumber:0,trackId:1,title:"Absolute Zero: How Coding & Computers Work",subtitle:"Zero experience needed: CPU, RAM boxes, why symbols (; { } <<) exist & your very first program",mentalModel:'Think of a computer like a super-fast chef who only speaks "Yes/No" electricity switches (0s and 1s). Coding is simply writing crystal-clear step-by-step notes in English-like C++ or Python, then letting a translator convert your notes into switches!',keyTakeaways:["Hardware in 10 seconds: CPU = the Brain doing math; RAM = temporary labeled desk boxes (variables); Disk/SSD = long-term bookshelf.","Code runs strictly TOP to BOTTOM inside `int main() { ... }`, one statement at a time, ending each instruction with a semicolon `;` (like a period `.` at the end of a sentence).",'A Variable (`int apples = 5;`) is literally a labeled storage box in RAM. `=` in code means "PUT value inside box", NOT math equality!',"Computers are literal: if you spell `cout` wrong or forget `;`, nothing breaks permanently — the translator politely tells you which line needs fixing."],conceptSteps:[{title:"1. Inside a Computer: Brain (CPU), Desk (RAM) & 0s/1s",analogy:"Imagine solving homework at a desk: your Brain (CPU) does the thinking, the scratchpad right in front of you (RAM) holds numbers while you work, and your backpack (SSD) saves files even after power turns off.",explanation:'Deep down, a computer chip only understands electricity **OFF (`0`)** and **ON (`1`)**. Because typing millions of `01001000` switches would drive humans crazy, we write readable words like `cout << "Hi";` and let a helper program called a **Compiler** (for C++) or **Interpreter** (for Python) translate them into `0`s and `1`s automatically.',snippet:`// You write human-friendly words:
cout << "Hello, Coder!" << endl;

// Translator converts it behind the scenes into CPU electrical instructions!`,symbolBreakdown:[{symbol:"CPU",meaning:'The processor ("Brain") executing one instruction at a time'},{symbol:"RAM",meaning:"Fast temporary desk memory where your variables live while running"},{symbol:"Translator",meaning:"C++ Compiler (translates whole file first) or Python Interpreter (line-by-line)"}],rememberHook:"You never write 0s and 1s — you write clear C++/Python steps and the translator handles the rest!"},{title:"2. Why Every Weird Symbol Exists (;  { }  <<  //)",analogy:'English uses `.` to end a sentence and quotes `"..."` around speech. C++ simply uses `;` as its period and `{ ... }` as folders grouping steps together!',explanation:"New programmers get scared when they see `#include <iostream>`, `{`, `}`, `;`, and `<<`. You do NOT need to memorize magic — each symbol has one tiny job: `#include <iostream>` plugs in the screen/keyboard cable, `int main() { ... }` marks the **Start Here** door, `;` marks the end of each line, and `//` writes human notes the computer skips.",snippet:`#include <iostream>     // Plug in Screen (cout) & Keyboard (cin)
using namespace std;    // Use standard names cleanly

int main() {            // <-- Computer starts executing RIGHT HERE
    // This note is ignored by the computer!
    cout << "Step 1 done!" << endl;
    return 0;           // Finished cleanly!
}                       // <-- End of main folder`,symbolBreakdown:[{symbol:";",meaning:"Period at the end of a C++ instruction (forgetting it = syntax error)"},{symbol:"{  }",meaning:"Curly braces: open/close folder saying which lines belong together"},{symbol:"<<",meaning:"Arrows pushing text OUT onto your screen via cout"},{symbol:'"..."',meaning:'Quotes say "print these exact letters, do NOT treat them as code"'}],rememberHook:'Read `;` as "period.", `{ }` as "start/end group", and `cout <<` as "send to screen!"'},{title:"3. Variables: Labeled Boxes Inside RAM (= means Store!)",analogy:"Suppose you put `5` coins inside a jar labeled `coins`. Later you add `3` more (`coins = coins + 3;`). The old `5` gets replaced by `8`!",explanation:'To remember anything while a program runs, you create a **Variable** — a named box in RAM. First say *what fits inside* (`int` = whole numbers like `5`, `double` = decimals like `4.5`, `string` = text like `"Asha"`), give it a name (`age`), and put a value in with `=`. Warning for absolute beginners: `x = x + 1;` means **"take old value in box x, add 1, store result back into box x"**!',snippet:`int coins = 5;          // Create whole-number box named 'coins', put 5 inside
coins = coins + 3;      // Update box: 5 + 3 -> 8 is now inside!

int inputNum;           // Empty box waiting for user input
cin >> inputNum;        // Keyboard types a number -> stored into inputNum
cout << coins + inputNum << endl;`,symbolBreakdown:[{symbol:"int name = 5;",meaning:"Make a whole-number box in RAM holding 5"},{symbol:"=",meaning:"Store RIGHT-side answer into LEFT-side box (NOT math equals!)"},{symbol:"cin >> box;",meaning:"Wait for keyboard typing and store it into box"}],rememberHook:'Variables are RAM jars! Always read `a = b;` right-to-left: "compute `b`, put it inside `a`."'},{title:"4. Your First Real Logic: Decisions (if / else)",analogy:"You make `if / else` decisions every morning: **IF** it is raining -> take umbrella, **ELSE** -> wear sunglasses!",explanation:"Every app — from games to Instagram to calculators — is built from just 3 simple building blocks: **Sequence** (steps top-to-bottom), **Decisions** (`if` condition is true, do X, `else` do Y), and **Loops** (repeat steps). Notice we test math equality with **double equals `==`**, while single `=` stores a value!",snippet:`int marks;
cin >> marks;

if (marks >= 50) {
    cout << "PASS" << endl;
} else {
    cout << "TRY AGAIN" << endl;
}`,symbolBreakdown:[{symbol:"if (cond) { }",meaning:"Runs braces ONLY when condition inside () is True"},{symbol:"else { }",meaning:"Fallback path when the if condition was False"},{symbol:"== vs =",meaning:'`=` stores a value in RAM; `==` asks "are these equal?"'}],rememberHook:"Every huge app is just Sequence + `if/else` Decisions + Loops!"}],memoryHooks:[{question:"In `score = score + 10;`, does `=` mean mathematical equality?",answer:"No! Single `=` is assignment: compute the right side first, then store the new value back into `score`."},{question:"What is the single job of the semicolon `;` in C++?",answer:"It marks the end of an instruction (just like a period `.` at the end of a sentence)."},{question:"Where does C++ always begin running your program?",answer:"Inside `int main() { ... }`, going strictly line-by-line from top to bottom."}],predictBeforeRun:{prompt:"Trace the RAM jar step-by-step! What gets printed on screen?",brokenCode:`#include <iostream>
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
    if (x == 10) {`,bugTag:"linker-syntax"},feynman:{question:"In plain everyday words (pretend explaining to a friend), what is a variable, why do we need `#include <iostream>`, and what is the difference between `=` and `==`?",rubricKeywords:["box","ram","store","screen","compare","equal"],sampleChecklist:["A variable is a labeled box in RAM holding a value while the program runs.","#include <iostream> plugs in console output (cout) and keyboard input (cin).","= stores a value inside a variable; == compares two values without changing them."]},drawers:{oaPatterns:["Beginner Trap #1: Missing `;` at the end of a statement.","Beginner Trap #2: Writing `if (a = 5)` instead of `if (a == 5)`."],underTheHood:["Every `int` box reserves 4 bytes (32 on/off switches) in RAM."]}}],t=[{id:"ch-01",chapterNumber:1,trackId:1,title:"Build Pipeline & Program Structure",subtitle:"Algorithms, pseudocode, 6 program sections, cout/cin & compiler vs linker",mentalModel:"Think of coding like cooking from a recipe: first you plan the steps (algorithm & flowchart), then organize your file into clear labeled sections, and finally let the C++ kitchen translate and assemble your dish.",keyTakeaways:["Algorithm = step-by-step plain-English recipe; Flowchart = visual diagram using standard shapes (Oval Start/Stop, Parallelogram Input/Output, Rectangle Process, Diamond Decision).","Every classic C++ program follows clean sections: Documentation comments, Preprocessor (#include / #define), Global declarations, int main(), Local variables, and Statements.","Comments (// single line, /* multi line */) are invisible notes erased before compilation.","Your code passes through 4 build stages: Preprocessor -> Compiler -> Linker -> Executable (.wasm in this browser)."],conceptSteps:[{title:"1. Algorithms, Flowcharts & Pseudocode",analogy:"Before building a house or baking a cake, you sketch the blueprint first so you do not put the roof before the walls.",explanation:"An algorithm is a finite, unambiguous step-by-step procedure to solve a problem. Pseudocode writes those steps in structured plain English (READ, IF, PRINT). A flowchart draws them with shapes: Oval = Start/Stop, Parallelogram = Input/Output, Rectangle = Process/Math, Diamond = Yes/No Decision, Arrows = Flow direction.",snippet:`// Example Algorithm & Pseudocode to add 2 numbers:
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
}`,symbolBreakdown:[{symbol:"Oval / Terminator",meaning:"Marks START or STOP in a flowchart"},{symbol:"Parallelogram",meaning:"Marks Input (cin) or Output (cout) in a flowchart"},{symbol:"Rectangle",meaning:"Marks processing steps like sum = a + b"},{symbol:"Diamond",meaning:"Marks a Yes/No decision like if (x > 0)"}],rememberHook:"OPRD: Oval (Start/Stop), Parallelogram (I/O), Rectangle (Math), Diamond (Decision)."},{title:"2. The 6 Sections of a Program & Comments",analogy:"Think of a school essay: Title at the top, Reference books listed next, Shared definitions, Main body, Scratchpad notes, and Conclusion.",explanation:"Classic C/C++ structure groups every program into 6 logical sections: (1) Documentation comments at top, (2) Preprocessor directives (#include, #define), (3) Global declarations, (4) main() function header, (5) Local declarations inside main, and (6) Executable statements ending with return 0;. Comments (// or /* ... */) are stripped out before compiling.",snippet:`/* 1. Documentation: Add bonus points */
#include <iostream>   // 2. Preprocessor: load I/O library
#define BONUS 5       // 2. Macro constant (text replacement)
using namespace std;

int totalUsers = 1;   // 3. Global variable (visible everywhere)

int main() {          // 4. Execution starts here!
    int score = 40;   // 5. Local variable (only inside main)
    score = score + BONUS;
    cout << score << endl; // 6. Executable statement
    return 0;         // 0 tells the OS "everything succeeded"
}`,symbolBreakdown:[{symbol:"// text",meaning:"Single-line comment (ignored by compiler)"},{symbol:"/* text */",meaning:"Multi-line block comment (do NOT nest these!)"},{symbol:"#include <iostream>",meaning:"Pastes console input/output declarations into your file"},{symbol:"#define NAME val",meaning:"Preprocessor find-and-replace before compilation"}],rememberHook:"Doc -> #include/#define -> Global -> main() -> Local -> Statements & return 0."},{title:"3. Console I/O: cout, cin & Formatted vs Unformatted",analogy:"Look at the arrows: << pushes words OUT onto the screen (cout); >> pulls typed numbers IN from the keyboard into your variable (cin).",explanation:"In classic C++, cout prints to the screen and cin reads from the keyboard. endl prints a newline and flushes the buffer. For formatted decimals (like 2 digits after the decimal point), include <iomanip> and use fixed << setprecision(2). Note: older Turbo C++ slides use clrscr() / getch() from <conio.h> and void main(), but standard compilers require int main() and <iostream>.",snippet:`#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int age;
    double gpa;
    cin >> age >> gpa;

    cout << "Age=" << age << "\\n";
    cout << fixed << setprecision(2) << "GPA=" << gpa << endl;
    return 0;
}`,symbolBreakdown:[{symbol:"using namespace std;",meaning:"Lets you write cout/cin directly without std:: every time"},{symbol:"<<",meaning:"Insertion operator: pushes data into cout"},{symbol:">>",meaning:"Extraction operator: pulls whitespace-separated data from cin"},{symbol:'endl vs "\\n"',meaning:"Both move to a new line; endl also flushes the output buffer"}],rememberHook:"cout << points OUT to screen; cin >> points IN to your variable."},{title:"4. Evolution of Languages & Compiler vs Linker",analogy:"A translator (Compiler) turns each chapter into computer instructions, and a bookbinder (Linker) stitches all chapters + library pages together into one runnable book.",explanation:"Computers only understand Binary (Machine Language: 0s and 1s). Assembly uses short mnemonics (ADD, MOV). High-level languages like C/C++ are human-readable and get converted in 4 stages: Preprocessor (expands #include/#define) -> Compiler (turns C++ into object machine code & catches syntax/type errors) -> Linker (connects cout/math libraries & catches missing function definitions) -> Executable.",snippet:`// Compiler error example: missing semicolon (syntax error)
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
}`,symbolBreakdown:[{symbol:"Preprocessor",meaning:"Resolves # directives before syntax checking begins"},{symbol:"Compiler error",meaning:"Syntax typo, missing ;, or mismatched variable type"},{symbol:"Linker error",meaning:"Undefined symbol (missing main, or function declared with no body)"},{symbol:"Runtime error",meaning:"Builds cleanly, but crashes or gives wrong output while running (e.g., / 0)"}],rememberHook:'Preprocess -> Compile -> Link -> Run. Missing ";" = Compiler; missing function body = Linker.'}],memoryHooks:[{question:"Which flowchart symbol is used for Input/Output, and which for a Decision?",answer:"Parallelogram = Input/Output (cin/cout); Diamond = Yes/No Decision (if/loop check)."},{question:"What is the difference between a Compiler error and a Linker error?",answer:"Compiler error = grammar/type mistake inside one file. Linker error = missing function definition (such as declaring a helper or forgetting main())."},{question:"Why should runnable Classic C++ programs always use int main() returning 0 instead of void main()?",answer:"Standard C++ requires int main() so the operating system receives exit status 0 for success."}],predictBeforeRun:{prompt:"Look at this greeting program. Why does it fail BEFORE running — Compiler error or Linker error?",brokenCode:`#include <iostream>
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
}`,bugTag:"linker-syntax"},feynman:{question:"Explain in your own words: what happens at each of the 4 steps when your code turns into a running program (Preprocessor, Compiler, Linker, Executable), and what is the difference between #include and using namespace std;?",rubricKeywords:["preprocessor","compiler","linker","include","syntax","definition"],sampleChecklist:["Preprocessor expands #include/#define and strips comments before compiling.","Compiler checks grammar/types and creates object code.","Linker joins your code with libraries (like cout) and checks missing definitions.","using namespace std; saves typing std:: before cout/cin/endl."]},drawers:{oaPatterns:["Classic Exam Favorite: Draw and label the 6 sections of a C/C++ program and explain each with an example.","Classic Exam Favorite: Flowchart symbols table (Oval, Parallelogram, Rectangle, Diamond, Connector circle).","Classic Trap: Semicolon after #include or #define PI 3.14; causes weird compiler syntax errors inside main()."],underTheHood:["In this browser sandbox, YoWASP compiles your main.cpp straight to a WebAssembly (.wasm) binary using Clang.","Why no #include <conio.h>? clrscr() and getch() belong to 1990s MS-DOS Turbo C++, not standard C++."]}},{id:"ch-02",chapterNumber:2,trackId:1,title:"Tokens, Data Types, Scope & Overflow",subtitle:"Identifiers, constants, local/global scope, sizeof, 1LL*a*b overflow, casting & enum",mentalModel:"Every variable is a labeled storage box with a fixed size (bytes). If you pour a huge number into a tiny 32-bit box, it wraps around like a car odometer hitting 999999 and rolling back to 000000.",keyTakeaways:["A Token is the smallest building block of code: Keywords (reserved like int, if), Identifiers (names), Constants (literals/const), Strings, Operators, and Punctuators.","Identifier rules: letters, digits, or underscore _ ONLY; must NOT start with a digit; NO spaces or special symbols; case-sensitive (Score != score).","Local variables live only inside their { } block and hide Global variables with the same name.","Integers are fixed size (int is 4 bytes, max ~2.14 billion). Promote BEFORE multiplying (`1LL * a * b`) and cast `(double)a / b` BEFORE dividing!"],conceptSteps:[{title:"1. Tokens, Identifiers & Constants",analogy:"Sentences are made of words and punctuation; C++ code is made of 6 kinds of Tokens.",explanation:"Keywords (`int`, `return`, `while`, `const`, `void`) are reserved words you can never steal as variable names. Identifiers are names you invent (`studentAge`, `_count`, `tax2`): they may use A-Z, a-z, 0-9, and `_`, but MUST NOT start with a digit or contain spaces/hyphens. A `const` variable cannot be reassigned after creation.",snippet:`#include <iostream>
using namespace std;

int main() {
    const double PI = 3.14159; // Read-only constant
    int radius2 = 5;           // Valid identifier
    // int 2radius = 5;        // INVALID: starts with digit!
    // int my-var = 5;         // INVALID: hyphen looks like minus!

    double area = PI * radius2 * radius2;
    cout << area << endl;
    return 0;
}`,symbolBreakdown:[{symbol:"Token",meaning:"Smallest meaningful piece: keyword, identifier, literal, operator"},{symbol:"const",meaning:"Locks a variable so later writes trigger a compiler error"},{symbol:"Escape sequences",meaning:'\\n newline, \\t tab, \\" quote inside string, \\0 null byte'}],rememberHook:"Identifier rule: Letters, Digits, Underscore — NEVER start with a digit, NEVER use a keyword."},{title:"2. Scope: Local vs Global Variables",analogy:"A Global variable is the town whiteboard everyone can read; a Local variable is a sticky note inside your own bedroom.",explanation:'Variables declared inside `{ ... }` (like inside `main()` or an `if` block) are Local: they are born when execution enters the block and destroyed at `}`. Uninitialized local variables contain random "garbage" values! Variables outside all functions are Global (automatically initialized to 0). If a local variable has the same name as a global, the local one wins inside that function (use `::name` to reach the global one).',snippet:`#include <iostream>
using namespace std;

int score = 100; // Global scope (starts at 0 if uninitialized)

int main() {
    int score = 25; // Local scope hides global 'score'
    cout << "Local score: " << score << "\\n";
    cout << "Global score: " << ::score << "\\n";
    return 0;
}`,symbolBreakdown:[{symbol:"Global variable",meaning:"Declared outside all functions; zero-initialized by default"},{symbol:"Local variable",meaning:"Declared inside {}; starts with GARBAGE unless you assign = ..."},{symbol:"::score",meaning:"Scope resolution operator: explicitly grabs global score"}],rememberHook:"Local beats Global inside { }. Globals auto-start at 0; Locals auto-start as GARBAGE!"},{title:"3. Data Types, sizeof() & Integer Overflow",analogy:"Think of RAM sizes as box sizes: char = 1-egg carton (1 byte), int = 4-byte crate (up to ~2.1 billion), long long = 8-byte shipping container.",explanation:"Type modifiers (`short`, `long`, `signed`, `unsigned`) change the size or sign range. On 32/64-bit systems: `char` = 1 byte, `bool` = 1 byte, `int` = 4 bytes (~ -2e9 to +2e9), `long long` = 8 bytes (~ +/-9e18), `float` = 4 bytes (~7 digits), `double` = 8 bytes (~15 digits). DANGER: multiplying two big `int`s overflows BEFORE assignment! Fix it with `1LL * a * b`.",snippet:`#include <iostream>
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
}`,symbolBreakdown:[{symbol:"sizeof(T)",meaning:"Compile-time operator returning byte size of a type or variable"},{symbol:"1LL * a * b",meaning:"Forces 64-bit long long multiplication BEFORE overflow occurs"},{symbol:"unsigned int",meaning:"Non-negative integers only (doubles positive max to ~4.29B)"}],rememberHook:"Overflow happens AT the `*` sign, not at `=`. Put `1LL *` on the left!"},{title:"4. Type Casting (Implicit vs Explicit) & Classic enum",analogy:'Integer division `7 / 2` chops off `.5` before looking at the variable on the left. Putting `(double)` is telling C++: "Measure with decimals right now!"',explanation:"C++ converts smaller types up to larger types automatically during math (Implicit conversion: `int + double -> double`). When dividing two `int`s (`7 / 2`), C++ gives `3` (integer division!). Use a classic C-style cast `(double)a / b` to get `3.5`. Also use classic `enum` to give clean readable names to integer states instead of magic numbers.",snippet:`#include <iostream>
using namespace std;

enum TrafficLight { RED = 0, YELLOW = 1, GREEN = 2 };

int main() {
    int total = 7, count = 2;
    double avg = (double)total / count; // 3.5 instead of 3.0!

    TrafficLight light = GREEN;
    cout << "Avg=" << avg << " LightCode=" << light << endl;
    return 0;
}`,symbolBreakdown:[{symbol:"(double)a / b",meaning:"Explicit cast converts a to double first so division keeps decimals"},{symbol:"enum Name { ... }",meaning:"Classic C++ named integer constants (default starts at 0)"}],rememberHook:"Write `(double)a / b`, NEVER `(double)(a / b)` (that casts AFTER chopping decimals!)."}],memoryHooks:[{question:"Why does `long long prod = 100000 * 100000;` fail when both operands are 32-bit ints?",answer:"C++ multiplies both 32-bit ints FIRST, overflowing 2.14 billion before storing into prod. Multiply by `1LL *` first."},{question:"Why does `double x = 5 / 2;` store `2.0` instead of `2.5`?",answer:"Because `5` and `2` are both ints, integer division runs first (`2`), then converts to `2.0`. Use `(double)5 / 2`."},{question:"What initial value does an uninitialized local `int x;` contain vs a global `int g;`?",answer:"Local `x` holds unpredictable garbage data; global `g` is automatically initialized to `0`."}],predictBeforeRun:{prompt:"Assume 32-bit `int` max is 2,147,483,647. What goes wrong in `long long p = a * b;` when `a = 50000` and `b = 50000`?",brokenCode:`#include <iostream>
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
cout << big + bonus << " " << half << endl;`,bugTag:"uninitialized-var"},feynman:{question:"Why do C++ programmers write `1LL * a * b` instead of `long long c = a * b;` and `(double)a / b` instead of `double d = a / b;`?",rubricKeywords:["before","int","overflow","truncate","32-bit","decimal"],sampleChecklist:["Expressions evaluate the right-hand side BEFORE looking at the variable type on the left.","Two 32-bit ints overflow at * before being stored into long long.","Two ints divide using integer division (chopping decimals) before being stored into double."]},drawers:{oaPatterns:["Byte sizes check: char(1), bool(1), short(2), int(4), float(4), double(8), long long(8).","Identifier valid check: `_tax_1` is valid; `1_tax`, `float`, and `my tax` are invalid."],underTheHood:["Why two’s complement? Negative integers store bit-inverted + 1 so hardware addition works identically for positive and negative numbers."]}},{id:"ch-03",chapterNumber:3,trackId:1,title:"Operators, Increment & Bitwise",subtitle:"Pre/post ++/--, comma, ternary ?:, precedence & bitwise (&, |, ^, ~, <<, >>)",mentalModel:"Operators are actions on numbers. Notice timing (`++x` changes BEFORE giving you the ticket; `x++` hands you the old ticket first and updates second) and bit switches (`&` checks, `|` sets, `^` toggles, `<<` doubles).",keyTakeaways:["Prefix `++x`: Increment FIRST, then use the new value. Postfix `x++`: Use the OLD value FIRST, then increment.","Assignment shorthand (`x += 5`, `x *= 2`) modifies and stores in one step; Comma operator (`a = (x=3, x+5)`) runs left-to-right and returns the LAST expression.","Ternary `(cond ? a : b)` is a 1-line expression chooser. Short-circuit `&&` stops on false; `||` stops on true.","Bitwise operators work bit-by-bit: `&` AND (both 1), `|` OR (either 1), `^` XOR (different bits -> 1), `~` NOT (flip all bits), `<< k` multiply by 2^k, `>> k` divide by 2^k."],conceptSteps:[{title:"1. Arithmetic, Modulo % & Pre/Post ++/--",analogy:"`++i` is getting a raise BEFORE buying coffee; `i++` is buying coffee with today’s wallet and getting the raise right after.",explanation:"Standard math uses `+`, `-`, `*`, `/`, and `%` (remainder after integer division, e.g., `17 % 5 == 2`; works ONLY on integer types!). Prefix `++i` updates `i` immediately and returns the new value. Postfix `i++` saves a copy of the old value, increments `i`, and returns the old copy. NEVER modify the same variable twice in one expression like `i++ + ++i` (Undefined Behavior!).",snippet:`#include <iostream>
using namespace std;

int main() {
    int a = 5, b = 5;
    int pre  = ++a; // a becomes 6 FIRST, so pre = 6
    int post = b++; // post gets OLD 5, THEN b becomes 6

    cout << "a=" << a << " pre=" << pre << "\\n";
    cout << "b=" << b << " post=" << post << "\\n";
    cout << "Remainder 17 % 5 = " << (17 % 5) << endl;
    return 0;
}`,symbolBreakdown:[{symbol:"%",meaning:"Modulo remainder (integers only! 17 % 5 = 2, even check: n % 2 == 0)"},{symbol:"++x / --x",meaning:"Prefix: change FIRST, then evaluate"},{symbol:"x++ / x--",meaning:"Postfix: evaluate OLD value FIRST, then change"}],rememberHook:"Prefix = Change-then-Use. Postfix = Use-then-Change."},{title:"2. Relational, Logical, Comma & Ternary ?:",analogy:"Comma `(step1, step2)` walks through chores left-to-right and hands you ONLY the last result; Ternary `(test ? yes : no)` is an inline fork in the road.",explanation:"Comparisons (`==`, `!=`, `<`, `>`, `<=`, `>=`) produce `1` (true) or `0` (false). Pitfall: `=` assigns while `==` compares! Logical `&&` (AND), `||` (OR), `!` (NOT) short-circuit: `x != 0 && 10 / x > 2` safely skips dividing by zero when `x == 0`. Comma operator `(a = 2, b = 3, a + b)` evaluates everything left-to-right and returns the rightmost value (`5`).",snippet:`#include <iostream>
using namespace std;

int main() {
    int x = 10, y = 25;
    int maxVal = (x > y) ? x : y;           // Ternary -> 25
    int commaRes = (x += 2, y += 5, x + y); // x=12, y=30, result=42

    cout << "max=" << maxVal << " comma=" << commaRes << endl;
    return 0;
}`,symbolBreakdown:[{symbol:"= vs ==",meaning:"= assigns a value; == checks equality (if (x = 0) is a classic bug!)"},{symbol:"cond ? A : B",meaning:"If cond is true, value is A; otherwise B"},{symbol:"(e1, e2, e3)",meaning:"Evaluates all left-to-right; overall value is the RIGHTMOST e3"}],rememberHook:"Comma returns the RIGHTMOST expression; `&&` stops early on false; `||` stops early on true."},{title:"3. Bitwise Operators (&, |, ^, ~, <<, >>)",analogy:"Imagine 8 light switches on a wall (1 byte = 8 bits). Bitwise operators flip individual switches without touching the neighbors.",explanation:"`&` (Bitwise AND): 1 only if BOTH bits are 1 (used to test flags or `n & 1` for odd/even). `|` (Bitwise OR): 1 if EITHER bit is 1 (turns switches ON). `^` (Bitwise XOR): 1 if bits are DIFFERENT (`x ^ x == 0` deletes duplicates!). `~` (NOT): flips every bit (`~0 == -1`). `<<` (Left Shift) slides bits left (fast multiply by 2^k). `>>` (Right Shift) slides bits right (divide by 2^k).",snippet:`#include <iostream>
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
}`,symbolBreakdown:[{symbol:"a & b",meaning:"Bitwise AND: both bits must be 1 (`n & 1` checks if odd)"},{symbol:"a | b",meaning:"Bitwise OR: turns bit ON if either operand has 1"},{symbol:"a ^ b",meaning:"Bitwise XOR: 1 when bits differ (`x ^ x == 0`)"},{symbol:"<< / >>",meaning:"Left shift (x * 2^k) and Right shift (x / 2^k for non-negative)"}],rememberHook:'XOR = "eXclusive = different". `x ^ x` always vanishes to 0!'},{title:"4. Precedence, Associativity & Infix/Postfix/Prefix",analogy:"Just like BODMAS in school math, C++ follows a strict priority ladder — use parentheses `( )` whenever two operators compete.",explanation:"Unary (`++`, `--`, `!`, `~`) runs before `* / %`, which runs before `+ -`, which runs before shifts `<< >>` (TRAP: `cout << a + b;` works, `cout << (a & b);` needs parentheses because `<<` binds tighter than `&`!), before comparisons `< ==`, before bitwise `& ^ |`, before `&& ||`, before `?:`, before `=` and `,`. Note Infix (`A + B`), Prefix (`+ A B`), and Postfix (`A B +`) are the three standard expression notation styles.",snippet:`#include <iostream>
using namespace std;

int main() {
    int n = 5;
    // Trap: bitwise & has LOWER precedence than == and <<!
    bool isOdd = ((n & 1) == 1);
    cout << "Odd? " << isOdd << " Math: " << (2 + 3 * 4) << endl;
    return 0;
}`,symbolBreakdown:[{symbol:"Parentheses ()",meaning:"Highest precedence — always wrap bitwise expressions in ()"},{symbol:"Infix / Prefix / Postfix",meaning:"A+B (Infix), +AB (Prefix), AB+ (Postfix)"}],rememberHook:"ALWAYS wrap bitwise ops `(a & b)` in parentheses inside `==` or `cout <<`!"}],memoryHooks:[{question:"If `int x = 10;`, what does `int y = x++;` store in `y` and `x`?",answer:"`y` gets 10 (the OLD value), and `x` becomes 11 afterward."},{question:"What is `(a = 4, b = 7, a * b)` equal to?",answer:"28 — the comma operator evaluates left-to-right and returns only the rightmost expression."},{question:"Why must you write `if ((mask & 1) == 0)` instead of `if (mask & 1 == 0)`?",answer:"`==` has higher precedence than `&`, so `mask & (1 == 0)` would become `mask & 0` = always 0!"}],predictBeforeRun:{prompt:"Trace `x = 4`, `y = x++ + 10`, and `z = (mask & 1 == 1)`. Wait — what does the buggy `mask & 1 == 1` actually evaluate to for `mask = 2`?",brokenCode:`#include <iostream>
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
int k = first + second;`,bugTag:"signed-overflow"},feynman:{question:"Explain the difference between `++i` and `i++`, AND explain what `&`, `|`, `^`, and `<<` do to the binary bits of a number.",rubricKeywords:["before","after","old","new","and","xor","shift","bit"],sampleChecklist:["++i increments first then returns the new value; i++ returns the old value then increments.","& keeps 1 only where both bits are 1; | sets 1 if either is 1; ^ sets 1 where bits differ.","<< k shifts bits left (multiplying by 2^k)."]},drawers:{oaPatterns:["Quick bitwise tricks: `(n & 1)` checks odd/even; `a ^ b ^ b == a`; `n & (n - 1) == 0` tests powers of 2 (for n > 0).","Exam favorite: trace `int a = 3, b = 4; cout << (++a) + (b++);` -> prints 4 + 4 = 8, leaving a=4, b=5."],underTheHood:["Avoid shifting negative numbers or shifting by >= 32 bits (`<< 32`), which is Undefined Behavior in C++."]}},{id:"ch-04",chapterNumber:4,trackId:1,title:"Control Flow: Conditions & Loops",subtitle:"if-else ladder, switch-case, break/continue/goto, while, do-while, for & nested loops",mentalModel:"If statements are crossroads; loops are treadmills. Always know whether a treadmill checks the condition BEFORE your first step (`while` / `for`) or gives you ONE guaranteed step first (`do-while`).",keyTakeaways:['Use `if / else if / else` for ranges (like grades >= 90); use `switch (intOrChar)` with `break;` after EVERY case (or execution "falls through" to the next case!).',"`while` and `for` are Entry-Controlled loops (check condition FIRST -> may run 0 times). `do-while` is Exit-Controlled (runs AT LEAST 1 time, ends with a semicolon `;`).","`break` exits the nearest loop/switch completely; `continue` skips the rest of the current iteration and jumps to the next step; avoid `goto` except emergency exits.","Nested loops run Inner Loop completely for EVERY single tick of the Outer Loop (total steps = Outer * Inner)."],conceptSteps:[{title:"1. if, if-else, Nested if & else-if Ladder",analogy:"An `else-if` ladder is a coin sorter: the coin drops down through slots from top to bottom and stops at the FIRST matching slot.",explanation:'When you have mutually exclusive buckets (e.g., exam grades S, A, B, Fail), chain `if ... else if ... else` so ONLY ONE branch executes. Be careful of the "dangling else" trap: an `else` always pairs with the nearest preceding `if` unless `{ }` braces make your grouping explicit.',snippet:`#include <iostream>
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
}`,symbolBreakdown:[{symbol:"else if",meaning:"Only checked if ALL earlier conditions above were false"},{symbol:"{ } braces",meaning:"Always wrap bodies in { } so extra lines never accidentally run outside if"}],rememberHook:"Put `{ }` around every `if` and `else` body — even 1-line bodies!"},{title:"2. switch-case, default & Fallthrough",analogy:"`switch` jumps straight to the matching floor in an elevator, then keeps walking DOWN every floor below unless you press `break;`!",explanation:'`switch (expr)` works ONLY on integral expressions (`int`, `char`, `enum`) — NEVER `float`/`double` or C-strings! Each `case` label must be a constant. Forgetting `break;` causes "fallthrough", running into the next `case`! Include `default:` at the bottom to handle unexpected values.',snippet:`#include <iostream>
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
}`,symbolBreakdown:[{symbol:"switch (int/char)",meaning:"Jumps directly to matching constant case label"},{symbol:"break;",meaning:"Stops fallthrough and exits the switch block"},{symbol:"default:",meaning:"Runs if no case matches (like final else)"}],rememberHook:"No `break;` = Elevator keeps falling through into every case underneath!"},{title:"3. Entry vs Exit Loops + break / continue / goto",analogy:"`while` checks your ticket BEFORE entering the ride; `do-while` lets you take 1 ride first and asks for a ticket on the way out!",explanation:"`for (init; cond; update)` is best when you know the step count. `while (cond)` is best when waiting for a condition (e.g., digits of a number `while (n > 0)`). Both may execute 0 times if `cond` starts false. `do { ... } while (cond);` (note the `;`!) guarantees at least 1 pass — ideal for menus. Inside loops, `break` stops the loop; `continue` skips to the next iteration (wait: in `while`, update your counter BEFORE `continue` or you loop forever!). Avoid spaghetti `goto` in normal code.",snippet:`#include <iostream>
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
}`,symbolBreakdown:[{symbol:"while / for",meaning:"Entry-controlled: condition tested FIRST (0 or more runs)"},{symbol:"do { } while(c);",meaning:"Exit-controlled: condition tested LAST (1 or more runs; ends with ;)"},{symbol:"break / continue",meaning:"break = exit loop completely; continue = jump to next iteration"}],rememberHook:"while/for = test at DOOR (0+). do-while = test at EXIT (1+ and ends with `;`)."},{title:"4. Nested Loops & Pattern Tracing",analogy:"Like a clock: the minute hand (Inner loop) spins all 60 ticks for EVERY single click of the hour hand (Outer loop).",explanation:'When you put one loop inside another, the outer loop controls ROWS (`i = 1..R`) and the inner loop controls COLUMNS (`j = 1..C`) on each row. Remember to print `"\\n"` after the inner loop finishes each row!',snippet:`#include <iostream>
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
}`,symbolBreakdown:[{symbol:"Outer loop (row)",meaning:"Moves line-by-line vertically"},{symbol:"Inner loop (col)",meaning:"Prints characters horizontally inside one row"},{symbol:"Infinite loop bug",meaning:"Forgetting `i++` or writing `for (int i=1; i>0; i++)` never stops!"}],rememberHook:"Outer = Rows, Inner = Columns, newline `\\n` right after the Inner loop."}],memoryHooks:[{question:"Compare `while` vs `do-while` when the starting condition is FALSE.",answer:"`while` runs 0 times (entry-controlled); `do-while` runs 1 time (exit-controlled)."},{question:"What types are allowed inside `switch (...)` in Classic C++?",answer:"Only integral types (`int`, `char`, `enum`) — NOT `float`, `double`, or strings."},{question:"Why can `continue;` inside a `while` loop cause an infinite loop?",answer:"If `i++` sits below `continue;`, jumping back to the loop header skips `i++` forever!"}],predictBeforeRun:{prompt:"Trace what prints when `choice = 1` in this `switch` statement missing `break;`!",brokenCode:`#include <iostream>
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
}`,bugTag:"linker-syntax"},feynman:{question:"Explain the difference between `while` and `do-while`, why `switch` needs `break;`, and why `continue` inside a `while` loop needs extra care.",rubricKeywords:["entry","exit","once","fallthrough","break","update"],sampleChecklist:["while tests condition before running (0+ times); do-while tests after (1+ times).","Without break;, execution falls through into subsequent case labels.","continue in while jumps to condition check, skipping increment statements written below it."]},drawers:{oaPatterns:["Digit-peeling template: `while (n > 0) { int d = n % 10; ... n /= 10; }` solves Armstrong numbers, palindrome integers, and digit reversal.","Watch for stray `;` after `if (...) ;` or `while (...) ;` — Classic MCQ trap!"],underTheHood:["Dense `switch` cases often compile into an O(1) jump table in assembly instead of an O(N) chain of comparisons."]}}],i=[{id:"ch-05",chapterNumber:5,trackId:2,title:"Arrays (1D/2D) & C-Strings",subtitle:"Contiguous arrays, matrices, \\0 null terminator, strlen/strcpy/strcat/strcmp/strtok & ASCII math",mentalModel:"An array is a row of numbered lockers glued side-by-side in memory (0 to n-1). A C-string is just a char locker row with a red STOP sign (`\\0`) at the end of the word.",keyTakeaways:["Arrays store fixed-size items contiguously in RAM: index starts at `0` and ends at `n - 1` (never touch `arr[n]`).","2D Arrays (`int mat[R][C]`) sit in memory row-by-row (Row-Major Order): total elements = `R * C`.",'A C-String is a `char` array ending with `\\0` (ASCII 0). Always reserve 1 extra byte (`char s[6] = "hello";` has 6 bytes!).',"Classic `<cstring>`: `strlen` (excludes `\\0`), `strcpy`/`strncpy`, `strcat`, `strcmp` (`0` means EQUAL!), `strstr`, `strtok`. For converting numbers: `atoi`/`atof` (`<cstdlib>`) or `'5' - '0' == 5`."],conceptSteps:[{title:"1. 1D & 2D Arrays (Contiguous Lockers)",analogy:"A 1D array is one hallway of numbered apartments `0, 1, 2, ...`; a 2D array is an apartment building with `rows` floors and `cols` rooms per floor.",explanation:"Declaring `int a[5] = {10, 20};` places 5 `int`s side-by-side (the unmentioned trailing slots become `0`). Valid indices are `0` through `4` (`0` through `n-1`). Accessing `a[5]` goes out-of-bounds (Undefined Behavior!). A 2D matrix `int m[2][3]` has 2 rows x 3 columns, stored row 0 first then row 1 in RAM.",snippet:`#include <iostream>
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
}`,symbolBreakdown:[{symbol:"a[0] ... a[n-1]",meaning:"Zero-based indexing; last valid slot is n - 1"},{symbol:"mat[r][c]",meaning:"2D matrix element at row r, column c (Row-Major layout)"}],rememberHook:"Size `n` means valid slots `0` to `n - 1`. Writing `a[n]` corrupts neighbor memory!"},{title:"2. C-Strings & the \\0 Null Terminator",analogy:'`"CAT"` takes 4 lockers, not 3: `[C][A][T][\\0]`. That trailing `\\0` is the STOP sign telling `cout` and `strlen` where the word ends.',explanation:'Without `\\0`, `cout << s` keeps reading random RAM bytes past your array! Use `cin.getline(buf, 100)` instead of old unsafe `gets()` (removed in modern compilers because it overflows buffers). Remember `strlen("CAT") == 3`, while `sizeof("CAT") == 4` (because `sizeof` counts the hidden `\\0`!).',snippet:`#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char word[10] = "CAT"; // Occupies C, A, T, \\0 (4 bytes)
    cout << "strlen=" << strlen(word)
         << " sizeof=" << sizeof(word) << endl;
    return 0;
}`,symbolBreakdown:[{symbol:"'\\0'",meaning:"Null character (integer 0) marking the end of every C-string"},{symbol:"cin.getline(buf, N)",meaning:"Reads a full line with spaces safely (replaces unsafe gets())"}],rememberHook:"Need `N` letters? Declare `char s[N + 1];` so `\\0` fits!"},{title:"3. Essential <cstring> Functions",analogy:"You cannot compare or copy two houses just by writing `h1 == h2` or `h1 = h2` — C++ compares their street addresses! `<cstring>` walks the characters for you.",explanation:"Because C-string arrays decay to addresses, NEVER write `s1 == s2` or `s1 = s2`! Use `<cstring>`: `strcpy(dest, src)` copies, `strcat(dest, src)` appends (ensure `dest` is big enough!), `strcmp(a, b)` returns `0` if identical (`< 0` if `a < b`, `> 0` if `a > b`), `strstr(haystack, needle)` finds a substring pointer or `NULL`, and `strtok(str, delim)` splits tokens by modifying separators into `\\0` in place.",snippet:`#include <iostream>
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
}`,symbolBreakdown:[{symbol:"strcmp(a, b) == 0",meaning:"TRUE only when both strings match character-by-character!"},{symbol:"strcpy / strcat",meaning:"Copy and append into a destination buffer large enough to hold \\0"},{symbol:"strstr(s, sub)",meaning:"Returns pointer to first match of sub in s, or NULL"},{symbol:'strtok(s, ",")',meaning:"Splits string into tokens (pass NULL on subsequent calls)"}],rememberHook:"`strcmp(a, b) == 0` means EQUAL! (Not `strcmp == 1` — `0` means zero difference!)"},{title:"4. ASCII Character Math & atoi / strrev Note",analogy:"Every letter is secretly just an integer number on an ASCII chart: `'A'` is 65, `'a'` is 97, and `'0'` is 48.",explanation:"You can convert digits and case using simple math: digit value = `ch - '0'`; lowercase to UPPERCASE = `ch - ('a' - 'A')` (subtract 32, or use `toupper(ch)` from `<cctype>`). To convert `\"123\"` to integer `123`, use `atoi(str)` (`<cstdlib>`). Note: `strrev`/`strlwr`/`strupr` are non-standard DOS/MSVC extensions that fail on Clang/GCC — in portable Classic C++, reverse a string using a 2-pointer `for`/`while` swap loop!",snippet:`#include <iostream>
#include <cstring>
#include <cstdlib>
using namespace std;

int main() {
    char numStr[] = "42";
    int val = atoi(numStr) + ('7' - '0'); // 42 + 7 = 49

    char word[] = "cpp";
    for (int i = 0; word[i] != '\\0'; i++) {
        if (word[i] >= 'a' && word[i] <= 'z') {
            word[i] = word[i] - 32; // 'a'..'z' -> 'A'..'Z'
        }
    }
    cout << val << " " << word << endl;
    return 0;
}`,symbolBreakdown:[{symbol:"ch - '0'",meaning:"Converts char digit ('0'..'9') to int (0..9)"},{symbol:"atoi / atof / atol",meaning:"Parses C-string to int / double / long (<cstdlib>)"}],rememberHook:"`ASCII`: `'A'=65`, `'a'=97` (diff 32), `'0'=48`. Difference between `a` and `b` is zero in `strcmp`!"}],memoryHooks:[{question:'What does `strcmp("abc", "abc")` return, and why does `if (strcmp(a, b))` trip beginners up?',answer:"It returns `0` (meaning 0 difference = equal!). Since `0` means false in `if(...)`, always write `if (strcmp(a, b) == 0)`."},{question:'What happens if you declare `char name[3] = "Sam";`?',answer:'Error / missing null terminator! `"Sam"` needs 4 bytes (`S`, `a`, `m`, `\\0`).'},{question:"How do you convert character `'8'` to integer `8`, and lowercase `'g'` to uppercase `'G'`?",answer:"`'8' - '0'` gives `8`; `'g' - 32` (or `'g' - 'a' + 'A'`) gives `'G'`."}],predictBeforeRun:{prompt:"Look at this string copy bug. Why is `dest` corrupted or crashing here?",brokenCode:`#include <iostream>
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
char ok[5] = "code";`,bugTag:"linker-syntax"},feynman:{question:"Why do C-strings need a `\\0` null byte at the end, and why must you use `strcmp(a, b) == 0` instead of `a == b`?",rubricKeywords:["null","end","address","strcmp","zero","equal"],sampleChecklist:["\\0 marks where the string stops in memory so loops/strlen/cout do not read garbage.","a == b compares array starting addresses in RAM, not the letters inside.","strcmp(a, b) returns 0 when all characters match up to \\0."]},drawers:{oaPatterns:["Classic C-string table: `strlen`, `strcpy`, `strcat`, `strcmp`, `strstr`, `strtok`, `atoi`, `atof`.","Matrix transpose (`B[j][i] = A[i][j]`) and Matrix multiplication (`C[i][j] += A[i][k] * B[k][j]`) — inner K dimension must match!"],underTheHood:["In memory, 2D `mat[i][j]` sits at flat offset `i * NUM_COLS + j` — which is why C++ functions accepting 2D arrays MUST know the column size (`int mat[][10]`)."]}},{id:"ch-06",chapterNumber:6,trackId:2,title:"Functions, Parameter Passing & Recursion",subtitle:"Prototypes, 4 function types, call by value vs reference, array passing & recursion traces",mentalModel:"Call-by-Value hands your friend a photocopy of your homework (edits stay on their sheet). Call-by-Reference (`int&`) hands them your actual notebook!",keyTakeaways:["Library functions (`sqrt`, `pow` in `<cmath>`) come ready-made; User-defined functions follow: ReturnType name(Params) { ... }.","4 Function Categories: (1) No args + No return, (2) Args + No return, (3) No args + Return, (4) Args + Return.","Actual parameters (passed at call site) vs Formal parameters (received in function header). Arrays ALWAYS pass by base address!","Recursion = a function calling itself on a SMALLER subproblem + a Base Case to stop (no Base Case = Stack Overflow crash!)."],conceptSteps:[{title:"1. Function Prototypes & the 4 Argument/Return Types",analogy:'A Prototype at the top of the file is a menu item ("Burger: takes ingredients, gives Burger") so `main()` knows the helper exists even if the recipe is written at the bottom.',explanation:"User-defined functions follow 4 classic patterns: (1) `void greet()` (no args, no return), (2) `void printSum(int a, int b)` (args, no return), (3) `int readCode()` (no args, return), and (4) `int add(int a, int b)` (args, return). A Prototype `int add(int, int);` ends with `;` and goes above `main()`.",snippet:`#include <iostream>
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
}`,symbolBreakdown:[{symbol:"Prototype",meaning:"Forward declaration above main() ending with semicolon ;"},{symbol:"Actual args",meaning:"Values placed inside the call, e.g., `5` in `square(5)`"},{symbol:"Formal args",meaning:"Local parameter names inside definition, e.g., `int n`"}],rememberHook:"Prototype has `;`, Definition has `{ }`. Always check all 4 Void/Return combinations!"},{title:"2. Call by Value vs Call by Reference (&) & const&",analogy:"`void f(int x)` edits a Xerox photocopy (`x` changes, original stays untouched). `void f(int& x)` opens a direct wire back to the caller’s original box.",explanation:"Use Call by Value (`int x`) for tiny read-only numbers. Use Call by Reference (`int& x`) when you MUST modify the caller’s variable (like `swapNums(a, b)`). Classic C also passes pointers (`swapPtr(&a, &b)`). Note: if you pass an array `int a[]`, C++ sends the array’s starting address automatically — edits inside modify the original array!",snippet:`#include <iostream>
using namespace std;

void badSwap(int x, int y) { int t = x; x = y; y = t; }      // Photocopy!
void goodSwap(int& x, int& y) { int t = x; x = y; y = t; }  // Real alias!

int main() {
    int a = 10, b = 20;
    badSwap(a, b);
    cout << "After badSwap: " << a << " " << b << "\\n";  // Still 10 20
    goodSwap(a, b);
    cout << "After goodSwap: " << a << " " << b << endl; // 20 10!
    return 0;
}`,symbolBreakdown:[{symbol:"int x",meaning:"Call by value: gets a copy; caller variable stays unchanged"},{symbol:"int& x",meaning:"Call by reference (C++ alias): edits caller variable directly"},{symbol:"int arr[], int n",meaning:"Arrays always decay to a pointer + pass length n explicitly!"}],rememberHook:"Need `swap(a, b)` to stick? Put `&` on the parameters!"},{title:"3. How Recursion Works (Base Case + Smaller Step)",analogy:"Imagine nested Russian dolls: keep opening a smaller doll until you hit the tiniest solid doll at the center (`Base Case`), then close each doll back up while carrying your answer upward.",explanation:"Every recursive function needs TWO parts: (1) Base Case — the tiny input you solve immediately WITHOUT calling yourself (e.g., `n <= 1`), and (2) Recursive Step — call yourself on a strictly smaller input (e.g., `n - 1` or `n / 10`). Each call pushes a brand-new Stack Frame onto RAM. Missing or unreachable Base Case causes Infinite Recursion -> Stack Overflow!",snippet:`#include <iostream>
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
}`,symbolBreakdown:[{symbol:"Base case",meaning:"Stops recursion cleanly (e.g. if (n <= 1) return 1;)"},{symbol:"Call stack frame",meaning:"Separate RAM copy of n & return address for each call depth"}],rememberHook:"Recursion checklist: (1) Does every path shrink toward Base Case? (2) Does Base Case return directly?"},{title:"4. Recursive Power & Recursive Binary Search",analogy:"Instead of flipping every page from page 1, Binary Search opens the middle page of a dictionary and throws away half the book every step.",explanation:"Classic recursive algorithms: Power `power(base, exp)` returns `1` when `exp == 0`, else `base * power(base, exp - 1)`. Recursive Binary Search finds `key` in a sorted array `[low..high]`: if `low > high` return `-1`; check `mid = low + (high - low) / 2` (safe against overflow!); if `a[mid] == key` return `mid`; else recurse left or right half!",snippet:`#include <iostream>
using namespace std;

int binSearch(int a[], int low, int high, int key) {
    if (low > high) return -1;
    int mid = low + (high - low) / 2;
    if (a[mid] == key) return mid;
    if (key < a[mid]) return binSearch(a, low, mid - 1, key);
    return binSearch(a, mid + 1, high, key);
}`,symbolBreakdown:[{symbol:"low + (high - low)/2",meaning:"Overflow-safe midpoint formula"},{symbol:"low > high -> -1",meaning:"Base case when search window becomes empty"}],rememberHook:"Binary Search works ONLY on a SORTED array and cuts the range in half every call."}],memoryHooks:[{question:"Why does `void f(int x) { x = 99; }` NOT change the variable passed from `main()`?",answer:"Call by value makes a separate photocopy `x` in `f`’s stack frame; use `int& x` (or pointer `int* x`) to modify the original."},{question:"What happens if a recursive function forgets its Base Case?",answer:"It keeps pushing new stack frames infinitely until Stack Overflow crashes the program."},{question:"What happens to `sizeof(arr)` when an array `int arr[10]` is passed to `void f(int arr[])`?",answer:"`arr` decays into an `int*` pointer, so `sizeof(arr)` inside `f` gives pointer size (4 or 8 bytes), NOT 40! Always pass `int n` separately."}],predictBeforeRun:{prompt:"Trace what prints for `x = 5` after calling `addTen(x)` AND `realAddTen(x)`!",brokenCode:`#include <iostream>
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
}`,bugTag:"linker-syntax"},feynman:{question:"Contrast Call by Value vs Call by Reference, and name the 2 mandatory ingredients every recursive function must have.",rubricKeywords:["copy","reference","original","base","smaller","stack"],sampleChecklist:["Call by value copies the argument; edits stay local.","Call by reference (&) aliases the caller’s variable; edits change the original.","Recursion needs a stopping Base Case and a smaller Recursive Step."]},drawers:{oaPatterns:["Long-Answer Question: Write the difference table between Call by Value and Call by Reference with swap() examples.","Recursive Fibonacci `fib(n-1) + fib(n-2)` takes exponential O(2^n) calls; iterative loop takes O(n)!"],underTheHood:["Every function call pushes parameters + return address + local variables onto the CPU Call Stack (usually only 1-8 MB deep)."]}},{id:"ch-07",chapterNumber:7,trackId:2,title:"Pointers, Arithmetic & Function Pointers",subtitle:"& and *, NULL/wild/void/dangling pointers, pointer math, int**, array pointers & fn pointers",mentalModel:"If a variable `x` is a locker storing `42`, a Pointer `p` is a sticky note storing Locker #104’s street address (`&x`). `*p` walks to Locker #104 and opens the door!",keyTakeaways:['`&x` = "Address of x". `int* p = &x;` stores that address. `*p` dereferences (follows the address to read/write `x`).',"4 Pointer Varieties: `NULL` (points nowhere intentionally — safe default), `Wild` (uninitialized -> random crash!), `Void*` (generic address, must cast before `*`), `Dangling` (points to freed or out-of-scope RAM -> bug!).","Pointer Math scales by element size: if `int` is 4 bytes and `p = 0x100`, then `p + 1` is `0x104`! Allowed: `+ int`, `- int`, `++`, `--`, `p1 - p2`, `< ==`. Illegal: `p1 + p2`, `*`, `/`.","Advanced shapes: Array of Pointers `int* a[3]`, Pointer to 2D Row `int (*p)[3]`, Double Pointer `int** pp`, and Function Pointer `int (*fn)(int, int)`."],conceptSteps:[{title:"1. & (Address-of), * (Dereference) & the 4 Pointer States",analogy:"`&` prints a house’s GPS coordinates; `*` drives there and changes what’s inside the house!",explanation:"Always initialize pointers immediately — either to `&var` or to `NULL`. NEVER dereference an uninitialized **Wild Pointer** (random address garbage), a **`NULL` Pointer** (always check `if (p != NULL)` first!), or a **Dangling Pointer** (a pointer still holding the address of a destroyed local variable or `delete`d block!). A **`void*`** generic pointer can hold any data address (`void* vp = &x;`), but you MUST cast `(int*)vp` before `*` dereferencing it.",snippet:`#include <iostream>
using namespace std;

int main() {
    int x = 42;
    int* p = &x;     // p holds address of x
    *p = 99;         // modifies x through p!

    int* safe = NULL; // Safe empty pointer (NEVER *safe!)
    void* gen = &x;   // Generic pointer -> cast before reading!
    cout << "x=" << x << " via void*=" << *(int*)gen << endl;
    if (safe == NULL) cout << "safe is NULL" << endl;
    return 0;
}`,symbolBreakdown:[{symbol:"&x",meaning:"Address-of operator: gives RAM location of x"},{symbol:"*p",meaning:"Dereference: reads or writes the value stored at address p"},{symbol:"Wild vs Dangling",meaning:"Wild = uninitialized; Dangling = points to freed/expired RAM!"},{symbol:"void* vp",meaning:"Untyped address; cast `*(int*)vp` before dereferencing"}],rememberHook:"Initialize EVERY pointer (`&x` or `NULL`). Check `if (p != NULL)` before `*p`!"},{title:"2. Pointer Arithmetic & 1D / 2D Array Traversal",analogy:"Walking `ptr + 2` does not step 2 inches — it steps 2 WHOLE APARTMENTS (`2 * sizeof(type)` bytes)!",explanation:"An array name `arr` decays to `&arr[0]`. So `*(arr + i)` is IDENTICAL to `arr[i]`! For a 2D array `int m[2][3]`, `*(m + i)` jumps to row `i`, and `*(*(m + i) + j)` reaches `m[i][j]`. Legal pointer ops: `p + n`, `p - n`, `p++`, `p--`, `p2 - p1` (element distance inside same array), and `p1 == p2`. ILLEGAL: `p1 + p2`, `p1 * p2`, `p1 / p2`.",snippet:`#include <iostream>
using namespace std;

int main() {
    int a[4] = {10, 20, 30, 40};
    int* p = a; // points to a[0]
    cout << *(p + 2) << "\\n"; // prints 30!

    int m[2][2] = {{1, 2}, {3, 4}};
    cout << *(*(m + 1) + 0) << endl; // m[1][0] -> 3!
    return 0;
}`,symbolBreakdown:[{symbol:"*(a + i)",meaning:"Exact equivalent of a[i]"},{symbol:"*(*(m + i) + j)",meaning:"Exact pointer equivalent of 2D m[i][j]"},{symbol:"p2 - p1",meaning:"Number of elements between two pointers in the same array"}],rememberHook:"`arr[i]` is just syntactic sugar for `*(arr + i)`, and `m[i][j]` is `*(*(m + i) + j)`!"},{title:"3. Array of Pointers vs Pointer to Array vs int**",analogy:"Read declarations INSIDE-OUT around the variable name using parentheses: `int* p[3]` is an array `[3]` of pointers `*`; `int (*p)[3]` is a pointer `*` to an array `[3]`!",explanation:"This classic pointer question tests parentheses precedence: `[]` binds tighter than `*`! So `int* rows[3]` creates 3 separate pointers. Putting parentheses `int (*rowPtr)[3] = mat;` creates ONE pointer that jumps by an entire row of 3 `int`s on `rowPtr++`. Meanwhile `int** pp = &p;` stores the address of a pointer (needed to reassign a caller’s pointer in C, or navigate dynamic 2D tables).",snippet:`#include <iostream>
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
}`,symbolBreakdown:[{symbol:"int* a[3]",meaning:"Array of 3 int pointers"},{symbol:"int (*p)[3]",meaning:"Pointer to a whole row of 3 ints (`p++` jumps 12 bytes)"},{symbol:"int** pp",meaning:"Double pointer: stores address of an `int*` pointer"}],rememberHook:"Parentheses win: `(*p)[3]` = 1 Pointer to Row; `*a[3]` = Array of 3 Pointers."},{title:"4. Function Pointers (`int (*fn)(int, int)`)",analogy:"A TV remote button can be programmed to point to Channel 1 (`add`) or Channel 2 (`mul`) at runtime!",explanation:"Just like variables live at memory addresses, compiled functions live in memory too! `int (*op)(int, int)` declares a pointer `op` capable of holding ANY function taking `(int, int)` and returning `int`. Call it cleanly with `op(3, 4)` (or `(*op)(3, 4)`). Never return the address of a local variable (`return &localVar;` creates a Dangling Pointer!).",snippet:`#include <iostream>
using namespace std;

int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }

int main() {
    int (*op)(int, int) = add;
    cout << op(3, 4) << "\\n"; // 7
    op = mul;
    cout << op(3, 4) << endl;  // 12
    return 0;
}`,symbolBreakdown:[{symbol:"int (*op)(int, int)",meaning:"Pointer to a function taking (int, int) and returning int"},{symbol:"Dangling return trap",meaning:"NEVER `return &local;` — local dies when the function exits!"}],rememberHook:"Same inside-out parentheses rule: `int (*fn)(int, int)` = pointer `*fn` to function."}],memoryHooks:[{question:"Explain the difference between a Wild Pointer and a Dangling Pointer.",answer:"Wild = uninitialized pointer pointing at random garbage. Dangling = once valid, now pointing to dead/freed/expired stack or heap memory."},{question:"If `int a[4] = {10, 20, 30, 40};` sits at `0x1000` (`sizeof(int) = 4`), what is `a + 2` and `*(a + 2)`?",answer:"Address `a + 2` is `0x1008` (jumped 2 * 4 = 8 bytes); `*(a + 2)` is `30`."},{question:"Distinguish `int* p[5]` from `int (*p)[5]`.",answer:"`int* p[5]` is an array of 5 pointers. `int (*p)[5]` is a single pointer to an array of 5 ints."}],predictBeforeRun:{prompt:"Look closely at `getPtr()`. Why does dereferencing `p` inside `main()` cause Undefined Behavior / garbage?",brokenCode:`#include <iostream>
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
cout << *(int*)vp << endl;`,bugTag:"dangling-pointer"},feynman:{question:"Explain in plain English what `void*`, `int**`, `int (*p)[3]`, and `int (*fn)(int, int)` each point to, and why `p + 1` on an `int*` moves 4 bytes instead of 1.",rubricKeywords:["sizeof","generic","cast","pointer","row","function"],sampleChecklist:["p + 1 scales by sizeof(T) bytes (4 bytes for int).","void* holds any address and must be cast before dereferencing.","int** points to an int*, int (*p)[3] points to a 3-int row, int (*fn)(int,int) points to a function."]},drawers:{oaPatterns:["Classic Pointer Comparison: Array of pointers (`int* p[5]`) vs Pointer to array (`int (*p)[5]`).","Illegal pointer ops list: NEVER `p1 + p2`, `p1 * p2`, `p1 / p2`, `p1 % p2`, or `p + 1.5`."],underTheHood:["Dereferencing `NULL` crashes via Segmentation Fault on page `0x0`, intentionally left unmapped by OS kernels to catch bad pointers fast."]}},{id:"ch-08",chapterNumber:8,trackId:2,title:"Dynamic Memory & Classes Basics",subtitle:"new/delete leaks, struct vs class, arrow ->, constructors, this->, const methods & destructors",mentalModel:"A `class` builds on everything from functions and pointers: it glues data fields and helper functions into one blueprint — and if that object rents Heap memory with `new`, its `~Destructor()` automatically returns the key (`delete`) when it dies!",keyTakeaways:["Heap allocations (`new` / `new[]`) outlive the stack frame and MUST be paired 1-to-1 with `delete` / `delete[]` (never `malloc`+`delete` or `new[]`+`delete`). Set deleted pointers to `NULL`.","`struct` defaults members to `public`; `class` defaults members to `private` (encapsulation!).","Use `.` on an object (`box.get()`), and arrow `->` on a pointer (`ptr->get()`, shorthand for `(*ptr).get()`). Inside a method, `this->x` refers to the current object’s own field.","Constructors initialize fields at birth; Destructors (`~ClassName()`) clean up automatically when an object leaves scope — bridging C basics into OOP!"],conceptSteps:[{title:"1. Dynamic Heap Memory: new / delete vs Leaks",analogy:"Stack memory is a hotel room checked out automatically when a function ends. Heap memory (`new` / `malloc`) is a rented storage unit — if you lose the key before calling `delete`, that memory leaks forever!",explanation:"Classic C uses `malloc`/`free`; Classic C++ upgrades to `new` / `delete` (single object) and `new[]` / `delete[]` (arrays), which also run constructors and destructors! Rules: (1) Pair `new` <-> `delete`, and `new[]` <-> `delete[]`. (2) Set pointer to `NULL` after deleting so a second `delete` never crashes (double-free). (3) Returning without `delete` causes a **Memory Leak**.",snippet:`#include <iostream>
using namespace std;

int main() {
    int n = 4;
    int* arr = new int[n]; // Allocated on HEAP
    for (int i = 0; i < n; i++) arr[i] = (i + 1) * 10;

    cout << arr[2] << endl;
    delete[] arr; // Must match new[]!
    arr = NULL;   // Prevents dangling pointer reuse
    return 0;
}`,symbolBreakdown:[{symbol:"new T / delete p",meaning:"Allocates / frees 1 object on the Heap"},{symbol:"new T[n] / delete[] p",meaning:"Allocates / frees a dynamic array on the Heap"},{symbol:"Memory leak",meaning:"Forgetting delete[] before losing the pointer"}],rememberHook:"Always match `new` with `delete`, `new[]` with `delete[]`, then `p = NULL;`!"},{title:"2. struct vs class & Encapsulation",analogy:"A `struct` is an open glass display case (`public` by default); a `class` is a locked vault (`private` by default) with teller windows (`public` methods).",explanation:"Both `struct` and `class` end with a semicolon `};` after their closing brace! In a `class`, putting data fields under `private:` prevents outside code from setting invalid values like negative age; `public:` member functions validate and expose controlled access.",snippet:`#include <iostream>
using namespace std;

class BankVault {
private:
    int balance;
public:
    BankVault(int start) { balance = (start >= 0) ? start : 0; }
    void deposit(int amt) { if (amt > 0) balance += amt; }
    int getBalance() const { return balance; }
};`,symbolBreakdown:[{symbol:"private: vs public:",meaning:"Controls whether external code can touch data directly"},{symbol:"const method",meaning:"`int getBalance() const` promises not to mutate the object"},{symbol:"};",meaning:"Mandatory semicolon at the end of every struct/class definition"}],rememberHook:"`struct` = open (`public` default). `class` = locked (`private` default). Don’t forget `};`!"},{title:"3. Constructors, this-> & Arrow Operator (->)",analogy:'A Constructor sets up every newborn object cleanly; `this->` means "MY own field" when a parameter shares the same name.',explanation:"A Constructor has the exact same name as the class and NO return type. Member initializer lists (`Box(int v) : value(v) {}`) initialize fields directly. If you hold a pointer `BankVault* ptr = new BankVault(100);`, access members via `ptr->getBalance()` (`->` dereferences AND accesses in one step!).",snippet:`#include <iostream>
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
}`,symbolBreakdown:[{symbol:"this->field",meaning:"Pointer to the current object; disambiguates local param vs field"},{symbol:"ptr->method()",meaning:"Identical to `(*ptr).method()` for object pointers"}],rememberHook:"Object dot `.` (`obj.f()`); Pointer arrow `->` (`ptr->f()`)."},{title:"4. Destructors (~ClassName) Cleanup Automatically",analogy:"A Destructor is the object’s self-cleanup crew triggered automatically when it leaves its `{ }` scope — so you never forget `delete[]`!",explanation:"Named `~ClassName()` with NO arguments and NO return type, the destructor runs automatically when a stack object exits `{ }` or when `delete ptr;` runs on a heap object. Wrapping `new[]` inside a class constructor and `delete[]` inside its destructor guarantees leak-free cleanup — a superpower you will expand in OOP Design!",snippet:`#include <iostream>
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
};`,symbolBreakdown:[{symbol:"~IntBuffer()",meaning:"Destructor runs automatically on scope exit or delete"}],rememberHook:"Born -> Constructor runs. Dies (`}` or `delete`) -> `~Destructor()` frees Heap RAM!"}],memoryHooks:[{question:"What happens if you allocate with `int* p = new int[10];` and forget `delete[] p;`?",answer:"A Memory Leak — the Stack pointer `p` disappears at `}`, leaving 40 bytes stranded on the Heap."},{question:"What is the ONLY language difference between `struct` and `class` in C++?",answer:"Default member (and base inheritance) visibility: `struct` is `public` by default; `class` is `private` by default."},{question:"When does a Destructor `~ClassName()` get called?",answer:"Automatically when a stack object exits its `{ }` scope, or immediately when `delete ptr;` is called on a heap object."}],predictBeforeRun:{prompt:"Inspect `makeLeak()`. What bug happens every time `makeLeak()` finishes?",brokenCode:`#include <iostream>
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
};`,bugTag:"memory-leak"},feynman:{question:"Why must `new[]` always be paired with `delete[]`, what does the `->` operator do, and why is freeing heap memory inside a `~Destructor()` better than freeing it manually everywhere?",rubricKeywords:["heap","delete[]","leak","pointer","destructor","scope"],sampleChecklist:["new[] allocates an array header on the heap, so delete[] must free the whole array.","ptr->member accesses a member through a class/struct pointer ((*ptr).member).","Putting delete[] inside ~Destructor() automates cleanup whenever the object leaves scope or is deleted."]},drawers:{oaPatterns:["Next chapter teaser (OOP Design!): Notice what happens if you write `ScoreBoard b = a;` when `ScoreBoard` holds a raw `int* scores` — shallow copy double-frees the same pointer unless you write a Copy Constructor (Chapter 9!).","Quick check: `delete` vs `free()` — `delete` runs the C++ destructor; `free()` does NOT!"],underTheHood:["Every non-static member function silently receives `ClassName* const this` as a hidden first parameter."]}}],n=[{id:"ch-09",chapterNumber:9,trackId:3,title:"OOP Foundations, Copy Constructors, Static, Friend & UML Basics",subtitle:"OOP Core: Encapsulation, Rule of Three, Friend/Inline & Class/Use-Case Diagrams",mentalModel:"Think of a C++ class as a sealed bank vault with a teller window: `private` data is locked inside, `public` methods are the teller window, `static` is the bank-wide shared bulletin board, `friend` is an auditor with a special pass, and a copy constructor builds a brand-new twin vault instead of letting two owners share the same locker key.",keyTakeaways:['OOP shifts from "functions sharing loose globals" (Procedural) to "objects bundling data + behavior" via Abstraction (what it does) and Encapsulation (hiding private state).',"Access specifiers: `private` (class + `friend` only, default in `class`), `protected` (class + `friend` + derived classes), `public` (anyone, default in `struct`).","`static` data members are shared across ALL objects (1 copy total, defined once outside the class with `ClassName::var`); `static` methods have no `this` pointer.","A `friend` function or class can read `private`/`protected` members without breaking encapsulation for everyone else; `inline` asks the compiler to paste small method bodies at call sites (skipped for loops, recursion, static vars, or switch/goto).","Rule of Three: if your class allocates `new` memory, you must write a Destructor (`~Class`), a Copy Constructor (`Class(const Class& other)`), and Copy Assignment (`operator=`) so copies don't share & double-free the same heap buffer.",'UML Use Case Diagrams show Actors + Use Cases (`<<include>>` mandatory sub-step vs `<<extend>>` optional add-on); UML Class Diagrams show visibility (`+` public, `-` private, `#` protected), Aggregation (hollow diamond `◇`, weak "has-a" part survives), and Composition (filled diamond `◆`, strong "owns-a" part dies with whole).'],conceptSteps:[{title:"Procedural vs OOP, Access Specifiers & Manipulators",analogy:"In Procedural C, global variables sit on an open kitchen table where any function can spill coffee on them. In C++ OOP, every `class` is a sealed lunchbox (`private` by default) with labeled openings (`public` getters/setters). Even `cout` is an object of `ostream`, and `setw`/`setprecision` are its dial buttons.",explanation:"Standard runnable C++ uses `<iostream>`, `<iomanip>`, `using namespace std;`, and `int main()` (even though older Turbo C++ slides showed `<iostream.h>` and `void main()`). Every object carries a hidden `this` pointer (`this->x`), `const` methods guarantee they will not modify members, and `void*` is a typeless raw address that must be cast before dereferencing.",snippet:`#include <iostream>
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
}`,symbolBreakdown:[{symbol:"private: / public: / protected:",meaning:"Controls who can touch members: class-only vs everyone vs class + subclasses."},{symbol:"this->",meaning:"Hidden pointer inside non-static methods holding the address of the calling object."},{symbol:"const (after method)",meaning:"Promises this method will not mutate the object, allowing calls on const objects."},{symbol:"setw / setprecision / setfill",meaning:"Stream manipulators from <iomanip> that format field width, decimals, and padding."}],rememberHook:"struct defaults to PUBLIC (open shelf); class defaults to PRIVATE (locked safe). Manipulator setw(n) applies to the VERY NEXT printed value only!"},{title:"Constructors, Copy Constructor (Deep Copy) & Destructor",analogy:"Suppose Student A owns a locker (`new int`). The compiler's default copy constructor makes a SHALLOW copy—it just photocopies Student A's locker KEY for Student B. When Student A graduates (`~Student()` deletes the locker), Student B's key unlocks an empty/freed spot (dangling pointer + double delete crash!). A DEEP copy constructor rents Student B a brand-new locker and copies the number inside.",explanation:"Three classic constructors exist: Default (`Box()`), Parameterized (`Box(int v)`), and Copy (`Box(const Box& other)`). Passing a copy constructor parameter by value (`Box(Box other)`) is illegal because passing by value tries to call the copy constructor recursively forever—you MUST pass by `const` reference (`const Box&`).",snippet:`class IntBox {
    int* ptr;
public:
    IntBox(int val) { ptr = new int(val); }          // Parameterized ctor
    IntBox(const IntBox& other) {                    // Deep Copy ctor
        ptr = new int(*other.ptr);                   // Fresh heap int!
    }
    ~IntBox() { delete ptr; }                        // Destructor (~)
    int get() const { return *ptr; }
    void set(int v) { *ptr = v; }
};`,symbolBreakdown:[{symbol:"ClassName(const ClassName& other)",meaning:"Copy constructor signature; MUST take const reference to avoid infinite recursion."},{symbol:"new / delete",meaning:"Allocates and frees heap memory (unlike C malloc/free, new calls constructors and delete calls destructors)."},{symbol:"~ClassName()",meaning:"Destructor; runs automatically in reverse creation order when an object leaves scope."}],rememberHook:"Shallow Copy = two pointers sharing ONE heap house. Deep Copy = buying a SECOND house and copying the furniture inside."},{title:"static Members, friend Functions & inline Functions",analogy:"`static` data is like a whiteboard on the office wall—there is only ONE board shared by all 50 employees (`objects`), and you can read it using `Office::count` even before hiring anyone. `friend` is a VIP badge handed to an outside function or class by the class itself so it can inspect `private` files. `inline` is macro-like speed without macro bugs: pasting a 1-line function directly at the call site.",explanation:"Remember exam rules for `friend`: friendship is NOT mutual (if A says `friend class B`, B can read A, not vice versa) and NOT inherited by subclasses. Remember rules for `inline`: functions defined inside a class body are implicitly `inline`, and the compiler refuses to inline functions with loops (`for`/`while`), `static` variables, recursion, `switch`, or `goto`.",snippet:`class Box {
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
}`,symbolBreakdown:[{symbol:"static int totalBoxes;",meaning:"Shared class variable stored once in static memory, independent of object count."},{symbol:"Box::totalBoxes = 0;",meaning:"Scope resolution :: allocates the one-and-only definition outside the class."},{symbol:"friend void fn(...);",meaning:"Grants an external function access to private/protected members; not symmetric or inherited."},{symbol:"inline",meaning:"Suggests replacing call overhead with body expansion; ignored if recursive or containing loops."}],rememberHook:'STATIC has NO "this" pointer. FRIEND is declared INSIDE the grantor, never inherited, never two-way unless both declare it.'},{title:"UML Use Case & Class Diagrams (Include/Extend & Aggregation/Composition)",analogy:'Before pouring concrete, architects draw blueprints. A UML Use Case Diagram draws stick-figure Actors talking to oval features: `<<include>>` means "Login ALWAYS happens during Checkout", while `<<extend>>` means "Apply Coupon SOMETIMES happens if the user asks". A UML Class Diagram draws boxes (`Name / Attributes / Methods`) connected by diamonds: Hollow Diamond `◇` (Aggregation) is a Team and Players (if Team disbands, Players live on); Filled Diamond `◆` (Composition) is a House and Rooms (demolish House, Rooms vanish too).',explanation:"Know these exact UML symbols for exams: visibility prefixes `+` (`public`), `-` (`private`), `#` (`protected`), `~` (`package`), `/attr` (derived attribute), underlined member (`static`). Arrow direction trap in Use Case: `Base --<<include>>--> Sub`, whereas `Extension --<<extend>>--> Base` (notice `<<extend>>` points BACK to the base use case!). Multiplicity notation: `1` (exact), `0..1` (optional), `1..*` (one or more), `0..*` (zero or more).",snippet:`// C++ mirror of Composition vs Aggregation
class Room { public: int sqFt; };
class Player { public: int jersey; };

class House {                   // COMPOSITION (Filled Diamond): Room dies with House
    Room bedroom;               // Owned directly by value (same lifetime)
};

class Team {                    // AGGREGATION (Hollow Diamond): Player outlives Team
    Player* captain;            // Borrowed pointer (created/destroyed elsewhere)
public:
    Team(Player* p) : captain(p) {}
};`,symbolBreakdown:[{symbol:"+ / - / #",meaning:"UML Class Diagram visibility: + public, - private, # protected."},{symbol:"<<include>> vs <<extend>>",meaning:"Include = mandatory helper (arrow Base->Sub); Extend = optional add-on (arrow Ext->Base)."},{symbol:"Hollow ◇ vs Filled ◆",meaning:"Aggregation (◇ = weak has-a, independent life) vs Composition (◆ = strong owns-a, shared death)."},{symbol:"1, 0..1, 1..*, 0..*",meaning:"Multiplicity rules telling how many instances link at each end of an association."}],rememberHook:'Composition = Filled Heart/Diamond ◆ ("C" = Crushed together when deleted). Aggregation = Hollow ◇ ("A" = Apart/Alive independently).'}],memoryHooks:[{question:"In `Base <--<<extend>>-- Bonus`, why does the dashed arrow point FROM Bonus TO Base?",answer:"Because `Base` works fine without knowing `Bonus` exists; `Bonus` hooks onto an Extension Point inside `Base`, whereas `Base --<<include>>--> Auth` actively depends on `Auth` every time."},{question:"What happens if you declare a copy constructor as `Box(Box other)` without `&`?",answer:"Compile error! Passing `other` by value requires calling the copy constructor to make `other`, causing infinite recursion."},{question:"Which functions will the compiler REFUSE to `inline` even if marked `inline`?",answer:"Functions containing loops (`for`/`while`), `static` local variables, recursion, `switch`, or `goto`."},{question:"Where must a `static` data member of a class be defined/initialized?",answer:"Outside the class using scope resolution (`int MyClass::count = 0;`)—unless it is `const` integral—so linker sees exactly one storage slot."}],predictBeforeRun:{prompt:"Look at `Shallow` copying `a` into `b` without a custom copy constructor, then calling `b.set(99)`: what does `a.get()` print?",brokenCode:`#include <iostream>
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
int Ticket::issued = 0;`,bugTag:"object-lifetime"},feynman:{question:"In 3–4 plain sentences, explain the difference between a Shallow Copy and a Deep Copy, and contrast UML Aggregation (`◇`) vs Composition (`◆`).",rubricKeywords:["pointer","heap","copy constructor","lifetime"],sampleChecklist:["Explained that shallow copy copies pointer addresses so two objects share & double-free the same heap memory.","Explained that deep copy allocates independent memory and copies the underlying data.","Contrasted Aggregation (hollow diamond: child outlives parent) vs Composition (filled diamond: child dies with parent)."]},drawers:{oaPatterns:["OOP Classic Coding Questions: Deep Copy Constructor + Rule of Three, `static` object counter, and `friend` function swapping or summing private members of two classes.","Manipulator quiz favorite: `setw(n)` only formats the very next insertion, whereas `setprecision(n)` and `setfill(c)` stay sticky until changed."],underTheHood:["Under the hood, `obj.method(x)` compiles to `Class_method(&obj, x)`—the hidden first parameter IS `this`! That is why `static` methods, which receive no `&obj`, have no `this` pointer.","Every `static` data member lives once in the `.bss`/`.data` global segment, not inside `sizeof(Object)`."]}},{id:"ch-10",chapterNumber:10,trackId:3,title:"Function/Operator Overloading & UML Interaction Diagrams",subtitle:"Compile-Time Polymorphism, Unary/Binary Operators, Friend Rules & Sequence/Collaboration UML",mentalModel:"Compile-time polymorphism means ONE name, MANY forms picked by the compiler BEFORE the program ever runs: overloaded functions choose by parameter list, overloaded operators let `+` or `-` work on your own classes like `Complex` or `Matrix`, and UML Sequence/Collaboration Diagrams trace which object sends which message and in what order.",keyTakeaways:["Function Overloading lets multiple functions share one name if they differ in number OR types of parameters—differing ONLY in return type causes a compile error!","Overload ambiguity trap: `void f(int x)` vs `void f(int x, int y = 0)` (or `A()` + `A(int x = 0)`) looks valid to write, then fails to compile when called as `f(5)` or `A obj;` because BOTH overloads match.","Operator Overloading syntax: `ReturnType operator@(params)`. Unary member takes `0` args (`c.operator-()`), binary member takes `1` arg (`a.operator+(b)` where `this` is left operand). As a `friend`, unary takes `1` arg and binary takes `2` args.","NEVER overloadable in C++ (5 sacred operators): `::` (scope), `.` (member), `.*` (member pointer), `?:` (ternary), `sizeof` (plus `typeid`). Member-ONLY (cannot be `friend`): `=`, `()`, `[]`, `->`. Precedence and arity NEVER change.","UML Sequence Diagrams show time flowing top-to-bottom along dashed Lifelines (`x : ClassA`) with solid synchronous arrows, open/lined async arrows, dashed reply arrows, `<<create>>`, and `X` destruction. Collaboration (Communication) Diagrams show the same messages numbered (`1:`, `1.1:`) around structural links."],conceptSteps:[{title:"Function & Constructor Overloading (Plus Default Argument Trap)",analogy:'Think of a restaurant host hearing `"Table for 2"` vs `"Table for 2, VIP"`: same verb (`book`), different arguments (`int` vs `int, string`). The host knows immediately which form you mean. Return type is like the color of the receipt printed afterward—the host cannot tell which function to run just from what receipt you want back!',explanation:"When resolving an overloaded call, the compiler picks: (1) Exact match, (2) Promotion (`char`/`short`->`int`, `float`->`double`), (3) Standard conversion (`int`->`double`). Two common exam traps: differing ONLY by return type fails immediately, and mixing `A()` with `A(int x = 0)` causes ambiguity when creating `A obj;`.",snippet:`class Area {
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
};`,symbolBreakdown:[{symbol:"calc(int) vs calc(double)",meaning:"Valid overload: same name, distinct parameter types."},{symbol:"Exact > Promotion > Conversion",meaning:"C++ overload resolution ladder (e.g. char promotes to int before converting to double)."},{symbol:"A() + A(int = 0)",meaning:"Ambiguous constructor pair: calling A obj; matches both 0-arg and defaulted 1-arg!"}],rememberHook:"Signature = Name + Parameter List ONLY. Return type NEVER disambiguates overloads!"},{title:"Unary & Binary Operator Overloading (Member vs Friend)",analogy:"`a + b` looks like math, but for a custom `Complex` class the compiler literally translates it into a function call: `a.operator+(b)` (if member) or `operator+(a, b)` (if `friend`). Why do we need `friend` at all? Because `5 + obj` has `5` (an `int`, not a class!) on the left, so `5.operator+(obj)` cannot exist!",explanation:"Prefix vs Postfix increment (`++c` vs `c++`) uses a dummy `int` parameter to tell them apart: `Complex operator++()` is prefix, while `Complex operator++(int)` is postfix (the dummy `int` receives `0` and is unused). Keep `const` on operands you don't mutate so expressions like `(a + b) + c` work on temporaries.",snippet:`class Complex {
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
}`,symbolBreakdown:[{symbol:"operator@()",meaning:"Unary member operator (0 args: *this is the single operand, e.g., -obj)."},{symbol:"operator@(rhs)",meaning:"Binary member operator (1 arg: *this is LHS, rhs is RHS, e.g., a + b)."},{symbol:"operator++(int)",meaning:"Dummy int parameter marks POSTFIX obj++, returning the pre-increment snapshot."},{symbol:"friend operator*(int, obj)",meaning:"Allows non-class LHS like 3 * obj because LHS does not need to be *this."}],rememberHook:"Member binary = 1 arg (`this` + `rhs`). Friend binary = 2 args (`lhs`, `rhs`). Postfix `++(int)` takes a dummy `int`!"},{title:"Rules, Non-Overloadable & Member-Only Operators",analogy:"C++ gives you paint for almost every operator, EXCEPT 5 structural bolts of the language (`:: . .* ?: sizeof`)—if you could redefine `sizeof` or `.`, the compiler wouldn't even know how to read memory or call methods!",explanation:"Memorize these three exam rules: (1) Non-overloadable operators: `::` (scope), `.` (dot), `.*` (pointer-to-member), `?:` (ternary), `sizeof` (plus `typeid`). (2) Must be non-static MEMBER functions (cannot be `friend`): `=`, `()`, `[]`, `->`. (3) Precedence, associativity, and arity (unary stays unary, binary stays binary) can NEVER be altered.",snippet:`// 1) CANNOT overload:  ::   .   .*   ?:   sizeof
// 2) MUST be MEMBER (never friend):  =   ()   []   ->
// 3) Precedence is fixed: in a + b * c, '*' ALWAYS runs before '+'!

class SafeArr {
    int data[5];
public:
    SafeArr() { for (int i = 0; i < 5; i++) data[i] = 0; }
    int& operator[](int idx) { return data[idx]; } // Must be a member!
};`,symbolBreakdown:[{symbol:":: . .* ?: sizeof",meaning:"The 5 classic non-overloadable operators in C++."},{symbol:"= () [] ->",meaning:"The 4 operators that MUST be member functions (never friend/free functions)."}],rememberHook:'5 Untouchables: ":: . .* ?: sizeof". 4 Member-Only: "= () [] ->" (Assignment, Call, Subscript, Arrow).'},{title:"UML Sequence & Collaboration (Communication) Diagrams",analogy:"Sequence Diagrams are like a movie script printed vertically—actors stand in columns at the top and messages bounce left-to-right as time ticks DOWNWARD. Collaboration Diagrams are the exact same conversation drawn as a floor map—objects sit wherever they fit and each arrow wears a step number (`1:`, `1.1:`, `2:`) so you know who spoke when.",explanation:"Key Sequence Diagram elements from Unit 2: Lifeline (`objName : ClassName` over a dashed vertical line), Activation bar (tall thin rectangle while method executes), Synchronous Call (filled solid arrowhead—caller waits), Asynchronous Call (open lined arrowhead—caller keeps going), Return/Reply (dashed line + open arrow), Self-message (loops back to same lifeline), `<<create>>` (creates lifeline halfway down), `X` at bottom of lifeline (deletion), Found message (starts from filled circle—unknown sender) and Lost message (ends at filled circle—unhandled).",snippet:`// C++ trace matching Sequence: User --1:login()--> Auth --1.1:check()--> DB
// Sequence Diagram checklist:
//  - Top boxes: objectName : ClassName (underlined)
//  - Vertical dashed lifeline + thin activation rectangle
//  - Solid filled arrow ----->  : Synchronous call (waits for reply)
//  - Lined/open arrow  ------>  : Asynchronous signal (fire-and-forget)
//  - Dashed arrow      <- - - - : Reply / return value
//  - Lifeline ends with X       : Object destroyed (~Destructor)`,symbolBreakdown:[{symbol:"Solid filled arrow ----->",meaning:"Synchronous message: caller blocks on its activation bar until reply returns."},{symbol:"Dashed arrow <- - - -",meaning:"Return / Reply message handing control back to caller."},{symbol:"X on Lifeline",meaning:"Object destruction (equivalent to delete / ~Destructor)."},{symbol:"1:, 1.1:, 2: labels",meaning:"Sequence numbering used in Collaboration Diagrams where there is no vertical time axis."}],rememberHook:"Sequence = TIME vertical (who came first by height). Collaboration = LINKS + NUMBERS (`1:`, `1.1:`, `2:`). Both carry identical behavior!"}],memoryHooks:[{question:"Can you overload two functions that differ ONLY in return type (`int foo(int)` and `double foo(int)`)?",answer:"No! Compile error. Overload resolution ignores return type because callers can ignore return values like `foo(5);`."},{question:"Which 5 operators can NEVER be overloaded in C++?",answer:"Scope `::`, dot `.`, pointer-to-member `.*`, ternary `?:`, and `sizeof`."},{question:"Why must `operator[]`, `=`, `()`, and `->` be member functions instead of `friend` functions?",answer:"Because C++ requires their left-hand operand to be an actual object of the class (`*this`), preventing strange conversions like `5 = obj`."},{question:"How does the compiler distinguish `++obj` (prefix) from `obj++` (postfix) when writing operator overloads?",answer:"Prefix takes no extra parameter (`operator++()`), while postfix takes a dummy unused `int` (`operator++(int)`)."}],predictBeforeRun:{prompt:"What happens when this code tries to construct `Config cfg;`?",brokenCode:`#include <iostream>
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
bool equalsFirst(int x) const { return val[0] == x; } // Cannot overload ::`,bugTag:"linker-syntax"},feynman:{question:"Explain why `operator<<` (printing to `cout`) MUST be overloaded as a `friend` (free function) instead of a member of your `Complex` class, and list 3 operators that cannot be overloaded.",rubricKeywords:["left","cout","friend","sizeof"],sampleChecklist:["Explained that in `cout << c`, the left operand is `ostream` (cout), not `Complex`, so a `Complex` member cannot have `cout` as `*this`.","Explained that making `operator<<(ostream&, const Complex&)` a `friend` accepts both operands while still reading private members.","Named at least three non-overloadable operators (e.g., `::`, `.`, `.*`, `?:`, `sizeof`)."]},drawers:{oaPatterns:['MCQ classic: "Which operator returns an unused dummy `int`?" -> Postfix `++`/`--` (`operator++(int)`).',"UML exam question: Compare Sequence Diagram vs Collaboration Diagram (same information, isomorphic: Sequence emphasizes time-ordering via Y-axis, Collaboration emphasizes structural object links + message numbers)."],underTheHood:["Operator overloading adds zero runtime overhead—`a + b` compiles directly into a static call `Complex::operator+(a, b)` at compile time.","Name mangling encodes parameter types (NOT return types) into linker symbol names like `_ZN7ComplexplERKS_`, which is why return-only overloads collide."]}},{id:"ch-11",chapterNumber:11,trackId:3,title:"Inheritance, Diamond Virtual Base & UML State/Activity Diagrams",subtitle:"Inheritance: 5 Inheritance Types, 3x3 Visibility Matrix, Constructor Order & Behavioral UML",mentalModel:'Inheritance lets a `Derived` class reuse and extend a `Base` class ("IS-A" relationship). Think of a family heirloom: `public` inheritance keeps public things public, `private` inheritance locks everything inherited into the basement, `virtual` inheritance stops the Diamond Problem from putting two grandfathers inside one grandson, and constructors build from the foundation (`Base`) up while destructors tear down from the roof (`Derived`) down.',keyTakeaways:["Five Inheritance forms: Single (`A->B`), Multilevel (`A->B->C`), Multiple (`A,B->C`), Hierarchical (`A->B,C`), Hybrid (combination—often forms a Diamond `A->B`, `A->C`, `B,C->D`).","3x3 Visibility Matrix: `private` Base members are NEVER directly accessible in Derived. Under `public` inheritance: public->public, protected->protected. Under `protected`: public/protected->protected. Under `private`: public/protected->private.","Constructor / Destructor Order: Base constructor runs FIRST, then Derived constructor (`Derived(int j) : Base(j) {}`). Destructors run in EXACT REVERSE (Derived first, Base last).","Members NOT inherited: Constructors, Destructors, `operator=`, and `friend` declarations. Multiple inheritance ambiguity (`b.foo()` vs `c.foo()`) is fixed via scope resolution (`d.BaseA::foo()`).","The Diamond Problem gives `D` two duplicate copies of `A` unless `B` and `C` inherit `class B : virtual public A`—making `A` a shared `virtual base class`.","UML State Chart Diagrams model an OBJECT's lifecycle (`Initial -> State -> Transition [guard] / Action -> Final`, Composite/Concurrent superstates); UML Activity Diagrams model a WORKFLOW (`Decision <>`, `Fork/Join` thick bars, `Swimlanes` for responsibility)."],conceptSteps:[{title:"The 5 Inheritance Types & The 3x3 Visibility Matrix",analogy:'When inheriting a family house: `private` inheritance means "these inherited rooms are mine privately—nobody outside or even my future kids can walk in". `protected` inheritance means "only my direct/future descendants can use these rooms". `public` inheritance keeps the original doors open.',explanation:"Rule of thumb for the 3x3 Inheritance Matrix: the inheritance mode acts as a CEILING (`min(memberAccess, inheritanceMode)`). A `private` member of Base is ALWAYS hidden from Derived regardless of inheritance mode. Remember `class D : B` defaults to `private`, whereas `struct D : B` defaults to `public`!",snippet:`class Base {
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
};`,symbolBreakdown:[{symbol:": public Base",meaning:"True IS-A inheritance: Base public stays public, Base protected stays protected."},{symbol:": protected Base",meaning:"Downgrades Base public members to protected inside Derived."},{symbol:": private Base",meaning:"Default for class; locks all inherited Base members as private to Derived."}],rememberHook:"Inheritance specifier = Maximum Visibility Cap! private base members stay locked in Base forever."},{title:"Base-to-Derived Constructor Order & Non-Inherited Members",analogy:"You cannot hang curtains (`Derived`) before pouring the concrete foundation (`Base`)! So C++ ALWAYS builds `Base` first (passing args with an initializer list `: Base(x)`), then `Derived`. When demolishing the house (`}`), you strip the curtains (`~Derived`) before breaking the foundation (`~Base`).",explanation:"Four things are NEVER inherited automatically from Base: Constructors, Destructors, `operator=`, and `friend` grants. In Multiple Inheritance (`class Bat : public Mammal, public Winged`), Base constructors run left-to-right in the inheritance header order (`Mammal`, then `Winged`, then `Bat`).",snippet:`class Base {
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
};`,symbolBreakdown:[{symbol:"Derived(x, y) : Base(x)",meaning:"Member initializer list passes arguments up to the chosen Base constructor BEFORE Derived body runs."},{symbol:"obj.Base::show()",meaning:"Qualified call picks a specific Base version when multiple parents share the same method name."}],rememberHook:"Construct Bottom-Up (Base -> Derived). Destroy Top-Down (~Derived -> ~Base). Initializer list `: Base(arg)` runs BEFORE Derived `{}`!"},{title:"Hybrid Diamond Problem & Virtual Base Classes",analogy:'Imagine `Person` -> `Student` and `Person` -> `Worker`, and `TeachingAssistant` inherits from BOTH `Student` and `Worker`. Without `virtual`, `TeachingAssistant` literally ends up with TWO separate `Person::age` fields inside its memory—causing `ta.age` to crash compile with "request for member age is ambiguous"! Putting `virtual public Person` on both parents tells C++ to share ONE grandfather.',explanation:"In a `virtual` base inheritance hierarchy (`class Student : virtual public Person`, `class Worker : virtual public Person`), the most-derived class (`TeachingAssistant`) constructs the `virtual` base `Person` directly (`TeachingAssistant(int a) : Person(a), Student(a), Worker(a)`), and intermediate calls to `Person(a)` inside `Student`/`Worker` are skipped automatically so `Person` is built ONLY ONCE.",snippet:`class Person {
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
};`,symbolBreakdown:[{symbol:"virtual public Person",meaning:"Shares one single Person subobject across diamond branches instead of duplicating it."},{symbol:"TA(int i) : Person(i), ...",meaning:"In virtual inheritance, the bottom class directly invokes the virtual base constructor once."}],rememberHook:"Diamond = 2 Grandfathers -> Ambiguous! Fix = `virtual public Base` on BOTH middle classes, constructed once by the bottom class."},{title:"UML State Chart vs Activity Diagrams",analogy:"A **State Chart Diagram** tracks ONE object's mood over time (an ATM: `Idle --[cardInserted]/readCard--> PINEntry --[valid]--> Menu`). An **Activity Diagram** tracks a TEAM's assembly line (`[Customer]` swipes card | `[Bank]` verifies PIN | `[Warehouse]` ships item), using thick black bars to Fork parallel work and Join them back together.",explanation:"Know these Unit 3 exam distinctions: State Charts start at a filled circle (`Initial`), end at a bullseye (`Final`), label arrows `Event [Guard] / Action`, and support Composite (nested) & Concurrent (dashed-split) superstates. Activity Diagrams flow through rounded action boxes, diamonds for `[guard]` decisions/merges, thick Fork/Join synchronization bars, hourglass time events, and vertical Swimlanes showing WHO owns each step.",snippet:`// UML Unit 3 Cheat Sheet (State Chart vs Activity):
// State Chart (focus: ONE object's states & events):
//   [*] ---> Idle --"insertCard [valid] / readChip"--> Active ---> (o)
//   - Self-transition: arrow loops back to same state
//   - Dashed divider inside superstate = Concurrent sub-states
//
// Activity Diagram (focus: process workflow & parallelism):
//   - Swimlanes (columns): e.g. | User | System | Payment |
//   - Fork bar: 1 arrow in -> 2+ parallel threads out
//   - Join bar: 2+ parallel threads in -> waits for ALL -> 1 out
//   - Diamond <> with [else] guards = Decision / Merge`,symbolBreakdown:[{symbol:"Event [Guard] / Action",meaning:"State transition label: trigger event, optional boolean condition, and side-effect action."},{symbol:"Thick Black Bar (Fork/Join)",meaning:"Activity Diagram synchronization splitting sequential flow into concurrent flows and waiting to merge."},{symbol:"Swimlanes",meaning:"Columns or rows in an Activity Diagram assigning actions to specific actors/components."}],rememberHook:"State Chart = ONE object changing modes (waiting on Events). Activity Diagram = Flow of steps (Fork/Join + Swimlanes)."}],memoryHooks:[{question:"If `class D : protected B` inherits from `class B`, what visibility do `B`'s `public` members have inside `D`?",answer:"They become `protected` inside `D` (accessible to `D` and `D`'s children, hidden from `main()`)."},{question:"In `class C : public A, public B`, in what order do constructors and destructors execute?",answer:"Constructors run `A()` -> `B()` -> `C()`; destructors run in exact reverse: `~C()` -> `~B()` -> `~A()`."},{question:"Name the 4 things a Derived class does NOT inherit from Base.",answer:"Constructors, Destructors, copy assignment operator (`operator=`), and `friend` declarations."},{question:"How does `virtual` inheritance solve the Diamond Problem?",answer:"It ensures only ONE shared instance of the top grandparent `Base` exists inside the bottom `Derived` object, eliminating ambiguous member access."}],predictBeforeRun:{prompt:"Trace the exact output of creating and destroying `Child c(5)`:",brokenCode:`#include <iostream>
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
class Secret : public Top {}; // Keep public if main() needs s.val`,bugTag:"linker-syntax"},feynman:{question:"Explain in your own words what causes the Diamond Problem in Multiple Inheritance, how `virtual` fixes it, and how a UML State Chart differs from an Activity Diagram.",rubricKeywords:["ambiguous","virtual","state","activity"],sampleChecklist:["Explained that without `virtual`, the bottom class inherits two duplicate copies of the grandparent, making member access ambiguous.","Explained that `virtual public Base` on both middle classes merges them into one shared grandparent subobject.","Distinguished State Chart (tracks ONE object lifecycle across events/guards) from Activity Diagram (tracks workflow actions, swimlanes, and fork/join concurrency)."]},drawers:{oaPatterns:["Classic exam trace: Draw the constructor/destructor call sequence for `class C : public A, virtual public B`—remember `virtual` bases ALWAYS construct BEFORE non-virtual bases (`B` -> `A` -> `C`)!","Visibility table MCQs love testing `protected` inheritance followed by `main()` trying to read an originally `public` Base member."],underTheHood:["Non-virtual inheritance simply lays `Base` bytes right before `Derived` bytes in memory (`[Base][Derived]`).","Virtual inheritance adds a hidden virtual-base offset pointer (`vbase` / vtable slot) so intermediate classes can locate the single shared `Base` at runtime regardless of where it ends up in `TA`."]}},{id:"ch-12",chapterNumber:12,trackId:3,title:"Virtual Functions, Runtime Polymorphism & Abstract Classes",subtitle:"Runtime Polymorphism: Early vs Late Binding, vtable/vptr, virtual ~Base(), Pure Virtual & Interfaces",mentalModel:"Without `virtual`, C++ looks at the LABEL on a pointer (`Base* p`) at compile time (Early Binding) and calls `Base::speak()` even if `p` actually holds a `Dog`. Putting `virtual` on the Base method puts a small dispatch table (`vptr -> vtable`) inside every object so C++ looks inside the REAL object at runtime (Late/Dynamic Binding) and lets `Dog` bark!",keyTakeaways:["Early (Static) Binding happens at compile time (normal methods, overloading). Late (Dynamic) Binding happens at runtime via a `Base*` pointer or `Base&` reference to a `virtual` function.","Why Polymorphism fails without `virtual` OR without a pointer/reference: calling via a `Base*` calls `Base::fn()` unless `fn()` is marked `virtual`; passing `Base obj` by value slices off Derived parts (Object Slicing!).","Pure Virtual Function (`virtual double area() const = 0;`) makes a class **Abstract**: you CANNOT instantiate it directly (`Shape s;` fails), though you CAN create `Shape*` pointers/references and even write an optional out-of-class default body.","Golden Rule of Polymorphic Inheritance: if a class has ANY `virtual` function, ALWAYS give it a `virtual ~Base() {}` destructor—otherwise `delete basePtr;` skips `~Derived()` and leaks memory!","Crucial rules: `virtual` functions CANNOT be `static` (no `this` / `vptr`) and CANNOT be constructors (an object has no vtable until construction begins). `override` catches accidental signature mismatches at compile time."],conceptSteps:[{title:"Early vs Late Binding & The `virtual` / `override` Mechanics",analogy:'Imagine putting a "Vehicle" sticker on a Ferrari. Without `virtual`, the valet only reads the sticker ("Vehicle") and drives it at 20 mph (Early Binding). With `virtual`, the valet looks under the hood (`vptr -> vtable`), discovers it is actually a Ferrari (`Dog`), and drives it as a Ferrari (Late Binding)!',explanation:"In Classic C++, mark the Base method `virtual`. Derived classes override it with the EXACT same signature (`virtual` is inherited automatically, and adding `override` asks the compiler to double-check your signature spelling so you don't accidentally overload instead of override).",snippet:`class Animal {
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
// delete p;          // Runs ~Dog() then ~Animal() cleanly!`,symbolBreakdown:[{symbol:"virtual void speak()",meaning:"Enables Late/Dynamic Binding through Base* pointers and Base& references."},{symbol:"override",meaning:"Compile-time safety check verifying this method truly matches a virtual Base method."},{symbol:"virtual ~Animal() {}",meaning:"Ensures delete basePtr; runs Derived destructor first instead of leaking Derived resources."}],rememberHook:"Pointer type controls NON-virtual calls (Early). Real object type controls VIRTUAL calls (Late). No Base*/Base& or no virtual = NO dynamic dispatch!"},{title:"Pure Virtual Functions, Abstract Classes & Object Slicing",analogy:'Can you draw a generic "Shape" on paper without knowing whether it is a Circle or Square? No! `Shape` is an **Abstract Class** because `virtual double area() = 0;` says: "Every real subclass MUST define `area()` before you are allowed to instantiate it." An Abstract Class with ONLY pure virtual methods and no data acts as an **Interface**.',explanation:"Watch out for two common exam facts: (1) Even though an Abstract Class cannot be created directly (`Shape s;` errors), you CAN declare `Shape* ptr;` and store `new Circle()` in it, AND a pure virtual function CAN optionally have an out-of-class body (`void Shape::draw() { ... }`) called explicitly via `Shape::draw()`. (2) Never pass polymorphic objects by value (`void print(Shape s)`)—that slices off `Circle`!",snippet:`class Shape {                           // Abstract Base Class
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
// Shape* p = new Rect(3, 4);  // OK! Dynamic polymorphism via Base*`,symbolBreakdown:[{symbol:"= 0;",meaning:"Pure specifier marking a method abstract; subclass MUST override or remain abstract itself."},{symbol:"Shape* / Shape&",meaning:"Valid pointer/reference to an abstract base; avoids Object Slicing."},{symbol:"Virtual Destructor",meaning:"Essential in every abstract interface so heap objects delete completely."}],rememberHook:"One `= 0` makes a class Abstract (cannot construct directly, pointers OK). Zero `= 0` overrides left = Concrete class!"},{title:"Under the Hood: `vptr`, `vtable`, and Why No `virtual static` or `virtual Ctor`",analogy:"Every object of a polymorphic class carries one invisible secret pointer (`vptr`, 4 or 8 bytes) pointing to its class's shared dispatch menu (`vtable`). That explains BOTH exam rules effortlessly: (1) Why can't `static` be `virtual`? Because `static` has no object (`this`), so it has no `vptr` menu! (2) Why can't a Constructor be `virtual`? Because the constructor is what WRITES the `vptr` in the first place!",explanation:"Also note what happens if you call a `virtual` function INSIDE a constructor or destructor: while `Base()` is running, `Derived` hasn't been built yet, so `vptr` temporarily points to `Base`'s vtable and calls `Base`'s version, NOT `Derived`'s!",snippet:`class Base {
public:
    // virtual static void f();   // ERROR: static has no 'this' or vptr!
    // virtual Base() {}          // ERROR: vptr is set UP by the ctor!
    virtual ~Base() {}            // OK & REQUIRED for safe delete p!
};`,symbolBreakdown:[{symbol:"vptr",meaning:"Hidden per-object pointer added whenever a class has at least 1 virtual method (increases sizeof)."},{symbol:"vtable",meaning:"Static array of function pointers generated once per class containing virtual methods."}],rememberHook:"No `virtual static` (no `this`). No `virtual ctor` (vptr not built yet). YES `virtual ~dtor` (destroy bottom-up safely!)."}],memoryHooks:[{question:"Why does `delete basePtr;` cause Undefined Behavior / memory leak if `~Base()` is NOT `virtual`?",answer:"Without `virtual`, `delete basePtr` uses early binding on the `Base*` type and ONLY executes `~Base()`, skipping `~Derived()` completely!"},{question:"Can an Abstract Class have a constructor and non-virtual concrete methods?",answer:"Yes! Derived constructors call the abstract Base constructor to initialize Base fields, and concrete helper methods work normally."},{question:"What happens to `sizeof(Obj)` the moment you add a single `virtual` function to an otherwise empty class?",answer:"Its size grows (typically from 1 byte to 4 or 8 bytes) because the object must store the hidden `vptr` pointing to its `vtable`."},{question:"Can a Pure Virtual function (`= 0`) ever have a body in C++?",answer:"Yes, outside the class (`void Base::f() { ... }`), though the class STILL remains abstract and Derived classes must still override it (calling `Base::f()` explicitly if they want)."}],predictBeforeRun:{prompt:"Notice `greet()` is NON-virtual while `area()` IS `virtual`. What does `p->greet()` + `p->area()` print?",brokenCode:`#include <iostream>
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
void boot(Plugin& p) { p.run(); }`,bugTag:"object-lifetime"},feynman:{question:"Explain how `vptr` and `vtable` achieve Late Binding when calling `basePtr->draw()`, why a virtual destructor is mandatory in polymorphic bases, and why `virtual` cannot decorate `static` methods or constructors.",rubricKeywords:["vtable","vptr","destructor","constructor"],sampleChecklist:["Explained `vptr` (per-object pointer) -> `vtable` (per-class function table) resolving the true dynamic type at runtime.","Explained that without `virtual ~Base()`, `delete basePtr` only runs `~Base()` and skips `~Derived()`.","Explained why `static` (no `this`/`vptr`) and constructors (`vptr` not initialized yet) cannot be `virtual`."]},drawers:{oaPatterns:['Favorite exam question: "Can an abstract class be instantiated? Can we have a pointer/reference to it?" -> No object (`Shape s;`), YES pointer/reference (`Shape* p;`).',"If a Derived class does NOT override ALL pure virtual functions of its Base, the Derived class ALSO becomes abstract!"],underTheHood:["Every `virtual` call costs one pointer load (`obj->vptr`), one indexed table lookup (`vptr[slot]`), and an indirect call—tiny (~1–2 ns), so use `virtual` whenever runtime polymorphism is needed.","Calling a virtual method inside a constructor calls the current class's version, NOT any subclass override, because the subclass hasn't been constructed yet!"]}}],a=[{id:"ch-13",chapterNumber:13,trackId:4,title:"Generic Programming: Function & Class Templates",subtitle:"Templates: template <class T>, Multiple Type Params, Static Instantiation & Template Specialization",mentalModel:"Think of a C++ template as a rubber stamp / cookie cutter for code: instead of writing `maxInt()`, `maxFloat()`, and `maxString()` by hand, you write ONE blueprint `template <class T> T myMax(T a, T b)` and whenever you call `myMax(3, 7)` or `myMax(2.5, 9.1)`, the compiler stamps out a separate type-checked C++ function for that exact type automatically!",keyTakeaways:["`template <class T>` and `template <typename T>` mean the EXACT same thing when declaring template type parameters (`T` is a placeholder filled at compile time).","Templates support multiple parameters (`template <class T1, class T2>`) and non-type arguments (`template <class T, int SIZE>`), letting you build type-safe fixed containers like `Stack<int, 100>`.","Instantiation Trap: Each distinct type gets its OWN compiled copy! That means `Box<int>::count` and `Box<double>::count` are TWO SEPARATE `static` variables!","Non-template overload beats template: if you provide BOTH `void print(int x)` and `template <class T> void print(T x)`, calling `print(5)` picks the exact `int` function; calling `print<int>(5)` forces the template.","Unlike normal `.cpp`/`.h` functions, template definitions belong in headers because the compiler must see the full template body at every call site to stamp out code."],conceptSteps:[{title:"Function Templates (`template <class T>`) & Multiple Parameters",analogy:'Writing `swapInt(int&, int&)`, `swapDouble(double&, double&)`, and `swapChar(char&, char&)` violates DRY ("Don\'t Repeat Yourself"). A Function Template lets you write ONE `mySwap(T& a, T& b)` where the compiler substitutes `T` wherever you use it.',explanation:"You can declare one placeholder `<class T>` or multiple placeholders `<class T1, class T2>`. The compiler deduces `T` automatically from arguments (`myMax(3, 8)` -> `int`), OR you can pass `<double>` explicitly (`myMax<double>(3, 4.5)`) whenever arguments have mixed types so deduction won't fail.",snippet:`#include <iostream>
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
}`,symbolBreakdown:[{symbol:"template <class T>",meaning:"Declares a generic type placeholder T (identical to template <typename T>)."},{symbol:"myMax<double>(3, 7.5)",meaning:"Explicit template specialization at call site when int & double otherwise conflict."},{symbol:"template <class T1, class T2>",meaning:"Allows different types for parameters (e.g., key and value)."}],rememberHook:"Mixed arguments (`int`, `double`) break implicit deduction on a single `T`: write `fn<double>(a, b)` OR use two parameters `<class T1, class T2>`!"},{title:"Class Templates (`Stack<T>`) & Out-of-Class Method Definitions",analogy:"A lunchbox factory can mold identical lunchboxes for `int` scores, `double` prices, or `string` names just by swapping the label on the blueprint: `Stack<int>` vs `Stack<string>`.",explanation:"Inside `template <class T> class Stack`, every method can use `T`. Notice two Classic C++ syntax rules: (1) If you define a class-template method OUTSIDE the class body, you MUST repeat `template <class T>` and write `Stack<T>::push(...)`. (2) Template classes ALWAYS require `<Type>` when declaring objects (`Stack<int> s;`, NOT `Stack s;`).",snippet:`template <class T, int CAP = 50>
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
}`,symbolBreakdown:[{symbol:"template <class T, int CAP = 50>",meaning:"Mixes a type parameter T with a compile-time integer constant CAP (default 50)."},{symbol:"Stack<int> s;",meaning:"Explicitly instantiates the Stack class template for int."},{symbol:"Stack<T, CAP>::push",meaning:"Required scope qualification when writing a template method outside its class."}],rememberHook:"Every Class Template method defined outside needs TWO tags: `template <class T>` above AND `ClassName<T>::` on the name!"},{title:"Separate `static` Members per Type & Overload Priority",analogy:"When `Counter<T>` is stamped for `int` and again for `double`, the compiler generates TWO completely distinct C++ classes (`Counter_int` and `Counter_double`). Therefore `Counter<int>::hits` and `Counter<double>::hits` have SEPARATE memory addresses!",explanation:"This is a top exam & interview MCQ! Also remember overload resolution between templates and regular functions: if an exact non-template overload (`void f(int)`) exists, C++ prefers the normal function over `template <class T> void f(T)`. And if you need custom logic for one special type (e.g., `const char*`), write an explicit specialization: `template <> void show<const char*>(const char* s)`.",snippet:`template <class T>
class Tracker {
public:
    static int created;
    Tracker() { created++; }
};
template <class T>
int Tracker<T>::created = 0;

// Tracker<int> a, b;   -> Tracker<int>::created == 2
// Tracker<double> c;   -> Tracker<double>::created == 1 (SEPARATE static var!)`,symbolBreakdown:[{symbol:"Tracker<int>::created",meaning:"Each instantiated type T allocates its own independent static variable."},{symbol:"template <>",meaning:"Explicit template specialization overriding behavior for one specific concrete type."}],rememberHook:"One blueprint -> N separate generated classes (`int` != `double`), so N separate `static` variables!"}],memoryHooks:[{question:"Is there any difference between `template <class T>` and `template <typename T>` here?",answer:"No! For template type parameters, `class` and `typename` are 100% interchangeable."},{question:"If `Box<int>` runs 3 times and `Box<float>` runs 2 times, what are `Box<int>::count` and `Box<float>::count`?",answer:"3 and 2! Each template specialization (`Box<int>` vs `Box<float>`) gets its own separate `static` variable."},{question:"Why does `myMax(3, 4.5)` fail to compile if `template <class T> T myMax(T a, T b)` takes a single `T`?",answer:"Because parameter 1 deduces `T = int` and parameter 2 deduces `T = double`—conflicting deductions! Call `myMax<double>(3, 4.5)` or use two type parameters `<class T1, class T2>`."},{question:"When both `void show(int)` and `template <class T> void show(T)` exist, which runs for `show(42)`?",answer:"The exact non-template function `void show(int)` wins unless you force `show<int>(42)`."}],predictBeforeRun:{prompt:"Trace `Box<int>` and `Box<char>` sharing a template `static int hits` variable. What does `main()` print?",brokenCode:`#include <iostream>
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
// and call: addSame<double>(3, 4.5);`,bugTag:"linker-syntax"},feynman:{question:"Explain how C++ compiles a Function/Class Template when called with two different types (`int` and `double`), including what happens to any `static` variables inside a class template.",rubricKeywords:["compile time","instantiate","separate","static"],sampleChecklist:["Explained that templates are compile-time blueprints—the compiler stamps out concrete versions only for the types actually used.","Explained that `Box<int>` and `Box<double>` produce distinct generated classes.","Stated that each instantiated class gets its own independent copy of any `static` data member."]},drawers:{oaPatterns:["Classic template quiz: why does `template <class T> T max(T, T)` fail on `max(5, 3.2)`? Because C++ template deduction does NOT perform implicit conversions—you must write `max<double>(5, 3.2)` or use two type parameters.","Class template syntax check: `Stack s;` without `<int>` fails in Classic C++!"],underTheHood:["Template instantiation happens during compilation before linking. If you instantiate `Stack<int>` in 5 `.cpp` files, the linker merges identical weak template symbols cleanly.","Watch out for code bloat: instantiating a huge class template for 20 different types generates 20 copies of its compiled methods in the binary."]}},{id:"ch-14",chapterNumber:14,trackId:4,title:"Exception Handling, File Streams (<fstream>) & Architectural UML",subtitle:"Exceptions & File I/O: try/throw/catch, Standard <exception>, Streams, Random Seek & Package/Component/Deployment UML",mentalModel:"Exceptions separate normal logic from disaster recovery: when a deep helper hits an impossible error (`throw`), execution cleanly unwinds the stack—running destructors automatically (C++ RAII, so you don't even need Java's `finally`!)—until it lands in the matching `catch` net. Streams treat keyboard, screen, and disk files identically as byte pipes (`cin`/`cout`/`ifstream`/`ofstream`), and Package/Component/Deployment UML diagrams map folders, binaries, and physical servers.",keyTakeaways:["Exception syntax: `try { ... throw err; } catch (const DerivedEx& e) { ... } catch (...) { ... }`. Always put SPECIFIC `catch` handlers BEFORE general/base handlers and ALWAYS put `catch(...)` LAST.","Re-throwing & C++ vs Java: inside a `catch`, write bare `throw;` (NOT `throw e;`, which slices subclasses!) to forward the exact original exception upward. Standard C++ uses **RAII destructors** instead of Java `throws` clauses or `finally` blocks (`try`/`catch` is pure C++).","Standard `<exception>` hierarchy: `std::exception` -> `bad_alloc`, `logic_error` (`out_of_range`, `invalid_argument`), `runtime_error`. Custom exceptions inherit `public exception` and override `const char* what() const throw() { ... }` (or `noexcept` in C++11+).","File Streams (`<fstream>`, runnable C++ header vs old Turbo `<fstream.h>`): `ofstream` writes (`ios::out`), `ifstream` reads (`ios::in`), `fstream` does both. Modes: `ios::app` (append), `ios::ate` (start at end, seekable), `ios::binary` (raw bytes via `write`/`read`), `ios::trunc` (wipe).","Random access cursors: `seekg` / `tellg` move/read the **get** (input) cursor; `seekp` / `tellp` move/read the **put** (output) cursor, using offsets from `ios::beg`, `ios::cur`, or `ios::end`. Check `eof()`, `fail()`, `bad()`, `good()`, and reset flags with `clear()`.","Architectural UML (Unit 4): **Package Diagram** groups classes into namespaces/folders (`<<import>>` public merge vs `<<access>>` private); **Component Diagram** shows deployable modules with lollipop (provided) & socket (required) interfaces; **Deployment Diagram** draws 3D Node cubes for hardware/servers hosting Artifacts."],conceptSteps:[{title:"`try / throw / catch`, Stack Unwinding & Custom `<exception>`",analogy:"Imagine juggling balls on the 3rd floor (`helper()`): if one ball catches fire, you `throw` it straight into the safety net waiting on the 1st floor (`catch` in `main()`), and every staircase door (`}` destructors) slams shut cleanly along the way (Stack Unwinding)! Put small targeted nets ABOVE the giant catch-all net `catch (...)`, or the catch-all steals everything.",explanation:"Classic C++ handles Synchronous errors (divide-by-zero checks, out-of-range indices, `bad_alloc`). Avoid `catch (BaseEx e)` by value (causes object slicing!)—always catch by `const` reference (`catch (const exception& e)`). To rethrow without losing the real derived exception, write `throw;`. Note: Java uses `throws` or `finally`—in standard C++, `finally` is replaced cleanly by RAII destructors that run automatically when scope unwinds!",snippet:`#include <iostream>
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
}`,symbolBreakdown:[{symbol:"try { ... }",meaning:"Protected block where thrown exceptions can jump directly to matching catch blocks."},{symbol:"catch (const NegAmountEx& e)",meaning:"Catches by const reference to prevent object slicing and avoid extra copies."},{symbol:"catch (...)",meaning:"Wildcard catch-all handler; MUST appear as the final catch block or it shadows later catches."},{symbol:"throw;",meaning:"Inside a catch block, rethrows the exact active exception preserving its true type."}],rememberHook:"Catch SPECIFIC first, BASE next, `catch(...)` LAST. Always catch exceptions by `const&`, and never worry about `finally` because C++ destructors unwind automatically!"},{title:"File Streams (`<fstream>`), Open Modes & Error State Flags",analogy:"`cin` and `cout` are streams bolted to the keyboard and terminal; `ifstream` and `ofstream` from `<fstream>` are the EXACT SAME pipes plugged into a disk file instead! You even use `<<` and `>>` and `getline()` the exact same way.",explanation:"Check `if (!fin.is_open())` (or `if (!fin)`) right after opening! Know the open flags: `ios::in` (read), `ios::out` (write/truncate by default), `ios::app` (always append at EOF), `ios::ate` (open at end, can still `seekp` backward), `ios::binary` (raw unformatted `read((char*)&obj, sizeof(obj))` and `write(...)`), `ios::trunc` (wipe existing content). Remember the Golden Loop Rule: NEVER write `while (!fin.eof())` before reading—use `while (fin >> val)` so you don't duplicate the last line on EOF!",snippet:`#include <fstream>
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
fin.clear(); // Resets eofbit/failbit before re-seeking!`,symbolBreakdown:[{symbol:"ofstream / ifstream / fstream",meaning:"Output (write), Input (read), and Bidirectional file streams in <fstream>."},{symbol:"ios::app vs ios::ate",meaning:"app forces EVERY write to the end; ate only positions initially at end (allows seeking back)."},{symbol:"while (fin >> x)",meaning:"Safe read loop checking stream state AFTER attempting extraction (never !fin.eof() alone)."},{symbol:"fin.clear()",meaning:"Clears eofbit/failbit flags so an already-open stream can seekg() and read again."}],rememberHook:"Use `while (fin >> x)`—NEVER `while (!fin.eof())` (`eof()` only flips AFTER a failed read past the end!)."},{title:"Random File Access (`seekg`/`seekp`, `tellg`/`tellp`) & Binary Records",analogy:"Text streams read sequentially like a cassette tape. Binary random-access streams work like a vinyl record needle: `tellg()` tells you which byte groove the read needle is on, and `seekg(offset, origin)` lifts and drops the needle directly at the byte you want!",explanation:"Remember `g` = **get** (input/reading: `seekg`, `tellg`) and `p` = **put** (output/writing: `seekp`, `tellp`). Three base anchors: `ios::beg` (start of file, default), `ios::cur` (current cursor), `ios::end` (end of file). To measure total file size in bytes: `fin.seekg(0, ios::end); long bytes = fin.tellg();`. Remember: if you read until EOF first, call `fin.clear()` BEFORE calling `fin.seekg(0, ios::beg)`!",snippet:`// Binary random-access example:
fstream bio("data.bin", ios::out | ios::in | ios::binary | ios::trunc);
int nums[3] = {10, 20, 30};
bio.write((char*)nums, sizeof(nums));

bio.seekg(1 * sizeof(int), ios::beg); // Jump directly to index 1!
int mid = 0;
bio.read((char*)&mid, sizeof(mid));   // mid == 20!`,symbolBreakdown:[{symbol:"seekg / tellg",meaning:"Move or query the GET (read) pointer inside an input stream."},{symbol:"seekp / tellp",meaning:"Move or query the PUT (write) pointer inside an output stream."},{symbol:"ios::beg / cur / end",meaning:"Reference anchor for positive/negative byte offsets (beginning, current, end)."}],rememberHook:"`g` = Get (Read cursor). `p` = Put (Write cursor). Always `clear()` EOF flags before rewinding with `seekg(0, ios::beg)`!"},{title:"UML Package, Component & Deployment Diagrams (Unit 4)",analogy:"When an app grows to 500 classes, Class Diagrams become unreadable spaghetti. **Package Diagrams** put classes into labeled folders (`GUI`, `Database`) linked by `<<import>>` or `<<access>>`. **Component Diagrams** show plug-and-play executable modules plugging balls into sockets (interfaces). **Deployment Diagrams** draw 3D physical cubes (`WebServer`, `CloudDB`) showing which computer hardware runs which component!",explanation:"Exam quick checks for Unit 4 UML: (1) Package visibility `+` public, `-` private; `<<import>>` pulls contents into target public namespace whereas `<<access>>` keeps them private. (2) Component notation uses a tabbed rectangle or `<<component>>` icon, with a **lollipop** circle (`O-`) for a *provided* interface and a **half-moon socket** (`C-`) for a *required* interface. (3) Deployment Diagram connects 3D **Nodes** (Device hardware vs Execution Environment like JVM/Docker) via communication path lines containing deployed **Artifacts** (`app.exe`, `lib.dll`).",snippet:`// Unit 4 Architectural UML Summary:
//   - Package Diagram   : Folders organizing logical namespaces (<<import>> vs <<access>>)
//   - Component Diagram : Logical modular blocks + Lollipop (Provided) / Socket (Required)
//   - Deployment Diagram: Physical 3D Node cubes (Servers/Devices) + deployed Artifacts`,symbolBreakdown:[{symbol:"<<import>> vs <<access>>",meaning:"Package dependency: public import (transitive) vs private access (non-transitive)."},{symbol:"Lollipop O- vs Socket C-",meaning:"Component Diagram: Provided interface (ball) matches Required interface (socket)."},{symbol:"3D Node Cube",meaning:"Deployment Diagram physical hardware or execution runtime hosting software artifacts."}],rememberHook:"Package = Folders (Logical code). Component = Plug-in Modules (Ball & Socket). Deployment = 3D Hardware Cubes (Where binaries run!)."}],memoryHooks:[{question:"Why does C++ NOT need a `finally` keyword like Java?",answer:"Because C++ uses RAII—when an exception unwinds the stack, destructors (`~FileGuard()`, `~vector()`) run automatically and deterministically for every stack object!"},{question:"What bug happens if you place `catch (...)` BEFORE `catch (const out_of_range& e)`?",answer:"Compiler error (or unreachable warning): `catch (...)` swallows EVERY exception, so specific handlers beneath it can never run."},{question:"What is the difference between `fin.seekg(-4, ios::end)` and `fin.seekp(0, ios::beg)`?",answer:"`seekg` moves the GET (read) pointer 4 bytes before the end of the file; `seekp` moves the PUT (write) pointer back to byte 0."},{question:"Why is `while (!fin.eof()) { fin >> x; cout << x; }` a classic bug?",answer:"`eof()` only becomes true AFTER a read tries to go past the end—so on the last token, `eof()` is still false, the next `fin >> x` fails, and the loop prints the old `x` twice!"}],predictBeforeRun:{prompt:"Trace what this exception + `try/catch` block prints when `check(-5)` executes:",brokenCode:`#include <iostream>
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
}`,bugTag:"object-lifetime"},feynman:{question:"Explain why `catch (...)` must go last, why `while (fin >> x)` beats `while (!fin.eof())`, and how Package, Component, and Deployment UML diagrams differ.",rubricKeywords:["catch","eof","component","deployment"],sampleChecklist:["Explained that `catch (...)` intercepts every exception so any catch after it is unreachable.","Explained that `eof()` is only set AFTER a failed read, so `while (!fin.eof())` processes the final item twice.","Contrasted Package (logical namespaces), Component (modular interfaces with ball/socket), and Deployment (physical 3D hardware nodes)."]},drawers:{oaPatterns:["If your program `throw`s an exception with NO matching `catch`, `std::terminate()` is called and the program aborts immediately.","Exam favorite on `<fstream>` inheritance: `ios` is a **virtual base class** of both `istream` and `ostream` so `iostream` (Diamond!) carries only ONE stream buffer state."],underTheHood:["Modern zero-cost C++ exceptions have ZERO runtime speed overhead along the non-throwing fast path—tables outside hot code map instruction addresses to `catch` handlers.","`ios::binary` prevents OS newline translation (`\\n` <-> `\\r\\n`), which otherwise corrupts byte offsets passed to `seekg()` and raw structs written via `write()`."]}},{id:"ch-15",chapterNumber:15,trackId:4,title:"Classic STL: Containers, Iterators, Algorithms & Functors",subtitle:"STL: Sequence/Associative/Adaptor Containers, Iterators, <algorithm>/<numeric> & Functors",mentalModel:"Think of the Standard Template Library (STL) as a factory made of 4 snap-together Lego parts: **Containers** are storage crates (`vector`, `list`, `deque`, `set`, `map`, `stack`), **Iterators** are smart pointers walking `[begin(), end())`, **Algorithms** are robotic arms (`sort`, `find`, `count`, `accumulate`, `transform`) that work on ANY crate using iterators, and **Functors** are customizable function objects (`struct` with `operator()`) that configure those robots.",keyTakeaways:["4 Pillars of STL: (1) **Containers** (data structures), (2) **Iterators** (universal `[begin(), end())` glue), (3) **Algorithms** (`<algorithm>`, `<numeric>`), (4) **Functors** (`operator()` objects + `<functional>`).","Sequence Containers: `vector` (contiguous dynamic array, fast $O(1)$ random access + `push_back`), `deque` (fast front & back push/pop), `list` (doubly-linked list, $O(1)$ mid insert/erase, NO `[]`, has `.sort()`), `forward_list` (singly-linked), `array<T,N>` (fixed size).","Associative Containers (self-balancing Red-Black Trees, ALWAYS sorted!): `set` (unique keys), `multiset` (duplicate keys allowed), `map<K,V>` (unique sorted key-value pairs), `multimap` (duplicate keys). Adaptors (`stack` LIFO, `queue` FIFO, `priority_queue` max-heap) wrap another container and expose NO iterators!","Iterators: `begin()` points to first element, `end()` points ONE PAST the last (never dereference `end()`!). Helpers: `rbegin()/rend()` (reverse), `advance(it, n)`, `next(it, n)`, `prev(it, n)`, `inserter(cont, pos)`.","Core Algorithms & Functors: `sort(b, e)`, `reverse(b, e)`, `find(b, e, v)`, `count(b, e, v)`, `*max_element(b, e)`, `*min_element(b, e)`, `accumulate(b, e, init)` (in `<numeric>`!), `merge(...)`, `transform(...)`, plus Functors like `greater<int>()` or custom `struct` with `operator()`."],conceptSteps:[{title:"Sequence Containers (`vector`, `deque`, `list`) & Container Adaptors",analogy:"Pick the crate that fits the job: `vector` is a row of numbered lockers (instant `v[5]`, fast `push_back`, slow front-insert). `deque` is a train open at BOTH ends (`push_front` AND `push_back`). `list` is a paperchain where snipping/adding in the middle is instant ($O(1)$) using an iterator, though you can't jump straight to `l[5]`. `stack` (plates: LIFO) and `queue` (ticket line: FIFO) hide iterators completely so you obey strict order!",explanation:"Watch out for iterator invalidation on `vector`: when `v.push_back()` exceeds `capacity()`, `vector` allocates a bigger block and moves elements, invalidating old pointers/iterators! Also remember `stack`, `queue`, and `priority_queue` are **Adaptors** built on top of `deque` or `vector`—you interact strictly through `push`, `pop`, `top`/`front`, `empty`, and `size`.",snippet:`#include <vector>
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
st.push(99); int topVal = st.top(); st.pop();`,symbolBreakdown:[{symbol:"vector<T>",meaning:"Contiguous dynamic array; O(1) v[i], fast push_back, supports random-access iterators."},{symbol:"deque<T>",meaning:"Double-ended queue; O(1) push_front AND push_back, plus v[i] access."},{symbol:"list<T>",meaning:"Doubly-linked list; O(1) insert/erase anywhere via iterator, NO v[i], uses lst.sort()."},{symbol:"stack<T> / queue<T>",meaning:"Container adaptors restricting access to LIFO/FIFO; st.pop() returns void!"}],rememberHook:"`std::sort(lst.begin(), lst.end())` FAILS on `list` because `list` lacks random-access iterators—call `lst.sort()`! And `stack::pop()` returns `void` (read `top()` FIRST!)."},{title:"Associative Containers (`set`, `multiset`, `map`, `multimap`)",analogy:"A `set` is a self-alphabetizing guest list that quietly ignores duplicates (`insert(5)` twice keeps one `5`). A `map<string, int>` is a sorted phonebook (`name -> number`) where `freq[word]++` automatically inserts `0` on first sight and increments it!",explanation:"Classic associative containers (`set`, `multiset`, `map`, `multimap`) keep keys AUTOMATICALLY SORTED in ascending order using a Red-Black Tree ($O(\\log n)$ insert/find/erase). Beware two classic traps: (1) `m[key]` inserts a default entry if `key` doesn't exist yet—use `m.find(key) != m.end()` to check safely without mutating the map! (2) `multimap` allows duplicate keys so it does NOT support `mm[key]`—use `mm.insert(make_pair(k, v))`.",snippet:`#include <set>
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
}`,symbolBreakdown:[{symbol:"set<T> / multiset<T>",meaning:"Sorted collection of keys (set = unique only; multiset = duplicates allowed)."},{symbol:"map<K, V> / multimap<K, V>",meaning:"Sorted key->value pairs (pair.first = key, pair.second = value)."},{symbol:"m.find(k) != m.end()",meaning:"Safe O(log n) lookup returning an iterator without inserting missing keys."}],rememberHook:"`map[k]` CREATES a key if missing (`0`)! Use `map.find(k)` when only peeking. `set` and `map` ALWAYS stay sorted!"},{title:"Iterators (`begin`/`end`, `advance`, `next`, `inserter`)",analogy:"An iterator is a universal bookmark finger pointing into ANY container. `begin()` points to item #0; `end()` points to an invisible wall ONE STEP PAST the last item (`[begin, end)` half-open range), which is why `it != c.end()` stops right after the final real element!",explanation:"Algorithms don't know whether you gave them a `vector`, `deque`, or `set`—they ONLY talk through `[first, last)` iterators. Use `<iterator>` helpers `advance(it, n)` (moves `it` in place), `next(it, n)` / `prev(it, n)` (returns shifted iterator), `rbegin()`/`rend()` (walk backward), and `inserter(dest, pos)` (automatically grows `dest` during `copy` or `merge` instead of writing out-of-bounds!).",snippet:`vector<int> v; v.push_back(10); v.push_back(20); v.push_back(30);

for (vector<int>::iterator it = v.begin(); it != v.end(); ++it) {
    cout << *it << " "; // 10 20 30 (*it dereferences iterator)
}

vector<int>::iterator second = next(v.begin(), 1); // Points to 20
// Reverse walk: v.rbegin() -> 30, 20, 10 -> v.rend()`,symbolBreakdown:[{symbol:"v.begin() / v.end()",meaning:"Half-open range [begin, end): NEVER dereference *v.end()!"},{symbol:"v.rbegin() / v.rend()",meaning:"Reverse iterators: ++rit walks backward from last element to first."},{symbol:"advance(it, n) / next(it, n)",meaning:"Shifts any iterator safely; next returns a new iterator without mutating it."}],rememberHook:"`[begin(), end())` is HALF-OPEN: `begin()` is the first element, `end()` is the SENTINEL AFTER the last (never `*end()`!)."},{title:"STL Algorithms (`<algorithm>`, `<numeric>`) & Functors (`operator()`)",analogy:"An STL **Functor** (Function Object) is simply a tiny `struct` that overloads `operator()`, turning an object into something you can call like a function (`Multiplier times2(2); times2(5) -> 10`)! Even better: unlike plain function pointers, a functor can carry state inside fields (`int factor`) and the compiler can `inline` it effortlessly inside `transform` or `sort`!",explanation:"Essential `<algorithm>` & `<numeric>` tools from Unit 5:\n- `sort(b, e)` (or `sort(b, e, greater<int>())` for descending!)\n- `reverse(b, e)`\n- `*max_element(b, e)` / `*min_element(b, e)` (don't forget `*`—they return iterators!)\n- `count(b, e, val)` / `count_if(b, e, pred)`\n- `find(b, e, val)` / `find_if(b, e, pred)` (returns `end()` if not found)\n- `accumulate(b, e, 0)` (lives in `<numeric>`—remember matching `0LL` for 64-bit sums!)\n- `merge(b1, e1, b2, e2, back_inserter(out))` and `transform(b, e, out, functor)`.",snippet:`#include <algorithm>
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
// transform(v.begin(), v.end(), v.begin(), AddOffset(10));`,symbolBreakdown:[{symbol:"operator()(int x)",meaning:"Makes any struct/class callable as a Functor (f(x)) while holding state."},{symbol:"greater<int>()",meaning:"Standard binary functor from <functional> sorting descending."},{symbol:"*max_element(b, e)",meaning:"Returns an iterator to max element—dereference with * to read the value."},{symbol:"accumulate(b, e, init)",meaning:"In <numeric>; sums elements starting from init (type of init sets return type!)."}],rememberHook:"`sort`, `find`, `count`, `max_element` -> `<algorithm>`. `accumulate` -> `<numeric>`. `greater<T>()` -> `<functional>`. Functor = struct with `operator()`!"}],memoryHooks:[{question:"Why does `std::sort(myList.begin(), myList.end())` fail to compile for `std::list<int>`?",answer:"`std::sort` requires Random-Access Iterators (`it + n`), which `vector`/`deque` have, whereas `list` only has Bidirectional Iterators. Use `myList.sort()` instead!"},{question:"Which header does `accumulate()` live in, and why does `accumulate(v.begin(), v.end(), 0)` overflow on large numbers?",answer:"It lives in `<numeric>` (not `<algorithm>`). Passing `0` (an `int`) forces `int` addition; pass `0LL` when summing big integers!"},{question:"Why does `*max_element(v.begin(), v.end())` need the asterisk `*`?",answer:"Because `max_element` returns an **iterator** pointing to the maximum item (or `end()` if empty), not the value directly."},{question:"What turns an ordinary C++ `struct` into an STL Functor, and what advantage does it have over a raw function pointer?",answer:"Overloading `operator()` makes instances callable like functions (`obj(x)`), AND it can store private configuration state (like an offset or threshold) and be easily inlined by the compiler."}],predictBeforeRun:{prompt:"Look carefully at `sort` with `greater<int>()`, `accumulate`, and `map::count` in this STL snippet. What does it print?",brokenCode:`#include <iostream>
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
int m = *max_element(v.begin(), v.end());`,bugTag:"linker-syntax"},feynman:{question:"Explain the 4 pillars of STL (Containers, Iterators, Algorithms, Functors), why `std::sort` fails on `std::list`, and when to choose `vector` vs `deque` vs `set` vs `map`.",rubricKeywords:["container","iterator","algorithm","functor"],sampleChecklist:["Named all 4 components (Containers, Iterators, Algorithms, Functors) and how `[begin, end)` decouples algorithms from containers.","Explained that `std::list` uses bidirectional iterators so `std::sort` fails—you must call `lst.sort()`.","Contrasted `vector` (random access, back push), `deque` (front+back push), `set` (unique sorted keys), and `map` (sorted key-value dictionary)."]},drawers:{oaPatterns:["Classic STL trap: erasing inside a `vector`/`map` loop with `for (it = v.begin(); it != v.end(); ++it) v.erase(it);` causes UB because `erase` invalidates `it`—assign `it = v.erase(it);` instead!","`stack::pop()`, `queue::pop()`, and `priority_queue::pop()` all return `void`—always read `.top()` or `.front()` BEFORE calling `.pop()`."],underTheHood:["Iterators are zero-overhead abstractions: `vector<int>::iterator` optimizes straight down to raw pointer arithmetic in `-O2` assembly!","Standard `set` and `map` nodes are heap-allocated Red-Black Tree nodes, guaranteeing $O(\\log n)$ worst-case lookup and preserving iterators across unrelated inserts."]}}],s=[{id:"ch-16",chapterNumber:16,trackId:5,title:"Complexity, Dynamic Structs & Linked Lists",subtitle:"ADT, Big-O/Omega/Theta, Search/Sort, Self-Referential Structs & Circular/Sparse Lists",mentalModel:"Think of an array like lockers bolted to a wall (instant jump to locker #i, slow to insert in the middle), while a Linked List is a treasure-hunt chain of clues on sticky notes anywhere in heap memory: each clue holds data plus the next address pointer.",keyTakeaways:["ADT = Type + Function Names + Behaviour (hides implementation: Array vs Linked List behind the same List interface).","Asymptotic bounds: O(g) = worst-case upper ceiling, Omega(g) = best-case lower floor, Theta(g) = tight exact growth; Insertion Sort is O(n) best vs O(n^2) worst.","Self-referential struct: struct Node { int data; Node* next; }; allocated dynamically with new and freed with delete (C: malloc/free).","Singly Linked List gives O(1) front insert; Doubly Linked List adds prev for O(1) two-way unlink; Circular Linked List sets last->next = head (traverse with do..while).","Core Unit 2 List Applications: Sparse Matrix (Triplet [r,c,v] + Fast Transpose), Polynomial Addition (coeff, exp), and Josephus Elimination Circle."],conceptSteps:[{title:"1. ADT & Asymptotic Complexity (O, Omega, Theta)",analogy:"An ADT is a car dashboard (steering, brake, gas) — you know WHAT each control does without caring whether the engine is petrol or electric.",explanation:"Space complexity follows S(P) = C + S_P(I): fixed instruction/variable space C plus instance-dependent space S_P(I) (like recursion stack or dynamic arrays). Time complexity counts dominant primitive steps (Count Variable / Table Method: s/e * frequency), ignoring low-order terms and constants: O(g(n)) gives upper bound <= c*g(n), Omega(g(n)) gives lower bound >= c*g(n), and Theta(g(n)) sandwiches f(n) from both sides. All three are transitive, reflexive, and satisfy the transpose rule (f = O(g) iff g = Omega(f)).",snippet:`// Linear Search: O(n) unsorted  |  Binary Search: O(log n) sorted
int binarySearch(const int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,symbolBreakdown:[{symbol:"O(g(n))",meaning:"Big-O: asymptotic UPPER bound (worst-case growth ceiling)"},{symbol:"Omega(g(n))",meaning:"Big-Omega: asymptotic LOWER bound (best-case floor)"},{symbol:"Theta(g(n))",meaning:"Big-Theta: tight bound when upper and lower growth match"},{symbol:"low + (high - low) / 2",meaning:"Safe midpoint formula that avoids signed int overflow"}],rememberHook:"Big-O = Overhead ceiling, Omega = Optimistic floor, Theta = Tight squeeze! Binary search cuts the phonebook in half every step -> O(log n)."},{title:"2. Bubble vs Insertion Sort & Self-Referential Structs",analogy:"Insertion Sort sorts playing cards in your hand one by one — if the deck is already sorted, each card needs just 1 quick check (O(n) best case!).",explanation:"Bubble Sort swaps adjacent pairs and stays O(n^2) unless optimized with a swap flag. Insertion Sort shifts sorted elements right to place arr[i], running in O(n) best-case on sorted input and O(n^2) average/worst. To build dynamic chains that grow without copying whole arrays, DSA uses a self-referential struct whose pointer field stores the memory address of another node of the same struct type.",snippet:`struct Node {
    int data;
    Node* next;   // self-referential pointer to next Node
};

Node* createNode(int val) {
    Node* temp = new Node;  // Classic C malloc: (Node*)malloc(sizeof(Node))
    temp->data = val;
    temp->next = NULL;
    return temp;
}`,symbolBreakdown:[{symbol:"Node* next",meaning:"Pointer to the same struct type (allowed because pointers always have fixed size)"},{symbol:"->",meaning:"Arrow operator: dereferences pointer and accesses member ((*temp).data)"},{symbol:"new Node / delete p",meaning:"Classic C++ heap allocation & deallocation (replaces malloc/calloc/free)"},{symbol:"NULL",meaning:"Sentinel pointer indicating end of chain (0x0)"}],rememberHook:"A struct cannot contain a whole copy of itself (infinite size!), so it holds a POINTER to itself: Node* next."},{title:"3. Singly, Doubly, Circular & Cursor Linked Lists",analogy:"Singly linked = one-way subway line; Doubly linked = two-way avenue with forward & U-turn signs; Circular linked = a roundabout where the last exit loops straight back to Gate 1.",explanation:"In a Singly Linked List (SLL), FindPrevious(x) is needed before deleting x because nodes only point forward. A Doubly Linked List (DLL) stores both prev and next pointers, trading extra memory for O(1) deletion when you already hold the node pointer. A Circular Linked List (CLL) connects tail->next = head (zero NULL links!), so traversal uses do { ... cur = cur->next; } while (cur != head);. If dynamic pointers are unavailable (older Fortran/static pools), a Cursor Linked List simulates nodes inside a fixed array cursorspace[], where slot 0 acts as the freelist header (cursoralloc / cursorfree).",snippet:`struct DNode {
    int data;
    DNode* prev;
    DNode* next;
};

// Unlink middle node p in O(1) when p is neither head nor NULL
void unlinkMiddle(DNode* p) {
    p->prev->next = p->next;
    p->next->prev = p->prev;
    delete p;
}`,symbolBreakdown:[{symbol:"p->prev->next",meaning:"Updates the predecessor node so it skips over p"},{symbol:"do..while (cur != head)",meaning:"Visits head first, then stops cleanly after circling back"},{symbol:"cursorspace[0]",meaning:"Head index of unused slots in an array-based Cursor Linked List"}],rememberHook:"Rule of Order when splicing a node in: wire the NEW node links FIRST, THEN overwrite head/prev->next — otherwise you lose the rest of the chain forever!"},{title:"4. Unit 2 Applications: Sparse Matrix, Polynomials & Josephus",analogy:"Storing a 1000x1000 matrix with 5 non-zero numbers as a full grid is like printing a million-page book for 5 words; a Triplet table stores only those 5 coordinates.",explanation:"Three classic exam applications use Lists: (1) Sparse Matrix Triplet A[0] = {rows, cols, nonzeros}, followed by {row, col, value} rows — Fast Transpose counts terms per column in O(cols + nonzeros) instead of O(cols * nonzeros); (2) Polynomial Addition keeps sorted (coeff, exp) nodes and merges exponents in two-pointer linear time; (3) Josephus Circle puts N people in a Circular Linked List and repeatedly walks M-1 steps and deletes the M-th node until head->next == head.",snippet:`struct Term {
    int row;
    int col;
    int val;
};

// Triplet row 0 holds metadata: {totalRows, totalCols, nonZeroCount}
// Followed by actual non-zero entries sorted in row-major order.`,symbolBreakdown:[{symbol:"Triplet[0]",meaning:"Header record storing matrix dimensions and non-zero element count"},{symbol:"Fast Transpose",meaning:"Precomputes startingPos[col] array to place transposed entries in one pass"},{symbol:"head->next == head",meaning:"Circular list termination condition: exactly 1 survivor remains"}],rememberHook:"Triplet Row 0 = Header Meta; Poly Add = Two-finger Merge on exponents; Josephus = Circular List step M-1, unlink M-th!"}],memoryHooks:[{question:"Why does Binary Search require an Array rather than a Singly Linked List for O(log n)?",answer:"Binary search needs O(1) random access to arr[mid]; jumping to mid in a linked list takes O(n) walking!"},{question:"What happens if you assign head = newNode BEFORE setting newNode->next = head?",answer:"The old list address in head is overwritten, dropping the entire existing list into a permanent memory leak!"},{question:"In a Sparse Matrix Triplet array, what does row index 0 store?",answer:"Header metadata: A[0].row = total rows, A[0].col = total columns, A[0].val = total non-zero elements."}],predictBeforeRun:{prompt:"Trace what happens when inserting `val = 99` at the front of an existing Singly Linked List `head` (currently `10 -> 20 -> NULL`):",brokenCode:`void insertFront(Node*& head, int val) {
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
} while (cur != head);`,bugTag:"dangling-pointer"},feynman:{question:"Explain why Insertion Sort beats Bubble Sort on nearly sorted input, and compare Array List vs Singly Linked List vs Doubly Linked List on access time, insertion, and memory.",rubricKeywords:["O(n)","shift","pointer","prev","random access","O(1)"],sampleChecklist:["State Insertion Sort runs in O(n) best-case when already sorted vs Bubble Sort O(n^2) unless flag-optimized.","Arrays give O(1) index lookup via base + i*size, but O(n) middle insert/delete due to shifting.","Linked lists allow O(1) splice with a pointer, but need O(n) sequential traversal to locate an index and extra pointer storage."]},drawers:{oaPatterns:["Fast/Slow Pointer (Tortoise & Hare) finds the middle of a Singly Linked List or detects a cycle in O(n) time and O(1) space.","Sparse Matrix Fast Transpose builds rowSize[col] and startPos[col] counts so each non-zero jumps directly to its final slot in O(cols + terms).","Polynomial Addition merges two sorted linked lists by comparing expA vs expB just like Merge Sort."],underTheHood:["Every malloc/new block carries hidden heap allocator header metadata (~8-16 bytes) plus pointer alignment, so storing tiny `int`s in a Linked List uses 3-4x more RAM than an int array.","Sequential array scans hit CPU L1 cache prefetching; linked-list pointer chasing scatters across heap pages causing cache misses."]}},{id:"ch-17",chapterNumber:17,trackId:5,title:"Stacks, Queues, Deques & Priority Queues",subtitle:"LIFO Stacks, Tower of Hanoi, Infix-Postfix, Circular Queue, Deque & Priority Queue",mentalModel:"A Stack is a vertical Pringles can (Last In, First Out at top), while a Circular Queue is a rotating luggage carousel where rear wraps back to slot 0 using modulo arithmetic.",keyTakeaways:["Stack (LIFO): push/pop/peek operate strictly at top (O(1)). Underflow if top == -1; Overflow if top == SIZE - 1.","Recursion runs on the CPU Call Stack using Activation Records (params, locals, return address); Tower of Hanoi takes 2^n - 1 moves.","Infix-to-Postfix & Postfix Evaluation both run in O(N) with a stack; remember opnd2 pops FIRST, opnd1 pops SECOND before opnd1 op opnd2.","Linear Queue wastes freed front slots forever; Circular Queue fixes this using (rear + 1) % CAP == front (one guard slot empty or count tracking).","Deque supports insert/delete at both front and rear (Input/Output Restricted); Priority Queue serves highest-priority element first (O(log n) Binary Heap vs O(n) sorted list)."],conceptSteps:[{title:"1. Stack ADT, Call Frames & Tower of Hanoi",analogy:"When function A calls B which calls C, each call drops a sticky-note Activation Record onto the CPU Call Stack so C knows exact local values and which line to return to.",explanation:"A Stack enforces LIFO (Last-In, First-Out): push increments top and stores, pop returns and decrements top, peek reads without popping. In an array stack, empty is top == -1 and full is top == SIZE - 1. In a Linked Stack, push prepends at head (`newNode->next = top; top = newNode`) in O(1). Every recursive function uses the system Call Stack implicitly; Tower of Hanoi(n, src, dest, temp) solves n-1 disks src->temp, moves disk n src->dest, then moves n-1 temp->dest in 2^n - 1 moves.",snippet:`void hanoi(int n, char src, char dest, char temp) {
    if (n == 0) return;
    hanoi(n - 1, src, temp, dest);   // move top n-1 out of the way
    cout << "Move disk " << n << " from " << src << " to " << dest << endl;
    hanoi(n - 1, temp, dest, src);   // stack n-1 onto destination
}`,symbolBreakdown:[{symbol:"top == -1",meaning:"Stack empty condition (underflow guard before pop)"},{symbol:"2^n - 1",meaning:"Exact minimum moves required by Tower of Hanoi for n disks"},{symbol:"Activation Record",meaning:"Stack frame holding return address, arguments, and local variables"}],rememberHook:'Hanoi 3-step chant: "n-1 from S to T, biggest S to D, n-1 from T to D!"'},{title:"2. Balanced Brackets, Infix-to-Postfix & RPN Evaluation",analogy:"Humans write `3 + 4 * 2` (operators in the middle, needing parentheses); calculators love Postfix `3 4 2 * +` because operands meet their operators immediately left-to-right with zero parentheses!",explanation:"Three flagship Unit 3 algorithms all run in O(N) using one stack: (1) Balancing Symbols: push openers `( [ {`, and on closer `) ] }` check top matches before popping. (2) Infix to Postfix: output operands immediately, push `(`, on `)` pop until `(`, and on operator pop any stack operator with >= precedence (except right-associative `^`) before pushing. (3) Postfix Evaluation: push operands, and on operator pop RIGHT operand `opnd2` FIRST, LEFT operand `opnd1` SECOND, compute `opnd1 op opnd2`, and push result.",snippet:`// Postfix evaluation: WATCH THE POP ORDER for '-' and '/'!
int opnd2 = pop();   // top of stack is ALWAYS the RIGHT operand
int opnd1 = pop();   // second item is the LEFT operand
int res = 0;
if (tok == '-') res = opnd1 - opnd2;
else if (tok == '/') res = opnd1 / opnd2;
push(res);`,symbolBreakdown:[{symbol:"opnd2 then opnd1",meaning:'For "8 2 -", 2 was pushed last so 2 pops first -> compute 8 - 2 = 6'},{symbol:"prec(stackTop) >= prec(op)",meaning:"Left-associative operators (+ - * /) pop equal-or-higher precedence first"}],rememberHook:"Top of stack is RIGHTY (`opnd2`)! Swap `opnd1` and `opnd2` on subtraction/division and `8 2 -` turns into `-6`!"},{title:"3. Linear vs Circular Queue & FCFS Scheduling",analogy:"A straight ticket queue moves toward the wall until rear hits the back wall even if 4 front seats just emptied! Bend the queue into a circle (modulo %) and rear safely wraps back to index 0.",explanation:"Queue is FIFO (First-In, First-Out): enqueue at `rear`, dequeue at `front`. In a Circular Queue (Ring Buffer) of size CAP, advancing either index uses `(idx + 1) % CAP`. Using one guard slot (initializing `front = 0, rear = 0`, or `-1` with empty count): full condition is `(rear + 1) % CAP == front`. Operating systems also model FCFS CPU scheduling with a queue: Turnaround Time `TAT = CT - AT` and Waiting Time `WT = TAT - BT`.",snippet:`const int CAP = 5;
int cq[CAP], front = -1, rear = -1;

bool isFull()  { return (rear + 1) % CAP == front; }
bool isEmpty() { return front == -1; }

void enqueue(int x) {
    if (isFull()) return;
    if (isEmpty()) front = 0;
    rear = (rear + 1) % CAP;
    cq[rear] = x;
}`,symbolBreakdown:[{symbol:"(rear + 1) % CAP == front",meaning:"Circular queue is full when next rear slot collides with front"},{symbol:"front == rear == -1",meaning:"Reset both indices to -1 when the last item dequeues"},{symbol:"TAT = CT - AT",meaning:"CPU Turnaround Time = Completion Time minus Arrival Time"}],rememberHook:"Whenever an array queue needs wrap-around, think `% CAP`! No shifting ever needed."},{title:"4. Deque & Priority Queue Variants",analogy:"A Deque is a two-door train car (enter/exit front OR rear), while an ER Triage Priority Queue lets critical patients jump straight to the front regardless of arrival time.",explanation:"A Deque (Double-Ended Queue) supports insertFront, insertRear, deleteFront, and deleteRear — making palindrome checking, browser undo/redo, and work-stealing effortless. Input-Restricted Deque allows insert at ONE end only (deletes at both); Output-Restricted Deque allows delete at ONE end only (inserts at both). A Priority Queue serves minimum (Ascending PQ) or maximum (Descending PQ) priority first: linked lists give O(1) insert + O(n) find-min (or sorted O(n) insert + O(1) pop), whereas Binary Heaps achieve O(log n) for both!",snippet:`// Priority Queue complexity trade-off (Ascending / Descending):
// Unsorted Array/List: O(1) push, O(n) extractMin
// Sorted Array/List:   O(n) push, O(1) extractMin
// Binary Heap (Unit 4): O(log n) push, O(log n) extractMin, O(1) peek`,symbolBreakdown:[{symbol:"Input-Restricted",meaning:"1 insert end (rear), 2 delete ends (front & rear)"},{symbol:"Output-Restricted",meaning:"2 insert ends (front & rear), 1 delete end (front)"}],rememberHook:"IN-put restricted = 1 IN; OUT-put restricted = 1 OUT!"}],memoryHooks:[{question:"In a Circular Queue with capacity CAP (1-slot guard), how do you test if it is FULL?",answer:"(rear + 1) % CAP == front."},{question:"Evaluating postfix `9 3 /`, which popped value is the dividend and which is the divisor?",answer:"3 pops first (opnd2 = divisor), 9 pops second (opnd1 = dividend), computing opnd1 / opnd2 = 9 / 3 = 3."},{question:"How many total moves does Tower of Hanoi take for n = 4 disks?",answer:"2^4 - 1 = 15 moves."}],predictBeforeRun:{prompt:'What does this Postfix Evaluator compute for `"5 2 - 4 *"`?',brokenCode:`// Suppose code mistakenly writes: push(opnd2 - opnd1) on '-'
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
Result: 6`}],localSanitizerCommand:"g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app",bugTag:"signed-overflow"},auditAi:{title:"Audit AI Code: Circular Queue Full vs Wrap Bug",context:"The Circular Queue uses `(rear + 1) % maxSize`, yet enqueue fails or overwrites front on wrap-around.",lines:["void enqueue(int q[], int& front, int& rear, int maxSize, int val) {",'    if ((rear + 1) % maxSize == front) { cout << "Full" << endl; return; }',"    if (front == -1) front = 0;","    rear = rear + 1;","    q[rear] = val;","}"],acceptedLines:[3],explanation:"Line 4 updates `rear = rear + 1;` without `% maxSize`, so once `rear` reaches `maxSize - 1`, incrementing writes out of bounds into `q[maxSize]` instead of wrapping back to `0`!",fixSnippet:"rear = (rear + 1) % maxSize;",bugTag:"signed-overflow"},feynman:{question:"Why does a simple array Queue waste slots after dequeues, how does a Circular Queue solve it, and why do calculators prefer Postfix over Infix?",rubricKeywords:["modulo","wrap","front","rear","parentheses","precedence"],sampleChecklist:["Linear queues advance front past slots 0..front-1 and hit rear == SIZE - 1 even when slots sit empty at the front.","Circular Queue wraps indices cleanly with (idx + 1) % CAP in O(1) without shifting elements.","Postfix eliminates parentheses and precedence ambiguity so a single O(N) stack scan evaluates the whole expression."]},drawers:{oaPatterns:["Monotonic Stack finds Next Greater Element or Largest Rectangle in Histogram in O(n) time.","Sliding Window Maximum uses a Monotonic Deque (insert/delete both ends) to maintain current window max in O(1) amortized per element.","Implement a Queue using Two Stacks (inbox + outbox) -> amortized O(1) enqueue & dequeue."],underTheHood:["Lock-free SPSC (Single-Producer Single-Consumer) audio and network rings in OS kernels are literally Circular Queues using atomic head/tail modulo power-of-2 capacity (`& (CAP - 1)`)."]}},{id:"ch-18",chapterNumber:18,trackId:5,title:"Trees, Traversals, BST, AVL & Heaps",subtitle:"Catalan Counts, DFS/BFS Traversals, BST Insert/Delete, AVL 4 Rotations & Heap Sort",mentalModel:"Think of a Binary Search Tree as an upside-down sorted hierarchy (left < root < right), an AVL tree as a strict self-balancing tightrope walker (|HL - HR| <= 1), and a Heap as a corporate tournament bracket packed tightly inside a flat array.",keyTakeaways:["A tree with N nodes has N - 1 edges. Binary trees of n nodes form Catalan C(2n,n)/(n+1) unlabeled shapes (x n! labeled); max nodes at height H (levels) is 2^H - 1.","4 Traversals: Preorder (Root-L-R: copy tree/prefix), Inorder (L-Root-R: sorted BST output!), Postorder (L-R-Root: delete nodes bottom-up/postfix), Level-Order (BFS via Queue).","BST Delete has 3 cases: 0 children (delete leaf), 1 child (bypass), 2 children (copy Inorder Successor/Predecessor and delete that duplicate).","AVL Trees keep BalanceFactor = height(L) - height(R) in {-1, 0, +1} via 4 rotations: Single Outside (LL -> Right, RR -> Left) and Double Inside (LR -> Left-then-Right, RL -> Right-then-Left).","Binary Heap in array[0..n-1]: left = 2i+1, right = 2i+2, parent = (i-1)/2, leaves start at n/2. Build Max-Heap is O(N) bottom-up; Heap Sort is O(N log N) in-place."],conceptSteps:[{title:"1. Tree Terminology, Formulas & Binary Tree Shapes",analogy:"Unlike nature, CS trees grow upside-down from Root at level 0 down to Leaves; a General Tree shrinks into Binary form via First-Child Left, Next-Sibling Right.",explanation:"Every tree with N nodes has N - 1 edges. Using level-height H (empty = 0, single root = 1), a Binary Tree holds at most 2^H - 1 nodes, so minimum height is floor(log2(N)) + 1. Know the 4 classic shapes: Full/Strictly Binary (every node has 0 or 2 children), Perfect (all leaves sit at identical depth), Complete/Almost Complete (all levels full except possibly bottom filled strictly left-to-right), and Skewed (O(N) degenerate linked list). Distinct unlabeled binary trees on n nodes follow the Catalan formula C(2n, n) / (n + 1).",snippet:`// Array Binary Heap index formulas (0-indexed array of size n):
int leftChild(int i)  { return 2 * i + 1; }
int rightChild(int i) { return 2 * i + 2; }
int parentIdx(int i)  { return (i - 1) / 2; }
// First leaf sits at index (n / 2), so internal nodes are 0 .. (n/2 - 1)`,symbolBreakdown:[{symbol:"C(2n,n)/(n+1)",meaning:"Catalan number of unlabeled binary trees with n nodes (n=3 -> 5 trees)"},{symbol:"2*i + 1, 2*i + 2",meaning:"0-based Complete Binary Tree child formulas inside a flat array"},{symbol:"Left-Child Right-Sibling",meaning:"Turns any N-ary general tree into a standard 2-pointer binary node"}],rememberHook:"Inorder on a BST prints ASCENDING order; Postorder deletes children BEFORE parent (no dangling leaks)!"},{title:"2. DFS Traversals (Pre/In/Post), BFS & BST Operations",analogy:"Preorder introduces the boss before the team; Inorder reads left-to-right sorted; Postorder cleans up the kids before firing the parent.",explanation:"DFS recurses with only 3 permutations of Root(V), Left(L), Right(R): Preorder (V-L-R), Inorder (L-V-R), Postorder (L-R-V). Level-Order (BFS) uses a FIFO Queue. A Binary Search Tree enforces all keys in Left < Node < Right: FindMin follows `left` until NULL; FindMax follows `right` until NULL; Delete handles 0 children (free directly), 1 child (return the lone non-NULL child), and 2 children (replace key with leftmost node of right subtree — Inorder Successor — then delete that successor recursively).",snippet:`Node* deleteBST(Node* root, int key) {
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
}`,symbolBreakdown:[{symbol:"succ->left != NULL",meaning:"Finds smallest node in right subtree (Inorder Successor)"},{symbol:"Inorder (L-V-R)",meaning:"Always emits BST keys in sorted ascending order in O(N)"}],rememberHook:"2-child BST delete trick: steal the value of the smallest kid on your RIGHT, then delete the duplicate leaf!"},{title:"3. AVL Trees: Balance Factor & 4 Rotations (LL, RR, LR, RL)",analogy:"When a BST leans like the Tower of Pisa (|HL - HR| > 1), AVL snaps the spine straight with a 1-step Outside Rotation (LL/RR) or a 2-step Inside Zig-Zag Rotation (LR/RL).",explanation:"An AVL Tree maintains `BF = height(left) - height(right)` in `{-1, 0, +1}` at every node. An insertion creating `BF == +2` (left-heavy) means either LL (`key < node->left->key` -> single Right Rotation) or LR (`key > node->left->key` -> Left-rotate child, then Right-rotate node). Creating `BF == -2` (right-heavy) means either RR (`key > node->right->key` -> single Left Rotation) or RL (`key < node->right->key` -> Right-rotate child, then Left-rotate node).",snippet:`Node* rotateRight(Node* y) {
    Node* x = y->left;
    Node* T2 = x->right;
    x->right = y;      // x rises as new subtree root
    y->left = T2;      // T2 stays cleanly between x and y
    updateHeight(y);   // always update lower child y BEFORE new root x!
    updateHeight(x);
    return x;
}`,symbolBreakdown:[{symbol:"BF = H(L) - H(R)",meaning:"+2 means Left-heavy (LL or LR); -2 means Right-heavy (RR or RL)"},{symbol:"updateHeight(y) first",meaning:"y dropped below x, so y height must refresh before x recalculates"}],rememberHook:"LL tilts left -> pull RIGHT; RR tilts right -> pull LEFT; LR/RL zig-zags -> straighten child FIRST, then pull root!"},{title:"4. Heaps, Reheap Up/Down & Heap Sort O(N log N)",analogy:"In a Max-Heap, every parent must beat both children — insert puts the rookie at the very bottom leaf and promotes upward (Reheap Up), while extractMax drops a leaf to root 0 and sinks downward (Reheap Down).",explanation:"Heaps do NOT require Left < Right like a BST — only parent >= children (Max-Heap) or parent <= children (Min-Heap). Building a heap bottom-up (`i = n/2 - 1` down to `0` calling `heapify`) takes O(N) linear time! Heap Sort swaps `a[0]` with `a[end]`, shrinks the heap size, and calls `heapify(0)` `n - 1` times for guaranteed O(N log N) worst-case time and O(1) extra space.",snippet:`void maxHeapify(int a[], int n, int i) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) {
        int tmp = a[i]; a[i] = a[largest]; a[largest] = tmp;
        maxHeapify(a, n, largest);
    }
}`,symbolBreakdown:[{symbol:"n / 2 - 1 down to 0",meaning:"Last non-leaf node down to root builds Max-Heap in O(N)"},{symbol:"O(N log N)",meaning:"Worst-case Heap Sort complexity (unlike QuickSort O(N^2))"}],rememberHook:"BST checks Left < Root < Right (sorted lookup). Heap only checks Parent >= Kids (instant max/min peek at index 0!)."}],memoryHooks:[{question:"If an AVL node has BF = +2 and its left child has BF = -1, which rotation fixes it?",answer:"LR (Left-Right Double Rotation): Left-rotate the left child first, then Right-rotate the root."},{question:"In a heap stored in array `a[0..9]`, what is the parent index of node `i = 7`?",answer:"(7 - 1) / 2 = 3."},{question:"Which traversal safely deletes every node of a binary tree without touching freed pointers?",answer:"Postorder (Left, Right, then delete Root last)!"}],predictBeforeRun:{prompt:"When calling `rotateRight(y)`, why MUST `updateHeight(y)` run BEFORE `updateHeight(x)`?",brokenCode:`x->right = y;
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
delete root;`,bugTag:"dangling-pointer"},feynman:{question:"Why do AVL rotations keep BST search O(log n), and what happens to BST delete when a node has two children?",rubricKeywords:["BalanceFactor","skewed","O(log n)","successor","predecessor","rotation"],sampleChecklist:["An unbalanced BST degenerates to a skewed O(n) list on sorted inserts; AVL restores |H_L - H_R| <= 1 in O(1) rotations so height stays O(log n).","Deleting a 2-child node copies the Inorder Successor (min of right subtree) or Inorder Predecessor (max of left subtree) and deletes the duplicate leaf/1-child node."]},drawers:{oaPatterns:["Validate BST: pass `(minBound, maxBound)` recursively instead of checking only immediate left/right children.","K-th Largest / Streaming Top-K: maintain a Min-Heap of fixed size K in O(N log K).","Lowest Common Ancestor (LCA) in BST: follow both keys together until they split left vs right."],underTheHood:["Databases use B+ Trees (wide fan-out nodes sized to 4KB/16KB disk pages) instead of binary AVL trees so 100 million keys resolve in just 3-4 disk reads."]}},{id:"ch-19",chapterNumber:19,trackId:5,title:"Hashing, Graphs, Topological Sort, MST & Dijkstra",subtitle:"Open Addressing & Chaining, Adjacency Matrix/List, Kahn DAG Sort, Prim/Kruskal & Shortest Path",mentalModel:"Hashing turns any key into an O(1) array locker number with a backup plan for collisions; Graphs map networks where Kahn counts prerequisites, Prim/Kruskal wire all cities cheaply, and Dijkstra finds the fastest route when all roads have non-negative cost.",keyTakeaways:["Hash table size M should be prime! Load factor alpha = keys / M. Separate Chaining stores linked lists per bucket; Open Addressing probes inside the table.","Probing trade-offs: Linear Probing (h + i)%M suffers Primary Clustering; Quadratic (h + i^2)%M avoids primary runs (Secondary Clustering); Double Hashing (h1 + i*h2)%M uses a non-zero step h2 = R - (k % R).","Graph Representations: Adjacency Matrix uses O(V^2) space (O(1) edge check, great for dense graphs); Adjacency List uses O(V + E) space (best for sparse graphs).","Topological Sort (DAG only!) via Kahn Algorithm counts indegree[], repeatedly outputs indegree-0 vertices and decrements neighbors in O(V + E) — if visited < V, a cycle exists!","MST (|V|-1 edges) grows greedily via Prim (best for dense) or sorted-edge Union-Find Kruskal (best for sparse). Dijkstra computes single-source shortest paths ONLY for non-negative edge weights."],conceptSteps:[{title:"1. Hash Functions & Collision Resolution (Chaining vs Probing)",analogy:"A Hash Function maps student roll numbers directly to cubby slots; when two students hash to cubby #3, Chaining hangs a basket on cubby #3, while Open Addressing walks down the hallway until it finds an empty cubby.",explanation:"Common Unit 4 hash functions include Modulo Division `k % M` (choose prime M), Mid-Square (square k and take middle digits), Fold Shift / Fold Boundary (split digits and sum), and Key Offset (`floor(k / M)`). Keep Load Factor `alpha = keys / M` reasonable (under ~0.7 for open addressing). Linear Probing `(h + i) % M` clumps adjacent filled slots (**Primary Clustering**); Quadratic Probing `(h + i*i) % M` jumps further (**Secondary Clustering** on identical home buckets); Double Hashing `(h1 + i * h2) % M` with `h2 = R - (k % R)` (prime `R < M`) prevents both!",snippet:`int doubleHashProbe(int table[], int M, int R, int key) {
    int h1 = key % M;
    int h2 = R - (key % R);       // guaranteed in [1 .. R], NEVER 0!
    for (int i = 0; i < M; i++) {
        int idx = (h1 + i * h2) % M;
        if (table[idx] == -1) return idx;   // -1 marks empty slot
    }
    return -1;
}`,symbolBreakdown:[{symbol:"R - (key % R)",meaning:"Second hash step (prime R < M) guaranteed >= 1 so probing never stalls on slot h1"},{symbol:"Primary Clustering",meaning:"Adjacent filled blocks grow together under Linear Probing, slowing searches"},{symbol:"alpha = keys / M",meaning:"Load factor; chaining works even with alpha > 1, open addressing degrades near 1.0"}],rememberHook:"Never let Double Hashing `h2` return 0! `R - (k % R)` or `1 + (k % R)` guarantees movement."},{title:"2. Graph Representations & Topological Sort (Kahn DAG Algorithm)",analogy:"Course prerequisites form a DAG: you can only enroll in courses whose remaining unmet prerequisite count (`indegree`) hits zero.",explanation:"Graphs `G = (V, E)` may be Directed or Undirected, Weighted or Unweighted, Cyclic or Acyclic (DAG). Adjacency Matrix `adj[V][V]` takes O(V^2) space and answers edge checks in O(1); Adjacency List takes O(V + E) space and dominates sparse graphs. **Topological Sort** linearly orders a DAG so every directed edge `u -> v` puts `u` before `v`: compute `indegree[v]` for all vertices, push `indegree == 0` vertices into a Queue, pop `u`, decrement `indegree[v]` for each neighbor `v`, and push `v` when it reaches 0. Complexity: O(V + E)! If fewer than `V` vertices are output, the graph has a cycle.",snippet:`// Kahn's Topological Sort (O(V + E) with Adjacency List + Queue)
while (!q.empty()) {
    int u = q.front(); q.pop();
    order.push_back(u);
    for (int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        indegree[v]--;
        if (indegree[v] == 0) q.push(v);
    }
}
// If ((int)order.size() != V) -> Graph contains a cycle (not a DAG)!`,symbolBreakdown:[{symbol:"indegree[v]",meaning:"Number of incoming edges (unmet prerequisites) still pointing into v"},{symbol:"order.size() != V",meaning:"Proves a cycle trapped remaining nodes with indegree > 0"}],rememberHook:"No DAG, no Topo Sort! Leftover nodes after Kahn Queue empties = Cycle Proof."},{title:"3. Minimum Spanning Tree: Prim vs Kruskal (Greedy)",analogy:"To connect N towns with fiber cable at minimum cost without redundant loops (N - 1 edges total): Prim grows one connected network outward from City 0, while Kruskal sorts every cable globally from cheapest up and skips any cable that forms a loop.",explanation:"A Spanning Tree connects all `|V|` vertices using exactly `|V| - 1` edges and zero cycles. An MST minimizes total edge weight. **Prim Algorithm** starts at one vertex and repeatedly picks the minimum-weight edge crossing from visited to unvisited (`O(V^2)` with matrix, `O(E log V)` with min-heap — shines on dense graphs). **Kruskal Algorithm** sorts all `E` edges ascending and uses Disjoint Set `Find`/`Union` to add an edge iff `find(u) != find(v)` (`O(E log E)` — shines on sparse graphs).",snippet:`// MST Summary Check:
// Vertices = V  -->  MST ALWAYS selects exactly (V - 1) edges!
// Kruskal edge check via Union-Find:
// if (findSet(u) != findSet(v)) { unionSet(u, v); mstCost += w; }`,symbolBreakdown:[{symbol:"|V| - 1 edges",meaning:"Adding one more edge creates a cycle; removing one disconnects the graph"},{symbol:"findSet(u) != findSet(v)",meaning:"Guards against adding an edge whose endpoints are already connected"}],rememberHook:"Prim = Plant 1 seed & grow tree; Kruskal = Keep cheapest edges globally (skip cycles via Union-Find)!"},{title:"4. Dijkstra Single-Source Shortest Path (Non-Negative Weights)",analogy:"Imagine water flooding out from `src` along pipes whose lengths match edge weights: the next dry town reached earliest (`min dist[u]`) is permanently locked in because no detour through a non-negative pipe can ever beat it.",explanation:"Dijkstra finds shortest distances from one `src` to every vertex in O(V^2) (dense matrix scan) or O(E log V) (priority queue). Initialize `dist[src] = 0` and all others to `INF`. Repeat `V` times: pick the unvisited vertex `u` with smallest `dist[u]`, mark `visited[u] = true`, and relax every neighbor `v`: `if (dist[u] + w(u,v) < dist[v]) dist[v] = dist[u] + w(u,v)`. **Critical Rule**: Dijkstra FAILS if any edge weight is negative, because a locked vertex could later get shorter via a negative edge!",snippet:`// Edge relaxation step inside Dijkstra:
if (!visited[v] && dist[u] != INF && dist[u] + weight < dist[v]) {
    dist[v] = dist[u] + weight;
}`,symbolBreakdown:[{symbol:"dist[u] != INF",meaning:"Prevents integer overflow when adding weight to an unreachable INF node"},{symbol:"Non-negative only",meaning:"Greedy lock assumes path lengths never shrink later"}],rememberHook:"Dijkstra = Greedy water flood (O(V^2) or O(E log V)), strictly NON-NEGATIVE weights only!"}],memoryHooks:[{question:"Why does Double Hashing use `h2(k) = R - (k % R)` instead of `k % R`?",answer:"Because `k % R` returns 0 whenever k is a multiple of R, leaving probe offset 0 stuck on the same colliding slot forever!"},{question:"What happens in Kahn Topological Sort if `visitedCount < V` when the queue empties?",answer:"The directed graph contains a cycle, so no valid topological ordering exists!"},{question:"How many edges are in any Minimum Spanning Tree of a connected graph with 9 vertices and 25 edges?",answer:"V - 1 = 8 edges."}],predictBeforeRun:{prompt:"Trace Dijkstra on directed graph `0->1 (w=5)`, `0->2 (w=10)`, `2->1 (w=-8)`. Why does Dijkstra produce the WRONG shortest distance to vertex `1`?",brokenCode:`// Round 1 picks u=0 -> sets dist[1]=5, dist[2]=10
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
`,expectedStdout:"Distances: 7 1 0 3 6"}],localSanitizerCommand:"g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app",bugTag:"signed-overflow"},auditAi:{title:"Audit AI Code: Double Hashing Zero-Offset Stall",context:"The table has size M = 11. Keys like 10 crash into an infinite probe cycle or stay trapped on one bucket.",lines:["int probe(int table[], int key) {","    int h1 = key % 11;","    int h2 = key % 5;","    for (int i = 0; i < 11; i++) {","        int idx = (h1 + i * h2) % 11;","        if (table[idx] == -1) return idx;","    }","    return -1;","}"],acceptedLines:[2],explanation:"When `key` is a multiple of 5 (e.g., `10` or `25`), line 3 computes `h2 = key % 5 = 0`! Every iteration evaluates `(h1 + i * 0) % 11 = h1`, re-checking the exact same occupied slot 11 times. Use `5 - (key % 5)` or `1 + (key % 5)`.",fixSnippet:"int h2 = 5 - (key % 5);",bugTag:"uninitialized-var"},feynman:{question:"Compare Separate Chaining vs Linear Probing vs Double Hashing, and distinguish Topological Sort, MST (Prim/Kruskal), and Dijkstra by what problem each solves.",rubricKeywords:["clustering","chaining","DAG","spanning tree","non-negative","shortest path"],sampleChecklist:["Chaining puts linked buckets outside the table; Linear Probing scans linearly (Primary Clustering); Double Hashing adds non-zero second hash h2(k) to spread probes.","Topological Sort orders a DAG so prerequisites come first (O(V+E), detects cycles).","Prim & Kruskal build a minimum-weight Spanning Tree of V-1 edges connecting all vertices; Dijkstra finds shortest paths from one source on non-negative edges."]},drawers:{oaPatterns:["Two-Sum / Subarray Sum = K uses a Hash Map for O(1) complement lookups.","Course Schedule I/II is directly Kahn Topological Sort (detect cycle / return ordering).","Network Delay Time is Dijkstra Single-Source Shortest Path returning max(dist[])."],underTheHood:["Modern C++ STL unordered_map uses Separate Chaining (buckets of singly-linked nodes) and rehashes into a ~2x larger prime/power bucket array whenever load factor > max_load_factor (1.0).","Dijkstra with an Indexed Binary Heap avoids stale duplicates inside STL priority_queue while keeping O(E log V)."]}}],r=[{id:"ch-20",chapterNumber:20,trackId:6,title:"Recurrences, Master Theorem & Divide & Conquer",subtitle:"Algorithm Specs, Loop Rules, Master Method, Merge/QuickSort, Strassen, MaxMin, Closest Pair & Convex Hull",mentalModel:"Think of Divide & Conquer like running a tournament bracket: split the problem into smaller equal brackets, solve each sub-bracket independently, and fuse their winners at the merge table — while Master Theorem predicts total cost just by comparing split fan-out vs merge work.",keyTakeaways:["Algorithms require 6 traits: Input (>=0), Output (>=1), Unambiguous, Finiteness, Feasibility, and Language-Independence.","Master Theorem solves T(n) = aT(n/b) + f(n) (a >= 1, b > 1) by comparing f(n) against watershed n^(log_b a): Case 1 leaves dominate -> Theta(n^log_b a), Case 2 tie -> Theta(n^log_b a * log^(k+1) n), Case 3 root dominates -> Theta(f(n)).","Merge Sort achieves guaranteed Theta(n log n) in best/avg/worst cases (O(n) temp space); QuickSort runs Theta(n log n) best/avg in-place, but Theta(n^2) worst-case on sorted input without randomized pivot.","Strassen trims 2x2 block matrix multiplications from 8 down to 7 (T(n) = 7T(n/2) + Theta(n^2) -> Theta(n^2.8074)); D&C MaxMin cuts comparisons to (3n/2) - 2.","Closest Pair runs in O(n log n) by checking at most 7 neighbors inside a y-sorted middle 2d strip; Convex Hull runs in O(n log n) via Graham Scan or D&C upper/lower bridge merge (Jarvis March O(nh))."],conceptSteps:[{title:"1. Loop Counting Rules, Recurrences & Master Theorem",analogy:"Imagine hiring `a` managers who each shrink work by factor `b` every level: Master Theorem simply asks who works harder — the leaf workers at the bottom (`n^(log_b a)`), the merge boss at the top (`f(n)`), or both tied evenly!",explanation:"To analyze iterative code: (1) Loop runs `size * body`, (2) Nested loops multiply sizes, (3) Consecutive blocks take `max`, (4) `if/else` takes `max(if, else)`. For recursive code `T(n) = aT(n/b) + f(n)` (or unbalanced trees like `T(n/3) + T(2n/3) + cn -> O(n log n)`): Substitution guesses and proves via induction; Recursion Tree sums per-level geometric series; Master Theorem classifies into 3 cases instantly. Beware: Master Theorem fails when `f(n)` is not polynomially smaller/larger or on non-geometric splits like `2T(n-1)+1 = O(2^n)`.",snippet:`// Master Theorem Quick Reference: let crit = log_b(a)
// 1. T(n) = 7T(n/2) + n^2  -> n^log_2(7) = n^2.81 > n^2 -> Case 1: Theta(n^2.81)
// 2. T(n) = 4T(n/2) + n^2  -> n^log_2(4) = n^2 == n^2   -> Case 2: Theta(n^2 log n)
// 3. T(n) = 3T(n/2) + n^2  -> n^log_2(3) = n^1.58 < n^2 -> Case 3: Theta(n^2)
// 4. T(n) = 2T(n/2) + nlogn -> f(n) = n^1 * log^1 n     -> Case 2: Theta(n log^2 n)`,symbolBreakdown:[{symbol:"a >= 1, b > 1",meaning:"Number of recursive subcalls (a) and input shrink divisor per call (b)"},{symbol:"n^(log_b a)",meaning:"Critical watershed exponent representing total work across recursion leaves"},{symbol:"f(n) * log n",meaning:"Case 2 tie adds a log n factor (and generalizes to log^(k+1) n when f has log^k n)"}],rememberHook:"Compare f(n) vs n^(log_b a): Leaves win -> Case 1; Exact Tie -> multiply by log n (Case 2); Root f(n) wins -> Case 3!"},{title:"2. Merge Sort, Quick Sort & D&C MaxMin",analogy:"Merge Sort splits blindly at mid and does its heavy sorting while zipping halves together; QuickSort does its heavy lifting UP FRONT around a pivot so subarrays need zero merge step.",explanation:"Merge Sort guarantees Theta(n log n) even on reverse-sorted arrays because splits are always 50-50 (`L[n1+1]`, `R[n2+1]` with sentinel or bounds check). QuickSort picks pivot `A[p]` and moves `leftmark`/`rightmark` inward to swap out-of-place items; balanced splits yield `2T(n/2) + O(n) = Theta(n log n)`, while already-sorted arrays without randomization split `(0, n-1)` giving `Theta(n^2)`. Similarly, D&C `MaxMin(i, j)` solves pairs (`size <= 2`) in 1 comparison and combines halves in 2 comparisons: `C(n) = 2C(n/2) + 2` saves 25% over naive `2(n-1)`, yielding `(3n/2) - 2` exact comparisons.",snippet:`void mergeHalves(int a[], int l, int m, int r) {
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
}`,symbolBreakdown:[{symbol:"L[i] <= R[j]",meaning:"Using <= preserves stability (equal keys keep original left-before-right order)"},{symbol:"(3n/2) - 2",meaning:"Exact worst-case comparisons for D&C MaxMin (vs 2n - 2 straightforward)"}],rememberHook:"Merge Sort = Stable & guaranteed O(n log n) with O(n) heap buffer; QuickSort = In-place O(1) extra space (plus O(log n) call stack) but O(n^2) worst case."},{title:"3. Strassen Matrix Multiplication (7 Multiplications)",analogy:"Multiplying two 2x2 sub-blocks normally calls for 8 recursive matrix multiplications (`ae+bg, af+bh, ce+dg, cf+dh`). Volker Strassen found 7 clever add-then-multiply combinations (`P1..P7`) that trade cheap O(n^2) additions for 1 fewer expensive recursion.",explanation:"Naive triple-loop and naive 8-call D&C (`T(N) = 8T(N/2) + O(N^2)`) both run in `O(N^3)` because `n^(log_2 8) = n^3`. By forming `P1 = a(f-h)`, `P2 = (a+b)h`, `P3 = (c+d)e`, `P4 = d(g-e)`, `P5 = (a+d)(e+h)`, `P6 = (b-d)(g+h)`, and `P7 = (a-c)(e+f)`, Strassen lowers `T(N) = 7T(N/2) + Theta(N^2) = Theta(N^2.8074)`. On exams also list why Strassen is avoided for small/practical matrices: high constant factors, extra recursion memory, sparse matrix algorithms beat it, and subtraction adds floating-point rounding error.",snippet:`// Strassen 2x2 block recombination from 7 sub-products P1..P7:
// C11 = P5 + P4 - P2 + P6   |   C12 = P1 + P2
// C21 = P3 + P4             |   C22 = P1 + P5 - P3 - P7
// Complexity: T(N) = 7T(N/2) + O(N^2) => O(N^log2(7)) = O(N^2.8074)`,symbolBreakdown:[{symbol:"7T(N/2)",meaning:"Reducing branching factor 8 -> 7 shrinks exponent from log2(8)=3 to log2(7)=2.8074"},{symbol:"C11..C22",meaning:"Reconstructs all 4 quadrants purely by adding/subtracting the 7 products P1..P7"}],rememberHook:"Naive = 8 calls -> N^(log2 8) = N^3. Strassen = 7 calls -> N^(log2 7) = N^2.8074!"},{title:"4. Closest Pair of Points & Convex Hull (Graham / Jarvis / D&C)",analogy:"Shrink-wrapping nails on a wooden board snaps only the outer rim nails (Convex Hull); air-traffic radar splits airspace down the middle and only cross-checks planes hovering inside a narrow center corridor of width 2d (Closest Pair).",explanation:"For **Closest Pair**, sort by `x`, divide at `P[n/2]`, get `d = min(dl, dr)`, collect points with `|x - x_mid| < d` into `strip[]`, sort `strip[]` by `y`: geometrically at most **7 points ahead** in `y` can lie closer than `d` (giving O(n) strip scan -> `O(n log n)` total with pre-sorted y, or `O(n log^2 n)` if sorting inside). For **Convex Hull**: **Graham Scan** sorts points radially around leftmost `x0` and uses a stack checking left-turns (cross product > 0) in `O(n log n)`; **Jarvis March** (Gift Wrapping) sweeps counter-clockwise around the outside in `O(nh)` (`h` = hull vertices); **Divide & Conquer Hull** merges non-overlapping left/right circular doubly linked hulls via **upper & lower bridges** in `O(n log n)`.",snippet:`// Cross product orientation check (p -> q -> r) for Graham Scan:
// > 0 : Counter-Clockwise (Left turn - KEEP on hull stack)
// <= 0: Clockwise / Collinear (Right turn - POP previous point)
long long cross(long long px, long long py, long long qx, long long qy, long long rx, long long ry) {
    return (qx - px) * (ry - py) - (qy - py) * (rx - px);
}`,symbolBreakdown:[{symbol:"At most 7 points",meaning:"Max points inside a d x 2d rectangle separated by at least d in each half-plane"},{symbol:"O(nh)",meaning:"Jarvis March wrapping runtime: fast when hull h is tiny, O(n^2) on a circle (h = n)"},{symbol:"Upper & Lower Bridges",meaning:"Tangent lines stitching left & right hulls in D&C Convex Hull"}],rememberHook:"Closest Pair strip = Check at most 7 y-neighbors! Hull Trio = Graham (O(n log n) stack), Jarvis (O(nh) wrap), D&C (upper/lower bridge)."}],memoryHooks:[{question:"Solve T(n) = 4T(n/2) + n^2 using Master Theorem.",answer:"n^(log_2 4) = n^2 matches f(n) = n^2 -> Case 2 gives Theta(n^2 log n)!"},{question:"Why does the Closest Pair y-sorted strip loop NOT take O(n^2) time?",answer:"Each point only checks neighbors whose y-gap is < d, which geometry limits to at most 7 subsequent points -> O(n)!"},{question:"When is Jarvis March faster or slower than Graham Scan for Convex Hull?",answer:"Jarvis is O(nh): faster when h is small (e.g. h = 3 -> O(n)), slower than Graham O(n log n) when h = Theta(n) on a circle (O(n^2))."}],predictBeforeRun:{prompt:"Apply Master Theorem to Strassen vs Standard D&C Matrix Multiplication: `T(n) = 7T(n/2) + n^2` vs `T(n) = 8T(n/2) + n^2`. Which Case applies and what is Strassen's complexity?",brokenCode:'// Tempting guess: "f(n) = n^2 is huge, so Case 3 makes it Theta(n^2)!"',fixedCode:"// Compute watershed: n^(log_2 7) = n^2.8074. Since n^2 = O(n^(2.8074 - eps)), leaves dominate!",options:["Case 3 -> Theta(n^2)","Case 2 -> Theta(n^2 log n)","Case 1 -> Theta(n^(log_2 7)) ~ Theta(n^2.8074)","Master Theorem does not apply"],correctIndex:2,explanation:"Because `a = 7, b = 2`, the leaf term `n^(log_2 7) = n^2.8074` grows polynomially faster than `f(n) = n^2`. Thus Case 1 dominates, yielding `Theta(n^2.8074)`."},visualizerSteps:[{step:1,line:1,caption:"Merge Sort splits `[54, 26, 93, 17]` recursively down to 1-element sorted leaves `[54] [26] [93] [17]`",codeExcerpt:"mergeSort(a, 0, 1); mergeSort(a, 2, 3);",cells:[{id:"c0",name:"L_half",type:"subarray",value:"[54, 26]",address:"0x7000",region:"stack",note:"Splits to [54] and [26]"},{id:"c1",name:"R_half",type:"subarray",value:"[93, 17]",address:"0x7010",region:"stack",note:"Splits to [93] and [17]"}]},{step:2,line:2,caption:"Unwinding merges sorted runs `[26, 54]` + `[17, 93]` into `[17, 26, 54, 93]` using temporary L[] and R[] buffers",codeExcerpt:"mergeHalves(a, 0, 1, 3);",cells:[{id:"L",name:"temp L[]",type:"int[2]",value:"[26, 54]",address:"0x8000",region:"heap",note:"Freed via delete[]"},{id:"R",name:"temp R[]",type:"int[2]",value:"[17, 93]",address:"0x8010",region:"heap",note:"Freed via delete[]"},{id:"A",name:"a[0..3]",type:"int[4]",value:"[17, 26, 54, 93]",address:"0x7000",region:"stack"}]}],parsons:{prompt:"Order the D&C `maxMin(a, l, r)` steps when `r - l > 1` (after base cases size 1 and size 2):",lines:["int mid = l + (r - l) / 2;","Pair leftRes = maxMin(a, l, mid);","Pair rightRes = maxMin(a, mid + 1, r);","res.mx = (leftRes.mx > rightRes.mx) ? leftRes.mx : rightRes.mx;","res.mn = (leftRes.mn < rightRes.mn) ? leftRes.mn : rightRes.mn;"],correctOrder:[0,1,2,3,4],hint:"Compute mid first, conquer left [l..mid] and right [mid+1..r], then combine max and min with 2 comparisons."},challenge:{title:"Divide & Conquer Lab: Merge Sort + D&C MaxMin",prompt:"Read `n` (`n >= 1`) followed by `n` integers. Use **Divide and Conquer Merge Sort** to sort the array ascending AND compute `Min` and `Max` via a **recursive D&C `findMaxMin(a, l, r)`** function (`size 1`, `size 2` base cases, split at `mid` otherwise). Print:\nLine 1: `Sorted:` followed by space-separated sorted values,\nLine 2: `Min: <min> Max: <max>`. Free any heap arrays allocated during Merge Sort.",starterFiles:{"main.cpp":`#include <iostream>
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
Min: -99 Max: 10`}],localSanitizerCommand:"g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app",bugTag:"signed-overflow"},auditAi:{title:"Audit AI Code: Binary Search & Merge Base-Case Trap",context:"The AI wrote Merge Sort, but when `l == r` (single-element subarray) it recurses infinitely and blows the stack!",lines:["void mergeSort(int a[], int l, int r) {","    if (l <= r) {","        int mid = l + (r - l) / 2;","        mergeSort(a, l, mid);","        mergeSort(a, mid + 1, r);","        mergeHalves(a, l, mid, r);","    }","}"],acceptedLines:[1],explanation:"Line 2 uses `l <= r` instead of `l < r`! When `l == r` (1 element), `mid = l` and `mergeSort(a, l, mid)` calls `mergeSort(a, l, l)` forever -> Stack Overflow.",fixSnippet:"if (l < r) {",bugTag:"signed-overflow"},feynman:{question:"How does Master Theorem tell whether the leaves or the merge step dominate, and why does Strassen reduce matrix multiplication from O(N^3) to O(N^2.8074)?",rubricKeywords:["log_b","leaves","Strassen","7","8","Master"],sampleChecklist:["Master Theorem compares f(n) against leaf work n^(log_b a): smaller -> Case 1 leaves win, equal -> Case 2 multiply by log n, larger -> Case 3 f(n) wins.","Standard D&C matrix multiplication makes 8 recursive calls on N/2 blocks (log2 8 = 3 -> N^3), while Strassen uses algebra to compute only 7 recursive products P1..P7 (log2 7 = 2.8074)."]},drawers:{oaPatterns:["Inversion Count in an array piggybacks directly on Merge Sort: whenever R[j] < L[i], add (n1 - i) inversions in O(n log n)!","QuickSelect finds the K-th smallest element in O(n) average time by recursing into ONLY ONE side of Partition."],underTheHood:["CPUs switch from Strassen/Merge recursion to naive loop-tiled base cases around N <= 32..64 because L1 cache hits make small O(N^3)/O(N^2) loops faster than recursive function calls."]}},{id:"ch-21",chapterNumber:21,trackId:6,title:"Greedy Algorithms: Knapsack, Huffman & MST",subtitle:"Greedy-Choice Property, Fractional Knapsack, Prefix-Free Huffman Codes, Prim vs Kruskal",mentalModel:"Greedy is a one-way express train: at every station pick the best-looking deal right now, lock it in forever (never backtrack), and keep rolling — guaranteed optimal ONLY when both Greedy-Choice and Optimal Substructure hold.",keyTakeaways:["Two requirements for a Greedy proof: (1) Greedy-Choice Property (local optimum extends to global optimum) and (2) Optimal Substructure; decisions are Feasible, Locally Optimal, and Unalterable.","Fractional Knapsack allows taking slices 0 <= x_i <= 1: sorting by Value/Weight ratio (p_i / w_i) descending gives the exact optimal profit in O(n log n). (Warning: Greedy FAILS for 0/1 Knapsack!)","Huffman Coding builds an optimal Prefix-Free binary code tree bottom-up using a Min-Heap: repeatedly extract the 2 lowest-frequency nodes and merge them (n - 1 merges) in O(n log n).","Minimum Spanning Tree (MST) connects V vertices with V - 1 edges at minimal weight: Prim grows 1 connected tree outward (best on dense graphs), Kruskal sorts all E edges and uses Union-Find cycle checks (best on sparse graphs)."],conceptSteps:[{title:"1. Greedy Components & Fractional vs 0/1 Knapsack Trap",analogy:"Gold dust can be poured out by the gram (Fractional Knapsack -> always scoop highest price-per-gram first!), whereas sealed laptops cannot be sawed in half (0/1 Knapsack -> Greedy leaves wasted gap space!).",explanation:"Every Greedy algorithm uses 5 components: Candidate set, Selection function, Feasibility check, Objective function, and Solution check. In **Fractional Knapsack**, compute `ratio[i] = profit[i] / weight[i]`, sort items descending in `O(n log n)`, then take full items while `weight + w[i] <= cap` and fill any leftover capacity with fraction `(cap - weight) / w[i]`. Total cost is `O(n log n)`. NEVER apply Greedy to **0/1 Knapsack** (where items cannot split) — you need Dynamic Programming or Branch & Bound there!",snippet:`// Sort items descending by value/weight ratio without floating-point rounding bugs:
// (itemA.value / itemA.weight) > (itemB.value / itemB.weight)
// Cross-multiply cleanly: (long long)a.v * b.w > (long long)b.v * a.w`,symbolBreakdown:[{symbol:"0 <= x_i <= 1",meaning:"Fraction taken of item i in Fractional Knapsack (0/1 restricts x_i in {0, 1})"},{symbol:"a.v * b.w > b.v * a.w",meaning:"Exact integer comparison of value-to-weight ratios"}],rememberHook:"Dust/Sugar/Oil = Fractional = Greedy ratio sort O(n log n). Bricks/Laptops = 0/1 = NOT Greedy (needs DP)!"},{title:"2. Huffman Coding & Prefix-Free Compression Trees",analogy:"In Morse code or English, `E` appears everywhere so give `E` a 1-2 bit shortcut (`0`), while rare `Z` gets a long `1100` code — AND put every letter strictly at a tree LEAF so no codeword starts another!",explanation:"Fixed-length ASCII burns `ceil(log2 k)` bits per character even on skewed texts. **Prefix codes** ensure no codeword is a prefix of another, enabling unambiguous left-to-right decoding (`0` = left edge, `1` = right edge). **Huffman(C)** inserts all `n` characters into a Min-Priority Queue `Q`, loops `n - 1` times extracting the 2 minimum frequencies `x, y`, creates internal parent `z` with `f[z] = f[x] + f[y]`, and re-inserts `z`. Time complexity: `O(n log n)`. Tree cost is `B(T) = sum(f(c) * depth(c))`.",snippet:`// Huffman Cost Check (Slide Example: a:45, b:13, c:12, d:16, e:9, f:5)
// Fixed 3-bit cost = 100k * 3 = 300,000 bits
// Huffman lengths: a=1(0), c=3(100), b=3(101), d=3(111), f=4(1100), e=4(1101)
// Huffman bits = (45*1 + 13*3 + 12*3 + 16*3 + 9*4 + 5*4) * 1000 = 224,000 bits (~25% saved!)`,symbolBreakdown:[{symbol:"n - 1 merges",meaning:"Combining 2 subtrees reduces queue count by 1 each step until 1 root remains"},{symbol:"Prefix-Free",meaning:"All characters sit ONLY at leaves, never internal ancestors"}],rememberHook:"Frequent chars = Shallow leaves (short bits). Rare chars = Deep leaves (long bits). Always extract 2 mins from Min-Heap!"},{title:"3. Minimum Spanning Trees: Prim vs Kruskal (Union-Find)",analogy:"Prim builds ONE connected spiderweb outward from a chosen vertex; Kruskal collects a forest of cheap disconnected twigs anywhere on the map and only skips twigs whose endpoints already touch via Union-Find.",explanation:"Both algorithms greedily produce an MST of `|V| - 1` edges with equal minimum total weight (edge order or ties may differ). **Prim Algorithm** grows a single tree `V_T` starting at any root and picks the minimum edge `(v*, u*)` leaving `V_T` (`O(E log V)` with min-heap — best for dense graphs `E ~ V^2`). **Kruskal Algorithm** removes loops/parallel edges (keeping cheapest), sorts edges non-decreasing (`O(E log E)`), and adds `(u, v)` iff `FIND-SET(u) != FIND-SET(v)` (`UNION(u, v)`) — best for sparse graphs `E ~ V`.",snippet:`int findRoot(int parent[], int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]]; // path compression halving
        x = parent[x];
    }
    return x;
}
// Kruskal loop stops early as soon as edgesUsed == V - 1`,symbolBreakdown:[{symbol:"FIND-SET(u) != FIND-SET(v)",meaning:"Prevents adding any edge that closes a cycle inside the growing MST forest"},{symbol:"Prim (Dense) vs Kruskal (Sparse)",meaning:"Prim keeps 1 connected tree; Kruskal maintains disjoint forest components"}],rememberHook:"Kruskal = Sort Edges + Union-Find (Sparse). Prim = Grow 1 Vertex Set via Min-Heap (Dense). Both finish at V - 1 edges!"}],memoryHooks:[{question:"Why does Fractional Knapsack fail on 0/1 Knapsack if items cannot be split?",answer:"A greedy high-ratio item may leave an awkward leftover gap that cannot take another whole item, whereas two slightly lower-ratio items could pack the capacity completely!"},{question:"How many total Extract-Min calls happen in Huffman Coding for n unique characters?",answer:"n - 1 iterations x 2 extracts per iteration = 2(n - 1) Extract-Min operations -> O(n log n)."},{question:"What distinguishes a Prefix Code from a non-prefix variable code like {0, 1, 10, 11}?",answer:'In {0, 1, 10, 11}, codeword "1" is a prefix of "10" and "11", making decoding ambiguous!'}],predictBeforeRun:{prompt:"Given capacity `W = 20` and 3 items `(w=18, p=25)`, `(w=15, p=24)`, `(w=10, p=15)`: which item does Fractional Knapsack pick FIRST and what is the maximum profit?",brokenCode:"// Wrong naive greed: pick largest raw profit P1=25 (weight 18), leaving 2/15 of P2: 25 + 3.2 = 28.2",fixedCode:"// Sort by p/w ratio descending: item2 (1.6) > item3 (1.5) > item1 (1.39)!",options:["Item 1 first -> 28.20","Item 2 first (ratio 1.60), then 5/10 of Item 3 (ratio 1.50) -> 31.50","Item 3 first -> 27.00","Item 1 + Item 3 -> 40.00"],correctIndex:1,explanation:"Ratios are Item 1: `25/18 = 1.39`, Item 2: `24/15 = 1.60`, Item 3: `15/10 = 1.50`. Greedy picks full Item 2 (`w=15, p=24`), leaving `5` units from Item 3 (`5/10 * 15 = 7.5`), giving `31.50`!"},visualizerSteps:[{step:1,line:1,caption:"Huffman Queue Q = [f:5, e:9, c:12, b:13, d:16, a:45] -> merge 2 smallest: f:5 + e:9 = z14",codeExcerpt:"z = node(left=f:5, right=e:9, freq=14); Insert(Q, z);",cells:[{id:"q0",name:"z14",type:"HuffNode",value:"freq=14 (f+e)",address:"0x2100",region:"heap",note:"Merged f(0) + e(1)"},{id:"q1",name:"c, b, d, a",type:"MinHeap",value:"12, 13, 16, 45",address:"0x2120",region:"heap"}]},{step:2,line:2,caption:"After merging c+b=25, z14+d=30, z25+z30=55, root z100 links a:45 on bit `0` and rest on bit `1`",codeExcerpt:"root = node(left=a:45, right=z55, freq=100);",cells:[{id:"rt",name:"root(100)",type:"HuffNode",value:"a=0 (depth 1), e=1101 (depth 4)",address:"0x2180",region:"heap",note:"Total bits: 224,000"}]}],parsons:{prompt:"Order the lines for Greedy Fractional Knapsack after items are already sorted descending by value/weight ratio:",lines:["double totalProfit = 0.0; int rem = cap;","for (int i = 0; i < n && rem > 0; i++) {","    if (items[i].w <= rem) { rem -= items[i].w; totalProfit += items[i].v; }","    else { totalProfit += items[i].v * ((double)rem / items[i].w); rem = 0; }","}"],correctOrder:[0,1,2,3,4],hint:"Initialize totalProfit and rem, loop while items and capacity remain, take full items when w <= rem or take exact fractional slice otherwise."},challenge:{title:"Greedy Lab: Fractional Knapsack & Ratio Sorter",prompt:"Read `n` (`n >= 1`) and knapsack capacity `W` (`W >= 0`), followed by `n` pairs `w_i v_i` (positive integer weight & profit). Solve **Fractional Knapsack** greedily by sorting items descending by `v_i / w_i` ratio (using exact integer cross-multiplication `(long long)a.v * b.w > (long long)b.v * a.w`). Print `MaxProfit: X.XX` formatted to exactly **2 decimal places** using `<iomanip>` (`fixed << setprecision(2)`).",starterFiles:{"main.cpp":`#include <iostream>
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
`,expectedStdout:"MaxProfit: 164.00"}],localSanitizerCommand:"g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app",bugTag:"signed-overflow"},auditAi:{title:"Audit AI Code: Integer Division Ratio Truncation Bug",context:"The comparator tries to sort Fractional Knapsack items by profit/weight ratio, but drops fractions and sorts wrong!",lines:["bool cmp(const Item& a, const Item& b) {","    int r1 = a.v / a.w;","    int r2 = b.v / b.w;","    return r1 > r2;","}"],acceptedLines:[1,2],explanation:"Lines 2-3 use `int` division `a.v / a.w`! Both `25 / 18` (`1.388`) and `24 / 15` (`1.60`) and `15 / 10` (`1.50`) truncate to `1`, destroying ratio order! Use `(long long)a.v * b.w > (long long)b.v * a.w` (or `double`).",fixSnippet:"return (long long)a.v * b.w > (long long)b.v * a.w;",bugTag:"signed-overflow"},feynman:{question:"Explain when Greedy works vs fails (using Fractional vs 0/1 Knapsack), and how Huffman builds a prefix-free compression tree.",rubricKeywords:["Fractional","0/1","ratio","prefix","Min-Heap","O(n log n)"],sampleChecklist:["Fractional Knapsack has Greedy Choice + Optimal Substructure so sorting by value/weight guarantees optimal profit in O(n log n), whereas 0/1 Knapsack cannot split items so greedy ratio fails.","Huffman inserts frequencies into a Min-Priority Queue, merges the 2 smallest nodes (n - 1) times assigning 0 left / 1 right, guaranteeing all characters sit at leaves (prefix-free)."]},drawers:{oaPatterns:["Activity Selection / Meeting Rooms sorts intervals by EARLIEST finish time (or sweeps start/end events) in O(n log n).","Job Sequencing with Deadlines sorts by profit descending and assigns each job to the latest free slot <= deadline."],underTheHood:["DEFLATE (used inside PNG, ZIP, HTTP gzip) pairs LZ77 back-references with canonical Huffman coding tables."]}},{id:"ch-22",chapterNumber:22,trackId:6,title:"Dynamic Programming: 0/1 Knapsack, LCS, MCM, OBST & Floyd-Warshall",subtitle:"Optimal Substructure, Overlapping Subproblems, Tabulation, Tracebacks & All-Pairs Shortest Path",mentalModel:"If Recursion forgets what it already computed (recomputing Fibonacci(5) a thousand times), Dynamic Programming keeps a scratchpad table: solve tiny subproblems once bottom-up, look them up in O(1), and walk backward along arrows to reconstruct the optimal answer!",keyTakeaways:["DP applies whenever a problem has BOTH (1) Optimal Substructure (Bellman Principle) and (2) Overlapping Subproblems.","0/1 Knapsack DP: B[i, w] = max(B[i-1, w], v_i + B[i-1, w - w_i]) in O(n*W) time & space; traceback checks B[i, k] != B[i-1, k] to list chosen items.","Matrix Chain Multiplication (MCM): m[i, j] = min_{i <= k < j}(m[i, k] + m[k+1, j] + p[i-1]*p[k]*p[j]) filled diagonally by chain length l = 2..n in O(n^3) time, O(n^2) space.","Longest Common Subsequence (LCS): c[i, j] = c[i-1, j-1]+1 if X[i]==Y[j] else max(c[i-1, j], c[i, j-1]) in O(mn); traceback recovers string in O(m+n).","OBST minimizes search cost sum(level * freq) in O(n^3) (O(n^2) via Knuth monotonicity); Floyd-Warshall relaxes dist[i][j] via intermediate vertex k = 1..V in O(V^3) (allows negative edges, detects negative cycle if dist[i][i] < 0)."],conceptSteps:[{title:"1. 0/1 Knapsack DP & Item Traceback (O(nW))",analogy:'Imagine packing a suitcase capacity 1..W one item at a time: for item `i`, ask "Am I better off leaving item `i` behind (`B[i-1][w]`), OR clearing `w_i` kg space for item `i` (`v_i + B[i-1][w - w_i]`)?"',explanation:"Unlike Fractional Knapsack, 0/1 Knapsack cannot cut items, so Greedy fails. Initialize `B[0][w] = 0` and `B[i][0] = 0`. For `i = 1..n` and `w = 1..W`, if `w_i > w` copy `B[i-1][w]`; otherwise pick `max(B[i-1][w], v_i + B[i-1][w - w_i])`. Answer sits at `B[n][W]`. To find WHICH items were packed, walk backward from `(n, W)`: if `B[i][k] != B[i-1][k]`, item `i` was definitely chosen so record `i` and set `k -= w_i`; either way step `i--`. Complexity: `O(n * W)`.",snippet:`// 0/1 Knapsack Traceback from i = n, k = W:
for (int i = n, k = W; i > 0 && k > 0; i--) {
    if (B[i][k] != B[i - 1][k]) {
        chosen.push_back(i);   // item i was packed!
        k -= wt[i - 1];
    }
}`,symbolBreakdown:[{symbol:"B[i][k] != B[i-1][k]",meaning:"Proves max profit at row i could not have been achieved without item i"},{symbol:"O(n * W)",meaning:"Pseudo-polynomial: linear in item count n and integer capacity W"}],rememberHook:"Item DP row = Take (`v_i + B[i-1][w-w_i]`) vs Skip (`B[i-1][w]`). Changed from cell directly above? You packed it!"},{title:"2. Longest Common Subsequence (LCS) + O(m+n) Traceback",analogy:"Compare DNA strands `X` and `Y` grid-by-grid: when characters MATCH (`X[i]==Y[j]`), step diagonally `+1` and save the match; when they MISMATCH, inherit the higher score from top or left.",explanation:"A **subsequence** keeps relative order without requiring contiguous characters. Brute-forcing all `2^m` subsequences is exponential; DP builds `(m+1) x (n+1)` table `c` in `O(m * n)` time/space (`c[0][j] = c[i][0] = 0`). Transition: `if (X[i-1] == Y[j-1]) c[i][j] = c[i-1][j-1] + 1;` else `max(c[i-1][j], c[i][j-1])`. Traceback starts at `(m, n)`: if characters match, prepend char and move `(i-1, j-1)`, else step toward whichever of `c[i-1][j]` or `c[i][j-1]` is larger (`O(m + n)`).",snippet:`// LCS recurrence on 1-based DP indices for strings X (len m) and Y (len n):
if (X[i - 1] == Y[j - 1]) c[i][j] = c[i - 1][j - 1] + 1;   // diagonal match!
else c[i][j] = (c[i - 1][j] >= c[i][j - 1]) ? c[i - 1][j] : c[i][j - 1];`,symbolBreakdown:[{symbol:"Diagonal + 1",meaning:"Matching pair extends the LCS of prefixes X[1..i-1], Y[1..j-1] by 1"},{symbol:"O(m*n) / O(m+n)",meaning:"Table fill takes O(mn); arrow traceback collects actual LCS string in O(m+n)"}],rememberHook:"Same letter -> Diagonal + 1! Different -> Max(Up, Left). Used in DNA matching and Unix `diff`!"},{title:"3. Matrix Chain Multiplication (MCM) & Optimal BST (OBST)",analogy:"Parenthesizing `(AB)C` vs `A(BC)` changes scalar multiplications from `7,500` to `75,000` (10x slower!), just like putting the most-searched word at a dictionary BST root cuts average lookup depth.",explanation:"Both **MCM** and **OBST** fill an upper-triangular DP table diagonally by chain length `l = 2..n` (`O(n^3)` time, `O(n^2)` space): (1) For **MCM**, matrices `A_1..A_n` have dimensions `p[i-1] x p[i]`, diagonal `m[i][i] = 0`, and split `k` (`i <= k < j`) gives `m[i][j] = min(m[i][k] + m[k+1][j] + p[i-1]*p[k]*p[j])`, recording best split in `s[i][j] = k`. (2) For **OBST**, sorted keys with frequencies `p_1..p_n` choose root `k` (`i <= k <= j`) minimizing `C[i][j] = min(C[i][k-1] + C[k+1][j]) + sum_{m=i..j} p_m` (every deeper subtree node shifts 1 level lower, adding total subtree probability!).",snippet:`// MCM 3-loop diagonal fill (length l from 2 to n):
for (int l = 2; l <= n; l++) {
    for (int i = 1; i <= n - l + 1; i++) {
        int j = i + l - 1;
        m[i][j] = INF;
        for (int k = i; k < j; k++) {
            int q = m[i][k] + m[k + 1][j] + p[i - 1] * p[k] * p[j];
            if (q < m[i][j]) { m[i][j] = q; s[i][j] = k; }
        }
    }
}`,symbolBreakdown:[{symbol:"p[i-1] * p[k] * p[j]",meaning:"Cost to multiply left block (p[i-1] x p[k]) by right block (p[k] x p[j])"},{symbol:"+ sum(p_m)",meaning:"OBST adds subtree weight sum because left/right subtrees drop 1 level deeper under root k"}],rememberHook:"MCM & OBST both try EVERY split k between i and j in 3 nested loops (length -> start -> split) = O(n^3)!"},{title:"4. Floyd-Warshall All-Pairs Shortest Path (O(V^3))",analogy:'Dijkstra runs from 1 source; Floyd-Warshall lets every vertex `k = 0..V-1` take a turn as an intermediate airport hub: "Is flying `i -> k -> j` cheaper than my current best `i -> j`?"',explanation:"Floyd-Warshall computes shortest distances between ALL `(i, j)` pairs in a weighted directed/undirected graph (`O(V^3)` time, `O(V^2)` space). Initialize `dist[i][i] = 0`, `dist[i][j] = weight(i, j)`, and `INF` if no direct edge. Outer loop `k` MUST wrap `i` and `j`! Unlike Dijkstra, Floyd-Warshall handles **negative edge weights** cleanly (provided there is no negative-weight cycle, which shows up as `dist[i][i] < 0`).",snippet:`for (int k = 0; k < V; k++) {
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            if (dist[i][k] != INF && dist[k][j] != INF &&
                dist[i][k] + dist[k][j] < dist[i][j]) {
                dist[i][j] = dist[i][k] + dist[k][j];
            }
        }
    }
}`,symbolBreakdown:[{symbol:"k loop OUTSIDE i, j",meaning:"Crucial! Stage k computes paths using intermediate vertices in {0..k} only"},{symbol:"dist[i][k] != INF",meaning:"Prevents INF + negative edge or INF + INF overflow"}],rememberHook:"Floyd-Warshall = Triple loop with `k` on the OUTSIDE (K-I-J = Keep K outside!), O(V^3), handles negative edges!"}],memoryHooks:[{question:"In Matrix Chain Multiplication `(A_10x100 * B_100x5 * C_5x50)`, why does `((AB)C)` beat `(A(BC))`?",answer:"((AB)C) does 10*100*5 + 10*5*50 = 7,500 multiplications, whereas (A(BC)) does 100*5*50 + 10*100*50 = 75,000 (10x more!)."},{question:"How does 0/1 Knapsack DP traceback know whether item `i` was chosen?",answer:"If B[i][k] != B[i-1][k], item i MUST be inside the optimal bag (subtract w_i from k and continue upward)."},{question:"In Floyd-Warshall, what goes wrong if you put loop `k` inside `i` and `j` instead of outermost?",answer:"You mix un-relaxed paths before earlier hubs k-1 finish settling, missing multi-hop shortcuts!"}],predictBeforeRun:{prompt:"For 0/1 Knapsack with `W = 5` and 4 items `(w=2,v=3), (w=3,v=4), (w=4,v=5), (w=5,v=6)`, what is `B[4][5]` and which items are selected?",brokenCode:`// Greedy ratio sort picks (2,3) [ratio 1.5], remaining cap 3 fits (3,4) -> happens to match here;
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
                dist[i][j] = dist[i][k] + dist[k][j];`,bugTag:"signed-overflow"},feynman:{question:"What two properties must hold to use Dynamic Programming, and how does DP compare against both Divide & Conquer and Greedy?",rubricKeywords:["Optimal Substructure","Overlapping","table","bottom-up","Greedy","Divide"],sampleChecklist:["DP requires Optimal Substructure and Overlapping Subproblems so each subproblem is computed once and stored in a table.","Divide & Conquer solves independent subproblems recursively top-down without sharing a table; Greedy locks one irreversible local choice without computing subproblem tables."]},drawers:{oaPatterns:["Space-Optimized 0/1 Knapsack shrinks the 2D table down to a 1D array `dp[W+1]` looping capacity `cap` BACKWARD from `W` down to `w[i]`.","Edit Distance (Levenshtein) extends the LCS grid with Insert / Delete / Replace transitions in O(mn)."],underTheHood:["Rolling-array DP keeps only 2 rows (or 1 backward row) in L1 cache instead of allocating multi-megabyte 2D tables."]}},{id:"ch-23",chapterNumber:23,trackId:6,title:"Backtracking, Branch & Bound, Randomization & P/NP",subtitle:"N-Queens, Subset Sum, LCBB Knapsack/TSP, Las Vegas/Monte Carlo, Rabin-Karp, Vertex Cover & NPC",mentalModel:"Backtracking is a maze explorer dropping breadcrumbs and backing up on dead ends; Branch & Bound brings a GPS bound estimate to prune bad branches before even entering them; and P vs NP divides what computers solve fast from what only verifies fast.",keyTakeaways:["Backtracking uses DFS on a State-Space Tree with a Feasibility check to find ALL/first valid solutions (N-Queens O(N!), Sum of Subsets O(2^N), Hamiltonian Circuit O(N!)).","Branch & Bound uses a Priority Queue / BFS with Bounding Functions (c_hat upper bound, u integer bound) to prune non-optimal branches on Optimization problems (LCBB 0/1 Knapsack, TSP).","Randomized Algorithms split into Las Vegas (ALWAYS correct, expected runtime e.g. Randomized QuickSort O(n log n)) and Monte Carlo (fixed deterministic runtime O(k), tiny error probability (1/2)^k).","Rabin-Karp matches string patterns via rolling hash t_{s+1} = (d(t_s - T[s+1]*h) + T[s+m+1]) mod q in O(n+m) average (verify characters on hash hits to discard Spurious Hits).","Complexity Classes: P (poly-time solvable) <= NP (poly-time verifiable); NP-Complete = NP intersect NP-Hard (e.g. SAT, Vertex Cover, Hamiltonian Cycle, 0/1 Knapsack). 2-Approx Vertex Cover picks edge (u,v) and adds BOTH."],conceptSteps:[{title:"1. Backtracking: N-Queens, Sum of Subsets & Hamiltonian Cycle",analogy:"Think of Sudoku or a dark maze: place one move if `isSafe`, dive deeper recursively, and if every move below hits a dead wall, erase your last move (backtrack!) and try the next choice.",explanation:"Backtracking searches a **State-Space Tree** in **DFS** order guided by a **Feasibility Function**: (1) **N-Queens** places queen `row` in column `c = 0..N-1` only if no prior queen shares `col[c]` or diagonals (`row - col` / `row + col`). `N=1` has 1 trivial solution; `N=2, 3` have 0; `N=4` yields `(2,4,1,3)` and `(3,1,4,2)` (`O(N!)`). (2) **Sum of Subsets** explores include/exclude branches `W` to hit target `M`, pruning whenever `sum > M` or `sum + remaining < M` (`O(2^N)`). (3) **Hamiltonian Circuit** extends path `x[0..k]` via edges unused so far and checks closing edge back to start.",snippet:`bool isSafe(const vector<int>& board, int row, int col) {
    for (int r = 0; r < row; r++) {
        int c = board[r];
        if (c == col || abs(r - row) == abs(c - col)) return false;
    }
    return true;
}`,symbolBreakdown:[{symbol:"abs(r - row) == abs(c - col)",meaning:"Diagonal attack test: two squares share a diagonal iff |dr| == |dc|"},{symbol:"Backtracking vs B&B",meaning:"Backtracking uses DFS + feasibility (decision/all solutions); B&B uses BFS/LC + bounding (optimization)"}],rememberHook:"Queen diagonal formula: `|row1 - row2| == |col1 - col2|`! And remember `N=2` and `N=3` Queens are impossible."},{title:"2. Branch & Bound: Live/E/Dead Nodes, LCBB Knapsack & TSP",analogy:"If your best holiday package found so far costs $500, and entering Road B already guarantees a minimum toll of $550 (even optimistically!), don't walk down Road B — kill (prune) that whole subtree right at the gate!",explanation:"In State-Space Trees, a **Live Node** is generated but unexpanded; the **E-Node** is currently expanding; a **Dead Node** is finished or killed by a **Bounding Function**. **Least-Cost Branch & Bound (LCBB)** uses a Priority Queue to expand the most promising node first. For **0/1 Knapsack LCBB**, sort items by `v/w` ratio and compute each node's fractional upper bound `c_hat` (and integer lower bound `u`); any subtree whose optimistic bound cannot beat `maxProfit` gets pruned immediately. Similarly **TSP Branch & Bound** reduces cost matrix rows/cols to compute lower bounds at each city step.",snippet:`// 0/1 Knapsack B&B Upper Bound (Fractional completion from current node u):
// bound(u) = u.profit + fractional fill of remaining capacity W - u.weight
// If (v.bound > maxProfit) Q.push(v);   // else KILL (prune) subtree!`,symbolBreakdown:[{symbol:"E-node vs Live vs Dead",meaning:"E-node = currently expanding; Live = waiting in queue; Dead = pruned or finished"},{symbol:"Optimization Only",meaning:"Branch & Bound strictly targets optimization problems using cost/utility bounds"}],rememberHook:'Backtracking = DFS + Feasibility ("Can this still work?"). Branch & Bound = Priority Queue + Bounding ("Can this beat my best score?").'},{title:"3. Randomization (Las Vegas / Monte Carlo) & Rabin-Karp",analogy:"Las Vegas bets until it ALWAYS wins (runtime varies, answer never lies); Monte Carlo walks out after `k` rounds (runtime fixed, answer mostly right). Rabin-Karp checks sliding windows by hashing numbers instead of letters!",explanation:"**Randomized QuickSort** picks a random pivot in `[p..r]`, achieving **O(n log n) expected time** on every input (a **Las Vegas** algorithm). Similarly the **Hiring Problem** (`O(n * c_i + m * c_h)`) drops average hires `m` from worst-case `n` down to `O(log n)` when candidates arrive in random permutation. **Rabin-Karp String Matching** computes pattern hash `p` and sliding text hash `t_{s+1} = (d * (t_s - T[s]*h) + T[s+m]) mod q` (`h = d^(m-1) mod q`). Whenever `p == t_s`, compare characters to distinguish an **Exact Match** from a **Spurious Hit** (hash collision mod `q`).",snippet:`// Rabin-Karp Rolling Hash Slide (base d, prime q):
t = (d * (t - (int)T[s] * h) + (int)T[s + m]) % q;
if (t < 0) t += q;   // C++ % can return negative after subtraction! Always wrap!`,symbolBreakdown:[{symbol:"Las Vegas vs Monte Carlo",meaning:"LV: always exact, expected time. MC: bounded time O(k), error probability e.g. (1/2)^k"},{symbol:"Spurious Hit",meaning:"Window hash matches pattern hash mod q, yet characters differ -> verify loop catches it"}],rememberHook:"Remember `if (t < 0) t += q;` in C++ Rabin-Karp — subtraction inside `% q` goes negative unless re-wrapped!"},{title:"4. Complexity Classes (P, NP, NP-Hard, NP-Complete) & Vertex Cover",analogy:"Solving a jigsaw puzzle might take forever (`NP`), yet checking whether a completed puzzle actually forms the picture takes 2 seconds (`polynomial verifier`). **NP-Complete** is the master skeleton key: crack ONE in polynomial time and EVERY problem in `NP` cracks (`P = NP`)!",explanation:'**Class P** = decision problems solvable in deterministic polynomial time `O(n^k)` (Sorting, Searching, MST, Dijkstra). **Class NP** = decision problems whose proposed solution ("certificate") can be **verified** in polynomial time (every P problem sits inside `NP`: `P <= NP`). **NP-Hard** = problems at least as hard as every problem in `NP`. **NP-Complete (NPC)** = problems in BOTH `NP` and `NP-Hard`: **Boolean Satisfiability (SAT)**, **0/1 Knapsack (Decision)**, **Hamiltonian Cycle**, and **Vertex Cover**. Because no poly-time exact algorithm is known for NPC, **Approximation Algorithms** guarantee near-optimal poly-time bounds — e.g. `Approx-Vertex-Cover` picks any uncovered edge `(u, v)`, adds **BOTH `u` and `v`** to cover `C`, and removes incident edges, guaranteeing `|C| <= 2 * |C*|`!',snippet:`// 2-Approximation Vertex Cover:
// Pick uncovered edge (u, v) -> add BOTH u and v to C -> remove edges touching u or v.
// Why 2x bound? Any optimal cover MUST pick at least 1 of {u, v} for every matched edge!`,symbolBreakdown:[{symbol:"NPC = NP ∩ NP-Hard",meaning:"Hardest problems in NP; solving one in poly-time proves P = NP"},{symbol:"SAT / VC / HamCycle",meaning:"Core exam NP-Complete problems from Unit 5"}],rememberHook:"P = Solve Fast; NP = Verify Fast; NPC = Hardest in NP (SAT, Vertex Cover, Ham-Cycle). Vertex Cover approx adds BOTH endpoints for a 2x guarantee!"}],memoryHooks:[{question:"In Rabin-Karp (`Text = 31415926535, Pattern = 26, Q = 11`), what is a Spurious Hit?",answer:"A window like `15`, `59`, or `92` whose `mod 11` hash equals `26 mod 11 = 4`, yet its actual digits are not `26`!"},{question:"Why are `N = 2` and `N = 3` impossible in N-Queens?",answer:"On 2x2 or 3x3 boards, placing queens without sharing rows, columns, or diagonals leaves too few safe squares for all N queens."},{question:"State the 1-line difference between Las Vegas and Monte Carlo randomized algorithms.",answer:"Las Vegas always produces the right answer (random runtime); Monte Carlo finishes in deterministic time (small chance of wrong answer)."}],predictBeforeRun:{prompt:"Suppose `Approx-Vertex-Cover` runs on a single edge `1 -- 2` (`|C*| = 1`). Why does the algorithm output `{1, 2}` of size `2` instead of picking just `1`?",brokenCode:"// Suppose we greedily add BOTH endpoints u and v of uncovered edge (u, v):",fixedCode:"// Adding BOTH endpoints guarantees at most 2 * |C*| on ANY graph, because optimal C* needs >= 1 endpoint per chosen disjoint edge.",options:["It makes a mistake and fails to cover the graph","Picking both endpoints guarantees covering the edge without solving NP-Hard choices, keeping size <= 2 * OPT across all graphs","Adding only u always produces optimal vertex cover on general graphs","Complexity becomes O(2^V)"],correctIndex:1,explanation:"Choosing an arbitrary edge's endpoints picks a disjoint matching of edges; even the optimal cover `C*` had to pick at least 1 vertex from every matched pair, so adding both (`2` per pair) can never exceed `2 * |C*|` while running in polynomial `O(V + E)` time!"},visualizerSteps:[{step:1,line:1,caption:"4-Queens Backtracking places Q1 at `(row=1, col=1)`: Row 2 dead-ends at `(2,3)` and `(2,4)` -> backtracks all the way to Row 1!",codeExcerpt:"board[0] = 0 -> dead end at row 2; backtrack board[0] = 1;",cells:[{id:"q1",name:"Q1 (dead)",type:"pos",value:"row 1, col 1 -> backtrack",address:"0xA000",region:"ub",note:"No safe row 3/4 completion"},{id:"q1ok",name:"Q1 (ok)",type:"pos",value:"row 1, col 2",address:"0xA004",region:"stack",note:"Next column shift"}]},{step:2,line:2,caption:"First 4-Queens solution discovered: `(2, 4, 1, 3)` — and second symmetrical solution `(3, 1, 4, 2)`!",codeExcerpt:"Solution 1: [2, 4, 1, 3] | Solution 2: [3, 1, 4, 2]",cells:[{id:"s1",name:"sol 1",type:"int[4]",value:"[2, 4, 1, 3]",address:"0xA020",region:"heap",note:"Zero row/col/diag conflicts"},{id:"s2",name:"sol 2",type:"int[4]",value:"[3, 1, 4, 2]",address:"0xA030",region:"heap"}]}],parsons:{prompt:"Order the recursive N-Queens Backtracking solver lines (trying `col = 0 .. N - 1` at `row`):",lines:["if (row == n) { count++; return; }","for (int col = 0; col < n; col++) {","    if (isSafe(board, row, col)) {","        board[row] = col;","        solve(board, row + 1, n, count);","    }","}"],correctOrder:[0,1,2,3,4,5,6],hint:"Check base case row == n first, then iterate columns 0..n-1, test isSafe, assign board[row] = col, and recurse row + 1."},challenge:{title:"Backtracking Lab: N-Queens Solver (Count & First Placement)",prompt:"Read one integer `n` (`1 <= n <= 10`). Use **Backtracking** to explore all valid N-Queens placements (row `0 .. n-1`, column `0 .. n-1` in lexicographical order) such that no two queens share the same column or diagonal. Print:\nLine 1: `Count: <totalSolutions>`\nLine 2: `First:` followed by space-separated **1-indexed** column positions of the lexicographically first solution (e.g. `First: 2 4 1 3` for `n=4`), or `First: none` if `Count` is `0` (`n=2` or `n=3`).",starterFiles:{"main.cpp":`#include <iostream>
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
}`,bugTag:"signed-overflow"},feynman:{question:"Distinguish Backtracking from Branch & Bound, contrast Las Vegas vs Monte Carlo algorithms, and explain P, NP, NP-Hard, and NP-Complete in plain English.",rubricKeywords:["DFS","bounding","Las Vegas","Monte Carlo","verify","NP-Complete"],sampleChecklist:["Backtracking searches DFS with feasibility checks (all solutions); Branch & Bound searches optimization trees with bounding functions in a priority queue to prune suboptimal subtrees.","Las Vegas is always right with expected runtime; Monte Carlo finishes in deterministic time with small error probability.","P solves in polynomial time; NP verifies certificates in polynomial time; NP-Complete sits in both NP and NP-Hard (SAT, Vertex Cover, Hamiltonian Cycle)."]},drawers:{oaPatterns:["Bitmasking diagonals (`cols`, `diag1`, `diag2`) cuts N-Queens `isSafe()` from O(N) down to O(1) per cell!","KMP uses an O(m) LPS prefix table to guarantee strict O(n+m) worst-case string search without Rabin-Karp spurious collisions."],underTheHood:["Production SAT solvers (CDCL) combine Backtracking with conflict-driven clause learning and unit propagation to solve millions of Boolean variables despite worst-case NP-Completeness."]}}],o=[{id:"ch-41",chapterNumber:13,trackId:11,language:"python",title:"Data Science Lifecycle, NumPy Linear Algebra & Random Sampling",subtitle:"6-step DS process, 4 Vs of Big Data, strides/stack/split/where & np.linalg / np.random",mentalModel:"Think of NumPy arrays as super-powered memory grids: slicing creates a zero-copy camera lens over the same RAM (`strides`), `np.linalg` solves whole systems of linear equations in one C-accelerated call, and `np.where` acts as a vectorized `if/else` across millions of cells at once.",keyTakeaways:["The 6-step Data Science workflow runs sequentially (with feedback loops): Set Goal -> Retrieve Data -> Data Preparation (Cleansing/Integrating/Transforming) -> Data Exploration (EDA) -> Data Modeling -> Presentation & Automation.","Big Data is characterized by the **4 Vs**: **Volume** (terabytes+), **Velocity** (real-time streams), **Variety** (structured/text/video), and **Veracity** (noise/accuracy).","`ndarray` performance comes from `strides` (byte jumps to next row/col) and zero-copy views (`base`), while `concatenate`, `vstack`/`hstack`, `split`/`hsplit`/`vsplit`, `where`, and `sort` reshape data cleanly.","`np.linalg` handles matrix algebra (`matrix_rank`, `trace`, `det`, `inv`, `solve`, `eig`) and `np.random` samples distributions (`choice`, `normal`, `binomial`, `poisson`, `uniform`)."],conceptSteps:[{title:"1. The 6-Step Data Science Process & 4 Vs of Big Data",analogy:"Cooking without preparing ingredients ruins the dish — in Data Science, Step 3 (Data Preparation) consumes ~80% of real engineering time before Modeling even begins!",explanation:"Every end-to-end project follows 6 structured stages: (1) Define Research Goal & Project Charter, (2) Retrieve internal/external data, (3) **Data Preparation** (handle missing values, outliers, duplicates, join schemas, normalize units), (4) **Exploratory Data Analysis (EDA)** via plots and stats, (5) **Data Modeling** (train/test ML models), and (6) **Presentation & Automation**. Scale brings the **4 Vs**: Volume, Velocity, Variety, and Veracity.",snippet:`stages = [
    "1. Research Goal", "2. Data Retrieval",
    "3. Data Preparation (Clean/Join/Transform)",
    "4. EDA", "5. Modeling", "6. Present & Automate"
]
print("Most time-intensive:", stages[2])`,symbolBreakdown:[{symbol:"Data Preparation",meaning:"Cleansing, outlier handling, merging & transforming raw fields"},{symbol:"4 Vs",meaning:"Volume, Velocity, Variety, Veracity"},{symbol:"EDA",meaning:"Graphical & statistical exploration before fitting any model"}],rememberHook:"Goal -> Retrieve -> Prepare (80% effort!) -> EDA -> Model -> Present."},{title:"2. NumPy Internals: strides, nbytes, Transpose (.T), Stack & Split",analogy:"`arr.T` does not physically rearrange RAM — it just swaps the `strides` tuple (row-step vs column-step) instantaneously!",explanation:"An `ndarray` tracks `shape`, `dtype`, `nbytes` (`size * itemsize`), and `strides` (how many bytes to jump along each axis). Combining arrays uses `np.concatenate((a, b), axis=0/1)` or helpers `np.vstack` (rows) / `np.hstack` (columns). Splitting uses `np.split` (exact equal parts) or `np.array_split` (handles uneven sizes without crashing), plus `np.where(cond, x, y)` for fast vectorized branching.",snippet:`import numpy as np

a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6]])
stacked = np.vstack((a, b))          # 3x2 vertical stack
parts = np.array_split(stacked, 2)   # Uneven split OK!
flagged = np.where(a > 2, 1, 0)      # Vectorized if/else
print(stacked.shape, a.nbytes, flagged.tolist())`,symbolBreakdown:[{symbol:"a.strides",meaning:"Bytes stepped per dimension (enables zero-copy views & .T)"},{symbol:"np.vstack / np.hstack",meaning:"Stack arrays vertically (axis 0) or horizontally (axis 1)"},{symbol:"np.where(c, T, F)",meaning:"Element-wise vectorized ternary selection"}],rememberHook:"`np.split` throws `ValueError` on uneven splits; `np.array_split` never fails!"},{title:"3. NumPy Linear Algebra: np.linalg (det, inv, solve, rank & eig)",analogy:"Never invert a matrix with `inv(A) @ b` just to solve $Ax = b$ when `np.linalg.solve(A, b)` is faster and much more numerically accurate!",explanation:"Linear algebra drives regression, PCA, and neural networks. `np.trace(A)` sums the main diagonal, `np.linalg.matrix_rank(A)` finds independent rows/columns, `np.linalg.det(A)` checks invertibility (`det == 0` means Singular!), `np.linalg.inv(A)` computes $A^{-1}$, `np.linalg.matrix_power(A, k)` raises $A^k$, and `np.linalg.eig(A)` returns `(eigenvalues, eigenvectors)`.",snippet:`import numpy as np

A = np.array([[2.0, 1.0], [1.0, 3.0]])
b = np.array([5.0, 10.0])

print("Rank:", np.linalg.matrix_rank(A))  # 2
print("Det:", round(np.linalg.det(A), 2))# 5.0
x = np.linalg.solve(A, b)                # [1., 3.]
vals, vecs = np.linalg.eig(A)
print("Solve:", x, "Eigenvals:", np.round(vals, 2))`,symbolBreakdown:[{symbol:"np.linalg.det(A)",meaning:"Determinant — near 0 means singular / non-invertible matrix"},{symbol:"np.linalg.solve(A, b)",meaning:"Solves linear system Ax = b accurately without explicit inv()"},{symbol:"np.linalg.eig(A)",meaning:"Returns eigenvalues and unit eigenvectors"}],rememberHook:"If `abs(det(A)) < 1e-9`, the matrix is Singular and has no unique `solve()` or `inv()`!"},{title:"4. Probability Distributions with np.random (Generator API)",analogy:"Simulating dice (`choice`), coin-flip streaks (`binomial`), or natural heights (`normal`) in 1 line lets you run Monte Carlo experiments cleanly.",explanation:"Modern NumPy recommends `rng = np.random.default_rng(seed)` (reproducible without mutating global RNG state!). Key distributions include `rng.uniform(low, high, size)`, `rng.normal(loc, scale, size)` (Gaussian bell curve), `rng.binomial(n, p, size)` (successes in $n$ trials), `rng.poisson(lam, size)` (event arrivals per window), `rng.exponential(scale, size)` (wait times), and `rng.choice(arr, size, replace=False)` (sampling without replacement).",snippet:`import numpy as np

rng = np.random.default_rng(42)
heights = rng.normal(loc=170.0, scale=6.0, size=4)
flips = rng.binomial(n=10, p=0.5, size=3)
sample = rng.choice(["A", "B", "C", "D"], size=2, replace=False)
print(np.round(heights, 1), flips, sample)`,symbolBreakdown:[{symbol:"default_rng(seed)",meaning:"Modern reproducible NumPy random number generator"},{symbol:"normal(loc, scale)",meaning:"Gaussian distribution with mean=loc and std=scale"},{symbol:"choice(..., replace=False)",meaning:"Unique random draw without duplicate picks"}],rememberHook:"Always pass a fixed seed (`default_rng(42)`) in experiments so results stay reproducible!"}],memoryHooks:[{question:"What are the 4 Vs of Big Data?",answer:"Volume, Velocity, Variety, Veracity."},{question:"What happens if `np.linalg.det(A) == 0` and you call `np.linalg.inv(A)`?",answer:"`LinAlgError: Singular matrix` — rows are linearly dependent so rank < n."},{question:"Why prefer `np.split` vs `np.array_split`?",answer:"`split` fails if array length is not evenly divisible; `array_split` distributes remainder cleanly."}],predictBeforeRun:{prompt:"What does `np.where(np.array([2, -5, 8, 0]) > 0, 1, -1)` produce?",brokenCode:`import numpy as np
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
parts = np.array_split(np.arange(5), 2)`,bugTag:"python-logic"},feynman:{question:"Explain the 6 steps of the Data Science lifecycle, why `np.linalg.solve` beats explicit `inv()`, and how `np.where` + `strides` make NumPy fast.",rubricKeywords:["prepare","eda","strides","determinant","singular","where"],sampleChecklist:["Goal -> Retrieve -> Data Preparation -> EDA -> Modeling -> Presentation/Automation.","det == 0 means Singular (no unique inverse); solve(A, b) is numerically more accurate than inv(A) @ b.","strides let views and transposes reuse the same RAM buffer with zero copies."]},drawers:{oaPatterns:['Check `arr.flags["OWNDATA"]` or `arr.base is not None` to test whether a NumPy slice is sharing memory with a parent array!'],underTheHood:["NumPy calls BLAS/LAPACK routines in C/Fortran inside `np.linalg` — releasing Python overhead entirely during matrix solves."]}},{id:"ch-42",chapterNumber:14,trackId:11,language:"python",title:"Debugging (pdb), Testing (unittest), JSON Schemas & IEEE-754 Floats",subtitle:"pdb commands, unittest.TestCase & fixtures, python -m venv, JSON validation & Decimal math",mentalModel:"Printing `print(x)` is guessing in the dark; `pdb` freezes time inside a crashing stack frame so you can inspect variables live, `unittest` builds a repeatable safety net, and `Decimal` stops binary floating-point rounding (`0.1 + 0.2 = 0.30000000000000004`) from ruining money math!",keyTakeaways:["Know the 3 bug classes: **Syntax Errors** (caught at parse time), **Runtime Errors / Exceptions** (`ZeroDivisionError`, `KeyError`), and **Logical Bugs** (runs cleanly but wrong answer!).","`pdb` (`breakpoint()`) inspects live execution: `n` (**n**ext line over calls), `s` (**s**tep into function), `c` (**c**ontinue), `l` (**l**ist source), `w` (**w**here stack trace), `p expr` (**p**rint), and `pdb.pm()` for post-mortem after a crash.","`unittest.TestCase` organizes checks into `test_*` methods using `assertEqual`, `assertRaises`, and per-test `setUp()` / `tearDown()` fixtures; isolate dependencies per project with `python -m venv .venv`.",'IEEE-754 binary floats cannot represent `0.1` or `0.2` exactly: NEVER write `0.1 + 0.2 == 0.3`! Compare floats with `math.isclose(a, b)` or use `decimal.Decimal("0.1")` for exact financial totals.'],conceptSteps:[{title:"1. Debugging with pdb & Post-Mortem Inspection",analogy:"When a plane crashes, investigators read the black-box recorder (`pdb.pm()`); when stepping live, `n` hops over subroutines while `s` dives inside them.",explanation:"Insert `breakpoint()` (built-in since Python 3.7, replaces old `import pdb; pdb.set_trace()`) or launch scripts under the debugger via `python -m pdb app.py`. Inside `(Pdb)`, remember the core letters: `n` (next line), `s` (step into), `r` (return out of current function), `c` (continue to next breakpoint), `w` (where — prints call stack), `p var` (evaluate/print), and `q` (quit).",snippet:`# Cheat sheet inside (Pdb) prompt:
# n -> step OVER function call to next line
# s -> step INTO function call body
# w -> print full call stack (Where am I?)
# p total -> print expression value live
# c -> continue until next breakpoint()
def calc_discount(price, pct):
    # breakpoint()
    return price * (1 - pct / 100.0)
print(calc_discount(200, 15))`,symbolBreakdown:[{symbol:"breakpoint()",meaning:"Drops execution into interactive pdb debugger prompt"},{symbol:"n vs s",meaning:"n executes current line stepping OVER calls; s enters INSIDE the call"},{symbol:"pdb.pm()",meaning:"Post-mortem debug at the exact traceback frame after a crash"}],rememberHook:"`n` steps over, `s` steps into, `w` shows stack frames, `c` continues!"},{title:"2. Automated Testing with unittest & Virtual Environments (venv)",analogy:"`venv` gives every project its own clean toolbox so upgrading Pandas for Project B never breaks Project A!",explanation:"Create an isolated environment with `python -m venv .venv` (never pollute global system Python!). In `unittest`, subclass `unittest.TestCase`: methods MUST start with `test_`! `setUp()` runs fresh before EVERY test method (great for temp DBs/objects) and `tearDown()` cleans up after. Use `self.assertEqual(got, exp)`, `self.assertTrue(...)`, and `with self.assertRaises(ValueError): ...`.",snippet:`import unittest

class TestMath(unittest.TestCase):
    def setUp(self):
        self.nums = [10, 20, 30]

    def test_sum(self):
        self.assertEqual(sum(self.nums), 60)

    def test_zero_div(self):
        with self.assertRaises(ZeroDivisionError):
            _ = 10 / 0

suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestMath)
print("Tests loaded:", suite.countTestCases())`,symbolBreakdown:[{symbol:"python -m venv env",meaning:"Creates isolated project-local Python + pip environment"},{symbol:"setUp(self)",meaning:"Fixture hook executed freshly before every test_* method"},{symbol:"assertRaises(Exc)",meaning:"Passes ONLY if the expected exception is thrown"}],rememberHook:"Only methods named `test_*` get executed by `unittest`! Always isolate setup in `setUp()`."},{title:"3. JSON Parsing & Schema Validation Boundaries",analogy:"External JSON is untrusted baggage at airport security: `json.loads()` only checks syntax (`{}` matches), NOT whether required fields or positive numbers exist!",explanation:'`json.loads(text)` raises `json.JSONDecodeError` on malformed syntax (single quotes, trailing commas, unclosed braces). After parsing succeeds, ALWAYS validate the **schema** manually (or with libraries like `jsonschema`/`pydantic`): verify expected container type (`isinstance(data, list)`), required keys (`"price" in item`), exact field types (beware `isinstance(True, int)` is `True` in Python — check `not isinstance(x, bool)`!), and domain bounds (`qty >= 1`).',snippet:`import json

raw = '[{"item": "Book", "qty": 2}]'
data = json.loads(raw)
valid = isinstance(data, list) and all(
    isinstance(d, dict) and isinstance(d.get("qty"), int)
    and not isinstance(d.get("qty"), bool) and d["qty"] >= 1
    for d in data
)
print("Valid JSON payload:", valid)`,symbolBreakdown:[{symbol:"json.loads(s)",meaning:"Parses JSON string into Python dicts/lists/primitives"},{symbol:"not isinstance(x, bool)",meaning:"Crucial check because bool inherits from int in Python!"},{symbol:"JSONDecodeError",meaning:"Exception thrown on invalid JSON syntax"}],rememberHook:"In Python, `isinstance(True, int)` is `True`! Always reject booleans when validating integer schemas."},{title:"4. IEEE-754 Floating-Point Limits, math.isclose & Decimal",analogy:"Just like `1/3` repeats forever in base-10 (`0.3333...`), `0.1` repeats forever in base-2 binary (`0.000110011...`) — storing a rounded approximation!",explanation:'Standard floats use 64-bit IEEE-754 binary fractions. Consequently, `0.1 + 0.2 == 0.30000000000000004` (`0.1 + 0.2 == 0.3` evaluates to `False`!). Never test monetary equality with raw float `==`. Use `math.isclose(a, b, rel_tol=1e-9)` for scientific floats, or `from decimal import Decimal` initialized from **strings** (`Decimal("0.1")`, NEVER `Decimal(0.1)`!) for exact decimal arithmetic.',snippet:`import math
from decimal import Decimal

print("Float == :", (0.1 + 0.2) == 0.3)          # False!
print("isclose  :", math.isclose(0.1 + 0.2, 0.3))# True
print("Decimal  :", Decimal("0.1") + Decimal("0.2") == Decimal("0.3")) # True`,symbolBreakdown:[{symbol:"math.isclose(a, b)",meaning:"Safe tolerance-based float comparison"},{symbol:'Decimal("0.1")',meaning:"Exact base-10 decimal arithmetic (must pass string!)"},{symbol:"IEEE-754",meaning:"Hardware binary float standard where 0.1 + 0.2 != 0.3"}],rememberHook:'Pass STRINGS to `Decimal("0.1")`; passing `Decimal(0.1)` copies the binary float error right into Decimal!'}],memoryHooks:[{question:"What is the difference between `n` and `s` in `pdb`?",answer:"`n` executes the line stepping over function calls; `s` steps inside the called function body."},{question:"Why does `(0.1 + 0.2) == 0.3` return `False` in Python?",answer:"IEEE-754 binary floats cannot store 0.1 or 0.2 cleanly, resulting in `0.30000000000000004`."},{question:"Why check `not isinstance(x, bool)` when validating `int` in JSON?",answer:"Because `bool` is a subclass of `int` (`isinstance(True, int) == True`)!"}],predictBeforeRun:{prompt:'What does `isinstance(True, int) and Decimal("0.1") + Decimal("0.2") == Decimal("0.3")` evaluate to?',brokenCode:`from decimal import Decimal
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
        self.assertTrue(math.isclose(0.1 + 0.2, 0.3))`,bugTag:"python-logic"},feynman:{question:'Explain `pdb` navigation (`n` vs `s` vs `w`), why `unittest` requires `test_*` methods, and why financial code MUST use `Decimal("...")` instead of binary `float`.',rubricKeywords:["pdb","step","unittest","ieee","decimal","schema"],sampleChecklist:["n steps over calls, s steps into calls, w shows the stack traceback.","unittest discovers methods prefixed with test_ and runs setUp before each.",'Binary IEEE-754 floats cannot represent 0.1 exactly; Decimal("0.1") avoids rounding error.']},drawers:{oaPatterns:["In interviews, if asked how to test code throwing an exception, cite `with self.assertRaises(ValueError): ...` — NEVER write bare `try/except` inside tests where forgetting `self.fail()` hides missing errors!"],underTheHood:['Python runs `bool` as `class bool(int)` (`True == 1`, `False == 0`) — which is why `isinstance(True, int)` is `True` and JSON `{"qty": true}` sneaks past naive `isinstance(q, int)` checks!']}},{id:"ch-43",chapterNumber:15,trackId:11,language:"python",title:"Pandas GroupBy, Feature Encoding, Big Data Patterns & EDA Plots",subtitle:"split-apply-combine, Nominal vs Ordinal/One-Hot Encoding, Dask/Sparse/MapReduce & Matplotlib EDA",mentalModel:"Think of `groupby` as **Split -> Apply -> Combine**: slice a table into mini-tables per category, summarize each mini-table (`mean`, `count`), and glue the summaries back together. And think of **One-Hot Encoding** as turning text categories into binary indicator columns — dropping 1 redundant column to avoid the Dummy Variable Trap!",keyTakeaways:['`df.groupby("col").agg(["count", "mean"])` implements **Split-Apply-Combine**, transforming group columns into the result index (call `.reset_index()` if you need flat columns).',"Encode categorical features carefully: **Ordinal** (`Low < Med < High`) maps to ordered numbers `[0, 1, 2]`, while **Nominal** (`Chennai`, `Delhi`, `Mumbai`) MUST use **One-Hot Encoding** (`pd.get_dummies(col, drop_first=True)`) so ML models don't invent fake ordering or suffer multicollinearity (**Dummy Variable Trap**).","When data exceeds RAM, use **chunking / out-of-core tools (`Dask`, `bcolz`)**, **online mini-batch algorithms**, **MapReduce**, or **sparse matrices** (storing only non-zero entries).","EDA classifies plots into **Univariate** (1 variable: `hist`, `box`), **Bivariate** (2 variables: `scatter`, grouped `bar`), and **Multivariate** (3+ variables: `subplot` grids, pairplots, colored scatter)."],conceptSteps:[{title:"1. Pandas GroupBy (Split-Apply-Combine) & Handling Missing Values",analogy:"Sorting exam papers into separate piles by Department (`Split`), averaging each pile (`Apply`), and writing a summary report table (`Combine`).",explanation:'Before aggregating, fix missing `NaN` values cleanly: use `pd.to_numeric(s, errors="coerce")` to turn bad strings like `"NA"` into `NaN`, then impute with `df["col"].fillna(df["col"].mean())` or drop broken rows with `df.dropna()`. Then call `df.groupby("dept")["salary"].agg(["count", "mean"])`.',snippet:`import pandas as pd

df = pd.DataFrame({
    "dept": ["Eng", "Eng", "Sales"],
    "sal": [120.0, 200.0, None]
})
df["sal"] = df["sal"].fillna(df["sal"].mean())
summary = df.groupby("dept")["sal"].agg(["count", "mean"])
print(summary)`,symbolBreakdown:[{symbol:"pd.to_numeric(..., coerce)",meaning:"Converts bad text strings cleanly to NaN instead of crashing"},{symbol:"fillna(val)",meaning:"Replaces NaN entries with mean, median, or domain default"},{symbol:"groupby(k).agg([...])",meaning:"Runs multiple aggregates per group cleanly in one pass"}],rememberHook:"Split by key -> Apply aggregate (`count`, `mean`, `sum`) -> Combine sorted groups!"},{title:"2. Nominal vs Ordinal Encoding & The Dummy Variable Trap",analogy:"Encoding `{Red=1, Green=2, Blue=3}` tricks a model into thinking `Blue > Red` and `Average(Red, Blue) == Green` — nonsense! One-Hot gives each Nominal color its own 0/1 switch.",explanation:"**Ordinal** categories have true rank (`Small < Medium < Large` -> `0, 1, 2`). **Nominal** categories have NO order (`Chennai`, `Delhi`, `Mumbai`). Use `pd.get_dummies(series, drop_first=True)` for One-Hot Encoding: with $K$ unique cities, keeping $K-1$ columns prevents exact collinearity (**Dummy Variable Trap** where $c_1 + c_2 + c_3 = 1$ always!).",snippet:`import pandas as pd

cities = pd.Series(["Chennai", "Delhi", "Mumbai", "Chennai"])
# 3 cities -> drop_first=True emits 2 columns (Delhi, Mumbai)
# When both are 0, model knows city == Chennai!
ohe = pd.get_dummies(cities, drop_first=True, dtype=int)
print(list(ohe.columns), ohe.shape)`,symbolBreakdown:[{symbol:"Ordinal",meaning:"Ordered categories (map cleanly to 0, 1, 2...)"},{symbol:"Nominal",meaning:"Unordered labels -> require One-Hot binary columns"},{symbol:"drop_first=True",meaning:"Drops 1 of K columns to avoid Dummy Variable Trap collinearity"}],rememberHook:"K distinct Nominal categories -> `K` full dummy columns OR `K - 1` with `drop_first=True`!"},{title:"3. Scaling Beyond RAM: Out-of-Core, Sparse, Dask & MapReduce",analogy:"You don't try to swallow a whole buffet in one bite — read huge CSVs in streaming **chunks** or store mostly-zero matrices as coordinate pairs (**Sparse**)!",explanation:"Standard Pandas loads the entire dataset into RAM. For gigabyte+ datasets: (1) **Chunking & Mini-Batch Online Learning** (`pd.read_csv(..., chunksize=10000)` or `partial_fit`), (2) **Compressed columnar / parallel frameworks** (`bcolz`, `Dask` lazy task graphs), (3) **MapReduce** (parallel `Map` emission per shard + shuffle + `Reduce` merge), and (4) **Sparse Matrices** (CSR/COO storing only `(row, col, non_zero_val)`).",snippet:`# Concept: Sparse representation vs Dense storage
dense = [0, 0, 0, 9, 0, 0, 0, 4, 0, 0]
sparse_pairs = [(i, v) for i, v in enumerate(dense) if v != 0]
print("Stored pairs only:", sparse_pairs) # [(3, 9), (7, 4)]`,symbolBreakdown:[{symbol:"Dask / bcolz",meaning:"Chunked/compressed out-of-core arrays exceeding physical RAM"},{symbol:"MapReduce",meaning:"Distributed Map -> Shuffle-by-Key -> Reduce aggregation"},{symbol:"Sparse Matrix",meaning:"Skips zeros to cut RAM 10x–1000x on NLP / recommendation data"}],rememberHook:"Out-of-memory fix toolkit: Chunking + Online Learning, Dask/bcolz, Sparse matrices, MapReduce."},{title:"4. Matplotlib & DataFrame EDA (Univariate, Bivariate, Multivariate)",analogy:"Always visualize distributions before computing summary metrics — two completely different datasets (**Anscombe's Quartet**) can share identical mean and variance!",explanation:'In `matplotlib.pyplot as plt`, create figures with `plt.plot(x, y, marker="o", linestyle="--")`, label axes via `plt.xlabel()`/`plt.ylabel()`/`plt.title()`, enable `plt.grid(True)`, and arrange multi-panel views with `plt.subplot(rows, cols, idx)`. Pandas DataFrames wrap plots cleanly (`df.plot(kind=...)`): **Univariate** (`hist`, `box` for median/IQR/outliers), **Bivariate** (`scatter`, `bar`/`barh`, `line`, `area`, `pie`), and **Multivariate** (hue-colored scatter, correlation heatmaps).',snippet:`# Standard EDA plot taxonomy in Pandas + Matplotlib:
# plt.subplot(1, 2, 1); df["salary"].plot(kind="hist", title="Univariate")
# plt.subplot(1, 2, 2); df.plot(kind="scatter", x="exp", y="salary")
eda_kinds = {"univariate": ["hist", "box"], "bivariate": ["scatter", "bar", "line"]}
print(eda_kinds["univariate"])`,symbolBreakdown:[{symbol:"plt.subplot(r, c, i)",meaning:"Places chart #i inside an r-by-c multi-plot grid"},{symbol:"Univariate (hist/box)",meaning:"Inspects single-column spread, skewness, and outliers"},{symbol:"Bivariate (scatter/bar)",meaning:"Inspects correlation or group differences across 2 columns"}],rememberHook:"`hist`/`box` = 1 variable (Univariate); `scatter`/`bar` = 2 variables (Bivariate)!"}],memoryHooks:[{question:"Why pass `drop_first=True` in `pd.get_dummies()`?",answer:"To drop 1 redundant dummy column out of K categories and prevent the Dummy Variable Trap (perfect multicollinearity)."},{question:"Name 3 techniques for datasets larger than RAM.",answer:"Chunking/online mini-batch learning, Dask/bcolz out-of-core storage, sparse matrices, and MapReduce."},{question:"Which plots diagnose Univariate outliers vs Bivariate correlation?",answer:"`boxplot` / `hist` for Univariate distributions; `scatter` plot for Bivariate correlation."}],predictBeforeRun:{prompt:'If a column `city` has 4 unique values (`["BLR", "CHN", "DEL", "MUM"]`), how many columns does `pd.get_dummies(city, drop_first=True)` return?',brokenCode:`import pandas as pd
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
ohe_cols=1`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Data Leakage, Dummy Trap & Encoding Bugs",context:"Select ALL buggy lines below.",lines:["import pandas as pd",'df["color_id"] = df["color"].map({"Red": 1, "Blue": 2, "Green": 3})','X = pd.get_dummies(df["city"], drop_first=False)','df["sal"] = pd.to_numeric(df["sal"], errors="coerce")','df["sal"] = df["sal"].fillna(df["sal"].mean())'],acceptedLines:[1,2],explanation:"Line 2 forces artificial integer ordering (`Green > Red`) onto a **Nominal** color column (`One-Hot` needed!). Line 3 keeps all `K` dummy columns (`drop_first=False`), creating exact linear dependence (**Dummy Variable Trap**) for linear models!",fixSnippet:'ohe = pd.get_dummies(df[["color", "city"]], drop_first=True)',bugTag:"python-logic"},feynman:{question:"Explain Split-Apply-Combine in `groupby()`, why Nominal columns need One-Hot Encoding with `drop_first=True`, and how `Dask`/Sparse matrices solve datasets larger than RAM.",rubricKeywords:["split","nominal","ordinal","dummy","sparse","univariate"],sampleChecklist:["groupby splits into groups, applies agg functions, and combines results.","Nominal features lack order; drop_first=True removes 1 column to avoid multicollinearity.","Sparse matrices skip zeros, while Dask/chunking process data larger than memory."]},drawers:{oaPatterns:['Notice `groupby("k", as_index=False)` keeps the grouping column as a normal DataFrame column right away instead of pushing it into the row index!'],underTheHood:["Anscombe's Quartet famously has 4 tables with identical mean, variance, and correlation — reminding every engineer to run visual EDA plots alongside numbers."]}},{id:"ch-44",chapterNumber:16,trackId:11,language:"python",title:"Web Backends with Django: MVT, URL Routing, ORM, Forms & CSRF",subtitle:"virtualenv, startproject vs startapp, urls/views, Templates, Middleware, Migrations & CSRF security",mentalModel:"Think of Django **MVT** like a clean restaurant: **`urls.py`** is the host reading the URL and escorting the request to a table; the **View** (Python) fetches ingredients from the **Model** (SQL database via ORM), validates incoming order **Forms** (checking **CSRF** security stamps), and renders the **Template** HTML plate back to the browser!",keyTakeaways:['Django uses **MVT** (**Model-View-Template**): `Model` manages SQL tables via ORM, `View` handles Python business logic (`HttpRequest -> HttpResponse`), and `Template` handles HTML presentation (Django itself plays the "Controller" via URL routing).',"Project setup runs `django-admin startproject mysite` (global settings + root `urls.py`) and `python manage.py startapp blog` (modular feature app registered in `INSTALLED_APPS`).",'Templates use `{{ variable }}` for output (HTML-auto-escaped against XSS!) and `{% if %}...{% endif %}` / `{% for %}...{% endfor %}` tags; every `<form method="post">` MUST embed `{% csrf_token %}` so Middleware blocks forged cross-site POST attacks (**403 Forbidden**).',"Schema updates use two commands: `python manage.py makemigrations` (creates migration diff files from `models.py`) followed by `python manage.py migrate` (executes SQL on the DB); custom field validators raise `ValidationError`."],conceptSteps:[{title:"1. MVT Architecture, startproject vs startapp & Request Lifecycle",analogy:"A **Project** is the whole shopping mall (`settings.py`, root `urls.py`); each **App** (`blog`, `users`) is an individual store plugged into `INSTALLED_APPS`.",explanation:'When an HTTP request arrives: (1) WSGI/ASGI hands it to **Middleware** hooks (sessions, auth, CSRF checks), (2) **`urls.py`** regex/path matcher finds the matching **View** function, (3) the **View** queries **Models** (`Article.objects.filter(...)`), (4) renders a **Template** (`render(request, "list.html", context)`), and returns an `HttpResponse`.',snippet:`# Classic Django project setup & MVT flow:
# $ python -m venv .venv && django-admin startproject shop
# $ python manage.py startapp catalog   (add 'catalog' to INSTALLED_APPS)

# In catalog/urls.py:
# path("items/<int:item_id>/", views.item_detail, name="detail")
mvt = {"Model": "DB ORM", "View": "Request Logic", "Template": "HTML UI"}
print("MVT Core:", mvt["View"])`,symbolBreakdown:[{symbol:"startproject vs startapp",meaning:"Creates site container vs modular reusable feature app"},{symbol:"Middleware",meaning:"Request/response hooks wrapping views (Auth, Security, CSRF)"},{symbol:"render(req, tmpl, ctx)",meaning:"Binds context dict into HTML template and returns HttpResponse"}],rememberHook:"MVC Controller == Django URL Dispatcher + Framework; Django View == MVC Controller logic!"},{title:"2. Templates, Auto-Escaping & CSRF Security (403 Protection)",analogy:"`{% csrf_token %}` acts like an unforgeable cinema ticket stub tied to the user's session — an attacker website cannot guess that secret token when tricking a user's browser into posting!",explanation:"Inside Django HTML templates, `{{ post.title }}` prints escaped variables (neutralizing `<script>` XSS injections!), while `{% for p in posts %} ... {% endfor %}` controls loops. On every POST/PUT/DELETE form, Django's `CsrfViewMiddleware` requires `{% csrf_token %}` — missing tokens immediately reject with HTTP **`403 Forbidden`**.",snippet:`# Example Django template snippet:
html_template = """
<form method="post" action="/create">
  {% csrf_token %}
  {% for field in form %}
    <label>{{ field.label }}</label> {{ field }}
  {% endfor %}
</form>
"""
print("CSRF protected:", "csrf_token" in html_template)`,symbolBreakdown:[{symbol:"{{ expr }}",meaning:"Template variable interpolation (auto-HTML-escaped!)"},{symbol:"{% tag %}",meaning:"Template logic tag (`for`, `if`, `csrf_token`, `extends`)"},{symbol:"{% csrf_token %}",meaning:"Hidden cryptographic token preventing Cross-Site Request Forgery"}],rememberHook:"Double braces `{{ }}` = print variable; brace-percent `{% %}` = logic tag; missing CSRF -> 403!"},{title:"3. Models, ORM Queries & Two-Step Migrations",analogy:"`makemigrations` writes the architectural blueprint (`0001_initial.py`); `migrate` actually pours the concrete SQL tables into SQLite/PostgreSQL!",explanation:"Define tables as Python subclasses of `models.Model` (`CharField`, `IntegerField`, `ForeignKey`, `DateTimeField`). Register models in `admin.py` via `admin.site.register(Article)` to get an instant admin dashboard. After ANY change to `models.py`, run `makemigrations` then `migrate` — skipping `makemigrations` means Django never sees your field edits!",snippet:`# Concept: models.py -> makemigrations -> migrate
class ArticleSchema:
    fields = {"title": "CharField(max_length=120)", "views": "IntegerField(default=0)"}

# Query equivalents in Django ORM:
# Article.objects.filter(views__gte=100).order_by("-views")
print("Fields:", list(ArticleSchema.fields.keys()))`,symbolBreakdown:[{symbol:"models.Model",meaning:"ORM base class mapping Python classes to relational DB tables"},{symbol:"makemigrations",meaning:"Diffs models.py changes into versioned Python migration files"},{symbol:"migrate",meaning:"Executes pending migrations as real SQL DDL on database"}],rememberHook:"Edit `models.py` -> `makemigrations` (record diff) -> `migrate` (apply SQL)!"},{title:"4. Forms & Custom clean() Validators (ValidationError)",analogy:"Never trust HTML `minlength` in the browser (anybody can edit DevTools!) — Forms re-run `is_valid()` and custom `clean_<field>()` on the server before touching the DB.",explanation:'Django `forms.Form` / `ModelForm` validates POST payloads via `form.is_valid()`. Writing a method `def clean_title(self):` inspects `self.cleaned_data["title"]` and throws `forms.ValidationError("...")` if rules fail (e.g., banned words or title too short). Only when `is_valid()` passes does the View save and return HTTP **`201 Created`** / `302 Redirect`.',snippet:`class ValidationError(Exception):
    pass

def validate_article_title(title):
    cleaned = title.strip()
    if len(cleaned) < 3:
        raise ValidationError("Title must be at least 3 chars")
    return cleaned

print("Clean:", validate_article_title("  Django Guide  "))`,symbolBreakdown:[{symbol:"form.is_valid()",meaning:"Runs built-in types + custom clean_* checks -> True/False"},{symbol:"cleaned_data",meaning:"Normalized safe dictionary populated ONLY after validation succeeds"},{symbol:"ValidationError",meaning:"Standard Django exception attaching field-level error messages"}],rememberHook:"CSRF runs FIRST (403 if bad); then Form validation (`400` on `ValidationError`); then Save (`201`)!"}],memoryHooks:[{question:"What is the difference between `makemigrations` and `migrate`?",answer:"`makemigrations` generates Python schema migration files; `migrate` runs their SQL against the DB."},{question:"What HTTP error does Django return on a POST request missing a valid CSRF token?",answer:"`403 Forbidden` (blocked by `CsrfViewMiddleware` before the view even executes!)."},{question:"Contrast `{{ x }}` vs `{% if x %}` in Django Templates.",answer:"`{{ x }}` renders and auto-escapes a variable; `{% ... %}` executes control-flow/template tags."}],predictBeforeRun:{prompt:"Which two commands apply a newly added `published` column in `models.py` to your database?",brokenCode:`# Changed Article(models.Model) by adding: published = models.BooleanField(default=False)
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
404 NOT_FOUND`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Django MVT & Form Security Bugs",context:"Select ALL buggy patterns in this conceptual Django view/template snippet.",lines:['# POST form HTML: <form method="post" action="/pay/">','#     <input name="amount">',"# </form>","def pay_view(request):",'    amt = int(request.POST["amount"])  # accepts negative values & skips Form','    return HttpResponse(f"Paid {amt}")'],acceptedLines:[0,4],explanation:'Line 1 omits `{% csrf_token %}` inside a POST form (fails CSRF protection / causes `403`); Line 5 trusts raw `request.POST["amount"]` without `Form.is_valid()` / non-negative validation (`ValueError` or negative transfer bug!).',fixSnippet:'<form method="post">{% csrf_token %}{{ form.as_p }}</form>',bugTag:"python-logic"},feynman:{question:"Trace a Django POST request from browser URL through Middleware (`csrf_token`), View, Form `ValidationError`, and ORM Models (`makemigrations` vs `migrate`).",rubricKeywords:["mvt","urls","middleware","csrf","makemigrations","migrate"],sampleChecklist:["urls.py maps paths to Views; Models manage SQL via ORM; Templates render auto-escaped HTML.","CsrfViewMiddleware rejects forged POSTs missing csrf_token with 403.","makemigrations creates schema diff files; migrate executes SQL on the database."]},drawers:{oaPatterns:["Classic Backend Interview Q: Why return `redirect()` (`302`) instead of directly rendering HTML after a successful `POST`? To follow the **PRG (Post/Redirect/Get)** pattern so hitting Refresh doesn't charge a user twice!"],underTheHood:["Django's ORM evaluates QuerySets lazily: `qs = Article.objects.filter(...)` triggers ZERO SQL queries until you iterate, slice, or call `len(qs)` / `list(qs)`!"]}}],l=[{id:"ch-45",chapterNumber:17,trackId:12,language:"python",title:"DBMS Architecture, ER Modeling & Relational Keys",subtitle:"ANSI/SPARC 3-schema, Data Independence, ER/EER cardinality/ISA & Referential Integrity",mentalModel:"Think of an **ER Diagram** as the architectural blueprint of a building (Entities = rooms, Attributes = measurements, Relationships = hallways), and the **Relational Model** as pouring those rooms into rigid spreadsheet **Tables** connected by unbreakable **Primary Key -> Foreign Key** locks!",keyTakeaways:["DBMS fixes flat-file drawbacks (redundancy, isolation, concurrent update anomalies, crash corruption) via centralized schema, Query Processor, Storage Manager, and **ANSI/SPARC 3-Schema Architecture** (External Views, Conceptual Schema, Internal Physical layout).","**Logical Data Independence** protects user views when conceptual tables change; **Physical Data Independence** protects conceptual schemas when disk storage/indexes change (far easier to achieve!).","Key hierarchy: **Superkey** (uniquely identifies rows, may hold extras) -> **Candidate Key** (minimal Superkey!) -> **Primary Key** (`NOT NULL` + unique, chosen by DBA) + **Alternate Keys** + **Foreign Key** (enforces Referential Integrity).","**Extended ER (EER)** adds `ISA` **Specialization/Generalization** (attribute inheritance, disjoint vs overlapping, total vs partial completeness) and **Aggregation** (treating a relationship set as a higher-level entity)."],conceptSteps:[{title:"1. File Systems vs DBMS & ANSI/SPARC 3-Schema Architecture",analogy:"Storing college records in scattered CSV files causes duplication and contradictions when a student changes address in one file but not another — DBMS acts as one guarded vault!",explanation:"A **DBMS** separates *data* from *programs* via three layers: (1) **External Level** (custom Views per user/role), (2) **Conceptual/Logical Level** (all tables, types, constraints), and (3) **Physical/Internal Level** (B+ tree files, pages, disk blocks). Inside the engine, the **Query Processor** (DDL interpreter, DML compiler, evaluation engine) translates SQL, while the **Storage Manager** (Buffer Manager, File Manager, Transaction/Authorization Manager) safely reads/writes disk.",snippet:`layers = [
    "External Level (Views / Role Filters)",
    "Conceptual Level (Tables, Keys, Constraints)",
    "Internal Level (Heap Files, B+ Trees, Disk Pages)",
]
print("Insulates physical tuning:", layers[1])`,symbolBreakdown:[{symbol:"Physical Independence",meaning:"Change indexes/disk layout without rewriting table schemas or queries"},{symbol:"Logical Independence",meaning:"Add/split tables without breaking External Views"},{symbol:"Storage Manager",meaning:"Coordinates Buffer Pool, File allocation, Auth & Transactions"}],rememberHook:"External (Views) -> Conceptual (Logical Tables) -> Internal (Physical Disk Blocks)."},{title:"2. ER Modeling & Extended ER (Cardinalities, Weak Entities, ISA)",analogy:"A **Weak Entity** (like `OrderItem` or `Dependent`) has no standalone ID badge — it borrows identity from its **Identifying Owner** via a **double-diamond** identifying relationship!",explanation:"Attributes classify as Simple vs Composite (`Name -> First, Last`), Single-valued vs Multivalued (`{Phone}`, double oval), Stored vs Derived (`Age` from `DOB`, dashed oval). Relationships carry **Cardinality** (`1:1`, `1:M`, `M:1`, `M:M`) and **Participation** (Partial = single line vs Total = double line: every `Employee` must belong to a `Department`). **EER** adds `ISA` Inheritance (Top-down **Specialization** vs Bottom-up **Generalization**) and **Aggregation**.",snippet:`# ER-to-Relational Mapping Golden Rules:
# 1. Regular Entity      -> Table with its PK
# 2. Weak Entity         -> Table with Owner PK + Partial Key as composite PK
# 3. 1:M Relationship    -> Put "1"-side PK as Foreign Key inside the "Many"-side table!
# 4. M:M Relationship    -> Create a brand-new Junction Table(PK_A, PK_B)
print("1:M rule -> Foreign key goes on the MANY side!")`,symbolBreakdown:[{symbol:"1:M Mapping",meaning:"Add PK of 1-side as Foreign Key in Many-side table"},{symbol:"M:M Mapping",meaning:"Cannot embed cleanly -> create dedicated junction table"},{symbol:"Weak Entity",meaning:"Total participation + partial key + owner PK = full PK"}],rememberHook:"In `1:M`, the Foreign Key ALWAYS moves to the **Many (`M`)** side; `M:M` ALWAYS spawns a **junction table**!"},{title:"3. Keys Hierarchy & Integrity Constraints",analogy:"Every `(ID, Email)` pair is a **Superkey** (too bulky); minimal `{ID}` and `{Email}` alone are **Candidate Keys**; pick `{ID}` as **Primary Key** and `{Email}` becomes an **Alternate Key**.",explanation:"Four fundamental constraints keep relational data trustworthy: (1) **Domain Constraint** (`age INT` rejects text), (2) **Entity Integrity** (Primary Key columns can NEVER be `NULL`), (3) **Key Uniqueness** (no two rows share the same PK or `UNIQUE` key), and (4) **Referential Integrity** (a **Foreign Key** value MUST exist in the referenced parent Primary Key or be `NULL`).",snippet:`import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("PRAGMA foreign_keys = ON")  # CRITICAL in SQLite!
conn.execute("CREATE TABLE dept(id INT PRIMARY KEY, name TEXT)")
conn.execute("CREATE TABLE emp(id INT PRIMARY KEY, dept_id INT REFERENCES dept(id))")
conn.execute("INSERT INTO dept VALUES (1, 'CSE')")
conn.execute("INSERT INTO emp VALUES (101, 1)")
print(conn.execute("SELECT name FROM dept").fetchall())`,symbolBreakdown:[{symbol:"Superkey vs Candidate Key",meaning:"Candidate Key is a MINIMAL Superkey (no removable column)"},{symbol:"Entity Integrity",meaning:"Primary Key attributes cannot contain NULL"},{symbol:"Referential Integrity",meaning:"Foreign Key must match an existing parent PK (or be NULL)"}],rememberHook:"Every Candidate Key is a Superkey, NOT vice versa! And SQLite disables FKs until `PRAGMA foreign_keys = ON`!"},{title:"4. Cascading Referential Actions (ON DELETE CASCADE / SET NULL)",analogy:"If a parent `Department` closes, should the DB **block** deletion (`RESTRICT`), **auto-delete** child records (`CASCADE`), or **clear** their FK (`SET NULL`)?",explanation:"When declaring `FOREIGN KEY (dept_id) REFERENCES dept(id)`, choose a clean deletion policy: `ON DELETE RESTRICT` (default error if children exist), `ON DELETE CASCADE` (deleting a `dept` deletes every linked `emp` row automatically), or `ON DELETE SET NULL` (keeps employee rows with `dept_id = NULL`).",snippet:`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE dept(id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE emp(id INTEGER PRIMARY KEY, dept_id INTEGER REFERENCES dept(id) ON DELETE CASCADE);
INSERT INTO dept VALUES (10, 'AI');
INSERT INTO emp VALUES (1, 10), (2, 10);
DELETE FROM dept WHERE id = 10;
""")
print("Remaining emps:", db.execute("SELECT * FROM emp").fetchall())  # []`,symbolBreakdown:[{symbol:"PRAGMA foreign_keys = ON",meaning:"Activates real FK & cascade enforcement in SQLite"},{symbol:"ON DELETE CASCADE",meaning:"Deleting parent automatically deletes referencing child rows"},{symbol:"ON DELETE SET NULL",meaning:"Unlinks child FK cleanly without deleting child row"}],rememberHook:"In SQLite/Pyodide, ALWAYS execute `PRAGMA foreign_keys = ON` first or `REFERENCES` is ignored!"}],memoryHooks:[{question:"Differentiate Superkey vs Candidate Key.",answer:"A Superkey uniquely identifies tuples (may have redundant attributes); a Candidate Key is a minimal Superkey."},{question:"Where does the Foreign Key go when mapping a `1:M` ER relationship?",answer:"Always on the `M` (Many) side table, referencing the `1`-side Primary Key."},{question:"Why might SQLite allow inserting a bogus Foreign Key without error?",answer:"Because `PRAGMA foreign_keys = ON` is OFF by default per connection in SQLite!"}],predictBeforeRun:{prompt:"If `dept(id=1)` has 2 employees via `ON DELETE CASCADE`, what happens after `DELETE FROM dept WHERE id = 1` with `PRAGMA foreign_keys = ON`?",brokenCode:`# dept(1, 'CS'), emp(101, dept_id=1), emp(102, dept_id=1)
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
db.execute("INSERT INTO users VALUES (?)", (name,))`,bugTag:"python-logic"},feynman:{question:"Explain Physical vs Logical Data Independence, Candidate Key vs Superkey, and how 1:M vs M:M ER relationships convert into SQL tables.",rubricKeywords:["candidate","superkey","foreign","cascade","logical","physical"],sampleChecklist:["Physical independence changes disk/index layout without changing schema; logical protects views from schema edits.","Candidate key is a minimal superkey; Foreign Key enforces Referential Integrity.","1:M places PK on the Many side; M:M creates a separate junction table."]},drawers:{oaPatterns:["Always clarify: Entity Integrity = `PK != NULL`; Referential Integrity = `FK matches parent PK or is NULL`."],underTheHood:['Always pass parameters as tuples `execute("... WHERE id = ?", (x,))` — the SQL driver prepares and binds values outside SQL grammar, killing SQL Injection completely.']}},{id:"ch-46",chapterNumber:18,trackId:12,language:"python",title:"Relational Algebra, Calculus & SQL Query Translation",subtitle:"Select/Project/Rename, Set ops, Joins (Natural/Theta/Outer), Division (÷) & TRC/DRC",mentalModel:'SQL asks *what* you want; **Relational Algebra (RA)** is the assembly-language pipeline inside the DB query planner: filter rows horizontally (**Select `σ`**), slice columns vertically (**Project `π`**), glue matching tables (**Join `⋈`**), and check "every/all" requirements using **Division (`÷`)**!',keyTakeaways:["Core RA operators: **Selection $\\sigma_p(R)$** filters rows (`WHERE`), **Projection $\\pi_{cols}(R)$** selects & deduplicates columns (`SELECT DISTINCT`), **Rename $\\rho_x(R)$** aliases relations/columns (`AS`), plus **Cartesian Product $R \\times S$**, **Union $\\cup$**, and **Set Difference $-$** (requiring Union Compatibility: same arity & compatible column types).","Joins combine product + filter cleanly: **Theta Join $R \\bowtie_\\theta S$**, **Natural Join $R \\bowtie S$** (auto-matches shared column names and deduplicates them), and **Left / Right / Full Outer Joins** (preserving unmatched rows with `NULL` padding).",'**Relational Division ($R \\div S$)** answers "Find X associated with **EVERY** Y in $S$" (e.g., students enrolled in ALL required courses) — translated into SQL cleanly via **double `NOT EXISTS`** (or `GROUP BY ... HAVING COUNT(DISTINCT c) = (SELECT COUNT(*) FROM req)`).',"**Tuple Relational Calculus (TRC)** (`{t | P(t)}`) and **Domain Relational Calculus (DRC)** (`{<x, y> | P(x, y)}`) are **non-procedural** declarative counterparts to Relational Algebra; restrict formulas to **Safe Expressions** (finite answers only!)."],conceptSteps:[{title:"1. Unary & Binary Relational Algebra (σ, π, ρ, ∪, −, ×)",analogy:"`σ` is a horizontal row-scissors (`WHERE`); `π` is a vertical column-scissors (`SELECT DISTINCT`); `R × S` pairs EVERY row of `R` with EVERY row of `S`!",explanation:"Unlike SQL (which keeps duplicate rows unless `DISTINCT` is specified), pure **Relational Algebra operates on mathematical Sets**, so Projection `π_city(Student)` automatically eliminates duplicates! Binary Set ops (`∪`, `∩`, `−`) require **Union Compatibility**: identical column count and matching column domains.",snippet:`# SQL equivalents of Relational Algebra core ops:
# sigma_{age > 20}(Students)    -> SELECT * FROM Students WHERE age > 20;
# pi_{dept}(Students)           -> SELECT DISTINCT dept FROM Students;
# R - S (Set Difference)        -> SELECT id FROM R EXCEPT SELECT id FROM S;
r = {("A",), ("B",)}
s = {("B",)}
print("R - S =", r - s, "R x S size =", len(r) * len(s))`,symbolBreakdown:[{symbol:"σ_cond(R)",meaning:"Selection: filters rows matching condition (SQL WHERE)"},{symbol:"π_cols(R)",meaning:"Projection: keeps columns & removes duplicate tuples (SELECT DISTINCT)"},{symbol:"R ∪ S / R − S",meaning:"Set Union & Set Difference (must share same column schema)"}],rememberHook:"`σ` = Rows (horizontal); `π` = Columns (vertical, auto-DISTINCT in pure RA)!"},{title:"2. Joins: Theta Join, Natural Join & Left/Right/Full Outer Joins",analogy:"Inner/Natural Joins drop orphan rows with no match; **Left Outer Join** keeps every row from the left table and fills unmatched right columns with `NULL`!",explanation:"`R ⋈ S` (**Natural Join**) equates columns having identical names across `R` and `S` and outputs one copy of each shared column. Watch out: if `R` and `S` share NO column names, Natural Join degrades into full Cartesian Product `R × S`! **Outer Joins** (`⟕` Left, `⟖` Right, `⟗` Full) preserve non-matching rows instead of discarding them.",snippet:`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE stu(id INT, name TEXT);
CREATE TABLE grade(id INT, marks INT);
INSERT INTO stu VALUES (1,'Asha'), (2,'Ben');
INSERT INTO grade VALUES (1, 95);
""")
print(db.execute("SELECT stu.name, grade.marks FROM stu LEFT JOIN grade USING(id)").fetchall())`,symbolBreakdown:[{symbol:"R ⋈ S (Natural Join)",meaning:"Matches on all shared column names automatically"},{symbol:"LEFT JOIN",meaning:"Keeps ALL left rows; puts NULL on missing right matches"},{symbol:"⋈_θ (Theta Join)",meaning:"Cartesian product filtered by arbitrary condition θ"}],rememberHook:"No shared column names -> Natural Join silently becomes `R × S` (`|R| * |S|` rows)!"},{title:"3. Relational Division (÷) & Double NOT EXISTS in SQL",analogy:'"Students who took **ALL** required courses" = "Students for whom **there does NOT exist** any required course they **did NOT** take!"',explanation:"Relational Division `R(X, Y) ÷ S(Y)` is one of the top viva & OA topics missing from basic SQL tutorials. Because SQL has no `DIVIDE` keyword, translate $R \\div S$ via double `NOT EXISTS`: find every student `s` such that NO required course `r` lacks a matching `(s, r)` enrollment row (AND guard empty `req` separately if needed!).",snippet:`-- Find students enrolled in EVERY course listed in req(course):
SELECT DISTINCT e1.student
FROM enroll e1
WHERE NOT EXISTS (
    SELECT 1 FROM req r
    WHERE NOT EXISTS (
        SELECT 1 FROM enroll e2
        WHERE e2.student = e1.student AND e2.course = r.course
    )
);`,symbolBreakdown:[{symbol:"R(X, Y) ÷ S(Y)",meaning:"Returns X values paired with EVERY Y value present in S"},{symbol:"Double NOT EXISTS",meaning:'Standard relational calculus "for all (∀)" SQL pattern'}],rememberHook:'`"For ALL"` in Relational Calculus/SQL = double negation (`NOT EXISTS ... NOT EXISTS`)!'},{title:"4. Tuple (TRC) & Domain Relational Calculus (DRC) + Safe Queries",analogy:"Relational Algebra tells the engine *steps to execute* (procedural); **Relational Calculus** writes mathematical set notation describing the desired *properties* (declarative)!",explanation:"In **TRC**, variables range over entire tuples: `{t | t ∈ Student ∧ t.gpa > 8.5}` using `∃` (EXISTS) and `∀` (FOR ALL). In **DRC**, variables range over single column values: `{<n> | ∃id, g (<id, n, g> ∈ Student ∧ g > 8.5)}`. An **unsafe query** like `{t | ¬(t ∈ Student)}` returns infinite tuples outside the database; restrict queries so every variable is bounded by positive domain predicates (**Safety**).",snippet:`# Equivalence across RA, TRC, and SQL:
# RA : pi_{name}(sigma_{gpa > 8.5}(Student))
# TRC: {t.name | Student(t) AND t.gpa > 8.5}
# SQL: SELECT name FROM Student WHERE gpa > 8.5;
print("RA, Safe TRC, and Safe DRC have IDENTICAL expressive power (Codd Theorem)!")`,symbolBreakdown:[{symbol:"TRC {t | P(t)}",meaning:"Tuple Relational Calculus — variables bind to full rows"},{symbol:"DRC {<x,y> | P}",meaning:"Domain Relational Calculus — variables bind to individual column domains"},{symbol:"Unsafe Query",meaning:"E.g. NOT(R(t)) — produces infinite outside values (forbidden!)"}],rememberHook:"Codd's Theorem: Relational Algebra ≡ Safe TRC ≡ Safe DRC in expressive power!"}],memoryHooks:[{question:"Does pure Relational Algebra Projection `π` keep or drop duplicate rows?",answer:"Pure RA uses mathematical Sets, so `π` automatically eliminates duplicates (like `SELECT DISTINCT`)."},{question:"How do you write Relational Division ($R \\div S$) in SQL?",answer:'Double `NOT EXISTS`: "select X where NOT EXISTS required Y such that NOT EXISTS matching (X, Y) row" (or `GROUP BY ... HAVING COUNT = ...`).'},{question:"What is Codd's Completeness Theorem?",answer:"Relational Algebra, Safe Tuple Calculus (TRC), and Safe Domain Calculus (DRC) all share exact equal expressive power."}],predictBeforeRun:{prompt:"What happens if table `A` has `(3 rows)` and table `B` has `(4 rows)` with ZERO shared column names, and you run `SELECT * FROM A NATURAL JOIN B`?",brokenCode:`-- A(a_id, val) has 3 rows; B(b_id, tag) has 4 rows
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
    SELECT 1 FROM enroll e WHERE e.student = s.student AND e.course = r.course));`,bugTag:"python-logic"},feynman:{question:"Explain how `σ`, `π`, `⋈`, and `÷` (Relational Division) work, why pure RA differs from SQL on duplicates, and what makes a TRC/DRC expression Unsafe.",rubricKeywords:["select","project","join","division","not exists","unsafe"],sampleChecklist:["Selection filters rows, Projection selects distinct columns, Natural Join matches shared columns.","Relational Division finds entities linked to EVERY target row via double NOT EXISTS.","Unsafe calculus expressions like NOT(R(t)) yield infinite results outside database domains."]},drawers:{oaPatterns:["Alternative SQL pattern for Division when `(student, course)` is unique: `SELECT e.student FROM enroll e JOIN req r USING(course) GROUP BY e.student HAVING COUNT(*) = (SELECT COUNT(*) FROM req)`."],underTheHood:["Relational Algebra Equivalence Rules let query optimizers push `σ` (selections) **below Joins** (`σ(R ⋈ S) ≡ σ(R) ⋈ S`), slashing intermediate row counts before expensive joins run!"]}},{id:"ch-47",chapterNumber:19,trackId:12,language:"python",title:"SQL Mastery: Constraints, Subqueries, Views, Triggers & PL/SQL",subtitle:"DDL/DML/TCL, WHERE vs HAVING, COUNT(*)/NULLs, Correlated EXISTS, Views, Triggers & Parse Lifecycle",mentalModel:"Think of a SQL query as an assembly line running **in reverse** of how you write it: `FROM/JOIN` builds rows -> `WHERE` filters individual rows -> `GROUP BY` buckets them -> `HAVING` filters whole buckets -> `SELECT` picks columns -> `ORDER BY` sorts! Meanwhile, **Triggers** attach automatic reaction scripts (`BEFORE`/`AFTER`) right onto table writes.",keyTakeaways:["SQL Sub-languages: **DDL** (`CREATE`, `ALTER`, `DROP`, `TRUNCATE` — structural), **DML** (`SELECT`, `INSERT`, `UPDATE`, `DELETE`), **DCL** (`GRANT`, `REVOKE`), and **TCL** (`COMMIT`, `ROLLBACK`, `SAVEPOINT`). Remember `DELETE` is row-logged & rollbackable; `TRUNCATE` resets pages quickly!","`COUNT(*)` counts ALL rows including `NULL`s; `COUNT(col)` skips `NULL`s; `COUNT(DISTINCT col)` counts unique non-null values! Filter single rows BEFORE grouping with **`WHERE`**, and aggregate buckets AFTER grouping with **`HAVING`**.","Set ops (`UNION` dedupes vs `UNION ALL` fast keep-all, `INTERSECT`, `MINUS`/`EXCEPT`); Correlated Subqueries re-run inner checks per outer row (`EXISTS` / `NOT EXISTS`, `IN`, `ANY`, `ALL`). **Views** restrict access (`WITH CHECK OPTION`, not always updatable if using joins/aggregates).","**PL/SQL** wraps procedural logic (`DECLARE`/`BEGIN`/`EXCEPTION`/`END`, `%TYPE`, cursors `%FOUND`/`%ROWCOUNT`, procedures `IN`/`OUT`, triggers `:OLD`/`:NEW`); SQL optimizers skip expensive **Hard Parsing** via Shared Pool **Soft Parses**."],conceptSteps:[{title:"1. Execution Order, WHERE vs HAVING & NULL Aggregate Traps",analogy:"You cannot filter `WHERE SUM(amt) > 500` because `WHERE` runs **BEFORE** `GROUP BY` even forms buckets — `HAVING` runs **AFTER**!",explanation:"SQL evaluation order: `FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT`. Note two classic OA traps: (1) aliases declared in `SELECT` cannot be used inside `WHERE`, and (2) `NULL` is ignored by `SUM`, `AVG`, `MIN`, `MAX`, and `COUNT(col)`, whereas `COUNT(*)` counts every row regardless of `NULL`!",snippet:`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE emp(dept TEXT, bonus INT);
INSERT INTO emp VALUES ('AI', 100), ('AI', NULL), ('SE', 200);
""")
print(db.execute("SELECT COUNT(*), COUNT(bonus), AVG(bonus) FROM emp").fetchone())
# (3, 2, 150.0) -- AVG ignores NULL!`,symbolBreakdown:[{symbol:"COUNT(*) vs COUNT(col)",meaning:"COUNT(*) includes NULL rows; COUNT(col) skips NULLs"},{symbol:"WHERE vs HAVING",meaning:"WHERE filters raw rows pre-group; HAVING filters aggregated groups"},{symbol:"AVG(col)",meaning:"Divides sum by NON-NULL count (NOT COUNT(*))!"}],rememberHook:"`WHERE` filters rows BEFORE `GROUP BY`; `HAVING` filters buckets AFTER `GROUP BY`!"},{title:"2. Subqueries (Correlated EXISTS), Set Ops & Updatable Views",analogy:"`UNION ALL` simply glues two lists together fast (`O(n)`); `UNION` forces an extra sort/hash pass to remove duplicates.",explanation:"A **Non-correlated Subquery** (`WHERE sal > (SELECT AVG(sal) FROM emp)`) executes once. A **Correlated Subquery** (`WHERE EXISTS (SELECT 1 FROM orders o WHERE o.cid = c.id)`) references the outer row (`c.id`) and **short-circuits** cleanly on the first match (`EXISTS` handles `NULL` safely unlike `NOT IN`!). **Views** encapsulate complex SELECTs — a View with `GROUP BY`, `DISTINCT`, or multi-table joins is **read-only** (not directly `INSERT`/`UPDATE`able without an `INSTEAD OF` trigger).",snippet:`-- Trap: NOT IN returns ZERO rows if inner subquery contains even ONE NULL!
-- Safe replacement:
-- SELECT name FROM users u WHERE NOT EXISTS (SELECT 1 FROM banned b WHERE b.uid = u.id);
print("Prefer NOT EXISTS over NOT IN whenever nullable columns exist!")`,symbolBreakdown:[{symbol:"UNION vs UNION ALL",meaning:"UNION removes duplicates; UNION ALL keeps all rows faster"},{symbol:"NOT EXISTS vs NOT IN",meaning:"NOT EXISTS stays safe when subquery column can hold NULL"},{symbol:"Non-Updatable View",meaning:"Views with DISTINCT, GROUP BY, or Joins block direct DML writes"}],rememberHook:"`x NOT IN (1, NULL)` evaluates to UNKNOWN -> **0 rows**! Use `NOT EXISTS` instead!"},{title:"3. PL/SQL Blocks, Cursors, Procedures & Triggers (BEFORE/AFTER)",analogy:"A **Trigger** is a security camera wired directly to a table — even if an engineer runs an ad-hoc `INSERT` outside the app, `AFTER INSERT` automatically writes an audit log row!",explanation:"Oracle/PostgreSQL procedural SQL (**PL/SQL**) uses `DECLARE` (vars anchored via `emp.sal%TYPE`), `BEGIN ... EXCEPTION ... END`, Explicit **Cursors** (`OPEN`, `FETCH`, `CLOSE` + `%FOUND`, `%NOTFOUND`, `%ISOPEN`, `%ROWCOUNT`), and Stored Procedures (`IN`, `OUT`, `IN OUT`). **Triggers** fire `BEFORE` or `AFTER` (`INSERT`/`UPDATE`/`DELETE`) with `:OLD` and `:NEW` row references (SQLite also supports `CREATE TRIGGER ... AFTER INSERT ... BEGIN ... END;` natively using `NEW.<col>`!).",snippet:`import sqlite3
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
print(db.execute("SELECT * FROM log").fetchall())`,symbolBreakdown:[{symbol:"NEW / OLD (:NEW / :OLD)",meaning:"Access post-change / pre-change column values inside Triggers"},{symbol:"%TYPE / %ROWCOUNT",meaning:"PL/SQL column-type anchor & cursor row counter"},{symbol:"CHECK Constraint",meaning:"Rejects any INSERT/UPDATE violating domain predicate"}],rememberHook:"Triggers fire automatically inside the DB engine (`AFTER INSERT` sees `NEW.col`) — zero app bypass possible!"},{title:"4. Query Processing Lifecycle & Hard vs Soft Parse",analogy:"Reusing parameterized `WHERE id = ?` plans from the **Shared Pool** is like reading a cached GPS route (**Soft Parse**); building string-concatenated SQL forces full CPU re-routing (**Hard Parse**)!",explanation:"Every SQL statement travels through: (1) **Syntax Check** -> (2) **Semantic Check** (tables/columns/permissions exist) -> (3) **Shared Pool Lookup** (match hash? **Soft Parse**! Cache miss -> **Hard Parse**) -> (4) **Optimizer** (picks cheapest index/join plan using table statistics) -> (5) **Row Source Generation** -> (6) **Execution Engine**.",snippet:`# Parameterized queries maximize Soft Parses AND block SQL Injection:
sql_template = "SELECT * FROM orders WHERE cust = ?"
print("Cached plan key:", sql_template)`,symbolBreakdown:[{symbol:"Soft Parse",meaning:"Query text + binds hit cached execution plan in Shared Pool"},{symbol:"Hard Parse",meaning:"Miss triggers full Optimizer cost search + plan generation"},{symbol:"Optimizer",meaning:"Chooses index scan vs full table scan & join order"}],rememberHook:"Syntax -> Semantic -> Shared Pool (Soft vs Hard Parse) -> Optimizer -> Row Source Gen -> Execute."}],memoryHooks:[{question:"Why does `SELECT * FROM emp WHERE x NOT IN (SELECT y FROM t)` fail silently if `t.y` contains `NULL`?",answer:"SQL three-valued logic evaluates `x != NULL` as `UNKNOWN`, causing `NOT IN` to reject every row!"},{question:"Compare `DELETE` vs `TRUNCATE` vs `DROP`.",answer:"`DELETE` (DML) removes rows one-by-one and can `ROLLBACK`; `TRUNCATE` (DDL) deallocates all table pages fast; `DROP` deletes the entire schema + data."},{question:"Contrast a **Soft Parse** vs **Hard Parse**.",answer:"Soft Parse reuses an existing execution plan cached in the Shared Pool; Hard Parse must re-optimize join order & access paths from scratch."}],predictBeforeRun:{prompt:"Table `scores` has 4 rows: `(10), (NULL), (20), (30)`. What does `SELECT COUNT(*), COUNT(val), AVG(val) FROM scores` return?",brokenCode:`-- scores(val): 10, NULL, 20, 30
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
SELECT name FROM stu s WHERE NOT EXISTS (SELECT 1 FROM team t WHERE t.mentor_id = s.id);`,bugTag:"python-logic"},feynman:{question:"Explain SQL logical execution order (`WHERE` vs `GROUP BY` vs `HAVING`), `COUNT(*)` vs `COUNT(col)`, Triggers (`BEFORE`/`AFTER`), and Hard vs Soft Parsing.",rubricKeywords:["having","where","count","trigger","not exists","soft parse"],sampleChecklist:["WHERE runs before GROUP BY on individual rows; HAVING filters aggregated groups afterward.","COUNT(*) counts NULLs; COUNT(col) excludes NULLs.","Triggers execute inside the DB automatically on writes; Soft Parse reuses cached plans from Shared Pool."]},drawers:{oaPatterns:['Top Interview Query ("2nd Highest Salary"): `SELECT MAX(sal) FROM emp WHERE sal < (SELECT MAX(sal) FROM emp)` handles duplicates + empty cleanly (`NULL` instead of crash)!'],underTheHood:["A View containing `WITH CHECK OPTION` validates inserts/updates through the View so no row is written that immediately disappears from the View's own `WHERE` filter!"]}},{id:"ch-48",chapterNumber:20,trackId:12,language:"python",title:"Normalization (1NF–BCNF/4NF), Attribute Closure & B+ Tree Indexing",subtitle:"Armstrong Axioms, X+ Candidate Keys, Lossless/Dependency Preservation & B-Tree vs B+ Tree",mentalModel:'Think of **Normalization** as eliminating copy-paste clutter from tables: every column should depend on **"The Key (`1NF`), The Whole Key (`2NF`), and Nothing But The Key (`3NF`/`BCNF`) — so help me Codd!"** Meanwhile, think of a **B+ Tree Index** as a book\'s multi-level table of contents whose bottom leaf pages are linked left-to-right for lightning-fast range scans.',keyTakeaways:["Unnormalized tables suffer **Insertion**, **Update**, and **Deletion Anomalies**. **Functional Dependency $X \\to Y$** means $X$ uniquely determines $Y$, governed by **Armstrong's Axioms** (Reflexivity, Augmentation, Transitivity).","Compute **Attribute Closure $X^+$** by starting with `res = set(X)` and repeatedly adding `RHS` whenever `LHS <= res`. If $X^+ = R$, $X$ is a **Superkey**; if minimal, $X$ is a **Candidate Key** (its attributes are **Prime**).","Normal Forms strictly tighten: **1NF** (atomic cells, no repeating groups) -> **2NF** (no Partial Dependency: proper subset of a Candidate Key -> non-prime attr) -> **3NF** (no Transitive Dependency: non-superkey -> non-prime attr) -> **BCNF** (for EVERY non-trivial FD $X \\to Y$, **$X$ MUST be a Superkey**!). **4NF** eliminates Multivalued Dependencies ($X \\twoheadrightarrow Y$).","**B-Tree vs B+ Tree**: B-Trees store row pointers inside internal nodes too; **B+ Trees** store pointers ONLY in **linked leaf nodes**, giving higher fanout (shallower tree!) and `O(log_B N + K)` sequential range scans (`BETWEEN a AND b`)."],conceptSteps:[{title:"1. Anomalies, Functional Dependencies & Attribute Closure (X+)",analogy:"If a single table mixes `(StudentID, Name, DeptID, DeptHead)`, changing one `DeptHead` forces updating 500 student rows (**Update Anomaly**), and deleting the last student erases the department (**Deletion Anomaly**)!",explanation:"Functional Dependency `DeptID -> DeptHead` says equal `DeptID` rows always share equal `DeptHead`. Using **Attribute Closure (`X+`)**, you start with `closure = set(X)` and loop over FDs `L -> R`: whenever `L.issubset(closure)`, add `R` into `closure` until nothing changes! `X` is a **Superkey** iff `closure == all_attributes`.",snippet:`def attr_closure(X, fds):
    res = set(X)
    changed = True
    while changed:
        changed = False
        for lhs, rhs in fds:
            if lhs.issubset(res) and not rhs.issubset(res):
                res |= rhs
                changed = True
    return res

print(sorted(attr_closure("AB", [(set("AB"), set("C")), (set("C"), set("D"))])))`,symbolBreakdown:[{symbol:"X -> Y",meaning:"Two rows sharing X values MUST share Y values"},{symbol:"X+ == R",meaning:"Proves attribute set X is a Superkey of relation R"},{symbol:"Armstrong Axioms",meaning:"Reflexivity, Augmentation, Transitivity (+ Union/Decomposition)"}],rememberHook:"To test whether $X$ is a Superkey, NEVER guess — compute $X^+$ and check `X+ == R`!"},{title:"2. The Normal Form Ladder: 1NF -> 2NF -> 3NF -> BCNF -> 4NF",analogy:'Memory rhyme taught worldwide: **"The Key (1NF), The Whole Key (2NF), And Nothing But The Key (3NF/BCNF)!"**',explanation:"**1NF**: every cell holds one atomic value. **2NF**: no *Partial* FD (`CandidateKey_part -> non_prime`). **3NF**: for every non-trivial FD `X -> A`, EITHER `X` is a Superkey OR `A` is a Prime attribute (part of some Candidate Key). **BCNF** removes the loophole: for EVERY non-trivial FD `X -> Y`, `X` MUST be a Superkey! (3NF is ALWAYS achievable preserving all FDs + Lossless Join; BCNF guarantees Lossless Join, though occasionally sacrifices preserving one FD.)",snippet:`# Check BCNF for every non-trivial FD (L -> R):
# Violation iff (not R <= L) AND (closure(L) != All_Attrs)!
# Check 3NF allows exception if every attribute in (R - L) is Prime!
print("Every BCNF relation is automatically in 3NF -> 2NF -> 1NF!")`,symbolBreakdown:[{symbol:"2NF Ban",meaning:"No Proper-Subset-of-Candidate-Key -> Non-Prime Attribute"},{symbol:"3NF Rule",meaning:"L is Superkey OR (R - L) contains only Prime attributes"},{symbol:"BCNF Rule",meaning:"STRICT: L MUST be a Superkey for EVERY non-trivial L -> R"}],rememberHook:"BCNF check is 1 rule: for any `L -> R` (where `R ⊈ L`), is `L+ == R_all`? If NOT -> BCNF violation!"},{title:"3. Lossless Join & Dependency Preservation",analogy:"Chopping a table in half must guarantee you can glue the halves back with a **Natural Join** without inventing bogus phantom rows (**Lossless Join**)!",explanation:"When decomposing `R` into `R1` and `R2`: the split is **Lossless** iff their intersection `R1 ∩ R2` is a **Superkey** of EITHER `R1` or `R2` (`(R1 ∩ R2 -> R1)` or `(R1 ∩ R2 -> R2)`). A decomposition is **Dependency-Preserving** if every original FD can be checked inside a single decomposed table without expensive cross-table joins!",snippet:`def is_lossless(r1, r2, fds):
    inter = set(r1) & set(r2)
    if not inter:
        return False
    cl = attr_closure(inter, fds)
    return set(r1).issubset(cl) or set(r2).issubset(cl)
print("Shared key -> Lossless!", is_lossless("ABC", "CD", [(set("C"), set("D"))]))`,symbolBreakdown:[{symbol:"Lossless Join Test",meaning:"`(R1 ∩ R2)+` must cover `R1` OR `R2`!"},{symbol:"3NF Synthesis",meaning:"Always achieves BOTH Lossless Join + Dependency Preservation"},{symbol:"BCNF Decomposition",meaning:"Always Lossless, removes ALL FD redundancy, may drop 1 FD"}],rememberHook:"Splitting `R` into `R1, R2` without sharing a key creates spurious rows (**Lossy Join**) on `R1 ⋈ R2`!"},{title:"4. Physical Indexes: Primary/Secondary, B+ Trees & Extendible Hashing",analogy:"Without an index, `WHERE id = 999` scans 10 million disk blocks (`O(N)`); a **B+ Tree** finds the block in 3–4 disk reads (`O(log_B N)`)!",explanation:"**Primary Index** indexes the sorted key file (sparse — 1 entry per data block); **Secondary Index** indexes an unsorted column (MUST be dense — 1 entry per row!). **B+ Trees** dominate databases over classic B-Trees because internal nodes hold ONLY routing keys (no payload pointers -> huge fanout -> depth 3–4 holds hundreds of millions of rows!), and leaf nodes form a **linked list** for rapid `>=` / `BETWEEN` range scans. **Extendible Hashing** grows hash directories dynamically via prefix bits (`global_depth`).",snippet:`# Why B+ Trees beat Hash Indexes for range queries:
# Hash Index: O(1) for WHERE id = 50, FAILS on WHERE age BETWEEN 20 AND 30!
# B+ Tree   : O(log_B N) seek to leaf 20, then walk linked leaf pointers to 30!
print("Range query -> B+ Tree; Exact equality only -> Hash Index")`,symbolBreakdown:[{symbol:"Sparse vs Dense Index",meaning:"Sparse = 1 entry/block (sorted file only); Dense = 1 entry/record"},{symbol:"B+ Tree Leaves",meaning:"Store ALL keys + record pointers, linked sequentially for range scans"},{symbol:"Hash Index",meaning:"O(1) equality lookup; useless for BETWEEN / LIKE prefix% ranges"}],rememberHook:"B+ Tree stores ALL data pointers in linked leaves (ideal for `BETWEEN`); Hash indexes only accelerate `=`!"}],memoryHooks:[{question:"What exact condition defines **BCNF**?",answer:"For EVERY non-trivial Functional Dependency $X \\to Y$, $X$ must be a **Superkey** of the relation."},{question:"When is decomposing $R$ into $R_1$ and $R_2$ guaranteed **Lossless**?",answer:"When $(R_1 \\cap R_2)$ is a **Superkey** for either $R_1$ or $R_2$."},{question:"Why do PostgreSQL / MySQL InnoDB use **B+ Trees** instead of B-Trees or Hash Indexes as default?",answer:"Higher internal node fanout (shallower disk hops) AND linked leaf nodes enabling fast ordered range scans."}],predictBeforeRun:{prompt:"Relation `R(A, B, C, D)` has FDs `AB -> C` and `C -> D`. Is `C -> D` a BCNF violation?",brokenCode:`# R = {A, B, C, D}; FDs = { AB -> C, C -> D }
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
bcnf_violations=C->B`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot Normalization & Indexing Conceptual Bugs",context:"Select ALL false/buggy statements or code lines below.",lines:["# Claim A: Every BCNF schema preserves 100% of original Functional Dependencies.","# Claim B: A Secondary Index on an unsorted column can be Sparse (1 entry/block).","# Claim C: Every Binary Lossless decomposition requires (R1 & R2)+ to cover R1 or R2.","# Claim D: B+ Trees link leaf pages sequentially for fast BETWEEN range queries."],acceptedLines:[0,1],explanation:"Line 1 (Claim A) is **FALSE**: BCNF guarantees Lossless Join, NOT always Dependency Preservation (**3NF** guarantees both!). Line 2 (Claim B) is **FALSE**: Sparse indexes ONLY work when the underlying data file is physically sorted on that search key — unsorted Secondary Indexes MUST be Dense!",fixSnippet:"# 3NF always preserves all FDs + Lossless Join; Secondary Indexes must ALWAYS be Dense!",bugTag:"python-logic"},feynman:{question:"Explain how Attribute Closure ($X^+$) finds Superkeys, contrast `2NF` vs `3NF` vs `BCNF`, and explain why DBs prefer `B+ Trees` over Hash or B-Tree indexes.",rubricKeywords:["closure","superkey","2nf","3nf","bcnf","leaf"],sampleChecklist:["Compute X+ iteratively via FDs; X+ == R proves Superkey.","2NF bans partial FDs, 3NF bans non-prime transitive FDs, BCNF requires every determinant to be a Superkey.","B+ Trees put pointers only in linked leaves, maximizing fanout and speeding range scans."]},drawers:{oaPatterns:["Classic Exam Shortcut: Check Candidate Keys by putting **attributes that NEVER appear on any FD RHS** into EVERY Candidate Key first — they can never be inferred from anything else!"],underTheHood:["MySQL InnoDB's **Clustered Index** literally stores the full row payload inside the B+ Tree leaf pages of the Primary Key (`PRIMARY KEY` lookups take 1 tree traversal, zero extra heap hops!)."]}},{id:"ch-49",chapterNumber:21,trackId:12,language:"python",title:"Transactions (ACID), Concurrency Control, ARIES Recovery & NoSQL",subtitle:"RAID/Slotted Pages, Conflict Serializability, 2PL/Deadlocks/MVCC, WAL/ARIES & NoSQL Stores",mentalModel:"Think of **ACID Transactions** as an all-or-nothing bank wire (`Atomicity`), where concurrent tellers lock rows cleanly (**Strict 2PL / Snapshot MVCC**) without crossing edges into a cycle (**Conflict Serializability**), and every edit is written to the **WAL Log BEFORE touching disk pages** so **ARIES** can replay/undo crashes seamlessly!",keyTakeaways:["Storage & RAID: **RAID 0** stripes for speed (0 redundancy), **RAID 1** mirrors disks, **RAID 5** distributes single parity across disks, **RAID 6** handles dual-disk failure. Variable-length records live cleanly inside **Slotted Pages** (header slot offsets + end-grown records).","**ACID**: **A**tomicity (all/nothing, Undo/Redo recovery), **C**onsistency (valid invariants), **I**solation (Concurrency Control prevents **Dirty Read**, **Lost Update**, **Non-Repeatable Read**, **Phantom Read**), **D**urability (WAL survives crash).","**Conflict Serializability**: Two ops `O_i, O_j` from different transactions on the same item conflict iff **at least one is a Write (`W`)**. Draw directed edge `Ti -> Tj`; schedule is Conflict-Serializable iff the **Precedence Graph is ACYCLIC**. Prevent schedules with deadlocks via **Strict 2PL**, **Wait-Die / Wound-Wait**, **Timestamp Ordering**, or **Snapshot Isolation / MVCC**.","**ARIES 3-Pass Crash Recovery** runs `(1) Analysis` (rebuilds Transaction Table + Dirty Page Table from last Checkpoint), `(2) Redo` (repeats history from `min(RecLSN)` checking `PageLSN`), and `(3) Undo` (rolls back active crash losers backwards logging **CLRs**). For horizontal web scale, **NoSQL** offers **Key-Value** (`Redis`), **Columnar** (`Cassandra`), **Document** (`MongoDB`), and **Graph** (`Neo4j`)."],conceptSteps:[{title:"1. Storage Hierarchy, RAID 0–6 & Slotted Page Layout",analogy:"Think of a **Slotted Page** like a two-way bus: Slot metadata headers grow **forward** from the top while variable-length records grow **backward** from the bottom — letting records move internally without breaking external `RID` `(page_id, slot_num)` pointers!",explanation:"Disk redundancy uses **RAID**: **0** (striping, zero fault tolerance), **1** (100% mirror, fastest read safety), **5** (block striping + distributed parity, tolerates 1 failed drive), **6** (P+Q dual parity, tolerates 2 simultaneous drive failures). Inside 4KB/8KB disk blocks, Buffer Manager tracks Dirty Pages & Pin Counts (`pin_count > 0` blocks eviction!).",snippet:`raid = {
    "RAID 0": "Fast striping, 0 fault tolerance",
    "RAID 1": "Mirroring (50% capacity, 1+ disk safe)",
    "RAID 5": "Striped + 1 distributed parity (1 disk fail safe)",
    "RAID 6": "Striped + dual parity (2 simultaneous disk fails safe)",
}
print(raid["RAID 6"])`,symbolBreakdown:[{symbol:"Slotted Page",meaning:"Offsets grow down, variable tuples grow up (stable Row IDs!)"},{symbol:"RAID 1 vs 5 vs 6",meaning:"Mirror (50%) vs 1-parity (N-1)/N vs 2-parity (N-2)/N"},{symbol:"Buffer Manager",meaning:"Caches disk pages in RAM frames via pin/dirty flags"}],rememberHook:"RAID 0 = 0 redundancy; RAID 1 = Mirror; RAID 5 = 1 failure; RAID 6 = 2 simultaneous failures!"},{title:"2. ACID, Anomalies & Precedence Graph (Conflict Serializability)",analogy:"If Transaction `T1` writes `X` before `T2` reads `X` (`T1 -> T2`), AND `T2` writes `Y` before `T1` reads `Y` (`T2 -> T1`), they form an impossible time-loop cycle (`T1 <-> T2`) — NOT Conflict Serializable!",explanation:"Transaction states flow: `Active -> Partially Committed -> Committed` (or `Failed -> Aborted`). Uncontrolled interleaving causes **Dirty Read** (`W1(X)` before `T1` aborts, read by `T2`), **Lost Update**, **Unrepeatable Read**, and **Phantom Read**. To verify **Conflict Serializability**, scan pairs `(op_i, op_j)` with `i < j`: if `tx_i != tx_j`, same item `X`, and `W` in `{op_i, op_j}`, add edge `tx_i -> tx_j`. **Acyclic Precedence Graph <=> Conflict Serializable!**",snippet:`# Conflict Matrix between T_i (earlier) and T_j (later) on SAME item X:
# R_i(X), R_j(X) -> NO conflict (reads commute!)
# R_i(X), W_j(X) -> Conflict (T_i -> T_j)
# W_i(X), R_j(X) -> Conflict (T_i -> T_j)
# W_i(X), W_j(X) -> Conflict (T_i -> T_j)
print("Only Read-Read never conflicts!")`,symbolBreakdown:[{symbol:"Dirty Read",meaning:"Reading uncommitted data written by a transaction that later rolls back"},{symbol:"Precedence Graph",meaning:"Directed graph of conflicting order edges Ti -> Tj"},{symbol:"Acyclic <=> Serializable",meaning:"Topological sort exists giving an equivalent serial run order"}],rememberHook:"Two ops on same item by different TX conflict iff **at least one is `W`**; **cycle = NOT Conflict Serializable**!"},{title:"3. Locking (Strict 2PL), Deadlock Prevention & MVCC",analogy:"Strict **2PL** never drops ANY write lock until `COMMIT` — stopping dirty reads cold! And **Wait-Die** makes young transactions abort (`Die`) rather than block older ones, guaranteeing zero deadlocks!",explanation:"**Two-Phase Locking (2PL)** separates *Growing* (acquire only) and *Shrinking* (release only) phases; **Strict 2PL** holds all exclusive (`X`) locks until commit (ensuring **Cascadeless** schedules). Deadlocks use **Wait-Die** (older waits, younger dies/restarts), **Wound-Wait** (older preempts/wounds younger, younger waits), or **Wait-For Graph** cycle detection. Modern DBs (PostgreSQL/InnoDB) also pair **MVCC / Snapshot Isolation**: readers read a consistent snapshot timestamp WITHOUT blocking writers!",snippet:`# Wait-Die vs Wound-Wait (let T_old have smaller Timestamp, e.g. TS(1) < TS(5)):
#Wait-Die (Non-preemptive):
#   Old requests lock held by Young -> Old WAITS
#   Young requests lock held by Old -> Young DIES (aborts + keeps same TS!)
#Wound-Wait (Preemptive):
#   Old requests lock held by Young -> Young is WOUNDED (aborted!)
print("Both guarantee zero Deadlock cycles via Timestamp ordering!")`,symbolBreakdown:[{symbol:"Strict 2PL",meaning:"Holds Exclusive locks until Commit/Abort -> prevents cascading aborts"},{symbol:"Multiple Granularity",meaning:"Intention locks (IS, IX, SIX) lock hierarchy top-down cleanly"},{symbol:"MVCC / Snapshot",meaning:"Writers keep version chains so readers never block writers"}],rememberHook:"Strict 2PL holds X-locks to Commit; **Wait-Die**: Old waits, Young dies; **MVCC**: Readers don't block writers!"},{title:"4. WAL, ARIES 3-Pass Recovery & NoSQL Families",analogy:"**Write-Ahead Logging (WAL)** writes edits into a sequential crash-proof diary **BEFORE** overwriting actual DB pages on disk — so even if power dies mid-update, **ARIES** knows exactly what to **Redo** and what to **Undo**!",explanation:"In **Steal / No-Force** buffer policy (fast! Dirty pages can flush before commit, and committed pages need not flush immediately), **ARIES** runs 3 phases after crash: (1) **Analysis** scans forward from last **Checkpoint** to rebuild active TXs & Dirty Page Table (`RecLSN`); (2) **Redo** repeats history forward from earliest `RecLSN` unless `PageLSN >= log.LSN`; (3) **Undo** rolls back uncommitted losers backwards logging **CLRs** (Compensation Log Records). Beyond relational DBs, **NoSQL** splits into 4 families: **Key-Value** (Redis, DynamoDB), **Column-Family** (Cassandra, HBase), **Document** (MongoDB), and **Graph** (Neo4j).",snippet:`aries_phases = ["1. Analysis (find losers + DPT)", "2. Redo (repeat history via PageLSN)", "3. Undo (rollback losers + log CLRs)"]
nosql_map = {"Key-Value": "Redis", "Column": "Cassandra", "Document": "MongoDB", "Graph": "Neo4j"}
print(aries_phases[0], "| Graph DB:", nosql_map["Graph"])`,symbolBreakdown:[{symbol:"WAL (Write-Ahead Log)",meaning:"Must flush undo/redo log records to disk BEFORE dirty data page writes"},{symbol:"ARIES Analysis/Redo/Undo",meaning:"Reconstructs state -> replays history idempotently -> rolls back uncommitted"},{symbol:"4 NoSQL Models",meaning:"Key-Value (Redis), Column (Cassandra), Document (MongoDB), Graph (Neo4j)"}],rememberHook:"WAL = Log to disk BEFORE Data page! ARIES = **Analysis -> Redo -> Undo** (exact order!)."}],memoryHooks:[{question:"Which 4 concurrency anomalies violate weak isolation?",answer:"Dirty Read, Lost Update, Unrepeatable Read, and Phantom Read."},{question:"How does **Wound-Wait** prevent Deadlocks cleanly?",answer:"When an Older transaction needs a lock held by a Younger one, it preempts (**wounds**) the younger transaction instead of waiting."},{question:"Name the 3 phases of **ARIES Crash Recovery** in order.",answer:"Analysis -> Redo (repeat history using LSN/PageLSN) -> Undo (rollback active uncommitted transactions with CLRs)."}],predictBeforeRun:{prompt:"Schedule `S = W1(X) R2(X) W2(Y) R1(Y)`. Is `S` Conflict Serializable?",brokenCode:`# Ops: W1(X)  R2(X)  W2(Y)  R1(Y)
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
SERIALIZABLE=True`,isHidden:!0}],localSanitizerCommand:"python3 main.py",bugTag:"python-logic"},auditAi:{title:"Spot ACID, Concurrency & ARIES Recovery Bugs",context:"Select ALL false claims below.",lines:["# Claim A: Two reads R1(X) and R2(X) create a conflict edge T1 -> T2.","# Claim B: Strict 2PL releases exclusive locks as soon as the final Write finishes, BEFORE COMMIT.","# Claim C: WAL requires flushing log records to disk BEFORE overwriting dirty database pages.","# Claim D: ARIES runs Analysis -> Redo -> Undo in that exact order."],acceptedLines:[0,1],explanation:"Line 1 (Claim A) is **FALSE**: Reads commute cleanly (`Read-Read` NEVER conflicts!). Line 2 (Claim B) is **FALSE**: Regular 2PL allows early release, whereas **Strict 2PL** MUST hold exclusive (`X`) locks until **COMMIT/ABORT** so no other TX can read uncommitted dirty writes!",fixSnippet:"# Only W-R, R-W, W-W conflict; Strict 2PL holds ALL X-locks until COMMIT/ABORT!",bugTag:"python-logic"},feynman:{question:"Explain how Precedence Graphs decide Conflict Serializability, contrast Strict 2PL vs Snapshot MVCC, and trace ARIES Analysis -> Redo -> Undo after a crash.",rubricKeywords:["precedence","cycle","strict 2pl","mvcc","wal","aries"],sampleChecklist:["Conflicting ops (same item, diff TX, >=1 Write) build edges; acyclic DAG means Conflict Serializable.","Strict 2PL holds exclusive locks until commit; MVCC serves readers snapshot versions without blocking writers.","WAL writes log before dirty page flush; ARIES runs Analysis -> Redo -> Undo using LSNs and CLRs."]},drawers:{oaPatterns:["Remember: Every **Conflict-Serializable** schedule is **View-Serializable**, NOT vice versa (**Blind Writes** like `W2(X)` can make a schedule View-Serializable even with a precedence cycle)!"],underTheHood:["Why does PostgreSQL run **MVCC** `VACUUM`? Because updating/deleting a row marks the old tuple dead rather than overwriting it in place, keeping snapshots fast until `VACUUM` reclaims dead tuple slots!"]}}],c=[{id:"ch-50",chapterNumber:22,trackId:13,language:"python",title:"Supervised Learning: Regression, Overfitting & Evaluation Metrics",subtitle:"Train/Test split, Data Leakage, Bias-Variance, Gradient Descent, Sigmoid & Precision/Recall/F1",mentalModel:"Think of **Underfitting (High Bias)** as studying zero notes before an exam, **Overfitting (High Variance)** as memorizing exact practice-test answers word-for-word (ace practice, bomb unseen questions!), and **Data Leakage** as accidentally peeking at test answers while scaling training features!",keyTakeaways:["Machine Learning splits into **Supervised** (labeled `X -> y`: Regression continuous, Classification discrete), **Unsupervised** (unlabeled structure: Clustering, PCA), and **Reinforcement Learning** (reward-driven sequential policies).","ALWAYS run `train_test_split` **BEFORE** fitting scalers (`StandardScaler`, `MinMaxScaler`) or imputers — fitting a scaler on the whole dataset leaks Test mean/std into Training (**Data Leakage**!).","**Linear Regression** optimizes weights via **Gradient Descent** (`w -= lr * grad`) minimizing MSE ($\\frac{1}{n}\\sum(y - \\hat{y})^2$); **Logistic Regression** maps scores via **Sigmoid** $\\sigma(z) = \\frac{1}{1+e^{-z}}$ minimizing Binary Cross-Entropy.",'NEVER trust raw **Accuracy** on imbalanced data (99% healthy, 1% fraud -> predicting "healthy" always scores 99%!). Use **Confusion Matrix** (`TP, FP, FN, TN`), **Precision** ($\\frac{TP}{TP+FP}$), **Recall** ($\\frac{TP}{TP+FN}$), and **$F_1$** ($\\frac{2PR}{P+R}$).'],conceptSteps:[{title:"1. Data Leakage, Feature Scaling & Bias-Variance Tradeoff",analogy:"Standardizing (`(x - mean) / std`) across ALL rows before splitting lets test-set extremes shift your training scale — always `.fit()` strictly on `X_train`, then only `.transform()` on `X_val` and `X_test`!",explanation:"High **Bias** means the model is too rigid (e.g., straight line on a parabola -> fails both Train and Test). High **Variance** means the model memorizes noise (e.g., depth-30 Decision Tree -> ~100% Train accuracy, poor Test accuracy). Cure Overfitting with **more training data, regularization (`L1`/`L2`), pruning/shallow trees, or cross-validation**.",snippet:`import numpy as np

X_train = np.array([10.0, 20.0, 30.0])
X_test = np.array([40.0])

# SAFE: compute stats from X_train ONLY!
mu, sigma = X_train.mean(), X_train.std()
X_train_scaled = (X_train - mu) / sigma
X_test_scaled = (X_test - mu) / sigma
print("Scaled test safely:", round(float(X_test_scaled[0]), 2))`,symbolBreakdown:[{symbol:"Data Leakage",meaning:"Test distribution stats sneaking into preprocessing/training"},{symbol:"Underfitting (Bias)",meaning:"High Train error AND high Test error (model too simple)"},{symbol:"Overfitting (Variance)",meaning:"Tiny Train error, huge Test error (memorized noise)"}],rememberHook:"Split FIRST, `.fit()` on Train ONLY, `.transform()` on Train & Test!"},{title:"2. Linear Regression, Gradient Descent & Logistic Sigmoid",analogy:"**Gradient Descent** walks downhill blindfolded: feel the slope (**gradient** $\\nabla L$) and step in the opposite direction weighted by Learning Rate $\\eta$!",explanation:"Linear Regression predicts $\\hat{y} = w^T x + b$ evaluated by **MSE / RMSE** and **$R^2 = 1 - \\frac{\\sum(y - \\hat{y})^2}{\\sum(y - \\bar{y})^2}$** (`1.0` = perfect fit, `0.0` = no better than predicting mean $\\bar{y}$). For binary classification, **Logistic Regression** passes linear logit $z = w^T x + b$ into Sigmoid $\\sigma(z) = \\frac{1}{1 + e^{-z}} \\in (0, 1)$, predicting class `1` when probability $\\ge threshold$ (`0.5` default).",snippet:`import numpy as np

def sigmoid(z):
    return 1.0 / (1.0 + np.exp(-z))

logits = np.array([-2.0, 0.0, 2.0])
probs = sigmoid(logits)
print("Probs:", np.round(probs, 3))  # [0.119, 0.5, 0.881]`,symbolBreakdown:[{symbol:"w = w - lr * grad",meaning:"Gradient Descent step downhill on loss surface"},{symbol:"R^2 Score",meaning:"Fraction of target variance explained by model (max 1.0)"},{symbol:"Sigmoid(z)",meaning:"Squashes (-inf, +inf) scores cleanly into (0, 1) probabilities"}],rememberHook:"Learning rate $\\eta$ too tiny -> slow convergence; $\\eta$ too large -> overshoots and diverges!"},{title:"3. Decision Trees (Gini / Entropy) & K-Nearest Neighbors (KNN)",analogy:"**KNN** needs ZERO training equation — it saves points and votes using the $K$ closest neighbors at prediction time (lazy learner, sensitive to feature scale!).",explanation:"Because **KNN** computes Euclidean distances (`sqrt(sum((a - b)^2))`), unscaled Salary (`100,000`) completely swamps Age (`25`) unless scaled first! Meanwhile **Decision Trees** work scale-free by recursively picking splits that maximize Information Gain (reducing **Gini Impurity** $1 - \\sum p_i^2$ or **Entropy** $-\\sum p_i \\log_2 p_i$) — watch depth so trees do not overfit!",snippet:`import numpy as np
# Gini impurity of a 50/50 split vs pure 100/0 leaf:
def gini(counts):
    p = np.array(counts) / sum(counts)
    return float(1.0 - np.sum(p ** 2))
print("50/50 Gini:", gini([5, 5]), "| Pure Gini:", gini([10, 0]))`,symbolBreakdown:[{symbol:"KNN Scaling Rule",meaning:"MUST normalize features before Euclidean distance voting"},{symbol:"Gini = 0",meaning:"Pure leaf node where all samples share 1 class"},{symbol:"max_depth",meaning:"Key hyperparameter preventing Decision Tree overfitting"}],rememberHook:"Trees don't care about feature scaling; KNN, SVM, Linear/Logistic Regression & Neural Nets ALL DO!"},{title:"4. Confusion Matrix, Precision, Recall, F1 & Threshold Tuning",analogy:'**Precision** asks: "When the fire alarm rings, how often is there actually a fire?" **Recall** asks: "Out of all real fires, how many did our alarm catch?"',explanation:"When predicting fraud or cancer (`1` = positive), **Accuracy** misleads whenever classes are imbalanced. Build the **Confusion Matrix**: `TP` (true=`1`, pred=`1`), `FP` (false alarm: true=`0`, pred=`1`), `FN` (missed positive: true=`1`, pred=`0`), `TN` (true=`0`, pred=`0`). Lowering probability threshold raises **Recall** at the cost of lower **Precision**; **$F_1 = \\frac{2 \\cdot P \\cdot R}{P + R}$** computes their harmonic mean (punishes low values!).",snippet:`import numpy as np
y_t = np.array([1, 0, 1, 1, 0])
y_p = np.array([1, 1, 1, 0, 0])
tp = int(np.sum((y_t == 1) & (y_p == 1)))
fp = int(np.sum((y_t == 0) & (y_p == 1)))
fn = int(np.sum((y_t == 1) & (y_p == 0)))
prec = tp / (tp + fp)
rec = tp / (tp + fn)
print(f"P={prec:.2f} R={rec:.2f} F1={2*prec*rec/(prec+rec):.2f}")`,symbolBreakdown:[{symbol:"Precision = TP/(TP+FP)",meaning:"Minimizing False Positives (spam filter shouldn't block real mail)"},{symbol:"Recall = TP/(TP+FN)",meaning:"Minimizing False Negatives (cancer/fraud detection)"},{symbol:"F1 Score",meaning:"Harmonic mean balancing Precision & Recall cleanly"}],rememberHook:"Spam filter prioritizes **Precision** (no lost real emails); Disease detector prioritizes **Recall** (catch every sick patient)!"}],memoryHooks:[{question:"Why is Accuracy dangerous on a 99% negative dataset?",answer:"A dumb classifier always outputting `0` gets 99% Accuracy while having **0.0 Recall** on real positives!"},{question:"How do you prevent preprocessing **Data Leakage**?",answer:"Split Train/Test first, then fit scalers/imputers ONLY on `X_train` and apply `.transform()` to `X_test`."},{question:"What diagnoses Overfitting vs Underfitting?",answer:"Overfitting: very low Train error + high Test error; Underfitting: high Train AND high Test error."}],predictBeforeRun:{prompt:"A cancer detector predicts `[0, 0, 0, 0]` on ground truth `[0, 0, 0, 1]`. What are Accuracy and Recall?",brokenCode:"# y_true = [0, 0, 0, 1], y_pred = [0, 0, 0, 0]",fixedCode:"Accuracy = 0.75, Recall = 0.00.",options:["Accuracy = 1.00, Recall = 1.00","Accuracy = 0.75, Recall = 1.00","Accuracy = 0.75, Recall = 0.00","Accuracy = 0.25, Recall = 0.50"],correctIndex:2,explanation:"`3` of `4` negatives match (`TN = 3`), giving `Accuracy = 3/4 = 0.75`, while `TP = 0, FN = 1` gives `Recall = 0 / (0 + 1) = 0.00`!"},visualizerSteps:[{step:1,line:5,caption:"Thresholding `y_pred = (probs >= th)` converts continuous Sigmoid probabilities into binary `{0, 1}` predictions.",codeExcerpt:"y_pred = (probs >= th).astype(int)",cells:[{id:"prb",name:"y_prob",type:"ndarray",value:"[0.9, 0.4, 0.7, 0.2]",address:"0xH100",region:"heap",note:"Model confidences"},{id:"prd",name:"y_pred (th=0.5)",type:"ndarray",value:"[1, 0, 1, 0]",address:"0xH140",region:"heap",note:"Binary decisions"}]},{step:2,line:9,caption:"Confusion Matrix counts `(TP, FP, FN, TN)` vectorially via NumPy boolean masks to compute Precision, Recall & F1 safely.",codeExcerpt:"f1 = 2 * prec * rec / (prec + rec)",cells:[{id:"cm",name:"F1 Harmonic Mean",type:"float",value:"0.800",address:"0xH180",region:"stack",note:"Zero-div guarded"}]}],parsons:{prompt:"Order the safe ML preprocessing + metric computation steps without Data Leakage:",lines:["X_train, X_test, y_train, y_test = split(X, y)","mu, std = X_train.mean(axis=0), X_train.std(axis=0)","X_train_s, X_test_s = (X_train - mu) / std, (X_test - mu) / std","model.fit(X_train_s, y_train)","score = evaluate_f1(y_test, model.predict(X_test_s))"],correctOrder:[0,1,2,3,4],hint:"Split first -> compute stats ONLY from X_train -> transform both -> fit model -> evaluate on test."},challenge:{title:"ML Lab 1: Vectorized Confusion Matrix, Precision, Recall & F1 Scorer",prompt:"Read 3 lines:\n- Line 1: space-separated ground-truth binary labels `0`/`1` (`y_true`)\n- Line 2: space-separated predicted probabilities in `[0.0, 1.0]` (`y_prob`)\n- Line 3: classification threshold float `th`\nUsing NumPy:\n1. Set `y_pred = (y_prob >= th).astype(int)`.\n2. Compute `TP`, `FP`, `FN`, `TN`.\n3. Compute `acc = (TP + TN) / len(y_true)`, `prec = TP / (TP + FP)` (0.0 if denom==0), `rec = TP / (TP + FN)` (0.0 if denom==0), and `f1 = 2 * prec * rec / (prec + rec)` (0.0 if `prec + rec == 0`).\nPrint 2 lines:\n1. `TP=<int> FP=<int> FN=<int> TN=<int>`\n2. `acc=<float:.3f> prec=<float:.3f> rec=<float:.3f> f1=<float:.3f>`",starterFiles:{"main.py":`import numpy as np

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
prec = tp / (tp + fp) if (tp + fp) > 0 else 0.0`,bugTag:"python-logic"},feynman:{question:"Explain Preprocessing Data Leakage, Bias-Variance tradeoff, and why imbalanced classification needs Precision/Recall/F1 over raw Accuracy.",rubricKeywords:["leakage","bias","variance","precision","recall","f1"],sampleChecklist:["Fit scalers strictly on X_train before transforming X_test.","High Bias = underfitting; High Variance = overfitting.","Imbalanced data inflates Accuracy; Precision tracks false alarms, Recall tracks missed positives, F1 balances both."]},drawers:{oaPatterns:["Remember: Regularization (`L1`/`L2`) shrinks weights on noisy features; dropping threshold increases Recall while decreasing Precision!"],underTheHood:["Logistic Regression uses the convex log-loss (Binary Cross-Entropy) instead of MSE because MSE combined with Sigmoid produces a non-convex surface with flat local plateaus."]}},{id:"ch-51",chapterNumber:23,trackId:13,language:"python",title:"Unsupervised Learning, Regularization, Cross-Validation & Ensembles",subtitle:"k-Fold CV, L1/L2 Regularization, K-Means Clustering (Inertia), PCA & Random Forest vs Boosting",mentalModel:`Think of **K-Means** as dropping $K$ magnets onto a scatter plot and repeating "claim nearest points -> jump magnet to center of your points" until settled; think of **Bagging (Random Forest)** as polling 100 independent doctors in parallel, while **Boosting (XGBoost)** passes each previous doctor's mistakes to the next specialist sequentially!`,keyTakeaways:["**$k$-Fold Cross-Validation** splits training data into $k$ slices, training/validating $k$ times so no lucky single split biases hyperparameter selection (keep Test set completely untouched for final reporting!).","**Regularization** prevents huge overfitted weights: **L1 (Lasso)** adds $\\lambda \\sum |w_i|$ pushing noisy weights to **exact zero** (built-in feature selection!); **L2 (Ridge)** adds $\\lambda \\sum w_i^2$ shrinking weights smoothly toward zero.","**K-Means Clustering** alternates (1) **Assignment** (`argmin_j ||x_i - c_j||^2`) and (2) **Centroid Update** (`mean` of assigned points), minimizing within-cluster sum of squares (**WCSS / Inertia**). Pick $K$ with the **Elbow Method**.","**PCA** projects correlated features onto orthogonal eigenvectors of maximum variance; **Bagging / Random Forests** average parallel bootstrapped trees (cuts **Variance**), while **Gradient Boosting** trains sequential trees on residual errors (cuts **Bias**)."],conceptSteps:[{title:"1. k-Fold Cross-Validation & L1 (Lasso) vs L2 (Ridge) Regularization",analogy:"**L1 Lasso** acts like a ruthless minimalist shrinking clutter weights all the way to **`0.0`**, deleting useless columns automatically; **L2 Ridge** trims every weight gently without dropping correlated features.",explanation:"Never tune hyperparameters (`max_depth`, `alpha`) directly on your single Test set — use **k-Fold CV** (usually `k=5` or `10`) across the Training set! Remember L1 penalty $\\lambda \\|w\\|_1$ has sharp diamond corners hitting coordinate axes (producing **sparse models**), whereas L2 penalty $\\lambda \\|w\\|_2^2$ has a smooth circular contour shrinking all correlated features together.",snippet:`w = [2.0, -3.0, 0.5]
lam = 0.1
l1_pen = lam * sum(abs(x) for x in w)
l2_pen = lam * sum(x * x for x in w)
print(f"L1={l1_pen:.2f}, L2={l2_pen:.2f}")`,symbolBreakdown:[{symbol:"k-Fold CV",meaning:"Rotates validation slice k times across Training set before Test eval"},{symbol:"L1 (Lasso)",meaning:"Penalizes |w| -> forces irrelevant weights to exact 0"},{symbol:"L2 (Ridge)",meaning:"Penalizes w^2 -> smooth shrinkage against multicollinearity"}],rememberHook:"L1 = diamond sparse (`w -> 0` feature selection); L2 = circle smooth shrinkage!"},{title:"2. K-Means Clustering, Centroids & WCSS Inertia",analogy:"Imagine placing $K$ pizza delivery hubs: every house orders from the closest hub (Assignment), then each hub relocates to the average `(mean_x, mean_y)` of its customers (Update)!",explanation:"Given $n$ points and $K$ centroids `C`: Step 1 assigns each point `i` to the closest centroid `j = argmin ||P[i] - C[j]||^2`. Step 2 updates each `C[j]` to the mean of points assigned to `j`. Quality is measured by **Inertia (WCSS)** = $\\sum_i \\|P_i - C_{\\text{label}(i)}\\|^2$. Beware: Inertia drops monotonically as $K$ grows ($K=n$ gives 0!), so use the **Elbow Method** — AND always scale features first!",snippet:`import numpy as np
P = np.array([[0.0, 0.0], [2.0, 0.0], [10.0, 10.0]])
C = np.array([[0.0, 0.0], [9.0, 9.0]])
d2 = ((P[:, None, :] - C[None, :, :]) ** 2).sum(axis=2)
labels = np.argmin(d2, axis=1)
print("Cluster assignments:", labels.tolist())  # [0, 0, 1]`,symbolBreakdown:[{symbol:"P[:, None] - C[None, :]",meaning:"NumPy broadcasting computing all (N x K) pairwise differences cleanly"},{symbol:"WCSS / Inertia",meaning:"Sum of squared distances from every point to its assigned centroid"},{symbol:"Elbow Method",meaning:"Plot Inertia vs K and pick the bend where gains flatten sharply"}],rememberHook:"K-Means assumes roughly spherical clusters and breaks if features have wildly different scales!"},{title:"3. PCA (Principal Component Analysis) & Dimensionality Reduction",analogy:"Photographing a 3D fish from its broadest side keeps maximum shape information in 2D — **PCA** rotates axes to find the directions with largest variance!",explanation:"To compress $d$ correlated columns into $k$ uncorrelated **Principal Components**: (1) Center data (`X - X.mean(axis=0)`), (2) Compute Covariance Matrix $\\Sigma = \\frac{1}{n} X^T X$ (or SVD!), (3) Extract **Eigenvectors** sorted by largest **Eigenvalue** (`np.linalg.eig`!), and project onto the top $k$ eigenvectors. Ratio $\\frac{\\lambda_i}{\\sum \\lambda}$ tells % of Variance Explained.",snippet:`import numpy as np
X = np.array([[1.0, 2.0], [2.0, 4.0], [3.0, 6.0]])
Xc = X - X.mean(axis=0)
cov = np.cov(Xc, rowvar=False)
evals, _ = np.linalg.eigh(cov)
evals = np.sort(evals)[::-1]
print("Top PC variance share:", round(float(evals[0] / evals.sum()), 3))  # 1.0!`,symbolBreakdown:[{symbol:"Centering (X - mean)",meaning:"Mandatory Step 1 before computing Covariance / PCA"},{symbol:"Eigenvalues",meaning:"Variance captured along each orthogonal Principal Component"}],rememberHook:"ALWAYS center/scale features before PCA so large-unit features do not hijack PC1!"},{title:"4. Ensemble Learning: Bagging (Random Forest) vs Boosting (XGBoost)",analogy:"**Random Forest** builds 100 deep independent trees on random subsamples + feature subsets and averages votes (**Variance killer**); **Gradient Boosting** trains tiny shallow trees sequentially where each tree fixes prior errors (**Bias killer**)!",explanation:"Single Decision Trees suffer high Variance (tiny data change flips the entire tree). **Bagging (Bootstrap Aggregating)** + Random Feature Subsets (**Random Forest**) train trees **in parallel** — drastically stabilizing noisy predictions. **Boosting (AdaBoost / Gradient Boosting / XGBoost / LightGBM)** trains trees **sequentially**, fitting each new tree to the previous ensemble's residual gradients.",snippet:`ensembles = {
    "Bagging / RandomForest": "Parallel trees on bootstrap samples + random feature subset -> reduces VARIANCE",
    "Boosting / XGBoost": "Sequential trees fitting prior residual errors -> reduces BIAS",
}
print(ensembles["Bagging / RandomForest"])`,symbolBreakdown:[{symbol:"Bootstrap Sample",meaning:"Sampling N rows WITH replacement (~63.2% unique rows per tree)"},{symbol:"Random Forest",meaning:"Bagging + random subset of features at every split"},{symbol:"Gradient Boosting",meaning:"Sequential additive trees minimizing residual loss gradients"}],rememberHook:"Bagging/RF = **Parallel**, cuts **Variance**; Boosting/XGBoost = **Sequential**, cuts **Bias**!"}],memoryHooks:[{question:"How do **L1 (Lasso)** and **L2 (Ridge)** behave differently on redundant weights?",answer:"L1 drives weak weights to exact `0.0` (sparse feature selection); L2 shrinks weights smoothly toward zero without eliminating them."},{question:"Contrast **Random Forest** vs **Gradient Boosting**.",answer:"Random Forest builds independent bootstrapped trees in **parallel** to reduce **Variance**; Boosting builds **sequential** trees correcting prior residuals to reduce **Bias**."},{question:"Why does naive K-Means Inertia NOT pick the optimal K directly by minimizing WCSS?",answer:"Inertia strictly decreases as K increases (reaching `0` when `K == N`), so we inspect the Elbow curve instead."}],predictBeforeRun:{prompt:"For 2D points `(0,0)` and `(4,0)` assigned to Cluster 0 alongside current centroid `(10,10)`, what is the updated centroid `new_C[0]`?",brokenCode:"# Assigned points in cluster 0: [(0, 0), (4, 0)], previous centroid = (10, 10)",fixedCode:"(2.0, 0.0) — the mean of assigned points only!",options:["(4.67, 3.33)","(2.0, 0.0)","(10.0, 10.0)","(4.0, 0.0)"],correctIndex:1,explanation:"During the **Update** step, the old centroid position is discarded (unless a cluster receives ZERO points) and `new_C[0]` moves directly to the mean of its assigned points: `((0+4)/2, (0+0)/2) = (2.0, 0.0)`."},visualizerSteps:[{step:1,line:5,caption:"E-Step (Assign): Compute `(N x K)` squared Euclidean distances via broadcasting and assign each point via `np.argmin(..., axis=1)`.",codeExcerpt:"labels = np.argmin(dists_sq, axis=1)",cells:[{id:"lbl",name:"labels",type:"ndarray",value:"[0, 0, 1, 1]",address:"0xH200",region:"heap",note:"Nearest cluster index"}]},{step:2,line:9,caption:"M-Step (Update & Inertia): Mean of each cluster shifts centroids cleanly; WCSS sums squared distances to new centroids.",codeExcerpt:"inertia = sum(||P[i] - new_C[labels[i]]||^2)",cells:[{id:"inrt",name:"WCSS Inertia",type:"float",value:"2.00",address:"0xH240",region:"stack",note:"Tight cluster dispersion"}]}],parsons:{prompt:"Order the NumPy K-Means single update step lines cleanly:",lines:["dists_sq = ((P[:, None, :] - C[None, :, :]) ** 2).sum(axis=2)","labels = np.argmin(dists_sq, axis=1)","new_C = np.array([P[labels == j].mean(axis=0) if np.any(labels == j) else C[j] for j in range(k)])","inertia = float(np.sum((P - new_C[labels]) ** 2))"],correctOrder:[0,1,2,3],hint:"Pairwise squared distances -> argmin labels -> mean update per cluster (guarding empty clusters) -> WCSS inertia."},challenge:{title:"ML Lab 2: Vectorized K-Means Assignment, Update & WCSS Inertia",prompt:"Implement one complete K-Means Assignment + Centroid Update + Inertia evaluation in NumPy:\n- Line 1: integers `n k`\n- Next `n` lines: `x y` float coordinates of points `P`\n- Next `k` lines: `cx cy` float coordinates of initial centroids `C`\nSteps:\n1. Compute squared Euclidean distance from each point `P[i]` to each centroid `C[j]` and assign `labels = np.argmin(dists_sq, axis=1)`.\n2. Update each centroid `j` (`0..k-1`): mean of points assigned to `j` (if a cluster receives 0 points, keep `C[j]` unchanged!).\n3. Compute updated WCSS inertia `sum(||P[i] - new_C[labels[i]]||^2)`.\nPrint:\n- Line 1: `labels=` + space-separated integer labels (e.g. `labels=0 0 1 1`)\n- Next `k` lines: `c<j>=<x:.2f>,<y:.2f>`\n- Final line: `inertia=<float:.2f>`",starterFiles:{"main.py":`import numpy as np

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
