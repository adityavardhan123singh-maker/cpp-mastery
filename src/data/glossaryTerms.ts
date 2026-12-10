export interface GlossaryEntry {
  term: string;
  short: string;
}

export const GLOSSARY_TERMS: GlossaryEntry[] = [
  { term: 'Compiler', short: 'Translates your entire C++ file into fast machine 0s and 1s before the program runs.' },
  { term: 'Interpreter', short: 'Reads and runs Python code line-by-line right away without creating an executable file first.' },
  { term: 'Variable', short: 'A named box in RAM that holds one value while your program runs.' },
  { term: 'Pointer', short: 'A variable whose value is the RAM address (street number) of another variable.' },
  { term: 'RAM', short: 'Fast temporary desk memory where live variables live while the program is open (erased when closed).' },
  { term: 'CPU', short: 'The computer brain that executes one small instruction at a time (add, compare, jump).' },
  { term: 'Binary', short: 'Base-2 counting using only 0 (OFF) and 1 (ON) switches inside silicon chips.' },
  { term: 'Bit', short: 'One single 0 or 1 switch — 8 bits together make 1 Byte.' },
  { term: 'Overflow', short: 'When a number grows too big for its fixed RAM box and wraps around unexpectedly.' },
  { term: 'Recursion', short: 'A function solving a big problem by calling a smaller copy of itself down to a base case.' },
  { term: 'Heap', short: 'Flexible long-term memory room you allocate manually (new/delete in C++, objects in Python).' },
  { term: 'Stack', short: 'Automatic scratchpad memory where local function variables appear on call and vanish on return.' },
  { term: 'Encapsulation', short: 'Bundling data and safe methods inside a class while hiding raw variables from accidental edits.' },
  { term: 'Inheritance', short: 'Letting a child class reuse attributes and behaviors from a parent class.' },
  { term: 'Polymorphism', short: 'One function or button name behaving differently depending on which object receives it.' },
  { term: 'Virtual', short: 'C++ keyword telling the program to pick the real object’s method at runtime (late binding).' },
  { term: 'Template', short: 'A generic blueprint that works for int, double, or string without copy-pasting code.' },
  { term: 'STL', short: 'C++ Standard Template Library — ready-made containers (vector, map) and algorithms (sort).' },
  { term: 'Iterator', short: 'A smart pointer-like bookmark used to walk step-by-step through containers.' },
  { term: 'Deadlock', short: 'When two or more processes wait forever for resources held by each other.' },
  { term: 'Semaphore', short: 'A synchronized integer counter controlling how many processes can enter a shared resource.' },
  { term: 'Mutex', short: 'Mutual-exclusion lock allowing only one thread at a time inside a critical section.' },
  { term: 'Thread', short: 'A lightweight worker path inside a process that shares global and heap memory with sibling threads.' },
  { term: 'Process', short: 'A running program with its own private RAM address space and OS process ID.' },
  { term: 'FIFO', short: 'First-In, First-Out queue order — the oldest item leaves first.' },
  { term: 'LRU', short: 'Least Recently Used — evicts whichever item stayed untouched the longest.' },
  { term: 'LFU', short: 'Least Frequently Used — evicts whichever item has the fewest visits.' },
  { term: 'Quantum', short: 'The tiny maximum CPU time slice given to each process per turn in Round Robin scheduling.' },
  { term: 'Starvation', short: 'When a low-priority task keeps getting bypassed and waits indefinitely.' },
  { term: 'Fragmentation', short: 'Wasted leftover RAM/disk space that is too split up or locked inside partitions to be used cleanly.' },
  { term: 'Big-O', short: 'Measures how fast runtime or memory grows as input size N becomes huge.' },
  { term: 'Memoization', short: 'Caching answers to subproblems so recursive Dynamic Programming never recomputes the same work.' },
  { term: 'Generator', short: 'A Python function using yield that produces one value at a time lazily instead of storing everything in RAM.' },
  { term: 'Closure', short: 'An inner function that remembers variables from its outer enclosing function even after the outer call returns.' },
  { term: 'Normalization', short: 'Organizing relational tables (1NF -> BCNF) via Functional Dependencies to eliminate redundancy and anomalies.' },
  { term: 'BCNF', short: 'Boyce-Codd Normal Form: every non-trivial Functional Dependency X -> Y has a Superkey on the left side X.' },
  { term: 'ACID', short: 'Atomicity, Consistency, Isolation, Durability — the 4 guarantees protecting database transactions.' },
  { term: 'Serializability', short: 'When concurrent interleaved transactions produce the exact same final DB state as some sequential serial order.' },
  { term: 'WAL', short: 'Write-Ahead Logging: flushing undo/redo log records to disk BEFORE overwriting dirty database pages.' },
  { term: 'Overfitting', short: 'When an ML model memorizes training noise, scoring near 100% on Train but failing unseen Test data.' },
  { term: 'Gradient Descent', short: 'Iterative optimization nudging weights downhill opposite the loss gradient (w -= lr * grad).' },
  { term: 'Precision', short: 'Out of every positive alert raised by a classifier, the fraction that are truly positive: TP / (TP + FP).' },
  { term: 'Recall', short: 'Out of all actual positive cases in data, the fraction caught by the model: TP / (TP + FN).' },
  { term: 'Decorator', short: 'A higher-order function wrapping another function/class via @syntax without modifying its source code.' },
  { term: 'Descriptor', short: 'An attribute object defining __get__/__set__ that customizes dot access across instances (powers @property).' },
  { term: 'Metaclass', short: 'A class whose instances are classes themselves (subclassing type to intercept class construction).' },
  { term: 'asyncio', short: 'Python single-threaded cooperative concurrency framework running async/await coroutines on an Event Loop.' },
  { term: 'Dataclass', short: 'Decorator (@dataclass) auto-generating __init__, __repr__, and __eq__ boilerplate cleanly.' },
];

const GLOSSARY_LOOKUP = new Map<string, GlossaryEntry>(
  GLOSSARY_TERMS.map((g) => [g.term.toLowerCase(), g])
);

export function findGlossaryTerm(word: string): GlossaryEntry | undefined {
  return GLOSSARY_LOOKUP.get(word.toLowerCase());
}
