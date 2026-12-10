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
        title: '1. 1D & 2D Arrays (Contiguous RAM Lockers)',
        subtopics: ['0-Based Indexing (0 to n-1)', 'Partial Initialization & Zero-Fill', 'Out-of-Bounds UB Trap', '2D Matrices & Row-Major Order', 'Nested Loop Matrix Traversal'],
        analogy:
          'A **1D array** is one straight hallway of numbered lockers `0, 1, 2, ...`; a **2D array** is an apartment building with `rows` floors and `cols` rooms per floor!',
        explanation:
          'An **Array** stores a fixed number of same-type elements side-by-side in one contiguous strip of RAM. Declaring `int a[5] = {10, 20};` places `10` at index `0`, `20` at index `1`, and automatically sets the remaining trailing slots (`2, 3, 4`) to `0` (whereas leaving `int a[5];` completely uninitialized leaves garbage!). Because indexing starts at `0`, an array of size `n` has valid slots **`0` through `n - 1`** — touching `a[n]` or `a[-1]` reads/writes neighboring RAM (**Undefined Behavior!**). A **2D Matrix** `int m[2][3]` has `2` rows and `3` columns (`2 * 3 = 6` total elements), stored in **Row-Major Order** (all of row `0` first, then row `1`). Walk 2D arrays with an outer `row` loop and inner `col` loop.',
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
        examples: [
          {
            label: 'Normal Case: Summing a 1D Array & Reading 2D Matrix',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Sum=50 grid[1][0]=3',
            whyItWorks: 'The loop runs `i = 0, 1, 2, 3` (`i < 4` stops safely before `4`), and `grid[1][0]` reads row `1`, column `0` (`3`).',
          },
          {
            label: 'Edge Case / Common Trap: Partial Zero-Fill & Safe Bounds',
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[5] = {7, 9}; // Slots 2, 3, 4 auto-become 0!
    for (int i = 0; i < 5; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;
    return 0;
}`,
            expectedOutput: '7 9 0 0 0 ',
            whyItWorks: 'Providing at least one value inside `{ }` initializes every remaining slot to `0`, and `i < 5` prevents out-of-bounds access at `arr[5]`.',
          },
          {
            label: 'Real-World Mini-Scenario: Student Marks Table Row Averages',
            code: `#include <iostream>
using namespace std;

int main() {
    int marks[2][3] = {{80, 90, 70}, {60, 75, 85}};
    for (int r = 0; r < 2; r++) {
        int rowSum = 0;
        for (int c = 0; c < 3; c++) rowSum += marks[r][c];
        cout << "Student " << r << " total=" << rowSum << "\\n";
    }
    return 0;
}`,
            expectedOutput: 'Student 0 total=240\nStudent 1 total=220',
            whyItWorks: 'Row-major nested loops walk each student row cleanly and compute each row’s total.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'a[0] ... a[n - 1]', meaning: 'Zero-based indexing; last valid slot is always `n - 1` (never `a[n]`!)' },
          { symbol: 'int a[5] = {7};', meaning: 'Sets `a[0] = 7` and zero-initializes `a[1..4]` automatically' },
          { symbol: 'mat[r][c]', meaning: '2D matrix element at row `r`, column `c` (stored row-by-row in RAM)' },
        ],
        rememberHook: 'Size `n` means valid slots `0` to `n - 1`. Writing `a[n]` corrupts neighboring memory!',
        checkQuestion: 'Why does `int a[5] = {1};` fill slots `1..4` with `0` while `int a[5];` leaves garbage, and what is the last valid index of `a`? Ready for Topic 2?',
      },
      {
        title: '2. C-Strings & the \\0 Null Terminator',
        subtopics: ['char Array + \\0 Stop Sign', 'N + 1 Capacity Rule', 'strlen vs sizeof Difference', 'Safe cin.getline(buf, N) vs gets()', 'Missing \\0 Garbage Hazard'],
        analogy:
          '`"CAT"` takes **4 lockers**, not 3: `[C][A][T][\\0]`. That trailing `\\0` is a red STOP sign telling `cout` and `strlen` where the word ends!',
        explanation:
          'In classic C and C++, a **C-String** is simply a `char` array ending with the **Null Terminator `\'\\0\'`** (ASCII numeric value `0`). Whenever you write `"CAT"` in double quotes, C++ automatically appends `\'\\0\'` at the end. If you forget space for `\'\\0\'` (like manually building `char bad[3] = {\'C\', \'A\', \'T\'};`), `cout << bad;` keeps reading random RAM bytes past your array until it bumps into a random zero byte! Remember the crucial distinction: **`strlen("CAT")` returns `3`** (counts letters before `\'\\0\'`), whereas **`sizeof("CAT")` returns `4`** (counts all bytes including `\'\\0\'`). To read a full line with spaces safely, use `cin.getline(buf, N)` — never use old unsafe `gets()`, which was removed from C++ because it cannot limit input length.',
        snippet: `#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char word[10] = "CAT"; // Occupies C, A, T, \\0 (4 bytes used)
    cout << "strlen=" << strlen(word)
         << " sizeof=" << sizeof(word) << endl;
    return 0;
}`,
        examples: [
          {
            label: 'Normal Case: strlen() vs sizeof() on a C-String Buffer',
            code: `#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char lang[] = "CPP"; // Compiler sizes it to 4: C, P, P, \\0
    cout << "Text=" << lang << " len=" << strlen(lang)
         << " bytes=" << sizeof(lang) << endl;
    return 0;
}`,
            expectedOutput: 'Text=CPP len=3 bytes=4',
            whyItWorks: '`strlen` counts characters up to `\'\\0\'` (`3`), while `sizeof` returns the total array allocation including `\'\\0\'` (`4`).',
          },
          {
            label: 'Edge Case / Common Trap: Truncating Manually With \\0',
            code: `#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char msg[16] = "Hello World";
    msg[5] = '\\0'; // Early STOP sign!
    cout << "msg=" << msg << " len=" << strlen(msg) << endl;
    return 0;
}`,
            expectedOutput: 'msg=Hello len=5',
            whyItWorks: 'Both `cout` and `strlen` stop immediately at the first `\'\\0\'` at index `5`, ignoring `" World"` after it!',
          },
          {
            label: 'Real-World Mini-Scenario: Safe Line Buffer Sizing (N + 1)',
            code: `#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char code[6] = "AB123"; // 5 chars + 1 slot for '\\0' = 6
    cout << "ID=" << code << " LastChar=" << code[strlen(code) - 1] << endl;
    return 0;
}`,
            expectedOutput: 'ID=AB123 LastChar=3',
            whyItWorks: 'Declaring `char code[6]` leaves room for all `5` characters plus the mandatory trailing `\'\\0\'`.',
          },
        ],
        symbolBreakdown: [
          { symbol: "'\\0'", meaning: 'Null character (integer `0`) marking the stop sign of every C-string' },
          { symbol: 'strlen(s)', meaning: 'Counts characters BEFORE `\'\\0\'` (excludes the null byte)' },
          { symbol: 'sizeof(s)', meaning: 'Returns total byte capacity of the array (includes `\'\\0\'`)' },
          { symbol: 'cin.getline(buf, N)', meaning: 'Safely reads up to `N - 1` chars including spaces and adds `\'\\0\'`' },
        ],
        rememberHook: 'Need `N` letters? Declare `char s[N + 1];` so `\'\\0\'` always fits! `strlen` stops at `\'\\0\'`; `sizeof` counts all bytes.',
        checkQuestion: 'Why does `"CAT"` require `char s[4]` instead of `char s[3]`, and why does `strlen("CAT")` return `3` while `sizeof("CAT")` returns `4`? Ready for Topic 3?',
      },
      {
        title: '3. Essential <cstring> Functions',
        subtopics: ['Why s1 == s2 and s1 = s2 Fail', 'strcpy / strncpy & strcat', 'strcmp(a, b) == 0 Trap', 'strstr Substring Search', 'strtok Token Splitting'],
        analogy:
          'You cannot check if two houses have matching furniture just by comparing their street addresses (`h1 == h2`)! `<cstring>` helpers walk room-by-room comparing the letters inside.',
        explanation:
          'Because a C-string array name decays to its RAM starting address, writing `s1 == s2` compares memory addresses (almost always false!), and `s1 = s2` won’t even compile! Instead, include `<cstring>` and use: **`strcpy(dest, src)`** to copy `src` into `dest` (`strncpy` limits copy length), **`strcat(dest, src)`** to append `src` onto `dest` (ensure `dest` has enough capacity for both strings plus `\'\\0\'`!), **`strcmp(a, b)`** to compare alphabetically — **TRAP:** `strcmp` returns **`0`** when strings are EQUAL (`< 0` if `a` comes before `b`, `> 0` if `a` comes after `b`), so ALWAYS write `if (strcmp(a, b) == 0)`! Also know **`strstr(haystack, needle)`** (returns a pointer to the first match or `NULL`) and **`strtok(s, delim)`** (splits tokens in place by writing `\'\\0\'` over delimiters; pass `NULL` on subsequent calls).',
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
        examples: [
          {
            label: 'Normal Case: Copy, Append & Compare With <cstring>',
            code: `#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char first[30] = "Code";
    char full[30];
    strcpy(full, first);
    strcat(full, "Craft");
    cout << full << " cmp=" << strcmp(full, "CodeCraft") << endl;
    return 0;
}`,
            expectedOutput: 'CodeCraft cmp=0',
            whyItWorks: '`strcpy` copies `"Code"`, `strcat` appends `"Craft"`, and `strcmp` returns `0` because `"CodeCraft"` matches identically.',
          },
          {
            label: 'Edge Case / Common Trap: strcmp == 0 & strstr NULL Check',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Found tail: cpp_fast\napple vs banana: 1',
            whyItWorks: '`strstr` returns a pointer starting at `"cpp"` (`!= NULL`), and `strcmp("apple", "banana")` is negative (`< 0`) because `\'a\'` precedes `\'b\'`.',
          },
          {
            label: 'Real-World Mini-Scenario: Splitting CSV Fields With strtok',
            code: `#include <iostream>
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
}`,
            expectedOutput: '[Alice] [92] [Pass] ',
            whyItWorks: 'The first `strtok(csv, ",")` returns `"Alice"`, and subsequent `strtok(NULL, ",")` calls resume from where the last delimiter was replaced by `\'\\0\'`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'strcmp(a, b) == 0', meaning: 'TRUE only when `a` and `b` match character-for-character (`0` = zero difference!)' },
          { symbol: 'strcpy / strcat', meaning: 'Copy or append into a destination buffer large enough to hold the result + `\'\\0\'`' },
          { symbol: 'strstr(s, sub)', meaning: 'Returns pointer to first occurrence of `sub` inside `s`, or `NULL` if missing' },
          { symbol: 'strtok(s, ",")', meaning: 'Splits tokens in place (pass `NULL` on the 2nd+ calls until it returns `NULL`)' },
        ],
        rememberHook: '`strcmp(a, b) == 0` means EQUAL! (`0` means zero difference — writing `if (strcmp(a, b))` does the exact opposite!)',
        checkQuestion: 'Why does `if (s1 == s2)` fail on two `char` arrays, and why does `strcmp(s1, s2)` return `0` when they match? Ready for Topic 4?',
      },
      {
        title: '4. ASCII Character Math, atoi/atof & In-Place Reversal',
        subtopics: ['ASCII Codes (0=48, A=65, a=97)', 'Digit Math (ch - \'0\')', 'Case Conversion (ch - 32 / <cctype>)', 'atoi / atof / atol (<cstdlib>)', 'Portable 2-Pointer Reverse vs strrev'],
        analogy:
          'Every character on your keyboard is secretly just a number on an **ASCII chart**: `\'0\'` is `48`, `\'A\'` is `65`, and `\'a\'` is `97` — so letters obey simple addition and subtraction!',
        explanation:
          'Because `char` stores a tiny ASCII integer, you can convert characters without giant `if` chains: a digit `\'0\'..\'9\'` becomes an integer via **`ch - \'0\'`** (for example `\'7\' - \'0\' == 7`), and lowercase `\'a\'..\'z\'` becomes uppercase `\'A\'..\'Z\'` by subtracting `32` (`\'a\' - \'A\' == 32`, or call `toupper(ch)` from `<cctype>`). To parse whole number strings like `"42"` or decimal strings like `"3.14"`, use **`atoi(str)`**, **`atol(str)`**, or **`atof(str)`** from `<cstdlib>`. Note: old textbook helpers `strrev`, `strlwr`, and `strupr` are non-standard DOS/MSVC extensions that fail to compile on modern Clang/GCC — in portable C++, reverse any C-string cleanly with a **2-pointer swap loop** (`i = 0`, `j = strlen(s) - 1`)!',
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
            word[i] = (char)(word[i] - 32); // 'a'..'z' -> 'A'..'Z'
        }
    }
    cout << val << " " << word << endl;
    return 0;
}`,
        examples: [
          {
            label: 'Normal Case: Digit Char Math & Uppercase Conversion',
            code: `#include <iostream>
