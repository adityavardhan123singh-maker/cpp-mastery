import type { LessonData } from '../../types/curriculum';

export const DSA_TRACK5_LESSONS: LessonData[] = [
  {
    id: 'ch-16',
    chapterNumber: 16,
    trackId: 5,
    title: 'Complexity, Dynamic Structs & Linked Lists',
    subtitle: 'ADT, Big-O/Omega/Theta, Search/Sort, Self-Referential Structs & Circular/Sparse Lists',
    mentalModel:
      'Think of an array like lockers bolted to a wall (instant jump to locker #i, slow to insert in the middle), while a Linked List is a treasure-hunt chain of clues on sticky notes anywhere in heap memory: each clue holds data plus the next address pointer.',
    keyTakeaways: [
      'ADT = Type + Function Names + Behaviour (hides implementation: Array vs Linked List behind the same List interface).',
      'Asymptotic bounds: O(g) = worst-case upper ceiling, Omega(g) = best-case lower floor, Theta(g) = tight exact growth; Insertion Sort is O(n) best vs O(n^2) worst.',
      'Self-referential struct: struct Node { int data; Node* next; }; allocated dynamically with new and freed with delete (C: malloc/free).',
      'Singly Linked List gives O(1) front insert; Doubly Linked List adds prev for O(1) two-way unlink; Circular Linked List sets last->next = head (traverse with do..while).',
      'Core Unit 2 List Applications: Sparse Matrix (Triplet [r,c,v] + Fast Transpose), Polynomial Addition (coeff, exp), and Josephus Elimination Circle.',
    ],
    conceptSteps: [
      {
        title: '1. ADT & Asymptotic Complexity (O, Omega, Theta)',
        subtopics: ['ADT Interface vs Implementation', 'Space Complexity S(P) = C + S_P(I)', 'Count Variable & Step-Frequency Table', 'Big-O / Big-Omega / Big-Theta Bounds', 'Transitivity & Transpose Rule', 'Linear O(n) vs Binary Search O(log n)'],
        analogy:
          'An ADT is a car dashboard (steering, brake, gas) — you know WHAT each control does without caring whether the engine runs on petrol or electricity. Asymptotic analysis measures how fast travel time grows as the highway gets longer.',
        explanation:
          'An **Abstract Data Type (ADT)** bundles a data domain, operation names, and behavioral rules while hiding internal storage (for instance, a `List` ADT can be backed by a contiguous array or a pointer-based linked list). Algorithm resource analysis splits into **Space Complexity** `S(P) = C + S_P(I)` — fixed code/scalar space `C` plus instance-dependent space `S_P(I)` such as dynamic buffers or recursion call frames — and **Time Complexity**, derived by summing `steps_per_execution * frequency` via the Count Variable or Table Method. Because machine speeds vary, we drop low-order terms and constant multipliers to classify growth rates as `n` scales: **Big-O** `O(g(n))` gives an asymptotic upper ceiling (`f(n) <= c * g(n)` for `n >= n0`, worst-case bound), **Big-Omega** `Omega(g(n))` gives an asymptotic lower floor (`f(n) >= c * g(n)`, best-case floor), and **Big-Theta** `Theta(g(n))` sandwiches `f(n)` tightly from both sides (`c1 * g(n) <= f(n) <= c2 * g(n)`). All three relations are reflexive and transitive, and obey the **Transpose Rule** (`f = O(g)` if and only if `g = Omega(f)`). A classic payoff is **Binary Search**: halving a sorted `n`-element array every iteration reduces remaining candidates as `n, n/2, n/4, ..., 1`, taking `k = floor(log2(n)) + 1` steps (`O(log n)` time, `O(1)` space), beating Linear Search (`O(n)`). Edge cases include empty arrays (`n == 0`), missing targets, and signed integer overflow in `(low + high) / 2` — always write `low + (high - low) / 2`!',
        snippet: `// Linear Search: O(n) unsorted  |  Binary Search: O(log n) sorted
int binarySearch(const int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
        examples: [
          {
            label: 'Normal Trace: Binary Search O(log n) on Sorted Array',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Index of 25: 3',
            whyItWorks: 'Mid 0..5 hits `a[2]=18 < 25` -> `low=3`; mid 3..5 hits `a[4]=39 > 25` -> `high=3`; mid 3..3 matches `a[3]=25` in just 3 probes.',
          },
          {
            label: 'Edge / Trap Case: Empty Array & Missing Key Overflow Guard',
            code: `#include <iostream>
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
}`,
            expectedOutput: '-1 -1',
            whyItWorks: 'When `n == 0`, `high = -1 < low = 0`, so the loop never reads `a[0]`; when absent, `low` crosses `high` cleanly and returns `-1`.',
          },
          {
            label: 'Interview Scenario: First Occurrence (Lower Bound) With Duplicates',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'First 5 at index: 1',
            whyItWorks: 'Instead of returning immediately on `a[mid] == 5`, saving `ans = mid` and tightening `high = mid - 1` keeps binary-searching left in `O(log n)` time.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'O(g(n))', meaning: 'Big-O: asymptotic UPPER bound (worst-case growth ceiling)' },
          { symbol: 'Omega(g(n))', meaning: 'Big-Omega: asymptotic LOWER bound (best-case floor)' },
          { symbol: 'Theta(g(n))', meaning: 'Big-Theta: tight bound when upper and lower growth match' },
          { symbol: 'low + (high - low) / 2', meaning: 'Safe midpoint formula that avoids signed int overflow' },
        ],
        rememberHook:
          'Big-O = Overhead ceiling, Omega = Optimistic floor, Theta = Tight squeeze! Binary search cuts the phonebook in half every step -> `O(log n)`.',
        checkQuestion: 'Why does `low + (high - low) / 2` prevent signed integer overflow, and what distinguishes `Big-O` from `Big-Theta`? Ready for Topic 2?',
      },
      {
        title: '2. Bubble vs Insertion Sort & Self-Referential Structs',
        subtopics: ['Bubble Sort & Early-Exit Swap Flag', 'Insertion Sort O(n) Best vs O(n^2) Worst', 'Self-Referential struct Node', 'Arrow Operator (->) vs (*ptr).field', 'Dynamic Heap Allocation (new / delete)', 'NULL Sentinel & Memory Leaks'],
        analogy:
          'Insertion Sort arranges playing cards in your hand one card at a time — if the deck is already sorted, each card needs just 1 quick check (`O(n)` best case!). A Linked List node is a scavenger-hunt clue holding a value plus the heap address of the next clue.',
        explanation:
          'Bubble Sort repeatedly compares adjacent pairs and bubbles the largest element to the end in `n - 1` passes (`O(n²)` worst and average; `O(n)` best only if you add an early-exit `swapped` flag). Insertion Sort maintains a sorted left prefix `arr[0..i-1]` and shifts larger elements one slot right until `key = arr[i]` fits in place: on already-sorted input the inner `while` stops immediately (`O(n)` best case), while reverse-sorted input performs `1 + 2 + ... + (n - 1) = n(n - 1)/2` shifts (`O(n²)` worst case, `O(1)` auxiliary space). Unlike arrays, linked structures grow dynamically without copying whole blocks by using a **self-referential struct**: a `struct Node` cannot contain a full `Node` by value (which would require infinite bytes), so it embeds a fixed-size pointer `` `Node* next` `` storing the heap address of the next `Node`. Allocate nodes on the heap with `new Node`, access fields through `` `temp->data` `` (shorthand for `` `(*temp).data` ``), always initialize `` `temp->next = NULL` `` (or `nullptr`) so traversals terminate cleanly instead of chasing garbage addresses, and release nodes with `delete` to prevent memory leaks.',
        snippet: `struct Node {
    int data;
    Node* next;   // self-referential pointer to next Node
};

Node* createNode(int val) {
    Node* temp = new Node;  // Heap allocation (C equivalent: malloc)
    temp->data = val;
    temp->next = NULL;
    return temp;
}`,
        examples: [
          {
            label: 'Normal Trace: Insertion Sort Shifting Key Into Sorted Prefix',
            code: `#include <iostream>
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
}`,
            expectedOutput: '1 4 7 9',
            whyItWorks: 'Each `a[i]` shifts only elements strictly greater than `key` right by one index (`a[j + 1] = a[j]`), keeping Insertion Sort stable and `O(1)` in-place.',
          },
          {
            label: 'Edge / Trap Case: Heap Node Sentinel Initialization & Delete',
            code: `#include <iostream>
using namespace std;

struct Node { int data; Node* next; };

int main() {
    Node* head = new Node{10, NULL};
    head->next = new Node{20, NULL};
    for (Node* cur = head; cur != NULL; cur = cur->next)
        cout << cur->data << " ";
    while (head != NULL) { Node* tmp = head; head = head->next; delete tmp; }
    return 0;
}`,
            expectedOutput: '10 20 ',
            whyItWorks: 'Initializing `next = NULL` stops the `for` loop cleanly after `20`, and saving `tmp` before advancing `head` frees both heap nodes without Use-After-Free.',
          },
          {
            label: 'Interview Scenario: Early-Exit Bubble Sort Pass Counter (O(n) Best)',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Passes on sorted: 1',
            whyItWorks: 'A single pass with zero swaps proves the array is already sorted, terminating Bubble Sort in `O(n)` instead of wasting all `n - 1` passes.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Node* next', meaning: 'Pointer to the same struct type (allowed because pointers always have fixed size)' },
          { symbol: '->', meaning: 'Arrow operator: dereferences pointer and accesses member (`(*temp).data`)' },
          { symbol: 'new Node / delete p', meaning: 'C++ heap allocation & deallocation (replaces `malloc`/`free`)' },
          { symbol: 'NULL', meaning: 'Sentinel pointer indicating end of chain (`0x0`)' },
        ],
        rememberHook:
          'A struct cannot contain a whole copy of itself (infinite size!), so it holds a POINTER to itself: `Node* next`.',
        checkQuestion: 'Why does Insertion Sort run in `O(n)` on sorted input, and why must a self-referential struct store `Node* next` instead of `Node next`? Ready for Topic 3?',
      },
      {
        title: '3. Singly, Doubly, Circular & Cursor Linked Lists',
        subtopics: ['Singly Linked List & FindPrevious', 'Pointer Wiring Order Rule', 'Doubly Linked List O(1) Unlink', 'Circular Linked List (do..while)', 'Cursor Linked List Array Pool', 'Head/Tail/Empty Boundary Guards'],
        analogy:
          'Singly linked = one-way subway line; Doubly linked = two-way avenue with forward and U-turn signs; Circular linked = a roundabout where the last exit loops straight back to Gate 1; Cursor list = numbered lockers simulating pointers inside a static array.',
        explanation:
          'In a **Singly Linked List (SLL)**, front insertion takes `O(1)` (`newNode->next = head; head = newNode`), while deleting an arbitrary key `x` takes `O(n)` because you must walk with `FindPrevious(x)` to rewire the predecessor forward link. Follow the **Golden Wiring Order**: link the NEW node into the chain FIRST before overwriting `head` or `` `prev->next` ``, or you drop the remaining nodes into a permanent memory leak! A **Doubly Linked List (DLL)** adds a `prev` pointer so unlinking a known node `*p` runs in `O(1)` without searching backward — just guard the two boundary cases where `p == head` (`p->prev == NULL`) or `p` is the tail (`p->next == NULL`). A **Circular Linked List (CLL)** connects `tail->next = head`, leaving zero `NULL` links when non-empty; therefore traversals use `do { ... cur = cur->next; } while (cur != head);` after an empty-list `head == NULL` guard, and single-node deletion checks `head->next == head`. Finally, when heap pointers are unavailable (embedded systems or static pools), a **Cursor Linked List** packs nodes into a fixed `cursorspace[]` array of `{ element, next }` indices, using `cursorspace[0].next` as the freelist head (`cursorAlloc` / `cursorFree`).',
        snippet: `struct DNode {
    int data;
    DNode* prev;
    DNode* next;
};

// Unlink middle node p in O(1) when p is neither head nor NULL
void unlinkMiddle(DNode* p) {
    p->prev->next = p->next;
    p->next->prev = p->prev;
    delete p;
}`,
        examples: [
          {
            label: 'Normal Trace: SLL Safe Front Insertion & Traversal',
            code: `#include <iostream>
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
}`,
            expectedOutput: '30 -> 20 -> 10 -> NULL',
            whyItWorks: 'Passing `Node*& head` by reference updates the caller `head`, and wiring `n->next = head` before `head = n` preserves the rest of the chain.',
          },
          {
            label: 'Edge / Trap Case: Doubly Linked Unlink Handling Head & Tail',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'New head: 2 prev=1',
            whyItWorks: 'Checking `if (p->prev)` and `if (p->next)` prevents dereferencing `NULL` when deleting the first (`head`) or last node.',
          },
          {
            label: 'Interview Scenario: Fast/Slow Pointer Middle of SLL in O(n), O(1)',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Middle: 3',
            whyItWorks: 'Moving `fast` 2 steps per 1 step of `slow` lands `slow` at the exact midpoint when `fast` hits the end, requiring only one pass and `O(1)` extra space.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'p->prev->next', meaning: 'Updates the predecessor node so it skips over `p`' },
          { symbol: 'do..while (cur != head)', meaning: 'Visits `head` first, then stops cleanly after circling back' },
          { symbol: 'cursorspace[0]', meaning: 'Head index of unused slots in an array-based Cursor Linked List' },
        ],
        rememberHook:
          'Rule of Order when splicing a node in: wire the NEW node links FIRST, THEN overwrite `head` or `prev->next` — otherwise you lose the rest of the chain forever!',
        checkQuestion: 'Why must a Circular Linked List traversal guard `head == NULL` and use `do..while (cur != head)` instead of `while (cur != NULL)`? Ready for Topic 4?',
      },
      {
        title: '4. Classic List Applications: Sparse Matrix, Polynomials & Josephus',
        subtopics: ['Sparse Matrix Triplet [r, c, v]', 'Naive vs Fast Transpose O(cols + terms)', 'Polynomial Linked List (coeff, exp)', 'Two-Pointer Exponent Merge O(m + n)', 'Josephus Elimination Circle', 'Single-Survivor & k=1 Edge Cases'],
        analogy:
          'Storing a 1000x1000 matrix with 5 non-zero numbers as a full grid is like printing a million-page book for 5 words; a Triplet table stores only those 5 coordinates. Adding two polynomials is a two-finger merge of sorted exponent lists.',
        explanation:
          'Three classic DSA applications showcase why structured lists beat naive grids: (1) **Sparse Matrix Triplet** stores `{totalRows, totalCols, nonZeroCount}` in header row `A[0]` and non-zero `{row, col, val}` entries in `A[1..t]`, shrinking storage from `R * C` to `3 * (t + 1)`. Naive transpose scans all `t` terms for every column in `O(cols * t)`, whereas **Fast Transpose** counts `rowTerms[col]` and computes prefix sums `startPos[col]` so each entry drops directly into its destination index in `O(cols + t)` time! (2) **Polynomial Addition** stores terms sorted by descending exponent `(coeff, exp)` and merges two lists in `O(m + n)` time: copy the higher exponent directly, or add coefficients when exponents match (skipping the term if `coeffSum == 0`!). (3) **Josephus Elimination Circle** links `n` players in a Circular Linked List and walks `k - 1` steps per round (`prev`, `cur`), unlinking `cur` until `cur->next == cur` in `O(n * k)` time (always guarding `n == 1` where zero eliminations occur).',
        snippet: `struct Term {
    int row;
    int col;
    int val;
};

// Triplet row 0 holds metadata: {totalRows, totalCols, nonZeroCount}
// Followed by actual non-zero entries sorted in row-major order.`,
        examples: [
          {
            label: 'Normal Trace: Polynomial Addition Two-Pointer Merge (With Zero Cancel)',
            code: `#include <iostream>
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
}`,
            expectedOutput: '3x^4 4x^3 6x^0 ',
            whyItWorks: 'The `2x^2` and `-2x^2` terms cancel to `0` (`s != 0` skips emitting a zero term), while all other terms merge in one `O(m + n)` pass.',
          },
          {
            label: 'Edge / Trap Case: Fast Transpose O(cols + terms) Prefix Offsets',
            code: `#include <iostream>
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
}`,
            expectedOutput: '(0,1,8) (2,0,5) (2,2,7) ',
            whyItWorks: '`start[col]` precomputes each column bucket start after header row `0`, placing all transposed entries in row-major order in `O(cols + terms)` time.',
          },
          {
            label: 'Interview Scenario: Josephus O(n) Recurrence Cross-Check',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Survivor(n=5, k=3): 4',
            whyItWorks: 'While a Circular List directly lists every eliminated ID in `O(n * k)`, the DP recurrence `pos = (pos + k) % i` predicts the final survivor in `O(n)` time and `O(1)` space.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Triplet[0]', meaning: 'Header record storing matrix dimensions and non-zero element count' },
          { symbol: 'Fast Transpose', meaning: 'Precomputes `startingPos[col]` array to place transposed entries in one pass' },
          { symbol: 'head->next == head', meaning: 'Circular list termination condition: exactly 1 survivor remains' },
        ],
        rememberHook:
          'Triplet Row 0 = Header Meta; Poly Add = Two-finger Merge on exponents; Josephus = Circular List step `k - 1`, unlink `k`-th!',
        checkQuestion: 'How does Fast Transpose avoid scanning all non-zero terms for each column, and what edge cases must Polynomial Addition and Josephus handle? Ready for the memory hooks and challenge?',
      },
    ],
    memoryHooks: [
      {
        question: 'Why does Binary Search require an Array rather than a Singly Linked List for O(log n)?',
        answer: 'Binary search needs O(1) random access to arr[mid]; jumping to mid in a linked list takes O(n) walking!',
      },
      {
        question: 'What happens if you assign head = newNode BEFORE setting newNode->next = head?',
        answer: 'The old list address in head is overwritten, dropping the entire existing list into a permanent memory leak!',
      },
      {
        question: 'In a Sparse Matrix Triplet array, what does row index 0 store?',
        answer: 'Header metadata: A[0].row = total rows, A[0].col = total columns, A[0].val = total non-zero elements.',
      },
    ],
    predictBeforeRun: {
      prompt: 'Trace what happens when inserting `val = 99` at the front of an existing Singly Linked List `head` (currently `10 -> 20 -> NULL`):',
      brokenCode: `void insertFront(Node*& head, int val) {
    Node* n = new Node;
    n->data = val;
    head = n;
    n->next = head;
}`,
      fixedCode: `void insertFront(Node*& head, int val) {
    Node* n = new Node;
    n->data = val;
    n->next = head;
    head = n;
}`,
      options: [
        'Prints 99 10 20',
        'Creates a self-loop 99 -> 99 -> 99... and leaks 10 -> 20 forever',
        'Throws a compile error on n->next = head',
        'Reverses the list to 20 -> 10 -> 99',
      ],
      correctIndex: 1,
      explanation:
        'Setting `head = n` BEFORE `n->next = head` makes `n->next` point back to `n` itself! Every traversal loops forever on 99, while `10 -> 20` is lost with no pointer left.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 1,
        caption: 'Allocate two heap nodes and link head(10) -> second(20) -> head (Circular)',
        codeExcerpt: 'head->next = second; second->next = head;',
        cells: [
          { id: 'head', name: 'head', type: 'Node*', value: '0x2000', address: '0x1000', region: 'stack', pointsTo: 'n1' },
          { id: 'n1', name: 'Node(10)', type: 'Node', value: '{10, next:0x2020}', address: '0x2000', region: 'heap', pointsTo: 'n2' },
          { id: 'n2', name: 'Node(20)', type: 'Node', value: '{20, next:0x2000}', address: '0x2020', region: 'heap', pointsTo: 'n1', note: 'Circular back-edge' },
        ],
        abiNote: 'Circular Linked List has zero NULL pointers when non-empty.',
      },
      {
        step: 2,
        line: 2,
        caption: 'Unlink Node(20) cleanly: redirect head->next to n2->next (0x2000) before delete',
        codeExcerpt: 'head->next = victim->next; delete victim;',
        cells: [
          { id: 'head', name: 'head', type: 'Node*', value: '0x2000', address: '0x1000', region: 'stack', pointsTo: 'n1' },
          { id: 'n1', name: 'Node(10)', type: 'Node', value: '{10, next:0x2000}', address: '0x2000', region: 'heap', pointsTo: 'n1', note: 'head->next == head -> 1 left!' },
          { id: 'n2', name: 'victim', type: 'Node', value: 'FREED', address: '0x2020', region: 'ub', note: 'Returned via delete' },
        ],
      },
    ],
    parsons: {
      prompt: 'Arrange the lines to safely delete the target node matching key in a Singly Linked List (handling front or middle match) without leaking memory:',
      lines: [
        'Node* cur = head; Node* prev = NULL;',
        'while (cur != NULL && cur->data != key) { prev = cur; cur = cur->next; }',
        'if (cur == NULL) return;',
        'if (prev == NULL) head = cur->next; else prev->next = cur->next;',
        'delete cur;',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Track cur and prev together, bail out if not found, bypass cur (updating head if prev is NULL), and delete cur last.',
    },
    challenge: {
      title: 'Circular Linked List: Josephus Circle Simulator',
      prompt:
        'Read two integers `n` and `k` (`n >= 1`, `k >= 1`). Build a **Circular Linked List** of `n` nodes numbered `1` through `n` using a self-referential `struct Node` and `new`. Repeatedly count `k` steps (skip `k - 1` nodes from current, eliminate the `k`-th node with `delete`) until one node remains (`cur->next == cur`). Print the eliminated IDs separated by spaces on the first line (or `Eliminated: none` if `n == 1`) as `Eliminated: 3 1 5 2 4`, and on the second line print `Survivor: X`. Delete the final survivor before exiting so zero bytes leak!',
      starterFiles: {
        'main.cpp': `#include <iostream>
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
`,
      },
      solutionCode: `#include <iostream>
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
`,
      testCases: [
        {
          id: 'tc-1',
          tier: 'basic',
          label: 'Classic Josephus n=5, k=3',
          stdin: '5 3\n',
          expectedStdout: 'Eliminated: 3 1 5 2\nSurvivor: 4',
        },
        {
          id: 'tc-2',
          tier: 'edge',
          label: 'Single person n=1, k=4',
          stdin: '1 4\n',
          expectedStdout: 'Eliminated: none\nSurvivor: 1',
        },
        {
          id: 'tc-3',
          tier: 'stress',
          label: 'Step k=1 sequential sweep (n=6)',
          stdin: '6 1\n',
          expectedStdout: 'Eliminated: 1 2 3 4 5\nSurvivor: 6',
        },
      ],
      localSanitizerCommand: 'g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app',
      bugTag: 'memory-leak',
    },
    auditAi: {
      title: 'Audit AI Code: Circular List Traversal & Deletion Bug',
      context: 'The code tries to print all nodes in a Circular Linked List and free a Singly/Circular list, but hits an infinite loop / UAF.',
      lines: [
        'void printCLL(Node* head) {',
        '    if (head == NULL) return;',
        '    Node* cur = head;',
        '    while (cur != NULL) {',
        '        cout << cur->data << " ";',
        '        cur = cur->next;',
        '    }',
        '}',
      ],
      acceptedLines: [3],
      explanation:
        'A non-empty Circular Linked List NEVER reaches NULL! `while (cur != NULL)` spins forever around the ring. Use `do { cout << cur->data << " "; cur = cur->next; } while (cur != head);` instead.',
      fixSnippet: `do {
    cout << cur->data << " ";
    cur = cur->next;
} while (cur != head);`,
      bugTag: 'dangling-pointer',
    },
    feynman: {
      question:
        'Explain why Insertion Sort beats Bubble Sort on nearly sorted input, and compare Array List vs Singly Linked List vs Doubly Linked List on access time, insertion, and memory.',
      rubricKeywords: ['O(n)', 'shift', 'pointer', 'prev', 'random access', 'O(1)'],
      sampleChecklist: [
        'State Insertion Sort runs in O(n) best-case when already sorted vs Bubble Sort O(n^2) unless flag-optimized.',
        'Arrays give O(1) index lookup via base + i*size, but O(n) middle insert/delete due to shifting.',
        'Linked lists allow O(1) splice with a pointer, but need O(n) sequential traversal to locate an index and extra pointer storage.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Fast/Slow Pointer (Tortoise & Hare) finds the middle of a Singly Linked List or detects a cycle in O(n) time and O(1) space.',
        'Sparse Matrix Fast Transpose builds rowSize[col] and startPos[col] counts so each non-zero jumps directly to its final slot in O(cols + terms).',
        'Polynomial Addition merges two sorted linked lists by comparing expA vs expB just like Merge Sort.',
      ],
      underTheHood: [
        'Every malloc/new block carries hidden heap allocator header metadata (~8-16 bytes) plus pointer alignment, so storing tiny `int`s in a Linked List uses 3-4x more RAM than an int array.',
        'Sequential array scans hit CPU L1 cache prefetching; linked-list pointer chasing scatters across heap pages causing cache misses.',
      ],
    },
  },
  {
    id: 'ch-17',
    chapterNumber: 17,
    trackId: 5,
    title: 'Stacks, Queues, Deques & Priority Queues',
    subtitle: 'LIFO Stacks, Tower of Hanoi, Infix-Postfix, Circular Queue, Deque & Priority Queue',
    mentalModel:
      'A Stack is a vertical Pringles can (Last In, First Out at top), while a Circular Queue is a rotating luggage carousel where rear wraps back to slot 0 using modulo arithmetic.',
    keyTakeaways: [
      'Stack (LIFO): push/pop/peek operate strictly at top (O(1)). Underflow if top == -1; Overflow if top == SIZE - 1.',
      'Recursion runs on the CPU Call Stack using Activation Records (params, locals, return address); Tower of Hanoi takes 2^n - 1 moves.',
      'Infix-to-Postfix & Postfix Evaluation both run in O(N) with a stack; remember opnd2 pops FIRST, opnd1 pops SECOND before opnd1 op opnd2.',
      'Linear Queue wastes freed front slots forever; Circular Queue fixes this using (rear + 1) % CAP == front (one guard slot empty or count tracking).',
      'Deque supports insert/delete at both front and rear (Input/Output Restricted); Priority Queue serves highest-priority element first (O(log n) Binary Heap vs O(n) sorted list).',
    ],
    conceptSteps: [
      {
        title: '1. Stack ADT, Call Frames & Tower of Hanoi',
        subtopics: ['LIFO Stack ADT (push/pop/peek)', 'Array vs Linked Stack O(1) Ops', 'Underflow & Overflow Guards', 'CPU Call Stack & Activation Records', 'Tower of Hanoi 2^n - 1 Derivation', 'Base Case n == 0 Recursion Safety'],
        analogy:
          'A Stack is a vertical Pringles can where only the top chip is reachable. When function A calls B which calls C, the CPU drops a sticky-note Activation Record onto the Call Stack so C knows exact local values and which instruction line to return to.',
        explanation:
          'A **Stack** enforces **LIFO (Last-In, First-Out)**: `push` inserts onto the top, `pop` removes from the top, and `peek` reads the top without removing it — all in strict `O(1)` time. An array-backed stack starts at `top = -1`: popping when `top == -1` triggers **Underflow**, while pushing when `top == CAP - 1` triggers **Overflow**. A linked stack prepends nodes at `head` (`newNode->next = top; top = newNode;`) so capacity grows dynamically until heap exhaustion (`O(1)` time, `O(n)` space). Every recursive function runs on the implicit CPU **Call Stack**, pushing an **Activation Record** (parameters, local variables, return address) per call. **Tower of Hanoi** moves `n` disks from `src` to `dest` via `temp` by solving `n - 1` disks `src -> temp`, moving disk `n` `src -> dest`, and moving `n - 1` `temp -> dest`. Because `T(n) = 2*T(n - 1) + 1` with `T(0) = 0`, expanding yields `1 + 2 + 4 + ... + 2^(n-1) = 2^n - 1` moves (`O(2^n)` time, `O(n)` call-stack space). Always include the `n == 0` base case to avoid infinite recursion and stack overflow.',
        snippet: `void hanoi(int n, char src, char dest, char temp) {
    if (n == 0) return;
    hanoi(n - 1, src, temp, dest);   // move top n-1 out of the way
    cout << "Move disk " << n << " from " << src << " to " << dest << endl;
    hanoi(n - 1, temp, dest, src);   // stack n-1 onto destination
}`,
        examples: [
          {
            label: 'Normal Trace: Array Stack Push, Peek & LIFO Pop Sequence',
            code: `#include <iostream>
using namespace std;

int main() {
    int st[4], top = -1;
    st[++top] = 10; st[++top] = 20; st[++top] = 30;
    cout << "Peek: " << st[top] << " | Pop order: ";
    while (top >= 0) cout << st[top--] << " ";
    return 0;
}`,
            expectedOutput: 'Peek: 30 | Pop order: 30 20 10 ',
            whyItWorks: 'Pre-increment `++top` places each item at `0, 1, 2`, and post-decrement `top--` yields items in strict Last-In, First-Out order.',
          },
          {
            label: 'Edge / Trap Case: Underflow & Overflow Guarded Array Stack',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Underflow Overflow Top=8',
            whyItWorks: 'Checking `top == -1` before decrementing and `top == CAP - 1` before incrementing blocks out-of-bounds reads/writes on `st[-1]` and `st[2]`.',
          },
          {
            label: 'Interview Scenario: Tower of Hanoi Move Count & 2-Disk Trace',
            code: `#include <iostream>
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
}`,
            expectedOutput: '1:A->B 2:A->C 1:B->C | Total=3',
            whyItWorks: 'For `n = 2`, recursion executes `2^2 - 1 = 3` moves, never placing a larger disk onto a smaller one.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'top == -1', meaning: 'Stack empty condition (underflow guard before `pop`)' },
          { symbol: '2^n - 1', meaning: 'Exact minimum moves required by Tower of Hanoi for `n` disks' },
          { symbol: 'Activation Record', meaning: 'Stack frame holding return address, arguments, and local variables' },
        ],
        rememberHook:
          'Hanoi 3-step chant: "n-1 from S to T, biggest S to D, n-1 from T to D!" — total moves = `2^n - 1`.',
        checkQuestion: 'Why does Tower of Hanoi take `2^n - 1` moves yet only `O(n)` call-stack space at any moment? Ready for Topic 2?',
      },
      {
        title: '2. Balanced Brackets, Infix-to-Postfix & RPN Evaluation',
        subtopics: ['Balanced Parentheses Matching', 'Precedence & Associativity Rules', 'Infix-to-Postfix Shunting Stack', 'Right-Associative ^ Exception', 'Postfix RPN Evaluation Order (opnd2 First)', 'Single-Pass O(N) Time & Space'],
        analogy:
          'Humans write `3 + 4 * 2` (operators in the middle, needing parentheses); calculators love Postfix `3 4 2 * +` because operands meet their operators immediately left-to-right with zero parentheses!',
        explanation:
          'Three foundational stack algorithms all run in `O(N)` time and `O(N)` worst-case stack space because each token is pushed and popped at most once: (1) **Balanced Brackets** pushes opening symbols `(`, `[`, `{` and on any closing symbol verifies the stack is non-empty and its top matches the matching opener before popping — checking `st.empty()` at the end catches unclosed openers! (2) **Infix-to-Postfix** emits operands immediately, pushes `(`, pops until `(` on `)` (discarding both), and when scanning an operator `op` pops any stacked operator with higher precedence — or equal precedence if `op` is left-associative (`+`, `-`, `*`, `/`), while skipping equal-precedence pop for right-associative `^` — before pushing `op`, then flushes remaining operators. (3) **Postfix (RPN) Evaluation** pushes numeric operands and on an operator pops the RIGHT operand `opnd2` FIRST and the LEFT operand `opnd1` SECOND, computes `opnd1 op opnd2`, and pushes the result. Reversing `opnd1` and `opnd2` breaks non-commutative `-` and `/`, and integer division by zero must be guarded.',
        snippet: `// Postfix evaluation: WATCH THE POP ORDER for '-' and '/'!
int opnd2 = pop();   // top of stack is ALWAYS the RIGHT operand
int opnd1 = pop();   // second item is the LEFT operand
int res = 0;
if (tok == '-') res = opnd1 - opnd2;
else if (tok == '/') res = opnd1 / opnd2;
push(res);`,
        examples: [
          {
            label: 'Normal Trace: Infix-to-Postfix + Evaluation of (2+3)*4',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Postfix: 23+4*',
            whyItWorks: '`(` traps `+` inside the sub-expression until `)` flushes `+` into `23+`, then `*` waits for `4` and flushes at the end.',
          },
          {
            label: 'Edge / Trap Case: Pop Order on Non-Commutative Subtraction & Division',
            code: `#include <iostream>
using namespace std;

int main() {
    int st[10], top = -1;
    st[++top] = 8; // pushed first -> LEFT operand (opnd1)
    st[++top] = 2; // pushed second -> RIGHT operand (opnd2)
    int opnd2 = st[top--];
    int opnd1 = st[top--];
    cout << "8 2 - => " << (opnd1 - opnd2) << ", 8 2 / => " << (opnd1 / opnd2) << "\\n";
    return 0;
}`,
            expectedOutput: '8 2 - => 6, 8 2 / => 4',
            whyItWorks: 'Because `2` was pushed after `8`, the first pop yields `opnd2 = 2` and the second pop yields `opnd1 = 8`, computing `8 - 2 = 6` rather than `-6`.',
          },
          {
            label: 'Interview Scenario: Next Greater Element via Monotonic Stack O(n)',
            code: `#include <iostream>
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
}`,
            expectedOutput: '5 10 10 -1 ',
            whyItWorks: 'Every index enters and leaves the stack at most once, resolving each waiting element as soon as a larger value arrives in `O(n)` total time.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'opnd2 then opnd1', meaning: 'For `"8 2 -"`, `2` was pushed last so `2` pops first -> compute `8 - 2 = 6`' },
          { symbol: 'prec(stackTop) >= prec(op)', meaning: 'Left-associative operators (`+ - * /`) pop equal-or-higher precedence first' },
        ],
        rememberHook:
          'Top of stack is RIGHTY (`opnd2`)! Swap `opnd1` and `opnd2` on subtraction/division and `8 2 -` turns into `-6`!',
        checkQuestion: 'Why does the Shunting algorithm use `>=` for `+ - * /` yet strictly `>` for right-associative `^`, and why does `opnd2` pop before `opnd1`? Ready for Topic 3?',
      },
      {
        title: '3. Linear vs Circular Queue & FCFS Scheduling',
        subtopics: ['FIFO Queue Operations', 'Linear Queue False-Full Trap', 'Circular Queue Modulo Wrap (% CAP)', 'Sentinel Empty/Full State (-1 Reset)', 'Count-Based vs 1-Guard-Slot Full Check', 'FCFS Turnaround & Waiting Time'],
        analogy:
          'A straight ticket queue moves toward the back wall until `rear` hits the end even if 4 front seats just emptied! Bend the queue into a circular carousel (`% CAP`) and `rear` wraps back to index `0` cleanly.',
        explanation:
          'A **Queue** enforces **FIFO (First-In, First-Out)**: `enqueue` inserts at `rear` and `dequeue` removes from `front` in `O(1)` time (`O(CAP)` space). A naive linear array queue increments `front++` on dequeue and `rear++` on enqueue; once `rear == CAP - 1`, it reports full even if slots `0..front-1` are empty (unless you shift all elements in `O(n)`). A **Circular Queue (Ring Buffer)** wraps both pointers using `(idx + 1) % CAP` in `O(1)` with zero shifting. With `-1` empty sentinel (`front = rear = -1`), enqueue sets `front = 0` on the first item, full is `(rear + 1) % CAP == front`, and dequeue resets `front = rear = -1` when `front == rear` (the last item leaves!). Alternatively, tracking `size` lets you use all `CAP` slots without sacrificing a guard slot. In OS **FCFS CPU Scheduling**, a ready queue processes arrivals in order: Completion Time `CT`, Turnaround Time `TAT = CT - AT`, and Waiting Time `WT = TAT - BT`.',
        snippet: `const int CAP = 5;
int cq[CAP], front = -1, rear = -1;

bool isFull()  { return (rear + 1) % CAP == front; }
bool isEmpty() { return front == -1; }

void enqueue(int x) {
    if (isFull()) return;
    if (isEmpty()) front = 0;
    rear = (rear + 1) % CAP;
    cq[rear] = x;
}`,
        examples: [
          {
            label: 'Normal Trace: Circular Queue Wrap-Around Reuse of Freed Slots',
            code: `#include <iostream>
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
}`,
            expectedOutput: '10 20 30 40',
            whyItWorks: 'After `10` leaves index `0`, `enqueue(40)` computes `r = (2 + 1) % 3 = 0` and reuses slot `0` without shifting `20` or `30`.',
          },
          {
            label: 'Edge / Trap Case: Resetting front = rear = -1 on Last Dequeue',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'isEmpty=1 isFull=0',
            whyItWorks: 'Without resetting `f = r = -1` when `f == r`, `f` advances to `1` while `r` stays `0`, falsely triggering `(r + 1) % CAP == f` (Full!) on an empty queue.',
          },
          {
            label: 'Interview Scenario: FCFS Queue Waiting & Turnaround Times',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Total WT: 8',
            whyItWorks: 'Jobs finish at `4, 7, 9`, giving Turnaround Times `4, 6, 7` and Waiting Times `0 + 3 + 5 = 8`.',
          },
        ],
        symbolBreakdown: [
          { symbol: '(rear + 1) % CAP == front', meaning: 'Circular queue is full when next `rear` slot collides with `front`' },
          { symbol: 'front == rear == -1', meaning: 'Reset both indices to `-1` when the last item dequeues' },
          { symbol: 'TAT = CT - AT', meaning: 'CPU Turnaround Time = Completion Time minus Arrival Time' },
        ],
        rememberHook:
          'Whenever an array queue needs wrap-around, think `% CAP`! Reset `front = rear = -1` when the last item leaves.',
        checkQuestion: 'Why does a Circular Queue reset `front = rear = -1` when `front == rear` during dequeue, and how does `% CAP` prevent `O(n)` shifting? Ready for Topic 4?',
      },
      {
        title: '4. Deque & Priority Queue Variants',
        subtopics: ['Double-Ended Queue (Deque) 4 Ops', 'Input-Restricted vs Output-Restricted', 'Circular Backward Wrap ((idx - 1 + CAP) % CAP)', 'Ascending vs Descending Priority Queue', 'Array/List vs Binary Heap Trade-offs', 'Sliding Window Max Monotonic Deque'],
        analogy:
          'A Deque is a two-door train car where passengers enter or exit from either front or rear, while an ER Triage Priority Queue lets critical patients jump straight to the front regardless of arrival time.',
        explanation:
          'A **Deque (Double-Ended Queue)** supports `insertFront`, `insertRear`, `deleteFront`, and `deleteRear` all in `O(1)` time using a circular array or doubly linked list. Watch the backward wrap trap in a circular array: decrementing `front` at `0` in C++ gives `-1 % CAP == -1`, so always write `(front - 1 + CAP) % CAP`! Variants restrict one end: **Input-Restricted Deque** allows insertion at ONE end (`rear`) and deletion at BOTH; **Output-Restricted Deque** allows deletion at ONE end (`front`) and insertion at BOTH. A **Priority Queue (PQ)** serves the minimum-key (**Ascending PQ**) or maximum-key (**Descending PQ**) element first rather than strict FIFO: an unsorted list gives `O(1)` insert and `O(n)` extract, a sorted list flips that to `O(n)` insert and `O(1)` extract, while a **Binary Heap** balances both at `O(log n)` insert/extract and `O(1)` peek.',
        snippet: `// Priority Queue complexity trade-off (Ascending / Descending):
// Unsorted Array/List: O(1) push, O(n) extractMin
// Sorted Array/List:   O(n) push, O(1) extractMin
// Binary Heap:         O(log n) push, O(log n) extractMin, O(1) peek`,
        examples: [
          {
            label: 'Normal Trace: Circular Deque Front & Rear Operations',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Front=10 Rear=30',
            whyItWorks: '`pushFront(10)` wraps `f` safely from `0` to `(0 - 1 + 5) % 5 = 4`, placing `10` ahead of `20` and `30` in `O(1)`.',
          },
          {
            label: 'Edge / Trap Case: C++ Negative Modulo Trap on Backward Wrap',
            code: `#include <iostream>
using namespace std;

int main() {
    int CAP = 5, front = 0;
    int buggy = (front - 1) % CAP;         // -1 in C++ -> UB array index!
    int safe  = (front - 1 + CAP) % CAP;   // 4 -> valid circular index!
    cout << "buggy=" << buggy << " safe=" << safe << "\\n";
    return 0;
}`,
            expectedOutput: 'buggy=-1 safe=4',
            whyItWorks: 'C++ `%` preserves the dividend sign (`-1 % 5 == -1`), so adding `+ CAP` before `% CAP` keeps backward wrap indices in `[0, CAP - 1]`.',
          },
          {
            label: 'Interview Scenario: Sliding Window Maximum Using Monotonic Deque O(n)',
            code: `#include <iostream>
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
}`,
            expectedOutput: '3 3 5 5 ',
            whyItWorks: 'Popping expired indices from the front and dominated smaller values from the back keeps the current window maximum at `dq.front()` in `O(n)` total time.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Input-Restricted', meaning: '1 insert end (`rear`), 2 delete ends (`front` & `rear`)' },
          { symbol: 'Output-Restricted', meaning: '2 insert ends (`front` & `rear`), 1 delete end (`front`)' },
          { symbol: '(front - 1 + CAP) % CAP', meaning: 'Safe backward circular wrap preventing `-1` array index in C++' },
        ],
        rememberHook:
          'IN-put restricted = 1 IN; OUT-put restricted = 1 OUT! Always add `+ CAP` before `% CAP` when moving `front` backward.',
        checkQuestion: 'Why does a Binary Heap Priority Queue beat both unsorted and sorted arrays for mixed push/extract workloads, and why does backward circular wrap need `+ CAP`? Ready for the memory hooks and challenge?',
      },
    ],
    memoryHooks: [
      {
        question: 'In a Circular Queue with capacity CAP (1-slot guard), how do you test if it is FULL?',
        answer: '(rear + 1) % CAP == front.',
      },
      {
        question: 'Evaluating postfix `9 3 /`, which popped value is the dividend and which is the divisor?',
        answer: '3 pops first (opnd2 = divisor), 9 pops second (opnd1 = dividend), computing opnd1 / opnd2 = 9 / 3 = 3.',
      },
      {
        question: 'How many total moves does Tower of Hanoi take for n = 4 disks?',
        answer: '2^4 - 1 = 15 moves.',
      },
    ],
    predictBeforeRun: {
      prompt: 'What does this Postfix Evaluator compute for `"5 2 - 4 *"`?',
      brokenCode: `// Suppose code mistakenly writes: push(opnd2 - opnd1) on '-'
int b = pop(); // 2
int a = pop(); // 5
push(b - a);   // WRONG order!
// then multiplies by 4`,
      fixedCode: `int opnd2 = pop(); // 2
int opnd1 = pop(); // 5
push(opnd1 - opnd2); // 5 - 2 = 3`,
      options: [
        '12',
        '-12 (because b - a computed 2 - 5 = -3 before * 4)',
        '7',
        'Stack underflow',
      ],
      correctIndex: 1,
      explanation:
        'Popping `2` then `5` and computing `b - a` gives `2 - 5 = -3`, so multiplying by `4` yields `-12` instead of `(5 - 2) * 4 = 12`!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 1,
        caption: 'Infix `(2+3)*4` -> scan `2`, `+`, `3`: operands go straight to output `23`, `+` waits on opStack',
        codeExcerpt: 'opStack = ["(", "+"]; postfix = "23";',
        cells: [
          { id: 'op0', name: 'opStack[0]', type: 'char', value: "'('", address: '0x3000', region: 'stack' },
          { id: 'op1', name: 'opStack[1]', type: 'char', value: "'+'", address: '0x3001', region: 'stack', note: 'top = 1' },
          { id: 'out', name: 'postfix', type: 'string', value: '"23"', address: '0x4000', region: 'heap' },
        ],
      },
      {
        step: 2,
        line: 2,
        caption: 'Hit `)` -> pop `+` to output and discard `(`, then `*` enters empty stack; final flush -> `23+4*`',
        codeExcerpt: 'while (top != "(") out += pop(); pop();',
        cells: [
          { id: 'op0', name: 'opStack[0]', type: 'char', value: "'*'", address: '0x3000', region: 'stack', note: 'top = 0' },
          { id: 'out', name: 'postfix', type: 'string', value: '"23+4*"', address: '0x4000', region: 'heap', note: 'Evaluates to (2+3)*4 = 20' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the steps inside the Infix-to-Postfix loop when the scanned token `ch` is an operator (+, -, *, /):',
      lines: [
        'while (top >= 0 && opStack[top] != \'(\' && prec(opStack[top]) >= prec(ch)) {',
        '    postfix += opStack[top--];',
        '}',
        'opStack[++top] = ch;',
      ],
      correctOrder: [0, 1, 2, 3],
      hint: 'Pop all higher-or-equal precedence operators before `(` first, close the loop, then push the new operator.',
    },
    challenge: {
      title: 'Stack Lab: Infix-to-Postfix Converter & Evaluator',
      prompt:
        'Read one whitespace-free arithmetic expression containing single-digit operands (`0`-`9`), `+`, `-`, `*`, `/`, `(`, and `)`. First verify parentheses are balanced using a stack: if unbalanced, print `Error: Unbalanced` and exit. Otherwise convert the infix expression to postfix using a character stack, print `Postfix: <expr>`, then evaluate the postfix expression using an integer stack and print `Result: <val>`.',
      starterFiles: {
        'main.cpp': `#include <iostream>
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
`,
      },
      solutionCode: `#include <iostream>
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
`,
      testCases: [
        {
          id: 'tc-1',
          tier: 'basic',
          label: 'Precedence + parentheses (2+3)*4-6/2',
          stdin: '(2+3)*4-6/2\n',
          expectedStdout: 'Postfix: 23+4*62/-\nResult: 17',
        },
        {
          id: 'tc-2',
          tier: 'edge',
          label: 'Unbalanced closing bracket',
          stdin: '(8+2)*3)\n',
          expectedStdout: 'Error: Unbalanced',
        },
        {
          id: 'tc-3',
          tier: 'stress',
          label: 'Nested non-commutative ops ((9-3)*(4+2))/6',
          stdin: '((9-3)*(4+2))/6\n',
          expectedStdout: 'Postfix: 93-42+*6/\nResult: 6',
        },
      ],
      localSanitizerCommand: 'g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app',
      bugTag: 'signed-overflow',
    },
    auditAi: {
      title: 'Audit AI Code: Circular Queue Full vs Wrap Bug',
      context: 'The Circular Queue uses `(rear + 1) % maxSize`, yet enqueue fails or overwrites front on wrap-around.',
      lines: [
        'void enqueue(int q[], int& front, int& rear, int maxSize, int val) {',
        '    if ((rear + 1) % maxSize == front) { cout << "Full" << endl; return; }',
        '    if (front == -1) front = 0;',
        '    rear = rear + 1;',
        '    q[rear] = val;',
        '}',
      ],
      acceptedLines: [3],
      explanation:
        'Line 4 updates `rear = rear + 1;` without `% maxSize`, so once `rear` reaches `maxSize - 1`, incrementing writes out of bounds into `q[maxSize]` instead of wrapping back to `0`!',
      fixSnippet: 'rear = (rear + 1) % maxSize;',
      bugTag: 'signed-overflow',
    },
    feynman: {
      question:
        'Why does a simple array Queue waste slots after dequeues, how does a Circular Queue solve it, and why do calculators prefer Postfix over Infix?',
      rubricKeywords: ['modulo', 'wrap', 'front', 'rear', 'parentheses', 'precedence'],
      sampleChecklist: [
        'Linear queues advance front past slots 0..front-1 and hit rear == SIZE - 1 even when slots sit empty at the front.',
        'Circular Queue wraps indices cleanly with (idx + 1) % CAP in O(1) without shifting elements.',
        'Postfix eliminates parentheses and precedence ambiguity so a single O(N) stack scan evaluates the whole expression.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Monotonic Stack finds Next Greater Element or Largest Rectangle in Histogram in O(n) time.',
        'Sliding Window Maximum uses a Monotonic Deque (insert/delete both ends) to maintain current window max in O(1) amortized per element.',
        'Implement a Queue using Two Stacks (inbox + outbox) -> amortized O(1) enqueue & dequeue.',
      ],
      underTheHood: [
        'Lock-free SPSC (Single-Producer Single-Consumer) audio and network rings in OS kernels are literally Circular Queues using atomic head/tail modulo power-of-2 capacity (`& (CAP - 1)`).',
      ],
    },
  },
  {
    id: 'ch-18',
    chapterNumber: 18,
    trackId: 5,
    title: 'Trees, Traversals, BST, AVL & Heaps',
    subtitle: 'Catalan Counts, DFS/BFS Traversals, BST Insert/Delete, AVL 4 Rotations & Heap Sort',
    mentalModel:
      'Think of a Binary Search Tree as an upside-down sorted hierarchy (left < root < right), an AVL tree as a strict self-balancing tightrope walker (|HL - HR| <= 1), and a Heap as a corporate tournament bracket packed tightly inside a flat array.',
    keyTakeaways: [
      'A tree with N nodes has N - 1 edges. Binary trees of n nodes form Catalan C(2n,n)/(n+1) unlabeled shapes (x n! labeled); max nodes at height H (levels) is 2^H - 1.',
      '4 Traversals: Preorder (Root-L-R: copy tree/prefix), Inorder (L-Root-R: sorted BST output!), Postorder (L-R-Root: delete nodes bottom-up/postfix), Level-Order (BFS via Queue).',
      'BST Delete has 3 cases: 0 children (delete leaf), 1 child (bypass), 2 children (copy Inorder Successor/Predecessor and delete that duplicate).',
      'AVL Trees keep BalanceFactor = height(L) - height(R) in {-1, 0, +1} via 4 rotations: Single Outside (LL -> Right, RR -> Left) and Double Inside (LR -> Left-then-Right, RL -> Right-then-Left).',
      'Binary Heap in array[0..n-1]: left = 2i+1, right = 2i+2, parent = (i-1)/2, leaves start at n/2. Build Max-Heap is O(N) bottom-up; Heap Sort is O(N log N) in-place.',
    ],
    conceptSteps: [
      {
        title: '1. Tree Terminology, Formulas & Binary Tree Shapes',
        subtopics: ['N Nodes -> N - 1 Edges', 'Height H & Max Nodes 2^H - 1', 'Full vs Perfect vs Complete vs Skewed', 'Catalan Number C(2n,n)/(n+1)', 'Left-Child Right-Sibling Representation', '0-Indexed Array Heap Formulas'],
        analogy:
          'Unlike nature, computer science trees grow upside-down from Root at level 0 down to Leaves; a General N-ary Tree compresses cleanly into a 2-pointer Binary Tree using First-Child on the left and Next-Sibling on the right.',
        explanation:
          'Every connected acyclic **Tree** with `N` nodes has exactly `N - 1` edges (every non-root node owns one parent edge). Using node-level height `H` (empty = `0`, single root = `1`), level `L` holds at most `2^(L - 1)` nodes and a Binary Tree of height `H` holds at most `2^H - 1` nodes — giving minimum height `floor(log2(N)) + 1` (`O(log N)`). Know the four classic shapes: **Full (Strictly Binary)** (every node has `0` or `2` children), **Perfect** (all leaves sit at identical depth, `N = 2^H - 1`), **Complete** (all levels full except possibly the bottom, filled strictly left-to-right so an array stores it with zero gaps!), and **Skewed** (every node has `1` child, degrading to an `O(N)` linked list). Distinct unlabeled binary trees on `n` nodes follow the **Catalan Number** `C(2n, n) / (n + 1)` (`n = 3 -> 5`, `n = 4 -> 14`; multiply by `n!` for labeled trees). Any General Tree converts to a Binary Tree via **Left-Child Right-Sibling**, while a Complete Binary Tree maps directly into `array[0..n-1]` using `left = 2*i + 1`, `right = 2*i + 2`, `parent = (i - 1) / 2` (with leaves starting at index `n / 2`).',
        snippet: `// Array Binary Heap index formulas (0-indexed array of size n):
int leftChild(int i)  { return 2 * i + 1; }
int rightChild(int i) { return 2 * i + 2; }
int parentIdx(int i)  { return (i - 1) / 2; }
// First leaf sits at index (n / 2), so internal nodes are 0 .. (n/2 - 1)`,
        examples: [
          {
            label: 'Normal Trace: Array-Backed Complete Binary Tree Children & Parent',
            code: `#include <iostream>
using namespace std;

int main() {
    int tree[] = {50, 30, 70, 20, 40, 60}; // n = 6
    int i = 1; // value 30
    cout << "Node=" << tree[i]
         << " Parent=" << tree[(i - 1) / 2]
         << " Left=" << tree[2 * i + 1]
         << " Right=" << tree[2 * i + 2] << "\\n";
    return 0;
}`,
            expectedOutput: 'Node=30 Parent=50 Left=20 Right=40',
            whyItWorks: 'In a 0-indexed Complete Binary Tree, level-order packing guarantees `2*i + 1` and `2*i + 2` locate exact children in `O(1)` without storing any pointers.',
          },
          {
            label: 'Edge / Trap Case: Catalan Count & First Leaf Boundary (n = 0, 1, 3)',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'C(0)=1 C(3)=5 firstLeaf(n=1)=0',
            whyItWorks: '`catalan(0) = 1` (the empty tree), `catalan(3) = 5` distinct 3-node shapes, and for `n = 1` index `n / 2 = 0` is already a leaf (zero internal nodes!).',
          },
          {
            label: 'Interview Scenario: Left-Child Right-Sibling General Tree Traversal',
            code: `#include <iostream>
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
}`,
            expectedOutput: '1 2 3 4 ',
            whyItWorks: '`child` descends to the first child while `sibling` walks horizontally across siblings, representing arbitrary-degree trees with just two pointers per node.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'C(2n,n)/(n+1)', meaning: 'Catalan number of unlabeled binary trees with `n` nodes (`n = 3 -> 5` trees)' },
          { symbol: '2*i + 1, 2*i + 2', meaning: '0-based Complete Binary Tree child formulas inside a flat array' },
          { symbol: 'Left-Child Right-Sibling', meaning: 'Turns any N-ary general tree into a standard 2-pointer binary node' },
        ],
        rememberHook:
          'N nodes -> N - 1 edges; Catalan counts binary shapes; Complete trees pack flat into `2i+1`, `2i+2` with zero pointers!',
        checkQuestion: 'Why does a Complete Binary Tree require zero pointers when stored in an array, and how many unlabeled trees exist for `n = 3` nodes? Ready for Topic 2?',
      },
      {
        title: '2. DFS Traversals (Pre/In/Post), BFS & BST Operations',
        subtopics: ['Preorder / Inorder / Postorder DFS', 'Level-Order BFS via Queue', 'BST Property (Left < Node < Right)', 'BST Search & Min/Max O(h)', 'BST Delete 0 / 1 / 2 Children', 'Postorder Safe Tree Destruction'],
        analogy:
          'Preorder introduces the boss before the team; Inorder reads keys sorted left-to-right; Postorder cleans up the children before freeing the parent; Level-Order sweeps floor-by-floor with a queue.',
        explanation:
          'Depth-First Search traverses a binary tree in three permutations of Root (`V`), Left (`L`), and Right (`R`): **Preorder (`V-L-R`)** copies or serializes structure, **Inorder (`L-V-R`)** visits BST keys in ascending sorted order, and **Postorder (`L-R-V`)** evaluates expression trees or frees memory bottom-up (deleting parent BEFORE children causes Use-After-Free!). **Level-Order (BFS)** uses a FIFO Queue to visit depth by depth (`O(N)` time, `O(W)` max-width space). A **Binary Search Tree (BST)** enforces `Left < Node < Right` everywhere: search, `findMin` (follow `left`), `findMax` (follow `right`), and insert take `O(h)` time — `O(log N)` balanced, degrading to `O(N)` on skewed sorted input. **BST Deletion** has three cases: `0` children (delete leaf, return `NULL`), `1` child (return the lone non-NULL child to bypass the node), and `2` children (locate the **Inorder Successor** — leftmost node in `root->right` — copy its key into `root->key`, then recursively delete that duplicate successor, which has at most `1` right child!).',
        snippet: `Node* deleteBST(Node* root, int key) {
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
}`,
        examples: [
          {
            label: 'Normal Trace: BST Inorder Sorted Output & Level-Order BFS',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'In: 20 30 40 50 70 | BFS: 50 30 70 20 40 ',
            whyItWorks: 'Inorder (`L-V-R`) emits sorted keys `20..70`, while the FIFO queue emits level 0 (`50`), level 1 (`30 70`), and level 2 (`20 40`).',
          },
          {
            label: 'Edge / Trap Case: Deleting Root With 2 Children & Skewed Empty Guard',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'New root: 60 right=70',
            whyItWorks: 'The Inorder Successor `60` has `left == NULL`, so copying `60` to `r->key` and deleting `60` from `r->right` keeps the BST invariant intact.',
          },
          {
            label: 'Interview Scenario: Validate BST Using Range Bounds (minVal, maxVal)',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Valid BST? 0',
            whyItWorks: 'Propagating strict `(lo, hi)` bounds catches deep violations like `25` sitting inside the left subtree of `20`, using `LLONG_MIN/MAX` to avoid `INT_MIN/MAX` edge collisions.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'succ->left != NULL', meaning: 'Finds smallest node in right subtree (Inorder Successor)' },
          { symbol: 'Inorder (L-V-R)', meaning: 'Always emits BST keys in sorted ascending order in `O(N)`' },
          { symbol: 'Postorder (L-R-V)', meaning: 'Frees children BEFORE parent so `delete` never causes Use-After-Free' },
        ],
        rememberHook:
          '2-child BST delete trick: steal the value of the smallest kid on your RIGHT (`succ`), then delete the duplicate! And always free trees in Postorder.',
        checkQuestion: 'Why is checking only `root->left->key < root->key < root->right->key` insufficient to validate a BST, and how does 2-child BST deletion pick a replacement? Ready for Topic 3?',
      },
      {
        title: '3. AVL Trees: Balance Factor & 4 Rotations (LL, RR, LR, RL)',
        subtopics: ['Skewed BST Degeneration Problem', 'Balance Factor BF = H(L) - H(R)', 'Single Outside Rotations (LL, RR)', 'Double Inside Rotations (LR, RL)', 'Child-Before-Parent Height Update', 'Guaranteed O(log N) Height'],
        analogy:
          'When a BST leans like the Tower of Pisa (`|HL - HR| > 1`), an AVL tree snaps the spine straight with a 1-step Outside Rotation (LL or RR) or a 2-step Inside Zig-Zag Rotation (LR or RL).',
        explanation:
          'Inserting sorted keys `10, 20, 30, ...` into a plain BST builds a skewed chain with `O(N)` lookup. An **AVL Tree** restores `O(log N)` worst-case height by enforcing **Balance Factor** `BF = height(left) - height(right)` in `{-1, 0, +1}` at every node (`height(NULL) = 0`). After inserting or deleting recursively, unwind upward, refresh heights, and inspect `BF`: (1) `BF == +2` means **Left-heavy** — if `BF(node->left) >= 0` (or `key < node->left->key`), it is **LL** so perform a single **Right Rotation**; if `BF(node->left) < 0` (zig-zag), it is **LR** so Left-rotate `node->left` first, then Right-rotate `node`. (2) `BF == -2` means **Right-heavy** — if `BF(node->right) <= 0`, it is **RR** so perform a single **Left Rotation**; if `BF(node->right) > 0`, it is **RL** so Right-rotate `node->right` first, then Left-rotate `node`. Crucially, inside `rotateRight(y)`, `y` drops to become `x->right`, so you MUST call `updateHeight(y)` BEFORE `updateHeight(x)` — otherwise `x` reads `y`\'s stale pre-rotation height! Each rotation takes `O(1)` time.',
        snippet: `Node* rotateRight(Node* y) {
    Node* x = y->left;
    Node* T2 = x->right;
    x->right = y;      // x rises as new subtree root
    y->left = T2;      // T2 stays cleanly between x and y
    updateHeight(y);   // always update lower child y BEFORE new root x!
    updateHeight(x);
    return x;
}`,
        examples: [
          {
            label: 'Normal Trace: AVL LL Insertion (30 -> 20 -> 10) Fixed by Right Rotation',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Root=20 L=10 R=30 H=2',
            whyItWorks: 'Single Right Rotation lifts `20` to root with `10` left and `30` right, dropping tree height from `3` down to `2` with all balance factors `0`.',
          },
          {
            label: 'Edge / Trap Case: LR Double Rotation (30 -> 10 -> 20 Zig-Zag)',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'LR Root=20 L=10 R=30',
            whyItWorks: 'A single Right Rotation on an LR zig-zag leaves the tree tilted right; Left-rotating `10` first converts LR into LL, then Right-rotating `30` balances it.',
          },
          {
            label: 'Interview Scenario: Preserving Inner Subtree T2 During Rotation',
            code: `#include <iostream>
using namespace std;

struct AVL { int k; AVL *l, *r; };

int main() {
    // Before rotateRight(30): x=20 has right child T2=25 (between 20 and 30!)
    AVL t2{25, NULL, NULL}, n10{10, NULL, NULL}, n20{20, &n10, &t2}, n30{30, &n20, NULL};
    AVL* y = &n30; AVL* x = y->l; AVL* T2 = x->r;
    x->r = y; y->l = T2;
    cout << "New root=" << x->k << ", 30's left=" << y->l->k << "\\n";
    return 0;
}`,
            expectedOutput: "New root=20, 30's left=25",
            whyItWorks: 'Because `20 < 25 < 30`, detaching `T2 (25)` from `20->right` and re-attaching it to `30->left` preserves strict BST ordering across the rotation.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'BF = H(L) - H(R)', meaning: '`+2` means Left-heavy (LL or LR); `-2` means Right-heavy (RR or RL)' },
          { symbol: 'updateHeight(y) first', meaning: '`y` dropped below `x`, so `y` height must refresh before `x` recalculates' },
        ],
        rememberHook:
          'LL tilts left -> pull RIGHT; RR tilts right -> pull LEFT; LR/RL zig-zags -> straighten child FIRST, then pull root!',
        checkQuestion: 'Why must `updateHeight(y)` run before `updateHeight(x)` inside `rotateRight(y)`, and why does an LR case require two rotations? Ready for Topic 4?',
      },
      {
        title: '4. Heaps, Reheap Up/Down & Heap Sort O(N log N)',
        subtopics: ['Heap Order vs BST Order', 'Reheap Up (Insert O(log N))', 'Reheap Down / maxHeapify (O(log N))', 'Bottom-Up Build-Heap O(N) Proof', 'In-Place Heap Sort O(N log N), O(1) Space', 'Stability & Cache Trade-offs'],
        analogy:
          'In a Max-Heap tournament bracket, every parent must beat both children — inserting drops a rookie at the bottom leaf and promotes upward (Reheap Up), while extracting the winner drops a leaf to index 0 and sinks downward (Reheap Down).',
        explanation:
          'Unlike a BST (`Left < Root < Right`), a **Binary Heap** enforces only **Heap Order**: in a Max-Heap `a[parent] >= a[child]` (and `<=` in a Min-Heap), guaranteeing `O(1)` peek at the extremum at index `0`. Inserting appends at `a[n]` and swaps with `(i - 1) / 2` (**Reheap Up**) in `O(log N)` worst-case time. Extracting swaps `a[0]` with `a[n - 1]`, decrements `n`, and sinks index `0` toward its larger child (**Reheap Down** / `maxHeapify`) in `O(log N)`. Crucially, building a heap bottom-up by calling `maxHeapify` from the last non-leaf `i = n / 2 - 1` down to `0` runs in **`O(N)` linear time** (not `O(N log N)`) because half the nodes are leaves (`0` work), a quarter sit 1 step above leaves, and `sum(h / 2^h) <= 2`! **Heap Sort** builds the Max-Heap (`O(N)`), then loops `end = n - 1` down to `1` swapping `a[0]` with `a[end]` and calling `maxHeapify(a, end, 0)`, giving guaranteed `O(N log N)` worst-case time and `O(1)` extra space (note: Heap Sort is **not stable**, and guards `n <= 1` cleanly).',
        snippet: `void maxHeapify(int a[], int n, int i) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) {
        int tmp = a[i]; a[i] = a[largest]; a[largest] = tmp;
        maxHeapify(a, n, largest);
    }
}`,
        examples: [
          {
            label: 'Normal Trace: Bottom-Up Build Max-Heap & Full Heap Sort',
            code: `#include <iostream>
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
}`,
            expectedOutput: '1 3 4 5 10 ',
            whyItWorks: 'Building the Max-Heap (`[10, 5, 3, 4, 1]`) takes `O(N)` and extracting `a[0]` to `a[end]` `n - 1` times sorts in-place in `O(N log N)`.',
          },
          {
            label: 'Edge / Trap Case: Reheap Up Insert & n=1 Single-Element Boundary',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Max=40 size=2',
            whyItWorks: 'The `i > 0` guard stops `Reheap Up` cleanly at root `0` without computing `(-1) / 2` on a single-element heap.',
          },
          {
            label: 'Interview Scenario: Streaming K-th Largest Element Using Min-Heap O(N log K)',
            code: `#include <iostream>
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
}`,
            expectedOutput: '2-th largest: 5',
            whyItWorks: 'Keeping a Min-Heap capped at size `K` discards smaller elements in `O(log K)` per item, leaving the `K`-th largest element sitting at `minH.top()`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'n / 2 - 1 down to 0', meaning: 'Last non-leaf node down to root builds Max-Heap in `O(N)`' },
          { symbol: 'O(N log N)', meaning: 'Worst-case Heap Sort complexity (unlike QuickSort `O(N²)`)' },
        ],
        rememberHook:
          'BST checks `Left < Root < Right` (sorted lookup). Heap only checks `Parent >= Kids` (instant max/min peek at index `0`!).',
        checkQuestion: 'Why is bottom-up `buildHeap` `O(N)` instead of `O(N log N)`, and why do we use a Min-Heap (not Max-Heap) of size `K` for streaming `K`-th largest? Ready for the memory hooks and challenge?',
      },
    ],
    memoryHooks: [
      {
        question: 'If an AVL node has BF = +2 and its left child has BF = -1, which rotation fixes it?',
        answer: 'LR (Left-Right Double Rotation): Left-rotate the left child first, then Right-rotate the root.',
      },
      {
        question: 'In a heap stored in array `a[0..9]`, what is the parent index of node `i = 7`?',
        answer: '(7 - 1) / 2 = 3.',
      },
      {
        question: 'Which traversal safely deletes every node of a binary tree without touching freed pointers?',
        answer: 'Postorder (Left, Right, then delete Root last)!',
      },
    ],
    predictBeforeRun: {
      prompt: 'When calling `rotateRight(y)`, why MUST `updateHeight(y)` run BEFORE `updateHeight(x)`?',
      brokenCode: `x->right = y;
y->left = T2;
updateHeight(x); // computed using STALE height of y!
updateHeight(y);`,
      fixedCode: `x->right = y;
y->left = T2;
updateHeight(y); // y is now child of x -> update child first
updateHeight(x); // x now reads fresh height of y`,
      options: [
        'Order does not matter',
        '`y` became a child of `x`, so updating `x` first uses `y`\'s stale pre-rotation height and leaves AVL balance factors wrong!',
        'Compile error because x is a pointer',
        'Both heights always stay equal',
      ],
      correctIndex: 1,
      explanation:
        'After rotating right, `y` sits inside `x->right`. If `x` updates its height before `y` updates its own, `x` reads `y`\'s old height and corrupts future BalanceFactor checks!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 1,
        caption: 'Insert `30, 20, 10` into AVL: node 30 hits BF = +2 (LL outside case)',
        codeExcerpt: 'BF(30) = H(20->10) - H(NULL) = 2 - 0 = +2',
        cells: [
          { id: 'n30', name: 'Node(30)', type: 'AVLNode', value: 'BF=+2, H=3', address: '0x2000', region: 'heap', pointsTo: 'n20', note: 'UNBALANCED (LL)' },
          { id: 'n20', name: 'Node(20)', type: 'AVLNode', value: 'BF=+1, H=2', address: '0x2020', region: 'heap', pointsTo: 'n10' },
          { id: 'n10', name: 'Node(10)', type: 'AVLNode', value: 'BF=0, H=1', address: '0x2040', region: 'heap' },
        ],
      },
      {
        step: 2,
        line: 2,
        caption: 'Single Right Rotation lifts `20` as root with `10` left and `30` right (all BF = 0)',
        codeExcerpt: 'root = rotateRight(node30);',
        cells: [
          { id: 'n20', name: 'Node(20)', type: 'AVLNode', value: 'BF=0, H=2', address: '0x2020', region: 'heap', note: 'New balanced root' },
          { id: 'n10', name: 'Node(10)', type: 'AVLNode', value: 'BF=0, H=1', address: '0x2040', region: 'heap' },
          { id: 'n30', name: 'Node(30)', type: 'AVLNode', value: 'BF=0, H=1', address: '0x2000', region: 'heap' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines for in-place Max-Heap Sort (`heapSort(int a[], int n)`) after `maxHeapify` is defined:',
      lines: [
        'for (int i = n / 2 - 1; i >= 0; i--) maxHeapify(a, n, i);',
        'for (int end = n - 1; end > 0; end--) {',
        '    int tmp = a[0]; a[0] = a[end]; a[end] = tmp;',
        '    maxHeapify(a, end, 0);',
        '}',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'First build the max-heap bottom-up from n/2 - 1 down to 0, then repeatedly swap a[0] to a[end] and re-heapify root 0 over size `end`.',
    },
    challenge: {
      title: 'BST Lab: Build, Delete Node & Compute Traversals + Height',
      prompt:
        'Read `n`, followed by `n` integers to insert into a Binary Search Tree (ignore duplicates if any), then read one key `delKey` to delete from the BST using standard 0/1/2-child deletion (Inorder Successor for 2 children). Print three lines:\n`Inorder:` followed by space-separated keys (or ` empty` if tree is empty),\n`Preorder:` followed by space-separated keys (or ` empty`),\n`Height: X` using **node-level height** (`empty tree = 0`, single leaf = `1`).\nFree all remaining nodes using Postorder deletion before exiting.',
      starterFiles: {
        'main.cpp': `#include <iostream>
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
`,
      },
      solutionCode: `#include <iostream>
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
`,
      testCases: [
        {
          id: 'tc-1',
          tier: 'basic',
          label: 'Delete 2-child root (50) with Inorder Successor 60',
          stdin: '7\n50 30 70 20 40 60 80\n50\n',
          expectedStdout: 'Inorder: 20 30 40 60 70 80\nPreorder: 60 30 20 40 70 80\nHeight: 3',
        },
        {
          id: 'tc-2',
          tier: 'edge',
          label: 'Delete sole node leaving empty tree',
          stdin: '1\n42\n42\n',
          expectedStdout: 'Inorder: empty\nPreorder: empty\nHeight: 0',
        },
        {
          id: 'tc-3',
          tier: 'stress',
          label: 'Delete 1-child node + unbalanced branch',
          stdin: '6\n10 5 15 12 20 18\n15\n',
          expectedStdout: 'Inorder: 5 10 12 18 20\nPreorder: 10 5 18 12 20\nHeight: 3',
        },
      ],
      localSanitizerCommand: 'g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app',
      bugTag: 'dangling-pointer',
    },
    auditAi: {
      title: 'Audit AI Code: Postorder Cleanup Use-After-Free',
      context: 'The destructor helper tries to recursively free every node in a BST, but causes Use-After-Free.',
      lines: [
        'void destroyTree(Node* root) {',
        '    if (root == NULL) return;',
        '    delete root;',
        '    destroyTree(root->left);',
        '    destroyTree(root->right);',
        '}',
      ],
      acceptedLines: [2],
      explanation:
        'Calling `delete root` in Preorder (line 3) frees the node BEFORE reading `root->left` and `root->right` on lines 4-5 (Use-After-Free!). Free children FIRST (Postorder), then `delete root` last.',
      fixSnippet: `destroyTree(root->left);
destroyTree(root->right);
delete root;`,
      bugTag: 'dangling-pointer',
    },
    feynman: {
      question:
        'Why do AVL rotations keep BST search O(log n), and what happens to BST delete when a node has two children?',
      rubricKeywords: ['BalanceFactor', 'skewed', 'O(log n)', 'successor', 'predecessor', 'rotation'],
      sampleChecklist: [
        'An unbalanced BST degenerates to a skewed O(n) list on sorted inserts; AVL restores |H_L - H_R| <= 1 in O(1) rotations so height stays O(log n).',
        'Deleting a 2-child node copies the Inorder Successor (min of right subtree) or Inorder Predecessor (max of left subtree) and deletes the duplicate leaf/1-child node.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Validate BST: pass `(minBound, maxBound)` recursively instead of checking only immediate left/right children.',
        'K-th Largest / Streaming Top-K: maintain a Min-Heap of fixed size K in O(N log K).',
        'Lowest Common Ancestor (LCA) in BST: follow both keys together until they split left vs right.',
      ],
      underTheHood: [
        'Databases use B+ Trees (wide fan-out nodes sized to 4KB/16KB disk pages) instead of binary AVL trees so 100 million keys resolve in just 3-4 disk reads.',
      ],
    },
  },
  {
    id: 'ch-19',
    chapterNumber: 19,
    trackId: 5,
    title: 'Hashing, Graphs, Topological Sort, MST & Dijkstra',
    subtitle: 'Open Addressing & Chaining, Adjacency Matrix/List, Kahn DAG Sort, Prim/Kruskal & Shortest Path',
    mentalModel:
      'Hashing turns any key into an O(1) array locker number with a backup plan for collisions; Graphs map networks where Kahn counts prerequisites, Prim/Kruskal wire all cities cheaply, and Dijkstra finds the fastest route when all roads have non-negative cost.',
    keyTakeaways: [
      'Hash table size M should be prime! Load factor alpha = keys / M. Separate Chaining stores linked lists per bucket; Open Addressing probes inside the table.',
      'Probing trade-offs: Linear Probing (h + i)%M suffers Primary Clustering; Quadratic (h + i^2)%M avoids primary runs (Secondary Clustering); Double Hashing (h1 + i*h2)%M uses a non-zero step h2 = R - (k % R).',
      'Graph Representations: Adjacency Matrix uses O(V^2) space (O(1) edge check, great for dense graphs); Adjacency List uses O(V + E) space (best for sparse graphs).',
      'Topological Sort (DAG only!) via Kahn Algorithm counts indegree[], repeatedly outputs indegree-0 vertices and decrements neighbors in O(V + E) — if visited < V, a cycle exists!',
      'MST (|V|-1 edges) grows greedily via Prim (best for dense) or sorted-edge Union-Find Kruskal (best for sparse). Dijkstra computes single-source shortest paths ONLY for non-negative edge weights.',
    ],
    conceptSteps: [
      {
        title: '1. Hash Functions & Collision Resolution (Chaining vs Probing)',
        subtopics: ['Modulo, Mid-Square & Fold Hashing', 'Load Factor alpha = keys / M', 'Separate Chaining (Buckets)', 'Linear Probing & Primary Clustering', 'Quadratic Probing (h + i^2) % M', 'Double Hashing h2 = R - (k % R)'],
        analogy:
          'A Hash Function maps student IDs directly to locker slots in `O(1)`. When two IDs hash to locker #3, Separate Chaining hangs a basket of nodes on locker #3, while Open Addressing walks down the hallway checking backup lockers until one is empty.',
        explanation:
          'Hash tables achieve `O(1)` average lookup/insert (`O(n)` worst-case if all keys collide). Classic hash functions include **Modulo Division** `k % M` (pick prime `M` so keys distribute evenly), **Mid-Square** (square `k` and extract middle digits), **Fold Shift / Fold Boundary** (split key digits into chunks and sum), and **Key Offset** (`floor(k / M)`). Performance tracks **Load Factor** `alpha = keys / M`: **Separate Chaining** links colliding keys in per-bucket lists (tolerates `alpha > 1`, costs extra node pointers), whereas **Open Addressing** probes inside the array (needs `alpha < 0.7`, plus tombstone markers on deletion so searches do not stop prematurely!). Probe strategies differ sharply: **Linear Probing** `(h + i) % M` clumps adjacent filled slots into long blocks (**Primary Clustering**); **Quadratic Probing** `(h + i*i) % M` breaks linear runs, though keys sharing a home bucket still follow identical probe trails (**Secondary Clustering**; requires prime `M` and `alpha <= 0.5` to guarantee finding a slot); **Double Hashing** `(h1 + i * h2) % M` eliminates both by making step size key-dependent via `h2 = R - (k % R)` (prime `R < M`), which stays in `[1..R]` and NEVER returns `0`!',
        snippet: `int doubleHashProbe(int table[], int M, int R, int key) {
    int h1 = key % M;
    int h2 = R - (key % R);       // guaranteed in [1 .. R], NEVER 0!
    for (int i = 0; i < M; i++) {
        int idx = (h1 + i * h2) % M;
        if (table[idx] == -1) return idx;   // -1 marks empty slot
    }
    return -1;
}`,
        examples: [
          {
            label: 'Normal Trace: Linear Probing vs Double Hashing Collision Slot',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Linear slot of 24: 5 (24) | Double Hash slot of 24: 4 (24)',
            whyItWorks: 'All three keys collide at bucket `3`: Linear Probing packs `3, 4, 5` into one contiguous cluster, while Double Hashing jumps by `h2(17)=3` to `6` and `h2(24)=1` to `4`.',
          },
          {
            label: 'Edge / Trap Case: Tombstone Marker Needed on Open-Addressing Delete',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Found 21 past deleted slot? 1',
            whyItWorks: 'If deleting `16` wrote `-1` instead of tombstone `-2`, searching for `21` would halt at slot `2` and falsely report "not found"!',
          },
          {
            label: 'Interview Scenario: Two-Sum in O(n) Expected Time With Hash Table',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Indices: 0 1',
            whyItWorks: 'Checking `seen.count(target - a[i])` replaces the `O(n²)` inner scan with an `O(1)` average hash lookup.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'R - (key % R)', meaning: 'Second hash step (prime `R < M`) guaranteed `>= 1` so probing never stalls on `h1`' },
          { symbol: 'Primary Clustering', meaning: 'Adjacent filled blocks grow together under Linear Probing, slowing searches' },
          { symbol: 'alpha = keys / M', meaning: 'Load factor; chaining works even with `alpha > 1`, open addressing degrades near `1.0`' },
        ],
        rememberHook:
          'Never let Double Hashing `h2` return `0`! `R - (k % R)` or `1 + (k % R)` guarantees movement.',
        checkQuestion: 'Why does Double Hashing fail if `h2(k) = k % R`, and why must Open Addressing use tombstones instead of resetting deleted slots to EMPTY? Ready for Topic 2?',
      },
      {
        title: '2. Graph Representations & Topological Sort (Kahn DAG Algorithm)',
        subtopics: ['Directed/Undirected & Weighted Graphs', 'Adjacency Matrix O(V^2) vs Adj List O(V + E)', 'Directed Acyclic Graph (DAG)', 'Kahn Indegree Queue Algorithm', 'O(V + E) Complexity Derivation', 'Cycle Detection via Visited Count < V'],
        analogy:
          'Course prerequisites form a Directed Acyclic Graph (DAG): you can only enroll in a class once every prerequisite pointing into it is finished — meaning its remaining unmet prerequisite count (`indegree`) hits `0`.',
        explanation:
          'A graph `G = (V, E)` stores connections in two standard ways: an **Adjacency Matrix** `adj[V][V]` checks whether edge `(u, v)` exists in `O(1)` but costs `O(V²)` memory and `O(V²)` traversal (best for dense graphs); an **Adjacency List** `vector<vector<int>> adj(V)` takes `O(V + E)` memory and visits neighbors in `O(V + E)` (best for sparse graphs). A **Topological Sort** linearly orders a **DAG** so every directed edge `u -> v` places `u` before `v`. **Kahn Algorithm** computes `indegree[v]` for every vertex, pushes all `indegree == 0` vertices into a FIFO Queue, and repeatedly pops `u`, appends `u` to `order`, decrements `indegree[v]` for each outgoing neighbor `v`, and pushes `v` once `indegree[v] == 0`. Every vertex enters the queue at most once and every edge is relaxed once, yielding `O(V + E)` time and `O(V)` queue/indegree space. Edge case: if `order.size() < V` when the queue empties (including an empty queue at start when every vertex has `indegree >= 1`), the graph contains a **cycle** and has NO valid topological order!',
        snippet: `// Kahn's Topological Sort (O(V + E) with Adjacency List + Queue)
while (!q.empty()) {
    int u = q.front(); q.pop();
    order.push_back(u);
    for (int i = 0; i < (int)adj[u].size(); i++) {
        int v = adj[u][i];
        indegree[v]--;
        if (indegree[v] == 0) q.push(v);
    }
}
// If ((int)order.size() != V) -> Graph contains a cycle (not a DAG)!`,
        examples: [
          {
            label: 'Normal Trace: Kahn DAG Topological Sort on 4-Course Prerequisite Graph',
            code: `#include <iostream>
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
}`,
            expectedOutput: '0 1 2 3 ',
            whyItWorks: 'Only course `0` starts with `indegree == 0`; unlocking `0` drops `1` and `2` to `0`, and finishing both unlocks `3` in `O(V + E)`.',
          },
          {
            label: 'Edge / Trap Case: Cycle Detection When order.size() < V',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Cycle detected!',
            whyItWorks: 'Every node inside a directed cycle waits on another cycle node (`indegree >= 1`), so `q` empties with `done = 0 < V`.',
          },
          {
            label: 'Interview Scenario: Course Schedule Feasibility With Disconnected Component',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Can finish all courses: 1',
            whyItWorks: 'Seeding `q` with ALL initial `indeg == 0` vertices handles disconnected components automatically in one `O(V + E)` pass.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'indegree[v]', meaning: 'Number of incoming edges (unmet prerequisites) still pointing into `v`' },
          { symbol: 'order.size() != V', meaning: 'Proves a cycle trapped remaining nodes with `indegree > 0`' },
        ],
        rememberHook:
          'No DAG, no Topo Sort! Leftover nodes after Kahn Queue empties (`count < V`) = Cycle Proof.',
        checkQuestion: 'When do you choose an Adjacency List over an Adjacency Matrix, and how does Kahn Algorithm prove a directed graph contains a cycle? Ready for Topic 3?',
      },
      {
        title: '3. Minimum Spanning Tree: Prim vs Kruskal (Greedy)',
        subtopics: ['Spanning Tree |V| - 1 Edges Property', 'Cut Property Intuition', 'Prim Algorithm (Dense Graphs)', 'Kruskal Algorithm (Sparse Graphs)', 'Disjoint Set Union-Find (Path Compression)', 'Disconnected Graph & Cycle Guards'],
        analogy:
          'To connect `V` towns with fiber cable at minimum total cost and zero redundant loops (`V - 1` cables): Prim plants a seed in Town 0 and grows one outward tree, while Kruskal sorts every cable from cheapest up and skips any cable whose endpoints are already connected.',
        explanation:
          'A **Spanning Tree** connects all `|V|` vertices of an undirected connected graph using exactly `|V| - 1` edges and zero cycles; a **Minimum Spanning Tree (MST)** minimizes the sum of edge weights. Both greedy algorithms work by the **Cut Property** (the cheapest edge crossing any partition of vertices is always safe for an MST): **Prim Algorithm** maintains one growing tree starting from an arbitrary vertex and repeatedly picks the cheapest edge connecting a visited vertex to an unvisited vertex (`O(V²)` using an adjacency matrix scan, or `O(E log V)` with a min-heap — ideal for dense graphs). **Kruskal Algorithm** sorts all `E` edges ascending (`O(E log E)`), then iterates through edges and adds `(u, v)` only if `findSet(u) != findSet(v)` via **Disjoint Set Union-Find** (with path compression and union by rank/size, each `find`/`union` is `O(alpha(V))`, nearly `O(1)`), stopping early once `edgesUsed == V - 1` — ideal for sparse graphs. Edge case: if fewer than `V - 1` edges are added, the input graph is disconnected (only a spanning forest exists).',
        snippet: `// MST Summary Check:
// Vertices = V  -->  MST ALWAYS selects exactly (V - 1) edges!
// Kruskal edge check via Union-Find:
// if (findSet(u) != findSet(v)) { unionSet(u, v); mstCost += w; }`,
        examples: [
          {
            label: 'Normal Trace: Kruskal MST With Path-Compressed Union-Find',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'MST Cost=19 Edges=3',
            whyItWorks: 'Sorting picks `(2,3,4)`, `(0,3,5)`, skips `(0,2,6)` because `findRoot(0)==findRoot(2)`, and adds `(0,1,10)` to reach `V - 1 = 3` edges (`4 + 5 + 10 = 19`).',
          },
          {
            label: 'Edge / Trap Case: Disconnected Graph Detection (used < V - 1)',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'No Spanning Tree (Disconnected)',
            whyItWorks: 'Checking `used == V - 1` after processing all edges detects disconnected graphs where only a partial spanning forest can be built.',
          },
          {
            label: 'Interview Scenario: Prim Min-Heap MST Selection Step',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Prim MST Cost=3',
            whyItWorks: 'Skipping already-visited stale entries (`if (vis[u]) continue;`) ensures Prim adds edges `0-2 (1)` and `2-1 (2)` for total `3` in `O(E log V)`.',
          },
        ],
        symbolBreakdown: [
          { symbol: '|V| - 1 edges', meaning: 'Adding one more edge creates a cycle; removing one disconnects the graph' },
          { symbol: 'findSet(u) != findSet(v)', meaning: 'Guards against adding an edge whose endpoints are already connected' },
        ],
        rememberHook:
          'Prim = Plant 1 seed & grow tree; Kruskal = Keep cheapest edges globally (skip cycles via Union-Find)!',
        checkQuestion: 'Why does Prim shine on dense graphs while Kruskal shines on sparse graphs, and how does `findSet(u) != findSet(v)` prevent cycles? Ready for Topic 4?',
      },
      {
        title: '4. Dijkstra Single-Source Shortest Path (Non-Negative Weights)',
        subtopics: ['Greedy Distance Locking Intuition', 'Edge Relaxation Formula', 'O(V^2) Dense vs O(E log V) Heap', 'INF + Weight Overflow Guard', 'Stale Heap Entry Skip', 'Why Negative Edges Break Dijkstra'],
        analogy:
          'Imagine water flooding out from `src` along pipes whose lengths match edge weights: the next dry town reached earliest (`min dist[u]`) can be locked in permanently because no detour through non-negative pipes can ever arrive sooner.',
        explanation:
          '**Dijkstra Algorithm** finds shortest paths from a single source `src` to every vertex in `O(V²)` (adjacency matrix scan for dense graphs) or `O((V + E) log V)` (min-heap for sparse graphs), using `O(V)` distance/visited arrays. Initialize `dist[src] = 0` and all others to `INF`. Each round, pick the unvisited vertex `u` with minimum `dist[u]` and lock `visited[u] = true`. Then **relax** every outgoing edge `(u, v, w)`: if `dist[u] != INF` and `dist[u] + w < dist[v]`, update `dist[v] = dist[u] + w`. Two critical edge cases: (1) guard `dist[u] != INF` (or use `INF = 1e9` with `long long` sums) to prevent signed integer overflow on `INF + w`; (2) **never run Dijkstra when negative edge weights exist** — once `u` is locked, a later negative edge could discover a cheaper path into `u` and Dijkstra would ignore it (use Bellman-Ford `O(V * E)` instead). With `priority_queue`, skip stale popped pairs via `if (d > dist[u]) continue;`.',
        snippet: `// Edge relaxation step inside Dijkstra:
if (!visited[v] && dist[u] != INF && dist[u] + weight < dist[v]) {
    dist[v] = dist[u] + weight;
}`,
        examples: [
          {
            label: 'Normal Trace: Dijkstra O(E log V) Shortest Paths With Shortcut Relaxation',
            code: `#include <iostream>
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
}`,
            expectedOutput: '0 2 5 6 ',
            whyItWorks: 'Locking `1` at `dist=2` relaxes `2` from `8` down to `5`, which then relaxes `3` from `12` down to `6` via `0->1->2->3`.',
          },
          {
            label: 'Edge / Trap Case: Disconnected Vertex INF Guard & Stale Entry Skip',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    const int INF = 1000000000;
    int dist[3] = {0, 4, INF}; // vertex 2 is unreachable
    int u = 2, w = 5;
    if (dist[u] != INF && dist[u] + w < dist[1]) dist[1] = dist[u] + w;
    cout << "dist[1]=" << dist[1] << " dist[2]=" << (dist[2] == INF ? "INF" : "ok") << "\\n";
    return 0;
}`,
            expectedOutput: 'dist[1]=4 dist[2]=INF',
            whyItWorks: 'Checking `dist[u] != INF` (and breaking early in O(V^2) Dijkstra when `dist[u] == INF`) prevents `INF + w` overflow on unreachable components.',
          },
          {
            label: 'Interview Scenario: Network Delay Time (Max of Shortest Paths)',
            code: `#include <iostream>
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
}`,
            expectedOutput: 'Broadcast time=3',
            whyItWorks: 'Signal reaches node `1` at `t=1` and node `2` via `0->1->2` at `t=3`, so `max(dist[]) = 3` is the time all nodes receive the packet.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'dist[u] != INF', meaning: 'Prevents integer overflow when adding weight to an unreachable `INF` node' },
          { symbol: 'if (d > dist[u]) continue;', meaning: 'Discards outdated priority-queue duplicates in `O(1)` instead of relaxing twice' },
          { symbol: 'Non-negative only', meaning: 'Greedy lock assumes path lengths never shrink later' },
        ],
        rememberHook:
          'Dijkstra = Greedy water flood (`O(V²)` or `O(E log V)`), strictly NON-NEGATIVE weights only!',
        checkQuestion: 'Why does Dijkstra break if any edge has negative weight, and why is `if (d > dist[u]) continue;` essential in heap-based Dijkstra? Ready for the memory hooks and challenge?',
      },
    ],
    memoryHooks: [
      {
        question: 'Why does Double Hashing use `h2(k) = R - (k % R)` instead of `k % R`?',
        answer: 'Because `k % R` returns 0 whenever k is a multiple of R, leaving probe offset 0 stuck on the same colliding slot forever!',
      },
      {
        question: 'What happens in Kahn Topological Sort if `visitedCount < V` when the queue empties?',
        answer: 'The directed graph contains a cycle, so no valid topological ordering exists!',
      },
      {
        question: 'How many edges are in any Minimum Spanning Tree of a connected graph with 9 vertices and 25 edges?',
        answer: 'V - 1 = 8 edges.',
      },
    ],
    predictBeforeRun: {
      prompt: 'Trace Dijkstra on directed graph `0->1 (w=5)`, `0->2 (w=10)`, `2->1 (w=-8)`. Why does Dijkstra produce the WRONG shortest distance to vertex `1`?',
      brokenCode: `// Round 1 picks u=0 -> sets dist[1]=5, dist[2]=10
// Round 2 picks min unvisited u=1 (dist=5), marks visited[1]=true!
// Round 3 picks u=2 (dist=10) -> sees 2->1 (-8): 10 + (-8) = 2 < 5`,
      fixedCode: `// Standard Dijkstra refuses/breaks on negative edges because Round 2 already locked visited[1]=true at dist=5.
// Use Bellman-Ford when negative weights can exist.`,
      options: [
        'It prints dist[1] = 2 accurately',
        'Dijkstra locks vertex 1 at cost 5 before discovering the negative shortcut 0->2->1 (cost 2)!',
        'It enters an infinite loop',
        'Prim fixes it automatically',
      ],
      correctIndex: 1,
      explanation:
        'Because Dijkstra greedily finalizes the smallest unvisited distance (`dist[1] = 5`), it assumes no later path through `2` (currently at `10`) can ever shrink below `5` — which fails when edge `2 -> 1` has negative weight `-8`!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 1,
        caption: 'Hash Table M=7 Linear Probing insert {10, 17}: 10%7=3 fills slot 3; 17%7=3 collides -> probes (3+1)%7 = slot 4',
        codeExcerpt: 'h(10)=3 -> slot[3]=10; h(17)=3 busy -> slot[4]=17',
        cells: [
          { id: 's3', name: 'table[3]', type: 'int', value: '10', address: '0x500C', region: 'heap', note: 'Home bucket for both' },
          { id: 's4', name: 'table[4]', type: 'int', value: '17', address: '0x5010', region: 'heap', note: '1 collision probe (Primary Cluster)' },
        ],
      },
      {
        step: 2,
        line: 2,
        caption: 'Dijkstra from src=0: lock min unvisited u=1 (dist=2), relax 1->2 (w=3) -> dist[2] drops from 8 to 5',
        codeExcerpt: 'if (dist[1] + 3 < dist[2]) dist[2] = 5;',
        cells: [
          { id: 'd0', name: 'dist[0]', type: 'int', value: '0 (locked)', address: '0x6000', region: 'stack' },
          { id: 'd1', name: 'dist[1]', type: 'int', value: '2 (locked)', address: '0x6004', region: 'stack' },
          { id: 'd2', name: 'dist[2]', type: 'int', value: '5 (was 8)', address: '0x6008', region: 'stack', note: 'Relaxed via 0->1->2' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines for Kahn Topological Sort (DAG) after `indegree[]` has been filled and `0`-indegree vertices pushed to `q`:',
      lines: [
        'int count = 0;',
        'while (!q.empty()) {',
        '    int u = q.front(); q.pop(); count++;',
        '    for (int i = 0; i < (int)adj[u].size(); i++) {',
        '        if (--indegree[adj[u][i]] == 0) q.push(adj[u][i]);',
        '    }',
        '}',
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6],
      hint: 'Initialize count, loop while queue is non-empty, pop u and increment count, then decrement neighbor indegrees pushing zeros.',
    },
    challenge: {
      title: 'Graph Shortest Path: Dijkstra Solver (Classic C++ & <vector>)',
      prompt:
        'Read `V`, `E`, and starting vertex `src` (`0`-indexed vertices `0 .. V-1`), followed by `E` directed weighted edges `u v w` (where `w >= 0`). Run **Dijkstra Algorithm** to compute shortest distances from `src` to every vertex `0 .. V-1`. Print one line:\n`Distances:` followed by space-separated distances for `0 .. V-1`, printing `INF` for any unreachable vertex (example: `Distances: 0 2 5 INF`). Guard against `INF + w` overflow!',
      starterFiles: {
        'main.cpp': `#include <iostream>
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
`,
      },
      solutionCode: `#include <iostream>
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
`,
      testCases: [
        {
          id: 'tc-1',
          tier: 'basic',
          label: '4-node weighted graph with relaxation shortcut',
          stdin: '4 5 0\n0 1 2\n0 2 8\n1 2 3\n1 3 10\n2 3 1\n',
          expectedStdout: 'Distances: 0 2 5 6',
        },
        {
          id: 'tc-2',
          tier: 'edge',
          label: 'Disconnected unreachable vertex prints INF',
          stdin: '4 2 0\n0 1 4\n1 2 6\n',
          expectedStdout: 'Distances: 0 4 10 INF',
        },
        {
          id: 'tc-3',
          tier: 'stress',
          label: 'Non-zero source vertex (src=2) & parallel edge min',
          stdin: '5 6 2\n2 0 7\n2 1 1\n1 3 2\n1 3 9\n3 4 3\n0 4 20\n',
          expectedStdout: 'Distances: 7 1 0 3 6',
        },
      ],
      localSanitizerCommand: 'g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app',
      bugTag: 'signed-overflow',
    },
    auditAi: {
      title: 'Audit AI Code: Double Hashing Zero-Offset Stall',
      context: 'The table has size M = 11. Keys like 10 crash into an infinite probe cycle or stay trapped on one bucket.',
      lines: [
        'int probe(int table[], int key) {',
        '    int h1 = key % 11;',
        '    int h2 = key % 5;',
        '    for (int i = 0; i < 11; i++) {',
        '        int idx = (h1 + i * h2) % 11;',
        '        if (table[idx] == -1) return idx;',
        '    }',
        '    return -1;',
        '}',
      ],
      acceptedLines: [2],
      explanation:
        'When `key` is a multiple of 5 (e.g., `10` or `25`), line 3 computes `h2 = key % 5 = 0`! Every iteration evaluates `(h1 + i * 0) % 11 = h1`, re-checking the exact same occupied slot 11 times. Use `5 - (key % 5)` or `1 + (key % 5)`.',
      fixSnippet: 'int h2 = 5 - (key % 5);',
      bugTag: 'uninitialized-var',
    },
    feynman: {
      question:
        'Compare Separate Chaining vs Linear Probing vs Double Hashing, and distinguish Topological Sort, MST (Prim/Kruskal), and Dijkstra by what problem each solves.',
      rubricKeywords: ['clustering', 'chaining', 'DAG', 'spanning tree', 'non-negative', 'shortest path'],
      sampleChecklist: [
        'Chaining puts linked buckets outside the table; Linear Probing scans linearly (Primary Clustering); Double Hashing adds non-zero second hash h2(k) to spread probes.',
        'Topological Sort orders a DAG so prerequisites come first (O(V+E), detects cycles).',
        'Prim & Kruskal build a minimum-weight Spanning Tree of V-1 edges connecting all vertices; Dijkstra finds shortest paths from one source on non-negative edges.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Two-Sum / Subarray Sum = K uses a Hash Map for O(1) complement lookups.',
        'Course Schedule I/II is directly Kahn Topological Sort (detect cycle / return ordering).',
        'Network Delay Time is Dijkstra Single-Source Shortest Path returning max(dist[]).',
      ],
      underTheHood: [
        'Modern C++ STL unordered_map uses Separate Chaining (buckets of singly-linked nodes) and rehashes into a ~2x larger prime/power bucket array whenever load factor > max_load_factor (1.0).',
        'Dijkstra with an Indexed Binary Heap avoids stale duplicates inside STL priority_queue while keeping O(E log V).',
      ],
    },
  },
];
