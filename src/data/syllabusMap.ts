import type { SyllabusChapterNode, SyllabusTrack } from '../types/curriculum';

export const SYLLABUS_TRACKS: SyllabusTrack[] = [
  {
    id: 1,
    title: 'Track 1 · C++ Programming Foundations',
    subtitle: 'Algorithms, program structure, data types, operators, bitwise & control flow',
    miniProject: 'Menu-Driven Calculator & Number Analyzer',
  },
  {
    id: 2,
    title: 'Track 2 · Arrays, Strings, Functions & Pointers',
    subtitle: '1D/2D arrays, C-strings, recursion, pointer arithmetic, function pointers & classes basics',
    miniProject: 'Pointer-Based String & Matrix Toolkit',
  },
  {
    id: 3,
    title: 'Track 3 · Object-Oriented Design Core',
    subtitle: 'Encapsulation, friend/inline, operator overloading, inheritance & virtual polymorphism',
    miniProject: 'Library / Bank Account Hierarchy',
  },
  {
    id: 4,
    title: 'Track 4 · Advanced OOP, Templates, Files & STL',
    subtitle: 'Templates, exception handling, file I/O (fstream) & classic STL containers',
    miniProject: 'Generic File Logger & Student Record Manager',
  },
  {
    id: 5,
    title: 'Track 5 · Data Structures (Lists, Trees & Graphs)',
    subtitle: 'Complexity, linked lists, stacks, queues, BST, AVL trees, heaps & hashing',
    miniProject: 'Expression Evaluator & BST Dictionary',
  },
  {
    id: 6,
    title: 'Track 6 · Algorithm Design & Dynamic Programming',
    subtitle: 'Divide & conquer, greedy (Dijkstra/MST), dynamic programming, backtracking & NP basics',
    miniProject: 'Shortest-Path & Knapsack Solver',
  },
  {
    id: 10,
    title: 'Track 7 · Operating Systems & Concurrency Labs',
    subtitle: 'fork/Pthreads/Semaphores/Sync, Banker Deadlock Avoidance, CPU Scheduling, Page/Memory & Disk/File Systems',
    miniProject: "Banker's Safety, Round Robin, LRU Page & SCAN Disk Simulators",
  },
  {
    id: 7,
    title: 'Track 8 · Python Basics, NumPy & Pandas',
    subtitle: 'Python syntax, operators, lists/tuples/sets/dicts, NumPy arrays & Pandas DataFrames',
    miniProject: 'Student Score & CSV Table Analyzer',
  },
  {
    id: 8,
    title: 'Track 9 · Advanced Python Paradigms & Tools',
    subtitle: 'Functional & Logic (pyDatalog), Parallel/Locks & Sockets, Automata DFA/NFA, SymPy & Tkinter GUI',
    miniProject: 'Functional Pipeline, SymPy CAS & Event Simulator',
  },
  {
    id: 9,
    title: 'Track 10 · Core Python, OOP, Files & DSA Toolkit',
    subtitle: 'Functions/*args/LEGB/Generators, Python OOP & Dunders, File I/O/Exceptions/Regex & collections/heapq',
    miniProject: 'Log Sanitizer, OOP Hierarchy & Interview DSA Toolkit',
  },
  {
    id: 11,
    title: 'Track 11 · Data Science Engineering, Testing & Web Backends',
    subtitle: 'DS Lifecycle, NumPy linalg/random, pdb/unittest/JSON/Decimal, Pandas GroupBy/OHE/EDA & Django MVT',
    miniProject: 'Matrix Solver, Exact JSON Checkout, Feature Pipeline & MVT Router',
  },
  {
    id: 12,
    title: 'Track 12 · Databases, SQL & DBMS Internals',
    subtitle: 'ER & Relational Model, Relational Algebra/Calculus, SQL/Triggers, 1NF–BCNF/B+ Trees, ACID/MVCC & ARIES Recovery',
    miniProject: 'SQLite Cascade Vault, Relational Division, Triggers, BCNF Checker & Conflict Graph',
  },
  {
    id: 13,
    title: 'Track 13 · Applied Machine Learning Foundations',
    subtitle: 'Data Leakage, Linear/Logistic Regression, Confusion Matrix/F1, L1/L2 Regularization, K-Means, PCA & Ensembles',
    miniProject: 'Precision/Recall/F1 Scorer & Vectorized K-Means Engine',
  },
  {
    id: 14,
    title: 'Track 14 · Python Mastery: Decorators, Async & Internals',
    subtitle: '@wraps 3-layer decorators, Iterators & __exit__, dataclasses/__slots__/typing/match, asyncio, Descriptors & Metaclasses',
    miniProject: 'Decorator + Context Guard, Dataclass Router & Descriptor/Metaclass Registry',
  },
];

