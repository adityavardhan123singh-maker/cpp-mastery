export interface InterviewQA {
  tag: 'Placement OA' | 'Tech Interview' | 'Coding Twist';
  question: string;
  answer: string;
}

export const INTERVIEW_CPP_QA: Record<string, InterviewQA[]> = {
  'ch-00': [
    {
      tag: 'Tech Interview',
      question: 'Why does C++ need a Compiler to create machine code while computers only understand 0s and 1s?',
      answer: 'CPUs execute binary electrical signals (`0` = OFF, `1` = ON). A compiler translates readable C++ instructions into native binary machine code once beforehand so the CPU runs it directly at full hardware speed.',
    },
    {
      tag: 'Placement OA',
      question: 'What is the output/bug in: `int x = 10; if (x = 5) cout << "YES"; else cout << "NO";`?',
      answer: 'Prints **YES**! `=` is assignment (stores `5` into `x` and evaluates to `5`, which is non-zero / `true`), NOT comparison `==`. Placement MCQs test `=` vs `==` constantly.',
    },
    {
      tag: 'Coding Twist',
      question: 'How would you swap two variables `a` and `b` in RAM without losing either value?',
      answer: 'Use a 3rd temporary RAM jar (`int temp = a; a = b; b = temp;`) or `std::swap(a, b)`. Overwriting `a = b` first without saving `a` destroys `a`\'s original value.',
    },
  ],
  'ch-01': [
    {
      tag: 'Tech Interview',
      question: 'What happens in the 4 stages of building a C++ program (Preprocessor → Compiler → Assembler → Linker)?',
      answer: 'Preprocessor expands `#include` headers and macros; Compiler checks syntax/types and emits assembly; Assembler turns assembly into `.o` object machine code; **Linker** stitches all `.o` files and stdlib code (`cout`) into one executable (`Undefined reference` = Linker error).',
    },
    {
      tag: 'Placement OA',
      question: 'What is the difference between a Compile Error and a Linker Error? Give an example of each.',
      answer: 'Missing semicolon `;` or wrong variable type fails in the **Compiler**. Declaring `void foo();` and calling `foo();` without ever defining `foo()`\'s body compiles cleanly but fails in the **Linker** (`undefined reference to foo`).',
    },
    {
      tag: 'Tech Interview',
      question: 'Why do production C++ teams avoid `using namespace std;` in header files?',
      answer: 'Putting `using namespace std;` in a `.h` file dumps hundreds of `std::` names (`count`, `max`, `move`, `distance`) into every file that includes it, causing silent **name collisions**.',
    },
  ],
  'ch-02': [
    {
      tag: 'Placement OA',
      question: 'What does `int a = 100000, b = 100000; long long prod = a * b;` store on 32-bit `int` systems?',
      answer: '**Signed integer overflow (UB)**! Both `a` and `b` are `int`, so `a * b` (`10^10`) overflows `2^31 - 1` *before* assigning to `prod`. Fix: `1LL * a * b` promotes the multiplication to 64-bit `long long` first.',
    },
    {
      tag: 'Placement OA',
      question: 'Why does `double x = 9 / 2;` store `4.0` instead of `4.5`, and how do you fix it?',
      answer: '`9` and `2` are both `int`, so `/` performs **integer division** (`4`) first. Fix by promoting one operand: `static_cast<double>(9) / 2` or `9.0 / 2`.',
    },
    {
      tag: 'Tech Interview',
      question: 'Compare `const int`, `#define`, and `enum` for defining constants in C++.',
      answer: '`#define` is dumb text replacement with zero type safety or scope; `const int` obeys block scope and debugger symbol inspection; `enum` (or `enum class`) groups related named integral states safely.',
    },
  ],
  'ch-03': [
    {
      tag: 'Placement OA',
      question: 'Given `int x = 5; int y = (x++, ++x);`, what are `x` and `y`? Plus why is `i++ + ++i` illegal in C++?',
      answer: 'The comma operator `,` has a sequence point: `x++` runs first (`x=6`), then `++x` increments to `7` and returns **`7` (`x=7, y=7`)**. By contrast `i++ + ++i` modifies `i` twice in one unsequenced expression → **Undefined Behavior**!',
    },
    {
      tag: 'Coding Twist',
      question: 'OA favorite: Given an array where every number appears twice except ONE number, find it in `O(n)` time and `O(1)` space.',
      answer: 'XOR all elements! Because `a ^ a == 0` and `a ^ 0 == a` (and XOR is commutative), all duplicates cancel out leaving the unique element.',
    },
    {
      tag: 'Coding Twist',
      question: 'Check if `n > 0` is an exact power of 2 using a single bitwise expression (no loops).',
      answer: '`(n > 0) && ((n & (n - 1)) == 0)`. Subtracting `1` flips the rightmost set bit and all bits below it, so powers of 2 share zero `1`-bits with `n - 1`.',
    },
  ],
  'ch-04': [
    {
      tag: 'Placement OA',
      question: 'Trace: `int x = 2; switch(x) { case 1: x += 1; case 2: x += 5; case 3: x += 10; default: x += 1; }` — what is `x`?',
      answer: '**`18`**! There are NO `break` statements, so execution jumps to `case 2` (`2+5=7`) and **falls through** `case 3` (`17`) and `default` (`18`).',
    },
    {
      tag: 'Tech Interview',
      question: 'When would you intentionally pick `do-while` over `while` or `for`?',
      answer: '`while` is **entry-controlled** (`0` or more runs), whereas `do-while` is **exit-controlled** (always runs at least `1` time) — ideal for interactive menus or input validation prompts.',
    },
    {
      tag: 'Placement OA',
      question: 'What happens inside a `while` loop if `continue;` executes before the loop counter increment `i++`?',
      answer: '**Infinite loop!** `continue` jumps straight back to the loop condition without executing lines below it (`i++`). Either put `i++` before `continue` or use a `for` loop whose update step always runs on `continue`.',
    },
  ],
  'ch-05': [
    {
      tag: 'Placement OA',
      question: 'What happens if `char s[5] = "Hello";` is passed to `strlen(s)` or `cout << s`?',
      answer: '`"Hello"` needs **6 bytes** (`H,e,l,l,o,\\0`). Packing 5 chars without room for the `\\0` null terminator drops `\\0` (C++ rejects `"Hello"` in `char[5]`, or manual non-terminated char arrays cause **out-of-bounds buffer over-read** until a random zero byte in RAM!).',
    },
    {
      tag: 'Tech Interview',
      question: 'In a 2D matrix `int a[R][C]`, how is `a[i][j]` laid out in physical RAM and what is its byte address?',
      answer: 'C++ stores 2D arrays in **row-major** contiguous order (all of row 0, then row 1...). Address = `base + (i * C + j) * sizeof(int)`.',
    },
    {
      tag: 'Coding Twist',
      question: 'Reverse a C-string `char s[]` in-place in `O(n)` time and `O(1)` extra space without `strrev`.',
      answer: 'Two-pointer swap: `l = 0, r = strlen(s) - 1`; while `l < r`, `swap(s[l++], s[r--])`. Runs in linear time with zero extra memory.',
    },
  ],
  'ch-06': [
    {
      tag: 'Tech Interview',
      question: 'Compare Call by Value, Call by Address (Pointer), and Call by Reference (`&`) in C++.',
      answer: '**Value** copies data into the function (caller untouched, slow for big structs). **Address** passes `T*` requiring dereference `*p` and `nullptr` checks. **Reference** (`T&`) aliases caller RAM directly without copies; pair large read-only params with `const T&`.',
    },
    {
      tag: 'Placement OA',
      question: 'Why does `sizeof(arr) / sizeof(arr[0])` give the WRONG count inside `void print(int arr[])`?',
      answer: 'Inside a function parameter, `int arr[]` **decays** to `int* arr`. So `sizeof(arr)` returns pointer size (8 bytes on 64-bit), NOT the full array size! Always pass `int n` alongside C-arrays.',
    },
    {
      tag: 'Tech Interview',
      question: 'Why can deep recursion crash even when the algorithm uses zero `new` heap allocations?',
      answer: 'Every recursive call pushes a stack frame (return address + locals) onto the **Call Stack**, which is small (typically 1–8 MB). Missing or unreachable base case causes **Stack Overflow**.',
    },
  ],
  'ch-07': [
    {
      tag: 'Tech Interview',
      question: 'Contrast a **Dangling Pointer**, **Wild Pointer**, and **Void Pointer** (`void*`), and how to avoid bugs.',
      answer: '**Wild**: uninitialized pointer holding garbage address (init to `nullptr`). **Dangling**: points to freed heap (`delete`) or dead stack local (set `p = nullptr` after `delete`, never return address of a local). **`void*`**: typeless generic address (must cast before dereferencing or pointer arithmetic).',
    },
    {
      tag: 'Placement OA',
      question: 'If `int a[4] = {10, 20, 30, 40}; int* p = a;` and `sizeof(int) == 4`, what are `*(p + 2)` and `(char*)(p + 2) - (char*)p`?',
      answer: '`*(p + 2)` = **`30`** (pointer math scales by `sizeof(int)`). `(char*)(p + 2) - (char*)p` = **`8` bytes** because `p + 2` moved `2 * 4 = 8` bytes ahead!',
    },
    {
      tag: 'Tech Interview',
      question: 'Where are **Function Pointers** actually used in C/C++?',
      answer: 'Callbacks (`qsort` comparator), dispatch jump tables, event handlers, and under the hood inside **vtables** for `virtual` runtime polymorphism.',
    },
  ],
  'ch-08': [
    {
      tag: 'Tech Interview',
      question: 'What happens if you allocate `int* p = new int[50];` and release it with `delete p;` instead of `delete[] p;`?',
      answer: '**Undefined Behavior / Memory Leak!** `delete` only runs one destructor and frees with scalar allocator rules; array allocations (`new[]`) MUST always be paired with `delete[]`. Better yet: prefer `std::vector` or smart pointers.',
    },
    {
      tag: 'Tech Interview',
      question: 'What are the exact differences between `struct` and `class` in C++?',
      answer: 'Only two differences: **default member access** (`struct` is `public`, `class` is `private`) and **default inheritance** (`struct` inherits `public`, `class` inherits `private`). Both support constructors, destructors, methods, and virtual functions!',
    },
    {
      tag: 'Tech Interview',
      question: 'What is the `this` pointer, and why do `const` member functions matter?',
      answer: '`this` is a hidden constant pointer (`ClassName* const`) to the calling object inside non-static methods. A trailing `const` method turns `this` into `const ClassName* const`, guaranteeing read-only safety so `const` references can call it.',
    },
  ],
  'ch-09': [
    {
      tag: 'Tech Interview',
      question: 'Explain **Shallow Copy vs Deep Copy** and the **Rule of Three** in C++.',
      answer: 'Compiler default copy constructor copies raw pointer addresses (**Shallow Copy**), causing two objects to share and **double-free** the same heap buffer on destruction! Write a **Deep Copy** constructor (`new[]` + copy data) + Copy Assignment + Destructor (**Rule of Three**).',
    },
    {
      tag: 'Placement OA',
      question: 'Can a `friend` function access `private` members? Is friendship inherited or transitive?',
      answer: 'Yes, `friend` functions/classes can read `private`/`protected` members without being members (`no this pointer`). Friendship is **NOT mutual**, **NOT inherited**, and **NOT transitive**.',
    },
    {
      tag: 'Tech Interview',
      question: 'How do you distinguish **Aggregation** vs **Composition** in OOP / UML interviews?',
      answer: 'Both are HAS-A relationships: **Aggregation** (hollow diamond, e.g. Department–Professor) allows parts to outlive the whole independently; **Composition** (filled diamond, e.g. House–Room) ties the part\'s lifetime strictly to the owner.',
    },
  ],
  'ch-10': [
    {
      tag: 'Placement OA',
      question: 'Which operators CANNOT be overloaded in C++, and which require a non-member `friend` function?',
      answer: 'Non-overloadable: **`::` (scope), `.` (member access), `.*` (member ptr), `?:` (ternary), `sizeof`** (and `typeid`). Overload `<<` and `>>` as `friend` functions because the left operand (`cout` / `cin`) is an `ostream`/`istream`, not your class!',
    },
    {
      tag: 'Placement OA',
      question: 'Spot the trap: `void f(int x);` and `void f(int x, int y = 0);` — what happens on `f(5)`?',
      answer: '**Ambiguous call compile error!** Both overloads match `f(5)` equally well because `y` has a default argument. Never create overloads that collapse to the same arity via default args.',
    },
    {
      tag: 'Tech Interview',
      question: 'Differentiate prefix `++obj` vs postfix `obj++` operator overloading in C++.',
      answer: 'Prefix `operator++()` takes no args, increments `*this`, and returns `T&` (`*this`) by reference. Postfix `operator++(int)` takes a dummy `int` parameter, saves old copy, increments `*this`, and returns the **old value by value**.',
    },
  ],
  'ch-11': [
    {
      tag: 'Tech Interview',
      question: 'What is the **Diamond Problem** in C++ Multiple Inheritance, and how do you solve it?',
      answer: 'When `D` inherits from `B` and `C`, which both inherit from `A`, `D` gets two duplicate `A` subobjects (`ambiguous base member`). Fix by having `B` and `C` inherit **`virtual public A`**, sharing one single `A` subobject!',
    },
    {
      tag: 'Placement OA',
      question: 'In `class D : public B`, in what order do constructors and destructors execute when `D obj;` is created and destroyed?',
      answer: 'Constructors build **top-down**: `Base()` first, then `Derived()`. Destructors tear down in strict **reverse order**: `~Derived()` first, then `~Base()`.',
    },
    {
      tag: 'Placement OA',
      question: 'Why does **Object Slicing** happen when passing a `Derived` object by value to `void fn(Base b)`?',
      answer: 'Copying `Derived` into a `Base` value parameter strips off all extra `Derived` fields and resets its vtable pointer to `Base`. Pass by reference/pointer (`const Base&`) to preserve polymorphism!',
    },
  ],
  'ch-12': [
    {
      tag: 'Tech Interview',
      question: 'Why MUST a polymorphic Base class have a `virtual` destructor (`virtual ~Base() {}`)?',
      answer: 'If you run `Base* p = new Derived(); delete p;` without a `virtual` destructor, C++ uses static binding and calls ONLY `~Base()`, leaking any resources owned by `Derived`! (Virtual destructor = dynamic cleanup of `~Derived` then `~Base`).',
    },
    {
      tag: 'Tech Interview',
      question: 'How do `vptr` and `vtable` implement **Runtime Polymorphism** under the hood?',
      answer: 'Each class with virtual methods gets one hidden lookup array of function pointers (**`vtable`**) in static memory, and each object stores a hidden **`vptr`** pointing to its real class\'s `vtable`. Calling `basePtr->draw()` looks up `vptr->vtable[slot]` at runtime.',
    },
    {
      tag: 'Placement OA',
      question: 'Can a **Constructor** be `virtual`? What happens if you instantiate an **Abstract Class** directly?',
      answer: 'Constructors **cannot** be `virtual` because the object (and its `vptr`) doesn\'t exist yet before construction! Any class with at least one pure virtual method (`= 0`) is **Abstract** and causes a compile error if instantiated (`Shape s;` illegal; `Shape* p = new Rect();` valid).',
    },
  ],
  'ch-13': [
    {
      tag: 'Tech Interview',
      question: 'How does C++ compile a `template <typename T>` function, and why must template definitions live in headers?',
      answer: 'Templates are compile-time code generators (**template instantiation**): the compiler stamps out separate machine code (`max<int>`, `max<double>`) for each used type `T`. Putting definitions in `.cpp` causes linker errors when another file instantiates a new `T`.',
    },
    {
      tag: 'Placement OA',
      question: 'If `template<class T> struct Box { static int cnt; };` is used with `Box<int>` and `Box<double>`, do they share `cnt`?',
      answer: '**No!** Each distinct template specialization (`Box<int>` vs `Box<double>`) gets its own independent `static` variable copy.',
    },
    {
      tag: 'Tech Interview',
      question: 'Differentiate **Function Overloading** vs **Function Templates**.',
      answer: 'Overloading writes separate function bodies for different logic or parameter counts; Templates share ONE identical algorithm across arbitrary data types (`T`).',
    },
  ],
  'ch-14': [
    {
      tag: 'Placement OA',
      question: 'What happens if `catch (...)` is placed BEFORE `catch (int e)` in a `try/catch` block?',
      answer: 'Compile error / unreachable handler warning! `catch (...)` is a wildcard catch-all and MUST always be placed **last** after specific exception types.',
    },
    {
      tag: 'Tech Interview',
      question: 'Explain **Stack Unwinding** and why **RAII** matters when exceptions are thrown.',
      answer: 'When `throw` runs, C++ destroys local stack objects backward while climbing stack frames toward a matching `catch`. Raw pointers allocated with `new` before an exception leak unless wrapped in RAII classes (`fstream`, `vector`, smart pointers) whose destructors run automatically.',
    },
    {
      tag: 'Placement OA',
      question: 'In `<fstream>`, what is the difference between `ios::out | ios::app` vs `ios::out | ios::trunc`, and `seekg` vs `seekp`?',
      answer: '`ios::trunc` erases old file contents; `ios::app` writes always at end without deleting prior data. `seekg` moves the **get (read)** cursor, while `seekp` moves the **put (write)** cursor.',
    },
  ],
  'ch-15': [
    {
      tag: 'Tech Interview',
      question: 'Compare `std::vector`, `std::list`, `std::map`, and `std::unordered_map` in complexity & memory.',
      answer: '`vector`: contiguous RAM, `O(1)` random index, amortized `O(1)` `push_back`. `list`: doubly linked nodes, `O(1)` middle erase given iterator, zero random access. `map`: Red-Black Tree (`O(log n)` sorted keys). `unordered_map`: Hash Table (`O(1)` avg lookup, unsorted).',
    },
    {
      tag: 'Placement OA',
      question: 'Why does `for (auto it = v.begin(); it != v.end(); ++it) if (*it < 0) v.erase(it);` crash?',
      answer: '**Iterator invalidation!** `v.erase(it)` invalidates `it` (and subsequent iterators in `vector`), so `++it` triggers UB! Fix: `it = v.erase(it);` (returns next valid iterator) and only `++it` in the `else` branch (or use `std::remove_if` + `erase`).',
    },
    {
      tag: 'Coding Twist',
      question: 'What is a **Functor (Function Object)**, and why is it often faster than passing a function pointer to `std::sort`?',
      answer: 'A `struct` overloading `operator()`. Unlike an opaque function pointer, the compiler knows the functor\'s exact type at compile time and **inlines** the comparison inside `std::sort`\'s tight inner loop!',
    },
  ],
  'ch-16': [
    {
      tag: 'Coding Twist',
      question: 'Reverse a Singly Linked List in-place in `O(n)` time and `O(1)` space, and detect if it has a cycle.',
      answer: 'Reverse using 3 pointers (`prev=nullptr, curr=head, next`): store `next = curr->next`, flip `curr->next = prev`, advance `prev=curr, curr=next`. Cycle detection: **Floyd\'s Tortoise & Hare** (`slow` moves 1, `fast` moves 2; if they meet, cycle exists!).',
    },
    {
      tag: 'Tech Interview',
      question: 'Compare Array vs Linked List across random access, middle insertion, and CPU cache friendliness.',
      answer: 'Array: `O(1)` index access, `O(n)` middle insert (shift), **cache-friendly** contiguous memory. Linked List: `O(n)` search, `O(1)` splice given pointer, extra `next` pointer overhead + cache misses.',
    },
    {
      tag: 'Placement OA',
      question: 'In a Sparse Matrix 3-Tuple representation `(row, col, val)`, what does Row `0` store, and how big is the table for `k` non-zeros?',
      answer: 'Row `0` stores metadata: `(totalRows, totalCols, k)`. Total rows in the triplet table = **`k + 1`**.',
    },
  ],
  'ch-17': [
    {
      tag: 'Coding Twist',
      question: 'Implement a Queue using two Stacks with amortized `O(1)` per operation (classic FAANG question!).',
      answer: 'Push new items into `inStack`. On `pop`/`front`, if `outStack` is empty, pour all elements from `inStack` into `outStack` (reversing order once per element!), then pop from `outStack`. Each item moves at most twice → amortized **`O(1)`**.',
    },
    {
      tag: 'Placement OA',
      question: 'Evaluate Postfix expression `6 2 3 + - 3 8 2 / + *` — what trap breaks beginners on `-` and `/`?',
      answer: 'Pop **`opnd2` FIRST, then `opnd1`**! Compute `opnd1 OP opnd2` (never `opnd2 - opnd1`!). Trace: `2+3=5` → `6-5=1` → `8/2=4` → `3+4=7` → `1*7 =` **`7`**.',
    },
    {
      tag: 'Tech Interview',
      question: 'Why use a Circular Queue (`(rear + 1) % CAP == front`) instead of a linear array Queue?',
      answer: 'Linear array queues waste vacated front slots until `rear == CAP - 1` triggers fake overflow. Circular wrap-around via `% CAP` reuses emptied slots with `O(1)` time and zero element shifting.',
    },
  ],
  'ch-18': [
    {
      tag: 'Tech Interview',
      question: 'How do you delete a node with **2 children** in a BST, and which traversal gives sorted order?',
      answer: '**Inorder** (`Left → Root → Right`) visits a BST in ascending sorted order. To delete a 2-child node, overwrite its key with its **Inorder Successor** (leftmost node in right subtree, or Inorder Predecessor) and recursively delete that successor leaf/1-child node.',
    },
    {
      tag: 'Placement OA',
      question: 'Name the 4 AVL rotations when Balance Factor (`height(L) - height(R)`) leaves `{-1, 0, +1}`.',
      answer: '**LL** → single Right rotation; **RR** → single Left rotation; **LR** → Left rotate child then Right rotate root; **RL** → Right rotate child then Left rotate root. Lookup/insert/delete stay strictly **`O(log n)`**.',
    },
    {
      tag: 'Tech Interview',
      question: 'What is the time complexity of building a Binary Heap (`buildHeap`) from an unsorted array of size `n`?',
      answer: '**`O(n)`** (NOT `O(n log n)`!) when using bottom-up Floyd\'s `heapify` from `n/2 - 1` down to `0`, because most nodes are near the bottom leaves and sink only 0–2 levels. Extracting all elements (Heap Sort) then takes `O(n log n)`.',
    },
  ],
  'ch-19': [
    {
      tag: 'Tech Interview',
      question: 'Why does **Dijkstra\'s Algorithm** fail on graphs with negative edge weights, and what replaces it?',
      answer: 'Dijkstra greedily assumes once a vertex is popped with minimum distance, no future path can ever shrink it — which negative edges break! Use **Bellman-Ford (`O(VE)`)** when negative edges exist (also detects negative cycles).',
    },
    {
      tag: 'Coding Twist',
      question: 'How does **Kahn\'s Topological Sort (BFS)** detect a cycle in a Directed Graph in `O(V + E)`?',
      answer: 'Compute every vertex\'s `inDegree`, push `inDegree == 0` nodes to a queue, pop nodes and decrement neighbor `inDegree`. If total popped count `< V`, remaining nodes sit on a **directed cycle** (no valid topological order).',
    },
    {
      tag: 'Tech Interview',
      question: 'Contrast Hash Table collision resolution: **Separate Chaining** vs **Open Addressing (Linear/Double Hashing)**.',
      answer: 'Chaining stores linked buckets per slot (handles load factor `> 1` gracefully, pointer overhead). Open Addressing probes inside the array (cache-friendly, load factor strictly `< 1`; Linear Probing causes **Primary Clustering**, fixed by **Double Hashing**).',
    },
  ],
  'ch-20': [
    {
      tag: 'Placement OA',
      question: 'Solve `T(n) = 4T(n/2) + n^2` and `T(n) = 2T(n/2) + n log n` using Master Theorem.',
      answer: '1) `n^(log_2 4) = n^2` ties `f(n) = n^2` → Case 2: **`Theta(n^2 log n)`**. 2) `n^(log_2 2) = n` vs `n log n` (`k=1`) → Case 2 extended: **`Theta(n log^2 n)`**.',
    },
    {
      tag: 'Tech Interview',
      question: 'Compare **Merge Sort vs QuickSort**: time, space, stability, and real-world speed.',
      answer: 'Merge Sort guarantees **`O(n log n)`** worst-case & is **stable**, needing `O(n)` temp memory. QuickSort is **in-place** (`O(log n)` stack) & faster in CPU cache, but **`O(n^2)`** worst-case without randomized/median-of-3 pivot (unstable).',
    },
    {
      tag: 'Tech Interview',
      question: 'Why does Strassen\'s Matrix Multiplication improve `O(N^3)` to `O(N^2.8074)`?',
      answer: 'It replaces 8 recursive `N/2 × N/2` submatrix multiplications with **7** clever add-then-multiply products (`P1..P7`), turning `8T(N/2)+O(N^2)` into `7T(N/2)+O(N^2)` = `Theta(N^(log_2 7))`.',
    },
  ],
  'ch-21': [
    {
      tag: 'Tech Interview',
      question: 'Give a counterexample showing why Greedy works for **Fractional Knapsack** but FAILS for **0/1 Knapsack**.',
      answer: 'Capacity `W = 50`, items `(val=60, wt=10)`, `(100, 20)`, `(120, 30)` with ratios `6, 5, 4`. Greedy picks `60 + 100 = 160` leaving 20 unused weight, whereas optimal 0/1 skips item 1 and takes `(20 + 30)` for **`220`**! Whole items lack continuous filling.',
    },
    {
      tag: 'Tech Interview',
      question: 'Contrast **Prim\'s vs Kruskal\'s MST** algorithms: when is each faster?',
      answer: 'Prim grows one connected tree from a root using a Min-Heap (`O(E log V)` — great for **dense** graphs). Kruskal sorts all edges globally (`O(E log E)`) and adds non-cycling edges via **Union-Find (DSU)** (great for **sparse** graphs).',
    },
    {
      tag: 'Placement OA',
      question: 'Why must **Huffman Coding** produce **prefix-free** binary codes, and what is its build complexity?',
      answer: 'No codeword is a prefix of another, enabling unambiguous left-to-right bit decoding with no separator symbol. Using a Min-Heap to merge the two lowest frequencies takes **`O(n log n)`**.',
    },
  ],
  'ch-22': [
    {
      tag: 'Tech Interview',
      question: 'What two properties qualify a problem for Dynamic Programming, and how do **Memoization** vs **Tabulation** differ?',
      answer: 'Needs **Optimal Substructure** + **Overlapping Subproblems**. Memoization is **top-down** recursive + cache (computes only needed states, stack cost); Tabulation is **bottom-up** iterative loop filling a DP table (often allows space compression to `O(W)`).',
    },
    {
      tag: 'Coding Twist',
      question: 'Why must the 1D space-optimized **0/1 Knapsack** inner weight loop iterate **backward (`w = W down to wt[i]`)**?',
      answer: 'Iterating backward reads `dp[w - wt[i]]` from the *previous* row (each item used at most once). Iterating forward reuses already-updated current-row values, turning it into **Unbounded Knapsack**!',
    },
    {
      tag: 'Placement OA',
      question: 'In Floyd-Warshall All-Pairs Shortest Path, why MUST intermediate node `k` be the outermost loop (`for k -> for i -> for j`)?',
      answer: 'Each phase `k` upgrades `dist[i][j]` assuming all paths using intermediate vertices `{0..k-1}` are already finalized. Putting `k` inside breaks that invariant and misses multi-hop updates.',
    },
  ],
  'ch-23': [
    {
      tag: 'Tech Interview',
      question: 'Compare **Backtracking vs Branch & Bound** on state-space search trees.',
      answer: 'Both prune invalid subtrees (`Bounding functions`), but Backtracking uses **DFS** to find feasible/all solutions (e.g. N-Queens), whereas Branch & Bound uses **BFS / Best-First (`LCBB`)** with cost lower bounds to optimize min/max solutions (e.g. TSP, 0/1 Knapsack).',
    },
    {
      tag: 'Placement OA',
      question: 'Contrast **P, NP, NP-Complete, and NP-Hard**, and **Las Vegas vs Monte Carlo** randomized algorithms.',
      answer: '**P**: solvable in polynomial time; **NP**: *verifiable* in polynomial time; **NP-Complete**: in NP and as hard as every NP problem; **NP-Hard**: at least as hard as NP (may not be in NP). **Las Vegas** (Randomized QuickSort): always exact, random runtime; **Monte Carlo** (Rabin-Karp/Miller-Rabin): deterministic time bound, tiny error probability.',
    },
    {
      tag: 'Coding Twist',
      question: 'How does **Rabin-Karp** achieve `O(n + m)` average string matching, and why check characters on hash match?',
      answer: 'A rolling hash slides over text in `O(1)` per shift; modulo hash collisions (**spurious hits**) can match hashes without matching strings, so you still verify the `m`-length substring on hash equality (`O(nm)` worst case).',
    },
  ],
  'ch-36': [
    {
      tag: 'Placement OA',
      question: 'How many total processes AND new child processes are created by `fork(); fork(); fork();` vs `fork(); fork() && fork() || fork();`?',
      answer: '3 sequential `fork()` calls → `2^3 = 8` total processes (**7** new children). For `fork(); fork() && fork() || fork();`: line 1 creates 2 processes; `(F1 && F2) || F3` turns each into 5 processes → `2 * 5 = 10` total processes (**9** new children)!',
    },
    {
      tag: 'Tech Interview',
      question: 'Compare a **Process vs Thread**, and **`fork()` vs `vfork()`**.',
      answer: 'Processes have isolated virtual address spaces (Copy-on-Write on `fork()`); Threads inside one process share code, globals, and heap with private stacks/registers (faster creation & context switch). Unlike `fork()`, `vfork()` shares the parent address space directly until `_exit()`/`exec()`.',
    },
    {
      tag: 'Tech Interview',
      question: 'How does `sem_init(&room, 0, 4)` prevent deadlock in Dining Philosophers, and what flaw remains in First Readers-Writers?',
      answer: 'Capping `room = 4` around `5` chopsticks ensures by pigeonhole at least 1 philosopher always gets BOTH chopsticks and releases them, breaking circular wait. First Readers-Writers lets continuous readers **starve** waiting writers.',
    },
  ],
  'ch-37': [
    {
      tag: 'Tech Interview',
      question: 'Walk through the **4 necessary conditions for Deadlock** and how **Banker\'s Algorithm** prevents it.',
      answer: 'Coffman\'s 4 conditions: **Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait**. Banker\'s avoids deadlock by requiring advance `Max` claims, computing `Need = Max - Alloc`, and granting requests ONLY if a **Safe Sequence** exists where every process finishes cleanly.',
    },
    {
      tag: 'Placement OA',
      question: 'What is the minimum number of instances of resource `R` to guarantee **deadlock-free** execution for `n` processes each needing at most `k` units?',
      answer: '**`n * (k - 1) + 1`**! Even if all `n` processes grab `k - 1` units simultaneously, `1` extra unit guarantees at least one process finishes and returns all `k` units.',
    },
    {
      tag: 'Tech Interview',
      question: 'Is an **UNSAFE state** the same as an active Deadlock?',
      answer: '**No!** A Safe state guarantees deadlock can NEVER happen; an Unsafe state simply loses that guarantee — processes *might* finish if they don\'t request their remaining `Max`, or might deadlock if they all demand `Need` simultaneously.',
    },
  ],
  'ch-38': [
    {
      tag: 'Tech Interview',
      question: 'Contrast **FCFS, Non-Preemptive SJF, Priority, and Round Robin** scheduling (including Convoy Effect & Starvation).',
      answer: 'FCFS is simple but suffers **Convoy Effect** (short jobs stuck behind huge CPU burst). SJF minimizes average waiting time but risks **starving** long bursts. Priority lets urgent work run first (fix starvation with **Aging**). Round Robin bounds response time via time quantum `tq` (`huge tq → FCFS`, `tiny tq → high context-switch overhead`).',
    },
    {
      tag: 'Placement OA',
      question: 'Processes `P1(bt=6), P2(bt=8), P3(bt=7), P4(bt=3)` arrive at `t=0`. What is Average Waiting Time under SJF?',
      answer: 'Sorted order: `P4(3), P1(6), P3(7), P2(8)`. Waiting times: `0, 3, 9, 16`. Average WT = `(0 + 3 + 9 + 16) / 4 =` **`7.0`**. Remember: `WT = CT - AT - BT`.',
    },
    {
      tag: 'Tech Interview',
      question: 'How does **Preemptive SJF (SRTF — Shortest Remaining Time First)** differ from Non-Preemptive SJF?',
      answer: 'SRTF checks remaining burst whenever a new shorter process arrives and preempts the running job if the newcomer has strictly smaller remaining time — minimizing average waiting time even when arrival times differ.',
    },
  ],
  'ch-39': [
    {
      tag: 'Tech Interview',
      question: 'What is **Belady\'s Anomaly**, which replacement policies avoid it, and what is **Thrashing**?',
      answer: 'In **FIFO**, adding MORE physical RAM frames can paradoxically INCREASE page faults (Belady\'s Anomaly). Stack algorithms like **LRU** and **Optimal** NEVER suffer it. **Thrashing** occurs when the OS spends more time swapping pages in/out of disk than executing CPU instructions.',
    },
    {
      tag: 'Tech Interview',
      question: 'Compare **Internal vs External Fragmentation** across First-Fit, Best-Fit, and Worst-Fit.',
      answer: '**Internal Fragmentation** is wasted memory *inside* an allocated fixed block (`blockSize - procSize`). **External Fragmentation** is enough *total* free RAM split into non-contiguous small holes (worst in Best-Fit\'s tiny shards; mitigated via compaction or **Paging**).',
    },
    {
      tag: 'Placement OA',
      question: 'What happens to a **hit** in `FIFO` vs `LRU` vs `LFU`?',
      answer: 'On HIT: **FIFO** touches NOTHING; **LRU** updates `lastUsed = step`; **LFU** increments `freq++` (and resets `freq = 1` whenever a *new* page replaces an evicted one).',
    },
  ],
  'ch-40': [
    {
      tag: 'Tech Interview',
      question: 'Why does **C-SCAN** provide more uniform wait times than **SCAN (Elevator)**, and how do **LOOK / C-LOOK** improve them?',
      answer: 'In SCAN, middle cylinders get serviced frequently while extreme edge cylinders wait up to 2 full sweeps. C-SCAN jumps immediately from end `diskSize-1` back to `0` servicing in one direction evenly. LOOK / C-LOOK reverse at the **last actual request** rather than hitting empty boundaries `0` / `diskSize-1`.',
    },
    {
      tag: 'Tech Interview',
      question: 'Compare **Contiguous (Sequential), Linked (Chained), and Indexed** file allocation.',
      answer: '**Contiguous**: fastest `O(1)` sequential & direct offset access, suffers external fragmentation & fixed file growth. **Linked**: zero external fragmentation, slow `O(k)` random access + pointer space + weak reliability. **Indexed**: stores block list in an index block (`r[i][j]`), giving fast direct access + zero external fragmentation.',
    },
    {
      tag: 'Tech Interview',
      question: 'How does a **Two-Level Directory (`MFD` → `UFD`)** fix Single-Level Directory limits?',
      answer: 'Single-level puts every user\'s files in one shared folder, forbidding duplicate filenames. Two-level isolates each user inside their own **User File Directory (UFD)** indexed by a **Master File Directory (MFD)** so different users can reuse filenames cleanly.',
    },
  ],
};
