import type { LessonData } from '../../types/curriculum';

export const OODP_TRACK3_LESSONS: LessonData[] = [
  {
    id: 'ch-09',
    chapterNumber: 9,
    trackId: 3,
    title: 'OOP Foundations, Copy Constructors, Static, Friend & UML Basics',
    subtitle: 'OODP Unit 1: Encapsulation, Rule of Three, Friend/Inline & Class/Use-Case Diagrams',
    mentalModel:
      'Think of a C++ class as a sealed bank vault with a teller window: `private` data is locked inside, `public` methods are the teller window, `static` is the bank-wide shared bulletin board, `friend` is an auditor with a special pass, and a copy constructor builds a brand-new twin vault instead of letting two owners share the same locker key.',
    keyTakeaways: [
      'OOP shifts from "functions sharing loose globals" (Procedural) to "objects bundling data + behavior" via Abstraction (what it does) and Encapsulation (hiding private state).',
      'Access specifiers: `private` (class + `friend` only, default in `class`), `protected` (class + `friend` + derived classes), `public` (anyone, default in `struct`).',
      '`static` data members are shared across ALL objects (1 copy total, defined once outside the class with `ClassName::var`); `static` methods have no `this` pointer.',
      'A `friend` function or class can read `private`/`protected` members without breaking encapsulation for everyone else; `inline` asks the compiler to paste small method bodies at call sites (skipped for loops, recursion, static vars, or switch/goto).',
      'Rule of Three: if your class allocates `new` memory, you must write a Destructor (`~Class`), a Copy Constructor (`Class(const Class& other)`), and Copy Assignment (`operator=`) so copies don\'t share & double-free the same heap buffer.',
      'UML Use Case Diagrams show Actors + Use Cases (`<<include>>` mandatory sub-step vs `<<extend>>` optional add-on); UML Class Diagrams show visibility (`+` public, `-` private, `#` protected), Aggregation (hollow diamond `◇`, weak "has-a" part survives), and Composition (filled diamond `◆`, strong "owns-a" part dies with whole).'
    ],
    conceptSteps: [
      {
        title: 'Procedural vs OOP, Access Specifiers & Manipulators',
        analogy:
          'In Procedural C, global variables sit on an open kitchen table where any function can spill coffee on them. In C++ OOP, every `class` is a sealed lunchbox (`private` by default) with labeled openings (`public` getters/setters). Even `cout` is an object of `ostream`, and `setw`/`setprecision` are its dial buttons.',
        explanation:
          'Standard runnable C++ uses `<iostream>`, `<iomanip>`, `using namespace std;`, and `int main()` (even though older Turbo C++ slides showed `<iostream.h>` and `void main()`). Every object carries a hidden `this` pointer (`this->x`), `const` methods guarantee they will not modify members, and `void*` is a typeless raw address that must be cast before dereferencing.',
        snippet: `#include <iostream>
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
}`,
        symbolBreakdown: [
          { symbol: 'private: / public: / protected:', meaning: 'Controls who can touch members: class-only vs everyone vs class + subclasses.' },
          { symbol: 'this->', meaning: 'Hidden pointer inside non-static methods holding the address of the calling object.' },
          { symbol: 'const (after method)', meaning: 'Promises this method will not mutate the object, allowing calls on const objects.' },
          { symbol: 'setw / setprecision / setfill', meaning: 'Stream manipulators from <iomanip> that format field width, decimals, and padding.' }
        ],
        rememberHook:
          'struct defaults to PUBLIC (open shelf); class defaults to PRIVATE (locked safe). Manipulator setw(n) applies to the VERY NEXT printed value only!'
      },
      {
        title: 'Constructors, Copy Constructor (Deep Copy) & Destructor',
        analogy:
          'Suppose Student A owns a locker (`new int`). The compiler\'s default copy constructor makes a SHALLOW copy—it just photocopies Student A\'s locker KEY for Student B. When Student A graduates (`~Student()` deletes the locker), Student B\'s key unlocks an empty/freed spot (dangling pointer + double delete crash!). A DEEP copy constructor rents Student B a brand-new locker and copies the number inside.',
        explanation:
          'Three classic constructors exist: Default (`Box()`), Parameterized (`Box(int v)`), and Copy (`Box(const Box& other)`). Passing a copy constructor parameter by value (`Box(Box other)`) is illegal because passing by value tries to call the copy constructor recursively forever—you MUST pass by `const` reference (`const Box&`).',
        snippet: `class IntBox {
    int* ptr;
public:
    IntBox(int val) { ptr = new int(val); }          // Parameterized ctor
    IntBox(const IntBox& other) {                    // Deep Copy ctor
        ptr = new int(*other.ptr);                   // Fresh heap int!
    }
    ~IntBox() { delete ptr; }                        // Destructor (~)
    int get() const { return *ptr; }
    void set(int v) { *ptr = v; }
};`,
        symbolBreakdown: [
          { symbol: 'ClassName(const ClassName& other)', meaning: 'Copy constructor signature; MUST take const reference to avoid infinite recursion.' },
          { symbol: 'new / delete', meaning: 'Allocates and frees heap memory (unlike C malloc/free, new calls constructors and delete calls destructors).' },
          { symbol: '~ClassName()', meaning: 'Destructor; runs automatically in reverse creation order when an object leaves scope.' }
        ],
        rememberHook:
          'Shallow Copy = two pointers sharing ONE heap house. Deep Copy = buying a SECOND house and copying the furniture inside.'
      },
      {
        title: 'static Members, friend Functions & inline Functions',
        analogy:
          '`static` data is like a whiteboard on the office wall—there is only ONE board shared by all 50 employees (`objects`), and you can read it using `Office::count` even before hiring anyone. `friend` is a VIP badge handed to an outside function or class by the class itself so it can inspect `private` files. `inline` is macro-like speed without macro bugs: pasting a 1-line function directly at the call site.',
        explanation:
          'Remember exam rules for `friend`: friendship is NOT mutual (if A says `friend class B`, B can read A, not vice versa) and NOT inherited by subclasses. Remember rules for `inline`: functions defined inside a class body are implicitly `inline`, and the compiler refuses to inline functions with loops (`for`/`while`), `static` variables, recursion, `switch`, or `goto`.',
        snippet: `class Box {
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
}`,
        symbolBreakdown: [
          { symbol: 'static int totalBoxes;', meaning: 'Shared class variable stored once in static memory, independent of object count.' },
          { symbol: 'Box::totalBoxes = 0;', meaning: 'Scope resolution :: allocates the one-and-only definition outside the class.' },
          { symbol: 'friend void fn(...);', meaning: 'Grants an external function access to private/protected members; not symmetric or inherited.' },
          { symbol: 'inline', meaning: 'Suggests replacing call overhead with body expansion; ignored if recursive or containing loops.' }
        ],
        rememberHook:
          'STATIC has NO "this" pointer. FRIEND is declared INSIDE the grantor, never inherited, never two-way unless both declare it.'
      },
      {
        title: 'UML Use Case & Class Diagrams (Include/Extend & Aggregation/Composition)',
        analogy:
          'Before pouring concrete, architects draw blueprints. A UML Use Case Diagram draws stick-figure Actors talking to oval features: `<<include>>` means "Login ALWAYS happens during Checkout", while `<<extend>>` means "Apply Coupon SOMETIMES happens if the user asks". A UML Class Diagram draws boxes (`Name / Attributes / Methods`) connected by diamonds: Hollow Diamond `◇` (Aggregation) is a Team and Players (if Team disbands, Players live on); Filled Diamond `◆` (Composition) is a House and Rooms (demolish House, Rooms vanish too).',
        explanation:
          'Know these exact UML symbols for exams: visibility prefixes `+` (`public`), `-` (`private`), `#` (`protected`), `~` (`package`), `/attr` (derived attribute), underlined member (`static`). Arrow direction trap in Use Case: `Base --<<include>>--> Sub`, whereas `Extension --<<extend>>--> Base` (notice `<<extend>>` points BACK to the base use case!). Multiplicity notation: `1` (exact), `0..1` (optional), `1..*` (one or more), `0..*` (zero or more).',
        snippet: `// C++ mirror of Composition vs Aggregation
class Room { public: int sqFt; };
class Player { public: int jersey; };

class House {                   // COMPOSITION (Filled Diamond): Room dies with House
    Room bedroom;               // Owned directly by value (same lifetime)
};

class Team {                    // AGGREGATION (Hollow Diamond): Player outlives Team
    Player* captain;            // Borrowed pointer (created/destroyed elsewhere)
public:
    Team(Player* p) : captain(p) {}
};`,
        symbolBreakdown: [
          { symbol: '+ / - / #', meaning: 'UML Class Diagram visibility: + public, - private, # protected.' },
          { symbol: '<<include>> vs <<extend>>', meaning: 'Include = mandatory helper (arrow Base->Sub); Extend = optional add-on (arrow Ext->Base).' },
          { symbol: 'Hollow ◇ vs Filled ◆', meaning: 'Aggregation (◇ = weak has-a, independent life) vs Composition (◆ = strong owns-a, shared death).' },
          { symbol: '1, 0..1, 1..*, 0..*', meaning: 'Multiplicity rules telling how many instances link at each end of an association.' }
        ],
        rememberHook:
          'Composition = Filled Heart/Diamond ◆ ("C" = Crushed together when deleted). Aggregation = Hollow ◇ ("A" = Apart/Alive independently).'
      }
    ],
    memoryHooks: [
      {
        question: 'In `Base <--<<extend>>-- Bonus`, why does the dashed arrow point FROM Bonus TO Base?',
        answer: 'Because `Base` works fine without knowing `Bonus` exists; `Bonus` hooks onto an Extension Point inside `Base`, whereas `Base --<<include>>--> Auth` actively depends on `Auth` every time.'
      },
      {
        question: 'What happens if you declare a copy constructor as `Box(Box other)` without `&`?',
        answer: 'Compile error! Passing `other` by value requires calling the copy constructor to make `other`, causing infinite recursion.'
      },
      {
        question: 'Which functions will the compiler REFUSE to `inline` even if marked `inline`?',
        answer: 'Functions containing loops (`for`/`while`), `static` local variables, recursion, `switch`, or `goto`.'
      },
      {
        question: 'Where must a `static` data member of a class be defined/initialized?',
        answer: 'Outside the class using scope resolution (`int MyClass::count = 0;`)—unless it is `const` integral—so linker sees exactly one storage slot.'
      }
    ],
    predictBeforeRun: {
      prompt: 'Look at `Shallow` copying `a` into `b` without a custom copy constructor, then calling `b.set(99)`: what does `a.get()` print?',
      brokenCode: `#include <iostream>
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
}`,
      fixedCode: `#include <iostream>
using namespace std;

class Deep {
    int* p;
public:
    Deep(int v) { p = new int(v); }
    Deep(const Deep& other) { p = new int(*other.p); }
    ~Deep() { delete p; }
    void set(int v) { *p = v; }
    int get() const { return *p; }
};`,
      options: [
        '10 — because `a` and `b` are two separate objects',
        '99 — because the default copy constructor copied the pointer address, so both point to the same heap int',
        'Compile error — default copy constructors cannot copy pointers',
        '0 — because `b` resets `a` upon construction'
      ],
      correctIndex: 1,
      explanation:
        'The compiler-generated copy constructor performs a shallow (memberwise) copy: `b.p = a.p`. Changing `*b.p` to `99` mutates the single shared heap `int`, so `a.get()` prints `99` (and adding `~Shallow() { delete p; }` would double-free!).'
    },
    visualizerSteps: [
      {
        step: 1,
        line: 14,
        caption: '`Shallow a(10)` allocates one `int` on the Heap at `0x900` and stores `0x900` in `a.p`.',
        codeExcerpt: 'Shallow a(10);',
        cells: [
          { id: 'v-ap', name: 'a.p', type: 'int*', value: '0x900', address: '0x100', region: 'stack', pointsTo: 'v-heap1', note: 'Owner A' },
          { id: 'v-heap1', name: '*heap_A', type: 'int', value: '10', address: '0x900', region: 'heap', note: 'Allocated by a' }
        ]
      },
      {
        step: 2,
        line: 15,
        caption: 'Shallow `Shallow b = a` copies ONLY the pointer `0x900`—dangerous aliasing!',
        codeExcerpt: 'Shallow b = a;',
        cells: [
          { id: 'v-ap', name: 'a.p', type: 'int*', value: '0x900', address: '0x100', region: 'stack', pointsTo: 'v-heap1' },
          { id: 'v-bp', name: 'b.p', type: 'int*', value: '0x900', address: '0x108', region: 'stack', pointsTo: 'v-heap1', note: 'SAME address!' },
          { id: 'v-heap1', name: '*heap_shared', type: 'int', value: '10', address: '0x900', region: 'heap', note: 'Shared by a and b' }
        ],
        abiNote: 'Adding a destructor here causes Double Free when both a and b call delete 0x900.'
      },
      {
        step: 3,
        line: 7,
        caption: 'With Deep Copy `Deep(const Deep& other)`, `b.p` gets a brand-new Heap block `0x940` initialized to `10`.',
        codeExcerpt: 'Deep(const Deep& other) { p = new int(*other.p); }',
        cells: [
          { id: 'v-ap', name: 'a.p', type: 'int*', value: '0x900', address: '0x100', region: 'stack', pointsTo: 'v-heap1' },
          { id: 'v-bp', name: 'b.p', type: 'int*', value: '0x940', address: '0x108', region: 'stack', pointsTo: 'v-heap2', note: 'Independent heap block' },
          { id: 'v-heap1', name: '*heap_A', type: 'int', value: '10', address: '0x900', region: 'heap' },
          { id: 'v-heap2', name: '*heap_B', type: 'int', value: '10', address: '0x940', region: 'heap', note: 'Safe to modify & delete' }
        ]
      }
    ],
    parsons: {
      prompt: 'Order the lines to define a safe `Counter` class with a shared `static` count, a `friend` inspector, and an out-of-class static definition.',
      lines: [
        'class Widget {',
        '    int id;',
        '    static int total;',
        'public:',
        '    Widget(int i) : id(i) { total++; }',
        '    static int getTotal() { return total; }',
        '    friend void inspect(const Widget& w);',
        '};',
        'int Widget::total = 0;'
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8],
      hint: 'Inside `class Widget`, declare `static int total;` under private, add constructor/static getter/`friend` under `public:`, close with `};`, then define `int Widget::total = 0;` outside.'
    },
    challenge: {
      title: 'Deep-Copy Buffer & Shared Instance Counter',
      prompt:
        'Implement a `Buffer` class in Classic C++:\n- Private members: `int* data; int size;` and `static int liveCount;`\n- Parameterized constructor `Buffer(int n, int fill)`: allocates `new int[n]`, fills with `fill`, increments `liveCount`.\n- Deep Copy constructor `Buffer(const Buffer& other)`: allocates a fresh `new int[other.size]`, copies every element, increments `liveCount`.\n- Destructor `~Buffer()`: `delete[] data;` and decrements `liveCount`.\n- Method `void setAt(int idx, int val)` and `int getAt(int idx) const`, plus `static int active() { return liveCount; }`.\n- Friend function `int sumBuffer(const Buffer& b)` returning the sum of elements.\n\nIn `main()`, read `n`, `fill`, `idx`, `newVal`. Create `Buffer a(n, fill)`, copy `Buffer b = a` inside an inner `{ ... }` block, call `b.setAt(idx, newVal)`, print `b.getAt(idx)` `a.getAt(idx)` `sumBuffer(b)` `Buffer::active()` while inside the block, then after `b` goes out of scope print `Buffer::active()` again.',
      starterFiles: {
        'main.cpp': `#include <iostream>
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
`
      },
      solutionCode: `#include <iostream>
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
`,
      testCases: [
        {
          id: 'tc-9-1',
          tier: 'basic',
          label: 'Deep copy isolates a and updates liveCount',
          stdin: '4 10 2 99',
          expectedStdout: '99 10 129 2\n1\n'
        },
        {
          id: 'tc-9-2',
          tier: 'edge',
          label: 'Single element overwrite',
          stdin: '1 5 0 -3',
          expectedStdout: '-3 5 -3 2\n1\n'
        },
        {
          id: 'tc-9-3',
          tier: 'stress',
          label: 'Larger array deep copy check',
          stdin: '6 100 5 250',
          expectedStdout: '250 100 750 2\n1\n',
          isHidden: true
        }
      ],
      localSanitizerCommand: 'clang++ -Wall -Wextra -std=c++17 -fsanitize=address main.cpp -o app && ./app',
      bugTag: 'object-lifetime'
    },
    auditAi: {
      title: 'Spot Two Classic Copy & Static Bugs',
      context: 'An AI generated this `Ticket` class with a shallow pointer bug and an invalid `static` member definition.',
      lines: [
        'class Ticket {',
        '    int* seat;',
        '    static int issued = 0;',
        'public:',
        '    Ticket(int s) { seat = new int(s); issued++; }',
        '    Ticket(Ticket other) { seat = other.seat; issued++; }',
        '    ~Ticket() { delete seat; }',
        '};'
      ],
      acceptedLines: [2, 5],
      explanation:
        'Line 3 fails to compile because a non-const `static` data member cannot be initialized inside the class (it needs `int Ticket::issued = 0;` outside). Line 6 has two fatal bugs: taking `Ticket other` by value causes infinite copy recursion, and `seat = other.seat` shallow-copies the pointer causing double-free in `~Ticket()`.',
      fixSnippet: `static int issued;
// ... inside class:
Ticket(const Ticket& other) { seat = new int(*other.seat); issued++; }
// ... outside class:
int Ticket::issued = 0;`,
      bugTag: 'object-lifetime'
    },
    feynman: {
      question:
        'In 3–4 plain sentences, explain the difference between a Shallow Copy and a Deep Copy, and contrast UML Aggregation (`◇`) vs Composition (`◆`).',
      rubricKeywords: ['pointer', 'heap', 'copy constructor', 'lifetime'],
      sampleChecklist: [
        'Explained that shallow copy copies pointer addresses so two objects share & double-free the same heap memory.',
        'Explained that deep copy allocates independent memory and copies the underlying data.',
        'Contrasted Aggregation (hollow diamond: child outlives parent) vs Composition (filled diamond: child dies with parent).'
      ]
    },
    drawers: {
      oaPatterns: [
        'SRM OODP Unit 1 classic coding questions: Deep Copy Constructor + Rule of Three, `static` object counter, and `friend` function swapping or summing private members of two classes.',
        'Manipulator quiz favorite: `setw(n)` only formats the very next insertion, whereas `setprecision(n)` and `setfill(c)` stay sticky until changed.'
      ],
      underTheHood: [
        'Under the hood, `obj.method(x)` compiles to `Class_method(&obj, x)`—the hidden first parameter IS `this`! That is why `static` methods, which receive no `&obj`, have no `this` pointer.',
        'Every `static` data member lives once in the `.bss`/`.data` global segment, not inside `sizeof(Object)`.'
      ]
    }
  },
  {
    id: 'ch-10',
    chapterNumber: 10,
    trackId: 3,
    title: 'Function/Operator Overloading & UML Interaction Diagrams',
    subtitle: 'OODP Unit 2: Compile-Time Polymorphism, Unary/Binary Operators, Friend Rules & Sequence/Collaboration UML',
    mentalModel:
      'Compile-time polymorphism means ONE name, MANY forms picked by the compiler BEFORE the program ever runs: overloaded functions choose by parameter list, overloaded operators let `+` or `-` work on your own classes like `Complex` or `Matrix`, and UML Sequence/Collaboration Diagrams trace which object sends which message and in what order.',
    keyTakeaways: [
      'Function Overloading lets multiple functions share one name if they differ in number OR types of parameters—differing ONLY in return type causes a compile error!',
      'Overload ambiguity trap: `void f(int x)` vs `void f(int x, int y = 0)` (or `A()` + `A(int x = 0)`) looks valid to write, then fails to compile when called as `f(5)` or `A obj;` because BOTH overloads match.',
      'Operator Overloading syntax: `ReturnType operator@(params)`. Unary member takes `0` args (`c.operator-()`), binary member takes `1` arg (`a.operator+(b)` where `this` is left operand). As a `friend`, unary takes `1` arg and binary takes `2` args.',
      'NEVER overloadable in C++ (5 sacred operators): `::` (scope), `.` (member), `.*` (member pointer), `?:` (ternary), `sizeof` (plus `typeid`). Member-ONLY (cannot be `friend`): `=`, `()`, `[]`, `->`. Precedence and arity NEVER change.',
      'UML Sequence Diagrams show time flowing top-to-bottom along dashed Lifelines (`x : ClassA`) with solid synchronous arrows, open/lined async arrows, dashed reply arrows, `<<create>>`, and `X` destruction. Collaboration (Communication) Diagrams show the same messages numbered (`1:`, `1.1:`) around structural links.'
    ],
    conceptSteps: [
      {
        title: 'Function & Constructor Overloading (Plus Default Argument Trap)',
        analogy:
          'Think of a restaurant host hearing `"Table for 2"` vs `"Table for 2, VIP"`: same verb (`book`), different arguments (`int` vs `int, string`). The host knows immediately which form you mean. Return type is like the color of the receipt printed afterward—the host cannot tell which function to run just from what receipt you want back!',
        explanation:
          'When resolving an overloaded call, the compiler picks: (1) Exact match, (2) Promotion (`char`/`short`->`int`, `float`->`double`), (3) Standard conversion (`int`->`double`). Two common exam traps: differing ONLY by return type fails immediately, and mixing `A()` with `A(int x = 0)` causes ambiguity when creating `A obj;`.',
        snippet: `class Area {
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
};`,
        symbolBreakdown: [
          { symbol: 'calc(int) vs calc(double)', meaning: 'Valid overload: same name, distinct parameter types.' },
          { symbol: 'Exact > Promotion > Conversion', meaning: 'C++ overload resolution ladder (e.g. char promotes to int before converting to double).' },
          { symbol: 'A() + A(int = 0)', meaning: 'Ambiguous constructor pair: calling A obj; matches both 0-arg and defaulted 1-arg!' }
        ],
        rememberHook:
          'Signature = Name + Parameter List ONLY. Return type NEVER disambiguates overloads!'
      },
      {
        title: 'Unary & Binary Operator Overloading (Member vs Friend)',
        analogy:
          '`a + b` looks like math, but for a custom `Complex` class the compiler literally translates it into a function call: `a.operator+(b)` (if member) or `operator+(a, b)` (if `friend`). Why do we need `friend` at all? Because `5 + obj` has `5` (an `int`, not a class!) on the left, so `5.operator+(obj)` cannot exist!',
        explanation:
          'Prefix vs Postfix increment (`++c` vs `c++`) uses a dummy `int` parameter to tell them apart: `Complex operator++()` is prefix, while `Complex operator++(int)` is postfix (the dummy `int` receives `0` and is unused). Keep `const` on operands you don\'t mutate so expressions like `(a + b) + c` work on temporaries.',
        snippet: `class Complex {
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
}`,
        symbolBreakdown: [
          { symbol: 'operator@()', meaning: 'Unary member operator (0 args: *this is the single operand, e.g., -obj).' },
          { symbol: 'operator@(rhs)', meaning: 'Binary member operator (1 arg: *this is LHS, rhs is RHS, e.g., a + b).' },
          { symbol: 'operator++(int)', meaning: 'Dummy int parameter marks POSTFIX obj++, returning the pre-increment snapshot.' },
          { symbol: 'friend operator*(int, obj)', meaning: 'Allows non-class LHS like 3 * obj because LHS does not need to be *this.' }
        ],
        rememberHook:
          'Member binary = 1 arg (`this` + `rhs`). Friend binary = 2 args (`lhs`, `rhs`). Postfix `++(int)` takes a dummy `int`!'
      },
      {
        title: 'Rules, Non-Overloadable & Member-Only Operators',
        analogy:
          'C++ gives you paint for almost every operator, EXCEPT 5 structural bolts of the language (`:: . .* ?: sizeof`)—if you could redefine `sizeof` or `.`, the compiler wouldn\'t even know how to read memory or call methods!',
        explanation:
          'Memorize these three exam rules: (1) Non-overloadable operators: `::` (scope), `.` (dot), `.*` (pointer-to-member), `?:` (ternary), `sizeof` (plus `typeid`). (2) Must be non-static MEMBER functions (cannot be `friend`): `=`, `()`, `[]`, `->`. (3) Precedence, associativity, and arity (unary stays unary, binary stays binary) can NEVER be altered.',
        snippet: `// 1) CANNOT overload:  ::   .   .*   ?:   sizeof
// 2) MUST be MEMBER (never friend):  =   ()   []   ->
// 3) Precedence is fixed: in a + b * c, '*' ALWAYS runs before '+'!

class SafeArr {
    int data[5];
public:
    SafeArr() { for (int i = 0; i < 5; i++) data[i] = 0; }
    int& operator[](int idx) { return data[idx]; } // Must be a member!
};`,
        symbolBreakdown: [
          { symbol: ':: . .* ?: sizeof', meaning: 'The 5 classic non-overloadable operators in C++.' },
          { symbol: '= () [] ->', meaning: 'The 4 operators that MUST be member functions (never friend/free functions).' }
        ],
        rememberHook:
          '5 Untouchables: ":: . .* ?: sizeof". 4 Member-Only: "= () [] ->" (Assignment, Call, Subscript, Arrow).'
      },
      {
        title: 'UML Sequence & Collaboration (Communication) Diagrams',
        analogy:
          'Sequence Diagrams are like a movie script printed vertically—actors stand in columns at the top and messages bounce left-to-right as time ticks DOWNWARD. Collaboration Diagrams are the exact same conversation drawn as a floor map—objects sit wherever they fit and each arrow wears a step number (`1:`, `1.1:`, `2:`) so you know who spoke when.',
        explanation:
          'Key Sequence Diagram elements from Unit 2: Lifeline (`objName : ClassName` over a dashed vertical line), Activation bar (tall thin rectangle while method executes), Synchronous Call (filled solid arrowhead—caller waits), Asynchronous Call (open lined arrowhead—caller keeps going), Return/Reply (dashed line + open arrow), Self-message (loops back to same lifeline), `<<create>>` (creates lifeline halfway down), `X` at bottom of lifeline (deletion), Found message (starts from filled circle—unknown sender) and Lost message (ends at filled circle—unhandled).',
        snippet: `// C++ trace matching Sequence: User --1:login()--> Auth --1.1:check()--> DB
// Sequence Diagram checklist:
//  - Top boxes: objectName : ClassName (underlined)
//  - Vertical dashed lifeline + thin activation rectangle
//  - Solid filled arrow ----->  : Synchronous call (waits for reply)
//  - Lined/open arrow  ------>  : Asynchronous signal (fire-and-forget)
//  - Dashed arrow      <- - - - : Reply / return value
//  - Lifeline ends with X       : Object destroyed (~Destructor)`,
        symbolBreakdown: [
          { symbol: 'Solid filled arrow ----->', meaning: 'Synchronous message: caller blocks on its activation bar until reply returns.' },
          { symbol: 'Dashed arrow <- - - -', meaning: 'Return / Reply message handing control back to caller.' },
          { symbol: 'X on Lifeline', meaning: 'Object destruction (equivalent to delete / ~Destructor).' },
          { symbol: '1:, 1.1:, 2: labels', meaning: 'Sequence numbering used in Collaboration Diagrams where there is no vertical time axis.' }
        ],
        rememberHook:
          'Sequence = TIME vertical (who came first by height). Collaboration = LINKS + NUMBERS (`1:`, `1.1:`, `2:`). Both carry identical behavior!'
      }
    ],
    memoryHooks: [
      {
        question: 'Can you overload two functions that differ ONLY in return type (`int foo(int)` and `double foo(int)`)?',
        answer: 'No! Compile error. Overload resolution ignores return type because callers can ignore return values like `foo(5);`.'
      },
      {
        question: 'Which 5 operators can NEVER be overloaded in C++?',
        answer: 'Scope `::`, dot `.`, pointer-to-member `.*`, ternary `?:`, and `sizeof`.'
      },
      {
        question: 'Why must `operator[]`, `=`, `()`, and `->` be member functions instead of `friend` functions?',
        answer: 'Because C++ requires their left-hand operand to be an actual object of the class (`*this`), preventing strange conversions like `5 = obj`.'
      },
      {
        question: 'How does the compiler distinguish `++obj` (prefix) from `obj++` (postfix) when writing operator overloads?',
        answer: 'Prefix takes no extra parameter (`operator++()`), while postfix takes a dummy unused `int` (`operator++(int)`).'
      }
    ],
    predictBeforeRun: {
      prompt: 'What happens when this code tries to construct `Config cfg;`?',
      brokenCode: `#include <iostream>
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
}`,
      fixedCode: `class Config {
    int port;
public:
    Config(int p = 8080) { port = p; } // One ctor handles both Config a; and Config b(90);
    int get() const { return port; }
};`,
      options: [
        'Prints 80 (0-arg constructor always wins)',
        'Prints 8080 (default argument constructor always wins)',
        'Compile error: call to `Config::Config()` is ambiguous',
        'Runtime crash due to stack overflow'
      ],
      correctIndex: 2,
      explanation:
        'Both `Config()` and `Config(int p = 8080)` can be called with zero arguments! Declaring them together compiles until you write `Config cfg;`, at which point the compiler throws an ambiguity error.'
    },
    visualizerSteps: [
      {
        step: 1,
        line: 10,
        caption: 'Constructing `Complex a(3, 4)` and `Complex b(1, -2)` on the stack.',
        codeExcerpt: 'Complex a(3, 4), b(1, -2);',
        cells: [
          { id: 'v-a', name: 'a', type: 'Complex', value: '{re: 3, im: 4}', address: '0x200', region: 'stack' },
          { id: 'v-b', name: 'b', type: 'Complex', value: '{re: 1, im: -2}', address: '0x208', region: 'stack' }
        ]
      },
      {
        step: 2,
        line: 11,
        caption: '`a + b` dispatches to `a.operator+(b)`: `this` points to `a` (`0x200`) and `rhs` aliases `b` (`0x208`).',
        codeExcerpt: 'Complex sum = a + b; // calls a.operator+(b)',
        cells: [
          { id: 'v-this', name: 'this', type: 'const Complex*', value: '0x200', address: '0x1F0', region: 'stack', pointsTo: 'v-a' },
          { id: 'v-a', name: 'a', type: 'Complex', value: '{re: 3, im: 4}', address: '0x200', region: 'stack' },
          { id: 'v-b', name: 'b (rhs)', type: 'Complex', value: '{re: 1, im: -2}', address: '0x208', region: 'stack' },
          { id: 'v-sum', name: 'sum', type: 'Complex', value: '{re: 4, im: 2}', address: '0x210', region: 'stack', note: 'Returned by value' }
        ]
      },
      {
        step: 3,
        line: 12,
        caption: '`Complex prev = a++;` invokes `a.operator++(0)` returning the OLD copy `{3, 4}` while mutating `a` to `{4, 5}`.',
        codeExcerpt: 'Complex prev = a++;',
        cells: [
          { id: 'v-a', name: 'a (mutated)', type: 'Complex', value: '{re: 4, im: 5}', address: '0x200', region: 'stack' },
          { id: 'v-prev', name: 'prev (snapshot)', type: 'Complex', value: '{re: 3, im: 4}', address: '0x218', region: 'stack', note: 'Pre-increment copy' }
        ]
      }
    ],
    parsons: {
      prompt: 'Assemble a `Vector2` class with binary `+`, unary `-`, and scalar `friend` left-multiplication `k * v`.',
      lines: [
        'class Vector2 {',
        '    int x, y;',
        'public:',
        '    Vector2(int a = 0, int b = 0) : x(a), y(b) {}',
        '    Vector2 operator-() const { return Vector2(-x, -y); }',
        '    Vector2 operator+(const Vector2& r) const { return Vector2(x + r.x, y + r.y); }',
        '    friend Vector2 operator*(int k, const Vector2& v);',
        '};',
        'Vector2 operator*(int k, const Vector2& v) { return Vector2(k * v.x, k * v.y); }'
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8],
      hint: 'Inside `Vector2`, place constructor, unary `-`, binary `+`, and `friend` declaration for `k * v`, then define the friend function outside.'
    },
    challenge: {
      title: 'Complex Number Calculator with Unary, Binary & Friend Operators',
      prompt:
        'Implement a `Complex` class in Classic C++:\n- Members: `int re, im;` with `Complex(int r = 0, int i = 0)`.\n- Overload binary `+` (member): adds `re` and `im`.\n- Overload unary `-` (member): negates both `re` and `im`.\n- Overload binary `==` (member): returns `bool` (`re == rhs.re && im == rhs.im`).\n- Overload `friend Complex operator*(int k, const Complex& c)`: scales both parts by `k`.\n- Overload `friend ostream& operator<<(ostream& out, const Complex& c)`: prints `re+imi` if `im >= 0`, or `re-imi` (e.g., `3+4i` or `3-2i`).\n\nIn `main()`, read `r1 i1 r2 i2 k`. Compute `sum = a + b`, `neg = -a`, `scaled = k * b`, and print lines:\nLine 1: `sum`\nLine 2: `neg`\nLine 3: `scaled`\nLine 4: `1` if `a == b` else `0`.',
      starterFiles: {
        'main.cpp': `#include <iostream>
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
`
      },
      solutionCode: `#include <iostream>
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
`,
      testCases: [
        {
          id: 'tc-10-1',
          tier: 'basic',
          label: 'Positive and negative imaginary parts',
          stdin: '3 4 1 -6 2',
          expectedStdout: '4-2i\n-3-4i\n2-12i\n0\n'
        },
        {
          id: 'tc-10-2',
          tier: 'edge',
          label: 'Equal complex numbers and zero scale',
          stdin: '5 -2 5 -2 0',
          expectedStdout: '10-4i\n-5+2i\n0+0i\n1\n'
        },
        {
          id: 'tc-10-3',
          tier: 'stress',
          label: 'Zero vector & negative scalar',
          stdin: '0 0 -3 7 -4',
          expectedStdout: '-3+7i\n0+0i\n12-28i\n0\n',
          isHidden: true
        }
      ],
      localSanitizerCommand: 'clang++ -Wall -Wextra -std=c++17 main.cpp -o app && ./app',
      bugTag: 'linker-syntax'
    },
    auditAi: {
      title: 'Fix Invalid Overloads & Operator Mistakes',
      context: 'Inspect this `Meter` class written by a student trying to overload `+` and `[]`.',
      lines: [
        'class Meter {',
        '    int val[2];',
        'public:',
        '    Meter(int a = 0, int b = 0) { val[0] = a; val[1] = b; }',
        '    Meter operator+(const Meter& rhs) const { return Meter(val[0]+rhs.val[0], val[1]+rhs.val[1]); }',
        '    friend int& operator[](Meter& m, int idx);',
        '    bool operator::(int x) const { return val[0] == x; }',
        '};'
      ],
      acceptedLines: [5, 6],
      explanation:
        'Line 6 fails because `operator[]` is one of the 4 member-only operators (`=`, `()`, `[]`, `->`) and CANNOT be a `friend` function. Line 7 fails because `::` is one of the 5 non-overloadable operators in C++ (`::`, `.`, `.*`, `?:`, `sizeof`).',
      fixSnippet: `int& operator[](int idx) { return val[idx]; } // Member-only!
bool equalsFirst(int x) const { return val[0] == x; } // Cannot overload ::`,
      bugTag: 'linker-syntax'
    },
    feynman: {
      question:
        'Explain why `operator<<` (printing to `cout`) MUST be overloaded as a `friend` (free function) instead of a member of your `Complex` class, and list 3 operators that cannot be overloaded.',
      rubricKeywords: ['left', 'cout', 'friend', 'sizeof'],
      sampleChecklist: [
        'Explained that in `cout << c`, the left operand is `ostream` (cout), not `Complex`, so a `Complex` member cannot have `cout` as `*this`.',
        'Explained that making `operator<<(ostream&, const Complex&)` a `friend` accepts both operands while still reading private members.',
        'Named at least three non-overloadable operators (e.g., `::`, `.`, `.*`, `?:`, `sizeof`).'
      ]
    },
    drawers: {
      oaPatterns: [
        'MCQ classic: "Which operator returns an unused dummy `int`?" -> Postfix `++`/`--` (`operator++(int)`).',
        'UML exam question: Compare Sequence Diagram vs Collaboration Diagram (same information, isomorphic: Sequence emphasizes time-ordering via Y-axis, Collaboration emphasizes structural object links + message numbers).'
      ],
      underTheHood: [
        'Operator overloading adds zero runtime overhead—`a + b` compiles directly into a static call `Complex::operator+(a, b)` at compile time.',
        'Name mangling encodes parameter types (NOT return types) into linker symbol names like `_ZN7ComplexplERKS_`, which is why return-only overloads collide.'
      ]
    }
  },
  {
    id: 'ch-11',
    chapterNumber: 11,
    trackId: 3,
    title: 'Inheritance, Diamond Virtual Base & UML State/Activity Diagrams',
    subtitle: 'OODP Unit 3 Part 1: 5 Inheritance Types, 3x3 Visibility Matrix, Constructor Order & Behavioral UML',
    mentalModel:
      'Inheritance lets a `Derived` class reuse and extend a `Base` class ("IS-A" relationship). Think of a family heirloom: `public` inheritance keeps public things public, `private` inheritance locks everything inherited into the basement, `virtual` inheritance stops the Diamond Problem from putting two grandfathers inside one grandson, and constructors build from the foundation (`Base`) up while destructors tear down from the roof (`Derived`) down.',
    keyTakeaways: [
      'Five Inheritance forms: Single (`A->B`), Multilevel (`A->B->C`), Multiple (`A,B->C`), Hierarchical (`A->B,C`), Hybrid (combination—often forms a Diamond `A->B`, `A->C`, `B,C->D`).',
      '3x3 Visibility Matrix: `private` Base members are NEVER directly accessible in Derived. Under `public` inheritance: public->public, protected->protected. Under `protected`: public/protected->protected. Under `private`: public/protected->private.',
      'Constructor / Destructor Order: Base constructor runs FIRST, then Derived constructor (`Derived(int j) : Base(j) {}`). Destructors run in EXACT REVERSE (Derived first, Base last).',
      'Members NOT inherited: Constructors, Destructors, `operator=`, and `friend` declarations. Multiple inheritance ambiguity (`b.foo()` vs `c.foo()`) is fixed via scope resolution (`d.BaseA::foo()`).',
      'The Diamond Problem gives `D` two duplicate copies of `A` unless `B` and `C` inherit `class B : virtual public A`—making `A` a shared `virtual base class`.',
      'UML State Chart Diagrams model an OBJECT\'s lifecycle (`Initial -> State -> Transition [guard] / Action -> Final`, Composite/Concurrent superstates); UML Activity Diagrams model a WORKFLOW (`Decision <>`, `Fork/Join` thick bars, `Swimlanes` for responsibility).'
    ],
    conceptSteps: [
      {
        title: 'The 5 Inheritance Types & The 3x3 Visibility Matrix',
        analogy:
          'When inheriting a family house: `private` inheritance means "these inherited rooms are mine privately—nobody outside or even my future kids can walk in". `protected` inheritance means "only my direct/future descendants can use these rooms". `public` inheritance keeps the original doors open.',
        explanation:
          'Rule of thumb for the 3x3 Inheritance Matrix: the inheritance mode acts as a CEILING (`min(memberAccess, inheritanceMode)`). A `private` member of Base is ALWAYS hidden from Derived regardless of inheritance mode. Remember `class D : B` defaults to `private`, whereas `struct D : B` defaults to `public`!',
        snippet: `class Base {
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
};`,
        symbolBreakdown: [
          { symbol: ': public Base', meaning: 'True IS-A inheritance: Base public stays public, Base protected stays protected.' },
          { symbol: ': protected Base', meaning: 'Downgrades Base public members to protected inside Derived.' },
          { symbol: ': private Base', meaning: 'Default for class; locks all inherited Base members as private to Derived.' }
        ],
        rememberHook:
          'Inheritance specifier = Maximum Visibility Cap! private base members stay locked in Base forever.'
      },
      {
        title: 'Base-to-Derived Constructor Order & Non-Inherited Members',
        analogy:
          'You cannot hang curtains (`Derived`) before pouring the concrete foundation (`Base`)! So C++ ALWAYS builds `Base` first (passing args with an initializer list `: Base(x)`), then `Derived`. When demolishing the house (`}`), you strip the curtains (`~Derived`) before breaking the foundation (`~Base`).',
        explanation:
          'Four things are NEVER inherited automatically from Base: Constructors, Destructors, `operator=`, and `friend` grants. In Multiple Inheritance (`class Bat : public Mammal, public Winged`), Base constructors run left-to-right in the inheritance header order (`Mammal`, then `Winged`, then `Bat`).',
        snippet: `class Base {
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
};`,
        symbolBreakdown: [
          { symbol: 'Derived(x, y) : Base(x)', meaning: 'Member initializer list passes arguments up to the chosen Base constructor BEFORE Derived body runs.' },
          { symbol: 'obj.Base::show()', meaning: 'Qualified call picks a specific Base version when multiple parents share the same method name.' }
        ],
        rememberHook:
          'Construct Bottom-Up (Base -> Derived). Destroy Top-Down (~Derived -> ~Base). Initializer list `: Base(arg)` runs BEFORE Derived `{}`!'
      },
      {
        title: 'Hybrid Diamond Problem & Virtual Base Classes',
        analogy:
          'Imagine `Person` -> `Student` and `Person` -> `Worker`, and `TeachingAssistant` inherits from BOTH `Student` and `Worker`. Without `virtual`, `TeachingAssistant` literally ends up with TWO separate `Person::age` fields inside its memory—causing `ta.age` to crash compile with "request for member age is ambiguous"! Putting `virtual public Person` on both parents tells C++ to share ONE grandfather.',
        explanation:
          'In a `virtual` base inheritance hierarchy (`class Student : virtual public Person`, `class Worker : virtual public Person`), the most-derived class (`TeachingAssistant`) constructs the `virtual` base `Person` directly (`TeachingAssistant(int a) : Person(a), Student(a), Worker(a)`), and intermediate calls to `Person(a)` inside `Student`/`Worker` are skipped automatically so `Person` is built ONLY ONCE.',
        snippet: `class Person {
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
};`,
        symbolBreakdown: [
          { symbol: 'virtual public Person', meaning: 'Shares one single Person subobject across diamond branches instead of duplicating it.' },
          { symbol: 'TA(int i) : Person(i), ...', meaning: 'In virtual inheritance, the bottom class directly invokes the virtual base constructor once.' }
        ],
        rememberHook:
          'Diamond = 2 Grandfathers -> Ambiguous! Fix = `virtual public Base` on BOTH middle classes, constructed once by the bottom class.'
      },
      {
        title: 'UML State Chart vs Activity Diagrams',
        analogy:
          'A **State Chart Diagram** tracks ONE object\'s mood over time (an ATM: `Idle --[cardInserted]/readCard--> PINEntry --[valid]--> Menu`). An **Activity Diagram** tracks a TEAM\'s assembly line (`[Customer]` swipes card | `[Bank]` verifies PIN | `[Warehouse]` ships item), using thick black bars to Fork parallel work and Join them back together.',
        explanation:
          'Know these Unit 3 exam distinctions: State Charts start at a filled circle (`Initial`), end at a bullseye (`Final`), label arrows `Event [Guard] / Action`, and support Composite (nested) & Concurrent (dashed-split) superstates. Activity Diagrams flow through rounded action boxes, diamonds for `[guard]` decisions/merges, thick Fork/Join synchronization bars, hourglass time events, and vertical Swimlanes showing WHO owns each step.',
        snippet: `// UML Unit 3 Cheat Sheet (State Chart vs Activity):
// State Chart (focus: ONE object's states & events):
//   [*] ---> Idle --"insertCard [valid] / readChip"--> Active ---> (o)
//   - Self-transition: arrow loops back to same state
//   - Dashed divider inside superstate = Concurrent sub-states
//
// Activity Diagram (focus: process workflow & parallelism):
//   - Swimlanes (columns): e.g. | User | System | Payment |
//   - Fork bar: 1 arrow in -> 2+ parallel threads out
//   - Join bar: 2+ parallel threads in -> waits for ALL -> 1 out
//   - Diamond <> with [else] guards = Decision / Merge`,
        symbolBreakdown: [
          { symbol: 'Event [Guard] / Action', meaning: 'State transition label: trigger event, optional boolean condition, and side-effect action.' },
          { symbol: 'Thick Black Bar (Fork/Join)', meaning: 'Activity Diagram synchronization splitting sequential flow into concurrent flows and waiting to merge.' },
          { symbol: 'Swimlanes', meaning: 'Columns or rows in an Activity Diagram assigning actions to specific actors/components.' }
        ],
        rememberHook:
          'State Chart = ONE object changing modes (waiting on Events). Activity Diagram = Flow of steps (Fork/Join + Swimlanes).'
      }
    ],
    memoryHooks: [
      {
        question: 'If `class D : protected B` inherits from `class B`, what visibility do `B`\'s `public` members have inside `D`?',
        answer: 'They become `protected` inside `D` (accessible to `D` and `D`\'s children, hidden from `main()`).'
      },
      {
        question: 'In `class C : public A, public B`, in what order do constructors and destructors execute?',
        answer: 'Constructors run `A()` -> `B()` -> `C()`; destructors run in exact reverse: `~C()` -> `~B()` -> `~A()`.'
      },
      {
        question: 'Name the 4 things a Derived class does NOT inherit from Base.',
        answer: 'Constructors, Destructors, copy assignment operator (`operator=`), and `friend` declarations.'
      },
      {
        question: 'How does `virtual` inheritance solve the Diamond Problem?',
        answer: 'It ensures only ONE shared instance of the top grandparent `Base` exists inside the bottom `Derived` object, eliminating ambiguous member access.'
      }
    ],
    predictBeforeRun: {
      prompt: 'Trace the exact output of creating and destroying `Child c(5)`:',
      brokenCode: `#include <iostream>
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
}`,
      fixedCode: '// Code is valid! Base builds first, Derived destroys first.',
      options: [
        'C(5) P(10) ~C ~P',
        'P(10) C(5) ~P ~C',
        'P(10) C(5) ~C ~P',
        'C(5) P(5) ~P ~C'
      ],
      correctIndex: 2,
      explanation:
        '`Parent(5 * 2)` builds first -> `P(10) `, then `Child` body runs -> `C(5) `. At `return 0`, `c` unwinds in exact reverse: `~Child()` -> `~C `, then `~Parent()` -> `~P `.'
    },
    visualizerSteps: [
      {
        step: 1,
        line: 5,
        caption: 'Without `virtual` inheritance, `BadTA` physically stores TWO separate `Person` subobjects inside one `BadTA` block -> `ta.id` is AMBIGUOUS!',
        codeExcerpt: 'class BadTA : public Student, public Worker {};',
        cells: [
          { id: 'v-p1', name: 'BadTA::Student::Person::id', type: 'int', value: '101', address: '0x300', region: 'ub', note: 'Duplicate copy #1' },
          { id: 'v-p2', name: 'BadTA::Worker::Person::id', type: 'int', value: '202', address: '0x308', region: 'ub', note: 'Duplicate copy #2 -> Ambiguous!' }
        ]
      },
      {
        step: 2,
        line: 8,
        caption: 'With `virtual public Person`, `TA` stores ONE shared `Person` subobject plus `vbase` offset pointers in `Student` and `Worker`.',
        codeExcerpt: 'class Student : virtual public Person {};',
        cells: [
          { id: 'v-sv', name: 'Student.vptr->Person', type: 'offset', value: '+16B', address: '0x400', region: 'stack', pointsTo: 'v-shared' },
          { id: 'v-wv', name: 'Worker.vptr->Person', type: 'offset', value: '+8B', address: '0x408', region: 'stack', pointsTo: 'v-shared' },
          { id: 'v-shared', name: 'Person::id (SHARED)', type: 'int', value: '77', address: '0x410', region: 'stack', note: 'One unambiguous copy!' }
        ],
        abiNote: 'ta.id resolves cleanly to 0x410 whether accessed via Student*, Worker*, or TA*.'
      }
    ],
    parsons: {
      prompt: 'Order the lines to solve the Diamond Problem cleanly using `virtual` base inheritance.',
      lines: [
        'class Device {',
        'public:',
        '    int power;',
        '    Device(int p) : power(p) {}',
        '};',
        'class Scanner : virtual public Device { public: Scanner(int p) : Device(p) {} };',
        'class Printer : virtual public Device { public: Printer(int p) : Device(p) {} };',
        'class Copier : public Scanner, public Printer {',
        'public:',
        '    Copier(int p) : Device(p), Scanner(p), Printer(p) {}',
        '};'
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      hint: 'Define `Device` first, then `Scanner` and `Printer` with `: virtual public Device`, then `Copier` calling `: Device(p), Scanner(p), Printer(p)`.'
    },
    challenge: {
      title: 'Diamond Hybrid Account (`Savings` + `Checking` -> `SmartAccount`)',
      prompt:
        'Model a diamond bank hierarchy using `virtual` base inheritance:\n- `class Account`: `protected: int ownerId;` constructor `Account(int id) : ownerId(id) {}`, method `int getId() const { return ownerId; }`.\n- `class Savings : virtual public Account`: `protected: int saveBal;` constructor `Savings(int id, int s)`, method `void addSave(int x)`.\n- `class Checking : virtual public Account`: `protected: int checkBal;` constructor `Checking(int id, int c)`, method `void addCheck(int x)`.\n- `class SmartAccount : public Savings, public Checking`: constructor `SmartAccount(int id, int s, int c)` (initialize `Account(id)`, `Savings(id, s)`, `Checking(id, c)`), method `int totalBalance() const { return saveBal + checkBal; }`.\n\nIn `main()`, read `id s c addS addC`, construct `SmartAccount acc(id, s, c)`, call `acc.addSave(addS)` and `acc.addCheck(addC)`, and print `acc.getId() << " " << acc.totalBalance() << "\\n"`.',
      starterFiles: {
        'main.cpp': `#include <iostream>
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
`
      },
      solutionCode: `#include <iostream>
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
`,
      testCases: [
        {
          id: 'tc-11-1',
          tier: 'basic',
          label: 'Single shared ownerId + combined balance',
          stdin: '101 500 200 50 -30',
          expectedStdout: '101 720\n'
        },
        {
          id: 'tc-11-2',
          tier: 'edge',
          label: 'Zero initial balances',
          stdin: '7 0 0 100 250',
          expectedStdout: '7 350\n'
        },
        {
          id: 'tc-11-3',
          tier: 'stress',
          label: 'Negative adjustment',
          stdin: '999 1000 500 -400 -100',
          expectedStdout: '999 1000\n',
          isHidden: true
        }
      ],
      localSanitizerCommand: 'clang++ -Wall -Wextra -std=c++17 main.cpp -o app && ./app',
      bugTag: 'linker-syntax'
    },
    auditAi: {
      title: 'Fix Access Matrix & Diamond Ambiguity Bugs',
      context: 'An AI generated this inheritance snippet that fails to compile for two classic reasons.',
      lines: [
        'class Top { public: int val; };',
        'class Left : public Top {};',
        'class Right : public Top {};',
        'class Bottom : public Left, public Right {};',
        'class Secret : private Top {};',
        'int main() {',
        '    Bottom b; b.val = 10;',
        '    Secret s; return s.val;',
        '}'
      ],
      acceptedLines: [6, 7],
      explanation:
        'Line 7 (`b.val = 10;`) is ambiguous because `Left` and `Right` did not use `virtual public Top`, giving `Bottom` two `val` fields. Line 8 (`s.val`) fails because `Secret : private Top` downgraded `Top::val` to `private`, hiding it from `main()`.',
      fixSnippet: `class Left : virtual public Top {};
class Right : virtual public Top {};
class Secret : public Top {}; // Keep public if main() needs s.val`,
      bugTag: 'linker-syntax'
    },
    feynman: {
      question:
        'Explain in your own words what causes the Diamond Problem in Multiple Inheritance, how `virtual` fixes it, and how a UML State Chart differs from an Activity Diagram.',
      rubricKeywords: ['ambiguous', 'virtual', 'state', 'activity'],
      sampleChecklist: [
        'Explained that without `virtual`, the bottom class inherits two duplicate copies of the grandparent, making member access ambiguous.',
        'Explained that `virtual public Base` on both middle classes merges them into one shared grandparent subobject.',
        'Distinguished State Chart (tracks ONE object lifecycle across events/guards) from Activity Diagram (tracks workflow actions, swimlanes, and fork/join concurrency).'
      ]
    },
    drawers: {
      oaPatterns: [
        'Classic exam trace: Draw the constructor/destructor call sequence for `class C : public A, virtual public B`—remember `virtual` bases ALWAYS construct BEFORE non-virtual bases (`B` -> `A` -> `C`)!',
        'Visibility table MCQs love testing `protected` inheritance followed by `main()` trying to read an originally `public` Base member.'
      ],
      underTheHood: [
        'Non-virtual inheritance simply lays `Base` bytes right before `Derived` bytes in memory (`[Base][Derived]`).',
        'Virtual inheritance adds a hidden virtual-base offset pointer (`vbase` / vtable slot) so intermediate classes can locate the single shared `Base` at runtime regardless of where it ends up in `TA`.'
      ]
    }
  },
  {
    id: 'ch-12',
    chapterNumber: 12,
    trackId: 3,
    title: 'Virtual Functions, Runtime Polymorphism & Abstract Classes',
    subtitle: 'OODP Unit 3 Part 2: Early vs Late Binding, vtable/vptr, virtual ~Base(), Pure Virtual & Interfaces',
    mentalModel:
      'Without `virtual`, C++ looks at the LABEL on a pointer (`Base* p`) at compile time (Early Binding) and calls `Base::speak()` even if `p` actually holds a `Dog`. Putting `virtual` on the Base method puts a small dispatch table (`vptr -> vtable`) inside every object so C++ looks inside the REAL object at runtime (Late/Dynamic Binding) and lets `Dog` bark!',
    keyTakeaways: [
      'Early (Static) Binding happens at compile time (normal methods, overloading). Late (Dynamic) Binding happens at runtime via a `Base*` pointer or `Base&` reference to a `virtual` function.',
      'Why Polymorphism fails without `virtual` OR without a pointer/reference: calling via a `Base*` calls `Base::fn()` unless `fn()` is marked `virtual`; passing `Base obj` by value slices off Derived parts (Object Slicing!).',
      'Pure Virtual Function (`virtual double area() const = 0;`) makes a class **Abstract**: you CANNOT instantiate it directly (`Shape s;` fails), though you CAN create `Shape*` pointers/references and even write an optional out-of-class default body.',
      'Golden Rule of Polymorphic Inheritance: if a class has ANY `virtual` function, ALWAYS give it a `virtual ~Base() {}` destructor—otherwise `delete basePtr;` skips `~Derived()` and leaks memory!',
      'Crucial rules: `virtual` functions CANNOT be `static` (no `this` / `vptr`) and CANNOT be constructors (an object has no vtable until construction begins). `override` catches accidental signature mismatches at compile time.'
    ],
    conceptSteps: [
      {
        title: 'Early vs Late Binding & The `virtual` / `override` Mechanics',
        analogy:
          'Imagine putting a "Vehicle" sticker on a Ferrari. Without `virtual`, the valet only reads the sticker ("Vehicle") and drives it at 20 mph (Early Binding). With `virtual`, the valet looks under the hood (`vptr -> vtable`), discovers it is actually a Ferrari (`Dog`), and drives it as a Ferrari (Late Binding)!',
        explanation:
          'In Classic C++, mark the Base method `virtual`. Derived classes override it with the EXACT same signature (`virtual` is inherited automatically, and adding `override` asks the compiler to double-check your signature spelling so you don\'t accidentally overload instead of override).',
        snippet: `class Animal {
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
// delete p;          // Runs ~Dog() then ~Animal() cleanly!`,
        symbolBreakdown: [
          { symbol: 'virtual void speak()', meaning: 'Enables Late/Dynamic Binding through Base* pointers and Base& references.' },
          { symbol: 'override', meaning: 'Compile-time safety check verifying this method truly matches a virtual Base method.' },
          { symbol: 'virtual ~Animal() {}', meaning: 'Ensures delete basePtr; runs Derived destructor first instead of leaking Derived resources.' }
        ],
        rememberHook:
          'Pointer type controls NON-virtual calls (Early). Real object type controls VIRTUAL calls (Late). No Base*/Base& or no virtual = NO dynamic dispatch!'
      },
      {
        title: 'Pure Virtual Functions, Abstract Classes & Object Slicing',
        analogy:
          'Can you draw a generic "Shape" on paper without knowing whether it is a Circle or Square? No! `Shape` is an **Abstract Class** because `virtual double area() = 0;` says: "Every real subclass MUST define `area()` before you are allowed to instantiate it." An Abstract Class with ONLY pure virtual methods and no data acts as an **Interface**.',
        explanation:
          'Watch out for two common exam facts: (1) Even though an Abstract Class cannot be created directly (`Shape s;` errors), you CAN declare `Shape* ptr;` and store `new Circle()` in it, AND a pure virtual function CAN optionally have an out-of-class body (`void Shape::draw() { ... }`) called explicitly via `Shape::draw()`. (2) Never pass polymorphic objects by value (`void print(Shape s)`)—that slices off `Circle`!',
        snippet: `class Shape {                           // Abstract Base Class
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
// Shape* p = new Rect(3, 4);  // OK! Dynamic polymorphism via Base*`,
        symbolBreakdown: [
          { symbol: '= 0;', meaning: 'Pure specifier marking a method abstract; subclass MUST override or remain abstract itself.' },
          { symbol: 'Shape* / Shape&', meaning: 'Valid pointer/reference to an abstract base; avoids Object Slicing.' },
          { symbol: 'Virtual Destructor', meaning: 'Essential in every abstract interface so heap objects delete completely.' }
        ],
        rememberHook:
          'One `= 0` makes a class Abstract (cannot construct directly, pointers OK). Zero `= 0` overrides left = Concrete class!'
      },
      {
        title: 'Under the Hood: `vptr`, `vtable`, and Why No `virtual static` or `virtual Ctor`',
        analogy:
          'Every object of a polymorphic class carries one invisible secret pointer (`vptr`, 4 or 8 bytes) pointing to its class\'s shared dispatch menu (`vtable`). That explains BOTH exam rules effortlessly: (1) Why can\'t `static` be `virtual`? Because `static` has no object (`this`), so it has no `vptr` menu! (2) Why can\'t a Constructor be `virtual`? Because the constructor is what WRITES the `vptr` in the first place!',
        explanation:
          'Also note what happens if you call a `virtual` function INSIDE a constructor or destructor: while `Base()` is running, `Derived` hasn\'t been built yet, so `vptr` temporarily points to `Base`\'s vtable and calls `Base`\'s version, NOT `Derived`\'s!',
        snippet: `class Base {
public:
    // virtual static void f();   // ERROR: static has no 'this' or vptr!
    // virtual Base() {}          // ERROR: vptr is set UP by the ctor!
    virtual ~Base() {}            // OK & REQUIRED for safe delete p!
};`,
        symbolBreakdown: [
          { symbol: 'vptr', meaning: 'Hidden per-object pointer added whenever a class has at least 1 virtual method (increases sizeof).' },
          { symbol: 'vtable', meaning: 'Static array of function pointers generated once per class containing virtual methods.' }
        ],
        rememberHook:
          'No `virtual static` (no `this`). No `virtual ctor` (vptr not built yet). YES `virtual ~dtor` (destroy bottom-up safely!).'
      }
    ],
    memoryHooks: [
      {
        question: 'Why does `delete basePtr;` cause Undefined Behavior / memory leak if `~Base()` is NOT `virtual`?',
        answer: 'Without `virtual`, `delete basePtr` uses early binding on the `Base*` type and ONLY executes `~Base()`, skipping `~Derived()` completely!'
      },
      {
        question: 'Can an Abstract Class have a constructor and non-virtual concrete methods?',
        answer: 'Yes! Derived constructors call the abstract Base constructor to initialize Base fields, and concrete helper methods work normally.'
      },
      {
        question: 'What happens to `sizeof(Obj)` the moment you add a single `virtual` function to an otherwise empty class?',
        answer: 'Its size grows (typically from 1 byte to 4 or 8 bytes) because the object must store the hidden `vptr` pointing to its `vtable`.'
      },
      {
        question: 'Can a Pure Virtual function (`= 0`) ever have a body in C++?',
        answer: 'Yes, outside the class (`void Base::f() { ... }`), though the class STILL remains abstract and Derived classes must still override it (calling `Base::f()` explicitly if they want).'
      }
    ],
    predictBeforeRun: {
      prompt: 'Notice `greet()` is NON-virtual while `area()` IS `virtual`. What does `p->greet()` + `p->area()` print?',
      brokenCode: `#include <iostream>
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
}`,
      fixedCode: '// Mark greet() virtual in Shape if you want Square::greet() dynamically.',
      options: [
        'Square:25',
        'Shape:0',
        'Shape:25',
        'Compile error: cannot call Square methods through Shape*'
      ],
      correctIndex: 2,
      explanation:
        '`greet()` is NOT `virtual`, so `p->greet()` uses Early Binding on `Shape*` and prints `Shape:`. `area()` IS `virtual`, so `p->area()` follows `vptr` to `Square::vtable` and returns `25`!'
    },
    visualizerSteps: [
      {
        step: 1,
        line: 20,
        caption: '`Shape* p = new Square(5);` creates a `Square` on the Heap containing a hidden `vptr` pointing to `Square::vtable` and field `s = 5`.',
        codeExcerpt: 'Shape* p = new Square(5);',
        cells: [
          { id: 'v-p', name: 'p', type: 'Shape*', value: '0xA00', address: '0x120', region: 'stack', pointsTo: 'v-sq', note: 'Static type is Shape*' },
          { id: 'v-sq', name: 'Heap Square [vptr | s]', type: 'Square', value: '[->Square::vtable | s=5]', address: '0xA00', region: 'heap', pointsTo: 'v-vt' },
          { id: 'v-vt', name: 'Square::vtable', type: 'fn*[]', value: '[&Square::area, &Square::~Square]', address: '0x040', region: 'static', note: 'Shared by all Squares' }
        ]
      },
      {
        step: 2,
        line: 21,
        caption: '`p->greet()` has NO vtable slot -> compiler hardcodes `Shape::greet(p)` (`Shape:`). `p->area()` reads `p->vptr[0]` -> jumps to `Square::area` (`25`).',
        codeExcerpt: 'p->greet(); cout << p->area();',
        cells: [
          { id: 'v-call1', name: 'Early Bind: greet()', type: 'direct', value: 'Shape::greet()', address: '0x010', region: 'static', note: 'Ignores real type' },
          { id: 'v-call2', name: 'Late Bind: area()', type: 'vptr[0]', value: 'Square::area() -> 25', address: '0x040', region: 'static', note: 'Dynamic dispatch!' }
        ],
        abiNote: 'Because ~Shape() is virtual, delete p dispatches via vtable slot [1] -> runs ~Square() first, then ~Shape().'
      }
    ],
    parsons: {
      prompt: 'Order the lines to create an Abstract `Payroll` interface (`= 0` + `virtual ~Payroll`) and a concrete `Salaried` subclass.',
      lines: [
        'class Employee {',
        'public:',
        '    virtual int pay() const = 0;',
        '    virtual ~Employee() {}',
        '};',
        'class Salaried : public Employee {',
        '    int monthly;',
        'public:',
        '    Salaried(int m) : monthly(m) {}',
        '    int pay() const override { return monthly; }',
        '};'
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      hint: 'Define the abstract base `Employee` with `= 0` and `virtual ~Employee() {}`, then inherit `Salaried` and override `pay()`.'
    },
    challenge: {
      title: 'Polymorphic Shape Area Dispatcher (`Shape*` + Pure Virtual)',
      prompt:
        'Build an Abstract Base Class `Shape` with:\n- `virtual int area() const = 0;`\n- `virtual ~Shape() {}`\n\nDerive two concrete classes:\n1. `Rect(int w, int h)` -> `area()` returns `w * h`.\n2. `Tri(int b, int h)` -> `area()` returns `(b * h) / 2`.\n\nIn `main()`, read `n`, then `n` commands (`R w h` or `T b h`). Store each allocated `new Rect(...)` or `new Tri(...)` inside `Shape* shapes[50];` (base pointer array!). Sum all areas polymorphically (`total += shapes[i]->area()`), print each individual area separated by spaces on line 1 (or trailing newline), print `total` on line 2, and `delete shapes[i];` for every object cleanly.',
      starterFiles: {
        'main.cpp': `#include <iostream>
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
`
      },
      solutionCode: `#include <iostream>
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
`,
      testCases: [
        {
          id: 'tc-12-1',
          tier: 'basic',
          label: 'Mixed Rectangles and Triangles',
          stdin: '3\nR 4 5\nT 6 4\nR 3 3',
          expectedStdout: '20 12 9\n41\n'
        },
        {
          id: 'tc-12-2',
          tier: 'edge',
          label: 'Single shape',
          stdin: '1\nT 10 3',
          expectedStdout: '15\n15\n'
        },
        {
          id: 'tc-12-3',
          tier: 'stress',
          label: 'Multiple mixed shapes',
          stdin: '5\nR 10 10\nT 8 5\nR 2 7\nT 4 4\nR 1 9',
          expectedStdout: '100 20 14 8 9\n151\n',
          isHidden: true
        }
      ],
      localSanitizerCommand: 'clang++ -Wall -Wextra -std=c++17 -fsanitize=address main.cpp -o app && ./app',
      bugTag: 'memory-leak'
    },
    auditAi: {
      title: 'Catch Three Polymorphism Traps',
      context: 'Find the lines causing compile error, object slicing / leak, or missing override in this snippet.',
      lines: [
        'class Plugin {',
        'public:',
        '    virtual void run() = 0;',
        '    ~Plugin() {}',
        '};',
        'class Audio : public Plugin {',
        'public:',
        '    void run() override {}',
        '};',
        'void boot(Plugin p) { p.run(); }'
      ],
      acceptedLines: [3, 9],
      explanation:
        'Line 4 (`~Plugin() {}`) is NOT `virtual`, so deleting an `Audio` through a `Plugin*` leaks any resources `Audio` owns. Line 10 (`void boot(Plugin p)`) fails to compile AND tries to pass an Abstract class by value (Object Slicing!)—it MUST take `Plugin& p` or `Plugin* p`.',
      fixSnippet: `virtual ~Plugin() {}
void boot(Plugin& p) { p.run(); }`,
      bugTag: 'object-lifetime'
    },
    feynman: {
      question:
        'Explain how `vptr` and `vtable` achieve Late Binding when calling `basePtr->draw()`, why a virtual destructor is mandatory in polymorphic bases, and why `virtual` cannot decorate `static` methods or constructors.',
      rubricKeywords: ['vtable', 'vptr', 'destructor', 'constructor'],
      sampleChecklist: [
        'Explained `vptr` (per-object pointer) -> `vtable` (per-class function table) resolving the true dynamic type at runtime.',
        'Explained that without `virtual ~Base()`, `delete basePtr` only runs `~Base()` and skips `~Derived()`.',
        'Explained why `static` (no `this`/`vptr`) and constructors (`vptr` not initialized yet) cannot be `virtual`.'
      ]
    },
    drawers: {
      oaPatterns: [
        'Favorite exam question: "Can an abstract class be instantiated? Can we have a pointer/reference to it?" -> No object (`Shape s;`), YES pointer/reference (`Shape* p;`).',
        'If a Derived class does NOT override ALL pure virtual functions of its Base, the Derived class ALSO becomes abstract!'
      ],
      underTheHood: [
        'Every `virtual` call costs one pointer load (`obj->vptr`), one indexed table lookup (`vptr[slot]`), and an indirect call—tiny (~1–2 ns), so use `virtual` whenever runtime polymorphism is needed.',
        'Calling a virtual method inside a constructor calls the current class\'s version, NOT any subclass override, because the subclass hasn\'t been constructed yet!'
      ]
    }
  }
];