export const SYLLABUS_CHAPTERS: SyllabusChapterNode[] = [
  { id: 'ch-00', chapterNumber: 0, trackId: 1, title: 'Absolute Zero: How Coding & Computers Work', summary: 'CPU, RAM boxes, why symbols (; { } <<) exist, variables & first if/else program', availableInMvp: true, prerequisites: [] },
  { id: 'ch-01', chapterNumber: 1, trackId: 1, title: 'Build Pipeline & Program Structure', summary: 'Algorithms, pseudocode, #include, using namespace std, cout/cin & compiler vs linker', availableInMvp: true, prerequisites: ['ch-00'] },
  { id: 'ch-02', chapterNumber: 2, trackId: 1, title: 'Tokens, Data Types, Scope & Overflow', summary: 'Identifiers, constants, local/global scope, sizeof, 1LL*a*b overflow, casting & enum', availableInMvp: true, prerequisites: ['ch-01'] },
  { id: 'ch-03', chapterNumber: 3, trackId: 1, title: 'Operators, Increment & Bitwise', summary: 'Pre/post ++/--, comma, ternary ?:, precedence & bitwise (&, |, ^, ~, <<, >>)', availableInMvp: true, prerequisites: ['ch-02'] },
  { id: 'ch-04', chapterNumber: 4, trackId: 1, title: 'Control Flow: Conditions & Loops', summary: 'if-else ladder, switch-case, break/continue/goto, while, do-while, for & nested loops', availableInMvp: true, prerequisites: ['ch-03'] },

  { id: 'ch-05', chapterNumber: 5, trackId: 2, title: 'Arrays (1D/2D) & C-Strings', summary: 'Contiguous arrays, matrices, \\0 null terminator, strlen/strcpy/strcat/strcmp/strtok & ASCII math', availableInMvp: true, prerequisites: ['ch-04'] },
  { id: 'ch-06', chapterNumber: 6, trackId: 2, title: 'Functions, Parameter Passing & Recursion', summary: 'Prototypes, 4 function types, call by value vs reference, array passing & recursion traces', availableInMvp: true, prerequisites: ['ch-05'] },
  { id: 'ch-07', chapterNumber: 7, trackId: 2, title: 'Pointers, Arithmetic & Function Pointers', summary: '& and *, NULL/wild/void/dangling pointers, pointer math, int**, array pointers & fn pointers', availableInMvp: true, prerequisites: ['ch-06'] },
  { id: 'ch-08', chapterNumber: 8, trackId: 2, title: 'Dynamic Memory & Classes Basics', summary: 'new/delete leaks, struct vs class, arrow ->, constructors, this->, const methods & destructors', availableInMvp: true, prerequisites: ['ch-07'] },

  { id: 'ch-09', chapterNumber: 9, trackId: 3, title: 'Copy Ctors, Static, Friend & UML Class', summary: 'Shallow vs deep copy, Rule of Three, static/inline/friend, encapsulation & UML Class/Use Case', availableInMvp: true, prerequisites: ['ch-08'] },
  { id: 'ch-10', chapterNumber: 10, trackId: 3, title: 'Function & Operator Overloading (+ UML)', summary: 'Compile-time polymorphism, unary/binary operator+, ==, <<, friend rules & Sequence diagrams', availableInMvp: true, prerequisites: ['ch-09'] },
  { id: 'ch-11', chapterNumber: 11, trackId: 3, title: 'Inheritance, Matrix & Diamond (+ UML)', summary: 'Single, multilevel, multiple, hierarchical, access matrix, virtual base & State/Activity UML', availableInMvp: true, prerequisites: ['ch-10'] },
  { id: 'ch-12', chapterNumber: 12, trackId: 3, title: 'Virtual Functions & Abstract Classes', summary: 'Early vs late binding, override, pure virtual = 0, interfaces & virtual destructors', availableInMvp: true, prerequisites: ['ch-11'] },

  { id: 'ch-13', chapterNumber: 13, trackId: 4, title: 'Templates (Function & Class)', summary: 'Generic programming with template <class T>, multiple types, static per T & generic Stack<T>', availableInMvp: true, prerequisites: ['ch-12'] },
  { id: 'ch-14', chapterNumber: 14, trackId: 4, title: 'Exceptions, File I/O & UML Deployment', summary: 'try/throw/catch(...), custom what(), fstream/seekg/seekp, stream states & Package/Deploy UML', availableInMvp: true, prerequisites: ['ch-13'] },
  { id: 'ch-15', chapterNumber: 15, trackId: 4, title: 'Classic STL: Containers, Iterators & Algos', summary: 'vector, list, deque, stack, set/map, iterators, sort/find/accumulate & Functors', availableInMvp: true, prerequisites: ['ch-13'] },

  { id: 'ch-16', chapterNumber: 16, trackId: 5, title: 'Complexity, Structs & Linked Lists', summary: 'ADT, Big-O/Omega/Theta, search/sort, singly/doubly/circular lists, sparse matrix & Josephus', availableInMvp: true, prerequisites: ['ch-08'] },
  { id: 'ch-17', chapterNumber: 17, trackId: 5, title: 'Stacks, Queues, Deques & Priority Queues', summary: 'Tower of Hanoi, infix-to-postfix, postfix eval, circular queue, deque & priority queue', availableInMvp: true, prerequisites: ['ch-16'] },
  { id: 'ch-18', chapterNumber: 18, trackId: 5, title: 'Trees, Traversals, BST, AVL & Heaps', summary: 'Catalan formulas, DFS/BFS traversals, BST delete, LL/RR/LR/RL rotations & Heap Sort', availableInMvp: true, prerequisites: ['ch-17'] },
  { id: 'ch-19', chapterNumber: 19, trackId: 5, title: 'Hashing, Graphs, MST & Dijkstra', summary: 'Chaining, open addressing, adj matrix/list, Kahn topological sort, Prim/Kruskal & Dijkstra', availableInMvp: true, prerequisites: ['ch-18'] },

  { id: 'ch-20', chapterNumber: 20, trackId: 6, title: 'Recurrences, Master Theorem & Divide & Conquer', summary: 'Complexity & recurrence trees, Master Theorem, Merge/QuickSort, MaxMin, Strassen, Closest Pair & Convex Hull', availableInMvp: true, prerequisites: ['ch-19'] },
  { id: 'ch-21', chapterNumber: 21, trackId: 6, title: 'Greedy Algorithms: Knapsack, Huffman & MST', summary: 'Greedy choice & optimal substructure, Fractional Knapsack, Huffman coding, Prim vs Kruskal MST', availableInMvp: true, prerequisites: ['ch-20'] },
  { id: 'ch-22', chapterNumber: 22, trackId: 6, title: 'Dynamic Programming: 0/1 Knapsack, LCS & MCM', summary: 'DP tables & traceback, 0/1 Knapsack, LCS, Matrix Chain Multiplication, OBST & Floyd-Warshall', availableInMvp: true, prerequisites: ['ch-21'] },
  { id: 'ch-23', chapterNumber: 23, trackId: 6, title: 'Backtracking, Branch & Bound, Randomization & P/NP', summary: 'N-Queens, Sum of Subsets, LCBB TSP, Las Vegas/Monte Carlo, Rabin-Karp, 2-Approx & NP-Complete', availableInMvp: true, prerequisites: ['ch-22'] },

  { id: 'ch-24', chapterNumber: 1, trackId: 7, language: 'python', title: 'Python Basics, Types & Operators', summary: 'Interpreter, comments/docstrings, dynamic typing, input/print, // vs /, in & bitwise', availableInMvp: true, prerequisites: [] },
  { id: 'ch-25', chapterNumber: 2, trackId: 7, language: 'python', title: 'Control Flow, Strings, Lists, Sets & Dicts', summary: 'Indentation if/elif, for/while else:, slicing, tuples (1,), unique sets & dictionaries', availableInMvp: true, prerequisites: ['ch-24'] },
  { id: 'ch-26', chapterNumber: 3, trackId: 7, language: 'python', title: 'NumPy Arrays, Slicing & Statistics', summary: 'ndarray vs list, shape/ndim/dtype/astype, slice views, vectorization, percentile & variance', availableInMvp: true, prerequisites: ['ch-25'] },
  { id: 'ch-27', chapterNumber: 4, trackId: 7, language: 'python', title: 'Pandas Series, DataFrames, Query & Apply', summary: 'Series & DataFrame, loc/iloc, isnull/notnull, query(), apply(axis=0 vs 1) & NumPy vs Pandas', availableInMvp: true, prerequisites: ['ch-26'] },

  { id: 'ch-28', chapterNumber: 5, trackId: 8, language: 'python', title: 'Functional & Logic Programming Paradigms', summary: 'Pure functions, immutability, lambda/map/filter/reduce/partial, closures & pyDatalog rules/queries', availableInMvp: true, prerequisites: ['ch-25'] },
  { id: 'ch-29', chapterNumber: 6, trackId: 8, language: 'python', title: 'Parallel, Concurrent & Socket Programming', summary: 'Shared vs message passing, Work Pool, Threads/Locks/Semaphores & TCP/UDP Client-Server sockets', availableInMvp: true, prerequisites: ['ch-28'] },
  { id: 'ch-30', chapterNumber: 7, trackId: 8, language: 'python', title: 'Automata-Based & Symbolic Programming (DFA, NFA & SymPy)', summary: '5-tuple DFA/NFA, epsilon transitions, Regex-to-FA, automata library & SymPy calculus/algebra/matrices', availableInMvp: true, prerequisites: ['ch-28'] },
  { id: 'ch-31', chapterNumber: 8, trackId: 8, language: 'python', title: 'Event-Driven Programming & Tkinter GUI', summary: 'Event loop, callbacks/triggers, pack/grid/place geometry managers, widgets & IntVar/DoubleVar', availableInMvp: true, prerequisites: ['ch-28'] },

  { id: 'ch-32', chapterNumber: 9, trackId: 9, language: 'python', title: 'Functions, *args/**kwargs, Scope (LEGB) & Generators', summary: 'Default arg trap, variable unpacking, LEGB scope, dict/set comprehensions & yield generators', availableInMvp: true, prerequisites: ['ch-25'] },
  { id: 'ch-33', chapterNumber: 10, trackId: 9, language: 'python', title: 'Python OOP: Classes, Inheritance, super() & Dunders', summary: 'class/__init__/self, class vs instance attrs, MRO & super(), @property & __str__/__add__', availableInMvp: true, prerequisites: ['ch-32'] },
  { id: 'ch-34', chapterNumber: 11, trackId: 9, language: 'python', title: 'File I/O (TXT/CSV/JSON), Exceptions & Regex (re)', summary: 'with open() context managers, json/csv parsing, try/except/else/finally, custom errors & re patterns', availableInMvp: true, prerequisites: ['ch-33'] },
  { id: 'ch-35', chapterNumber: 12, trackId: 9, language: 'python', title: 'Python Stdlib & DSA Toolkit (collections, heapq, bisect, DP)', summary: 'Counter, defaultdict, deque O(1), heapq min/max heaps, bisect_left, itertools & lru_cache', availableInMvp: true, prerequisites: ['ch-34'] },

  { id: 'ch-36', chapterNumber: 24, trackId: 10, title: 'Processes (fork), Pthreads, Semaphores, Reader-Writer & Philosophers', summary: 'Ex. 3–7: fork/vfork/wait, 2^n - 1 children, pthread_create/join, SysV/POSIX semaphores, Reader-Writer & room=4', availableInMvp: true, prerequisites: ['ch-08'] },
  { id: 'ch-37', chapterNumber: 25, trackId: 10, title: "Banker's Algorithm: Deadlock Avoidance & Safe State", summary: 'Ex. 8: Allocation, Max, Need = Max - Allocation, Safety sequence check & Resource-Request rollback', availableInMvp: true, prerequisites: ['ch-36'] },
  { id: 'ch-38', chapterNumber: 26, trackId: 10, title: 'CPU Scheduling: FCFS, SJF, Priority & Round Robin', summary: 'Ex. 9–10: Turnaround/Waiting times, Convoy Effect, Aging & Round Robin circular time-slice simulation', availableInMvp: true, prerequisites: ['ch-37'] },
  { id: 'ch-39', chapterNumber: 27, trackId: 10, title: 'Page Replacement (FIFO, LRU, LFU) & Memory Fit (First/Best/Worst)', summary: 'Ex. 11–12: Page faults, Belady anomaly, LFU FIFO tie-breaker & fixed-partition contiguous fit', availableInMvp: true, prerequisites: ['ch-38'] },
  { id: 'ch-40', chapterNumber: 28, trackId: 10, title: 'Disk Scheduling (FCFS/SCAN/C-SCAN), File Allocation & Directories', summary: 'Ex. 13–15: Head seek calculations, Sequential vs Indexed blocks & Single vs Two-Level (MFD/UFD) dirs', availableInMvp: true, prerequisites: ['ch-39'] },

  { id: 'ch-41', chapterNumber: 13, trackId: 11, language: 'python', title: 'Data Science Lifecycle, NumPy Linear Algebra & Random Sampling', summary: '6-step DS process, 4 Vs of Big Data, strides/stack/split/where & np.linalg / np.random', availableInMvp: true, prerequisites: ['ch-26'] },
  { id: 'ch-42', chapterNumber: 14, trackId: 11, language: 'python', title: 'Debugging (pdb), Testing (unittest), JSON Schemas & IEEE-754 Floats', summary: 'pdb commands, unittest.TestCase & fixtures, python -m venv, JSON validation & Decimal math', availableInMvp: true, prerequisites: ['ch-34'] },
  { id: 'ch-43', chapterNumber: 15, trackId: 11, language: 'python', title: 'Pandas GroupBy, Feature Encoding, Big Data Patterns & EDA Plots', summary: 'split-apply-combine, Nominal vs Ordinal/One-Hot Encoding, Dask/Sparse/MapReduce & Matplotlib EDA', availableInMvp: true, prerequisites: ['ch-27', 'ch-41'] },
  { id: 'ch-44', chapterNumber: 16, trackId: 11, language: 'python', title: 'Web Backends with Django: MVT, URL Routing, ORM, Forms & CSRF', summary: 'virtualenv, startproject vs startapp, urls/views, Templates, Middleware, Migrations & CSRF security', availableInMvp: true, prerequisites: ['ch-33', 'ch-42'] },

  { id: 'ch-45', chapterNumber: 17, trackId: 12, language: 'python', title: 'DBMS Architecture, ER Modeling & Relational Keys', summary: 'ANSI/SPARC 3-schema, Data Independence, ER/EER cardinality/ISA & Referential Integrity', availableInMvp: true, prerequisites: ['ch-34'] },
  { id: 'ch-46', chapterNumber: 18, trackId: 12, language: 'python', title: 'Relational Algebra, Calculus & SQL Query Translation', summary: 'Select/Project/Rename, Set ops, Joins (Natural/Theta/Outer), Division (÷) & TRC/DRC', availableInMvp: true, prerequisites: ['ch-45'] },
  { id: 'ch-47', chapterNumber: 19, trackId: 12, language: 'python', title: 'SQL Mastery: Constraints, Subqueries, Views, Triggers & PL/SQL', summary: 'DDL/DML/TCL, WHERE vs HAVING, COUNT(*)/NULLs, Correlated EXISTS, Views, Triggers & Parse Lifecycle', availableInMvp: true, prerequisites: ['ch-46'] },
  { id: 'ch-48', chapterNumber: 20, trackId: 12, language: 'python', title: 'Normalization (1NF–BCNF/4NF), Attribute Closure & B+ Tree Indexing', summary: 'Armstrong Axioms, X+ Candidate Keys, Lossless/Dependency Preservation & B-Tree vs B+ Tree', availableInMvp: true, prerequisites: ['ch-47'] },
  { id: 'ch-49', chapterNumber: 21, trackId: 12, language: 'python', title: 'Transactions (ACID), Concurrency Control, ARIES Recovery & NoSQL', summary: 'RAID/Slotted Pages, Conflict Serializability, 2PL/Deadlocks/MVCC, WAL/ARIES & NoSQL Stores', availableInMvp: true, prerequisites: ['ch-48'] },

  { id: 'ch-50', chapterNumber: 22, trackId: 13, language: 'python', title: 'Supervised Learning: Regression, Overfitting & Evaluation Metrics', summary: 'Train/Test split, Data Leakage, Bias-Variance, Gradient Descent, Sigmoid & Precision/Recall/F1', availableInMvp: true, prerequisites: ['ch-41', 'ch-43'] },
  { id: 'ch-51', chapterNumber: 23, trackId: 13, language: 'python', title: 'Unsupervised Learning, Regularization, Cross-Validation & Ensembles', summary: 'k-Fold CV, L1/L2 Regularization, K-Means Clustering (Inertia), PCA & Random Forest vs Boosting', availableInMvp: true, prerequisites: ['ch-50'] },

  { id: 'ch-52', chapterNumber: 24, trackId: 14, language: 'python', title: 'Python Mastery: Decorators (@wraps), Iterators & Context Managers', summary: '3-layer decorators, functools.wraps, __iter__/__next__, yield from & __enter__/__exit__', availableInMvp: true, prerequisites: ['ch-34'] },
  { id: 'ch-53', chapterNumber: 25, trackId: 14, language: 'python', title: 'Modern Python: dataclasses, __slots__, typing/Protocol, := & match/case', summary: 'field(default_factory), frozen=True, __slots__ memory win, Protocol duck typing & structural match', availableInMvp: true, prerequisites: ['ch-33', 'ch-52'] },
  { id: 'ch-54', chapterNumber: 26, trackId: 14, language: 'python', title: 'Python Internals: asyncio, Descriptors, Metaclasses, Memory & Mocking', summary: 'Async event loop, __get__/__set__, type metaclasses, refcount + gc, dis bytecode & unittest.mock', availableInMvp: true, prerequisites: ['ch-53'] },
];
