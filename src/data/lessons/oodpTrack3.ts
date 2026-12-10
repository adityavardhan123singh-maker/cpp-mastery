import type { LessonData } from '../../types/curriculum';

export const OODP_TRACK3_LESSONS: LessonData[] = [
  {
    id: 'ch-09',
    chapterNumber: 9,
    trackId: 3,
    title: 'OOP Foundations, Copy Constructors, Static, Friend & UML Basics',
    subtitle: 'OOP Core: Encapsulation, Rule of Three, Friend/Inline & Class/Use-Case Diagrams',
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
        title: 'Procedural vs OOP, Access Specifiers & Stream Manipulators',
        subtopics: ['Procedural vs Object-Oriented Design', 'Abstraction vs Encapsulation', 'private / protected / public (class vs struct)', 'Hidden this-> Pointer & const Methods', 'void* Raw Pointers & <iomanip> Manipulators'],
        analogy:
          'In Procedural C, global variables sit on an open kitchen table where any function can spill coffee on them. In C++ OOP, every `class` is a sealed lunchbox (`private` by default) with labeled openings (`public` getters/setters). Even `cout` is an object of `ostream`, and `setw`/`setprecision` are its dial buttons.',
        explanation:
          'Procedural programming splits a program into loose functions operating on shared global data, so any bug can accidentally corrupt state anywhere. Object-Oriented Programming (**OOP**) bundles data and the methods that guard it into cohesive objects using **Abstraction** (exposing only *what* an object does) and **Encapsulation** (locking *how* data is stored inside). Inside a `class`, members default to `private` (accessible only to the class itself and `friend`s), whereas inside a `struct`, members default to `public` (open to everyone); `protected` sits in between, letting derived classes inspect inherited fields while still hiding them from outside callers. Standard runnable C++ uses `<iostream>`, `<iomanip>`, `using namespace std;`, and `int main()` instead of legacy Turbo C++ `<iostream.h>` and `void main()`. Every non-static member function secretly receives a hidden `this` pointer (`this->balance`) holding the caller object\'s memory address, marking a method `const` promises the compiler it will never mutate object fields (so `const` objects can call it safely), and a typeless `void*` pointer stores a raw memory address that must be explicitly cast (`static_cast<int*>(p)`) before dereferencing.',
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
        examples: [
          {
            label: 'Normal: Encapsulated Deposit & Formatted Output',
            code: `#include <iostream>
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
}`,
            expectedOutput: '70.00',
            whyItWorks: '`cash` is locked as `private`, so callers must go through `add()` (which rejects negative amounts) and read via `const` method `read()`, formatted to 2 decimal places by `fixed << setprecision(2)`.',
          },
          {
            label: 'Edge/Gotcha Trap: setw(n) Applies Only to the VERY NEXT Value',
            code: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    cout << setw(5) << setfill('*') << 7 << " " << 9 << "\\n";
    return 0;
}`,
            expectedOutput: '****7 9',
            whyItWorks: '`setfill(\'*\')` stays sticky across prints, but `setw(5)` resets immediately after formatting `7` — so `9` prints with width 1 instead of `****9`!',
          },
          {
            label: 'Practical Scenario: Resolving Name Shadowing with this-> and Casting void*',
            code: `#include <iostream>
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
}`,
            expectedOutput: '42',
            whyItWorks: 'Without `this->id = id`, writing `id = id` would only overwrite the local parameter; `this->id` writes into the object field in RAM, and `static_cast<Sensor*>(raw)->getId()` safely recovers the typed pointer from `void*`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'private: / public: / protected:', meaning: 'Controls who can touch members: class-only vs everyone vs class + subclasses.' },
          { symbol: 'this->', meaning: 'Hidden pointer inside non-static methods holding the address of the calling object.' },
          { symbol: 'const (after method)', meaning: 'Promises this method will not mutate the object, allowing calls on `const` objects.' },
          { symbol: 'setw / setprecision / setfill', meaning: 'Stream manipulators from `<iomanip>` that format field width, decimals, and padding.' }
        ],
        rememberHook:
          '`struct` defaults to PUBLIC (open shelf); `class` defaults to PRIVATE (locked safe). Manipulator `setw(n)` applies to the VERY NEXT printed value only!',
        checkQuestion: 'Why does `setw(5)` affect only the first printed value while `setfill` persists, and why can a `const` object call `getBalance() const` but not `deposit()`?'
      },
      {
        title: 'Constructors, Copy Constructor (Deep Copy) & Destructor',
        subtopics: ['Default & Parameterized Constructors', 'Copy Constructor (const Class&)', 'Shallow Copy vs Deep Copy Heap Bug', 'Rule of Three (~Destructor + Copy Ctor + operator=)', 'Reverse Destruction Order on Stack'],
        analogy:
          'Suppose Student A owns a locker (`new int`). The compiler\'s default copy constructor makes a SHALLOW copy—it just photocopies Student A\'s locker KEY for Student B. When Student A graduates (`~Student()` deletes the locker), Student B\'s key unlocks an empty/freed spot (dangling pointer + double delete crash!). A DEEP copy constructor rents Student B a brand-new locker and copies the number inside.',
        explanation:
          'Constructors initialize an object the instant its memory is created: a **Default Constructor** (`Box()`) takes zero required arguments, a **Parameterized Constructor** (`Box(int v)`) initializes from caller values, and a **Copy Constructor** (`Box(const Box& other)`) builds a new object as a clone of an existing one. Passing the parameter by value (`Box(Box other)`) is illegal because copying `other` to pass it in would try to call the copy constructor recursively forever—you MUST pass by `const` reference (`const Box&`). Whenever a class owns raw heap memory with `new`, the compiler-generated default copy only copies the pointer address (**Shallow Copy**), leaving two objects pointing to the same heap block so mutating one corrupts the other and `~Class()` double-frees it! Following the **Rule of Three** (writing a custom Destructor `~Class()`, Deep Copy Constructor, and Copy Assignment `operator=`) gives each object its own independent `new` allocation, and local stack objects run their destructors automatically in exact reverse creation order (`LIFO`).',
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
        examples: [
          {
            label: 'Normal: Deep Copy Keeps Original and Clone Independent',
            code: `#include <iostream>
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
}`,
            expectedOutput: '10 99',
            whyItWorks: '`b` allocated its own separate heap `int` via `new int(*o.p)`, so changing `*b.p` to `99` leaves `a` untouched at `10`, and both destructors `delete` separate addresses safely.',
          },
          {
            label: 'Edge/Gotcha Trap: Shallow Copy Aliasing Bug (Same Heap Address)',
            code: `#include <iostream>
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
}`,
            expectedOutput: '77 sameAddr=1',
            whyItWorks: 'Without a custom copy constructor, `b.p` receives the exact same memory address as `a.p` (`a.p == b.p` is `1`), so writing `*b.p = 77` silently overwrites `*a.p` and a destructor deleting both would cause undefined double-free behavior.',
          },
          {
            label: 'Practical Scenario: Stack Constructor & Reverse Destructor Order',
            code: `#include <iostream>
using namespace std;

struct Guard {
    int id;
    Guard(int i) : id(i) { cout << "Ctor " << id << "\\n"; }
    ~Guard() { cout << "Dtor " << id << "\\n"; }
};

int main() {
    Guard g1(1), g2(2);
    return 0;
}`,
            expectedOutput: 'Ctor 1\nCtor 2\nDtor 2\nDtor 1',
            whyItWorks: 'Stack frames unwind in Last-In-First-Out order: `g1` is constructed before `g2`, so at `}` `g2` must be destroyed before `g1` in case `g2` depended on `g1`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'ClassName(const ClassName& other)', meaning: 'Copy constructor signature; MUST take `const` reference to avoid infinite recursion.' },
          { symbol: 'new / delete', meaning: 'Allocates and frees heap memory (unlike C `malloc`/`free`, `new` calls constructors and `delete` calls destructors).' },
          { symbol: '~ClassName()', meaning: 'Destructor; runs automatically in reverse creation order when an object leaves scope.' }
        ],
        rememberHook:
          'Shallow Copy = two pointers sharing ONE heap house. Deep Copy = buying a SECOND house and copying the furniture inside.',
        checkQuestion: 'Why does `Box(Box other)` cause a compile error, and what happens if a class with `new` omits a deep copy constructor?'
      },
      {
        title: 'static Members, friend Functions & inline Functions',
        subtopics: ['static Data Members & Out-of-Class Definition', 'static Member Functions (No this Pointer)', 'friend Function & friend Class Rules', 'Asymmetric & Non-Inherited Friendship', 'inline Expansion & Compiler Refusal Cases'],
        analogy:
          '`static` data is like a whiteboard on the office wall—there is only ONE board shared by all 50 employees (`objects`), and you can read it using `Office::count` even before hiring anyone. `friend` is a VIP badge handed to an outside function or class by the class itself so it can inspect `private` files. `inline` is macro-like speed without macro bugs: pasting a 1-line function directly at the call site.',
        explanation:
          'A `static` data member belongs to the class itself rather than any individual object, so only ONE copy exists in static memory for the entire program; declaring `static int totalBoxes;` inside the class only announces it, and you MUST define it once outside with `int Box::totalBoxes = 0;` so the linker allocates storage. Because `static` member functions can be called via `Box::count()` without any object, they receive no `this` pointer and can touch only `static` members. A `friend` declaration lives inside the granting class and lets an external function or class read `private` and `protected` members without exposing them to the whole codebase—crucially, friendship is neither mutual (`friend class B` in `A` does not let `A` read `B`) nor inherited by subclasses. Marking a short function `inline` (or defining it directly inside the class body) asks the compiler to paste its instructions at each call site to eliminate call overhead while keeping type safety, though compilers ignore the hint when a function contains loops (`for`/`while`), recursion, `static` local variables, `switch`, or `goto`.',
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
        examples: [
          {
            label: 'Normal: Shared static Counter Across Multiple Objects',
            code: `#include <iostream>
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
}`,
            expectedOutput: '0 3',
            whyItWorks: '`Ticket::total()` works even when zero objects exist (`0`), and all three instances increment the single shared `Ticket::issued` counter in static memory to `3`.',
          },
          {
            label: 'Edge/Gotcha Trap: friend Bridge Reading Private Fields of Two Classes',
            code: `#include <iostream>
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
}`,
            expectedOutput: '100',
            whyItWorks: 'Because `combine` is a free function declared `friend` by both `VaultA` and `VaultB` (with a forward declaration of `VaultB`), it reads `private` `gold` from both classes cleanly.',
          },
          {
            label: 'Practical Scenario: inline Helper vs Implicit Class-Body inline',
            code: `#include <iostream>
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
}`,
            expectedOutput: '16 27',
            whyItWorks: 'Short one-line bodies without loops or recursion can be expanded directly at the call site by the compiler, avoiding stack-frame call overhead while checking types (unlike `#define`).',
          },
        ],
        symbolBreakdown: [
          { symbol: 'static int totalBoxes;', meaning: 'Shared class variable stored once in static memory, independent of object count.' },
          { symbol: 'Box::totalBoxes = 0;', meaning: 'Scope resolution `::` allocates the one-and-only definition outside the class.' },
          { symbol: 'friend void fn(...);', meaning: 'Grants an external function access to `private`/`protected` members; not symmetric or inherited.' },
          { symbol: 'inline', meaning: 'Suggests replacing call overhead with body expansion; ignored if recursive or containing loops.' }
        ],
        rememberHook:
          'STATIC has NO `this` pointer. FRIEND is declared INSIDE the grantor, never inherited, never two-way unless both declare it.',
        checkQuestion: 'Why can a `static` method NOT read an instance field like `width`, and why must `Box::totalBoxes = 0;` appear outside the class?'
      },
      {
        title: 'UML Use Case & Class Diagrams (`<<include>>`/`<<extend>>` & Aggregation/Composition)',
        subtopics: ['Use Case Actors & <<include>> vs <<extend>> Arrows', 'Class Box Visibility (+, -, #, ~, /attr, static)', 'Association & Multiplicity (1, 0..1, 1..*, 0..*)', 'Hollow Diamond Aggregation vs Filled Diamond Composition', 'Translating UML Ownership into C++ Members'],
        analogy:
          'Before pouring concrete, architects draw blueprints. A UML Use Case Diagram draws stick-figure Actors talking to oval features: `<<include>>` means "Login ALWAYS happens during Checkout", while `<<extend>>` means "Apply Coupon SOMETIMES happens if the user asks". A UML Class Diagram draws boxes (`Name / Attributes / Methods`) connected by diamonds: Hollow Diamond `◇` (Aggregation) is a Team and Players (if Team disbands, Players live on); Filled Diamond `◆` (Composition) is a House and Rooms (demolish House, Rooms vanish too).',
        explanation:
          'UML **Use Case Diagrams** model system features from a user\'s viewpoint: stick-figure Actors interact with oval Use Cases, where a dashed `<<include>>` arrow points FROM the Base use case TO the mandatory helper (`Checkout --<<include>>--> Auth`), whereas a dashed `<<extend>>` arrow points FROM the optional add-on BACK TO the Base use case (`Coupon --<<extend>>--> Checkout`) because the Base stays unaware of extensions. UML **Class Diagrams** show three-part boxes (Class Name, Attributes, Operations) annotated with `+` (`public`), `-` (`private`), `#` (`protected`), `~` (`package`), `/attr` (derived value), and underlined text (`static`). Multiplicity labels (`1`, `0..1`, `1..*`, `0..*`) specify how many linked instances exist at each end. Finally, lifetime ownership maps directly to C++ design: **Aggregation** (hollow diamond `◇` on the whole) holds borrowed pointers/references (`Player*`) so parts outlive the container, whereas **Composition** (filled diamond `◆` on the whole) owns parts directly by value (`Room bedroom;`) so destroying the whole automatically destroys every part.',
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
        examples: [
          {
            label: 'Normal: Composition (◆) Destroys Part Automatically with Whole',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Car destroyed\nEngine destroyed',
            whyItWorks: 'Because `Engine` is a value member inside `Car`, `~Car()` runs first and then C++ automatically destroys `eng`, enforcing Composition\'s shared-death lifecycle.',
          },
          {
            label: 'Edge/Gotcha Trap: Aggregation (◇) Lets Part Outlive the Container',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Team disbanded\nStar still active: 10\nPlayer 10 destroyed',
            whyItWorks: '`Team` holds a non-owning pointer `Player* cap` (hollow diamond Aggregation), so when `t` leaves the inner scope, `star` remains alive and usable.',
          },
          {
            label: 'Practical Scenario: Mapping UML +, -, # and /derived to C++ Class',
            code: `#include <iostream>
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
}`,
            expectedOutput: '118 orders=1',
            whyItWorks: 'Every UML Class Diagram symbol maps cleanly to C++: `-` is `private`, `#` is `protected`, `+` is `public`, underlined attributes are `static`, and `/derived` fields compute on demand.',
          },
        ],
        symbolBreakdown: [
          { symbol: '+ / - / #', meaning: 'UML Class Diagram visibility: `+` public, `-` private, `#` protected.' },
          { symbol: '`<<include>>` vs `<<extend>>`', meaning: 'Include = mandatory helper (arrow Base `->` Sub); Extend = optional add-on (arrow Ext `->` Base).' },
          { symbol: 'Hollow ◇ vs Filled ◆', meaning: 'Aggregation (`◇` = weak has-a, independent life) vs Composition (`◆` = strong owns-a, shared death).' },
          { symbol: '1, 0..1, 1..*, 0..*', meaning: 'Multiplicity rules telling how many instances link at each end of an association.' }
        ],
        rememberHook:
          'Composition = Filled Heart/Diamond `◆` ("C" = Crushed together when deleted). Aggregation = Hollow `◇` ("A" = Apart/Alive independently).',
        checkQuestion: 'Which way does the dashed arrow point in `<<extend>>` vs `<<include>>`, and how do you code Aggregation vs Composition in C++?'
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
        'OOP Classic Coding Questions: Deep Copy Constructor + Rule of Three, `static` object counter, and `friend` function swapping or summing private members of two classes.',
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
    subtitle: 'Compile-Time Polymorphism, Unary/Binary Operators, Friend Rules & Sequence/Collaboration UML',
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
        subtopics: ['Function Signature = Name + Param Types', 'Why Return Type Cannot Disambiguate', '3-Step Overload Resolution (Exact, Promotion, Conversion)', 'Constructor Overloading', 'Default Argument Ambiguity Trap'],
        analogy:
          'Think of a restaurant host hearing `"Table for 2"` vs `"Table for 2, VIP"`: same verb (`book`), different arguments (`int` vs `int, string`). The host knows immediately which form you mean. Return type is like the color of the receipt printed afterward—the host cannot tell which function to run just from what receipt you want back!',
        explanation:
          '**Function Overloading** lets multiple functions share the same name as long as their parameter lists differ in parameter count, parameter types, or parameter order. Notice that return type is NOT part of a function\'s overload signature because callers are allowed to ignore return values (`calc(5);`), so differing ONLY by return type fails to compile. When you call an overloaded function, the C++ compiler climbs a strict three-tier resolution ladder: first an **Exact Match** (including trivial `T` to `const T&`), next **Integral/Floating Promotion** (`char`/`short`/`bool` to `int`, `float` to `double`), and finally **Standard Conversion** (`int` to `double`). Watch out for the classic **Default Argument Ambiguity Trap**: pairing `void f(int x)` with `void f(int x, int y = 0)`—or pairing `SafeCtor()` with `SafeCtor(int v = 0)`—compiles cleanly until you write `f(5)` or `SafeCtor a;`, at which point BOTH overloads match equally and trigger an ambiguity error!',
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
        examples: [
          {
            label: 'Normal: Overloading calc() by Parameter Count and Type',
            code: `#include <iostream>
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
}`,
            expectedOutput: '25 24 12.56',
            whyItWorks: 'The compiler selects `calc(int)` for `5`, `calc(int, int)` for `(4, 6)`, and `calc(double)` for `2.0` at compile time (**Static Polymorphism**).',
          },
          {
            label: 'Edge/Gotcha Trap: char Promotes to int Before double Conversion',
            code: `#include <iostream>
using namespace std;

void inspect(int x) { cout << "int:" << x << "\\n"; }
void inspect(double x) { cout << "double:" << x << "\\n"; }

int main() {
    inspect('A');   // Integral promotion ('A' -> int 65) beats double conversion!
    inspect(3.5f);  // Floating promotion (float -> double) beats int conversion!
    return 0;
}`,
            expectedOutput: 'int:65\ndouble:3.5',
            whyItWorks: 'Under C++ overload resolution, Promotion (`char` `->` `int`, `float` `->` `double`) ranks strictly higher than Standard Conversion (`char` `->` `double`, `float` `->` `int`).',
          },
          {
            label: 'Practical Scenario: Avoiding Default-Arg Constructor Ambiguity',
            code: `#include <iostream>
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
}`,
            expectedOutput: '0 45',
            whyItWorks: 'Instead of writing BOTH `Timer()` and `Timer(int s = 0)` (which causes ambiguity on `Timer t0;`), one constructor with default `s = 0` cleanly supports both calls.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'calc(int) vs calc(double)', meaning: 'Valid overload: same name, distinct parameter types.' },
          { symbol: 'Exact > Promotion > Conversion', meaning: 'C++ overload resolution ladder (e.g. `char` promotes to `int` before converting to `double`).' },
          { symbol: 'A() + A(int = 0)', meaning: 'Ambiguous constructor pair: calling `A obj;` matches both 0-arg and defaulted 1-arg!' }
        ],
        rememberHook:
          'Signature = Name + Parameter List ONLY. Return type NEVER disambiguates overloads!',
        checkQuestion: 'Why does `void f(int)` plus `void f(int, int = 0)` compile as declarations yet fail when you call `f(5)`, and how does `char` resolve between `int` and `double` overloads?'
      },
      {
        title: 'Unary & Binary Operator Overloading (Member vs Friend)',
        subtopics: ['Member vs Friend Operand Count', 'Unary (-c) & Binary (a + b) Syntax', 'Prefix (++c) vs Postfix (c++ Dummy int)', 'Why 5 + obj Requires friend', 'const Correctness & Chained Temporaries'],
        analogy:
          '`a + b` looks like math, but for a custom `Complex` class the compiler literally translates it into a function call: `a.operator+(b)` (if member) or `operator+(a, b)` (if `friend`). Why do we need `friend` at all? Because `5 + obj` has `5` (an `int`, not a class!) on the left, so `5.operator+(obj)` cannot exist!',
        explanation:
          'Operator overloading gives built-in operators like `+`, `-`, `++`, or `<<` custom meaning on user-defined classes by writing functions named `operator@`. When overloaded as a **member function**, the calling object `*this` secretly acts as the left-hand operand: a unary member operator takes `0` explicit parameters (`c.operator-()`), while a binary member operator takes `1` parameter (`a.operator+(b)`). When overloaded as a **`friend` free function**, there is no hidden `this` pointer, so unary takes `1` parameter and binary takes `2` parameters—which is mandatory whenever the left operand is a primitive or external stream like `3 * obj` or `cout << obj`! To distinguish Prefix (`++c`) from Postfix (`c++`), C++ gives postfix a dummy unnamed `int` parameter (`operator++(int)`): prefix increments in place and returns `Complex&` (`*this`) so `++(++c)` chains cleanly, while postfix saves a copy `old`, increments `*this`, and returns the pre-increment `old` by value. Marking binary `operator+` as `const` and taking `const Complex& rhs` allows chaining like `(a + b) + c` on temporary values.',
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
        examples: [
          {
            label: 'Normal: Binary + and Friend Scalar Multiplication',
            code: `#include <iostream>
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
}`,
            expectedOutput: '(8,12)',
            whyItWorks: '`a + b` runs `a.operator+(b)` producing temporary `Vec2(4, 6)`, and `2 * (a + b)` calls `friend operator*(2, temp)` because `2` on the left is an `int`, not a `Vec2`.',
          },
          {
            label: 'Edge/Gotcha Trap: Prefix ++c vs Postfix c++ Return Values',
            code: `#include <iostream>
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
}`,
            expectedOutput: '5 7 7',
            whyItWorks: '`c++` invokes `operator++(int)` (returning the saved snapshot `5` before incrementing `c` to `6`), while `++c` invokes `operator++()` (incrementing `c` to `7` first, then returning `*this`).',
          },
          {
            label: 'Practical Scenario: Overloading Stream Insertion << as friend',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'P=[10, 20]',
            whyItWorks: '`cout` (`ostream&`) sits on the left of `<<`, so `operator<<` MUST be a non-member `friend` returning `ostream&` to support chaining `cout << "P=" << p << "\\n"`.',
          },
        ],
        symbolBreakdown: [
          { symbol: '`operator@()`', meaning: 'Unary member operator (`0` args: `*this` is the single operand, e.g., `-obj`).' },
          { symbol: '`operator@(rhs)`', meaning: 'Binary member operator (`1` arg: `*this` is LHS, `rhs` is RHS, e.g., `a + b`).' },
          { symbol: '`operator++(int)`', meaning: 'Dummy `int` parameter marks POSTFIX `obj++`, returning the pre-increment snapshot.' },
          { symbol: '`friend operator*(int, obj)`', meaning: 'Allows non-class LHS like `3 * obj` because LHS does not need to be `*this`.' }
        ],
        rememberHook:
          'Member binary = 1 arg (`this` + `rhs`). Friend binary = 2 args (`lhs`, `rhs`). Postfix `++(int)` takes a dummy `int`!',
        checkQuestion: 'Why must `operator<<(ostream&, const T&)` and `3 * obj` be `friend`/non-member functions rather than member functions of `T`?'
      },
      {
        title: 'Rules, Non-Overloadable & Member-Only Operators',
        subtopics: ['5 Non-Overloadable Operators (:: . .* ?: sizeof)', '4 Member-Only Operators (= () [] ->)', 'Fixed Precedence, Associativity & Arity', 'Cannot Invent New Operator Symbols', 'Safe Bounds-Checked operator[]'],
        analogy:
          'C++ gives you paint for almost every operator, EXCEPT 5 structural bolts of the language (`:: . .* ?: sizeof`)—if you could redefine `sizeof` or `.`, the compiler wouldn\'t even know how to read memory or call methods!',
        explanation:
          'Three structural rules govern every operator overload in C++. First, five classic operators are **never overloadable**: `::` (scope resolution), `.` (member dot access), `.*` (pointer-to-member), `?:` (ternary conditional), and `sizeof` (along with `typeid`), because the language itself relies on their fixed compile-time behavior. Second, four operators are **member-only** (must be non-static member functions and can NEVER be `friend` free functions): `=` (assignment), `()` (function call), `[]` (array subscript), and `->` (pointer arrow)—forcing them to be members guarantees their left-hand operand is always a real object of your class. Third, overloading can NEVER change an operator\'s built-in **precedence**, **associativity**, or **arity** (unary stays unary, binary stays binary, and `a + b * c` always runs `*` before `+`), nor can you invent brand-new symbols like `**` or `@`.',
        snippet: `// 1) CANNOT overload:  ::   .   .*   ?:   sizeof
// 2) MUST be MEMBER (never friend):  =   ()   []   ->
// 3) Precedence is fixed: in a + b * c, '*' ALWAYS runs before '+'!

class SafeArr {
    int data[5];
public:
    SafeArr() { for (int i = 0; i < 5; i++) data[i] = 0; }
    int& operator[](int idx) { return data[idx]; } // Must be a member!
};`,
        examples: [
          {
            label: 'Normal: Member-Only operator[] Returning int& for Read and Write',
            code: `#include <iostream>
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
}`,
            expectedOutput: '55 0',
            whyItWorks: 'Returning a reference `int&` lets `a[2] = 55` modify `data[2]` directly, while clamping out-of-range `99` safely reads `data[0]`.',
          },
          {
            label: 'Edge/Gotcha Trap: Precedence Never Changes Even for Overloaded Operators',
            code: `#include <iostream>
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
}`,
            expectedOutput: '14',
            whyItWorks: 'Overloading `*` and `+` swaps in custom functions, yet C++ keeps standard precedence (`*` binds tighter than `+`), so `b * c` runs first.',
          },
          {
            label: 'Practical Scenario: Member-Only Functor operator() & Smart Arrow ->',
            code: `#include <iostream>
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
}`,
            expectedOutput: '200 204',
            whyItWorks: '`w->code` expands to `(w.operator->())->code` (`200`), and `w(4)` invokes `operator()(4)` (`204`); both `->` and `()` are strictly member-only operators.',
          },
        ],
        symbolBreakdown: [
          { symbol: '`:: . .* ?: sizeof`', meaning: 'The 5 classic non-overloadable operators in C++.' },
          { symbol: '`= () [] ->`', meaning: 'The 4 operators that MUST be member functions (never `friend`/free functions).' }
        ],
        rememberHook:
          '5 Untouchables: `:: . .* ?: sizeof`. 4 Member-Only: `= () [] ->` (Assignment, Call, Subscript, Arrow).',
        checkQuestion: 'Why does `a[2] = 55` require `operator[]` to return `int&` rather than `int`, and which 4 operators cannot be `friend` functions?'
      },
      {
        title: 'UML Sequence & Collaboration (Communication) Diagrams',
        subtopics: ['Lifelines & Activation Bars', 'Synchronous vs Asynchronous Arrows', 'Dashed Reply, Self-Message & <<create>> / X Destruction', 'Found & Lost Messages', 'Collaboration Diagram Hierarchical Numbering (1:, 1.1:)'],
        analogy:
          'Sequence Diagrams are like a movie script printed vertically—actors stand in columns at the top and messages bounce left-to-right as time ticks DOWNWARD. Collaboration Diagrams are the exact same conversation drawn as a floor map—objects sit wherever they fit and each arrow wears a step number (`1:`, `1.1:`, `2:`) so you know who spoke when.',
        explanation:
          'Both **Sequence Diagrams** and **Collaboration (Communication) Diagrams** are UML interaction diagrams capturing the exact same runtime message flow from two angles. In a Sequence Diagram, each participant sits at the top as an underlined box (`objName : ClassName`) above a vertical dashed **Lifeline**, with time progressing top-to-bottom; narrow vertical **Activation bars** show when an object is actively executing a method. A **Synchronous Call** uses a solid line with a filled triangle arrowhead (the caller waits until a dashed open-arrow **Reply** returns), whereas an **Asynchronous Signal** uses an open lined arrowhead (fire-and-forget). A **Self-message** loops back onto the same lifeline, `<<create>>` spawns a lifeline partway down, an `X` at the bottom of a lifeline marks object destruction (`~Destructor`), a **Found message** starts from a filled circle (unknown sender), and a **Lost message** ends at a filled circle (unhandled target). A Collaboration Diagram drops the vertical time axis, draws structural **Links** between objects, and numbers every arrow hierarchically (`1:`, `1.1:`, `1.2:`, `2:`) to preserve call nesting and order.',
        snippet: `// C++ trace matching Sequence: User --1:login()--> Auth --1.1:check()--> DB
// Sequence Diagram checklist:
//  - Top boxes: objectName : ClassName (underlined)
//  - Vertical dashed lifeline + thin activation rectangle
//  - Solid filled arrow ----->  : Synchronous call (waits for reply)
//  - Lined/open arrow  ------>  : Asynchronous signal (fire-and-forget)
//  - Dashed arrow      <- - - - : Reply / return value
//  - Lifeline ends with X       : Object destroyed (~Destructor)`,
        examples: [
          {
            label: 'Normal: Tracing Nested Sync Calls (1: -> 1.1: -> Reply)',
            code: `#include <iostream>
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
}`,
            expectedOutput: '1:Auth::login\n1.1:DB::check\n<-- reply to User: 1',
            whyItWorks: '`User` remains blocked on its activation bar during `1:login()` while `Auth` synchronously waits for `1.1:check()` to return before sending the dashed reply back.',
          },
          {
            label: 'Edge/Gotcha Trap: Dynamic <<create>> and X Destruction on Heap Object',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Before create\n<<create>> Session\nX destroy Session',
            whyItWorks: 'Unlike objects present at the top of a Sequence Diagram, `new Session()` places its lifeline box lower down at the `<<create>>` arrow and ends it early with an `X` at `delete s`.',
          },
          {
            label: 'Practical Scenario: Collaboration Hierarchical Labels (1:, 1.1:, 2:)',
            code: `#include <iostream>
using namespace std;

void step1_1() { cout << "1.1: validateCard()\\n"; }
void step1()   { cout << "1: pay()\\n"; step1_1(); }
void step2()   { cout << "2: printReceipt()\\n"; }

int main() {
    step1(); // Nested sub-call is 1.1
    step2(); // Next top-level peer call is 2
    return 0;
}`,
            expectedOutput: '1: pay()\n1.1: validateCard()\n2: printReceipt()',
            whyItWorks: 'Collaboration Diagrams preserve nesting via dot-notation (`1.1:` runs inside `1:` before `2:` starts), making Sequence and Collaboration diagrams 1-to-1 equivalents.',
          },
        ],
        symbolBreakdown: [
          { symbol: '`Solid filled arrow ----->`', meaning: 'Synchronous message: caller blocks on its activation bar until reply returns.' },
          { symbol: '`Dashed arrow <- - - -`', meaning: 'Return / Reply message handing control back to caller.' },
          { symbol: 'X on Lifeline', meaning: 'Object destruction (equivalent to `delete` / `~Destructor`).' },
          { symbol: '1:, 1.1:, 2: labels', meaning: 'Sequence numbering used in Collaboration Diagrams where there is no vertical time axis.' }
        ],
        rememberHook:
          'Sequence = TIME vertical (who came first by height). Collaboration = LINKS + NUMBERS (`1:`, `1.1:`, `2:`). Both carry identical behavior!',
        checkQuestion: 'How do you distinguish a Synchronous call, Asynchronous call, and Reply arrow in a Sequence Diagram, and how does Collaboration numbering encode nested calls?'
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
    subtitle: 'Inheritance: 5 Inheritance Types, 3x3 Visibility Matrix, Constructor Order & Behavioral UML',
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
        subtopics: ['5 Inheritance Types (Single, Multilevel, Multiple, Hierarchical, Hybrid)', 'class (: private) vs struct (: public) Default Inheritance', '3x3 Visibility Ceiling Matrix', 'Why private Base Members Stay Locked Forever', 'IS-A vs Implementation Inheritance'],
        analogy:
          'When inheriting a family house: `private` inheritance means "these inherited rooms are mine privately—nobody outside or even my future kids can walk in". `protected` inheritance means "only my direct/future descendants can use these rooms". `public` inheritance keeps the original doors open.',
        explanation:
          'C++ supports five inheritance patterns: **Single** (`B -> D`), **Multilevel** (`A -> B -> C`), **Multiple** (`A, B -> C`), **Hierarchical** (`A -> B, A -> C`), and **Hybrid** (combining forms, such as the Diamond). When `Derived` inherits from `Base`, the inheritance access specifier acts as a **visibility ceiling** (`min(memberAccess, inheritanceMode)`): `public` inheritance keeps `public` as `public` and `protected` as `protected` (true **IS-A** substitutability); `protected` inheritance downgrades `Base`\'s `public` members to `protected` inside `Derived`; `private` inheritance locks BOTH `public` and `protected` members of `Base` as `private` inside `Derived` so grandchildren cannot see them! Crucially, `private` members of `Base` are NEVER directly accessible inside any `Derived` class regardless of inheritance mode (you must use `protected` or `public` getters/setters). Also watch the default trap: `class D : B` defaults to `private`, whereas `struct D : B` defaults to `public`!',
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
        examples: [
          {
            label: 'Normal: public Inheritance Preserves IS-A Access for Callers & Children',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'wheels=4 speed=60\nOutside speed=60',
            whyItWorks: '`public` inheritance keeps `wheels` `protected` (usable inside `Car`) and `speed` `public` (readable from `main()`).',
          },
          {
            label: 'Edge/Gotcha Trap: private Inheritance Blocks Grandchildren & main()',
            code: `#include <iostream>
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
}`,
            expectedOutput: '42',
            whyItWorks: 'Writing `class PrivChild : Base` defaults to `private` inheritance, capping `Base::x` to `private` inside `PrivChild` so both `main()` and `GrandChild` are locked out.',
          },
          {
            label: 'Practical Scenario: protected Inheritance Hides Base API from Outside',
            code: `#include <iostream>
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
}`,
            expectedOutput: '600',
            whyItWorks: '`protected` inheritance hides `balance` from `main()` (`ps.balance` fails), while still letting `Savings` and its descendant `PremiumSavings` read and update it.',
          },
        ],
        symbolBreakdown: [
          { symbol: ': public Base', meaning: 'True IS-A inheritance: `Base` `public` stays `public`, `Base` `protected` stays `protected`.' },
          { symbol: ': protected Base', meaning: 'Downgrades `Base` `public` members to `protected` inside `Derived`.' },
          { symbol: ': private Base', meaning: 'Default for `class`; locks all inherited `Base` members as `private` to `Derived`.' }
        ],
        rememberHook:
          'Inheritance specifier = Maximum Visibility Cap! `private` base members stay locked in `Base` forever.',
        checkQuestion: 'If `class D : protected B` inherits from `B`, what access level do `B`\'s `public`, `protected`, and `private` members have inside `D` and in `D`\'s child?'
      },
      {
        title: 'Base-to-Derived Constructor Order & Non-Inherited Members',
        subtopics: ['Base-First Construction & Reverse Destruction', 'Passing Arguments via : Base(x) Initializer List', 'Multiple Inheritance Base Construction Order', '4 Non-Inherited Members (Ctor, Dtor, operator=, friend)', 'Disambiguating Multiple Parents with obj.BaseA::fn()'],
        analogy:
          'You cannot hang curtains (`Derived`) before pouring the concrete foundation (`Base`)! So C++ ALWAYS builds `Base` first (passing args with an initializer list `: Base(x)`), then `Derived`. When demolishing the house (`}`), you strip the curtains (`~Derived`) before breaking the foundation (`~Base`).',
        explanation:
          'Whenever you construct a `Derived` object, C++ runs the `Base` constructor BEFORE the `Derived` constructor body executes—if `Base` lacks a zero-argument default constructor, `Derived` MUST forward arguments up through its member initializer list (`Derived(int x, int y) : Base(x), extra(y)`). In **Multiple Inheritance** (`class Bat : public Mammal, public Winged`), base constructors execute left-to-right in the class declaration header order (`Mammal`, then `Winged`, then `Bat`), regardless of how you order them in the initializer list! Destructors always unwind in exact reverse (`~Bat`, `~Winged`, `~Mammal`). Four things are NEVER inherited automatically by `Derived`: Constructors, Destructors, `operator=`, and `friend` grants. Finally, if two base classes in Multiple Inheritance share a method name `show()`, calling `d.show()` triggers an ambiguity error unless you qualify it with scope resolution (`d.BaseA::show()`).',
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
        examples: [
          {
            label: 'Normal: Base-First Ctor & Derived-First Dtor Lifecycle',
            code: `#include <iostream>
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
}`,
            expectedOutput: '1.Base(10)\n2.Derived(20)\n3.~Derived\n4.~Base',
            whyItWorks: 'The initializer list `: Base(10)` builds the `Base` subobject first before `Derived`\'s body runs; at `}`, `~Derived()` tears down before `~Base()`.',
          },
          {
            label: 'Edge/Gotcha Trap: Multiple Inheritance Resolving Ambiguity with Base::',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Printing\nScanning',
            whyItWorks: 'When two base classes define identical method names, qualifying with `obj.BaseClass::method()` tells the compiler unambiguously which parent subobject to call.',
          },
          {
            label: 'Practical Scenario: Multiple Base Header Order Beats Initializer Order',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'A B C | ~C ~B ~A ',
            whyItWorks: 'C++ ignores the order written in `C() : B(), A()` and always constructs bases in left-to-right inheritance header order (`A`, then `B`, then `C`) and destroys in exact reverse.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Derived(x, y) : Base(x)', meaning: 'Member initializer list passes arguments up to the chosen `Base` constructor BEFORE `Derived` body runs.' },
          { symbol: 'obj.Base::show()', meaning: 'Qualified call picks a specific `Base` version when multiple parents share the same method name.' }
        ],
        rememberHook:
          'Construct Bottom-Up (`Base -> Derived`). Destroy Top-Down (`~Derived -> ~Base`). Initializer list `: Base(arg)` runs BEFORE `Derived {}`!',
        checkQuestion: 'Which 4 things are NOT inherited by a derived class, and what determines construction order in `class C : public A, public B`?'
      },
      {
        title: 'Hybrid Diamond Problem & Virtual Base Classes',
        subtopics: ['The Diamond Inheritance Ambiguity', 'Duplicate Base Subobjects Without virtual', 'virtual public Base Solution', 'Most-Derived Class Initializes Virtual Base Directly', 'Intermediate Base Calls to Virtual Base Skipped'],
        analogy:
          'Imagine `Person` -> `Student` and `Person` -> `Worker`, and `TeachingAssistant` inherits from BOTH `Student` and `Worker`. Without `virtual`, `TeachingAssistant` literally ends up with TWO separate `Person::age` fields inside its memory—causing `ta.age` to crash compile with "request for member age is ambiguous"! Putting `virtual public Person` on both parents tells C++ to share ONE grandfather.',
        explanation:
          'In a Diamond hierarchy (`Person` at top, `Student` and `Worker` in middle, `TA` at bottom), normal inheritance embeds one `Person` copy inside `Student` and a second `Person` copy inside `Worker`—so `TA` has two `Person::id` fields (`sizeof(TA)` grows, and `ta.id` is ambiguous!). Marking both middle parents with `virtual` (`class Student : virtual public Person`, `class Worker : virtual public Person`) merges both paths into **one single shared `Person` subobject** inside `TA`. Because neither `Student` nor `Worker` owns that shared base alone, C++ enforces a special construction rule: the **most-derived class (`TA`)** constructs the `virtual` base `Person` directly (`TA(int i) : Person(i), Student(i), Worker(i)`), and the `Person(i)` calls inside `Student` and `Worker` are automatically skipped when building a `TA`!',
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
        examples: [
          {
            label: 'Normal: virtual Base Shares Single Grandfather Copy Cleanly',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Person(100) ta.id=100',
            whyItWorks: '`TA` invokes `Person(100)` once directly; `Student`\'s `Person(101)` and `Worker`\'s `Person(102)` are skipped because `TA` is the most-derived class, leaving one unambiguous `ta.id == 100`.',
          },
          {
            label: 'Edge/Gotcha Trap: Non-Virtual Diamond Creates Two Copies & Ambiguity',
            code: `#include <iostream>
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
}`,
            expectedOutput: '10 20',
            whyItWorks: 'Without `virtual`, `Join` contains two distinct `Base` subobjects (`Left::x` and `Right::x`), which can hold completely different values (`10` vs `20`) and make unqualified `j.x` illegal.',
          },
          {
            label: 'Practical Scenario: Virtual Base Constructs Before Non-Virtual Bases',
            code: `#include <iostream>
using namespace std;

struct VBase { VBase() { cout << "1.VBase "; } };
struct NonV  { NonV()  { cout << "2.NonV ";  } };
struct Mid   : virtual VBase {};
struct Leaf  : public NonV, public Mid { Leaf() { cout << "3.Leaf\\n"; } };

int main() {
    Leaf l;
    return 0;
}`,
            expectedOutput: '1.VBase 2.NonV 3.Leaf',
            whyItWorks: 'Even though `NonV` appears first in `Leaf`\'s inheritance list, C++ always initializes all `virtual` base classes BEFORE any non-virtual base classes.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'virtual public Person', meaning: 'Shares one single `Person` subobject across diamond branches instead of duplicating it.' },
          { symbol: 'TA(int i) : Person(i), ...', meaning: 'In virtual inheritance, the bottom class directly invokes the virtual base constructor once.' }
        ],
        rememberHook:
          'Diamond = 2 Grandfathers -> Ambiguous! Fix = `virtual public Base` on BOTH middle classes, constructed once by the bottom class.',
        checkQuestion: 'Why does `TA(int i)` invoke `Person(i)` directly in virtual inheritance, and what happens to `Student` and `Worker`\'s calls to `Person(...)`?'
      },
      {
        title: 'UML State Chart vs Activity Diagrams',
        subtopics: ['State Chart Lifecycle (Initial, States, Final Bullseye)', 'Transitions: Event [Guard] / Action & Self-Transitions', 'Composite & Concurrent Dashed Superstates', 'Activity Diagram Workflow (Decision <>, Fork/Join Bars)', 'Swimlanes & Time Events'],
        analogy:
          'A **State Chart Diagram** tracks ONE object\'s mood over time (an ATM: `Idle --[cardInserted]/readCard--> PINEntry --[valid]--> Menu`). An **Activity Diagram** tracks a TEAM\'s assembly line (`[Customer]` swipes card | `[Bank]` verifies PIN | `[Warehouse]` ships item), using thick black bars to Fork parallel work and Join them back together.',
        explanation:
          '**State Chart Diagrams** model the event-driven lifecycle of a **single object** (such as an `Order` or `ATM`): execution starts at a filled black circle (`Initial`), sits inside rounded-rectangle **States**, moves along arrows labeled `Event [Guard] / Action` (or loops back via a **self-transition**), and ends at a bullseye circle (`Final`). Complex State Charts group sub-states inside **Composite superstates** or split independent parallel sub-machines inside a superstate using dashed lines (**Concurrent states**). By contrast, **Activity Diagrams** model a **step-by-step workflow or algorithm** across participants: actions flow from rounded boxes through **Decision/Merge diamonds** (`<>` with `[guard]`/`[else]`), split into parallel branches at a thick black **Fork** bar, wait for all parallel branches to complete at a thick **Join** bar, wait on hourglass **Time Events**, and organize columns or rows into **Swimlanes** to show which actor or component owns each step.',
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
        examples: [
          {
            label: 'Normal: C++ State Machine Mirroring State Chart Transitions',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Action: readChip()\nFinal state=1',
            whyItWorks: 'Every State Chart arrow `Event [Guard] / Action` translates directly to an `if (currentState && guard)` check running the side-effect action and updating `st`.',
          },
          {
            label: 'Edge/Gotcha Trap: Activity Diagram Fork/Join vs Decision Diamond',
            code: `#include <iostream>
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
}`,
            expectedOutput: '[Fork] chargeCard() + reserveItem() -> [Join] shipOrder()',
            whyItWorks: 'Exams often swap Decision (`<>`, mutually exclusive `if/else` paths) with Fork/Join (thick bar splitting into concurrent tasks that all synchronize before continuing).',
          },
          {
            label: 'Practical Scenario: Swimlane Responsibility Mapping Across 3 Actors',
            code: `#include <iostream>
using namespace std;

int main() {
    cout << "[User] submitOrder -> [Payment] verifyCard -> [Warehouse] packBox\\n";
    return 0;
}`,
            expectedOutput: '[User] submitOrder -> [Payment] verifyCard -> [Warehouse] packBox',
            whyItWorks: 'Swimlanes partition an Activity Diagram into vertical/horizontal lanes (`User`, `Payment`, `Warehouse`) so crossing a lane boundary immediately highlights cross-team handoffs.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Event [Guard] / Action', meaning: 'State transition label: trigger event, optional boolean condition, and side-effect action.' },
          { symbol: 'Thick Black Bar (Fork/Join)', meaning: 'Activity Diagram synchronization splitting sequential flow into concurrent flows and waiting to merge.' },
          { symbol: 'Swimlanes', meaning: 'Columns or rows in an Activity Diagram assigning actions to specific actors/components.' }
        ],
        rememberHook:
          'State Chart = ONE object changing modes (waiting on Events). Activity Diagram = Flow of steps (Fork/Join + Swimlanes).',
        checkQuestion: 'When should you choose a State Chart Diagram over an Activity Diagram, and how does a Fork/Join bar differ from a Decision diamond?'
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
    subtitle: 'Runtime Polymorphism: Early vs Late Binding, vtable/vptr, virtual ~Base(), Pure Virtual & Interfaces',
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
        subtopics: ['Static (Early) vs Dynamic (Late) Binding', 'Base* Pointer & Base& Reference Dispatch', 'virtual Keyword Inheritance & override Safety Check', 'Virtual Destructor (~Base) Preventing Memory Leaks', 'When Polymorphism Silently Falls Back to Early Binding'],
        analogy:
          'Imagine putting a "Vehicle" sticker on a Ferrari. Without `virtual`, the valet only reads the sticker ("Vehicle") and drives it at 20 mph (Early Binding). With `virtual`, the valet looks under the hood (`vptr -> vtable`), discovers it is actually a Ferrari (`Dog`), and drives it as a Ferrari (Late Binding)!',
        explanation:
          'C++ supports two kinds of method dispatch. **Early (Static) Binding** resolves calls at compile time using the *declared pointer or variable type* (`Animal* p` calls `Animal::staticSound()` even when `p` actually points to a `Dog`). **Late (Dynamic) Binding** happens when you mark the Base method `virtual` AND invoke it through a `Base*` pointer or `Base&` reference: at runtime the CPU looks up the real object\'s overridden function (`Dog::speak()`). Once a method is declared `virtual` in `Base`, it remains `virtual` in every descendant automatically; adding `override` in `Derived` tells the compiler to verify your parameter list, `const` qualifier, and name match `Base` exactly instead of silently creating a new unrelated overload! Most importantly, whenever a class has ANY `virtual` function, ALWAYS declare `virtual ~Base() {}`—otherwise `delete basePtr;` uses early binding, skips `~Derived()`, and leaks `Derived`\'s heap resources.',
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
        examples: [
          {
            label: 'Normal: Polymorphic Dispatch via Base* and Base&',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'AnimalTag Woof!',
            whyItWorks: '`tag()` is non-virtual so the compiler binds it statically to `Animal::tag()`; `speak()` is `virtual` so `p->speak()` dispatches dynamically at runtime to `Dog::speak()`.',
          },
          {
            label: 'Edge/Gotcha Trap: Virtual Destructor Runs ~Derived() Before ~Base()',
            code: `#include <iostream>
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
}`,
            expectedOutput: '~Derived ~Base',
            whyItWorks: 'Making `~Base()` `virtual` dispatches `delete p` through the vtable to `~Derived()` first, which then automatically chains to `~Base()`.',
          },
          {
            label: 'Practical Scenario: Heterogeneous Animal& Array / Container',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'O [] ',
            whyItWorks: 'One uniform `Shape*` array invokes the right `draw()` method on each distinct concrete subclass at runtime.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'virtual void speak()', meaning: 'Enables Late/Dynamic Binding through `Base*` pointers and `Base&` references.' },
          { symbol: 'override', meaning: 'Compile-time safety check verifying this method truly matches a `virtual` `Base` method.' },
          { symbol: 'virtual ~Animal() {}', meaning: 'Ensures `delete basePtr;` runs `Derived` destructor first instead of leaking `Derived` resources.' }
        ],
        rememberHook:
          'Pointer type controls NON-virtual calls (Early). Real object type controls VIRTUAL calls (Late). No `Base*`/`Base&` or no `virtual` = NO dynamic dispatch!',
        checkQuestion: 'Why does `p->tag()` print `AnimalTag` while `p->speak()` prints `Woof!`, and what bug happens if `~Base()` is not `virtual`?'
      },
      {
        title: 'Pure Virtual Functions, Abstract Classes & Object Slicing',
        subtopics: ['Pure Virtual Syntax (= 0)', 'Abstract Base Classes vs Concrete Subclasses', 'Interface Pattern (Pure Virtual Only)', 'Optional Body for Pure Virtual Functions', 'Object Slicing When Passing Base by Value'],
        analogy:
          'Can you draw a generic "Shape" on paper without knowing whether it is a Circle or Square? No! `Shape` is an **Abstract Class** because `virtual double area() = 0;` says: "Every real subclass MUST define `area()` before you are allowed to instantiate it." An Abstract Class with ONLY pure virtual methods and no data acts as an **Interface**.',
        explanation:
          'Adding `= 0` to a `virtual` declaration (`virtual double area() const = 0;`) creates a **Pure Virtual Function**, turning its owning class into an **Abstract Class**. You cannot instantiate an abstract class directly (`Shape s;` is a compile error), and any subclass that forgets to override *every* inherited pure virtual function stays abstract itself. However, you CAN declare `Shape*` pointers and `Shape&` references to concrete subclasses (`Shape* p = new Rect(3, 4);`), and a pure virtual function CAN even have an optional out-of-class body (`void Shape::draw() { ... }`) invoked explicitly via `Shape::draw()`. Finally, beware **Object Slicing**: passing a `Derived` object into a function taking `Base obj` **by value** copies only the `Base` portion into a fresh `Base` stack object, slicing off all `Derived` fields and resetting its `vptr` to `Base`—always pass polymorphic parameters as `const Base&` or `Base*`!',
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
        examples: [
          {
            label: 'Normal: Abstract Shape Interface Implemented by Concrete Rect',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Area=12',
            whyItWorks: '`Rect` overrides `area()` so it becomes concrete and instantiable, while `Shape* p` dispatches `p->area()` polymorphically.',
          },
          {
            label: 'Edge/Gotcha Trap: Object Slicing by Value vs const Base&',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Base\nChild',
            whyItWorks: 'Passing `c` by value to `byVal(Base b)` constructs a brand-new `Base` object, slicing off `Child` and binding `b.who()` to `Base`; passing by `const Base&` keeps `c` intact.',
          },
          {
            label: 'Practical Scenario: Pure Virtual Function with Out-of-Class Default Body',
            code: `#include <iostream>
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
}`,
            expectedOutput: '[LOG] Ready',
            whyItWorks: '`Logger` remains abstract because of `= 0`, yet subclasses can explicitly call `Logger::log(msg)` to reuse shared default logic.',
          },
        ],
        symbolBreakdown: [
          { symbol: '= 0;', meaning: 'Pure specifier marking a method abstract; subclass MUST override or remain abstract itself.' },
          { symbol: '`Shape*` / `Shape&`', meaning: 'Valid pointer/reference to an abstract base; avoids Object Slicing.' },
          { symbol: 'Virtual Destructor', meaning: 'Essential in every abstract interface so heap objects delete completely.' }
        ],
        rememberHook:
          'One `= 0` makes a class Abstract (cannot construct directly, pointers OK). Zero `= 0` overrides left = Concrete class!',
        checkQuestion: 'What is Object Slicing and how do you avoid it, and can a pure virtual function still have a body?'
      },
      {
        title: 'Under the Hood: `vptr`, `vtable`, and Why No `virtual static` or `virtual Ctor`',
        subtopics: ['Per-Class vtable (Array of Function Pointers)', 'Per-Object Hidden vptr & sizeof Increase', 'Why static Functions Cannot Be virtual (No this/vptr)', 'Why Constructors Cannot Be virtual (vptr Not Initialized Yet)', 'Virtual Calls Inside Constructors & Destructors'],
        analogy:
          'Every object of a polymorphic class carries one invisible secret pointer (`vptr`, 4 or 8 bytes) pointing to its class\'s shared dispatch menu (`vtable`). That explains BOTH exam rules effortlessly: (1) Why can\'t `static` be `virtual`? Because `static` has no object (`this`), so it has no `vptr` menu! (2) Why can\'t a Constructor be `virtual`? Because the constructor is what WRITES the `vptr` in the first place!',
        explanation:
          'Under the hood, whenever a class defines or inherits at least one `virtual` method, the compiler builds ONE static **vtable** (table of function pointers) per class in read-only memory and silently inserts a hidden **`vptr`** pointer inside every object of that class—which increases `sizeof(Class)` by one pointer (`4` or `8` bytes). When `p->speak()` runs, the CPU follows `p->vptr[slot]` to jump to the active override. This layout immediately explains two classic rules: `static` methods cannot be `virtual` because they have no `this` object (and therefore no `vptr`), and constructors cannot be `virtual` because the constructor itself initializes `vptr`! Also beware calling a `virtual` method *inside* a constructor or destructor: while `Base()` runs, `Derived` isn\'t constructed yet, and while `~Base()` runs, `Derived` is already destroyed—so `vptr` points to `Base`\'s vtable and calls `Base`\'s version, NOT `Derived`\'s!',
        snippet: `class Base {
public:
    // virtual static void f();   // ERROR: static has no 'this' or vptr!
    // virtual Base() {}          // ERROR: vptr is set UP by the ctor!
    virtual ~Base() {}            // OK & REQUIRED for safe delete p!
};`,
        examples: [
          {
            label: 'Normal: Observing Hidden vptr Increasing sizeof(Class)',
            code: `#include <iostream>
using namespace std;

struct Plain   { int x; void f() {} };
struct Poly    { int x; virtual void f() {} };

int main() {
    cout << "sizeof(Plain)=" << sizeof(Plain)
         << " sizeof(Poly)=" << sizeof(Poly) << "\\n";
    return 0;
}`,
            expectedOutput: 'sizeof(Plain)=4 sizeof(Poly)=16 (or 8 on 32-bit)',
            whyItWorks: '`Plain` holds only `int x` (`4` bytes), whereas adding `virtual void f()` inserts a hidden `vptr` (`8` bytes on 64-bit, padded to `16` bytes total).',
          },
          {
            label: 'Edge/Gotcha Trap: Virtual Call Inside Base Constructor Calls Base Version',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Base::init',
            whyItWorks: 'During `Base()`, `Derived` fields aren\'t initialized yet, so C++ sets `vptr` to `Base`\'s vtable; calling `Derived::init()` prematurely would touch uninitialized `Derived` state.',
          },
          {
            label: 'Practical Scenario: Virtual Clone Pattern Replacing Virtual Constructors',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'PDF',
            whyItWorks: 'Since constructors cannot be `virtual`, C++ uses a virtual `clone()` method returning `new Concrete(*this)` to copy an object polymorphically through a `Base*` pointer.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'vptr', meaning: 'Hidden per-object pointer added whenever a class has at least 1 `virtual` method (increases `sizeof`).' },
          { symbol: 'vtable', meaning: 'Static array of function pointers generated once per class containing `virtual` methods.' }
        ],
        rememberHook:
          'No `virtual static` (no `this`). No `virtual ctor` (`vptr` not built yet). YES `virtual ~dtor` (destroy bottom-up safely!).',
        checkQuestion: 'Why does `sizeof(Poly)` grow when you add a `virtual` function, and why do `virtual` calls inside `Base()` invoke `Base`\'s method instead of `Derived`\'s?'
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
