import type { LessonData } from '../../types/curriculum';

export const TRACK2_LESSONS: LessonData[] = [
  {
    id: 'ch-05',
    chapterNumber: 5,
    trackId: 2,
    title: 'Arrays (1D/2D) & C-Strings',
    subtitle: 'Contiguous arrays, matrices, \\0 null terminator, strlen/strcpy/strcat/strcmp/strtok & ASCII math',
    mentalModel:
      'An array is a row of numbered lockers glued side-by-side in memory (0 to n-1). A C-string is just a char locker row with a red STOP sign (`\\0`) at the end of the word.',
    keyTakeaways: [
      'Arrays store fixed-size items contiguously in RAM: index starts at `0` and ends at `n - 1` (never touch `arr[n]`).',
      '2D Arrays (`int mat[R][C]`) sit in memory row-by-row (Row-Major Order): total elements = `R * C`.',
      'A C-String is a `char` array ending with `\\0` (ASCII 0). Always reserve 1 extra byte (`char s[6] = "hello";` has 6 bytes!).',
      'Classic `<cstring>`: `strlen` (excludes `\\0`), `strcpy`/`strncpy`, `strcat`, `strcmp` (`0` means EQUAL!), `strstr`, `strtok`. For converting numbers: `atoi`/`atof` (`<cstdlib>`) or `\'5\' - \'0\' == 5`.',
    ],
    conceptSteps: [
      {
        title: '1. 1D & 2D Arrays (Contiguous Lockers)',
        analogy:
          'A 1D array is one hallway of numbered apartments `0, 1, 2, ...`; a 2D array is an apartment building with `rows` floors and `cols` rooms per floor.',
        explanation:
          'Declaring `int a[5] = {10, 20};` places 5 `int`s side-by-side (the unmentioned trailing slots become `0`). Valid indices are `0` through `4` (`0` through `n-1`). Accessing `a[5]` goes out-of-bounds (Undefined Behavior!). A 2D matrix `int m[2][3]` has 2 rows x 3 columns, stored row 0 first then row 1 in RAM.',
        snippet: `#include <iostream>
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
}`,
        symbolBreakdown: [
          { symbol: 'a[0] ... a[n-1]', meaning: 'Zero-based indexing; last valid slot is n - 1' },
          { symbol: 'mat[r][c]', meaning: '2D matrix element at row r, column c (Row-Major layout)' },
        ],
        rememberHook: 'Size `n` means valid slots `0` to `n - 1`. Writing `a[n]` corrupts neighbor memory!',
      },
      {
        title: '2. C-Strings & the \\0 Null Terminator',
        analogy:
          '`"CAT"` takes 4 lockers, not 3: `[C][A][T][\\0]`. That trailing `\\0` is the STOP sign telling `cout` and `strlen` where the word ends.',
        explanation:
          'Without `\\0`, `cout << s` keeps reading random RAM bytes past your array! Use `cin.getline(buf, 100)` instead of old unsafe `gets()` (removed in modern compilers because it overflows buffers). Remember `strlen("CAT") == 3`, while `sizeof("CAT") == 4` (because `sizeof` counts the hidden `\\0`!).',
        snippet: `#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char word[10] = "CAT"; // Occupies C, A, T, \\0 (4 bytes)
    cout << "strlen=" << strlen(word)
         << " sizeof=" << sizeof(word) << endl;
    return 0;
}`,
        symbolBreakdown: [
          { symbol: "'\\0'", meaning: 'Null character (integer 0) marking the end of every C-string' },
          { symbol: 'cin.getline(buf, N)', meaning: 'Reads a full line with spaces safely (replaces unsafe gets())' },
        ],
        rememberHook: 'Need `N` letters? Declare `char s[N + 1];` so `\\0` fits!',
      },
      {
        title: '3. Essential <cstring> Functions',
        analogy:
          'You cannot compare or copy two houses just by writing `h1 == h2` or `h1 = h2` — C++ compares their street addresses! `<cstring>` walks the characters for you.',
        explanation:
          'Because C-string arrays decay to addresses, NEVER write `s1 == s2` or `s1 = s2`! Use `<cstring>`: `strcpy(dest, src)` copies, `strcat(dest, src)` appends (ensure `dest` is big enough!), `strcmp(a, b)` returns `0` if identical (`< 0` if `a < b`, `> 0` if `a > b`), `strstr(haystack, needle)` finds a substring pointer or `NULL`, and `strtok(str, delim)` splits tokens by modifying separators into `\\0` in place.',
        snippet: `#include <iostream>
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
}`,
        symbolBreakdown: [
          { symbol: 'strcmp(a, b) == 0', meaning: 'TRUE only when both strings match character-by-character!' },
          { symbol: 'strcpy / strcat', meaning: 'Copy and append into a destination buffer large enough to hold \\0' },
          { symbol: 'strstr(s, sub)', meaning: 'Returns pointer to first match of sub in s, or NULL' },
          { symbol: 'strtok(s, ",")', meaning: 'Splits string into tokens (pass NULL on subsequent calls)' },
        ],
        rememberHook: '`strcmp(a, b) == 0` means EQUAL! (Not `strcmp == 1` — `0` means zero difference!)',
      },
      {
        title: '4. ASCII Character Math & atoi / strrev Note',
        analogy:
          'Every letter is secretly just an integer number on an ASCII chart: `\'A\'` is 65, `\'a\'` is 97, and `\'0\'` is 48.',
        explanation:
          'You can convert digits and case using simple math: digit value = `ch - \'0\'`; lowercase to UPPERCASE = `ch - (\'a\' - \'A\')` (subtract 32, or use `toupper(ch)` from `<cctype>`). To convert `"123"` to integer `123`, use `atoi(str)` (`<cstdlib>`). Note: `strrev`/`strlwr`/`strupr` are non-standard DOS/MSVC extensions that fail on Clang/GCC — in portable Classic C++, reverse a string using a 2-pointer `for`/`while` swap loop!',
        snippet: `#include <iostream>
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
}`,
        symbolBreakdown: [
          { symbol: "ch - '0'", meaning: "Converts char digit ('0'..'9') to int (0..9)" },
          { symbol: "atoi / atof / atol", meaning: "Parses C-string to int / double / long (<cstdlib>)" },
        ],
        rememberHook: '`ASCII`: `\'A\'=65`, `\'a\'=97` (diff 32), `\'0\'=48`. Difference between `a` and `b` is zero in `strcmp`!',
      },
    ],
    memoryHooks: [
      {
        question: 'What does `strcmp("abc", "abc")` return, and why does `if (strcmp(a, b))` trip beginners up?',
        answer: 'It returns `0` (meaning 0 difference = equal!). Since `0` means false in `if(...)`, always write `if (strcmp(a, b) == 0)`.',
      },
      {
        question: 'What happens if you declare `char name[3] = "Sam";`?',
        answer: 'Error / missing null terminator! `"Sam"` needs 4 bytes (`S`, `a`, `m`, `\\0`).',
      },
      {
        question: 'How do you convert character `\'8\'` to integer `8`, and lowercase `\'g\'` to uppercase `\'G\'`?',
        answer: '`\'8\' - \'0\'` gives `8`; `\'g\' - 32` (or `\'g\' - \'a\' + \'A\'`) gives `\'G\'`.',
      },
    ],
    predictBeforeRun: {
      prompt: 'Look at this string copy bug. Why is `dest` corrupted or crashing here?',
      brokenCode: `#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char dest[5] = "Hi";
    strcat(dest, "World"); // Needs 2 + 5 + 1 = 8 bytes!
    cout << dest << endl;
    return 0;
}`,
      fixedCode: `#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char dest[20] = "Hi";
    strcat(dest, "World");
    cout << dest << endl;
    return 0;
}`,
      options: [
        'strcat refuses strings longer than 4 chars cleanly',
        'Buffer overflow: dest only holds 5 bytes, so writing "HiWorld\\0" (8 bytes) smashes adjacent stack memory',
        'strcat only copies one letter',
        'Compiler rejects strcat on char arrays',
      ],
      correctIndex: 1,
      explanation:
        '`dest` only had capacity for 5 chars total, so appending `"World"` writes past the array end into neighboring stack RAM (Undefined Behavior).',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 4,
        caption: 'Declare `char w[6] = "Hi";` — indices 0 and 1 hold characters, index 2 holds `\\0`.',
        codeExcerpt: 'char w[6] = "Hi";',
        cells: [
          { id: 'c0', name: 'w[0]', type: 'char', value: "'H'", address: '0x7ffe10', region: 'stack' },
          { id: 'c1', name: 'w[1]', type: 'char', value: "'i'", address: '0x7ffe11', region: 'stack' },
          { id: 'c2', name: 'w[2]', type: 'char', value: "'\\0' (STOP)", address: '0x7ffe12', region: 'stack', note: 'strlen stops here (= 2)' },
          { id: 'c3', name: 'w[3..5]', type: 'char[3]', value: "0, 0, 0 (spare)", address: '0x7ffe13', region: 'stack' },
        ],
      },
      {
        step: 2,
        line: 5,
        caption: '`strcat(w, "!");` overwrites the old `\\0` at `w[2]` with `\'!\'` and writes a new `\\0` at `w[3]`.',
        codeExcerpt: 'strcat(w, "!");',
        cells: [
          { id: 'c0', name: 'w[0]', type: 'char', value: "'H'", address: '0x7ffe10', region: 'stack' },
          { id: 'c1', name: 'w[1]', type: 'char', value: "'i'", address: '0x7ffe11', region: 'stack' },
          { id: 'c2', name: 'w[2]', type: 'char', value: "'!'", address: '0x7ffe12', region: 'stack' },
          { id: 'c3', name: 'w[3]', type: 'char', value: "'\\0' (STOP)", address: '0x7ffe13', region: 'stack', note: 'strlen is now 3' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to reverse a C-string `s` in place without using non-standard `strrev`:',
      lines: [
        'int i = 0, j = (int)strlen(s) - 1;',
        'while (i < j) {',
        '    char tmp = s[i];',
        '    s[i] = s[j];',
        '    s[j] = tmp;',
        '    i++; j--;',
        '}',
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6],
      hint: 'Set i=0 and j=len-1, swap s[i] and s[j], then move both pointers inward.',
    },
    challenge: {
      title: 'Lab 5: C-String Reverse & Matrix Row Sum',
      prompt:
        'Read a single word `s` (up to 99 chars, no spaces), reverse its letters to uppercase? Wait — keep it clean: reverse the string `s` AND convert all lowercase letters `a..z` to uppercase `A..Z`. Then read two integers `R` and `C` (`<= 10`) and an `R x C` integer matrix. Print the transformed string on line 1, and the sum of each row separated by spaces on line 2.',
      starterFiles: {
        'main.cpp': `#include <iostream>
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
`,
      },
      solutionCode: `#include <iostream>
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
`,
      testCases: [
        { id: 't1', tier: 'basic', label: 'Word + 2x3 matrix', stdin: 'hello 2 3 1 2 3 4 5 6', expectedStdout: 'OLLEH\n6 15' },
        { id: 't2', tier: 'edge', label: 'Single char + 1x1 matrix', stdin: 'a 1 1 -5', expectedStdout: 'A\n-5' },
        { id: 't3', tier: 'stress', label: 'Mixed case + 3x2', stdin: 'CppLab 3 2 10 20 3 7 0 -4', expectedStdout: 'BALPPC\n30 10 -4', isHidden: true },
      ],
      localSanitizerCommand: 'g++ -Wall -Wextra -fsanitize=address main.cpp -o app && ./app',
      bugTag: 'linker-syntax',
    },
    auditAi: {
      title: 'Spot the C-String Pitfalls',
      context: 'Pick ALL buggy lines in this string utility.',
      lines: [
        'char s1[10] = "alpha";',
        'char s2[10] = "alpha";',
        'if (s1 == s2) cout << "Same";',
        'char tiny[4] = "code";',
        'int n = strlen(s1);',
      ],
      acceptedLines: [2, 3],
      explanation:
        'Line 3 compares two memory addresses (`s1 == s2`) instead of contents — use `strcmp(s1, s2) == 0`. Line 4 tries to fit 5 bytes (`c,o,d,e,\\0`) into `char tiny[4]` (missing `\\0`!).',
      fixSnippet: `char s1[10] = "alpha";
char s2[10] = "alpha";
if (strcmp(s1, s2) == 0) cout << "Same";
char ok[5] = "code";`,
      bugTag: 'linker-syntax',
    },
    feynman: {
      question:
        'Why do C-strings need a `\\0` null byte at the end, and why must you use `strcmp(a, b) == 0` instead of `a == b`?',
      rubricKeywords: ['null', 'end', 'address', 'strcmp', 'zero', 'equal'],
      sampleChecklist: [
        '\\0 marks where the string stops in memory so loops/strlen/cout do not read garbage.',
        'a == b compares array starting addresses in RAM, not the letters inside.',
        'strcmp(a, b) returns 0 when all characters match up to \\0.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Classic C-string table: `strlen`, `strcpy`, `strcat`, `strcmp`, `strstr`, `strtok`, `atoi`, `atof`.',
        'Matrix transpose (`B[j][i] = A[i][j]`) and Matrix multiplication (`C[i][j] += A[i][k] * B[k][j]`) — inner K dimension must match!',
      ],
      underTheHood: [
        'In memory, 2D `mat[i][j]` sits at flat offset `i * NUM_COLS + j` — which is why C++ functions accepting 2D arrays MUST know the column size (`int mat[][10]`).',
      ],
    },
  },
  {
    id: 'ch-06',
    chapterNumber: 6,
    trackId: 2,
    title: 'Functions, Parameter Passing & Recursion',
    subtitle: 'Prototypes, 4 function types, call by value vs reference, array passing & recursion traces',
    mentalModel:
      'Call-by-Value hands your friend a photocopy of your homework (edits stay on their sheet). Call-by-Reference (`int&`) hands them your actual notebook!',
    keyTakeaways: [
      'Library functions (`sqrt`, `pow` in `<cmath>`) come ready-made; User-defined functions follow: ReturnType name(Params) { ... }.',
      '4 Function Categories: (1) No args + No return, (2) Args + No return, (3) No args + Return, (4) Args + Return.',
      'Actual parameters (passed at call site) vs Formal parameters (received in function header). Arrays ALWAYS pass by base address!',
      'Recursion = a function calling itself on a SMALLER subproblem + a Base Case to stop (no Base Case = Stack Overflow crash!).',
    ],
    conceptSteps: [
      {
        title: '1. Function Prototypes & the 4 Argument/Return Types',
        analogy:
          'A Prototype at the top of the file is a menu item ("Burger: takes ingredients, gives Burger") so `main()` knows the helper exists even if the recipe is written at the bottom.',
        explanation:
          'User-defined functions follow 4 classic patterns: (1) `void greet()` (no args, no return), (2) `void printSum(int a, int b)` (args, no return), (3) `int readCode()` (no args, return), and (4) `int add(int a, int b)` (args, return). A Prototype `int add(int, int);` ends with `;` and goes above `main()`.',
        snippet: `#include <iostream>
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
}`,
        symbolBreakdown: [
          { symbol: 'Prototype', meaning: 'Forward declaration above main() ending with semicolon ;' },
          { symbol: 'Actual args', meaning: 'Values placed inside the call, e.g., `5` in `square(5)`' },
          { symbol: 'Formal args', meaning: 'Local parameter names inside definition, e.g., `int n`' },
        ],
        rememberHook: 'Prototype has `;`, Definition has `{ }`. Always check all 4 Void/Return combinations!',
      },
      {
        title: '2. Call by Value vs Call by Reference (&) & const&',
        analogy:
          '`void f(int x)` edits a Xerox photocopy (`x` changes, original stays untouched). `void f(int& x)` opens a direct wire back to the caller’s original box.',
        explanation:
          'Use Call by Value (`int x`) for tiny read-only numbers. Use Call by Reference (`int& x`) when you MUST modify the caller’s variable (like `swapNums(a, b)`). Classic C also passes pointers (`swapPtr(&a, &b)`). Note: if you pass an array `int a[]`, C++ sends the array’s starting address automatically — edits inside modify the original array!',
        snippet: `#include <iostream>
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
}`,
        symbolBreakdown: [
          { symbol: 'int x', meaning: 'Call by value: gets a copy; caller variable stays unchanged' },
          { symbol: 'int& x', meaning: 'Call by reference (C++ alias): edits caller variable directly' },
          { symbol: 'int arr[], int n', meaning: 'Arrays always decay to a pointer + pass length n explicitly!' },
        ],
        rememberHook: 'Need `swap(a, b)` to stick? Put `&` on the parameters!',
      },
      {
        title: '3. How Recursion Works (Base Case + Smaller Step)',
        analogy:
          'Imagine nested Russian dolls: keep opening a smaller doll until you hit the tiniest solid doll at the center (`Base Case`), then close each doll back up while carrying your answer upward.',
        explanation:
          'Every recursive function needs TWO parts: (1) Base Case — the tiny input you solve immediately WITHOUT calling yourself (e.g., `n <= 1`), and (2) Recursive Step — call yourself on a strictly smaller input (e.g., `n - 1` or `n / 10`). Each call pushes a brand-new Stack Frame onto RAM. Missing or unreachable Base Case causes Infinite Recursion -> Stack Overflow!',
        snippet: `#include <iostream>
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
}`,
        symbolBreakdown: [
          { symbol: 'Base case', meaning: 'Stops recursion cleanly (e.g. if (n <= 1) return 1;)' },
          { symbol: 'Call stack frame', meaning: 'Separate RAM copy of n & return address for each call depth' },
        ],
        rememberHook: 'Recursion checklist: (1) Does every path shrink toward Base Case? (2) Does Base Case return directly?',
      },
      {
        title: '4. Recursive Power & Recursive Binary Search',
        analogy:
          'Instead of flipping every page from page 1, Binary Search opens the middle page of a dictionary and throws away half the book every step.',
        explanation:
          'Classic recursive algorithms: Power `power(base, exp)` returns `1` when `exp == 0`, else `base * power(base, exp - 1)`. Recursive Binary Search finds `key` in a sorted array `[low..high]`: if `low > high` return `-1`; check `mid = low + (high - low) / 2` (safe against overflow!); if `a[mid] == key` return `mid`; else recurse left or right half!',
        snippet: `#include <iostream>
using namespace std;

int binSearch(int a[], int low, int high, int key) {
    if (low > high) return -1;
    int mid = low + (high - low) / 2;
    if (a[mid] == key) return mid;
    if (key < a[mid]) return binSearch(a, low, mid - 1, key);
    return binSearch(a, mid + 1, high, key);
}`,
        symbolBreakdown: [
          { symbol: 'low + (high - low)/2', meaning: 'Overflow-safe midpoint formula' },
          { symbol: 'low > high -> -1', meaning: 'Base case when search window becomes empty' },
        ],
        rememberHook: 'Binary Search works ONLY on a SORTED array and cuts the range in half every call.',
      },
    ],
    memoryHooks: [
      {
        question: 'Why does `void f(int x) { x = 99; }` NOT change the variable passed from `main()`?',
        answer: 'Call by value makes a separate photocopy `x` in `f`’s stack frame; use `int& x` (or pointer `int* x`) to modify the original.',
      },
      {
        question: 'What happens if a recursive function forgets its Base Case?',
        answer: 'It keeps pushing new stack frames infinitely until Stack Overflow crashes the program.',
      },
      {
        question: 'What happens to `sizeof(arr)` when an array `int arr[10]` is passed to `void f(int arr[])`?',
        answer: '`arr` decays into an `int*` pointer, so `sizeof(arr)` inside `f` gives pointer size (4 or 8 bytes), NOT 40! Always pass `int n` separately.',
      },
    ],
    predictBeforeRun: {
      prompt: 'Trace what prints for `x = 5` after calling `addTen(x)` AND `realAddTen(x)`!',
      brokenCode: `#include <iostream>
using namespace std;

void addTen(int n) { n += 10; }

int main() {
    int x = 5;
    addTen(x);
    cout << x << endl;
    return 0;
}`,
      fixedCode: `#include <iostream>
using namespace std;

void realAddTen(int& n) { n += 10; }

int main() {
    int x = 5;
    realAddTen(x);
    cout << x << endl;
    return 0;
}`,
      options: ['15', '5 (only the photocopy n inside addTen became 15!)', 'Compiler error', '10'],
      correctIndex: 1,
      explanation:
        '`addTen(int n)` receives `x` by value (photocopy). When `addTen` returns, its copy disappears and `main()`’s `x` is still `5`.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 5,
        caption: '`main()` calls `fact(3)` — stack pushes Frame 1 (`n = 3`).',
        codeExcerpt: 'fact(3)',
        cells: [
          { id: 'f3', name: 'fact Frame 1: n', type: 'int', value: '3 (waits for fact(2))', address: '0x7ffe40', region: 'stack' },
        ],
      },
      {
        step: 2,
        line: 5,
        caption: '`fact(3)` calls `fact(2)` which calls `fact(1)` — 3 separate frames live on the stack at once!',
        codeExcerpt: 'fact(3) -> fact(2) -> fact(1)',
        cells: [
          { id: 'f3', name: 'Frame 1: n', type: 'int', value: '3 * ?', address: '0x7ffe40', region: 'stack' },
          { id: 'f2', name: 'Frame 2: n', type: 'int', value: '2 * ?', address: '0x7ffe20', region: 'stack' },
          { id: 'f1', name: 'Frame 3: n (Base)', type: 'int', value: '1 -> returns 1!', address: '0x7ffe00', region: 'stack', note: 'Base case hit!' },
        ],
      },
      {
        step: 3,
        line: 6,
        caption: 'Stack unwinds bottom-up: Frame 3 returns `1` -> Frame 2 returns `2 * 1 = 2` -> Frame 1 returns `3 * 2 = 6`.',
        codeExcerpt: 'return 3 * 2 = 6',
        cells: [
          { id: 'fres', name: 'Returned to main()', type: 'long long', value: '6', address: '0x7ffe60', region: 'stack', note: 'All recursive frames popped cleanly' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines for recursive `power(int base, int exp)` that computes `base^exp`:',
      lines: [
        'long long power(int base, int exp) {',
        '    if (exp == 0) return 1;',
        '    return 1LL * base * power(base, exp - 1);',
        '}',
      ],
      correctOrder: [0, 1, 2, 3],
      hint: 'Signature -> Base case when exp == 0 -> Multiply base by power(base, exp - 1) -> brace.',
    },
    challenge: {
      title: 'Lab 6: Swap by Reference, Digit Recursion & Binary Search',
      prompt:
        'Write three Classic C++ functions:\n1. `void swapVals(int& a, int& b)` (call by reference).\n2. `int sumDigits(int n)` (recursive; handles non-negative `n`).\n3. `int binSearch(int arr[], int low, int high, int key)` (recursive binary search returning 0-based index or `-1`).\n`main()` reads `a b`, swaps & prints them on line 1; reads `x` and prints `sumDigits(x)` on line 2; reads `n`, `n` sorted integers, and `key`, and prints `binSearch(arr, 0, n - 1, key)` on line 3.',
      starterFiles: {
        'main.cpp': `#include <iostream>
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
`,
      },
      solutionCode: `#include <iostream>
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
`,
      testCases: [
        { id: 't1', tier: 'basic', label: 'Found element in sorted array', stdin: '10 20 472 5 2 4 6 8 10 8', expectedStdout: '20 10\n13\n3' },
        { id: 't2', tier: 'edge', label: 'Key not found + zero digits', stdin: '1 9 0 3 10 20 30 99', expectedStdout: '9 1\n0\n-1' },
        { id: 't3', tier: 'stress', label: 'Single element found', stdin: '-3 7 9051 1 42 42', expectedStdout: '7 -3\n15\n0', isHidden: true },
      ],
      localSanitizerCommand: 'g++ -Wall -Wextra main.cpp -o app && ./app',
      bugTag: 'linker-syntax',
    },
    auditAi: {
      title: 'Spot Missing Reference & Infinite Recursion',
      context: 'Pick ALL buggy lines in these helper functions.',
      lines: [
        'void reset(int x) {',
        '    x = 0;',
        '}',
        'int badFact(int n) {',
        '    return n * badFact(n - 1);',
        '}',
      ],
      acceptedLines: [0, 4],
      explanation:
        'Line 1 passes `x` by value so `x = 0` never modifies the caller (`int& x` needed). Line 5 has NO Base Case (`if (n <= 1) return 1;`), causing infinite recursion and Stack Overflow!',
      fixSnippet: `void reset(int& x) {
    x = 0;
}
int goodFact(int n) {
    if (n <= 1) return 1;
    return n * goodFact(n - 1);
}`,
      bugTag: 'linker-syntax',
    },
    feynman: {
      question:
        'Contrast Call by Value vs Call by Reference, and name the 2 mandatory ingredients every recursive function must have.',
      rubricKeywords: ['copy', 'reference', 'original', 'base', 'smaller', 'stack'],
      sampleChecklist: [
        'Call by value copies the argument; edits stay local.',
        'Call by reference (&) aliases the caller’s variable; edits change the original.',
        'Recursion needs a stopping Base Case and a smaller Recursive Step.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Long-Answer Question: Write the difference table between Call by Value and Call by Reference with swap() examples.',
        'Recursive Fibonacci `fib(n-1) + fib(n-2)` takes exponential O(2^n) calls; iterative loop takes O(n)!',
      ],
      underTheHood: [
        'Every function call pushes parameters + return address + local variables onto the CPU Call Stack (usually only 1-8 MB deep).',
      ],
    },
  },
  {
    id: 'ch-07',
    chapterNumber: 7,
    trackId: 2,
    title: 'Pointers, Arithmetic & Function Pointers',
    subtitle: '& and *, NULL/wild/void/dangling pointers, pointer math, int**, array pointers & fn pointers',
    mentalModel:
      'If a variable `x` is a locker storing `42`, a Pointer `p` is a sticky note storing Locker #104’s street address (`&x`). `*p` walks to Locker #104 and opens the door!',
    keyTakeaways: [
      '`&x` = "Address of x". `int* p = &x;` stores that address. `*p` dereferences (follows the address to read/write `x`).',
      '4 Pointer Varieties: `NULL` (points nowhere intentionally — safe default), `Wild` (uninitialized -> random crash!), `Void*` (generic address, must cast before `*`), `Dangling` (points to freed or out-of-scope RAM -> bug!).',
      'Pointer Math scales by element size: if `int` is 4 bytes and `p = 0x100`, then `p + 1` is `0x104`! Allowed: `+ int`, `- int`, `++`, `--`, `p1 - p2`, `< ==`. Illegal: `p1 + p2`, `*`, `/`.',
      'Advanced shapes: Array of Pointers `int* a[3]`, Pointer to 2D Row `int (*p)[3]`, Double Pointer `int** pp`, and Function Pointer `int (*fn)(int, int)`.',
    ],
    conceptSteps: [
      {
        title: '1. & (Address-of), * (Dereference) & the 4 Pointer States',
        analogy:
          '`&` prints a house’s GPS coordinates; `*` drives there and changes what’s inside the house!',
        explanation:
          'Always initialize pointers immediately — either to `&var` or to `NULL`. NEVER dereference an uninitialized **Wild Pointer** (random address garbage), a **`NULL` Pointer** (always check `if (p != NULL)` first!), or a **Dangling Pointer** (a pointer still holding the address of a destroyed local variable or `delete`d block!). A **`void*`** generic pointer can hold any data address (`void* vp = &x;`), but you MUST cast `(int*)vp` before `*` dereferencing it.',
        snippet: `#include <iostream>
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
}`,
        symbolBreakdown: [
          { symbol: '&x', meaning: 'Address-of operator: gives RAM location of x' },
          { symbol: '*p', meaning: 'Dereference: reads or writes the value stored at address p' },
          { symbol: 'Wild vs Dangling', meaning: 'Wild = uninitialized; Dangling = points to freed/expired RAM!' },
          { symbol: 'void* vp', meaning: 'Untyped address; cast `*(int*)vp` before dereferencing' },
        ],
        rememberHook: 'Initialize EVERY pointer (`&x` or `NULL`). Check `if (p != NULL)` before `*p`!',
      },
      {
        title: '2. Pointer Arithmetic & 1D / 2D Array Traversal',
        analogy:
          'Walking `ptr + 2` does not step 2 inches — it steps 2 WHOLE APARTMENTS (`2 * sizeof(type)` bytes)!',
        explanation:
          'An array name `arr` decays to `&arr[0]`. So `*(arr + i)` is IDENTICAL to `arr[i]`! For a 2D array `int m[2][3]`, `*(m + i)` jumps to row `i`, and `*(*(m + i) + j)` reaches `m[i][j]`. Legal pointer ops: `p + n`, `p - n`, `p++`, `p--`, `p2 - p1` (element distance inside same array), and `p1 == p2`. ILLEGAL: `p1 + p2`, `p1 * p2`, `p1 / p2`.',
        snippet: `#include <iostream>
using namespace std;

int main() {
    int a[4] = {10, 20, 30, 40};
    int* p = a; // points to a[0]
    cout << *(p + 2) << "\\n"; // prints 30!

    int m[2][2] = {{1, 2}, {3, 4}};
    cout << *(*(m + 1) + 0) << endl; // m[1][0] -> 3!
    return 0;
}`,
        symbolBreakdown: [
          { symbol: '*(a + i)', meaning: 'Exact equivalent of a[i]' },
          { symbol: '*(*(m + i) + j)', meaning: 'Exact pointer equivalent of 2D m[i][j]' },
          { symbol: 'p2 - p1', meaning: 'Number of elements between two pointers in the same array' },
        ],
        rememberHook: '`arr[i]` is just syntactic sugar for `*(arr + i)`, and `m[i][j]` is `*(*(m + i) + j)`!',
      },
      {
        title: '3. Array of Pointers vs Pointer to Array vs int**',
        analogy:
          'Read declarations INSIDE-OUT around the variable name using parentheses: `int* p[3]` is an array `[3]` of pointers `*`; `int (*p)[3]` is a pointer `*` to an array `[3]`!',
        explanation:
          'This classic pointer question tests parentheses precedence: `[]` binds tighter than `*`! So `int* rows[3]` creates 3 separate pointers. Putting parentheses `int (*rowPtr)[3] = mat;` creates ONE pointer that jumps by an entire row of 3 `int`s on `rowPtr++`. Meanwhile `int** pp = &p;` stores the address of a pointer (needed to reassign a caller’s pointer in C, or navigate dynamic 2D tables).',
        snippet: `#include <iostream>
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
}`,
        symbolBreakdown: [
          { symbol: 'int* a[3]', meaning: 'Array of 3 int pointers' },
          { symbol: 'int (*p)[3]', meaning: 'Pointer to a whole row of 3 ints (`p++` jumps 12 bytes)' },
          { symbol: 'int** pp', meaning: 'Double pointer: stores address of an `int*` pointer' },
        ],
        rememberHook: 'Parentheses win: `(*p)[3]` = 1 Pointer to Row; `*a[3]` = Array of 3 Pointers.',
      },
      {
        title: '4. Function Pointers (`int (*fn)(int, int)`)',
        analogy:
          'A TV remote button can be programmed to point to Channel 1 (`add`) or Channel 2 (`mul`) at runtime!',
        explanation:
          'Just like variables live at memory addresses, compiled functions live in memory too! `int (*op)(int, int)` declares a pointer `op` capable of holding ANY function taking `(int, int)` and returning `int`. Call it cleanly with `op(3, 4)` (or `(*op)(3, 4)`). Never return the address of a local variable (`return &localVar;` creates a Dangling Pointer!).',
        snippet: `#include <iostream>
using namespace std;

int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }

int main() {
    int (*op)(int, int) = add;
    cout << op(3, 4) << "\\n"; // 7
    op = mul;
    cout << op(3, 4) << endl;  // 12
    return 0;
}`,
        symbolBreakdown: [
          { symbol: 'int (*op)(int, int)', meaning: 'Pointer to a function taking (int, int) and returning int' },
          { symbol: 'Dangling return trap', meaning: 'NEVER `return &local;` — local dies when the function exits!' },
        ],
        rememberHook: 'Same inside-out parentheses rule: `int (*fn)(int, int)` = pointer `*fn` to function.',
      },
    ],
    memoryHooks: [
      {
        question: 'Explain the difference between a Wild Pointer and a Dangling Pointer.',
        answer: 'Wild = uninitialized pointer pointing at random garbage. Dangling = once valid, now pointing to dead/freed/expired stack or heap memory.',
      },
      {
        question: 'If `int a[4] = {10, 20, 30, 40};` sits at `0x1000` (`sizeof(int) = 4`), what is `a + 2` and `*(a + 2)`?',
        answer: 'Address `a + 2` is `0x1008` (jumped 2 * 4 = 8 bytes); `*(a + 2)` is `30`.',
      },
      {
        question: 'Distinguish `int* p[5]` from `int (*p)[5]`.',
        answer: '`int* p[5]` is an array of 5 pointers. `int (*p)[5]` is a single pointer to an array of 5 ints.',
      },
    ],
    predictBeforeRun: {
      prompt: 'Look closely at `getPtr()`. Why does dereferencing `p` inside `main()` cause Undefined Behavior / garbage?',
      brokenCode: `#include <iostream>
using namespace std;

int* getPtr() {
    int temp = 50;
    return &temp; // Dangling pointer!
}

int main() {
    int* p = getPtr();
    cout << *p << endl;
    return 0;
}`,
      fixedCode: `#include <iostream>
using namespace std;

int getVal() {
    int temp = 50;
    return temp; // Return a value copy, OR allocate dynamically if needed
}

int main() {
    int val = getVal();
    cout << val << endl;
    return 0;
}`,
      options: [
        'It safely prints 50 everywhere',
        'Dangling pointer: `temp` is destroyed when `getPtr()` returns, leaving `p` pointing at dead stack memory',
        'Compiler stops you with an error every time',
        'p automatically becomes NULL',
      ],
      correctIndex: 1,
      explanation:
        'Local variable `temp` lives on `getPtr()`’s Stack Frame, which pops the instant `getPtr()` returns! Returning `&temp` creates a classic **Dangling Pointer**.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 5,
        caption: '`x = 10` on stack; `p = &x` stores `0x7ffe20`; `pp = &p` stores `0x7ffe30`.',
        codeExcerpt: 'int x = 10; int* p = &x; int** pp = &p;',
        cells: [
          { id: 'vx', name: 'x', type: 'int', value: '10', address: '0x7ffe20', region: 'stack' },
          { id: 'vp', name: 'p', type: 'int*', value: '0x7ffe20', address: '0x7ffe30', region: 'stack', pointsTo: 'vx' },
          { id: 'vpp', name: 'pp', type: 'int**', value: '0x7ffe30', address: '0x7ffe38', region: 'stack', pointsTo: 'vp' },
        ],
      },
      {
        step: 2,
        line: 6,
        caption: '`**pp = 99;` follows `pp -> p -> x` and updates `x` directly in RAM.',
        codeExcerpt: '**pp = 99;',
        cells: [
          { id: 'vx', name: 'x', type: 'int', value: '99', address: '0x7ffe20', region: 'stack', note: 'Mutated through double dereference!' },
          { id: 'vp', name: 'p', type: 'int*', value: '0x7ffe20', address: '0x7ffe30', region: 'stack', pointsTo: 'vx' },
          { id: 'vpp', name: 'pp', type: 'int**', value: '0x7ffe30', address: '0x7ffe38', region: 'stack', pointsTo: 'vp' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to safely swap two integers using pointers (`int*`) and check for `NULL`:',
      lines: [
        'void ptrSwap(int* a, int* b) {',
        '    if (a == NULL || b == NULL) return;',
        '    int tmp = *a;',
        '    *a = *b;',
        '    *b = tmp;',
        '}',
      ],
      correctOrder: [0, 1, 2, 3, 4, 5],
      hint: 'Guard NULL first -> dereference *a into tmp -> copy *b to *a -> copy tmp to *b.',
    },
    challenge: {
      title: 'Lab 7: Pointer Arithmetic, Double Pointer & Function Pointer Dispatcher',
      prompt:
        'Using pointers:\n1. Implement `int sumViaPtr(int* arr, int n)` using pointer arithmetic `*(arr + i)`.\n2. Implement `int addOp(int a, int b)` and `int mulOp(int a, int b)`, plus `void selectOp(int (**op)(int, int), char ch)` (or select a function pointer!) that picks `addOp` when `ch == \'+\'` and `mulOp` otherwise.\n`main()` reads `n`, `n` integers into `arr`, and `a b ch`. Line 1 prints `sumViaPtr(arr, n)`; Line 2 prints the result of calling the chosen function pointer on `(a, b)`.',
      starterFiles: {
        'main.cpp': `#include <iostream>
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
`,
      },
      solutionCode: `#include <iostream>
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
`,
      testCases: [
        { id: 't1', tier: 'basic', label: 'Array sum + addOp', stdin: '4 1 2 3 4 5 7 +', expectedStdout: '10\n12' },
        { id: 't2', tier: 'edge', label: 'Array sum + mulOp', stdin: '3 10 -2 5 6 4 *', expectedStdout: '13\n24' },
        { id: 't3', tier: 'stress', label: 'Negative product', stdin: '1 99 -3 8 *', expectedStdout: '99\n-24', isHidden: true },
      ],
      localSanitizerCommand: 'g++ -Wall -Wextra -fsanitize=address main.cpp -o app && ./app',
      bugTag: 'dangling-pointer',
    },
    auditAi: {
      title: 'Spot Wild, Void & Dangling Pointer Bugs',
      context: 'Select ALL lines that crash or contain Undefined Behavior.',
      lines: [
        'int val = 5;',
        'int* wild;',
        '*wild = 10;',
        'void* vp = &val;',
        'cout << *vp << endl;',
        'int* p1 = &val, *p2 = &val;',
        'int bad = p1 + p2;',
      ],
      acceptedLines: [2, 4, 6],
      explanation:
        'Line 3 dereferences an uninitialized Wild Pointer `*wild`! Line 5 tries to dereference `void* vp` directly without casting `(int*)vp` first. Line 7 attempts illegal pointer + pointer addition (`p1 + p2`).',
      fixSnippet: `int val = 5;
int* p1 = &val;
*p1 = 10;
void* vp = &val;
cout << *(int*)vp << endl;`,
      bugTag: 'dangling-pointer',
    },
    feynman: {
      question:
        'Explain in plain English what `void*`, `int**`, `int (*p)[3]`, and `int (*fn)(int, int)` each point to, and why `p + 1` on an `int*` moves 4 bytes instead of 1.',
      rubricKeywords: ['sizeof', 'generic', 'cast', 'pointer', 'row', 'function'],
      sampleChecklist: [
        'p + 1 scales by sizeof(T) bytes (4 bytes for int).',
        'void* holds any address and must be cast before dereferencing.',
        'int** points to an int*, int (*p)[3] points to a 3-int row, int (*fn)(int,int) points to a function.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Classic Pointer Comparison: Array of pointers (`int* p[5]`) vs Pointer to array (`int (*p)[5]`).',
        'Illegal pointer ops list: NEVER `p1 + p2`, `p1 * p2`, `p1 / p2`, `p1 % p2`, or `p + 1.5`.',
      ],
      underTheHood: [
        'Dereferencing `NULL` crashes via Segmentation Fault on page `0x0`, intentionally left unmapped by OS kernels to catch bad pointers fast.',
      ],
    },
  },
  {
    id: 'ch-08',
    chapterNumber: 8,
    trackId: 2,
    title: 'Dynamic Memory & Classes Basics',
    subtitle: 'new/delete leaks, struct vs class, arrow ->, constructors, this->, const methods & destructors',
    mentalModel:
      'A `class` builds on everything from functions and pointers: it glues data fields and helper functions into one blueprint — and if that object rents Heap memory with `new`, its `~Destructor()` automatically returns the key (`delete`) when it dies!',
    keyTakeaways: [
      'Heap allocations (`new` / `new[]`) outlive the stack frame and MUST be paired 1-to-1 with `delete` / `delete[]` (never `malloc`+`delete` or `new[]`+`delete`). Set deleted pointers to `NULL`.',
      '`struct` defaults members to `public`; `class` defaults members to `private` (encapsulation!).',
      'Use `.` on an object (`box.get()`), and arrow `->` on a pointer (`ptr->get()`, shorthand for `(*ptr).get()`). Inside a method, `this->x` refers to the current object’s own field.',
      'Constructors initialize fields at birth; Destructors (`~ClassName()`) clean up automatically when an object leaves scope — bridging C basics into OOP!',
    ],
    conceptSteps: [
      {
        title: '1. Dynamic Heap Memory: new / delete vs Leaks',
        analogy:
          'Stack memory is a hotel room checked out automatically when a function ends. Heap memory (`new` / `malloc`) is a rented storage unit — if you lose the key before calling `delete`, that memory leaks forever!',
        explanation:
          'Classic C uses `malloc`/`free`; Classic C++ upgrades to `new` / `delete` (single object) and `new[]` / `delete[]` (arrays), which also run constructors and destructors! Rules: (1) Pair `new` <-> `delete`, and `new[]` <-> `delete[]`. (2) Set pointer to `NULL` after deleting so a second `delete` never crashes (double-free). (3) Returning without `delete` causes a **Memory Leak**.',
        snippet: `#include <iostream>
using namespace std;

int main() {
    int n = 4;
    int* arr = new int[n]; // Allocated on HEAP
    for (int i = 0; i < n; i++) arr[i] = (i + 1) * 10;

    cout << arr[2] << endl;
    delete[] arr; // Must match new[]!
    arr = NULL;   // Prevents dangling pointer reuse
    return 0;
}`,
        symbolBreakdown: [
          { symbol: 'new T / delete p', meaning: 'Allocates / frees 1 object on the Heap' },
          { symbol: 'new T[n] / delete[] p', meaning: 'Allocates / frees a dynamic array on the Heap' },
          { symbol: 'Memory leak', meaning: 'Forgetting delete[] before losing the pointer' },
        ],
        rememberHook: 'Always match `new` with `delete`, `new[]` with `delete[]`, then `p = NULL;`!',
      },
      {
        title: '2. struct vs class & Encapsulation',
        analogy:
          'A `struct` is an open glass display case (`public` by default); a `class` is a locked vault (`private` by default) with teller windows (`public` methods).',
        explanation:
          'Both `struct` and `class` end with a semicolon `};` after their closing brace! In a `class`, putting data fields under `private:` prevents outside code from setting invalid values like negative age; `public:` member functions validate and expose controlled access.',
        snippet: `#include <iostream>
using namespace std;

class BankVault {
private:
    int balance;
public:
    BankVault(int start) { balance = (start >= 0) ? start : 0; }
    void deposit(int amt) { if (amt > 0) balance += amt; }
    int getBalance() const { return balance; }
};`,
        symbolBreakdown: [
          { symbol: 'private: vs public:', meaning: 'Controls whether external code can touch data directly' },
          { symbol: 'const method', meaning: '`int getBalance() const` promises not to mutate the object' },
          { symbol: '};', meaning: 'Mandatory semicolon at the end of every struct/class definition' },
        ],
        rememberHook: '`struct` = open (`public` default). `class` = locked (`private` default). Don’t forget `};`!',
      },
      {
        title: '3. Constructors, this-> & Arrow Operator (->)',
        analogy:
          'A Constructor sets up every newborn object cleanly; `this->` means "MY own field" when a parameter shares the same name.',
        explanation:
          'A Constructor has the exact same name as the class and NO return type. Member initializer lists (`Box(int v) : value(v) {}`) initialize fields directly. If you hold a pointer `BankVault* ptr = new BankVault(100);`, access members via `ptr->getBalance()` (`->` dereferences AND accesses in one step!).',
        snippet: `#include <iostream>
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
}`,
        symbolBreakdown: [
          { symbol: 'this->field', meaning: 'Pointer to the current object; disambiguates local param vs field' },
          { symbol: 'ptr->method()', meaning: 'Identical to `(*ptr).method()` for object pointers' },
        ],
        rememberHook: 'Object dot `.` (`obj.f()`); Pointer arrow `->` (`ptr->f()`).',
      },
      {
        title: '4. Destructors (~ClassName) Cleanup Automatically',
        analogy:
          'A Destructor is the object’s self-cleanup crew triggered automatically when it leaves its `{ }` scope — so you never forget `delete[]`!',
        explanation:
          'Named `~ClassName()` with NO arguments and NO return type, the destructor runs automatically when a stack object exits `{ }` or when `delete ptr;` runs on a heap object. Wrapping `new[]` inside a class constructor and `delete[]` inside its destructor guarantees leak-free cleanup — a superpower you will expand in OOP Design!',
        snippet: `#include <iostream>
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
};`,
        symbolBreakdown: [
          { symbol: '~IntBuffer()', meaning: 'Destructor runs automatically on scope exit or delete' },
        ],
        rememberHook: 'Born -> Constructor runs. Dies (`}` or `delete`) -> `~Destructor()` frees Heap RAM!',
      },
    ],
    memoryHooks: [
      {
        question: 'What happens if you allocate with `int* p = new int[10];` and forget `delete[] p;`?',
        answer: 'A Memory Leak — the Stack pointer `p` disappears at `}`, leaving 40 bytes stranded on the Heap.',
      },
      {
        question: 'What is the ONLY language difference between `struct` and `class` in C++?',
        answer: 'Default member (and base inheritance) visibility: `struct` is `public` by default; `class` is `private` by default.',
      },
      {
        question: 'When does a Destructor `~ClassName()` get called?',
        answer: 'Automatically when a stack object exits its `{ }` scope, or immediately when `delete ptr;` is called on a heap object.',
      },
    ],
    predictBeforeRun: {
      prompt: 'Inspect `makeLeak()`. What bug happens every time `makeLeak()` finishes?',
      brokenCode: `#include <iostream>
using namespace std;

void makeLeak() {
    int* buf = new int[100];
    buf[0] = 7;
    cout << buf[0] << endl;
} // buf vanishes without delete[]!`,
      fixedCode: `#include <iostream>
using namespace std;

void safeBuffer() {
    int* buf = new int[100];
    buf[0] = 7;
    cout << buf[0] << endl;
    delete[] buf;
    buf = NULL;
}`,
      options: [
        'Nothing, C++ has a garbage collector that frees buf',
        'Memory leak: the Stack pointer `buf` dies at `}`, trapping 400 bytes on the Heap forever',
        'Compiler automatically adds delete[] buf',
        'The array prints garbage before exiting',
      ],
      correctIndex: 1,
      explanation:
        'Classic C++ does NOT have garbage collection! When `buf` leaves scope, the Stack pointer disappears, leaking the 100-int Heap block until you explicitly call `delete[] buf;` (or wrap it in a class Destructor).',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 5,
        caption: '`IntBuffer* b = new IntBuffer(3);` puts pointer `b` on Stack, object on Heap, and `data` buffer on Heap.',
        codeExcerpt: 'IntBuffer* b = new IntBuffer(3);',
        cells: [
          { id: 'sb', name: 'b (ptr)', type: 'IntBuffer*', value: '0x2010', address: '0x7ffe20', region: 'stack', pointsTo: 'hb' },
          { id: 'hb', name: 'IntBuffer obj', type: 'size=3, data=0x2040', value: '0x2040', address: '0x2010', region: 'heap', pointsTo: 'harr' },
          { id: 'harr', name: 'data[0..2]', type: 'int[3]', value: 'Heap array', address: '0x2040', region: 'heap' },
        ],
      },
      {
        step: 2,
        line: 9,
        caption: '`delete b;` triggers `~IntBuffer()` -> frees `data[]` FIRST, then frees the `IntBuffer` object cleanly!',
        codeExcerpt: 'delete b; b = NULL;',
        cells: [
          { id: 'sb', name: 'b (ptr)', type: 'IntBuffer*', value: 'NULL', address: '0x7ffe20', region: 'stack', note: 'Safe zeroed pointer!' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines for a leak-free `DynArray` class with constructor, getter, and destructor:',
      lines: [
        'class DynArray {',
        'private: int* data;',
        'public:',
        '    DynArray(int n) { data = new int[n]; }',
        '    void set(int i, int v) { data[i] = v; }',
        '    int get(int i) const { return data[i]; }',
        '    ~DynArray() { delete[] data; }',
        '};',
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6, 7],
      hint: 'class -> private pointer -> public: -> constructor new[] -> methods -> ~destructor delete[] -> };',
    },
    challenge: {
      title: 'Lab 8: Safe Dynamic Scoreboard Class',
      prompt:
        'Build a `class ScoreBoard` in Classic C++ holding a private `int* scores` and `int count`. Give it:\n- Constructor `ScoreBoard(int n)` allocating `new int[n]`\n- Destructor `~ScoreBoard()` calling `delete[] scores;`\n- `void setScore(int idx, int val)`\n- `int maxScore() const` returning the highest score.\n`main()` reads `n`, allocates a `ScoreBoard` on the heap using `new ScoreBoard(n)`, populates it using `->setScore(...)`, prints `sb->maxScore()`, and frees it with `delete sb;`.',
      starterFiles: {
        'main.cpp': `#include <iostream>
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
`,
      },
      solutionCode: `#include <iostream>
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
`,
      testCases: [
        { id: 't1', tier: 'basic', label: 'Positive scores', stdin: '4 12 85 43 79', expectedStdout: '85' },
        { id: 't2', tier: 'edge', label: 'All negative scores', stdin: '3 -50 -10 -30', expectedStdout: '-10' },
        { id: 't3', tier: 'stress', label: 'Single score', stdin: '1 999', expectedStdout: '999', isHidden: true },
      ],
      localSanitizerCommand: 'g++ -Wall -Wextra -fsanitize=address main.cpp -o app && ./app',
      bugTag: 'memory-leak',
    },
    auditAi: {
      title: 'Catch Mismatched delete & Missing Destructor Bugs',
      context: 'Pick ALL buggy lines in this dynamic memory & class snippet.',
      lines: [
        'int* arr = new int[5];',
        'delete arr;',
        'arr[0] = 42;',
        'class Point {',
        '    int x, y;',
        '}',
      ],
      acceptedLines: [1, 2, 5],
      explanation:
        'Line 2 uses `delete` instead of `delete[]` for `new[]`! Line 3 writes into `arr[0]` AFTER freeing it (use-after-free!). Line 6 forgets the mandatory semicolon `};` after the class body.',
      fixSnippet: `int* arr = new int[5];
arr[0] = 42;
delete[] arr;
arr = NULL;

class Point {
    int x, y;
};`,
      bugTag: 'memory-leak',
    },
    feynman: {
      question:
        'Why must `new[]` always be paired with `delete[]`, what does the `->` operator do, and why is freeing heap memory inside a `~Destructor()` better than freeing it manually everywhere?',
      rubricKeywords: ['heap', 'delete[]', 'leak', 'pointer', 'destructor', 'scope'],
      sampleChecklist: [
        'new[] allocates an array header on the heap, so delete[] must free the whole array.',
        'ptr->member accesses a member through a class/struct pointer ((*ptr).member).',
        'Putting delete[] inside ~Destructor() automates cleanup whenever the object leaves scope or is deleted.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Next chapter teaser (OOP Design!): Notice what happens if you write `ScoreBoard b = a;` when `ScoreBoard` holds a raw `int* scores` — shallow copy double-frees the same pointer unless you write a Copy Constructor (Chapter 9!).',
        'Quick check: `delete` vs `free()` — `delete` runs the C++ destructor; `free()` does NOT!',
      ],
      underTheHood: [
        'Every non-static member function silently receives `ClassName* const this` as a hidden first parameter.',
      ],
    },
  },
];
