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
        analogy:
          'An ADT is a car dashboard (steering, brake, gas) — you know WHAT each control does without caring whether the engine is petrol or electric.',
        explanation:
          'Space complexity follows S(P) = C + S_P(I): fixed instruction/variable space C plus instance-dependent space S_P(I) (like recursion stack or dynamic arrays). Time complexity counts dominant primitive steps (Count Variable / Table Method: s/e * frequency), ignoring low-order terms and constants: O(g(n)) gives upper bound <= c*g(n), Omega(g(n)) gives lower bound >= c*g(n), and Theta(g(n)) sandwiches f(n) from both sides. All three are transitive, reflexive, and satisfy the transpose rule (f = O(g) iff g = Omega(f)).',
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
        symbolBreakdown: [
          { symbol: 'O(g(n))', meaning: 'Big-O: asymptotic UPPER bound (worst-case growth ceiling)' },
          { symbol: 'Omega(g(n))', meaning: 'Big-Omega: asymptotic LOWER bound (best-case floor)' },
          { symbol: 'Theta(g(n))', meaning: 'Big-Theta: tight bound when upper and lower growth match' },
          { symbol: 'low + (high - low) / 2', meaning: 'Safe midpoint formula that avoids signed int overflow' },
        ],
        rememberHook:
          'Big-O = Overhead ceiling, Omega = Optimistic floor, Theta = Tight squeeze! Binary search cuts the phonebook in half every step -> O(log n).',
      },
      {
        title: '2. Bubble vs Insertion Sort & Self-Referential Structs',
        analogy:
          'Insertion Sort sorts playing cards in your hand one by one — if the deck is already sorted, each card needs just 1 quick check (O(n) best case!).',
        explanation:
          'Bubble Sort swaps adjacent pairs and stays O(n^2) unless optimized with a swap flag. Insertion Sort shifts sorted elements right to place arr[i], running in O(n) best-case on sorted input and O(n^2) average/worst. To build dynamic chains that grow without copying whole arrays, DSA uses a self-referential struct whose pointer field stores the memory address of another node of the same struct type.',
        snippet: `struct Node {
    int data;
    Node* next;   // self-referential pointer to next Node
};

Node* createNode(int val) {
    Node* temp = new Node;  // Classic C malloc: (Node*)malloc(sizeof(Node))
    temp->data = val;
    temp->next = NULL;
    return temp;
}`,
        symbolBreakdown: [
          { symbol: 'Node* next', meaning: 'Pointer to the same struct type (allowed because pointers always have fixed size)' },
          { symbol: '->', meaning: 'Arrow operator: dereferences pointer and accesses member ((*temp).data)' },
          { symbol: 'new Node / delete p', meaning: 'Classic C++ heap allocation & deallocation (replaces malloc/calloc/free)' },
          { symbol: 'NULL', meaning: 'Sentinel pointer indicating end of chain (0x0)' },
        ],
        rememberHook:
          'A struct cannot contain a whole copy of itself (infinite size!), so it holds a POINTER to itself: Node* next.',
      },
      {
        title: '3. Singly, Doubly, Circular & Cursor Linked Lists',
        analogy:
          'Singly linked = one-way subway line; Doubly linked = two-way avenue with forward & U-turn signs; Circular linked = a roundabout where the last exit loops straight back to Gate 1.',
        explanation:
          'In a Singly Linked List (SLL), FindPrevious(x) is needed before deleting x because nodes only point forward. A Doubly Linked List (DLL) stores both prev and next pointers, trading extra memory for O(1) deletion when you already hold the node pointer. A Circular Linked List (CLL) connects tail->next = head (zero NULL links!), so traversal uses do { ... cur = cur->next; } while (cur != head);. If dynamic pointers are unavailable (older Fortran/static pools), a Cursor Linked List simulates nodes inside a fixed array cursorspace[], where slot 0 acts as the freelist header (cursoralloc / cursorfree).',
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
        symbolBreakdown: [
          { symbol: 'p->prev->next', meaning: 'Updates the predecessor node so it skips over p' },
          { symbol: 'do..while (cur != head)', meaning: 'Visits head first, then stops cleanly after circling back' },
          { symbol: 'cursorspace[0]', meaning: 'Head index of unused slots in an array-based Cursor Linked List' },
        ],
        rememberHook:
          'Rule of Order when splicing a node in: wire the NEW node links FIRST, THEN overwrite head/prev->next — otherwise you lose the rest of the chain forever!',
      },
      {
        title: '4. Unit 2 Applications: Sparse Matrix, Polynomials & Josephus',
        analogy:
          'Storing a 1000x1000 matrix with 5 non-zero numbers as a full grid is like printing a million-page book for 5 words; a Triplet table stores only those 5 coordinates.',
        explanation:
          'Three classic exam applications use Lists: (1) Sparse Matrix Triplet A[0] = {rows, cols, nonzeros}, followed by {row, col, value} rows — Fast Transpose counts terms per column in O(cols + nonzeros) instead of O(cols * nonzeros); (2) Polynomial Addition keeps sorted (coeff, exp) nodes and merges exponents in two-pointer linear time; (3) Josephus Circle puts N people in a Circular Linked List and repeatedly walks M-1 steps and deletes the M-th node until head->next == head.',
        snippet: `struct Term {
    int row;
    int col;
    int val;
};

// Triplet row 0 holds metadata: {totalRows, totalCols, nonZeroCount}
// Followed by actual non-zero entries sorted in row-major order.`,
        symbolBreakdown: [
          { symbol: 'Triplet[0]', meaning: 'Header record storing matrix dimensions and non-zero element count' },
          { symbol: 'Fast Transpose', meaning: 'Precomputes startingPos[col] array to place transposed entries in one pass' },
          { symbol: 'head->next == head', meaning: 'Circular list termination condition: exactly 1 survivor remains' },
        ],
        rememberHook:
          'Triplet Row 0 = Header Meta; Poly Add = Two-finger Merge on exponents; Josephus = Circular List step M-1, unlink M-th!',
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
        analogy:
          'When function A calls B which calls C, each call drops a sticky-note Activation Record onto the CPU Call Stack so C knows exact local values and which line to return to.',
        explanation:
          'A Stack enforces LIFO (Last-In, First-Out): push increments top and stores, pop returns and decrements top, peek reads without popping. In an array stack, empty is top == -1 and full is top == SIZE - 1. In a Linked Stack, push prepends at head (`newNode->next = top; top = newNode`) in O(1). Every recursive function uses the system Call Stack implicitly; Tower of Hanoi(n, src, dest, temp) solves n-1 disks src->temp, moves disk n src->dest, then moves n-1 temp->dest in 2^n - 1 moves.',
        snippet: `void hanoi(int n, char src, char dest, char temp) {
    if (n == 0) return;
    hanoi(n - 1, src, temp, dest);   // move top n-1 out of the way
    cout << "Move disk " << n << " from " << src << " to " << dest << endl;
    hanoi(n - 1, temp, dest, src);   // stack n-1 onto destination
}`,
        symbolBreakdown: [
          { symbol: 'top == -1', meaning: 'Stack empty condition (underflow guard before pop)' },
          { symbol: '2^n - 1', meaning: 'Exact minimum moves required by Tower of Hanoi for n disks' },
          { symbol: 'Activation Record', meaning: 'Stack frame holding return address, arguments, and local variables' },
        ],
        rememberHook:
          'Hanoi 3-step chant: "n-1 from S to T, biggest S to D, n-1 from T to D!"',
      },
      {
        title: '2. Balanced Brackets, Infix-to-Postfix & RPN Evaluation',
        analogy:
          'Humans write `3 + 4 * 2` (operators in the middle, needing parentheses); calculators love Postfix `3 4 2 * +` because operands meet their operators immediately left-to-right with zero parentheses!',
        explanation:
          'Three flagship Unit 3 algorithms all run in O(N) using one stack: (1) Balancing Symbols: push openers `( [ {`, and on closer `) ] }` check top matches before popping. (2) Infix to Postfix: output operands immediately, push `(`, on `)` pop until `(`, and on operator pop any stack operator with >= precedence (except right-associative `^`) before pushing. (3) Postfix Evaluation: push operands, and on operator pop RIGHT operand `opnd2` FIRST, LEFT operand `opnd1` SECOND, compute `opnd1 op opnd2`, and push result.',
        snippet: `// Postfix evaluation: WATCH THE POP ORDER for '-' and '/'!
int opnd2 = pop();   // top of stack is ALWAYS the RIGHT operand
int opnd1 = pop();   // second item is the LEFT operand
int res = 0;
if (tok == '-') res = opnd1 - opnd2;
else if (tok == '/') res = opnd1 / opnd2;
push(res);`,
        symbolBreakdown: [
          { symbol: 'opnd2 then opnd1', meaning: 'For "8 2 -", 2 was pushed last so 2 pops first -> compute 8 - 2 = 6' },
          { symbol: 'prec(stackTop) >= prec(op)', meaning: 'Left-associative operators (+ - * /) pop equal-or-higher precedence first' },
        ],
        rememberHook:
          'Top of stack is RIGHTY (`opnd2`)! Swap `opnd1` and `opnd2` on subtraction/division and `8 2 -` turns into `-6`!',
      },
      {
        title: '3. Linear vs Circular Queue & FCFS Scheduling',
        analogy:
          'A straight ticket queue moves toward the wall until rear hits the back wall even if 4 front seats just emptied! Bend the queue into a circle (modulo %) and rear safely wraps back to index 0.',
        explanation:
          'Queue is FIFO (First-In, First-Out): enqueue at `rear`, dequeue at `front`. In a Circular Queue (Ring Buffer) of size CAP, advancing either index uses `(idx + 1) % CAP`. Using one guard slot (initializing `front = 0, rear = 0`, or `-1` with empty count): full condition is `(rear + 1) % CAP == front`. Operating systems also model FCFS CPU scheduling with a queue: Turnaround Time `TAT = CT - AT` and Waiting Time `WT = TAT - BT`.',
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
        symbolBreakdown: [
          { symbol: '(rear + 1) % CAP == front', meaning: 'Circular queue is full when next rear slot collides with front' },
          { symbol: 'front == rear == -1', meaning: 'Reset both indices to -1 when the last item dequeues' },
          { symbol: 'TAT = CT - AT', meaning: 'CPU Turnaround Time = Completion Time minus Arrival Time' },
        ],
        rememberHook:
          'Whenever an array queue needs wrap-around, think `% CAP`! No shifting ever needed.',
      },
      {
        title: '4. Deque & Priority Queue Variants',
        analogy:
          'A Deque is a two-door train car (enter/exit front OR rear), while an ER Triage Priority Queue lets critical patients jump straight to the front regardless of arrival time.',
        explanation:
          'A Deque (Double-Ended Queue) supports insertFront, insertRear, deleteFront, and deleteRear — making palindrome checking, browser undo/redo, and work-stealing effortless. Input-Restricted Deque allows insert at ONE end only (deletes at both); Output-Restricted Deque allows delete at ONE end only (inserts at both). A Priority Queue serves minimum (Ascending PQ) or maximum (Descending PQ) priority first: linked lists give O(1) insert + O(n) find-min (or sorted O(n) insert + O(1) pop), whereas Binary Heaps achieve O(log n) for both!',
        snippet: `// Priority Queue complexity trade-off (Ascending / Descending):
// Unsorted Array/List: O(1) push, O(n) extractMin
// Sorted Array/List:   O(n) push, O(1) extractMin
// Binary Heap (Unit 4): O(log n) push, O(log n) extractMin, O(1) peek`,
        symbolBreakdown: [
          { symbol: 'Input-Restricted', meaning: '1 insert end (rear), 2 delete ends (front & rear)' },
          { symbol: 'Output-Restricted', meaning: '2 insert ends (front & rear), 1 delete end (front)' },
        ],
        rememberHook:
          'IN-put restricted = 1 IN; OUT-put restricted = 1 OUT!',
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
        analogy:
          'Unlike nature, CS trees grow upside-down from Root at level 0 down to Leaves; a General Tree shrinks into Binary form via First-Child Left, Next-Sibling Right.',
        explanation:
          'Every tree with N nodes has N - 1 edges. Using level-height H (empty = 0, single root = 1), a Binary Tree holds at most 2^H - 1 nodes, so minimum height is floor(log2(N)) + 1. Know the 4 classic shapes: Full/Strictly Binary (every node has 0 or 2 children), Perfect (all leaves sit at identical depth), Complete/Almost Complete (all levels full except possibly bottom filled strictly left-to-right), and Skewed (O(N) degenerate linked list). Distinct unlabeled binary trees on n nodes follow the Catalan formula C(2n, n) / (n + 1).',
        snippet: `// Array Binary Heap index formulas (0-indexed array of size n):
int leftChild(int i)  { return 2 * i + 1; }
int rightChild(int i) { return 2 * i + 2; }
int parentIdx(int i)  { return (i - 1) / 2; }
// First leaf sits at index (n / 2), so internal nodes are 0 .. (n/2 - 1)`,
        symbolBreakdown: [
          { symbol: 'C(2n,n)/(n+1)', meaning: 'Catalan number of unlabeled binary trees with n nodes (n=3 -> 5 trees)' },
          { symbol: '2*i + 1, 2*i + 2', meaning: '0-based Complete Binary Tree child formulas inside a flat array' },
          { symbol: 'Left-Child Right-Sibling', meaning: 'Turns any N-ary general tree into a standard 2-pointer binary node' },
        ],
        rememberHook:
          'Inorder on a BST prints ASCENDING order; Postorder deletes children BEFORE parent (no dangling leaks)!',
      },
      {
        title: '2. DFS Traversals (Pre/In/Post), BFS & BST Operations',
        analogy:
          'Preorder introduces the boss before the team; Inorder reads left-to-right sorted; Postorder cleans up the kids before firing the parent.',
        explanation:
          'DFS recurses with only 3 permutations of Root(V), Left(L), Right(R): Preorder (V-L-R), Inorder (L-V-R), Postorder (L-R-V). Level-Order (BFS) uses a FIFO Queue. A Binary Search Tree enforces all keys in Left < Node < Right: FindMin follows `left` until NULL; FindMax follows `right` until NULL; Delete handles 0 children (free directly), 1 child (return the lone non-NULL child), and 2 children (replace key with leftmost node of right subtree — Inorder Successor — then delete that successor recursively).',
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
        symbolBreakdown: [
          { symbol: 'succ->left != NULL', meaning: 'Finds smallest node in right subtree (Inorder Successor)' },
          { symbol: 'Inorder (L-V-R)', meaning: 'Always emits BST keys in sorted ascending order in O(N)' },
        ],
        rememberHook:
          '2-child BST delete trick: steal the value of the smallest kid on your RIGHT, then delete the duplicate leaf!',
      },
      {
        title: '3. AVL Trees: Balance Factor & 4 Rotations (LL, RR, LR, RL)',
        analogy:
          'When a BST leans like the Tower of Pisa (|HL - HR| > 1), AVL snaps the spine straight with a 1-step Outside Rotation (LL/RR) or a 2-step Inside Zig-Zag Rotation (LR/RL).',
        explanation:
          'An AVL Tree maintains `BF = height(left) - height(right)` in `{-1, 0, +1}` at every node. An insertion creating `BF == +2` (left-heavy) means either LL (`key < node->left->key` -> single Right Rotation) or LR (`key > node->left->key` -> Left-rotate child, then Right-rotate node). Creating `BF == -2` (right-heavy) means either RR (`key > node->right->key` -> single Left Rotation) or RL (`key < node->right->key` -> Right-rotate child, then Left-rotate node).',
        snippet: `Node* rotateRight(Node* y) {
    Node* x = y->left;
    Node* T2 = x->right;
    x->right = y;      // x rises as new subtree root
    y->left = T2;      // T2 stays cleanly between x and y
    updateHeight(y);   // always update lower child y BEFORE new root x!
    updateHeight(x);
    return x;
}`,
        symbolBreakdown: [
          { symbol: 'BF = H(L) - H(R)', meaning: '+2 means Left-heavy (LL or LR); -2 means Right-heavy (RR or RL)' },
          { symbol: 'updateHeight(y) first', meaning: 'y dropped below x, so y height must refresh before x recalculates' },
        ],
        rememberHook:
          'LL tilts left -> pull RIGHT; RR tilts right -> pull LEFT; LR/RL zig-zags -> straighten child FIRST, then pull root!',
      },
      {
        title: '4. Heaps, Reheap Up/Down & Heap Sort O(N log N)',
        analogy:
          'In a Max-Heap, every parent must beat both children — insert puts the rookie at the very bottom leaf and promotes upward (Reheap Up), while extractMax drops a leaf to root 0 and sinks downward (Reheap Down).',
        explanation:
          'Heaps do NOT require Left < Right like a BST — only parent >= children (Max-Heap) or parent <= children (Min-Heap). Building a heap bottom-up (`i = n/2 - 1` down to `0` calling `heapify`) takes O(N) linear time! Heap Sort swaps `a[0]` with `a[end]`, shrinks the heap size, and calls `heapify(0)` `n - 1` times for guaranteed O(N log N) worst-case time and O(1) extra space.',
        snippet: `void maxHeapify(int a[], int n, int i) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) {
        int tmp = a[i]; a[i] = a[largest]; a[largest] = tmp;
        maxHeapify(a, n, largest);
    }
}`,
        symbolBreakdown: [
          { symbol: 'n / 2 - 1 down to 0', meaning: 'Last non-leaf node down to root builds Max-Heap in O(N)' },
          { symbol: 'O(N log N)', meaning: 'Worst-case Heap Sort complexity (unlike QuickSort O(N^2))' },
        ],
        rememberHook:
          'BST checks Left < Root < Right (sorted lookup). Heap only checks Parent >= Kids (instant max/min peek at index 0!).',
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
        analogy:
          'A Hash Function maps student roll numbers directly to cubby slots; when two students hash to cubby #3, Chaining hangs a basket on cubby #3, while Open Addressing walks down the hallway until it finds an empty cubby.',
        explanation:
          'Common Unit 4 hash functions include Modulo Division `k % M` (choose prime M), Mid-Square (square k and take middle digits), Fold Shift / Fold Boundary (split digits and sum), and Key Offset (`floor(k / M)`). Keep Load Factor `alpha = keys / M` reasonable (under ~0.7 for open addressing). Linear Probing `(h + i) % M` clumps adjacent filled slots (**Primary Clustering**); Quadratic Probing `(h + i*i) % M` jumps further (**Secondary Clustering** on identical home buckets); Double Hashing `(h1 + i * h2) % M` with `h2 = R - (k % R)` (prime `R < M`) prevents both!',
        snippet: `int doubleHashProbe(int table[], int M, int R, int key) {
    int h1 = key % M;
    int h2 = R - (key % R);       // guaranteed in [1 .. R], NEVER 0!
    for (int i = 0; i < M; i++) {
        int idx = (h1 + i * h2) % M;
        if (table[idx] == -1) return idx;   // -1 marks empty slot
    }
    return -1;
}`,
        symbolBreakdown: [
          { symbol: 'R - (key % R)', meaning: 'Second hash step (prime R < M) guaranteed >= 1 so probing never stalls on slot h1' },
          { symbol: 'Primary Clustering', meaning: 'Adjacent filled blocks grow together under Linear Probing, slowing searches' },
          { symbol: 'alpha = keys / M', meaning: 'Load factor; chaining works even with alpha > 1, open addressing degrades near 1.0' },
        ],
        rememberHook:
          'Never let Double Hashing `h2` return 0! `R - (k % R)` or `1 + (k % R)` guarantees movement.',
      },
      {
        title: '2. Graph Representations & Topological Sort (Kahn DAG Algorithm)',
        analogy:
          'Course prerequisites form a DAG: you can only enroll in courses whose remaining unmet prerequisite count (`indegree`) hits zero.',
        explanation:
          'Graphs `G = (V, E)` may be Directed or Undirected, Weighted or Unweighted, Cyclic or Acyclic (DAG). Adjacency Matrix `adj[V][V]` takes O(V^2) space and answers edge checks in O(1); Adjacency List takes O(V + E) space and dominates sparse graphs. **Topological Sort** linearly orders a DAG so every directed edge `u -> v` puts `u` before `v`: compute `indegree[v]` for all vertices, push `indegree == 0` vertices into a Queue, pop `u`, decrement `indegree[v]` for each neighbor `v`, and push `v` when it reaches 0. Complexity: O(V + E)! If fewer than `V` vertices are output, the graph has a cycle.',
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
        symbolBreakdown: [
          { symbol: 'indegree[v]', meaning: 'Number of incoming edges (unmet prerequisites) still pointing into v' },
          { symbol: 'order.size() != V', meaning: 'Proves a cycle trapped remaining nodes with indegree > 0' },
        ],
        rememberHook:
          'No DAG, no Topo Sort! Leftover nodes after Kahn Queue empties = Cycle Proof.',
      },
      {
        title: '3. Minimum Spanning Tree: Prim vs Kruskal (Greedy)',
        analogy:
          'To connect N towns with fiber cable at minimum cost without redundant loops (N - 1 edges total): Prim grows one connected network outward from City 0, while Kruskal sorts every cable globally from cheapest up and skips any cable that forms a loop.',
        explanation:
          'A Spanning Tree connects all `|V|` vertices using exactly `|V| - 1` edges and zero cycles. An MST minimizes total edge weight. **Prim Algorithm** starts at one vertex and repeatedly picks the minimum-weight edge crossing from visited to unvisited (`O(V^2)` with matrix, `O(E log V)` with min-heap — shines on dense graphs). **Kruskal Algorithm** sorts all `E` edges ascending and uses Disjoint Set `Find`/`Union` to add an edge iff `find(u) != find(v)` (`O(E log E)` — shines on sparse graphs).',
        snippet: `// MST Summary Check:
// Vertices = V  -->  MST ALWAYS selects exactly (V - 1) edges!
// Kruskal edge check via Union-Find:
// if (findSet(u) != findSet(v)) { unionSet(u, v); mstCost += w; }`,
        symbolBreakdown: [
          { symbol: '|V| - 1 edges', meaning: 'Adding one more edge creates a cycle; removing one disconnects the graph' },
          { symbol: 'findSet(u) != findSet(v)', meaning: 'Guards against adding an edge whose endpoints are already connected' },
        ],
        rememberHook:
          'Prim = Plant 1 seed & grow tree; Kruskal = Keep cheapest edges globally (skip cycles via Union-Find)!',
      },
      {
        title: '4. Dijkstra Single-Source Shortest Path (Non-Negative Weights)',
        analogy:
          'Imagine water flooding out from `src` along pipes whose lengths match edge weights: the next dry town reached earliest (`min dist[u]`) is permanently locked in because no detour through a non-negative pipe can ever beat it.',
        explanation:
          'Dijkstra finds shortest distances from one `src` to every vertex in O(V^2) (dense matrix scan) or O(E log V) (priority queue). Initialize `dist[src] = 0` and all others to `INF`. Repeat `V` times: pick the unvisited vertex `u` with smallest `dist[u]`, mark `visited[u] = true`, and relax every neighbor `v`: `if (dist[u] + w(u,v) < dist[v]) dist[v] = dist[u] + w(u,v)`. **Critical Rule**: Dijkstra FAILS if any edge weight is negative, because a locked vertex could later get shorter via a negative edge!',
        snippet: `// Edge relaxation step inside Dijkstra:
if (!visited[v] && dist[u] != INF && dist[u] + weight < dist[v]) {
    dist[v] = dist[u] + weight;
}`,
        symbolBreakdown: [
          { symbol: 'dist[u] != INF', meaning: 'Prevents integer overflow when adding weight to an unreachable INF node' },
          { symbol: 'Non-negative only', meaning: 'Greedy lock assumes path lengths never shrink later' },
        ],
        rememberHook:
          'Dijkstra = Greedy water flood (O(V^2) or O(E log V)), strictly NON-NEGATIVE weights only!',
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