using namespace std;

int main() {
    char digit = '9';
    int num = digit - '0';
    char ch = 'm';
    char upper = (char)(ch - ('a' - 'A'));
    cout << (num + 1) << " " << upper << endl;
    return 0;
}`,
            expectedOutput: '10 M',
            whyItWorks: '`\'9\' - \'0\'` computes `57 - 48 = 9`, and subtracting `32` shifts `\'m\'` (`109`) to `\'M\'` (`77`).',
          },
          {
            label: 'Edge Case / Common Trap: Portable 2-Pointer Reverse (No strrev!)',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'olleh',
            whyItWorks: 'Swapping outer letters inward stops at `l >= r`, works on odd, even, and empty strings (`r = -1`), and compiles everywhere without non-standard `strrev`.',
          },
          {
            label: 'Real-World Mini-Scenario: Parsing Price String With atof()',
            code: `#include <iostream>
#include <cstdlib>
using namespace std;

int main() {
    char priceText[] = "19.50";
    char qtyText[] = "4";
    double total = atof(priceText) * atoi(qtyText);
    cout << "Order Total = " << total << endl;
    return 0;
}`,
            expectedOutput: 'Order Total = 78',
            whyItWorks: '`atof("19.50")` returns `19.5` and `atoi("4")` returns `4`, allowing real math on text inputs.',
          },
        ],
        symbolBreakdown: [
          { symbol: "ch - '0'", meaning: 'Converts ASCII digit `\'0\'..\'9\'` to integer `0..9`' },
          { symbol: 'ch - 32', meaning: 'Converts lowercase `\'a\'..\'z\'` to uppercase `\'A\'..\'Z\'` (or use `toupper(ch)`)' },
          { symbol: 'atoi / atof / atol', meaning: 'From `<cstdlib>`: converts C-string text to `int` / `double` / `long`' },
        ],
        rememberHook: 'ASCII: `\'0\' = 48`, `\'A\' = 65`, `\'a\' = 97` (gap `32`). Never rely on non-standard `strrev` — write a 2-pointer `while (l < r)` swap!',
        checkQuestion: 'How does `\'7\' - \'0\'` turn into integer `7`, and why should we write a 2-pointer loop instead of calling `strrev`? Ready for Chapter 6?',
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
        title: '1. Function Prototypes, Library Functions & the 4 Categories',
        subtopics: ['Library (<cmath>) vs User-Defined', 'Prototypes vs Definitions', '4 Argument/Return Combinations', 'Actual vs Formal Parameters', 'Early return Exit'],
        analogy:
          'A **Prototype** at the top of your file is a restaurant menu item ("Square: takes 1 `int`, gives back 1 `int`") so `main()` can order it right away even if the kitchen recipe sits below `main()`!',
        explanation:
          'Functions break huge programs into small, reusable, testable pieces. **Library functions** like `sqrt(16.0)` and `pow(2.0, 3)` (`<cmath>`) come ready-made, while **User-defined functions** follow `ReturnType name(Params) { ... }`. They fall into 4 classic categories: **(1)** No args + No return (`void greet()`), **(2)** Args + No return (`void printSum(int a, int b)`), **(3)** No args + Return (`int getCode()`), and **(4)** Args + Return (`int square(int n)`). Values passed at the call site (`5` in `square(5)`) are **Actual parameters (arguments)**, and the receiving local names (`int n`) are **Formal parameters**. Writing a **Prototype** (`int square(int n);` ending with `;`) above `main()` lets the compiler verify calls before seeing the `{ }` body below `main()`.',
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
        examples: [
          {
            label: 'Normal Case: Prototype + Reusable Helper Functions',
            code: `#include <iostream>
using namespace std;

void printLine();
int add(int a, int b);

int main() {
    printLine();
    cout << "Sum = " << add(12, 8) << endl;
    return 0;
}

void printLine() { cout << "--- RESULT ---\\n"; }
int add(int a, int b) { return a + b; }`,
            expectedOutput: '--- RESULT ---\nSum = 20',
            whyItWorks: 'Prototypes above `main()` let `main()` call `printLine` (no args, `void`) and `add` (2 args, returns `int`), whose bodies live cleanly below `main()`.',
          },
          {
            label: 'Edge Case / Common Trap: Early return & Missing Return Value Trap',
            code: `#include <iostream>
using namespace std;

bool isPositive(int x) {
    if (x <= 0) return false; // Exits immediately!
    return true;
}

int main() {
    cout << isPositive(-5) << " " << isPositive(7) << endl;
    return 0;
}`,
            expectedOutput: '0 1',
            whyItWorks: 'Every path in a non-`void` function MUST hit a `return` statement; hitting `return false;` exits immediately without running the rest of the function.',
          },
          {
            label: 'Real-World Mini-Scenario: Geometry Hypotenuse Calculator (<cmath>)',
            code: `#include <iostream>
#include <cmath>
using namespace std;

double hypotenuse(double a, double b) {
    return sqrt(a * a + b * b);
}

int main() {
    cout << "Hypotenuse(3, 4) = " << hypotenuse(3.0, 4.0) << endl;
    return 0;
}`,
            expectedOutput: 'Hypotenuse(3, 4) = 5',
            whyItWorks: '`hypotenuse` combines standard `<cmath>` `sqrt()` with clean parameters `(a, b)` to hide the formula from `main()`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Prototype;', meaning: 'Forward declaration above `main()` ending with `;` (no `{ }` body)' },
          { symbol: 'void', meaning: 'Return type meaning "this function performs an action and returns no value"' },
          { symbol: 'Actual vs Formal', meaning: 'Caller value passed in (`5`) vs local parameter variable (`int n`)' },
        ],
        rememberHook: 'Prototype ends with `;`, Definition has `{ }`, and non-`void` functions MUST `return` a value on every path!',
        checkQuestion: 'What is the difference between a function Prototype and Definition, and between Actual vs Formal parameters? Ready for Topic 2?',
      },
      {
        title: '2. Call by Value vs Call by Reference (&) & Passing Arrays',
        subtopics: ['Call by Value (Photocopy)', 'Call by Reference (int& Alias)', 'const T& Read-Only Efficiency', 'Array Decay & Passing int n', 'sizeof(arr) Parameter Trap'],
        analogy:
          '`void f(int x)` hands your friend a **Xerox photocopy** of your notes (`x` changes, your original stays untouched). `void f(int& x)` connects a **direct wire** straight to your original box!',
        explanation:
          'When you pass by **Value** (`void f(int x)`), C++ copies the caller’s value into a brand-new local variable inside `f` — great for small read-only numbers, yet edits inside `f` vanish when `f` returns! When a function MUST modify the caller’s variable (like `swapVals(a, b)`), use **Call by Reference (`int& x`)**, which makes `x` an alias directly bound to the caller’s RAM box (in C-style code, pointers `int* x` achieve the same effect). For large objects you only want to read without copying, use `const T&`! **Array rule:** passing `int arr[]` ALWAYS sends the starting RAM address of `arr[0]` automatically (so edits inside `f` mutate the caller’s array!), and `sizeof(arr)` inside `f` returns pointer size (`4` or `8` bytes), NOT array bytes — so ALWAYS pass `int n` separately!',
        snippet: `#include <iostream>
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
}`,
        examples: [
          {
            label: 'Normal Case: Value Copy vs Reference Alias Swap',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'After copy=10 After ref=60',
            whyItWorks: '`addCopy` modifies only its local stack copy, whereas `addReal(int& x)` modifies `score` in `main()` directly.',
          },
          {
            label: 'Edge Case / Common Trap: Arrays Always Mutate Caller & Need Length n',
            code: `#include <iostream>
using namespace std;

void zeroFirst(int arr[], int n) {
    if (n > 0) arr[0] = 0; // Modifies caller's array directly!
}

int main() {
    int nums[3] = {99, 2, 3};
    zeroFirst(nums, 3);
    cout << nums[0] << " " << nums[1] << " " << nums[2] << endl;
    return 0;
}`,
            expectedOutput: '0 2 3',
            whyItWorks: '`arr` receives the address of `nums[0]` (no copy is made!), and passing `n = 3` lets `zeroFirst` check `n > 0` safely.',
          },
          {
            label: 'Real-World Mini-Scenario: Returning Multiple Results via Out-Parameters',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Min=18 Max=31',
            whyItWorks: 'Because a C++ function returns only one value directly, reference parameters `int& outMin, int& outMax` send two answers back cleanly.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'int x', meaning: 'Call by value: receives a copy; caller variable stays untouched' },
          { symbol: 'int& x', meaning: 'Call by reference: alias to caller’s variable; edits change the original' },
          { symbol: 'const int arr[]', meaning: 'Array decays to starting address; `const` prevents accidental edits' },
          { symbol: 'int n', meaning: 'Always pass array length `n` explicitly because `sizeof(arr)` loses array size!' },
        ],
        rememberHook: 'Need `swap(a, b)` to stick? Put `&` on the parameters! Passing an array? Always pass `int n` alongside it!',
        checkQuestion: 'Why does `void f(int x)` leave `main()`’s variable unchanged while `void f(int arr[])` modifies `main()`’s array? Ready for Topic 3?',
      },
      {
        title: '3. How Recursion Works (Base Case, Smaller Step & Call Stack)',
        subtopics: ['2 Mandatory Parts: Base Case + Recursive Step', 'Call Stack Frames Push & Unwind', 'Tracing fact(n) & sumDigits(n)', 'Stack Overflow Crash Trap'],
        analogy:
          'Imagine nested Russian dolls: you open a slightly smaller doll each step until you reach the tiniest solid doll in the center (**Base Case**), and then close each doll back up carrying your answer upward!',
        explanation:
          '**Recursion** happens when a function solves a problem by calling **itself** on a strictly smaller version of the same problem. Every working recursive function MUST have two pieces: **(1) Base Case** — the simplest tiny input answered directly WITHOUT recursing (for example `if (n <= 1) return 1;`), and **(2) Recursive Step** — shrinking the input toward that base case (`fact(n - 1)` or `sumDigits(n / 10)`). Under the hood, every recursive call pushes a brand-new **Stack Frame** (holding its own copy of `n` and return address) onto the CPU Call Stack, then pops frames cleanly as answers return. Missing or unreachable Base Cases recurse forever until RAM runs out — a **Stack Overflow** crash!',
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
        examples: [
          {
            label: 'Normal Case: Factorial & Recursive Digit Sum',
            code: `#include <iostream>
using namespace std;

long long fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}

int main() {
    cout << "4! = " << fact(4) << endl;
    return 0;
}`,
            expectedOutput: '4! = 24',
            whyItWorks: 'The chain `fact(4) -> fact(3) -> fact(2) -> fact(1)` reaches base `1`, then unwinds `2 * 1 = 2`, `3 * 2 = 6`, `4 * 6 = 24`.',
          },
          {
            label: 'Edge Case / Common Trap: Base Case Guards 0 & Negative Inputs',
            code: `#include <iostream>
using namespace std;

int sumDigits(int n) {
    if (n <= 0) return 0; // <= 0 stops safely even if 0 or negative!
    return (n % 10) + sumDigits(n / 10);
}

int main() {
    cout << sumDigits(0) << " " << sumDigits(905) << endl;
    return 0;
}`,
            expectedOutput: '0 14',
            whyItWorks: 'Writing `n <= 0` instead of `n == 0` protects against infinite recursion if a negative number is ever passed.',
          },
          {
            label: 'Real-World Mini-Scenario: Countdown Printer (Pre vs Post Unwind)',
            code: `#include <iostream>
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
}`,
            expectedOutput: '1 2 3 4 ',
            whyItWorks: 'Because `cout` sits **after** the recursive call, frames print `1`, `2`, `3`, `4` as the call stack unwinds bottom-up!',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Base case', meaning: 'Stopping rule returning directly without making another recursive call' },
          { symbol: 'Recursive step', meaning: 'Calls itself on a strictly smaller input guaranteed to reach the Base Case' },
          { symbol: 'Call stack frame', meaning: 'Private RAM slice holding each call’s own `n` and return address' },
        ],
        rememberHook: 'Recursion checklist: (1) Does every path shrink toward the Base Case? (2) Does the Base Case return immediately?',
        checkQuestion: 'Why did `countUp(4)` print `1 2 3 4` instead of `4 3 2 1`, and what causes a Stack Overflow crash? Ready for Topic 4?',
      },
      {
        title: '4. Recursive Power & Recursive Binary Search',
        subtopics: ['Recursive power(base, exp)', 'Sorted-Array Rule for Binary Search', 'Overflow-Safe Midpoint Formula', 'O(log n) Halving Search Window', 'low > high Not-Found Base Case'],
        analogy:
          'Instead of checking every page of a dictionary from page 1, **Binary Search** opens the **middle page** and throws away half the dictionary on every single step!',
        explanation:
          'Two classic recursive algorithms show recursion’s power: **(1) Power** `power(base, exp)` returns `1` when `exp == 0`, otherwise `1LL * base * power(base, exp - 1)` (using `1LL` to guard against 32-bit overflow!). **(2) Recursive Binary Search** finds `key` inside a **SORTED** array `[low..high]` in `O(log n)` steps instead of scanning every item: if `low > high`, the window is empty so return `-1`; otherwise compute `int mid = low + (high - low) / 2;` (never `(low + high) / 2`, which can overflow on huge indices!). If `a[mid] == key` return `mid`; if `key < a[mid]` recurse left `[low .. mid - 1]`; else recurse right `[mid + 1 .. high]`.',
        snippet: `#include <iostream>
using namespace std;

int binSearch(int a[], int low, int high, int key) {
    if (low > high) return -1;
    int mid = low + (high - low) / 2;
    if (a[mid] == key) return mid;
    if (key < a[mid]) return binSearch(a, low, mid - 1, key);
    return binSearch(a, mid + 1, high, key);
}`,
        examples: [
          {
            label: 'Normal Case: Finding an Element in a Sorted Array',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Index of 25 = 3',
            whyItWorks: '`mid = 2` (`18`), `25 > 18` searches `[3..4]`, `mid = 3` (`25`) matches and returns index `3` in just 2 steps!',
          },
          {
            label: 'Edge Case / Common Trap: Key Missing Returns -1 (low > high)',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Search 25 -> -1',
            whyItWorks: 'Excluding `mid` (`mid - 1` or `mid + 1`) guarantees the window shrinks strictly until `low > high`, triggering `-1`.',
          },
          {
            label: 'Real-World Mini-Scenario: Safe 64-Bit Recursive Power',
            code: `#include <iostream>
using namespace std;

long long power(int base, int exp) {
    if (exp == 0) return 1;
    return 1LL * base * power(base, exp - 1);
}

int main() {
    cout << "2^10 = " << power(2, 10) << endl;
    return 0;
}`,
            expectedOutput: '2^10 = 1024',
            whyItWorks: '`exp == 0` returns `1` as the base case, and `1LL *` keeps multiplications in 64-bit `long long`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'low + (high - low) / 2', meaning: 'Overflow-safe midpoint formula avoiding `(low + high)` overflow' },
          { symbol: 'low > high -> -1', meaning: 'Base case triggered when the search range shrinks to empty' },
          { symbol: 'mid - 1 / mid + 1', meaning: 'Excludes already-checked `mid` so recursion never loops infinitely' },
        ],
        rememberHook: 'Binary Search requires a **SORTED** array, uses `low + (high - low) / 2`, and halves `[low..high]` until `low > high`!',
        checkQuestion: 'Why must the input array be sorted for Binary Search, and why do we recurse on `mid - 1` / `mid + 1` instead of `mid`? Ready for Chapter 7?',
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
        title: '1. Pointers Basics (&, *) & the 4 Pointer States (NULL, Wild, Void*, Dangling)',
        subtopics: ['Memory Addresses & &x', 'Declaring int* p & Dereferencing *p', 'NULL / nullptr Safe Guard', 'Wild vs Dangling Pointer Danger', 'Generic void* Casting'],
        analogy:
          'If variable `x` is a locker storing `42`, a **Pointer `p`** is a sticky note holding Locker #104’s street address (`&x`). Writing `*p` walks to Locker #104 and opens the door!',
        explanation:
          'Every variable lives at a numbered byte address in RAM. Applying **`&x` (Address-of)** gives that RAM address, and **`int* p = &x;`** stores it inside pointer `p`. Later, **`*p` (Dereference)** follows the address inside `p` to read or overwrite `x` directly! Every pointer must be initialized immediately — either to `&var` or **`NULL` / `nullptr`** (an intentionally empty address you MUST guard with `if (p != NULL)` before writing `*p`). Beware three dangerous pointer states: **(1) Wild Pointer** (uninitialized `int* p;` pointing at random garbage RAM), **(2) Dangling Pointer** (once valid, now pointing at freed heap memory or a dead function’s local variable!), and **(3) `void*` Generic Pointer** (can hold any address like `void* vp = &x;`, yet C++ forbids dereferencing `*vp` directly — you MUST cast `(int*)vp` first!).',
        snippet: `#include <iostream>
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
}`,
        examples: [
          {
            label: 'Normal Case: Reading & Mutating Through a Pointer',
            code: `#include <iostream>
using namespace std;

int main() {
    int score = 50;
    int* ptr = &score;
    *ptr = *ptr + 25; // Follows ptr to score -> 75!
    cout << "score=" << score << " *ptr=" << *ptr << endl;
    return 0;
}`,
            expectedOutput: 'score=75 *ptr=75',
            whyItWorks: '`ptr` stores `&score`, so reading or writing `*ptr` reads and updates `score` in place.',
          },
          {
            label: 'Edge Case / Common Trap: NULL Guard & Casting void*',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Skipped NULL safely\nUnpacked void* = 18',
            whyItWorks: 'Checking `maybe != NULL` avoids a Segmentation Fault crash, and `*(int*)generic` tells C++ the exact type size (`4`-byte `int`) before dereferencing.',
          },
          {
            label: 'Real-World Mini-Scenario: C-Style Pointer Swap Function',
            code: `#include <iostream>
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
}`,
            expectedOutput: '90 10',
            whyItWorks: '`ptrSwap` receives the RAM addresses `&left` and `&right`, guards against `NULL`, and swaps the original ints via `*a` and `*b`.',
          },
        ],
        symbolBreakdown: [
          { symbol: '&x', meaning: 'Address-of operator: returns the RAM address where `x` lives' },
          { symbol: 'int* p / *p', meaning: '`int* p` declares an `int` pointer; `*p` reads/writes the `int` at that address' },
          { symbol: 'NULL / Wild / Dangling', meaning: '`NULL` = safe empty; Wild = uninitialized garbage; Dangling = points to dead/freed RAM!' },
          { symbol: 'void* vp', meaning: 'Untyped generic address; must cast `*(int*)vp` before `*` dereferencing' },
        ],
        rememberHook: 'Initialize EVERY pointer (`&x` or `NULL`), check `if (p != NULL)` before `*p`, and NEVER dereference Wild, Dangling, or uncast `void*` pointers!',
        checkQuestion: 'What is the difference between `&x` and `*p`, and between a Wild pointer and a Dangling pointer? Ready for Topic 2?',
      },
      {
        title: '2. Pointer Arithmetic & 1D / 2D Array Traversal',
        subtopics: ['Scaling by sizeof(T) Bytes', 'Array-to-Pointer Decay', '*(a + i) == a[i]', '*(*(m + i) + j) == m[i][j]', 'Legal vs Illegal Pointer Ops'],
        analogy:
          'Walking `ptr + 2` does not step 2 single bytes forward — it hops **2 WHOLE APARTMENTS** (`2 * sizeof(type)` bytes)!',
        explanation:
          'Pointer math automatically scales by the size of what it points to: if `p` is an `int*` at `0x1000` (`sizeof(int) == 4`), then `p + 1` lands on `0x1004` (`+4` bytes), and `p + 2` lands on `0x1008` (`+8` bytes)! Because an array name `arr` decays to `&arr[0]`, **`*(arr + i)` is 100% identical to `arr[i]`**. For a 2D array `int m[2][3]`, `*(m + i)` reaches row `i`, and **`*(*(m + i) + j)` equals `m[i][j]`**. Know which pointer operations are allowed: **Legal** are `p + n`, `p - n`, `p++`, `p--`, `p2 - p1` (counts elements between two pointers inside the SAME array), and comparisons (`<`, `==`). **Illegal** (compiler error!) are `p1 + p2`, `p1 * p2`, `p1 / p2`, `p1 % p2`, and `p + 1.5`.',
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
        examples: [
          {
            label: 'Normal Case: Walking 1D & 2D Arrays With Pointer Math',
            code: `#include <iostream>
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
}`,
            expectedOutput: '5 15 25 | m[1][1]=10',
            whyItWorks: '`*(p + i)` reads `a[i]` by advancing `i * 4` bytes, and `*(*(m + 1) + 1)` jumps to row `1`, column `1` (`10`).',
          },
          {
            label: 'Edge Case / Common Trap: Pointer Subtraction (p2 - p1) Counts Elements, Not Bytes!',
            code: `#include <iostream>
using namespace std;

int main() {
    int nums[5] = {10, 20, 30, 40, 50};
    int* start = &nums[1];
    int* endPtr = &nums[4];
    cout << "Elements apart = " << (endPtr - start) << endl;
    return 0;
}`,
            expectedOutput: 'Elements apart = 3',
            whyItWorks: 'Even though `endPtr` and `start` are `12` bytes apart (`3 * 4`), `endPtr - start` divides by `sizeof(int)` and returns `3` elements!',
          },
          {
            label: 'Real-World Mini-Scenario: Computing C-String Length Using Pointer Distance',
            code: `#include <iostream>
using namespace std;

int myStrLen(const char* s) {
    const char* p = s;
    while (*p != '\\0') p++;
    return (int)(p - s);
}

int main() {
    cout << "Length = " << myStrLen("Pointer") << endl;
    return 0;
}`,
            expectedOutput: 'Length = 7',
            whyItWorks: '`p` advances one `char` (`1` byte) at a time until `*p == \'\\0\'`, and `p - s` gives the exact character count (`7`).',
          },
        ],
        symbolBreakdown: [
          { symbol: '*(a + i)', meaning: 'Exact pointer equivalent of `a[i]` (advances `i * sizeof(T)` bytes)' },
          { symbol: '*(*(m + i) + j)', meaning: 'Exact pointer equivalent of 2D `m[i][j]`' },
          { symbol: 'p2 - p1', meaning: 'Legal: returns integer element distance between pointers in the same array' },
          { symbol: 'p1 + p2 / p1 * p2', meaning: 'ILLEGAL: adding, multiplying, or dividing two pointers never compiles' },
        ],
        rememberHook: '`arr[i]` is literally `*(arr + i)`, `m[i][j]` is `*(*(m + i) + j)`, and `p2 - p1` gives element count (not bytes)!',
        checkQuestion: 'If `int a[4]` starts at `0x1000` (`sizeof(int) = 4`), what address is `a + 3`, and why is `p1 + p2` illegal? Ready for Topic 3?',
      },
      {
        title: '3. Array of Pointers vs Pointer to Array vs Double Pointer (int**)',
        subtopics: ['Inside-Out Parentheses Rule', 'Array of Pointers (int* a[3])', 'Pointer to Array (int (*p)[3])', 'Double Pointer (int** pp)', 'Mutating a Caller Pointer'],
        analogy:
          'Read tricky C++ declarations **INSIDE-OUT** around the variable name: `int* a[3]` has `[3]` clinging tightest (an array of 3 pointers), whereas `int (*p)[3]` puts `(*p)` in parentheses (1 pointer to a whole 3-int row)!',
        explanation:
          'Because `[]` binds tighter than `*` in C++ precedence, parentheses completely change the meaning of pointer declarations: **(1) Array of Pointers (`int* a[3]`)** creates 3 separate `int*` pointers sitting side-by-side (great for storing lists of strings like `const char* names[3]`). **(2) Pointer to an Array (`int (*rowPtr)[3] = mat;`)** creates ONE pointer pointing at a whole 3-`int` row — doing `rowPtr++` jumps forward by an entire 12-byte row! **(3) Double Pointer (`int** pp = &p;`)** stores the address of an `int*` pointer itself! Dereferencing once (`*pp`) reaches `p`, and dereferencing twice (`**pp`) reaches the `int` value inside `x` — essential when a function needs to reassign a caller’s pointer or manage dynamic 2D tables.',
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
        examples: [
          {
            label: 'Normal Case: Double Pointer (**pp) & Array of String Pointers',
            code: `#include <iostream>
using namespace std;

int main() {
    int score = 10;
    int* p = &score;
    int** pp = &p;
    **pp = 42;

    const char* days[3] = {"Mon", "Tue", "Wed"};
    cout << "score=" << score << " day1=" << days[1] << endl;
    return 0;
}`,
            expectedOutput: 'score=42 day1=Tue',
            whyItWorks: '`**pp = 42` follows `pp -> p -> score` to mutate `score`, while `days` is an array of 3 `const char*` pointers.',
          },
          {
            label: 'Edge Case / Common Trap: (*rowPtr)[3] Jumps Whole Rows',
            code: `#include <iostream>
using namespace std;

int main() {
    int mat[2][3] = {{10, 20, 30}, {40, 50, 60}};
    int (*rowPtr)[3] = mat; // Points to row 0 (size 3 ints)
    rowPtr++;               // Jumps 3 ints -> now points to row 1!
    cout << (*rowPtr)[0] << " " << (*rowPtr)[2] << endl;
    return 0;
}`,
            expectedOutput: '40 60',
            whyItWorks: 'Because `rowPtr` points to an `int[3]` array, `rowPtr++` steps past all 3 ints of row `0` straight onto row `1`.',
          },
          {
            label: 'Real-World Mini-Scenario: Reassigning a Caller Pointer via int**',
            code: `#include <iostream>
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
}`,
            expectedOutput: '*p = 200',
            whyItWorks: 'Passing `&p` (`int**`) lets `pointToTarget` overwrite `p` itself so `p` redirects from `a` (`100`) to `b` (`200`).',
          },
        ],
        symbolBreakdown: [
          { symbol: 'int* a[3]', meaning: 'Array of 3 `int*` pointers (`[]` binds tighter than `*`)' },
          { symbol: 'int (*p)[3]', meaning: 'Single pointer to a whole row of 3 `int`s (`p++` jumps 12 bytes)' },
          { symbol: 'int** pp', meaning: 'Double pointer storing the address of an `int*` pointer (`**pp` reaches the `int`)' },
        ],
        rememberHook: 'Parentheses win: `(*p)[3]` = 1 Pointer to Row; `int* a[3]` = Array of 3 Pointers; `int** pp` = Pointer to Pointer!',
        checkQuestion: 'How do you read `int* p[5]` vs `int (*p)[5]` inside-out, and why is `int**` needed to redirect a caller’s `int*`? Ready for Topic 4?',
      },
      {
        title: '4. Function Pointers (`int (*fn)(int, int)`) & Safe Returns',
        subtopics: ['Functions Have RAM Addresses', 'int (*op)(int, int) Syntax', 'Dynamic Dispatch / Callbacks', 'Dangling Return Trap (return &local)'],
        analogy:
          'A **Function Pointer** is like a programmable TV remote button: at runtime you can wire that single button to trigger `add` today and `mul` tomorrow!',
        explanation:
          'Just like variables sit at data addresses, compiled functions sit at instruction addresses in RAM. Writing **`int (*op)(int, int)`** declares a pointer `op` (note the parentheses around `(*op)` — without them, `int* op(int, int)` would declare a function returning `int*`!) that can store any function taking `(int, int)` and returning `int`. Assign `op = add;` and call it cleanly via `op(3, 4)` (or `(*op)(3, 4)`). This powers callbacks, plugin menus, and sorting comparators! **Safety rule:** NEVER return the address of a local variable (`return &localVar;`) from a function — `localVar` is destroyed the instant the function returns, leaving a fatal **Dangling Pointer**!',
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
        examples: [
          {
            label: 'Normal Case: Switching Function Pointers at Runtime',
            code: `#include <iostream>
using namespace std;

int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }

int main() {
    int (*calc)(int, int) = add;
    cout << calc(10, 4) << " ";
    calc = sub;
    cout << calc(10, 4) << endl;
    return 0;
}`,
            expectedOutput: '14 6',
            whyItWorks: 'Reassigning `calc` from `add` to `sub` calls two completely different functions through the exact same `calc(10, 4)` call.',
          },
          {
            label: 'Edge Case / Common Trap: Return by Value (or Static), NEVER &local!',
            code: `#include <iostream>
using namespace std;

int safeMakeValue() {
    int temp = 50;
    return temp; // Safe copy! (Returning &temp would dangle!)
}

int main() {
    cout << "Safe value = " << safeMakeValue() << endl;
    return 0;
}`,
            expectedOutput: 'Safe value = 50',
            whyItWorks: 'Returning `temp` by value copies `50` before `safeMakeValue()`’s stack frame pops, avoiding a dangling pointer to dead stack RAM.',
          },
          {
            label: 'Real-World Mini-Scenario: Passing a Callback to Apply an Operation',
            code: `#include <iostream>
using namespace std;

int apply(int x, int y, int (*op)(int, int)) {
    return op(x, y);
}
int maxOf(int a, int b) { return (a > b) ? a : b; }

int main() {
    cout << "Max = " << apply(14, 29, maxOf) << endl;
    return 0;
}`,
            expectedOutput: 'Max = 29',
            whyItWorks: '`apply` accepts any `(int, int) -> int` function pointer as a parameter, letting callers plug in custom behavior cleanly.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'int (*op)(int, int)', meaning: 'Pointer `*op` to a function taking `(int, int)` and returning `int`' },
          { symbol: 'op(3, 4)', meaning: 'Invokes whichever function `op` currently points to' },
          { symbol: 'Dangling return trap', meaning: 'NEVER `return &local;` — local stack variables die when the function exits!' },
        ],
        rememberHook: 'Same parentheses rule: `int (*fn)(int, int)` = pointer `*fn` to function; and NEVER `return &localVar;`!',
        checkQuestion: 'Why do we need parentheses around `(*fn)` in `int (*fn)(int, int)`, and why does `return &temp;` create a dangling pointer? Ready for Chapter 8?',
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
        title: '1. Dynamic Heap Memory: new / delete vs Leaks & Double-Free',
        subtopics: ['Stack vs Heap Lifetime', 'new / delete vs new[] / delete[]', 'Why new Beats C malloc', 'Memory Leaks & Use-After-Free', 'Setting p = NULL After delete'],
        analogy:
          'Stack memory is an automatic hotel room checked out when a function ends; **Heap memory (`new`)** is a rented storage locker — if you lose the key before calling `delete`, that locker stays rented and leaked forever!',
        explanation:
          'Local variables sit on the **Stack** and vanish automatically at `}`. When you need memory whose size is chosen at runtime or whose lifetime outlives a function, allocate it on the **Heap** using **`new`** (single object) or **`new[]`** (array). Unlike C’s `malloc`/`free`, C++ `new`/`delete` also run class constructors and destructors! Follow 3 strict rules: **(1)** Pair `new` with `delete`, and `new[]` with `delete[]` (never mix `new[]` with plain `delete` or `malloc` with `delete`!). **(2)** Forgetting `delete` before the pointer vanishes causes a **Memory Leak**. **(3)** Immediately set `p = NULL;` after deleting (`delete[] arr; arr = NULL;`) so accidental second `delete` or use-after-free bugs don’t corrupt RAM.',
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
        examples: [
          {
            label: 'Normal Case: Dynamic Array Allocation & Clean Free',
            code: `#include <iostream>
using namespace std;

int main() {
    int n = 3;
    int* scores = new int[n];
    scores[0] = 85; scores[1] = 90; scores[2] = 95;
    cout << "Mid=" << scores[1] << endl;
    delete[] scores;
    scores = NULL;
    return 0;
}`,
            expectedOutput: 'Mid=90',
            whyItWorks: '`new int[3]` allocates `12` bytes on the Heap, and `delete[] scores` frees the entire array cleanly before zeroing `scores`.',
          },
          {
            label: 'Edge Case / Common Trap: Single Object new/delete & Safe NULL Delete',
            code: `#include <iostream>
using namespace std;

int main() {
    int* single = new int(42);
    cout << "Val=" << *single << endl;
    delete single;   // Matches single 'new' (no []!)
    single = NULL;
    delete single;   // Safe no-op because single == NULL!
    return 0;
}`,
            expectedOutput: 'Val=42',
            whyItWorks: 'Single `new int(42)` pairs with `delete single`, and calling `delete` on `NULL` is guaranteed harmless in C++ (whereas deleting a non-null pointer twice crashes!).',
          },
          {
            label: 'Real-World Mini-Scenario: Resizable Runtime Batch Buffer',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Sum=22.5',
            whyItWorks: 'Heap allocation sizes the array dynamically at runtime (`size`), processes all elements, and releases the Heap block cleanly.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'new T / delete p', meaning: 'Allocates / frees 1 object on the Heap (runs constructor/destructor)' },
          { symbol: 'new T[n] / delete[] p', meaning: 'Allocates / frees a Heap array of `n` elements' },
          { symbol: 'p = NULL;', meaning: 'Zeros pointer after freeing so double-`delete` cannot crash' },
        ],
        rememberHook: 'Always match `new` with `delete`, `new[]` with `delete[]`, then set `p = NULL;`!',
        checkQuestion: 'Why is `delete arr;` wrong for `new int[5]`, and why should you set `arr = NULL;` right after `delete[] arr;`? Ready for Topic 2?',
      },
      {
        title: '2. struct vs class, Encapsulation & const Methods',
        subtopics: ['Bundling Data + Methods', 'struct (public) vs class (private)', 'Encapsulation & Invariants', 'const Member Functions', 'Mandatory Trailing };'],
        analogy:
          'A **`struct`** is an open glass display case (`public` by default); a **`class`** is a locked bank vault (`private` by default) with safe teller windows (`public` methods) guarding the cash inside!',
        explanation:
          'Both `struct` and `class` bundle related variables (fields/attributes) and functions (methods) into one blueprint — and both MUST end with a semicolon **`};`** after their closing brace! The ONLY language difference between them in C++ is default visibility: **`struct` defaults to `public`** (anyone can touch fields directly), while **`class` defaults to `private`** (**Encapsulation**!). By keeping fields like `balance` under `private:`, outside code cannot accidentally set `balance = -500;` — it must go through `public:` methods like `deposit(amt)` that enforce rules. Adding `const` at the end of a getter (`int getBalance() const`) promises the compiler that this method will never modify the object.',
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
        examples: [
          {
            label: 'Normal Case: Encapsulated BankVault With Validation',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Balance = 150',
            whyItWorks: 'Encapsulation blocks negative deposits inside `deposit()`, keeping `balance` valid (`150`).',
          },
          {
            label: 'Edge Case / Common Trap: struct Public Default vs class Private Default',
            code: `#include <iostream>
using namespace std;

struct Point {
    int x, y; // public by default!
};

int main() {
    Point p{3, 7};
    cout << p.x << "," << p.y << endl;
    return 0;
}`,
            expectedOutput: '3,7',
            whyItWorks: '`struct Point` makes `x` and `y` `public` automatically so `p.x` works directly (a `class Point` without `public:` would reject `p.x`!).',
          },
          {
            label: 'Real-World Mini-Scenario: const Getter on Read-Only Object',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Eco Target = 22C',
            whyItWorks: 'A `const` object like `eco` can ONLY call methods marked `const` (`getTarget() const`), guaranteeing read-only safety.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'private: vs public:', meaning: 'Controls whether code outside the class can touch members directly' },
          { symbol: 'int get() const', meaning: '`const` member function promises never to mutate the object’s fields' },
          { symbol: '};', meaning: 'Mandatory semicolon at the end of every `struct` or `class` definition' },
        ],
        rememberHook: '`struct` = open (`public` default). `class` = locked (`private` default). Never forget `};`!',
        checkQuestion: 'What is the only default difference between `struct` and `class`, and why should getters be marked `const`? Ready for Topic 3?',
      },
      {
        title: '3. Constructors, Initializer Lists, this-> & Arrow Operator (->)',
        subtopics: ['Constructor Rules (Same Name, No Return)', 'Member Initializer Lists (: field(val))', 'this-> Pointer Disambiguation', 'Dot (.) vs Arrow (->) Operator'],
        analogy:
          'A **Constructor** is the factory setup routine run at birth; **`this->`** means "MY own field" when a parameter has the same name; and **`->`** follows a pointer straight to an object’s method!',
        explanation:
          'A **Constructor** has the exact same name as the class and **NO return type** (not even `void`). It runs automatically whenever an object is created, ensuring fields never start as garbage. Prefer **Member Initializer Lists** (`Box(int w) : width(w) {}`) because they initialize fields directly at creation! Inside any method, C++ silently passes a hidden pointer named **`this`** pointing to the current object — so if a parameter shadows a field (`Box(int width)`), writing `this->width = width;` updates the object’s field cleanly. Finally, use dot **`.`** on an object (`box.getWidth()`), and arrow **`->`** on an object pointer (`bp->getWidth()`, shorthand for `(*bp).getWidth()`).',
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
        examples: [
          {
            label: 'Normal Case: Stack Object (.) vs Heap Pointer (->)',
            code: `#include <iostream>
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
}`,
            expectedOutput: '12 25',
            whyItWorks: '`stackBox` is an object (`.`), while `heapBox` is a `Box*` pointer (`->` dereferences and calls `getWidth()`).',
          },
          {
            label: 'Edge Case / Common Trap: this-> Fixes Shadowed Parameter Names',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'count = 7',
            whyItWorks: 'Without `this->`, `count = count;` would leave the member `count` uninitialized! `this->count` unambiguously selects the object’s field.',
          },
          {
            label: 'Real-World Mini-Scenario: Chained Fluent Builder Using *this',
            code: `#include <iostream>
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
}`,
            expectedOutput: '35',
            whyItWorks: 'Returning `*this` by reference lets `.add(5).add(20)` chain cleanly on the exact same `Score` object.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Box(int w) : width(w) {}', meaning: 'Constructor with member initializer list (sets `width` directly at birth)' },
          { symbol: 'this->field', meaning: 'Pointer to current object; resolves name collisions with parameters' },
          { symbol: 'ptr->method()', meaning: 'Identical to `(*ptr).method()` for pointers to objects/structs' },
        ],
        rememberHook: 'Object uses dot `.` (`obj.f()`); Pointer uses arrow `->` (`ptr->f()`); use `this->` when a param shares a field’s name!',
        checkQuestion: 'When do you use `.` vs `->`, and what bug happens if a constructor writes `width = width;` without `this->`? Ready for Topic 4?',
      },
      {
        title: '4. Destructors (~ClassName) & Automatic Cleanup',
        subtopics: ['~ClassName() Syntax Rules', 'When Destructors Trigger', 'Pairing new[] in Constructor + delete[] in Destructor', 'Preventing Leaks Automatically', 'Shallow Copy Preview'],
        analogy:
          'A **Destructor** is an object’s built-in automatic cleanup crew triggered the instant the object leaves its `{ }` room (or gets `delete`d) — so you NEVER forget `delete[]`!',
        explanation:
          'Named **`~ClassName()`** with **NO arguments** and **NO return type**, a **Destructor** is called automatically by C++ when **(1)** a stack object reaches the closing `}` of its scope, or **(2)** `delete ptr;` runs on a heap object. By allocating `data = new int[n];` inside the Constructor and freeing `delete[] data; data = NULL;` inside `~ClassName()`, your class owns its Heap memory safely (**RAII** — Resource Acquisition Is Initialization). Even if a function exits early via `return`, the stack object’s destructor still fires automatically, guaranteeing zero memory leaks! (Teaser for OOP Design: if two objects copy each other via `b = a`, default shallow copy copies the raw pointer — you’ll write a Copy Constructor next chapter!)',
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
        examples: [
          {
            label: 'Normal Case: Constructor + Destructor Lifecycle on Stack & Heap',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'buf[0] = 42',
            whyItWorks: '`buf` allocates `new int[3]` on construction and automatically runs `~IntBuffer()` (`delete[] data`) when `main()` exits.',
          },
          {
            label: 'Edge Case / Common Trap: Inner Scope Destructor Fires Early',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Born\nCleaned up!\nAfter block',
            whyItWorks: 'Stack objects die deterministically at their enclosing `}` brace, running `~Tracer()` **before** `"After block"` prints!',
          },
          {
            label: 'Real-World Mini-Scenario: Heap-Allocated Buffer Freed via delete',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'p->at(3) = 30',
            whyItWorks: 'Calling `delete p;` automatically invokes `~IntArray()` to free `arr[]` before releasing the `IntArray` object itself.',
          },
        ],
        symbolBreakdown: [
          { symbol: '~ClassName()', meaning: 'Destructor (tilde `~`, zero parameters, no return type) running automatically on destruction' },
          { symbol: 'delete[] data;', meaning: 'Placed inside `~Destructor()` so Heap arrays are freed reliably every time' },
        ],
        rememberHook: 'Born → Constructor runs. Dies (hits `}` or `delete`) → `~Destructor()` frees Heap RAM automatically!',
        checkQuestion: 'At what two exact moments does `~ClassName()` execute, and why does putting `delete[]` inside it eliminate forgotten-cleanup leaks? Ready for the Memory Trace & Lab 8?',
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
