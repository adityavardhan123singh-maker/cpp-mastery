import type { LessonData } from '../../types/curriculum';

export const OODP_TRACK4_LESSONS: LessonData[] = [
  {
    id: 'ch-13',
    chapterNumber: 13,
    trackId: 4,
    title: 'Generic Programming: Function & Class Templates',
    subtitle: 'Templates: template <class T>, Multiple Type Params, Static Instantiation & Template Specialization',
    mentalModel:
      'Think of a C++ template as a rubber stamp / cookie cutter for code: instead of writing `maxInt()`, `maxFloat()`, and `maxString()` by hand, you write ONE blueprint `template <class T> T myMax(T a, T b)` and whenever you call `myMax(3, 7)` or `myMax(2.5, 9.1)`, the compiler stamps out a separate type-checked C++ function for that exact type automatically!',
    keyTakeaways: [
      '`template <class T>` and `template <typename T>` mean the EXACT same thing when declaring template type parameters (`T` is a placeholder filled at compile time).',
      'Templates support multiple parameters (`template <class T1, class T2>`) and non-type arguments (`template <class T, int SIZE>`), letting you build type-safe fixed containers like `Stack<int, 100>`.',
      'Instantiation Trap: Each distinct type gets its OWN compiled copy! That means `Box<int>::count` and `Box<double>::count` are TWO SEPARATE `static` variables!',
      'Non-template overload beats template: if you provide BOTH `void print(int x)` and `template <class T> void print(T x)`, calling `print(5)` picks the exact `int` function; calling `print<int>(5)` forces the template.',
      'Unlike normal `.cpp`/`.h` functions, template definitions belong in headers because the compiler must see the full template body at every call site to stamp out code.'
    ],
    conceptSteps: [
      {
        title: 'Function Templates (`template <class T>`) & Multiple Parameters',
        subtopics: ['DRY Principle & template <class T> vs <typename T>', 'Compile-Time Type Deduction', 'Explicit Type Argument (<double>)', 'Multiple Type Parameters (<class T1, class T2>)', 'Header Visibility Rule for Templates'],
        analogy:
          'Writing `swapInt(int&, int&)`, `swapDouble(double&, double&)`, and `swapChar(char&, char&)` violates DRY ("Don\'t Repeat Yourself"). A Function Template lets you write ONE `mySwap(T& a, T& b)` where the compiler substitutes `T` wherever you use it.',
        explanation:
          'A **Function Template** starts with `template <class T>` (or identically `template <typename T>`) where `T` is a compile-time placeholder, NOT a runtime variant type. When you call `myMax(10, 25)`, the compiler inspects both arguments, deduces `T = int`, and secretly generates a full type-checked `int myMax(int, int)` function binary; calling `myMax(2.5, 9.1)` stamps out a second `double` version automatically! Watch out for mixed argument types: calling `myMax(3, 7.5)` fails deduction because `3` asks for `T = int` while `7.5` asks for `T = double`. You solve that either by forcing the type explicitly at the call site (`myMax<double>(3, 7.5)`) or by declaring multiple template parameters (`template <class T1, class T2>`). Unlike normal `.cpp` functions, template definitions must stay visible in headers because the compiler needs the full body at every call site to stamp out concrete versions.',
        snippet: `#include <iostream>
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
}`,
        examples: [
          {
            label: 'Normal: Generic Swap Working on Both int and string',
            code: `#include <iostream>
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
}`,
            expectedOutput: '9,5 | Bye,Hi',
            whyItWorks: 'The compiler stamps out two separate functions (`mySwap<int>` and `mySwap<string>`) from one template blueprint, both modifying caller variables via references.',
          },
          {
            label: 'Edge/Gotcha Trap: Mixed Argument Types Solved with Explicit <double>',
            code: `#include <iostream>
using namespace std;

template <class T>
T pickMax(T a, T b) { return (a > b) ? a : b; }

int main() {
    // pickMax(3, 7.5);         // ERROR: conflicting deduction (int vs double)!
    cout << pickMax<double>(3, 7.5) << "\\n";
    return 0;
}`,
            expectedOutput: '7.5',
            whyItWorks: 'Passing `<double>` explicitly turns off deduction and tells the compiler to instantiate `pickMax<double>`, cleanly promoting `3` to `3.0`.',
          },
          {
            label: 'Practical Scenario: Heterogeneous Key-Value Printer with Two Type Params',
            code: `#include <iostream>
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
}`,
            expectedOutput: '[CPU] => 92.5\n[404] => Not Found',
            whyItWorks: 'Using two independent placeholders `K` and `V` lets the first and second arguments deduce completely different types simultaneously.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'template <class T>', meaning: 'Declares a generic type placeholder `T` (identical to `template <typename T>`).' },
          { symbol: 'myMax<double>(3, 7.5)', meaning: 'Explicit template instantiation at call site when `int` & `double` otherwise conflict.' },
          { symbol: 'template <class T1, class T2>', meaning: 'Allows different types for parameters (e.g., key and value).' }
        ],
        rememberHook:
          'Mixed arguments (`int`, `double`) break implicit deduction on a single `T`: write `fn<double>(a, b)` OR use two parameters `<class T1, class T2>`!',
        checkQuestion: 'Why does `myMax(3, 7.5)` fail to compile with a single `T`, and what are the two clean ways to fix it?'
      },
      {
        title: 'Class Templates (`Stack<T>`) & Out-of-Class Method Definitions',
        subtopics: ['Generic Class Blueprints', 'Non-Type Template Parameters (int CAP = 50)', 'Default Template Arguments', 'Explicit <Type> Object Instantiation', 'Out-of-Class Method Syntax (template + Class<T>::)'],
        analogy:
          'A lunchbox factory can mold identical lunchboxes for `int` scores, `double` prices, or `string` names just by swapping the label on the blueprint: `Stack<int>` vs `Stack<string>`.',
        explanation:
          'A **Class Template** lets an entire data structure store any element type `T` with zero code duplication and full compile-time type safety. You can even mix type parameters with **non-type compile-time constants** (`template <class T, int CAP = 50>`) so `T arr[CAP]` lives directly inside the object without heap overhead, and supply default arguments (`= 50`) so `Stack<int>` uses capacity `50` automatically. Remember two strict syntax rules in classic C++: when declaring an object you MUST provide the type in angle brackets (`Stack<int> s;`, never `Stack s;`), and if you define any member method OUTSIDE the class body, you MUST repeat the full `template <class T, int CAP>` header above it AND qualify the class name as `Stack<T, CAP>::push(...)`.',
        snippet: `template <class T, int CAP = 50>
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
}`,
        examples: [
          {
            label: 'Normal: Generic Stack<int> and Stack<string> from One Class Template',
            code: `#include <iostream>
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
}`,
            expectedOutput: '20 C++',
            whyItWorks: '`Stack<int>` uses the default `CAP = 10` while `Stack<string, 4>` overrides `CAP = 4`, generating two distinct type-safe stack classes.',
          },
          {
            label: 'Edge/Gotcha Trap: Out-of-Class Method Requires Full template + <T, CAP>::',
            code: `#include <iostream>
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
}`,
            expectedOutput: '3.14',
            whyItWorks: 'Omitting `template <class T, int CAP>` or writing `Buffer::set` instead of `Buffer<T, CAP>::set` fails to compile; repeating both links the definition cleanly.',
          },
          {
            label: 'Practical Scenario: Fixed-Size Generic Ring/Pair Box with Default Type',
            code: `#include <iostream>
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
}`,
            expectedOutput: '7:2.5\nA:99',
            whyItWorks: 'Default template type parameters let `Pair<>` fall back to `Pair<int, double>`, while `Pair<char, int>` overrides both cleanly.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'template <class T, int CAP = 50>', meaning: 'Mixes a type parameter `T` with a compile-time integer constant `CAP` (default `50`).' },
          { symbol: 'Stack<int> s;', meaning: 'Explicitly instantiates the `Stack` class template for `int`.' },
          { symbol: 'Stack<T, CAP>::push', meaning: 'Required scope qualification when writing a template method outside its class.' }
        ],
        rememberHook:
          'Every Class Template method defined outside needs TWO tags: `template <class T>` above AND `ClassName<T>::` on the name!',
        checkQuestion: 'What two pieces of syntax are mandatory whenever you define a class template method outside its class body?'
      },
      {
        title: 'Separate `static` Members per Type, Overload Priority & Specialization',
        subtopics: ['Separate Static Storage per Instantiation', 'Out-of-Class Static Template Definition', 'Non-Template Function Overload Priority', 'Forcing Template with fn<int>()', 'Explicit Template Specialization (template <>)'],
        analogy:
          'When `Counter<T>` is stamped for `int` and again for `double`, the compiler generates TWO completely distinct C++ classes (`Counter_int` and `Counter_double`). Therefore `Counter<int>::hits` and `Counter<double>::hits` have SEPARATE memory addresses!',
        explanation:
          'Because a template is a code generator, every unique type argument produces an independent compiled class with its own `static` variables—so incrementing `Tracker<int>::created` never touches `Tracker<double>::created`, and the external static definition itself needs `template <class T> int Tracker<T>::created = 0;`. When resolving calls, C++ obeys a strict priority rule: if BOTH a regular non-template function (`void show(int)`) and a function template (`template <class T> void show(T)`) match equally well, the compiler picks the **exact non-template function** first (unless you explicitly force the template with `show<int>(5)`). Finally, when one specific type needs special logic—such as comparing `const char*` C-strings with `strcmp` instead of comparing pointer addresses—you write an **Explicit Template Specialization** starting with `template <>`.',
        snippet: `template <class T>
class Tracker {
public:
    static int created;
    Tracker() { created++; }
};
template <class T>
int Tracker<T>::created = 0;

// Tracker<int> a, b;   -> Tracker<int>::created == 2
// Tracker<double> c;   -> Tracker<double>::created == 1 (SEPARATE static var!)`,
        examples: [
          {
            label: 'Normal: Independent static Counters per Instantiated Type',
            code: `#include <iostream>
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
}`,
            expectedOutput: '2 1',
            whyItWorks: '`Tracker<int>` and `Tracker<double>` compile into two separate classes, so `a` and `b` share `Tracker<int>::count` (`2`) while `c` increments `Tracker<double>::count` (`1`).',
          },
          {
            label: 'Edge/Gotcha Trap: Non-Template Overload Beats Template by Default',
            code: `#include <iostream>
using namespace std;

void show(int x) { cout << "Exact int: " << x << "\\n"; }

template <class T>
void show(T x) { cout << "Template: " << x << "\\n"; }

int main() {
    show(5);       // Calls non-template!
    show<int>(5);  // Forces template!
    show(3.5);     // Calls template (T = double)
    return 0;
}`,
            expectedOutput: 'Exact int: 5\nTemplate: 5\nTemplate: 3.5',
            whyItWorks: 'Overload resolution prefers an exact non-template match (`void show(int)`) over generating a template instance, unless `<int>` explicitly requests the template.',
          },
          {
            label: 'Practical Scenario: Explicit Specialization (template <>) for const char*',
            code: `#include <iostream>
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
}`,
            expectedOutput: '1 1',
            whyItWorks: 'Generic `a == b` on `const char*` would compare two different array addresses (`0`), whereas `template <>` swaps in `strcmp` for C-strings while keeping `==` for numbers.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Tracker<int>::created', meaning: 'Each instantiated type `T` allocates its own independent `static` variable.' },
          { symbol: 'template <>', meaning: 'Explicit template specialization overriding behavior for one specific concrete type.' }
        ],
        rememberHook:
          'One blueprint -> N separate generated classes (`int` != `double`), so N separate `static` variables!',
        checkQuestion: 'If both `void f(int)` and `template <class T> void f(T)` exist, which runs for `f(10)`, and why do `Tracker<int>::count` and `Tracker<double>::count` not share memory?'
      }
    ],
    memoryHooks: [
      {
        question: 'Is there any difference between `template <class T>` and `template <typename T>` here?',
        answer: 'No! For template type parameters, `class` and `typename` are 100% interchangeable.'
      },
      {
        question: 'If `Box<int>` runs 3 times and `Box<float>` runs 2 times, what are `Box<int>::count` and `Box<float>::count`?',
        answer: '3 and 2! Each template specialization (`Box<int>` vs `Box<float>`) gets its own separate `static` variable.'
      },
      {
        question: 'Why does `myMax(3, 4.5)` fail to compile if `template <class T> T myMax(T a, T b)` takes a single `T`?',
        answer: 'Because parameter 1 deduces `T = int` and parameter 2 deduces `T = double`—conflicting deductions! Call `myMax<double>(3, 4.5)` or use two type parameters `<class T1, class T2>`.'
      },
      {
        question: 'When both `void show(int)` and `template <class T> void show(T)` exist, which runs for `show(42)`?',
        answer: 'The exact non-template function `void show(int)` wins unless you force `show<int>(42)`.'
      }
    ],
    predictBeforeRun: {
      prompt: 'Trace `Box<int>` and `Box<char>` sharing a template `static int hits` variable. What does `main()` print?',
      brokenCode: `#include <iostream>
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
}`,
      fixedCode: '// Valid Classic C++! Each instantiated class gets its own static counter.',
      options: [
        '4 4',
        '3 1',
        '1 3',
        'Compile error: static members cannot appear inside templates'
      ],
      correctIndex: 1,
      explanation:
        '`Box<int>` and `Box<char>` stamp out TWO independent classes! Constructing `a, b, c` increments `Box<int>::hits` to `3`, while `d` increments `Box<char>::hits` to `1`.'
    },
    visualizerSteps: [
      {
        step: 1,
        line: 14,
        caption: 'At compile time, `Box<int> a, b, c;` stamps out `class Box_int` with its own `Box<int>::hits` slot in static memory.',
        codeExcerpt: 'Box<int> a, b, c;',
        cells: [
          { id: 'v-hi', name: 'Box<int>::hits', type: 'static int', value: '3', address: '0x080', region: 'static', note: 'Belongs ONLY to Box<int>' }
        ]
      },
      {
        step: 2,
        line: 15,
        caption: '`Box<char> d;` stamps out a SECOND class `Box_char` with its own independent static slot `Box<char>::hits = 1`.',
        codeExcerpt: 'Box<char> d;',
        cells: [
          { id: 'v-hi', name: 'Box<int>::hits', type: 'static int', value: '3', address: '0x080', region: 'static' },
          { id: 'v-hc', name: 'Box<char>::hits', type: 'static int', value: '1', address: '0x084', region: 'static', note: 'Separate address!' }
        ]
      }
    ],
    parsons: {
      prompt: 'Arrange the lines to define a generic `Pair<K, V>` class template with an out-of-class constructor and getter.',
      lines: [
        'template <class K, class V>',
        'class Pair {',
        '    K key;',
        '    V val;',
        'public:',
        '    Pair(K k, V v);',
        '    V getVal() const { return val; }',
        '};',
        'template <class K, class V>',
        'Pair<K, V>::Pair(K k, V v) : key(k), val(v) {}'
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      hint: 'Start with `template <class K, class V>` and `class Pair`, close with `};`, then repeat `template <class K, class V>` before `Pair<K, V>::Pair(...)`.'
    },
    challenge: {
      title: 'Generic `Stack<T>` & `arrayMax<T>` Template Toolbox',
      prompt:
        'Implement two Classic C++ templates:\n1. Function template `template <class T> T arrayMax(const T arr[], int n)` returning the maximum element of `arr` (`n >= 1`).\n2. Class template `template <class T> class Stack` holding up to 100 items with:\n   - `Stack() : topIdx(-1) {}`\n   - `void push(const T& val)`\n   - `T pop()` (returns popped top element)\n   - `int size() const { return topIdx + 1; }`\n\nIn `main()`, read `n`, then `n` integers (`int` array), then `m`, then `m` strings (`string` array). Push the integers into `Stack<int>` and read `m` strings into a `string` array + `Stack<string>`:\n- Line 1: `arrayMax(intArr, n)` followed by `" "` and all `Stack<int>` elements popped in LIFO order separated by spaces.\n- Line 2: `arrayMax(strArr, m)` followed by `" "` and all `Stack<string>` elements popped in LIFO order separated by spaces.',
      starterFiles: {
        'main.cpp': `#include <iostream>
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
`
      },
      solutionCode: `#include <iostream>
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
`,
      testCases: [
        {
          id: 'tc-13-1',
          tier: 'basic',
          label: 'Ints and strings max + LIFO stack pop',
          stdin: '3\n10 40 25\n3\nalpha zebra mango',
          expectedStdout: '40 25 40 10\nzebra mango zebra alpha\n'
        },
        {
          id: 'tc-13-2',
          tier: 'edge',
          label: 'Single element each',
          stdin: '1\n-7\n1\noops',
          expectedStdout: '-7 -7\noops oops\n'
        },
        {
          id: 'tc-13-3',
          tier: 'stress',
          label: 'Larger mixed batch',
          stdin: '5\n5 1 9 3 7\n4\ncat dog bat ant',
          expectedStdout: '9 7 3 9 1 5\ndog ant bat dog cat\n',
          isHidden: true
        }
      ],
      localSanitizerCommand: 'clang++ -Wall -Wextra -std=c++17 main.cpp -o app && ./app',
      bugTag: 'linker-syntax'
    },
    auditAi: {
      title: 'Fix Broken Template Syntax & Deduction Conflict',
      context: 'Debug the template declaration and deduction bugs in this snippet.',
      lines: [
        'template <class T>',
        'T addSame(T a, T b) { return a + b; }',
        'template <class T>',
        'class Box {',
        '    T x;',
        'public:',
        '    void set(T v);',
        '};',
        'void Box<T>::set(T v) { x = v; }',
        'int main() { return (int)addSame(3, 4.5); }'
      ],
      acceptedLines: [8, 9],
      explanation:
        'Line 9 (`void Box<T>::set(T v)`) forgot `template <class T>` right above the out-of-class member definition. Line 10 (`addSame(3, 4.5)`) passes both an `int` and a `double` for a single `T`, failing template argument deduction (`addSame<double>(3, 4.5)` fixes it).',
      fixSnippet: `template <class T>
void Box<T>::set(T v) { x = v; }
// and call: addSame<double>(3, 4.5);`,
      bugTag: 'linker-syntax'
    },
    feynman: {
      question:
        'Explain how C++ compiles a Function/Class Template when called with two different types (`int` and `double`), including what happens to any `static` variables inside a class template.',
      rubricKeywords: ['compile time', 'instantiate', 'separate', 'static'],
      sampleChecklist: [
        'Explained that templates are compile-time blueprints—the compiler stamps out concrete versions only for the types actually used.',
        'Explained that `Box<int>` and `Box<double>` produce distinct generated classes.',
        'Stated that each instantiated class gets its own independent copy of any `static` data member.'
      ]
    },
    drawers: {
      oaPatterns: [
        'Classic template quiz: why does `template <class T> T max(T, T)` fail on `max(5, 3.2)`? Because C++ template deduction does NOT perform implicit conversions—you must write `max<double>(5, 3.2)` or use two type parameters.',
        'Class template syntax check: `Stack s;` without `<int>` fails in Classic C++!'
      ],
      underTheHood: [
        'Template instantiation happens during compilation before linking. If you instantiate `Stack<int>` in 5 `.cpp` files, the linker merges identical weak template symbols cleanly.',
        'Watch out for code bloat: instantiating a huge class template for 20 different types generates 20 copies of its compiled methods in the binary.'
      ]
    }
  },
  {
    id: 'ch-14',
    chapterNumber: 14,
    trackId: 4,
    title: 'Exception Handling, File Streams (<fstream>) & Architectural UML',
    subtitle: 'Exceptions & File I/O: try/throw/catch, Standard <exception>, Streams, Random Seek & Package/Component/Deployment UML',
    mentalModel:
      'Exceptions separate normal logic from disaster recovery: when a deep helper hits an impossible error (`throw`), execution cleanly unwinds the stack—running destructors automatically (C++ RAII, so you don\'t even need Java\'s `finally`!)—until it lands in the matching `catch` net. Streams treat keyboard, screen, and disk files identically as byte pipes (`cin`/`cout`/`ifstream`/`ofstream`), and Package/Component/Deployment UML diagrams map folders, binaries, and physical servers.',
    keyTakeaways: [
      'Exception syntax: `try { ... throw err; } catch (const DerivedEx& e) { ... } catch (...) { ... }`. Always put SPECIFIC `catch` handlers BEFORE general/base handlers and ALWAYS put `catch(...)` LAST.',
      'Re-throwing & C++ vs Java: inside a `catch`, write bare `throw;` (NOT `throw e;`, which slices subclasses!) to forward the exact original exception upward. Standard C++ uses **RAII destructors** instead of Java `throws` clauses or `finally` blocks (`try`/`catch` is pure C++).',
      'Standard `<exception>` hierarchy: `std::exception` -> `bad_alloc`, `logic_error` (`out_of_range`, `invalid_argument`), `runtime_error`. Custom exceptions inherit `public exception` and override `const char* what() const throw() { ... }` (or `noexcept` in C++11+).',
      'File Streams (`<fstream>`, runnable C++ header vs old Turbo `<fstream.h>`): `ofstream` writes (`ios::out`), `ifstream` reads (`ios::in`), `fstream` does both. Modes: `ios::app` (append), `ios::ate` (start at end, seekable), `ios::binary` (raw bytes via `write`/`read`), `ios::trunc` (wipe).',
      'Random access cursors: `seekg` / `tellg` move/read the **get** (input) cursor; `seekp` / `tellp` move/read the **put** (output) cursor, using offsets from `ios::beg`, `ios::cur`, or `ios::end`. Check `eof()`, `fail()`, `bad()`, `good()`, and reset flags with `clear()`.',
      'Architectural UML (Unit 4): **Package Diagram** groups classes into namespaces/folders (`<<import>>` public merge vs `<<access>>` private); **Component Diagram** shows deployable modules with lollipop (provided) & socket (required) interfaces; **Deployment Diagram** draws 3D Node cubes for hardware/servers hosting Artifacts.'
    ],
    conceptSteps: [
      {
        title: '`try / throw / catch`, Stack Unwinding & Custom `<exception>`',
        subtopics: ['try / throw / catch Control Flow', 'Stack Unwinding & RAII Destructors', 'Catching Specific-First & Catch-All (...) Last', 'Catch by const Reference & Bare throw; Rethrow', 'Custom std::exception & what()'],
        analogy:
          'Imagine juggling balls on the 3rd floor (`helper()`): if one ball catches fire, you `throw` it straight into the safety net waiting on the 1st floor (`catch` in `main()`), and every staircase door (`}` destructors) slams shut cleanly along the way (Stack Unwinding)! Put small targeted nets ABOVE the giant catch-all net `catch (...)`, or the catch-all steals everything.',
        explanation:
          'C++ exception handling isolates normal execution inside `try { ... }`, signals synchronous runtime failures (`bad_alloc`, `out_of_range`, invalid input) with `throw`, and handles them inside `catch` blocks up the call stack. The instant `throw` executes, C++ walks backward out of active function frames (**Stack Unwinding**), automatically running destructors (`~Class()`) for every local stack object along the way—which is why C++ uses **RAII** destructors instead of Java\'s `finally` block or `throws` declarations! Always order `catch` blocks from most specific derived class down to `catch (const exception& e)` and place `catch (...)` strictly LAST so the catch-all doesn\'t swallow earlier handlers. Always catch objects by `const` reference (`const exception& e`) to prevent **Object Slicing**, and if a handler needs to pass the error upward, write bare `throw;` (NOT `throw e;`, which re-throws a sliced copy!). Custom exceptions inherit `public exception` and override `const char* what() const noexcept override`.',
        snippet: `#include <iostream>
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
}`,
        examples: [
          {
            label: 'Normal: Custom std::exception Subclass & Ordered Catch Handlers',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Handled: Division by zero',
            whyItWorks: '`safeDiv` throws `runtime_error`; control jumps straight to `catch (const runtime_error& e)` before reaching `catch (...)`, printing `e.what()` without slicing.',
          },
          {
            label: 'Edge/Gotcha Trap: Stack Unwinding Runs RAII Destructors & Bare throw; Preserves Type',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'RAII closed!\nLogged\nOuter caught: bad index',
            whyItWorks: 'Unwinding out of `inner()` runs `~FileGuard()` automatically (replacing `finally`), and bare `throw;` preserves the true `out_of_range` type for the outer `catch`.',
          },
          {
            label: 'Practical Scenario: Catching Primitive & Fallback Errors Safely',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Code 401\nCatch-all triggered',
            whyItWorks: 'Integer `-1` matches `catch (int err)` cleanly, while the `const char*` thrown for `0` falls through to `catch (...)` at the end.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'try { ... }', meaning: 'Protected block where thrown exceptions can jump directly to matching `catch` blocks.' },
          { symbol: 'catch (const NegAmountEx& e)', meaning: 'Catches by `const` reference to prevent object slicing and avoid extra copies.' },
          { symbol: 'catch (...)', meaning: 'Wildcard catch-all handler; MUST appear as the final `catch` block or it shadows later catches.' },
          { symbol: 'throw;', meaning: 'Inside a `catch` block, rethrows the exact active exception preserving its true type.' }
        ],
        rememberHook:
          'Catch SPECIFIC first, BASE next, `catch(...)` LAST. Always catch exceptions by `const&`, and never worry about `finally` because C++ destructors unwind automatically!',
        checkQuestion: 'Why is `throw;` better than `throw e;` inside a `catch (const exception& e)` block, and how does C++ replace Java\'s `finally`?'
      },
      {
        title: 'File Streams (`<fstream>`), Open Modes & Error State Flags',
        subtopics: ['ofstream / ifstream / fstream (<fstream>)', 'Open Modes (in, out, app, ate, trunc, binary)', 'is_open() Validation & Safe Read Loop (while (fin >> x))', 'Why while (!fin.eof()) Repeats Last Record', 'Stream Flags (good, eof, fail, bad) & clear()'],
        analogy:
          '`cin` and `cout` are streams bolted to the keyboard and terminal; `ifstream` and `ofstream` from `<fstream>` are the EXACT SAME pipes plugged into a disk file instead! You even use `<<` and `>>` and `getline()` the exact same way.',
        explanation:
          'Modern C++ uses `<fstream>` (never legacy `<fstream.h>`): `ofstream` writes to files (`ios::out` default), `ifstream` reads from files (`ios::in` default), and `fstream` supports both. Always verify `if (!fin.is_open())` immediately after opening so you don\'t silently read from a missing file. Master the mode flags: `ios::app` forces EVERY write to the end of the file, `ios::ate` starts at the end once yet lets you seek backward, `ios::trunc` wipes existing content (default for `ofstream`), and `ios::binary` disables newline translation for raw byte I/O. Most importantly, NEVER write `while (!fin.eof())` before extracting data: `eofbit` only turns `true` AFTER a read hits past the end of the file, causing your loop to process the previous variable a second time! Writing `while (fin >> val)` or `while (getline(fin, line))` attempts the read first and enters the body only when it succeeds; afterward, call `fin.clear()` to reset `eofbit`/`failbit` before re-seeking.',
        snippet: `#include <fstream>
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
fin.clear(); // Resets eofbit/failbit before re-seeking!`,
        examples: [
          {
            label: 'Normal: Reading Records Safely with StringStream / Stream Pattern',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Alice:95\nBob:88',
            whyItWorks: '`while (fin >> name >> sc)` tests the stream state AFTER attempting extraction, so when EOF is reached after `88`, the loop exits cleanly without printing `Bob` twice.',
          },
          {
            label: 'Edge/Gotcha Trap: Why while (!fin.eof()) Duplicates the Last Value',
            code: `#include <iostream>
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
}`,
            expectedOutput: '10 20 20',
            whyItWorks: 'Reading `20` stops right at the end without triggering `eofbit` yet, so the loop runs one extra time, `fin >> x` fails leaving `x == 20`, and `20` prints twice!',
          },
          {
            label: 'Practical Scenario: Resetting Stream Error Flags with clear()',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Read=42 eof=1 ReRead=42',
            whyItWorks: 'Once the `while` loop hits EOF, `eofbit` and `failbit` are set; calling `fin.clear()` restores `good()` state so `seekg(0, ios::beg)` and a second read succeed.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'ofstream / ifstream / fstream', meaning: 'Output (write), Input (read), and Bidirectional file streams in `<fstream>`.' },
          { symbol: 'ios::app vs ios::ate', meaning: '`app` forces EVERY write to the end; `ate` only positions initially at end (allows seeking back).' },
          { symbol: 'while (fin >> x)', meaning: 'Safe read loop checking stream state AFTER attempting extraction (never `!fin.eof()` alone).' },
          { symbol: 'fin.clear()', meaning: 'Clears `eofbit`/`failbit` flags so an already-open stream can `seekg()` and read again.' }
        ],
        rememberHook:
          'Use `while (fin >> x)`—NEVER `while (!fin.eof())` (`eof()` only flips AFTER a failed read past the end!).',
        checkQuestion: 'What is the difference between `ios::app` and `ios::ate`, and why does `while (!fin.eof())` often duplicate the last item?'
      },
      {
        title: 'Random File Access (`seekg`/`seekp`, `tellg`/`tellp`) & Binary Records',
        subtopics: ['Get Pointer (seekg / tellg) vs Put Pointer (seekp / tellp)', 'Anchors: ios::beg, ios::cur, ios::end', 'Measuring File Size via seekg(0, ios::end) + tellg()', 'Binary Record I/O (write / read + reinterpret_cast)', 'Fixing Byte-Offset Jumps'],
        analogy:
          'Text streams read sequentially like a cassette tape. Binary random-access streams work like a vinyl record needle: `tellg()` tells you which byte groove the read needle is on, and `seekg(offset, origin)` lifts and drops the needle directly at the byte you want!',
        explanation:
          'Sequential files force you to scan every byte from the start, whereas random-access binary streams jump straight to any record in `O(1)` time. Remember the letter mnemonic: **`g` = get** (the input/read cursor: `seekg`, `tellg`) and **`p` = put** (the output/write cursor: `seekp`, `tellp`). `seekg(offset, dir)` moves the cursor relative to one of three anchors: `ios::beg` (byte `0` at file start), `ios::cur` (current cursor position, supporting negative offsets like `-4`), or `ios::end` (one byte past the end, great for computing file size with `seekg(0, ios::end); long bytes = tellg();`). For fixed-size binary structs or arrays (`ios::binary`), use `write(reinterpret_cast<const char*>(&rec), sizeof(rec))` and `read(reinterpret_cast<char*>(&rec), sizeof(rec))` so record `k` sits cleanly at byte offset `k * sizeof(rec)`.',
        snippet: `// Binary random-access example:
fstream bio("data.bin", ios::out | ios::in | ios::binary | ios::trunc);
int nums[3] = {10, 20, 30};
bio.write((char*)nums, sizeof(nums));

bio.seekg(1 * sizeof(int), ios::beg); // Jump directly to index 1!
int mid = 0;
bio.read((char*)&mid, sizeof(mid));   // mid == 20!`,
        examples: [
          {
            label: 'Normal: Jumping Directly to Record Index via seekg(idx * sizeof, ios::beg)',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Index 2 = 30',
            whyItWorks: 'Multiplying index `2` by `sizeof(int)` lands the get cursor directly on the 3rd integer in the binary stream without reading `10` or `20`.',
          },
          {
            label: 'Edge/Gotcha Trap: Computing Total Byte Length & Overwriting with seekp',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Bytes=10 HelloC++!!',
            whyItWorks: '`seekg(0, ios::end)` plus `tellg()` reports `10` bytes, and `seekp(5, ios::beg)` moves the write cursor to byte `5` to overwrite `"World"` in place with `"C++!!"`.',
          },
          {
            label: 'Practical Scenario: Relative Backward Jump with ios::cur',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'D C pos=3',
            whyItWorks: '`ios::cur` anchors relative to the current get cursor (`4 + (-2) = 2`), reading `C` and leaving `tellg()` at `3`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'seekg / tellg', meaning: 'Move or query the GET (read) pointer inside an input stream.' },
          { symbol: 'seekp / tellp', meaning: 'Move or query the PUT (write) pointer inside an output stream.' },
          { symbol: 'ios::beg / cur / end', meaning: 'Reference anchor for positive/negative byte offsets (beginning, current, end).' }
        ],
        rememberHook:
          '`g` = Get (Read cursor). `p` = Put (Write cursor). Always `clear()` EOF flags before rewinding with `seekg(0, ios::beg)`!',
        checkQuestion: 'How do you jump directly to record `k` of a binary file of `Student` structs, and how do you compute a file\'s size in bytes using `seekg` and `tellg`?'
      },
      {
        title: 'UML Package, Component & Deployment Diagrams',
        subtopics: ['Package Diagram Folders & Visibility (+, -)', '<<import>> (Public) vs <<access>> (Private) Dependencies', 'Component Diagram (<<component>> Tabbed Box)', 'Lollipop Provided (O-) vs Socket Required (C-) Interfaces', 'Deployment Diagram 3D Nodes (Device vs Execution Env) & Artifacts'],
        analogy:
          'When an app grows to 500 classes, Class Diagrams become unreadable spaghetti. **Package Diagrams** put classes into labeled folders (`GUI`, `Database`) linked by `<<import>>` or `<<access>>`. **Component Diagrams** show plug-and-play executable modules plugging balls into sockets (interfaces). **Deployment Diagrams** draw 3D physical cubes (`WebServer`, `CloudDB`) showing which computer hardware runs which component!',
        explanation:
          'Large systems require architectural UML views beyond individual classes. **Package Diagrams** group related classes or sub-packages into tabbed folders representing logical namespaces, marking members `+` (`public`) or `-` (`private`); a dashed `<<import>>` dependency merges imported public names into the target\'s public namespace (transitive), whereas `<<access>>` lets the package use them privately without re-exporting them. **Component Diagrams** model replaceable modular software units (`<<component>>` or a rectangle with two small tabs), exposing a **lollipop** circle (`O-`) for every interface the component *provides* and a **half-moon socket** (`C-`) for every interface it *requires*—connecting lollipop to socket represents assembly wiring. Finally, **Deployment Diagrams** map software to real-world infrastructure using 3D **Node** cubes—either physical hardware **Devices** (`<<device>>` Server) or nested **Execution Environments** (`<<executionEnvironment>>` Docker/OS)—hosting deployed binary **Artifacts** (`app.exe`, `lib.so`) linked by communication paths.',
        snippet: `// Unit 4 Architectural UML Summary:
//   - Package Diagram   : Folders organizing logical namespaces (<<import>> vs <<access>>)
//   - Component Diagram : Logical modular blocks + Lollipop (Provided) / Socket (Required)
//   - Deployment Diagram: Physical 3D Node cubes (Servers/Devices) + deployed Artifacts`,
        examples: [
          {
            label: 'Normal: Mapping C++ Namespaces to Package <<import>> vs <<access>>',
            code: `#include <iostream>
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
}`,
            expectedOutput: '5 10',
            whyItWorks: '`PublicAPI` re-exports `CoreMath` symbols (`<<import>>` behavior), while `InternalSvc` uses `CoreMath` internally without exposing it to callers (`<<access>>` behavior).',
          },
          {
            label: 'Edge/Gotcha Trap: Component Lollipop (Provided) + Socket (Required) Wiring',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Charged 500',
            whyItWorks: '`StripeComp` provides `IPayment` (lollipop), and `CartComp` requires `IPayment*` (socket), allowing modular replacement without coupling `CartComp` to Stripe.',
          },
          {
            label: 'Practical Scenario: Deployment Mapping (Node -> Execution Env -> Artifact)',
            code: `#include <iostream>
#include <string>
using namespace std;

struct Node { string hw, env, artifact; };

int main() {
    Node web{"CloudVM-01", "Ubuntu-24.04", "api_server.bin"};
    cout << "[" << web.hw << "] runs [" << web.env << "] hosting " << web.artifact << "\\n";
    return 0;
}`,
            expectedOutput: '[CloudVM-01] runs [Ubuntu-24.04] hosting api_server.bin',
            whyItWorks: 'In a UML Deployment Diagram, physical Device nodes contain Execution Environments which in turn host concrete deployed Artifacts.',
          },
        ],
        symbolBreakdown: [
          { symbol: '`<<import>>` vs `<<access>>`', meaning: 'Package dependency: public import (transitive) vs private access (non-transitive).' },
          { symbol: 'Lollipop O- vs Socket C-', meaning: 'Component Diagram: Provided interface (ball) matches Required interface (socket).' },
          { symbol: '3D Node Cube', meaning: 'Deployment Diagram physical hardware or execution runtime hosting software artifacts.' }
        ],
        rememberHook:
          'Package = Folders (Logical code). Component = Plug-in Modules (Ball & Socket). Deployment = 3D Hardware Cubes (Where binaries run!).',
        checkQuestion: 'What is the difference between `<<import>>` and `<<access>>` in a Package Diagram, and which UML symbol represents a Provided vs Required Component interface?'
      }
    ],
    memoryHooks: [
      {
        question: 'Why does C++ NOT need a `finally` keyword like Java?',
        answer: 'Because C++ uses RAII—when an exception unwinds the stack, destructors (`~FileGuard()`, `~vector()`) run automatically and deterministically for every stack object!'
      },
      {
        question: 'What bug happens if you place `catch (...)` BEFORE `catch (const out_of_range& e)`?',
        answer: 'Compiler error (or unreachable warning): `catch (...)` swallows EVERY exception, so specific handlers beneath it can never run.'
      },
      {
        question: 'What is the difference between `fin.seekg(-4, ios::end)` and `fin.seekp(0, ios::beg)`?',
        answer: '`seekg` moves the GET (read) pointer 4 bytes before the end of the file; `seekp` moves the PUT (write) pointer back to byte 0.'
      },
      {
        question: 'Why is `while (!fin.eof()) { fin >> x; cout << x; }` a classic bug?',
        answer: '`eof()` only becomes true AFTER a read tries to go past the end—so on the last token, `eof()` is still false, the next `fin >> x` fails, and the loop prints the old `x` twice!'
      }
    ],
    predictBeforeRun: {
      prompt: 'Trace what this exception + `try/catch` block prints when `check(-5)` executes:',
      brokenCode: `#include <iostream>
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
}`,
      fixedCode: '// Valid! Inner catch handles and uses throw; to propagate to Outer catch.',
      options: [
        'Inner:-5 Any',
        'Inner:-5 Outer:-5',
        'Outer:-5',
        'Compile error: cannot use empty throw;'
      ],
      correctIndex: 1,
      explanation:
        '`check(-5)` throws `-5`, caught by the inner `catch (int v)` (`Inner:-5 `). Bare `throw;` rethrows the exact `int` `-5` upward, where `main()`\'s matching `catch (int v)` catches it (`Outer:-5`) before `catch (...)`.'
    },
    visualizerSteps: [
      {
        step: 1,
        line: 5,
        caption: "Writing `\"AB\\nCD\"` opens `note.txt` with `ofstream` and places byte `'A'` at offset `0`, `'B'` at `1`, `'\\n'` at `2`, `'C'` at `3`.",
        codeExcerpt: 'ofstream fout("note.txt"); fout << "AB\\nCD";',
        cells: [
          { id: 'v-f0', name: 'byte[0..4]', type: 'file bytes', value: "'A' 'B' '\\n' 'C' 'D'", address: 'disk:0', region: 'static', note: 'tellp() == 5' }
        ]
      },
      {
        step: 2,
        line: 10,
        caption: "`fin.seekg(3, ios::beg)` moves the GET cursor directly to byte 3 (`'C'`) without reading `'A'` or `'B'`.",
        codeExcerpt: 'fin.seekg(3, ios::beg); char ch; fin.get(ch);',
        cells: [
          { id: 'v-cur', name: 'get_cursor (seekg)', type: 'pos', value: "offset 3 -> reads 'C'", address: 'disk:3', region: 'stack', note: 'Random access!' }
        ]
      }
    ],
    parsons: {
      prompt: 'Order the lines to safely open a file, write text, rewind/open for reading, and handle invalid input with `try/throw/catch`.',
      lines: [
        'try {',
        '    int val;',
        '    cin >> val;',
        '    if (val < 0) throw "Negative value";',
        '    ofstream fout("log.txt");',
        '    fout << val << "\\n";',
        '    fout.close();',
        '} catch (const char* msg) {',
        '    cout << "Error: " << msg << "\\n";',
        '}'
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      hint: 'Wrap the check and `ofstream` write inside `try { ... }`, throw on `val < 0`, then handle with `catch (const char* msg)`.'
    },
    challenge: {
      title: 'Safe Grade Archiver: Validation & `<fstream>` Write / Seek / Read',
      prompt:
        'Build a Safe File Stream Archiver in Classic C++ (`<fstream>`):\n1. Write `bool isValidScore(int s)`: returns `true` if `0 <= s && s <= 100`, else `false` (note: in desktop C++ you can throw custom `BadScoreEx`, while this browser WASI sandbox uses `-fno-exceptions` status checks).\n2. Read `n`, then read `n` integer scores. Open `"valid_scores.txt"` using `ofstream fout("valid_scores.txt", ios::out | ios::trunc)`.\n3. Write each valid score (`ok << "\\n"`) to `fout`, counting `validCount` and `rejectedCount`. Close `fout`.\n4. Reopen `"valid_scores.txt"` using `ifstream fin("valid_scores.txt")`. Loop cleanly with `while (fin >> x)` (NEVER `!fin.eof()`) to sum all saved scores.\n5. Call `fin.clear(); fin.seekg(0, ios::end);` and check `long bytes = (long)fin.tellg();`, then close `fin`.\n6. Print `validCount`, `rejectedCount`, `sum`, and `(bytes > 0 ? 1 : 0)` space-separated on one line.',
      starterFiles: {
        'main.cpp': `#include <iostream>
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
`
      },
      solutionCode: `#include <iostream>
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
`,
      testCases: [
        {
          id: 'tc-14-1',
          tier: 'basic',
          label: 'Mix of valid and out-of-range scores',
          stdin: '5\n80 -5 100 120 45',
          expectedStdout: '3 2 225 1\n'
        },
        {
          id: 'tc-14-2',
          tier: 'edge',
          label: 'All scores invalid -> empty file (bytes == 0)',
          stdin: '2\n-1 101',
          expectedStdout: '0 2 0 0\n'
        },
        {
          id: 'tc-14-3',
          tier: 'stress',
          label: 'Boundary 0 and 100 scores',
          stdin: '4\n0 100 50 -99',
          expectedStdout: '3 1 150 1\n',
          isHidden: true
        }
      ],
      localSanitizerCommand: 'clang++ -Wall -Wextra -std=c++17 main.cpp -o app && ./app',
      bugTag: 'object-lifetime'
    },
    auditAi: {
      title: 'Fix Catch Order & EOF Loop Bugs',
      context: 'Inspect these two classic C++ exception and file stream bugs.',
      lines: [
        'try {',
        '    ifstream fin("nums.txt");',
        '    int x;',
        '    while (!fin.eof()) { fin >> x; sum += x; }',
        '} catch (...) {',
        '    cout << "Any\\n";',
        '} catch (const runtime_error& e) {',
        '    cout << e.what() << "\\n";',
        '}'
      ],
      acceptedLines: [3, 4],
      explanation:
        'Line 4 (`while (!fin.eof())`) reads the last value twice on EOF—use `while (fin >> x)` instead. Line 5 places `catch (...)` BEFORE `catch (const runtime_error& e)`, making line 7 unreachable and failing compilation.',
      fixSnippet: `while (fin >> x) { sum += x; }
// ... put specific catch FIRST, catch(...) LAST:
} catch (const runtime_error& e) {
    cout << e.what() << "\\n";
} catch (...) {
    cout << "Any\\n";
}`,
      bugTag: 'object-lifetime'
    },
    feynman: {
      question:
        'Explain why `catch (...)` must go last, why `while (fin >> x)` beats `while (!fin.eof())`, and how Package, Component, and Deployment UML diagrams differ.',
      rubricKeywords: ['catch', 'eof', 'component', 'deployment'],
      sampleChecklist: [
        'Explained that `catch (...)` intercepts every exception so any catch after it is unreachable.',
        'Explained that `eof()` is only set AFTER a failed read, so `while (!fin.eof())` processes the final item twice.',
        'Contrasted Package (logical namespaces), Component (modular interfaces with ball/socket), and Deployment (physical 3D hardware nodes).'
      ]
    },
    drawers: {
      oaPatterns: [
        'If your program `throw`s an exception with NO matching `catch`, `std::terminate()` is called and the program aborts immediately.',
        'Exam favorite on `<fstream>` inheritance: `ios` is a **virtual base class** of both `istream` and `ostream` so `iostream` (Diamond!) carries only ONE stream buffer state.'
      ],
      underTheHood: [
        'Modern zero-cost C++ exceptions have ZERO runtime speed overhead along the non-throwing fast path—tables outside hot code map instruction addresses to `catch` handlers.',
        '`ios::binary` prevents OS newline translation (`\\n` <-> `\\r\\n`), which otherwise corrupts byte offsets passed to `seekg()` and raw structs written via `write()`.'
      ]
    }
  },
  {
    id: 'ch-15',
    chapterNumber: 15,
    trackId: 4,
    title: 'Classic STL: Containers, Iterators, Algorithms & Functors',
    subtitle: 'STL: Sequence/Associative/Adaptor Containers, Iterators, <algorithm>/<numeric> & Functors',
    mentalModel:
      'Think of the Standard Template Library (STL) as a factory made of 4 snap-together Lego parts: **Containers** are storage crates (`vector`, `list`, `deque`, `set`, `map`, `stack`), **Iterators** are smart pointers walking `[begin(), end())`, **Algorithms** are robotic arms (`sort`, `find`, `count`, `accumulate`, `transform`) that work on ANY crate using iterators, and **Functors** are customizable function objects (`struct` with `operator()`) that configure those robots.',
    keyTakeaways: [
      '4 Pillars of STL: (1) **Containers** (data structures), (2) **Iterators** (universal `[begin(), end())` glue), (3) **Algorithms** (`<algorithm>`, `<numeric>`), (4) **Functors** (`operator()` objects + `<functional>`).',
      'Sequence Containers: `vector` (contiguous dynamic array, fast $O(1)$ random access + `push_back`), `deque` (fast front & back push/pop), `list` (doubly-linked list, $O(1)$ mid insert/erase, NO `[]`, has `.sort()`), `forward_list` (singly-linked), `array<T,N>` (fixed size).',
      'Associative Containers (self-balancing Red-Black Trees, ALWAYS sorted!): `set` (unique keys), `multiset` (duplicate keys allowed), `map<K,V>` (unique sorted key-value pairs), `multimap` (duplicate keys). Adaptors (`stack` LIFO, `queue` FIFO, `priority_queue` max-heap) wrap another container and expose NO iterators!',
      'Iterators: `begin()` points to first element, `end()` points ONE PAST the last (never dereference `end()`!). Helpers: `rbegin()/rend()` (reverse), `advance(it, n)`, `next(it, n)`, `prev(it, n)`, `inserter(cont, pos)`.',
      'Core Algorithms & Functors: `sort(b, e)`, `reverse(b, e)`, `find(b, e, v)`, `count(b, e, v)`, `*max_element(b, e)`, `*min_element(b, e)`, `accumulate(b, e, init)` (in `<numeric>`!), `merge(...)`, `transform(...)`, plus Functors like `greater<int>()` or custom `struct` with `operator()`.'
    ],
    conceptSteps: [
      {
        title: 'Sequence Containers (`vector`, `deque`, `list`) & Container Adaptors',
        subtopics: ['vector Contiguous O(1) Random Access & Reallocation', 'deque Double-Ended push_front/push_back', 'list Doubly-Linked O(1) Splice/Erase & .sort()', 'forward_list & Fixed array<T, N>', 'Adaptors (stack, queue, priority_queue) & Void pop()'],
        analogy:
          'Pick the crate that fits the job: `vector` is a row of numbered lockers (instant `v[5]`, fast `push_back`, slow front-insert). `deque` is a train open at BOTH ends (`push_front` AND `push_back`). `list` is a paperchain where snipping/adding in the middle is instant (`O(1)`) using an iterator, though you can\'t jump straight to `l[5]`. `stack` (plates: LIFO) and `queue` (ticket line: FIFO) hide iterators completely so you obey strict order!',
        explanation:
          'STL sequence containers store elements linearly in insertion order, trading off random indexing against front/middle edits. `std::vector<T>` stores elements contiguously in one heap buffer (`O(1)` `v[i]` and amortized `O(1)` `push_back`), but exceeding `capacity()` reallocates a larger buffer and invalidates existing pointers and iterators! `std::deque<T>` supports `O(1)` `push_front`, `push_back`, and `dq[i]`. `std::list<T>` is a doubly-linked list (`forward_list` is singly-linked) with `O(1)` middle insert/erase given an iterator, NO `[]` indexing, and its own `.sort()` member because `std::sort` requires random-access iterators; `std::array<T, N>` wraps fixed-size stack arrays safely. Finally, `stack` (LIFO), `queue` (FIFO), and `priority_queue` (max-heap) are **Container Adaptors** wrapping `deque`/`vector`: they expose NO iterators, and remember `pop()` returns `void` so always read `top()`/`front()` BEFORE calling `pop()`!',
        snippet: `#include <vector>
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
st.push(99); int topVal = st.top(); st.pop();`,
        examples: [
          {
            label: 'Normal: vector, deque & list.sort() Working Together',
            code: `#include <iostream>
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
}`,
            expectedOutput: '20 | 1,9 | 10',
            whyItWorks: '`vector` indexes directly with `v[1]`, `deque` inserts at both ends (`1` and `9`), and `list` uses its built-in `lst.sort()` to put `10` first.',
          },
          {
            label: 'Edge/Gotcha Trap: stack::pop() Returns void & priority_queue Is Max-Heap',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'stack=25 pq_top=40',
            whyItWorks: '`st.pop()` returns `void` so `int x = st.pop();` fails to compile; `priority_queue<int>` keeps the largest element (`40`) on top by default.',
          },
          {
            label: 'Practical Scenario: Reserving vector Capacity to Prevent Reallocation',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'size=4 cap=4 *p=7',
            whyItWorks: 'Calling `v.reserve(4)` allocates capacity `4` upfront so subsequent `push_back` calls do not reallocate the buffer or dangle `p`.',
          },
        ],
        symbolBreakdown: [
          { symbol: '`vector<T>`', meaning: 'Contiguous dynamic array; `O(1)` `v[i]`, fast `push_back`, supports random-access iterators.' },
          { symbol: '`deque<T>`', meaning: 'Double-ended queue; `O(1)` `push_front` AND `push_back`, plus `dq[i]` access.' },
          { symbol: '`list<T>`', meaning: 'Doubly-linked list; `O(1)` insert/erase anywhere via iterator, NO `v[i]`, uses `lst.sort()`.' },
          { symbol: '`stack<T>` / `queue<T>`', meaning: 'Container adaptors restricting access to LIFO/FIFO; `st.pop()` returns `void`!' }
        ],
        rememberHook:
          '`std::sort(lst.begin(), lst.end())` FAILS on `list` because `list` lacks random-access iterators—call `lst.sort()`! And `stack::pop()` returns `void` (read `top()` FIRST!).',
        checkQuestion: 'Why does `std::sort(lst.begin(), lst.end())` fail on `std::list`, and why must you call `st.top()` before `st.pop()` on a `stack`?'
      },
      {
        title: 'Associative Containers (`set`, `multiset`, `map`, `multimap`)',
        subtopics: ['Red-Black Tree O(log n) Sorted Storage', 'set (Unique) vs multiset (Duplicates Allowed)', 'map<K, V> Auto-Insertion Trap with m[key]', 'Safe Read-Only Lookup with m.find(key) != m.end()', 'multimap Using insert(make_pair(k, v)) (No [])'],
        analogy:
          'A `set` is a self-alphabetizing guest list that quietly ignores duplicates (`insert(5)` twice keeps one `5`). A `map<string, int>` is a sorted phonebook (`name -> number`) where `freq[word]++` automatically inserts `0` on first sight and increments it!',
        explanation:
          'STL associative containers (`set`, `multiset`, `map`, `multimap`) store keys inside balanced Red-Black Trees, keeping every element **automatically sorted in ascending order** with `O(log n)` insertion, lookup, and erasure. `set` and `map` enforce unique keys (inserting a duplicate key into a `set` is ignored), whereas `multiset` and `multimap` allow duplicate keys. Watch out for two classic traps: first, `m[key]` on a `map` inserts a default-initialized entry (`0` or `""`) if `key` was missing—so for read-only checks or `const` maps, ALWAYS write `m.find(key) != m.end()` (or `m.count(key)`) instead! Second, `multimap` allows multiple values per key so it does NOT support `mm[key]` at all—insert entries with `mm.insert(make_pair(k, v))` or `mm.emplace(k, v)`.',
        snippet: `#include <set>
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
}`,
        examples: [
          {
            label: 'Normal: Sorted Unique set & Word Frequency map',
            code: `#include <iostream>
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
}`,
            expectedOutput: '10 20 30 | hi=2 bye=1',
            whyItWorks: '`set` discards the duplicate `30` and iterates in sorted order (`10 20 30`); `map` auto-creates `"hi"` at `0` on first `[]` access and increments it twice to `2`.',
          },
          {
            label: 'Edge/Gotcha Trap: m[missing] Mutates the Map Size vs m.find()',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'After find size=1 found=0 After [] size=2 val=0',
            whyItWorks: '`m.find("ghost")` leaves `m.size()` at `1`, whereas reading `m["ghost"]` silently inserts a default `0` entry and increases `m.size()` to `2`.',
          },
          {
            label: 'Practical Scenario: multimap Grouping Duplicate Keys with equal_range',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Ana:85 Ana:92 ',
            whyItWorks: '`multimap` forbids `[]` because one key maps to multiple values; `equal_range("Ana")` returns the `[first, second)` iterator pair covering all entries for `"Ana"`.',
          },
        ],
        symbolBreakdown: [
          { symbol: '`set<T>` / `multiset<T>`', meaning: 'Sorted collection of keys (`set` = unique only; `multiset` = duplicates allowed).' },
          { symbol: '`map<K, V>` / `multimap<K, V>`', meaning: 'Sorted `key -> value` pairs (`pair.first` = key, `pair.second` = value).' },
          { symbol: 'm.find(k) != m.end()', meaning: 'Safe `O(log n)` lookup returning an iterator without inserting missing keys.' }
        ],
        rememberHook:
          '`map[k]` CREATES a key if missing (`0`)! Use `map.find(k)` when only peeking. `set` and `map` ALWAYS stay sorted!',
        checkQuestion: 'Why does checking `if (m["x"] == 0)` accidentally change `m.size()`, and why does `multimap` not provide `operator[]`?'
      },
      {
        title: 'Iterators (`begin`/`end`, `advance`, `next`, `inserter`)',
        subtopics: ['Half-Open Range [begin(), end())', 'Why Dereferencing *end() Is Undefined Behavior', 'Reverse Iterators (rbegin() / rend())', 'Iterator Helpers (advance, next, prev)', 'Stream/Insert Adapters (back_inserter, inserter)'],
        analogy:
          'An iterator is a universal bookmark finger pointing into ANY container. `begin()` points to item #0; `end()` points to an invisible wall ONE STEP PAST the last item (`[begin, end)` half-open range), which is why `it != c.end()` stops right after the final real element!',
        explanation:
          'Iterators decouple STL containers from STL algorithms so one `find` or `copy` works identically across `vector`, `list`, and `set`. Every range `[first, last)` is **half-open**: `begin()` points to the first real element (or equals `end()` if empty), while `end()` is a sentinel pointing **one past the last element**—NEVER dereference `*c.end()`! Reverse traversal uses `rbegin()` (last element) and `rend()` (before first), advancing with `++rit`. The `<iterator>` header adds `advance(it, n)` (mutates `it` in place, working even on `list` iterators that lack `it + n`), `next(it, n)` / `prev(it, n)` (returns a new shifted iterator without altering `it`), and output adapters `back_inserter(dest)` / `inserter(dest, pos)` so algorithms like `copy` and `merge` grow `dest` instead of overflowing.',
        snippet: `vector<int> v; v.push_back(10); v.push_back(20); v.push_back(30);

for (vector<int>::iterator it = v.begin(); it != v.end(); ++it) {
    cout << *it << " "; // 10 20 30 (*it dereferences iterator)
}

vector<int>::iterator second = next(v.begin(), 1); // Points to 20
// Reverse walk: v.rbegin() -> 30, 20, 10 -> v.rend()`,
        examples: [
          {
            label: 'Normal: Forward Iteration & Reverse rbegin()/rend() Walk',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v{10, 20, 30};
    for (auto it = v.begin(); it != v.end(); ++it) cout << *it << " ";
    cout << "| ";
    for (auto rit = v.rbegin(); rit != v.rend(); ++rit) cout << *rit << " ";
    return 0;
}`,
            expectedOutput: '10 20 30 | 30 20 10 ',
            whyItWorks: 'Notice `++rit` moves backward from `30` to `10` because `rbegin()`/`rend()` invert increment direction automatically.',
          },
          {
            label: 'Edge/Gotcha Trap: Using advance()/next() on list (Which Lacks it + 2)',
            code: `#include <iostream>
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
}`,
            expectedOutput: '300 prev=200 next=400',
            whyItWorks: '`advance(it, 2)` steps `it` forward twice in place to `300`, while `prev(it, 1)` and `next(it, 1)` return shifted copies without moving `it`.',
          },
          {
            label: 'Practical Scenario: Growing an Empty Container via back_inserter & inserter',
            code: `#include <iostream>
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
}`,
            expectedOutput: '1 99 2 3 ',
            whyItWorks: 'Writing into an empty `dst.begin()` would crash out of bounds; `back_inserter(dst)` turns each assignment inside `copy` into `dst.push_back(...)`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'v.begin() / v.end()', meaning: 'Half-open range `[begin, end)`: NEVER dereference `*v.end()`!' },
          { symbol: 'v.rbegin() / v.rend()', meaning: 'Reverse iterators: `++rit` walks backward from last element to first.' },
          { symbol: 'advance(it, n) / next(it, n)', meaning: 'Shifts any iterator safely; `next` returns a new iterator without mutating `it`.' }
        ],
        rememberHook:
          '`[begin(), end())` is HALF-OPEN: `begin()` is the first element, `end()` is the SENTINEL AFTER the last (never `*end()`!).',
        checkQuestion: 'Why does `it + 2` work on `vector` yet fail on `list`, and how do `advance`/`next` fix it?'
      },
      {
        title: 'STL Algorithms (`<algorithm>`, `<numeric>`) & Functors (`operator()`)',
        subtopics: ['sort, reverse, find, count & max_element/min_element', 'accumulate in <numeric> (0 vs 0LL Type Trap)', 'merge & transform with Output Iterators', 'Functors (Callable struct with operator())', 'Built-in Functors (<functional>: greater<T>())'],
        analogy:
          'An STL **Functor** (Function Object) is simply a tiny `struct` that overloads `operator()`, turning an object into something you can call like a function (`Multiplier times2(2); times2(5) -> 10`)! Even better: unlike plain function pointers, a functor can carry state inside fields (`int factor`) and the compiler can `inline` it effortlessly inside `transform` or `sort`!',
        explanation:
          'STL algorithms operate on `[begin, end)` iterator pairs cleanly without knowing the underlying container. In `<algorithm>`, know `sort(b, e)` (or `sort(b, e, greater<int>())` for descending), `reverse(b, e)`, `find(b, e, val)` / `find_if(b, e, pred)` (returns `end()` if missing), `count(b, e, val)` / `count_if(b, e, pred)`, `*max_element(b, e)` / `*min_element(b, e)` (remember they return **iterators**, so dereference with `*`!), `merge(b1, e1, b2, e2, back_inserter(out))` (merges two already-sorted ranges), and `transform(b, e, out, functor)`. Meanwhile, `accumulate(b, e, init)` lives in `<numeric>`—crucially, the type of `init` determines the accumulator type, so pass `0LL` instead of `0` for 64-bit sums! Finally, a **Functor** is any `struct`/`class` overloading `operator()`, giving algorithms stateful, inlineable callbacks alongside `<functional>` helpers like `greater<int>()`.',
        snippet: `#include <algorithm>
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
// transform(v.begin(), v.end(), v.begin(), AddOffset(10));`,
        examples: [
          {
            label: 'Normal: sort Descending with greater<int>(), *max_element & count_if',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'top=9 mx=9 count9=2',
            whyItWorks: '`greater<int>()` reverses `sort` into descending order (`9,9,4,3,1`), `*max_element` dereferences the iterator to `9`, and `count` counts `2` occurrences.',
          },
          {
            label: 'Edge/Gotcha Trap: accumulate(b, e, 0) Overflows 64-Bit Sums Without 0LL',
            code: `#include <iostream>
#include <vector>
#include <numeric>
using namespace std;

int main() {
    vector<long long> big{1500000000LL, 1500000000LL};
    long long okSum = accumulate(big.begin(), big.end(), 0LL); // 0LL forces 64-bit!
    cout << okSum << "\\n";
    return 0;
}`,
            expectedOutput: '3000000000',
            whyItWorks: '`accumulate` uses the type of its 3rd argument (`init`) for internal addition; passing `0` (`int`) overflows at ~2.14B even when stored in a `long long`, whereas `0LL` keeps 64-bit precision.',
          },
          {
            label: 'Practical Scenario: Stateful Functor Inside transform & merge',
            code: `#include <iostream>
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
}`,
            expectedOutput: '11 12 14 15 ',
            whyItWorks: '`merge` combines two sorted ranges into `{1, 2, 4, 5}`, and `transform` applies the stateful functor `AddOffset(10)` in place to yield `11 12 14 15`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'operator()(int x)', meaning: 'Makes any `struct`/`class` callable as a Functor (`f(x)`) while holding state.' },
          { symbol: '`greater<int>()`', meaning: 'Standard binary functor from `<functional>` sorting descending.' },
          { symbol: '`*max_element(b, e)`', meaning: 'Returns an iterator to max element—dereference with `*` to read the value.' },
          { symbol: 'accumulate(b, e, init)', meaning: 'In `<numeric>`; sums elements starting from `init` (type of `init` sets return type!).' }
        ],
        rememberHook:
          '`sort`, `find`, `count`, `max_element` -> `<algorithm>`. `accumulate` -> `<numeric>`. `greater<T>()` -> `<functional>`. Functor = `struct` with `operator()`!',
        checkQuestion: 'Which header owns `accumulate`, why does `accumulate(v.begin(), v.end(), 0)` fail on sums above 2.14 billion, and why must you dereference `*max_element`?'
      }
    ],
    memoryHooks: [
      {
        question: 'Why does `std::sort(myList.begin(), myList.end())` fail to compile for `std::list<int>`?',
        answer: '`std::sort` requires Random-Access Iterators (`it + n`), which `vector`/`deque` have, whereas `list` only has Bidirectional Iterators. Use `myList.sort()` instead!'
      },
      {
        question: 'Which header does `accumulate()` live in, and why does `accumulate(v.begin(), v.end(), 0)` overflow on large numbers?',
        answer: 'It lives in `<numeric>` (not `<algorithm>`). Passing `0` (an `int`) forces `int` addition; pass `0LL` when summing big integers!'
      },
      {
        question: 'Why does `*max_element(v.begin(), v.end())` need the asterisk `*`?',
        answer: 'Because `max_element` returns an **iterator** pointing to the maximum item (or `end()` if empty), not the value directly.'
      },
      {
        question: 'What turns an ordinary C++ `struct` into an STL Functor, and what advantage does it have over a raw function pointer?',
        answer: 'Overloading `operator()` makes instances callable like functions (`obj(x)`), AND it can store private configuration state (like an offset or threshold) and be easily inlined by the compiler.'
      }
    ],
    predictBeforeRun: {
      prompt: 'Look carefully at `sort` with `greater<int>()`, `accumulate`, and `map::count` in this STL snippet. What does it print?',
      brokenCode: `#include <iostream>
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
}`,
      fixedCode: '// Use (m.find(5) != m.end()) instead of m[5] if you want m.size() to stay 1!',
      options: [
        '1 0 1 12',
        '7 0 2 12',
        '7 1 2 12',
        '7 0 1 12'
      ],
      correctIndex: 1,
      explanation:
        '`greater<int>()` sorts descending -> `v[0]` is `7`. Reading `m[5]` silently INSERTS key `5` with value `0`, so `hasFive` is `0`, `m.size()` becomes `2` (both `5` and `10`), and `accumulate` sums `7+4+1 = 12`!'
    },
    visualizerSteps: [
      {
        step: 1,
        line: 11,
        caption: 'After `sort(v.begin(), v.end(), greater<int>())`, `v` holds `[7, 4, 1]` contiguously on the Heap while `v.begin()` points to `7` and `v.end()` points one step past `1`.',
        codeExcerpt: 'sort(v.begin(), v.end(), greater<int>());',
        cells: [
          { id: 'v-buf', name: 'v heap buffer', type: 'int[3]', value: '[7, 4, 1]', address: '0xC00', region: 'heap', note: 'Sorted descending' },
          { id: 'v-beg', name: 'v.begin()', type: 'iterator', value: '0xC00 (*=7)', address: '0x110', region: 'stack', pointsTo: 'v-buf' },
          { id: 'v-end', name: 'v.end()', type: 'iterator', value: '0xC0C (PAST END)', address: '0x118', region: 'stack', note: 'Do NOT dereference!' }
        ]
      },
      {
        step: 2,
        line: 16,
        caption: 'Evaluating `m[5]` inserted `{5, 0}` into the `map` Red-Black Tree alongside `{10, 1}`, bumping `m.size()` from `1` to `2`!',
        codeExcerpt: 'bool hasFive = (m[5] > 0);',
        cells: [
          { id: 'v-m1', name: 'map node 1', type: 'pair<const int,int>', value: '{5 : 0}', address: '0xD20', region: 'heap', note: 'Created silently by m[5]!' },
          { id: 'v-m2', name: 'map node 2', type: 'pair<const int,int>', value: '{10 : 1}', address: '0xD00', region: 'heap' }
        ]
      }
    ],
    parsons: {
      prompt: 'Order the lines to square only even numbers in a `vector` using a Functor `IsEven`, `count_if`, `sort`, and `accumulate`.',
      lines: [
        'struct IsEven {',
        '    bool operator()(int x) const { return x % 2 == 0; }',
        '};',
        'int main() {',
        '    vector<int> v(4);',
        '    v[0] = 5; v[1] = 2; v[2] = 8; v[3] = 3;',
        '    sort(v.begin(), v.end());',
        '    int evens = count_if(v.begin(), v.end(), IsEven());',
        '    int total = accumulate(v.begin(), v.end(), 0);',
        '}'
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      hint: 'Define the `IsEven` functor struct first, then fill `v`, `sort`, run `count_if` with `IsEven()`, and sum with `accumulate`.'
    },
    challenge: {
      title: 'STL Analytics Engine: Vector, Map, Functor & Algorithms',
      prompt:
        'Use Classic C++ STL (`<vector>`, `<map>`, `<algorithm>`, `<numeric>`, `<functional>`) to analyze `n` integer scores:\n1. Read `n`, then read `n` integers into a `vector<int> v` and also count each integer\'s frequency in `map<int, int> freq`.\n2. Write a stateful Functor `struct AboveK` taking `int k` in its constructor with `bool operator()(int x) const { return x >= k; }`.\n3. Read threshold `k`.\n4. Compute:\n   - `sortedDesc`: copy `v`, sort descending with `greater<int>()`, print space-separated on Line 1.\n   - Line 2: `totalSum` (using `accumulate`), `maxVal` (using `*max_element`), and `passingCount` (using `count_if` with `AboveK(k)`), space-separated.\n   - Line 3: Print every distinct score and its count from `freq` in ascending key order as `key:count` separated by spaces.',
      starterFiles: {
        'main.cpp': `#include <iostream>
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
`
      },
      solutionCode: `#include <iostream>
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
`,
      testCases: [
        {
          id: 'tc-15-1',
          tier: 'basic',
          label: 'Descending sort, stats, and sorted frequency map',
          stdin: '6\n40 90 40 75 90 40\n75',
          expectedStdout: '90 90 75 40 40 40\n375 90 3\n40:3 75:1 90:2\n'
        },
        {
          id: 'tc-15-2',
          tier: 'edge',
          label: 'Single negative element',
          stdin: '1\n-5\n0',
          expectedStdout: '-5\n-5 -5 0\n-5:1\n'
        },
        {
          id: 'tc-15-3',
          tier: 'stress',
          label: 'All duplicates passing threshold',
          stdin: '4\n50 50 50 50\n50',
          expectedStdout: '50 50 50 50\n200 50 4\n50:4\n',
          isHidden: true
        }
      ],
      localSanitizerCommand: 'clang++ -Wall -Wextra -std=c++17 main.cpp -o app && ./app',
      bugTag: 'dangling-pointer'
    },
    auditAi: {
      title: 'Fix Classic STL Iterator & Algorithm Mistakes',
      context: 'Spot two fatal STL bugs in this code using `std::list`, `std::vector`, and `std::max_element`.',
      lines: [
        'list<int> lst;',
        'lst.push_back(3); lst.push_back(1);',
        'sort(lst.begin(), lst.end());',
        'vector<int> v;',
        'v.push_back(10); v.push_back(20);',
        'int m = max_element(v.begin(), v.end());',
        'cout << m << endl;'
      ],
      acceptedLines: [2, 5],
      explanation:
        'Line 3 fails to compile because `std::sort` needs random-access iterators, which `std::list` lacks—call `lst.sort();`. Line 6 fails because `max_element(...)` returns an iterator, NOT an `int`—write `int m = *max_element(v.begin(), v.end());`.',
      fixSnippet: `lst.sort();
int m = *max_element(v.begin(), v.end());`,
      bugTag: 'linker-syntax'
    },
    feynman: {
      question:
        'Explain the 4 pillars of STL (Containers, Iterators, Algorithms, Functors), why `std::sort` fails on `std::list`, and when to choose `vector` vs `deque` vs `set` vs `map`.',
      rubricKeywords: ['container', 'iterator', 'algorithm', 'functor'],
      sampleChecklist: [
        'Named all 4 components (Containers, Iterators, Algorithms, Functors) and how `[begin, end)` decouples algorithms from containers.',
        'Explained that `std::list` uses bidirectional iterators so `std::sort` fails—you must call `lst.sort()`.',
        'Contrasted `vector` (random access, back push), `deque` (front+back push), `set` (unique sorted keys), and `map` (sorted key-value dictionary).'
      ]
    },
    drawers: {
      oaPatterns: [
        'Classic STL trap: erasing inside a `vector`/`map` loop with `for (it = v.begin(); it != v.end(); ++it) v.erase(it);` causes UB because `erase` invalidates `it`—assign `it = v.erase(it);` instead!',
        '`stack::pop()`, `queue::pop()`, and `priority_queue::pop()` all return `void`—always read `.top()` or `.front()` BEFORE calling `.pop()`.'
      ],
      underTheHood: [
        'Iterators are zero-overhead abstractions: `vector<int>::iterator` optimizes straight down to raw pointer arithmetic in `-O2` assembly!',
        'Standard `set` and `map` nodes are heap-allocated Red-Black Tree nodes, guaranteeing $O(\\log n)$ worst-case lookup and preserving iterators across unrelated inserts.'
      ]
    }
  }
];
