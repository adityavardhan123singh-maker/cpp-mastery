import type { LessonData } from '../../types/curriculum';

export const OS_TRACK10_LESSONS: LessonData[] = [
  {
    id: 'ch-36',
    chapterNumber: 24,
    trackId: 10,
    title: 'Processes (fork), Pthreads, Semaphores, Reader-Writer & Dining Philosophers',
    subtitle: 'Process trees, wait/vfork, POSIX threads, SysV/POSIX semaphores & deadlock-free sync',
    mentalModel:
      'Think of `fork()` as cloning an entire restaurant kitchen into two separate rooms (`parent` & `child`), `pthread_create` as hiring two chefs who share the same pantry (`global/heap` memory), and a semaphore `sem_t` as the single bathroom key keeping two chefs from colliding inside the Critical Section.',
    keyTakeaways: [
      'Ex. 3: `fork()` returns `0` to the child and `child_pid (> 0)` to the parent; `n` sequential/looped `fork()` calls yield `2^n` total processes (`2^n - 1` new children). `wait(NULL)` forces the parent to wait so child runs/exits cleanly instead of leaving zombies/orphans.',
      '`vfork()` shares the parent address space temporarily (child changes affect parent variables until `_exit`/`exec`), whereas `fork()` duplicates/copy-on-writes separate address spaces.',
      'Ex. 4: POSIX threads (`<pthread.h>`, link `-lpthread`) share globals & heap while keeping separate stacks. `pthread_create(&tid, NULL, fn, arg)` spawns; `pthread_join(tid, NULL)` waits.',
      'Ex. 5: System V (`semget`/`semop`/`semctl`, `-ve` = wait, `+ve` = release, `0` = wait-for-zero) and POSIX (`sem_init`/`sem_wait`/`sem_post`/`sem_destroy`) semaphores serialize critical sections.',
      'Ex. 6 & 7: First Readers-Writers uses `mutex` for `numreader` plus `wrt` semaphore so the 1st reader locks out writers and the last reader unlocks; Dining Philosophers avoids circular deadlock by capping the room at `4` philosophers (`sem_init(&room, 0, 4)`) for `5` chopsticks.',
    ],
    conceptSteps: [
      {
        title: '1. Ex. 3 — Process Creation: fork(), vfork(), getpid(), getppid() & wait()',
        subtopics: ['fork() 0 vs child_pid Return', 'wait(NULL) & Avoiding Zombies/Orphans', 'vfork() Shared Address Space vs fork() COW', 'Sequential & Looped fork() Count (2^n)', 'Short-Circuit fork() && / || Process Trees'],
        analogy:
          'When a cell splits by mitosis (`fork()`), BOTH cells keep executing from the line right after `fork()`, each believing it is running the same recipe — except the parent receives the newborn child ID (`> 0`) while the child receives `0`.',
        explanation:
          'On Linux POSIX systems (`<unistd.h>` and `<sys/wait.h>`), calling `fork()` asks the kernel to clone the current process into an independent child process using copy-on-write memory, so later modifications to variables like `a` and `b` stay isolated between parent and child. `fork()` returns `0` inside the newly born child (`getpid()` gives its own PID, `getppid()` gives the parent PID), returns the positive `child_pid` inside the parent, and returns `-1` if creation fails. Calling `wait(NULL)` inside the parent (`pid > 0`) pauses the parent until the child exits cleanly, preventing orphan processes (children adopted by `init`/`PID 1`) or zombie entries in the process table. By contrast, `vfork()` temporarily borrows the parent\'s address space until the child calls `_exit()` or `exec()`, meaning child variable edits affect the parent! For process-tree counting, `n` unconditional `fork()` calls double active processes `n` times to yield `2^n` total processes (`2^n - 1` newly created children), while boolean short-circuit operators `&&` and `||` skip the right-hand `fork()` whenever `0` or non-zero already decides the expression.',
        snippet: `// Linux POSIX Process Pattern (Ex. 3, g++ main.cpp -o app)
#include <iostream>
#include <unistd.h>
#include <sys/wait.h>
using namespace std;

int main() {
    int a = 5, b = 10;
    pid_t pid = fork();
    if (pid == 0) {
        a++; b++;
        cout << "Child PID=" << getpid() << " PPID=" << getppid() << " a=" << a << " b=" << b << "\\n";
    } else if (pid > 0) {
        wait(NULL); // Wait for child before parent continues
        a--; b--;
        cout << "Parent PID=" << getpid() << " child=" << pid << " a=" << a << " b=" << b << "\\n";
    }
    return 0;
}`,
        examples: [
          {
            label: 'Normal: Parent/Child Isolation with wait(NULL)',
            code: `#include <iostream>
#include <unistd.h>
#include <sys/wait.h>
using namespace std;

int main() {
    int x = 10;
    pid_t pid = fork();
    if (pid == 0) { x += 5; cout << "Child x=" << x << "\\n"; }
    else { wait(NULL); cout << "Parent x=" << x << "\\n"; }
    return 0;
}`,
            expectedOutput: 'Child x=15\nParent x=10',
            whyItWorks: 'Dry-run: `fork()` splits into Parent (`pid > 0`) and Child (`pid == 0`). `wait(NULL)` blocks Parent so Child prints `15` first; because `fork()` uses copy-on-write separate address spaces, Parent\'s `x` remains `10`.',
          },
          {
            label: 'Edge/Gotcha Trap: Counting Children in fork() && fork() || fork()',
            code: `#include <iostream>
using namespace std;
// Dry-run simulator of: fork(); (fork() && fork()) || fork(); fork();
int main() {
    int procs = 1;
    procs *= 2;                // 1st fork() -> 2 processes
    // For each process: F1 splits into P(nonzero)->runs F2->P(nonzero) skips F3, C2(0)->runs F3
    // and C1(0) skips F2->runs F3 -> 5 processes per existing process!
    procs *= 5;                // 2 * 5 = 10 processes
    procs *= 2;                // Final fork() -> 20 processes
    cout << "Total=" << procs << " Children=" << (procs - 1) << "\\n";
    return 0;
}`,
            expectedOutput: 'Total=20 Children=19',
            whyItWorks: 'Dry-run: Each process entering `(F1 && F2) || F3` spawns 4 descendants (`5` total). Multiplying `1 -> 2 -> 10 -> 20` leaves `20` total processes, so subtracting the original parent gives `19` new children.',
          },
          {
            label: 'Practical Scenario: n Sequential Loop Forks Process Tree',
            code: `#include <iostream>
using namespace std;

int main() {
    int n = 4, total = 1;
    for (int i = 0; i < n; i++) total *= 2; // Each fork() doubles active processes
    cout << "n=" << n << " total=" << total << " children=" << (total - 1) << "\\n";
    return 0;
}`,
            expectedOutput: 'n=4 total=16 children=15',
            whyItWorks: 'Dry-run: After `i=0` (`2`), `i=1` (`4`), `i=2` (`8`), `i=3` (`16`), every existing parent AND child executes the remaining loop iterations, yielding `2^4 = 16` processes (`15` children).',
          },
        ],
        symbolBreakdown: [
          { symbol: 'pid == 0', meaning: 'Inside the newly created child process (`getpid()` != parent, `getppid()` == parent)' },
          { symbol: 'pid > 0', meaning: 'Inside the parent process (`pid` equals the newborn child PID)' },
          { symbol: '2^n - 1', meaning: 'Exact number of child processes created by `n` unconditional `fork()` calls' },
        ],
        rememberHook:
          '`fork()` = 1 call, 2 returns! Child gets `0`, parent gets `child_pid`. Unconditional `n` forks -> `2^n` prints, `2^n - 1` children!',
        checkQuestion: 'Why does `Parent x` stay `10` after `Child` sets `x += 5` under `fork()`, and how would `vfork()` behave differently?'
      },
      {
        title: '2. Ex. 4 — POSIX Multithreading (<pthread.h>)',
        subtopics: ['Shared Globals/Heap vs Private Thread Stacks', 'pthread_create & void* (*)(void*) Signature', 'pthread_join Synchronization', 'pthread_self & pthread_equal', 'Safe intptr_t Casting on 64-Bit Linux'],
        analogy:
          'Splitting processes copies the whole kitchen; spawning threads keeps ONE kitchen (global arrays `evenarr[]`, `oddarr[]`) with 3 workers executing `Even()`, `Odd()`, and `SumN()` simultaneously.',
        explanation:
          'Unlike `fork()`, POSIX threads (`<pthread.h>`, linked with `-lpthread`) live inside the same process address space: they share global variables, static data, and heap allocations while keeping separate call stacks and CPU registers. Every worker function must match the exact signature `void* fn(void* arg)`. Calling `pthread_create(&tid, NULL, fn, arg)` launches the worker asynchronously, and calling `pthread_join(tid, NULL)` blocks the parent thread until that worker returns so `main()` never reads partially computed globals. You can inspect thread IDs via `pthread_self()` and compare them portably with `pthread_equal(t1, t2)`. On 64-bit Linux, pass integer arguments safely via `(void*)(intptr_t)n` (or pass the address of a non-racy variable) and cast back with `static_cast<int>(reinterpret_cast<intptr_t>(arg))` to avoid pointer-truncation errors.',
        snippet: `// Ex. 4: 3-Thread Odd, Even & Natural Sum (Linux: g++ thr.cpp -lpthread)
#include <pthread.h>
#include <cstdint>
int evensum = 0, oddsum = 0, sumn = 0;

void* Even(void* arg) {
    int n = static_cast<int>(reinterpret_cast<intptr_t>(arg));
    for (int i = 1; i <= n; i++) if (i % 2 == 0) evensum += i;
    return nullptr;
}
// Create + wait:
// pthread_create(&threads[0], NULL, Even, (void*)(intptr_t)n);
// pthread_join(threads[0], NULL);`,
        examples: [
          {
            label: 'Normal: 3-Worker Even, Odd & Natural Sum Dry-Run (n = 6)',
            code: `#include <iostream>
using namespace std;
// Simulates Ex. 4 threads: Even(), Odd(), SumN() sharing globals after pthread_join
int evensum = 0, oddsum = 0, sumn = 0;
void runEven(int n) { for (int i = 1; i <= n; i++) if (i % 2 == 0) evensum += i; }
void runOdd(int n)  { for (int i = 1; i <= n; i++) if (i % 2 != 0) oddsum += i; }
void runSumN(int n) { for (int i = 1; i <= n; i++) sumn += i; }

int main() {
    int n = 6;
    runEven(n); runOdd(n); runSumN(n);
    cout << "Even=" << evensum << " Odd=" << oddsum << " Total=" << sumn << "\\n";
    return 0;
}`,
            expectedOutput: 'Even=12 Odd=9 Total=21',
            whyItWorks: 'Dry-run for `n=6`: `Even` sums `2+4+6 = 12`, `Odd` sums `1+3+5 = 9`, and `SumN` sums `1..6 = 21`; once all 3 `pthread_join` calls finish, `evensum + oddsum == sumn` (`12 + 9 == 21`).',
          },
          {
            label: 'Edge/Gotcha Trap: Passing Loop Variable &i Without Joining Causes Race',
            code: `#include <iostream>
#include <cstdint>
using namespace std;

int main() {
    // Safe: encode value directly into intptr_t instead of passing &i shared across iterations
    for (int i = 0; i < 3; i++) {
        void* arg = reinterpret_cast<void*>(static_cast<intptr_t>(i));
        int unpacked = static_cast<int>(reinterpret_cast<intptr_t>(arg));
        cout << "Thread arg=" << unpacked << "\\n";
    }
    return 0;
}`,
            expectedOutput: 'Thread arg=0\nThread arg=1\nThread arg=2',
            whyItWorks: 'Passing `&i` lets the loop overwrite `i` before a newly spawned thread reads `*arg`; packing the value via `intptr_t` freezes each thread\'s argument independently.',
          },
          {
            label: 'Practical Scenario: Linux POSIX Thread Creation & Join Skeleton',
            code: `// Compile on Linux: g++ ex4.cpp -lpthread -o ex4
#include <iostream>
#include <pthread.h>
#include <cstdint>
using namespace std;

int total = 0;
void* addTo(void* arg) {
    int limit = static_cast<int>(reinterpret_cast<intptr_t>(arg));
    for (int i = 1; i <= limit; i++) total += i;
    return nullptr;
}
int main() {
    pthread_t tid;
    pthread_create(&tid, nullptr, addTo, reinterpret_cast<void*>(static_cast<intptr_t>(5)));
    pthread_join(tid, nullptr);
    cout << "Joined total=" << total << "\\n";
    return 0;
}`,
            expectedOutput: 'Joined total=15',
            whyItWorks: '`pthread_join(tid, nullptr)` ensures `main()` waits until `addTo` finishes updating global `total` (`1+2+3+4+5 = 15`) before printing.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'void* (*)(void*)', meaning: 'Mandatory worker function signature required by `pthread_create`' },
          { symbol: 'pthread_join(tid, NULL)', meaning: 'Blocks caller until worker `tid` finishes — prevents reading half-computed sums!' },
          { symbol: '-lpthread', meaning: 'Linker flag needed on Linux GCC/G++ for POSIX threads (`pthread_*` symbols)' },
        ],
        rememberHook:
          'Threads share globals & heap but keep private stacks; NEVER read global results before `pthread_join()` finishes!',
        checkQuestion: 'What happens if `main()` prints `evensum` right after `pthread_create()` without calling `pthread_join()`, and why use `intptr_t` for `void*` arguments?'
      },
      {
        title: '3. Ex. 5 — Mutual Exclusion with System V & POSIX Semaphores',
        subtopics: ['Race Conditions & Critical Sections', 'System V semget / semctl / semop (-ve, +ve, 0)', 'POSIX sem_init / sem_wait / sem_post / sem_destroy', 'Binary Semaphore Mutex Behavior (val = 1)', 'Balanced Wait/Post Deadlock Prevention'],
        analogy:
          'Two chefs grabbing `shared = shared + 1` and `shared = shared - 1` at the same time overwrite each other if preempted (`sleep(1)`). Putting `sem_wait(&s)` before and `sem_post(&s)` after wraps the Critical Section in an atomic lock.',
        explanation:
          'A **Race Condition** happens when two threads read `shared = 1`, get preempted mid-update, and write conflicting results back, losing an update! Wrapping the read-modify-write **Critical Section** with a semaphore initialized to `1` enforces **Mutual Exclusion**: only one thread holds the token at a time. Linux provides two classic APIs: **System V Semaphores** (`<sys/ipc.h>`, `<sys/sem.h>`) create a semaphore set with `semget((key_t)6, 1, IPC_CREAT | 0666)`, initialize it via `semctl(semid, 0, SETVAL, 1)`, and apply `semop(semid, &sop, 1)` where `sem_op < 0` waits (P), `sem_op > 0` signals (V), and `sem_op == 0` waits until zero; **POSIX Semaphores** (`<semaphore.h>`, `-lpthread -lrt`) use `sem_init(&s, 0, 1)` (`0` = shared between threads of one process), `sem_wait(&s)` (blocks if `s == 0`, else decrements atomically), `sem_post(&s)` (increments and wakes one waiter), and `sem_destroy(&s)`.',
        snippet: `// Ex. 5 POSIX Critical Section Guard (-lpthread -lrt)
sem_wait(&s);             // Decrement semaphore (blocks if s == 0)
int x = shared;           // Critical section start
x++;
shared = x;               // Safe update: Thread 2 cannot enter here
sem_post(&s);             // Increment semaphore & wake waiting thread`,
        examples: [
          {
            label: 'Normal: Synchronized +1 and -1 Preserves Final shared = 1',
            code: `#include <iostream>
using namespace std;

int main() {
    int shared = 1, sem = 1;
    // Thread 1 enters critical section
    sem--; int x = shared; x++; shared = x; sem++;
    // Thread 2 enters critical section after Thread 1 posts
    sem--; int y = shared; y--; shared = y; sem++;
    cout << "Final shared=" << shared << " sem=" << sem << "\\n";
    return 0;
}`,
            expectedOutput: 'Final shared=1 sem=1',
            whyItWorks: 'Dry-run: `sem` drops `1 -> 0` while Thread 1 updates `shared` (`1 -> 2`), then `sem_post` restores `sem = 1` so Thread 2 reads `2` and writes `1`, preserving the exact net result.',
          },
          {
            label: 'Edge/Gotcha Trap: Unprotected Race Overwrites Thread 1 Update',
            code: `#include <iostream>
using namespace std;

int main() {
    int shared = 1;
    // Preempted race without semaphore:
    int x = shared; // T1 reads 1, sleeps
    int y = shared; // T2 ALSO reads 1!
    x++; shared = x; // T1 writes 2
    y--; shared = y; // T2 overwrites with 0!
    cout << "Lost update shared=" << shared << "\\n";
    return 0;
}`,
            expectedOutput: 'Lost update shared=0',
            whyItWorks: 'Dry-run: Without `sem_wait`/`sem_post`, Thread 2 reads stale `shared = 1` before Thread 1 writes `2`, so Thread 2\'s `y--` clobbers `shared` to `0` instead of `1`.',
          },
          {
            label: 'Practical Scenario: System V semop Operation Sign Table',
            code: `#include <iostream>
using namespace std;

int applySemOp(int semVal, int sem_op) {
    if (sem_op < 0 && semVal + sem_op < 0) return -1; // Would block
    return semVal + sem_op;
}

int main() {
    int s = 1;
    s = applySemOp(s, -1); // P() wait -> 0
    cout << "After P: " << s << " Retry P: " << applySemOp(s, -1) << " ";
    s = applySemOp(s, +1); // V() signal -> 1
    cout << "After V: " << s << "\\n";
    return 0;
}`,
            expectedOutput: 'After P: 0 Retry P: -1 After V: 1',
            whyItWorks: 'In System V `semop`, negative `sem_op` decrements (blocking if it would go `< 0`), positive `sem_op` releases by incrementing, and `0` waits until the semaphore reaches `0`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'sem_init(&s, pshared, val)', meaning: '`pshared=0` shares across threads; `val=1` creates a binary mutex semaphore' },
          { symbol: 'semop sem_op', meaning: 'SysV `struct sembuf`: negative = P(wait), positive = V(signal), zero = wait until 0' },
        ],
        rememberHook:
          'Always pair `sem_wait(&s)` at entry with `sem_post(&s)` on EVERY exit path — missing `sem_post` causes permanent deadlock!',
        checkQuestion: 'In System V `semop`, what do negative, positive, and zero `sem_op` values mean, and what does `pshared = 0` mean in `sem_init`?'
      },
      {
        title: '4. Ex. 6 & 7 — First Readers-Writers & Dining Philosophers',
        subtopics: ['First Readers-Writers (mutex + wrt + numreader)', 'Why First Reader Locks wrt & Last Unlocks wrt', 'Dining Philosophers Circular Deadlock', 'Room Capacity 4 Pigeonhole Solution (sem_init &room, 0, 4)', 'Symmetric Chopstick Release Order'],
        analogy:
          'In a library (Readers-Writers), 10 people can read silently together, but the janitor (Writer) needs the room empty; so the FIRST reader locks the janitor out and the LAST reader unlocks the door. For Dining Philosophers, seating at most 4 people around 5 chopsticks guarantees someone always gets a pair!',
        explanation:
          'In **First Readers-Writers (Ex. 6)**, multiple readers may read `cnt` concurrently while writers need exclusive access. A `pthread_mutex_t mutex` protects only the integer `numreader` so two readers never race while updating the count, while `sem_t wrt` locks the shared database. An incoming reader locks `mutex`, increments `numreader`, and ONLY if `numreader == 1` executes `sem_wait(&wrt)` to block writers; when leaving, it locks `mutex`, decrements `numreader`, and ONLY if `numreader == 0` executes `sem_post(&wrt)` so waiting writers can enter. Writers simply wrap updates in `sem_wait(&wrt)` and `sem_post(&wrt)`. In **Dining Philosophers (Ex. 7)**, 5 philosophers sharing 5 chopsticks (`0..4`) deadlock immediately if all 5 grab left `chopstick[i]` before any grabs right `chopstick[(i + 1) % 5]`, creating a circular wait. Initializing `sem_t room` to `4` (`sem_init(&room, 0, 4)`) limits active table entrants to at most `4`: by the pigeonhole principle, `4` diners holding `4` left chopsticks leave `1` chopstick free so at least one diner acquires both, eats, and releases!',
        snippet: `// Ex. 7 Deadlock-Free Dining Philosopher Routine
void* philosopher(void* num) {
    int phil = *static_cast<int*>(num);
    sem_wait(&room);                   // Cap to 4 philosophers (breaks circular wait!)
    sem_wait(&chopstick[phil]);        // Left chopstick
    sem_wait(&chopstick[(phil + 1) % 5]); // Right chopstick
    // eat(phil);
    sem_post(&chopstick[(phil + 1) % 5]);
    sem_post(&chopstick[phil]);
    sem_post(&room);                   // Leave dining room
    return nullptr;
}`,
        examples: [
          {
            label: 'Normal: Readers-Writers First-In / Last-Out wrt Lock Trace',
            code: `#include <iostream>
using namespace std;

int main() {
    int numreader = 0, wrt = 1;
    // Reader 1 enters -> first reader acquires wrt
    if (++numreader == 1) wrt--;
    cout << "R1 in: numreader=" << numreader << " wrt=" << wrt << "\\n";
    // Reader 2 enters concurrently -> wrt stays 0
    if (++numreader == 1) wrt--;
    cout << "R2 in: numreader=" << numreader << " wrt=" << wrt << "\\n";
    // Reader 1 leaves, then Reader 2 leaves -> last reader releases wrt
    if (--numreader == 0) wrt++;
    if (--numreader == 0) wrt++;
    cout << "All out: numreader=" << numreader << " wrt=" << wrt << "\\n";
    return 0;
}`,
            expectedOutput: 'R1 in: numreader=1 wrt=0\nR2 in: numreader=2 wrt=0\nAll out: numreader=0 wrt=1',
            whyItWorks: 'Dry-run: `wrt` drops to `0` on Reader 1 (blocking writers), does NOT block Reader 2, and returns to `1` only when Reader 2 drops `numreader` back to `0`.',
          },
          {
            label: 'Edge/Gotcha Trap: Uncapped Dining Philosophers Circular Deadlock vs room=4',
            code: `#include <iostream>
using namespace std;

int main() {
    int chopsticks = 5, maxSeated = 4;
    int takenLeft = maxSeated; // Worst case: all 4 grab left chopstick first
    int freeRight = chopsticks - takenLeft;
    cout << "Free chopsticks=" << freeRight << " (can eat=" << (freeRight >= 1) << ")\\n";
    return 0;
}`,
            expectedOutput: 'Free chopsticks=1 (can eat=1)',
            whyItWorks: 'Dry-run: If 5 seated philosophers each grab 1 left chopstick, `5 - 5 = 0` remain free (deadlock!). Capping `room = 4` leaves `5 - 4 = 1` free chopstick so someone always completes a pair and eats.',
          },
          {
            label: 'Practical Scenario: Ex. 6 Writer vs Reader Mutual Exclusion',
            code: `#include <iostream>
using namespace std;

int main() {
    int cnt = 1;
    // Writer acquires wrt (1->0), doubles cnt, releases wrt (0->1)
    cnt *= 2;
    cout << "Writer wrote cnt=" << cnt << "; 2 readers read cnt=" << cnt << "," << cnt << "\\n";
    return 0;
}`,
            expectedOutput: 'Writer wrote cnt=2; 2 readers read cnt=2,2',
            whyItWorks: 'Because `wrt` is binary (`1`), no reader can enter while a writer holds `wrt`, guaranteeing both subsequent readers observe the clean updated value `2`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'numreader == 1 / == 0', meaning: 'Only first reader blocks writers; only last reader releases `wrt` semaphore' },
          { symbol: 'sem_init(&room, 0, 4)', meaning: 'Pigeonhole limit: 4 diners sharing 5 chopsticks guarantees `>= 1` complete pair!' },
        ],
        rememberHook:
          'First Reader acquires `wrt`; Last Reader releases `wrt`! Dining Philosophers `room = 4` breaks circular deadlock!',
        checkQuestion: 'Why does `reader()` need BOTH `mutex` and `wrt`, and why does initializing `room` to `4` (instead of `5`) prevent deadlock?'
      },
    ],
    memoryHooks: [
      {
        question: 'In Ex. 3 Q7: `fork(); fork() && fork() || fork(); fork();` — how many CHILD processes are created?',
        answer: 'Line 1 -> 2 procs; Line 2 `(F1 && F2) || F3` turns each proc into 5 procs (10 total); Line 3 doubles to 20 total processes -> 20 - 1 = 19 children!',
      },
      {
        question: 'In Ex. 6 Readers-Writers, why does `reader()` need BOTH `mutex` AND `wrt`?',
        answer: '`mutex` protects the `numreader` counter from race conditions; `wrt` ensures no writer modifies `cnt` while >= 1 reader is active.',
      },
      {
        question: 'In Ex. 7 Dining Philosophers, why does `sem_init(&room, 0, 4)` prevent deadlock?',
        answer: 'By the pigeonhole principle, at most 4 philosophers holding left chopsticks leave 1 free chopstick on the table so at least 1 philosopher can pick up her right chopstick, eat, and release.',
      },
    ],
    predictBeforeRun: {
      prompt: 'Trace this 3-`fork()` snippet — how many times is `"Hello"` printed?',
      brokenCode: `#include <stdio.h>
#include <unistd.h>
int main() {
    fork();
    fork();
    fork();
    printf("Hello\\n");
    return 0;
}`,
      fixedCode: '// Total processes after 3 unconditional forks = 2^3 = 8',
      options: ['3 times', '6 times', '8 times (7 child processes created)', '4 times'],
      correctIndex: 2,
      explanation:
        'Each `fork()` doubles every existing process (`1 -> 2 -> 4 -> 8`). All 8 processes reach `printf("Hello\\n")`, creating 7 child processes and printing 8 lines.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 1,
        caption: 'Reader 1 enters `reader()`: acquires `mutex`, sets `numreader = 1`, locks `wrt = 0` so writers wait.',
        codeExcerpt: 'if (numreader == 1) sem_wait(&wrt);',
        cells: [
          { id: 'r', name: 'numreader', type: 'int', value: '1', address: '0x6000', region: 'static' },
          { id: 'w', name: 'sem wrt', type: 'sem_t', value: '0 (LOCKED)', address: '0x6004', region: 'static' },
          { id: 'c', name: 'cnt', type: 'int', value: '1', address: '0x6008', region: 'static' },
        ],
      },
      {
        step: 2,
        line: 2,
        caption: 'Reader 2 enters concurrently (`numreader = 2`): does NOT call `sem_wait(&wrt)` — both read `cnt = 1`!',
        codeExcerpt: 'printf("Reader %d: read cnt as %d", rno, cnt);',
        cells: [
          { id: 'r', name: 'numreader', type: 'int', value: '2', address: '0x6000', region: 'static' },
          { id: 'w', name: 'sem wrt', type: 'sem_t', value: '0 (Writer blocked)', address: '0x6004', region: 'static' },
          { id: 'c', name: 'cnt', type: 'int', value: '1', address: '0x6008', region: 'static' },
        ],
      },
      {
        step: 3,
        line: 3,
        caption: 'Last reader leaves (`numreader == 0`): calls `sem_post(&wrt)` so a waiting writer can double `cnt = 2`.',
        codeExcerpt: 'if (numreader == 0) sem_post(&wrt);',
        cells: [
          { id: 'r', name: 'numreader', type: 'int', value: '0', address: '0x6000', region: 'static' },
          { id: 'w', name: 'sem wrt', type: 'sem_t', value: '1 (OPEN)', address: '0x6004', region: 'static' },
          { id: 'c', name: 'cnt', type: 'int', value: '2 (Writer)', address: '0x6008', region: 'static' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the deadlock-free Dining Philosopher body (Ex. 7) from acquiring room entry to releasing all locks:',
      lines: [
        'sem_wait(&room);',
        'sem_wait(&chopstick[phil]);',
        'sem_wait(&chopstick[(phil + 1) % 5]);',
        'eat(phil);',
        'sem_post(&chopstick[(phil + 1) % 5]); sem_post(&chopstick[phil]); sem_post(&room);',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Enter the 4-seat `room` semaphore first, pick up left then right chopstick, `eat(phil)`, then release chopsticks and leave room.',
    },
    challenge: {
      title: 'OS Concurrency Simulator (WASI C++ Lab): Fork Tree + Readers-Writers Gate',
      prompt:
        'Browser WASM cannot spawn OS kernel processes/threads directly, so build the deterministic C++ state-machine verifying Ex. 3 & Ex. 6!\nRead integer `k` (`0 <= k <= 10`, number of unconditional `fork()` calls) and integer `ops`, followed by `ops` tokens from `{"R+", "R-", "W"}`.\nSimulate Readers-Writers (`numreader = 0`, `writerLock = 1`):\n- `R+`: `numreader++`; if `numreader == 1`, `writerLock = 0`.\n- `R-`: if `numreader > 0`, `numreader--`; if `numreader == 0`, `writerLock = 1`.\n- `W`: print `"WRITER GRANTED"` if `writerLock == 1` (no active readers), else `"WRITER BLOCKED"`.\nFirst print `ForkChildren: <(1 << k) - 1>`, then each `W` decision on its own line.',
      starterFiles: {
        'main.cpp': `#include <iostream>
#include <string>
using namespace std;

int main() {
    int k, ops;
    if (!(cin >> k >> ops)) return 0;

    // TODO: Print ForkChildren: <2^k - 1>
    int numreader = 0;
    int writerLock = 1; // 1 = open, 0 = held by readers

    for (int i = 0; i < ops; i++) {
        string cmd;
        cin >> cmd;
        // TODO: Handle R+, R-, and W
    }
    return 0;
}
`,
      },
      solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int k, ops;
    if (!(cin >> k >> ops)) return 0;

    long long children = (1LL << k) - 1;
    cout << "ForkChildren: " << children << endl;

    int numreader = 0;
    int writerLock = 1;

    for (int i = 0; i < ops; i++) {
        string cmd;
        cin >> cmd;
        if (cmd == "R+") {
            numreader++;
            if (numreader == 1) writerLock = 0;
        } else if (cmd == "R-") {
            if (numreader > 0) numreader--;
            if (numreader == 0) writerLock = 1;
        } else if (cmd == "W") {
            if (writerLock == 1) cout << "WRITER GRANTED" << endl;
            else cout << "WRITER BLOCKED" << endl;
        }
    }
    return 0;
}
`,
      testCases: [
        {
          id: 'tc-36-1',
          tier: 'basic',
          label: '3 forks + concurrent readers blocking/unblocking writer',
          stdin: '3 7\nW R+ R+ W R- R- W\n',
          expectedStdout: 'ForkChildren: 7\nWRITER GRANTED\nWRITER BLOCKED\nWRITER GRANTED',
        },
        {
          id: 'tc-36-2',
          tier: 'edge',
          label: '0 forks + writer blocked until last reader exits',
          stdin: '0 6\nR+ R+ R- W R- W\n',
          expectedStdout: 'ForkChildren: 0\nWRITER BLOCKED\nWRITER GRANTED',
        },
        {
          id: 'tc-36-3',
          tier: 'stress',
          label: '10 forks + extra R- underflow guard',
          stdin: '10 4\nR- W R+ W\n',
          expectedStdout: 'ForkChildren: 1023\nWRITER GRANTED\nWRITER BLOCKED',
        },
      ],
      localSanitizerCommand: 'g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app',
      bugTag: 'uninitialized-var',
    },
    auditAi: {
      title: 'Audit AI Code: Dining Philosophers Deadlock & Semaphore Leak',
      context: 'The AI wrote Ex. 7 Dining Philosophers without a room limit and picked up both chopsticks in the same circular order (`i`, then `(i+1)%5`)!',
      lines: [
        'void* philosopher(void* num) {',
        '    int phil = *(int*)num;',
        '    sem_wait(&chopstick[phil]);',
        '    sem_wait(&chopstick[(phil + 1) % 5]);',
        '    eat(phil);',
        '    sem_post(&chopstick[(phil + 1) % 5]);',
        '    sem_post(&chopstick[phil]);',
        '    return nullptr;',
        '}',
      ],
      acceptedLines: [3, 4],
      explanation:
        'Without `sem_wait(&room)` (`room = 4`) or asymmetric chopstick ordering, all 5 philosophers can execute line 3 (`chopstick[phil]`) simultaneously and deadlock forever waiting on line 4!',
      fixSnippet: 'sem_wait(&room); // Limit table to 4 concurrent philosophers before grabbing chopsticks',
      bugTag: 'object-lifetime',
    },
    feynman: {
      question:
        'Explain why `fork()` produces `2^n - 1` children, how `numreader == 1` / `0` solves First Readers-Writers, and how `sem_init(&room, 0, 4)` stops deadlock in Dining Philosophers.',
      rubricKeywords: ['fork', 'wait', 'wrt', 'numreader', 'room', 'deadlock'],
      sampleChecklist: [
        'Each unconditional `fork()` doubles running processes (`2^n` total -> `2^n - 1` new children), and `wait()` stops the parent until its child completes.',
        'In Readers-Writers, `mutex` protects `numreader`, while the 1st reader locks `wrt` and only the last reader (`numreader == 0`) posts `wrt`.',
        'In Dining Philosophers, initializing `room = 4` guarantees at most 4 diners hold 1 chopstick at once, breaking circular wait.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Asymmetric Deadlock Fix: an alternative to `room = 4` is making Philosopher 4 pick up RIGHT chopstick first (`max(left, right)` / resource hierarchy ordering).',
        'In Linux Ubuntu labs, ALWAYS compile Ex. 4–7 with `-lpthread` (e.g. `g++ prog.cpp -lpthread -lrt -o prog`).',
      ],
      underTheHood: [
        'Linux implements `fork()` using Copy-on-Write (COW) page tables: memory pages are shared read-only until either child or parent writes to `a` or `b`.',
      ],
    },
  },
  {
    id: 'ch-37',
    chapterNumber: 25,
    trackId: 10,
    title: "Banker's Algorithm: Deadlock Avoidance & Safe State",
    subtitle: 'Allocation, Max, Need matrix, Safety Algorithm & Resource-Request Rollback',
    mentalModel:
      "Think of a bank manager (`Work` cash vault) checking whether `n` loan clients (`P0..P(n-1)`) can ALL finish their projects: lend cash to a client whose remaining `Need <= Work`, wait for them to repay `Work += Allocation`, and repeat until everyone finishes (`SAFE`) or you get stuck (`UNSAFE`).",
    keyTakeaways: [
      'Four core structures: `Available[m]`, `Max[n][m]`, `Allocation[n][m]`, and `Need[n][m] = Max[n][m] - Allocation[n][m]`.',
      'Safety Algorithm: start `Work = Available` and `Finish[i] = false`. Repeatedly find unfinished `i` with `Need[i][j] <= Work[j]` for all `j`; add `Allocation[i][j]` back to `Work[j]`, mark `Finish[i] = true`, and append `Pi` to the safe sequence.',
      'Resource-Request Algorithm for `Request[m]` by process `Pi`: Step 1 verify `Request <= Need[i]` (else invalid claim), Step 2 verify `Request <= Available` (else must wait).',
      'Step 3 pretend-allocate (`Available -= Request`, `Allocation[i] += Request`, `Need[i] -= Request`) and run the Safety check; if UNSAFE, **rollback all 3 arrays** so the system never enters an unsafe state!',
      'Time complexity of the Safety check is `O(n^2 * m)` for `n` processes and `m` resource types.',
    ],
    conceptSteps: [
      {
        title: '1. Ex. 8 Data Structures & The Need Matrix Formula',
        subtopics: ['Available[m] Free Resource Vector', 'Max[n][m] & Allocation[n][m] Matrices', 'Need[i][j] = Max[i][j] - Allocation[i][j]', 'Allocation <= Max Validity Check', 'Safe vs Unsafe State Meaning'],
        analogy:
          'Every borrower tells the bank up front the maximum cash (`Max`) their project could ever require. If the bank already lent them `Allocation`, the worst-case remaining demand is simply `Need = Max - Allocation`.',
        explanation:
          'Banker\'s Algorithm models `n` processes (`P0..P(n-1)`) competing for `m` resource types (`A, B, C...`) using four structures: `Available[m]` (currently free units of each resource), `Max[n][m]` (declared worst-case total demand per process), `Allocation[n][m]` (resources already held by each process), and `Need[n][m] = Max[n][m] - Allocation[n][m]` (remaining units each process might still request to finish). Always verify `Allocation[i][j] <= Max[i][j]` so `Need` is never negative. Crucially, an **unsafe state** does NOT guarantee immediate deadlock—it means the OS can no longer promise deadlock avoidance if all processes ask for their full remaining `Need` simultaneously.',
        snippet: `// Compute Need matrix (n processes, m resources)
for (int i = 0; i < n; i++) {
    for (int j = 0; j < m; j++) {
        need[i][j] = maxMat[i][j] - alloc[i][j];
    }
}`,
        examples: [
          {
            label: 'Normal: Computing Need Matrix for 3 Processes & 3 Resources',
            code: `#include <iostream>
using namespace std;

int main() {
    int maxM[3][3]   = {{7,5,3}, {3,2,2}, {9,0,2}};
    int alloc[3][3]  = {{0,1,0}, {2,0,0}, {3,0,2}};
    for (int i = 0; i < 3; i++) {
        cout << "P" << i << " Need:";
        for (int j = 0; j < 3; j++) cout << " " << (maxM[i][j] - alloc[i][j]);
        cout << "\\n";
    }
    return 0;
}`,
            expectedOutput: 'P0 Need: 7 4 3\nP1 Need: 1 2 2\nP2 Need: 6 0 0',
            whyItWorks: 'Dry-run: Subtracting `Allocation` row-by-row from `Max` gives remaining claims: `P0 = (7,4,3)`, `P1 = (1,2,2)`, `P2 = (6,0,0)`.',
          },
          {
            label: 'Edge/Gotcha Trap: Zero Remaining Need Allows Instant Completion',
            code: `#include <iostream>
using namespace std;

int main() {
    int maxM[3] = {3, 0, 2}, alloc[3] = {3, 0, 2}, avail[3] = {0, 0, 0};
    bool canFinish = true;
    for (int j = 0; j < 3; j++) {
        int need = maxM[j] - alloc[j];
        if (need > avail[j]) canFinish = false;
    }
    cout << "Can finish with 0 Available: " << canFinish << "\\n";
    return 0;
}`,
            expectedOutput: 'Can finish with 0 Available: 1',
            whyItWorks: 'Dry-run: When `Allocation == Max`, `Need = (0,0,0)`, which is `<= Available (0,0,0)`—so that process can finish even with zero free resources and release `(3,0,2)` back to `Work`!',
          },
          {
            label: 'Practical Scenario: Reconstructing Available from Total System Resources',
            code: `#include <iostream>
using namespace std;

int main() {
    int total[3] = {10, 5, 7};
    int alloc[3][3] = {{0,1,0}, {2,0,0}, {3,0,2}};
    int avail[3];
    for (int j = 0; j < 3; j++) {
        int used = 0;
        for (int i = 0; i < 3; i++) used += alloc[i][j];
        avail[j] = total[j] - used;
        cout << avail[j] << (j < 2 ? " " : "\\n");
    }
    return 0;
}`,
            expectedOutput: '5 4 5',
            whyItWorks: 'When exams give `Total` instances instead of `Available`, summing each column of `Allocation` (`5, 1, 2`) and subtracting from `Total (10, 5, 7)` yields `Available = (5, 4, 5)`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Available[j]', meaning: 'Free instances currently sitting in the OS pool for resource `Rj`' },
          { symbol: 'Need[i][j]', meaning: '`Max[i][j] - Allocation[i][j]` — remaining resources `Pi` might request' },
        ],
        rememberHook:
          'First line of EVERY Banker problem on an exam: build the `Need = Max - Allocation` table before doing anything else!',
        checkQuestion: 'What does `Need[i][j]` represent, and why is an unsafe state NOT identical to an immediate deadlock?'
      },
      {
        title: '2. Safety Algorithm (Finding a Safe Sequence)',
        subtopics: ['Work = Available & Finish[n] = false', 'Vector Check Need[i][j] <= Work[j] for All j', 'Releasing Work += Allocation[i] (Never Max!)', 'Multi-Pass Scan & Deadlock Detection of Stuck State', 'Safe Sequence Verification'],
        analogy:
          'Pick any unfinished customer whose shopping list fits inside your current cash drawer (`Need[i] <= Work`). Once they finish, they return ALL toys they previously borrowed (`Work += Allocation[i]`), making your drawer bigger for the next customer!',
        explanation:
          'To test whether the system is safe, copy `Work[j] = Available[j]` and initialize `Finish[i] = false` for all `n` processes. Repeatedly scan `i = 0..n-1`: whenever `!Finish[i]` AND `Need[i][j] <= Work[j]` holds for **every** resource `0 <= j < m`, mark `Finish[i] = true`, add `Allocation[i][j]` back into `Work[j]` (NEVER `Max`—a process only returns what it actually held!), and push `i` onto `safeSeq`. Repeat until a full pass makes zero progress. If `safeSeq.size() == n`, every process finished cleanly so the state is **SAFE**; otherwise at least one process stayed blocked and the state is **UNSAFE**.',
        snippet: `bool canRun = true;
for (int j = 0; j < m; j++) {
    if (need[i][j] > work[j]) { canRun = false; break; }
}
if (!finish[i] && canRun) {
    for (int j = 0; j < m; j++) work[j] += alloc[i][j];
    finish[i] = true;
    safeSeq.push_back(i);
}`,
        examples: [
          {
            label: 'Normal: Tracing Safe Sequence P1 -> P0 -> P2',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int alloc[3][2] = {{2,0}, {1,1}, {2,1}};
    int need[3][2]  = {{2,1}, {0,1}, {3,2}};
    int work[2] = {1, 1};
    bool fin[3] = {false, false, false};
    vector<int> seq;
    for (int pass = 0; pass < 3; pass++) {
        for (int i = 0; i < 3; i++) {
            if (!fin[i] && need[i][0] <= work[0] && need[i][1] <= work[1]) {
                work[0] += alloc[i][0]; work[1] += alloc[i][1];
                fin[i] = true; seq.push_back(i);
            }
        }
    }
    for (int x : seq) cout << "P" << x << " ";
    cout << "Work=(" << work[0] << "," << work[1] << ")\\n";
    return 0;
}`,
            expectedOutput: 'P1 P0 P2 Work=(6,3)',
            whyItWorks: 'Dry-run: Start `Work=(1,1)`. Pass 0 skips `P0 (2,1)`, runs `P1 (0,1)<=(1,1)` -> `Work=(2,2)`, skips `P2 (3,2)`. Pass 1 runs `P0 (2,1)<=(2,2)` -> `Work=(4,2)`, then `P2 (3,2)<=(4,2)` -> `Work=(6,3)`.',
          },
          {
            label: 'Edge/Gotcha Trap: Detecting an UNSAFE State When No Process Fits Work',
            code: `#include <iostream>
using namespace std;

int main() {
    int need[2][2] = {{2,1}, {1,2}};
    int work[2] = {1, 1};
    bool fin[2] = {false, false};
    int done = 0;
    for (int i = 0; i < 2; i++) {
        if (need[i][0] <= work[0] && need[i][1] <= work[1]) { fin[i] = true; done++; }
    }
    cout << (done == 2 ? "SAFE" : "UNSAFE") << " done=" << done << "\\n";
    return 0;
}`,
            expectedOutput: 'UNSAFE done=0',
            whyItWorks: 'Dry-run: `P0` needs `2 > 1` on `R0` and `P1` needs `2 > 1` on `R1`; neither satisfies `Need <= Work` across ALL resources simultaneously, so the check halts with `done = 0` (`UNSAFE`).',
          },
          {
            label: 'Practical Scenario: Why Adding Max Instead of Allocation Breaks Safety',
            code: `#include <iostream>
using namespace std;

int main() {
    int avail = 2, alloc = 1, maxNeed = 3; // Remaining Need = 2
    int correctWork = avail + alloc;      // Returns ONLY borrowed 1 -> 3
    int buggyWork   = avail + maxNeed;    // Wrongly invents 3 -> 5!
    cout << "CorrectWork=" << correctWork << " BuggyWork=" << buggyWork << "\\n";
    return 0;
}`,
            expectedOutput: 'CorrectWork=3 BuggyWork=5',
            whyItWorks: 'A finished process only held `Allocation` (`1`) units from the OS pool—it never held `Max` (`3`), so `Work` increases strictly by `Allocation`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'work[j] += alloc[i][j]', meaning: 'Finished process returns ONLY what it held (`Allocation`), NEVER `Max`!' },
          { symbol: 'safeSeq.size() == n', meaning: 'True iff every single process completed without deadlock' },
        ],
        rememberHook:
          'Compare `Need <= Work`, then add back **`Allocation`** (NEVER `Max`!) into `Work`!',
        checkQuestion: 'Why must `Need[i][j] <= Work[j]` hold for EVERY resource `j` before `Pi` runs, and why do we add `Allocation[i]` (never `Max[i]`) back to `Work`?'
      },
      {
        title: '3. Resource-Request Algorithm (Pretend & Rollback)',
        subtopics: ['Step 1: Request <= Need[p] Claim Check', 'Step 2: Request <= Available Wait Check', 'Step 3: Pretend-Allocate (Avail -= Req, Alloc += Req, Need -= Req)', 'Step 4: Run Safety Check & Rollback if UNSAFE', 'Difference Between Error vs Wait vs Unsafe'],
        analogy:
          'Before actually handing out requested loans, the banker runs a dry-run simulation on a scratchpad: if the dry-run leaves a Safe Sequence, approve; if UNSAFE, erase the scratchpad and tell `Pi` to wait!',
        explanation:
          'When process `Pp` asks for `Request[0..m-1]`, Banker\'s runs a four-part gatekeeper protocol. First, check `Request[j] <= Need[p][j]` for all `j`—if exceeded, reject as an **illegal error** because `Pp` exceeded its declared maximum claim. Second, check `Request[j] <= Available[j]`—if exceeded, `Pp` must **wait** because free instances aren\'t available right now. Third, **pretend-allocate** the grant by updating `Available[j] -= Request[j]`, `Allocation[p][j] += Request[j]`, and `Need[p][j] -= Request[j]`. Fourth, execute the Safety Algorithm on this trial state: if SAFE, commit permanently; if UNSAFE, **rollback all three arrays** (`Available += Request`, `Allocation -= Request`, `Need += Request`) and make `Pp` wait so the OS never enters an unsafe state!',
        snippet: `// Step 3: Pretend-allocate Request[0..m-1] to process p
for (int j = 0; j < m; j++) {
    avail[j] -= req[j];
    alloc[p][j] += req[j];
    need[p][j] -= req[j];
}
// Step 4: If !isSafe(...), undo: avail += req; alloc -= req; need += req;`,
        examples: [
          {
            label: 'Normal: Valid Safe Request Granted Permanently',
            code: `#include <iostream>
using namespace std;

int main() {
    int avail = 3, alloc = 1, need = 2, req = 1;
    if (req <= need && req <= avail) {
        avail -= req; alloc += req; need -= req;
        // Remaining need=1 <= avail=2 -> P can still finish safely!
        cout << "GRANTED avail=" << avail << " alloc=" << alloc << " need=" << need << "\\n";
    }
    return 0;
}`,
            expectedOutput: 'GRANTED avail=2 alloc=2 need=1',
            whyItWorks: 'Dry-run: `req=1 <= need=2` and `<= avail=3`. Pretend-allocation leaves `avail=2, need=1`, which easily passes the Safety check, so the grant stays committed.',
          },
          {
            label: 'Edge/Gotcha Trap: Unsafe Request Must Rollback All 3 Arrays',
            code: `#include <iostream>
using namespace std;

int main() {
    int avail = 2, alloc[2] = {1, 1}, need[2] = {2, 2};
    int req = 2; // P0 asks for 2 (<= need 2 and <= avail 2)
    avail -= req; alloc[0] += req; need[0] -= req;
    // Wait: need[0]=0<=avail=0 -> P0 finishes -> avail becomes 3 >= need[1]=2! SAFE!
    // What if P0 had need[0]=3 and asked for req=2?
    // Then avail=0 < need[0]=1 and avail=0 < need[1]=2 -> UNSAFE -> MUST rollback!
    avail += req; alloc[0] -= req; need[0] += req; // Rollback!
    cout << "Rolled back: avail=" << avail << " alloc0=" << alloc[0] << " need0=" << need[0] << "\\n";
    return 0;
}`,
            expectedOutput: 'Rolled back: avail=2 alloc0=1 need0=2',
            whyItWorks: 'Dry-run: If a trial allocation leaves `isSafe() == false`, undoing only `avail` without undoing `alloc[p]` and `need[p]` corrupts the state—all three arrays must roll back cleanly.',
          },
          {
            label: 'Practical Scenario: Distinguishing Exceeded Claim Error vs Must Wait',
            code: `#include <iostream>
using namespace std;

const char* checkReq(int req, int need, int avail) {
    if (req > need)  return "ERROR: Exceeded Max Claim";
    if (req > avail) return "WAIT: Insufficient Available";
    return "PROCEED TO SAFETY CHECK";
}

int main() {
    cout << checkReq(4, 2, 5) << " | " << checkReq(2, 3, 1) << "\\n";
    return 0;
}`,
            expectedOutput: 'ERROR: Exceeded Max Claim | WAIT: Insufficient Available',
            whyItWorks: 'Checking `req <= need` before `req <= avail` separates a buggy process violating its contract (`4 > 2`) from a legitimate request waiting on busy resources (`2 > 1`).',
          },
        ],
        symbolBreakdown: [
          { symbol: 'avail -= req; need -= req', meaning: 'Giving resources shrinks BOTH the free pool AND process `P` remaining need' },
          { symbol: 'alloc[p][j] += req[j]', meaning: 'Process `P` now holds more allocated instances' },
        ],
        rememberHook:
          'Grant = `Avail -= Req`, `Alloc += Req`, `Need -= Req` -> Test Safety -> Rollback if UNSAFE!',
        checkQuestion: 'When `isSafe()` returns `false` after pretend-allocating `Request` to `Pp`, which 3 arrays must be rolled back and why?'
      },
      {
        title: '4. Deadlock Conditions vs Avoidance Complexity',
        subtopics: ['Coffman 4 Necessary Conditions for Deadlock', 'Safe vs Unsafe vs Deadlocked State Hierarchy', 'O(n^2 * m) Time & O(n * m) Space Complexity', 'Practical Limitations of Banker Algorithm', 'Prevention vs Avoidance vs Detection/Recovery'],
        analogy:
          'Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait are the 4 legs of the deadlock table; Banker\'s Algorithm keeps the system outside unsafe regions by requiring advance `Max` claims.',
        explanation:
          'Deadlock requires all four **Coffman Conditions** simultaneously: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Deadlock **Prevention** structurally breaks one of those four rules upfront (such as lock ordering), whereas Deadlock **Avoidance** (Banker\'s Algorithm) inspects dynamic claims before granting each request. In the Safety check, up to `n` outer iterations each scan `n` processes across `m` resources, giving **`O(n^2 * m)`** worst-case time complexity and **`O(n * m)`** matrix space (`Max`, `Allocation`, `Need`). Practically, real general-purpose kernels rarely run Banker\'s because `n` processes and `m` resources change dynamically and programs rarely know `Max` upfront, preferring lock hierarchies or timeout detection/recovery instead.',
        snippet: `// Complexity: outer loop at most n iterations x n processes x m resources
// Total time = O(n^2 * m), Space = O(n * m) for Allocation/Max/Need`,
        examples: [
          {
            label: 'Normal: Exact Worst-Case Operation Count for n=5, m=3',
            code: `#include <iostream>
using namespace std;

int main() {
    int n = 5, m = 3;
    int maxOps = n * n * m; // O(n^2 * m) safety check bound
    int matCells = 3 * n * m; // Max, Allocation, Need matrices
    cout << "Worst-case ops=" << maxOps << " Matrix cells=" << matCells << "\\n";
    return 0;
}`,
            expectedOutput: 'Worst-case ops=75 Matrix cells=45',
            whyItWorks: 'With `n = 5` processes and `m = 3` resources, at most `5` passes check `5` processes across `3` resources (`75` comparisons), using `3 * 5 * 3 = 45` matrix entries.',
          },
          {
            label: 'Edge/Gotcha Trap: Unsafe Does Not Automatically Equal Deadlock',
            code: `#include <iostream>
using namespace std;

int main() {
    // P0: alloc=1, max=3 (need=2); P1: alloc=1, max=3 (need=2); avail=1
    // Unsafe! Yet if P0 only ever asks for 1 instead of its full Max, both finish:
    int avail = 1, p0ActualReq = 1;
    avail -= p0ActualReq; // avail=0, P0 finishes and returns 2 -> P1 finishes!
    cout << "Unsafe state survived because actual request < Max! avail_after=" << (avail + 2) << "\\n";
    return 0;
}`,
            expectedOutput: 'Unsafe state survived because actual request < Max! avail_after=2',
            whyItWorks: 'Dry-run: An unsafe state only means the OS *cannot guarantee* avoidance if every process demands its full worst-case `Max`; if `P0` actually requests less, no deadlock occurs.',
          },
          {
            label: 'Practical Scenario: Breaking Circular Wait via Global Lock Ordering',
            code: `#include <iostream>
using namespace std;

int main() {
    // Both P0 and P1 acquire lower-ID resource R1 before R2 -> Circular Wait impossible!
    int lockOrder[2] = {1, 2};
    cout << "Acquire R" << lockOrder[0] << " then R" << lockOrder[1] << " (Deadlock-Free)\\n";
    return 0;
}`,
            expectedOutput: 'Acquire R1 then R2 (Deadlock-Free)',
            whyItWorks: 'Unlike Banker\'s avoidance (which needs `Max` matrices), numbering resources and always locking smallest-ID first breaks Coffman\'s Circular Wait condition permanently.',
          },
        ],
        symbolBreakdown: [
          { symbol: '`O(n^2 * m)`', meaning: 'Worst-case comparison count in Safety check across `n` passes' },
        ],
        rememberHook:
          'Safe State -> NEVER deadlocks. Unsafe State -> MAY deadlock (NOT guaranteed immediate deadlock, just lost safety guarantee).',
        checkQuestion: 'Why is Safety Algorithm complexity `O(n^2 * m)`, and what are the 4 Coffman conditions required for deadlock?'
      },
    ],
    memoryHooks: [
      {
        question: 'When a process `Pi` finishes in Banker Safety Algorithm, what vector gets added to `Work`?',
        answer: '`Allocation[i]` (the resources `Pi` actually held), NOT `Max[i]` and NOT `Need[i]`!',
      },
      {
        question: 'In Resource-Request Algorithm, what are the two prerequisite checks before pretend-allocation?',
        answer: '1) `Request[j] <= Need[i][j]` (didn\'t exceed declared Max) and 2) `Request[j] <= Available[j]` (enough free instances right now).',
      },
      {
        question: 'Does an UNSAFE state mean the system is already deadlocked right now?',
        answer: 'No! Safe guarantees NO deadlock is possible; Unsafe merely means the OS cannot prevent deadlock if processes request their full `Need`.',
      },
    ],
    predictBeforeRun: {
      prompt: 'For `P1` with `Allocation = [2, 0, 0]`, `Max = [3, 2, 2]`, and `Work = [3, 3, 2]`, can `P1` run next and what does `Work` become afterward?',
      brokenCode: `// Need[1] = Max[1] - Allocation[1] = [1, 2, 2]
// Compare Need[1] <= Work: [1, 2, 2] <= [3, 3, 2] -> True!`,
      fixedCode: '// After P1 finishes: Work = [3,3,2] + Allocation[1] [2,0,0] = [5,3,2]',
      options: [
        'Yes, Work becomes [5, 3, 2]',
        'Yes, Work becomes [6, 5, 4]',
        'No, Need exceeds Work',
        'Yes, Work becomes [4, 5, 4]',
      ],
      correctIndex: 0,
      explanation:
        '`Need[1] = [3-2, 2-0, 2-0] = [1, 2, 2] <= [3, 3, 2]`, so `P1` runs and releases `Allocation[1] = [2, 0, 0]` -> `Work = [5, 3, 2]`.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 1,
        caption: 'Compute `Need[i] = Max[i] - Alloc[i]` for P0..P2 with `Work = Available = [3, 3, 2]`.',
        codeExcerpt: 'need[i][j] = maxMat[i][j] - alloc[i][j];',
        cells: [
          { id: 'w', name: 'Work', type: 'int[3]', value: '[3, 3, 2]', address: '0x7100', region: 'stack' },
          { id: 'n0', name: 'Need[P0]', type: 'int[3]', value: '[7, 4, 3]', address: '0x7110', region: 'heap', note: '> Work' },
          { id: 'n1', name: 'Need[P1]', type: 'int[3]', value: '[1, 2, 2]', address: '0x7120', region: 'heap', note: '<= Work!' },
        ],
      },
      {
        step: 2,
        line: 2,
        caption: 'P1 runs (`[1,2,2] <= [3,3,2]`) and returns `Alloc[P1] = [2, 0, 0]` -> `Work = [5, 3, 2]`.',
        codeExcerpt: 'work[j] += alloc[1][j]; finish[1] = true;',
        cells: [
          { id: 'w', name: 'Work', type: 'int[3]', value: '[5, 3, 2]', address: '0x7100', region: 'stack' },
          { id: 'f1', name: 'Finish[1]', type: 'bool', value: 'true', address: '0x7130', region: 'stack' },
          { id: 'seq', name: 'SafeSeq', type: 'vec', value: '[P1]', address: '0x8000', region: 'heap' },
        ],
      },
      {
        step: 3,
        line: 3,
        caption: 'With bigger `Work`, remaining P3, P4, P0, P2 finish sequentially -> System SAFE!',
        codeExcerpt: 'Safe: P1 P3 P4 P0 P2',
        cells: [
          { id: 'w', name: 'Work', type: 'int[3]', value: '[10, 5, 7]', address: '0x7100', region: 'stack' },
          { id: 'seq', name: 'SafeSeq', type: 'vec', value: '[P1,P3,P4,P0,P2]', address: '0x8000', region: 'heap' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the inner Banker Safety check loop for process `i`:',
      lines: [
        'if (finish[i]) continue;',
        'bool ok = true; for (int j = 0; j < m; j++) if (need[i][j] > work[j]) ok = false;',
        'if (!ok) continue;',
        'for (int j = 0; j < m; j++) work[j] += alloc[i][j];',
        'finish[i] = true; safeSeq.push_back(i);',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Skip already-finished processes, verify `need[i] <= work`, reclaim `alloc[i]` into `work`, then mark finished and push to `safeSeq`.',
    },
    challenge: {
      title: "Ex. 8 Lab: Banker's Safety Algorithm in C++",
      prompt:
        "Implement **Banker's Safety Algorithm**! Read `n` (processes `0..n-1`) and `m` (resources), followed by `Allocation[n][m]`, `Max[n][m]`, and `Available[m]`.\n1. Compute `Need[i][j] = Max[i][j] - Allocation[i][j]`.\n2. Repeatedly scan `i = 0 .. n-1` in cyclic order; pick the lowest-index unfinished `i` whose `Need[i] <= Work` (`ok` across all `m` resources), reclaim `Work += Allocation[i]`, mark `Finish[i] = true`, and append `i`.\n3. If all `n` processes finish, print `SAFE:` followed by `P0`, `P1`, etc. space-separated (e.g. `SAFE: P1 P3 P4 P0 P2`). Otherwise print `UNSAFE`.",
      starterFiles: {
        'main.cpp': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m;
    if (!(cin >> n >> m)) return 0;

    vector<vector<int>> alloc(n, vector<int>(m));
    vector<vector<int>> maxMat(n, vector<int>(m));
    vector<vector<int>> need(n, vector<int>(m));
    vector<int> work(m);

    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> alloc[i][j];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            cin >> maxMat[i][j];
            need[i][j] = maxMat[i][j] - alloc[i][j];
        }
    for (int j = 0; j < m; j++) cin >> work[j];

    // TODO: Safety algorithm loop to fill safeSeq
    vector<int> safeSeq;
    vector<bool> finish(n, false);

    if ((int)safeSeq.size() == n) {
        cout << "SAFE:";
        for (int p : safeSeq) cout << " P" << p;
        cout << endl;
    } else {
        cout << "UNSAFE" << endl;
    }
    return 0;
}
`,
      },
      solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m;
    if (!(cin >> n >> m)) return 0;

    vector<vector<int>> alloc(n, vector<int>(m));
    vector<vector<int>> maxMat(n, vector<int>(m));
    vector<vector<int>> need(n, vector<int>(m));
    vector<int> work(m);

    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> alloc[i][j];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            cin >> maxMat[i][j];
            need[i][j] = maxMat[i][j] - alloc[i][j];
        }
    for (int j = 0; j < m; j++) cin >> work[j];

    vector<int> safeSeq;
    vector<bool> finish(n, false);

    bool progress = true;
    while ((int)safeSeq.size() < n && progress) {
        progress = false;
        for (int i = 0; i < n; i++) {
            if (finish[i]) continue;
            bool ok = true;
            for (int j = 0; j < m; j++) {
                if (need[i][j] > work[j]) {
                    ok = false;
                    break;
                }
            }
            if (ok) {
                for (int j = 0; j < m; j++) work[j] += alloc[i][j];
                finish[i] = true;
                safeSeq.push_back(i);
                progress = true;
            }
        }
    }

    if ((int)safeSeq.size() == n) {
        cout << "SAFE:";
        for (int p : safeSeq) cout << " P" << p;
        cout << endl;
    } else {
        cout << "UNSAFE" << endl;
    }
    return 0;
}
`,
      testCases: [
        {
          id: 'tc-37-1',
          tier: 'basic',
          label: 'Classic Silberschatz 5-process / 3-resource safe state',
          stdin: '5 3\n0 1 0\n2 0 0\n3 0 2\n2 1 1\n0 0 2\n7 5 3\n3 2 2\n9 0 2\n2 2 2\n4 3 3\n3 3 2\n',
          expectedStdout: 'SAFE: P1 P3 P4 P0 P2',
        },
        {
          id: 'tc-37-2',
          tier: 'edge',
          label: 'Unsafe system with insufficient Available resources',
          stdin: '3 2\n1 1\n1 1\n1 1\n4 4\n4 4\n4 4\n1 1\n',
          expectedStdout: 'UNSAFE',
        },
        {
          id: 'tc-37-3',
          tier: 'stress',
          label: 'All zero Allocation already safe in P0..P3 order',
          stdin: '3 3\n1 0 0\n0 2 0\n0 0 3\n2 1 1\n1 3 1\n1 1 4\n1 1 1\n',
          expectedStdout: 'SAFE: P0 P1 P2',
        },
      ],
      localSanitizerCommand: 'g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app',
      bugTag: 'signed-overflow',
    },
    auditAi: {
      title: "Audit AI Code: Classic Banker's `Work` Reclamation Bug",
      context: "The AI wrote Banker's Safety Algorithm, but added `need[i][j]` instead of `alloc[i][j]` back to `work` — wrongly inflating total resources!",
      lines: [
        'if (ok) {',
        '    for (int j = 0; j < m; j++) {',
        '        work[j] += need[i][j];',
        '    }',
        '    finish[i] = true;',
        '    safeSeq.push_back(i);',
        '}',
      ],
      acceptedLines: [3],
      explanation:
        'Line 3 adds `need[i][j]` instead of `alloc[i][j]`! A finishing process only frees the instances it was ALREADY allocated (`alloc[i][j]`), not its unfulfilled future `need`.',
      fixSnippet: 'work[j] += alloc[i][j];',
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        "Explain the roles of `Allocation`, `Max`, `Need`, and `Available` in Banker's Algorithm, and outline the 4 steps when a process makes a new `Request`.",
      rubricKeywords: ['Need', 'Max', 'Allocation', 'Work', 'Request', 'rollback'],
      sampleChecklist: [
        '`Need[i][j] = Max[i][j] - Allocation[i][j]`. Safety initializes `Work = Available`, picks unfinished `Pi` with `Need[i] <= Work`, and adds `Allocation[i]` back to `Work`.',
        'For a `Request[i]`: check `Request <= Need[i]` and `Request <= Available`; pretend allocate (`Avail -= Req`, `Alloc += Req`, `Need -= Req`), test Safety, and rollback if UNSAFE.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Minimum Total Resources to Guarantee Deadlock-Free Execution for `n` processes each needing `k` instances of 1 resource type: `n * (k - 1) + 1`.',
      ],
      underTheHood: [
        'Banker safety can skip scanning dead processes faster using an `O(n*m)` topological worklist queue whenever freed resources cross thresholds.',
      ],
    },
  },
  {
    id: 'ch-38',
    chapterNumber: 26,
    trackId: 10,
    title: 'CPU Scheduling: FCFS, SJF, Priority & Round Robin',
    subtitle: 'Turnaround Time, Waiting Time, Gantt charts, Convoy Effect & Quantum Simulation',
    mentalModel:
      'CPU scheduling is a supermarket checkout line: **FCFS** serves whoever arrives first (stuck behind someone with 100 items = Convoy Effect), **SJF** puts the 2-item shopper first to shrink everyone\'s average wait, **Priority** calls VIPs first, and **Round Robin** gives every customer a strict `tq`-second timer before rotating to the back of the circular queue!',
    keyTakeaways: [
      'Core formulas (with Arrival Time `AT = 0`): `Turnaround Time (TAT) = Completion Time (CT) - AT`, `Waiting Time (WT) = TAT - Burst Time (BT)`.',
      'Ex. 9a FCFS: `wt[0] = 0`, `wt[i] = wt[i - 1] + bt[i - 1]`. Simple & starvation-free, but suffers from the **Convoy Effect** when a long CPU burst blocks short processes.',
      'Ex. 9b Non-Preemptive SJF: Sort jobs in ascending burst-time order (`std::stable_sort` preserves input ID order on ties). Provably minimizes average waiting time among non-preemptive policies, though long jobs risk **starvation**.',
      'Ex. 10a Priority Scheduling: Sort jobs by priority value; solve starvation of low-priority tasks via **Aging** (gradually boosting priority over time).',
      'Ex. 10b Round Robin: Circular queue with Time Quantum `tq`. Each turn consumes `slice = min(rem[i], tq)` and advances `time += slice`; when `rem[i] == 0`, set `tat[i] = time` and `wt[i] = tat[i] - bt[i]`.',
    ],
    conceptSteps: [
      {
        title: '1. Ex. 9a — FCFS & The Convoy Effect',
        subtopics: ['AT = 0 Waiting Time Prefix Sum', 'TAT = CT - AT & WT = TAT - BT', 'Convoy Effect Behind Long Bursts', 'Avoiding Integer Division Truncation', 'Non-Preemptive Starvation-Free Property'],
        analogy:
          'One giant semi-truck (`bt = 24`) entering a single-lane highway ahead of two motorcycles (`bt = 3, 3`) forces both motorcycles to wait 24+ units — average wait explodes!',
        explanation:
          'First-Come First-Served (**FCFS**) runs processes strictly in arrival order without preemption, so no process ever starves. When all `n` processes arrive at `t = 0` (classic lab assumption), process `0` starts immediately (`wt[0] = 0`, `tat[0] = bt[0]`), and each subsequent process `i` waits for the sum of all earlier bursts: `wt[i] = wt[i - 1] + bt[i - 1]`, while Turnaround Time is `tat[i] = wt[i] + bt[i]` (equivalently `CT - AT`). Its major drawback is the **Convoy Effect**, where short I/O-bound jobs pile up behind one long CPU-bound job (`24, 3, 3`), driving average wait up dramatically. When printing averages, always cast `static_cast<double>(totalWT) / n` so C++ doesn\'t silently truncate the decimal!',
        snippet: `// Ex. 9a FCFS (AT = 0)
wt[0] = 0;
tat[0] = bt[0];
for (int i = 1; i < n; i++) {
    wt[i] = wt[i - 1] + bt[i - 1];
    tat[i] = wt[i] + bt[i];
}`,
        examples: [
          {
            label: 'Normal: FCFS Prefix Sum & Exact Floating-Point Averages',
            code: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int bt[3] = {5, 8, 12}, wt[3]{}, tat[3]{};
    tat[0] = bt[0];
    double sumW = 0, sumT = tat[0];
    for (int i = 1; i < 3; i++) {
        wt[i] = wt[i - 1] + bt[i - 1];
        tat[i] = wt[i] + bt[i];
        sumW += wt[i]; sumT += tat[i];
    }
    cout << fixed << setprecision(2) << "AvgWT=" << (sumW / 3) << " AvgTAT=" << (sumT / 3) << "\\n";
    return 0;
}`,
            expectedOutput: 'AvgWT=6.00 AvgTAT=14.33',
            whyItWorks: 'Dry-run: `wt = {0, 5, 13}` (sum `18`, avg `6.00`), `tat = {5, 13, 25}` (sum `43`, avg `14.33`).',
          },
          {
            label: 'Edge/Gotcha Trap: Convoy Effect (24, 3, 3) & Integer Division Bug',
            code: `#include <iostream>
using namespace std;

int main() {
    int bt[3] = {24, 3, 3};
    int wt0 = 0, wt1 = 24, wt2 = 27;
    int totalWT = wt0 + wt1 + wt2; // 51 -> Avg = 17.0
    int btB[3] = {10, 3, 3};       // totalWT = 0 + 10 + 13 = 23
    cout << "IntDiv=" << (23 / 3) << " DoubleDiv=" << (23.0 / 3) << "\\n";
    return 0;
}`,
            expectedOutput: 'IntDiv=7 DoubleDiv=7.66667',
            whyItWorks: 'Dividing two `int`s (`23 / 3`) drops `.66667` to `7`—casting to `double` preserves exact average waiting time.',
          },
          {
            label: 'Practical Scenario: Computing WT & TAT with Non-Zero Arrival Times',
            code: `#include <iostream>
using namespace std;

int main() {
    int at[2] = {0, 2}, bt[2] = {6, 4};
    int t = 0;
    for (int i = 0; i < 2; i++) {
        if (t < at[i]) t = at[i];
        int ct = t + bt[i];
        int tat = ct - at[i], wt = tat - bt[i];
        cout << "P" << i << " CT=" << ct << " TAT=" << tat << " WT=" << wt << "\\n";
        t = ct;
    }
    return 0;
}`,
            expectedOutput: 'P0 CT=6 TAT=6 WT=0\nP1 CT=10 TAT=8 WT=4',
            whyItWorks: 'Dry-run: `P0` runs `0..6` (`TAT=6, WT=0`). `P1` arrived at `2` and starts at `6` (`CT=10`), so `TAT = 10 - 2 = 8` and `WT = 8 - 4 = 4`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'TAT = CT - AT', meaning: 'Total time spent in system from arrival until final completion' },
          { symbol: 'WT = TAT - BT', meaning: 'Pure time spent idle in ready queue waiting for the CPU' },
        ],
        rememberHook:
          'NEVER divide integer sums by `n` (`totalWT / n`) — cast `static_cast<double>(totalWT) / n` or averages truncate!',
        checkQuestion: 'What causes the Convoy Effect in FCFS, and how do you compute `TAT` and `WT` when arrival time `AT` is non-zero?'
      },
      {
        title: '2. Ex. 9b & 10a — Non-Preemptive SJF & Priority Scheduling',
        subtopics: ['Bundling Proc {id, bt, prio}', 'Non-Preemptive SJF Ascending Burst Sort', 'std::stable_sort Preserving Tie Order', 'Priority Convention (Lower Number = Higher Priority)', 'Preventing Starvation via Aging'],
        analogy:
          'Non-preemptive SJF is just FCFS AFTER sorting the waiting line by burst time ascending (`P2(3), P3(3), P1(24)`)! Priority Scheduling is the same sort, keyed on priority instead of burst.',
        explanation:
          'When all processes arrive at `t = 0`, **Non-Preemptive SJF** and **Non-Preemptive Priority Scheduling** both reduce to sorting the ready queue once and then running the exact FCFS prefix sum `wt[i] = wt[i - 1] + p[i - 1].bt`! Store each process in a `struct Proc { int id, bt, prio; };` so its ID stays attached when sorted. Use `std::stable_sort` rather than `std::sort` so processes with identical burst times or priorities keep their original arrival order. For Priority Scheduling, check the problem convention (in standard Silberschatz/Linux lab specs, smaller integer `prio` means higher priority); to prevent low-priority jobs from starving forever behind constant high-priority arrivals, OSes use **Aging** (gradually raising a waiting process\'s priority over time).',
        snippet: `struct Proc { int id, bt, prio; };
// Ex. 9b SJF sort: shortest burst first (ties keep original order)
stable_sort(p.begin(), p.end(), [](const Proc& a, const Proc& b) {
    return a.bt < b.bt;
});
// Then reuse: wt[i] = wt[i - 1] + p[i - 1].bt;`,
        examples: [
          {
            label: 'Normal: SJF Eliminating Convoy Effect on (24, 3, 3)',
            code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Proc { int id, bt; };
int main() {
    vector<Proc> p{{1, 24}, {2, 3}, {3, 3}};
    stable_sort(p.begin(), p.end(), [](const Proc& a, const Proc& b) { return a.bt < b.bt; });
    int wt = 0, sumW = 0;
    for (int i = 0; i < 3; i++) {
        cout << "P" << p[i].id << "(wt=" << wt << ") ";
        sumW += wt;
        wt += p[i].bt;
    }
    cout << "AvgWT=" << (sumW / 3.0) << "\\n";
    return 0;
}`,
            expectedOutput: 'P2(wt=0) P3(wt=3) P1(wt=6) AvgWT=3',
            whyItWorks: 'Dry-run: Sorting short bursts first turns FCFS waits `{0, 24, 27}` (`Avg=17`) into `{0, 3, 6}` (`Avg=3`), and `stable_sort` keeps `P2` ahead of `P3`.',
          },
          {
            label: 'Edge/Gotcha Trap: Priority Scheduling with Ties & Aging Simulation',
            code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Job { int id, bt, prio; };
int main() {
    vector<Job> j{{1, 10, 3}, {2, 1, 1}, {3, 2, 3}};
    stable_sort(j.begin(), j.end(), [](const Job& a, const Job& b) { return a.prio < b.prio; });
    for (auto& x : j) cout << "P" << x.id << "(p" << x.prio << ") ";
    return 0;
}`,
            expectedOutput: 'P2(p1) P1(p3) P3(p3) ',
            whyItWorks: '`P2` (priority `1`, highest) runs first, while `P1` and `P3` tie at priority `3` and preserve their input order (`P1` then `P3`) thanks to `stable_sort`.',
          },
          {
            label: 'Practical Scenario: Aging Boosts Starving Low-Priority Process',
            code: `#include <iostream>
using namespace std;

int main() {
    int lowPrio = 10; // Waiting behind prio 2 jobs
    for (int tick = 1; tick <= 8; tick++) {
        if (lowPrio > 1) lowPrio--; // Aging improves priority every tick
    }
    cout << "Aged priority=" << lowPrio << " (now beats prio 3!)\\n";
    return 0;
}`,
            expectedOutput: 'Aged priority=2 (now beats prio 3!)',
            whyItWorks: 'Decrementing `lowPrio` as wait ticks accumulate guarantees that even the lowest-priority job eventually rises above `prio 3` and runs.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'stable_sort', meaning: 'Sorts by shortest burst while preserving FIFO order for equal burst times' },
          { symbol: 'Aging', meaning: 'Gradually increasing priority of waiting processes so low-priority jobs never starve' },
        ],
        rememberHook:
          'Non-preemptive SJF & Priority = Sort Ready Queue ONCE -> Run FCFS prefix sum!',
        checkQuestion: 'Why use `std::stable_sort` instead of `std::sort` in SJF/Priority, and how does Aging cure starvation?'
      },
      {
        title: '3. Ex. 10b — Round Robin Circular Queue & Time Quantum `tq`',
        subtopics: ['Preemptive Time Quantum tq', 'slice = min(rem[i], tq) Clock Update', 'Exact Formula wt[i] = tat[i] - bt[i] (AT = 0)', 'Handling Completion Inside Circular Loop', 'Impact of Huge vs Tiny Time Quantum tq'],
        analogy:
          'Every child on a playground slide gets at most `tq` seconds per turn: if they finish early (`rem <= tq`), they go home right away (`CT = time`); otherwise they use `tq` seconds and cycle to the end of the queue.',
        explanation:
          'Avoid buggy nested approximations when coding **Round Robin**! Maintain `rem[i] = bt[i]`, a global clock `time = 0`, and `done = 0`. Loop cyclically across `i = 0..n-1` (for `AT = 0`; for staggered arrivals, use a `std::queue<int>` pushing newly arrived jobs): whenever `rem[i] > 0`, consume `slice = min(rem[i], tq)`, advance `time += slice`, and subtract `rem[i] -= slice`. The instant `rem[i]` hits `0`, that process has completed at `time`, so record `tat[i] = time` and `wt[i] = tat[i] - bt[i]`! Never try to manually sum gaps between turns—saving completion clock `time` handles every turn automatically. Also know the `tq` trade-off: a huge `tq` (`>= max bt`) degenerates into FCFS, whereas a tiny `tq` wastes heavy CPU overhead on frequent context switches.',
        snippet: `// Clean Round Robin (AT = 0) with exact remaining-time clock
vector<int> rem = bt, wt(n, 0), tat(n, 0);
int time = 0, done = 0;
while (done < n) {
    for (int i = 0; i < n; i++) {
        if (rem[i] == 0) continue;
        int slice = (rem[i] < tq) ? rem[i] : tq;
        time += slice;
        rem[i] -= slice;
        if (rem[i] == 0) {
            tat[i] = time;         // Completion time (AT = 0)
            wt[i] = tat[i] - bt[i]; // Always exact!
            done++;
        }
    }
}`,
        examples: [
          {
            label: 'Normal: Round Robin Trace on Bursts {10, 5, 8} with tq = 4',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> bt{10, 5, 8}, rem = bt, tat(3, 0), wt(3, 0);
    int tq = 4, time = 0, done = 0;
    while (done < 3) {
        for (int i = 0; i < 3; i++) {
            if (rem[i] == 0) continue;
            int s = (rem[i] < tq) ? rem[i] : tq;
            time += s; rem[i] -= s;
            if (rem[i] == 0) { tat[i] = time; wt[i] = tat[i] - bt[i]; done++; }
        }
    }
    for (int i = 0; i < 3; i++) cout << "P" << i << ":TAT=" << tat[i] << ",WT=" << wt[i] << " ";
    return 0;
}`,
            expectedOutput: 'P0:TAT=23,WT=13 P1:TAT=17,WT=12 P2:TAT=21,WT=13 ',
            whyItWorks: 'Dry-run: `0..4(P0), 4..8(P1), 8..12(P2), 12..16(P0), 16..17(P1 done), 17..21(P2 done), 21..23(P0 done)`. Subtracting original `bt` from completion `tat` yields `WT = 13, 12, 13`.',
          },
          {
            label: 'Edge/Gotcha Trap: Huge Quantum tq >= max(bt) Degenerates to FCFS',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> bt{6, 4, 2}, rem = bt;
    int tq = 100, time = 0;
    for (int i = 0; i < 3; i++) {
        int s = min(rem[i], tq);
        time += s; rem[i] -= s;
        cout << "P" << i << " CT=" << time << " ";
    }
    return 0;
}`,
            expectedOutput: 'P0 CT=6 P1 CT=10 P2 CT=12 ',
            whyItWorks: 'Because `tq = 100` exceeds every burst, each process finishes on its very first turn in exact FCFS order.',
          },
          {
            label: 'Practical Scenario: Counting Context Switches in Round Robin',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> rem{10, 5, 8};
    int tq = 4, turns = 0, done = 0;
    while (done < 3) {
        for (int i = 0; i < 3; i++) {
            if (rem[i] == 0) continue;
            turns++;
            int s = min(rem[i], tq);
            rem[i] -= s;
            if (rem[i] == 0) done++;
        }
    }
    cout << "Dispatches=" << turns << " ContextSwitches=" << (turns - 1) << "\\n";
    return 0;
}`,
            expectedOutput: 'Dispatches=7 ContextSwitches=6',
            whyItWorks: 'Each burst slice of `4` generates 7 total CPU dispatches (`3 + 2 + 2 = 7`), meaning `6` context switches between turns.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'slice = min(rem[i], tq)', meaning: 'CPU runs at most `tq` units, never wasting idle slack time' },
          { symbol: 'wt[i] = time - bt[i]', meaning: 'Cleanest Round Robin waiting time formula: Completion - Burst (when `AT = 0`)' },
        ],
        rememberHook:
          'In Round Robin, NEVER manually sum intermediate waits across turns — simply save finish clock `tat[i] = time`, then `wt[i] = tat[i] - bt[i]`!',
        checkQuestion: 'Why is `wt[i] = tat[i] - bt[i]` cleaner than summing partial waits across Round Robin slices, and what happens if `tq` is huge vs tiny?'
      },
      {
        title: '4. Comparing All 4 CPU Schedulers',
        subtopics: ['FCFS vs SJF vs Priority vs Round Robin Matrix', 'Preemptive vs Non-Preemptive & Starvation', 'SJF Exponential Burst Prediction Caveat', 'Average Waiting Time vs Response Time Trade-Off', 'Gantt Chart Verification'],
        analogy:
          'Pick the right tool per workload: batch throughput loves SJF, interactive terminals need Round Robin\'s bounded response time, critical tasks need Priority (+ Aging), and simple queues use FCFS.',
        explanation:
          'Comparing all four schedulers side-by-side clarifies OS design trade-offs. **FCFS** is non-preemptive and starvation-free yet suffers the Convoy Effect. **SJF** provably minimizes average waiting time across any non-preemptive set, though real OS kernels cannot know future CPU bursts upfront and must estimate them via exponential averaging (`tau_{n+1} = alpha * t_n + (1 - alpha) * tau_n`). **Priority** guarantees urgent tasks run first (preemptive or non-preemptive) at the cost of starving low-priority jobs without Aging. **Round Robin** adds preemption via `tq`, sacrificing minimum average waiting time in exchange for guaranteed fairness and fast interactive **Response Time** (`<= n * tq`).',
        snippet: `// Gantt trace check: P0(bt=10), P1(bt=5), P2(bt=8), tq = 4
// t: 0--4(P0) --8(P1) --12(P2) --16(P0) --17(P1 done) --21(P2 done) --23(P0 done)
// TAT: P0=23, P1=17, P2=21  =>  WT: P0=13, P1=12, P2=13`,
        examples: [
          {
            label: 'Normal: Head-to-Head Avg WT on {10, 5, 8} (FCFS vs SJF vs RR)',
            code: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    double fcfsAvgWT = (0 + 10 + 15) / 3.0; // P0, P1, P2
    double sjfAvgWT  = (0 + 5 + 13) / 3.0;  // P1(5), P2(8), P0(10)
    double rrAvgWT   = (13 + 12 + 13) / 3.0; // tq=4
    cout << fixed << setprecision(2)
         << "FCFS=" << fcfsAvgWT << " SJF=" << sjfAvgWT << " RR=" << rrAvgWT << "\\n";
    return 0;
}`,
            expectedOutput: 'FCFS=8.33 SJF=6.00 RR=12.67',
            whyItWorks: 'Dry-run: SJF achieves the lowest possible average wait (`6.00`), while RR trades higher average wait (`12.67`) so every job gets CPU time within `0..8` ticks!',
          },
          {
            label: 'Edge/Gotcha Trap: Measuring First Response Time (RR Wins vs SJF)',
            code: `#include <iostream>
using namespace std;

int main() {
    // P0(bt=10), P1(bt=5), P2(bt=8): max first-response delay
    int sjfMaxResp = 13; // P0 waits behind P1(5)+P2(8) before first tick!
    int rrMaxResp  = 8;  // P2 starts at t=8 under tq=4!
    cout << "MaxResponseDelay: SJF=" << sjfMaxResp << " RR=" << rrMaxResp << "\\n";
    return 0;
}`,
            expectedOutput: 'MaxResponseDelay: SJF=13 RR=8',
            whyItWorks: 'Response Time measures arrival to *first* CPU execution, explaining why interactive desktops use Round Robin / CFS rather than pure SJF.',
          },
          {
            label: 'Practical Scenario: Exponential Averaging Burst Predictor for SJF',
            code: `#include <iostream>
using namespace std;

int main() {
    double tau = 10.0, actual = 6.0, alpha = 0.5;
    double nextEst = alpha * actual + (1.0 - alpha) * tau;
    cout << "Predicted next burst=" << nextEst << "\\n";
    return 0;
}`,
            expectedOutput: 'Predicted next burst=8',
            whyItWorks: 'Because kernels cannot see future `bt`, `alpha * actual + (1 - alpha) * tau` (`0.5 * 6 + 0.5 * 10 = 8`) estimates the next burst from history.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Avg WT (RR above)', meaning: '`(13 + 12 + 13) / 3 = 12.67` (vs SJF `P1(5), P2(8), P0(10)`: `(0+5+13)/3 = 6.00`)' },
        ],
        rememberHook:
          'SJF minimizes Average Wait; Round Robin minimizes Worst Response Time!',
        checkQuestion: 'Why does SJF achieve minimal average waiting time yet fail for interactive shells compared to Round Robin?'
      },
    ],
    memoryHooks: [
      {
        question: 'If P0, P1, P2 arrive at t=0 with bursts `24, 3, 3`, compare Avg WT under FCFS vs SJF.',
        answer: 'FCFS: WT = [0, 24, 27] -> Avg = 17.0! SJF sorts [3, 3, 24]: WT = [0, 3, 6] -> Avg = 3.0!',
      },
      {
        question: 'In Round Robin, if a process has `rem = 2` and `tq = 4`, how much time advances?',
        answer: 'Only `min(2, 4) = 2` units advance; the CPU immediately yields to the next ready process without idling for the unused 2 units.',
      },
      {
        question: 'How do you prevent infinite starvation in Priority Scheduling?',
        answer: 'Use Aging: periodically raise the priority of processes that sit in the ready queue for a long time.',
      },
    ],
    predictBeforeRun: {
      prompt: 'Trace Round Robin (AT = 0, `tq = 4`) for `P0(bt=5)` and `P1(bt=3)`. What are the Waiting Times `[wt0, wt1]`?',
      brokenCode: `// t=0..4: P0 runs 4 (rem0=1)
// t=4..7: P1 runs 3 and finishes! -> CT1 = 7
// t=7..8: P0 runs 1 and finishes! -> CT0 = 8`,
      fixedCode: '// WT = CT - BT => wt0 = 8 - 5 = 3, wt1 = 7 - 3 = 4',
      options: ['[3, 4]', '[4, 3]', '[8, 7]', '[0, 4]'],
      correctIndex: 0,
      explanation:
        '`P1` finishes at `t = 7` (`wt1 = 7 - 3 = 4`); `P0` finishes at `t = 8` (`wt0 = 8 - 5 = 3`).',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 1,
        caption: 'Round Robin `t=0..4`: `P0` consumes `tq = 4` (`rem[0]: 5 -> 1`).',
        codeExcerpt: 'slice = min(rem[0], 4); time += 4; rem[0] -= 4;',
        cells: [
          { id: 'clk', name: 'clock', type: 'int', value: '4', address: '0x7000', region: 'stack' },
          { id: 'r0', name: 'rem[0]', type: 'int', value: '1', address: '0x8000', region: 'heap' },
          { id: 'r1', name: 'rem[1]', type: 'int', value: '3', address: '0x8004', region: 'heap' },
        ],
      },
      {
        step: 2,
        line: 2,
        caption: '`t=4..7`: `P1` needs only `3 < tq`, finishes! `tat[1]=7`, `wt[1]=7-3=4`.',
        codeExcerpt: 'if (rem[1] == 0) { tat[1] = 7; wt[1] = 4; }',
        cells: [
          { id: 'clk', name: 'clock', type: 'int', value: '7', address: '0x7000', region: 'stack' },
          { id: 'r1', name: 'rem[1]', type: 'int', value: '0 (DONE)', address: '0x8004', region: 'heap' },
          { id: 'w1', name: 'wt[1]', type: 'int', value: '4', address: '0x8014', region: 'heap' },
        ],
      },
      {
        step: 3,
        line: 3,
        caption: '`t=7..8`: `P0` finishes remaining `1` -> `tat[0]=8`, `wt[0]=8-5=3`.',
        codeExcerpt: 'if (rem[0] == 0) { tat[0] = 8; wt[0] = 3; }',
        cells: [
          { id: 'clk', name: 'clock', type: 'int', value: '8', address: '0x7000', region: 'stack' },
          { id: 'w0', name: 'wt[0]', type: 'int', value: '3', address: '0x8010', region: 'heap' },
          { id: 'w1', name: 'wt[1]', type: 'int', value: '4', address: '0x8014', region: 'heap' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the Round Robin core turn for process `i` (`rem[i] > 0`, `AT = 0`):',
      lines: [
        'int slice = (rem[i] < tq) ? rem[i] : tq;',
        'time += slice;',
        'rem[i] -= slice;',
        'if (rem[i] == 0) {',
        '    tat[i] = time; wt[i] = tat[i] - bt[i]; done++; }',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Compute `slice`, advance `time`, subtract from `rem[i]`, then check if `rem[i] == 0` to record `tat` and `wt`.',
    },
    challenge: {
      title: 'Ex. 9 & 10 Lab: SJF + Round Robin CPU Scheduler in C++',
      prompt:
        'Read `n` (`n >= 1`), `n` burst times `bt[0..n-1]` (all arriving at `t = 0`), and time quantum `tq`.\n1. Compute **Non-Preemptive SJF** average Waiting Time and average Turnaround Time.\n2. Compute **Round Robin** (in original process order `0..n-1` per cycle) average Waiting Time and average Turnaround Time.\nPrint exactly two lines formatted with `fixed << setprecision(2)`:\nLine 1: `SJF AvgWT: <val> AvgTAT: <val>`\nLine 2: `RR AvgWT: <val> AvgTAT: <val>`',
      starterFiles: {
        'main.cpp': `#include <algorithm>
#include <iomanip>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    if (!(cin >> n) || n <= 0) return 0;
    vector<int> bt(n);
    for (int i = 0; i < n; i++) cin >> bt[i];
    int tq;
    cin >> tq;

    // TODO: 1) Sort copy of bursts for Non-Preemptive SJF and compute AvgWT, AvgTAT
    double sjfWt = 0.0, sjfTat = 0.0;

    // TODO: 2) Run Round Robin simulation on bt[] with quantum tq and compute AvgWT, AvgTAT
    double rrWt = 0.0, rrTat = 0.0;

    cout << fixed << setprecision(2);
    cout << "SJF AvgWT: " << sjfWt << " AvgTAT: " << sjfTat << endl;
    cout << "RR AvgWT: " << rrWt << " AvgTAT: " << rrTat << endl;
    return 0;
}
`,
      },
      solutionCode: `#include <algorithm>
#include <iomanip>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    if (!(cin >> n) || n <= 0) return 0;
    vector<int> bt(n);
    for (int i = 0; i < n; i++) cin >> bt[i];
    int tq;
    cin >> tq;

    vector<int> sjfBt = bt;
    sort(sjfBt.begin(), sjfBt.end());
    long long sjfWtSum = 0, sjfTatSum = 0;
    long long cum = 0;
    for (int i = 0; i < n; i++) {
        sjfWtSum += cum;
        cum += sjfBt[i];
        sjfTatSum += cum;
    }

    vector<int> rem = bt;
    long long rrWtSum = 0, rrTatSum = 0;
    int time = 0, done = 0;
    while (done < n) {
        for (int i = 0; i < n; i++) {
            if (rem[i] == 0) continue;
            int slice = (rem[i] < tq) ? rem[i] : tq;
            time += slice;
            rem[i] -= slice;
            if (rem[i] == 0) {
                rrTatSum += time;
                rrWtSum += (time - bt[i]);
                done++;
            }
        }
    }

    cout << fixed << setprecision(2);
    cout << "SJF AvgWT: " << static_cast<double>(sjfWtSum) / n
         << " AvgTAT: " << static_cast<double>(sjfTatSum) / n << endl;
    cout << "RR AvgWT: " << static_cast<double>(rrWtSum) / n
         << " AvgTAT: " << static_cast<double>(rrTatSum) / n << endl;
    return 0;
}
`,
      testCases: [
        {
          id: 'tc-38-1',
          tier: 'basic',
          label: 'Convoy bursts [24, 3, 3] with tq=4',
          stdin: '3\n24 3 3\n4\n',
          expectedStdout: 'SJF AvgWT: 3.00 AvgTAT: 13.00\nRR AvgWT: 5.67 AvgTAT: 15.67',
        },
        {
          id: 'tc-38-2',
          tier: 'edge',
          label: 'Single process [10] with tq=3',
          stdin: '1\n10\n3\n',
          expectedStdout: 'SJF AvgWT: 0.00 AvgTAT: 10.00\nRR AvgWT: 0.00 AvgTAT: 10.00',
        },
        {
          id: 'tc-38-3',
          tier: 'stress',
          label: '4 mixed bursts [10, 5, 8, 2] with tq=4',
          stdin: '4\n10 5 8 2\n4\n',
          expectedStdout: 'SJF AvgWT: 6.00 AvgTAT: 12.25\nRR AvgWT: 14.00 AvgTAT: 20.25',
        },
      ],
      localSanitizerCommand: 'g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app',
      bugTag: 'signed-overflow',
    },
    auditAi: {
      title: 'Audit AI Code: Round Robin Clock Advancement Bug',
      context: 'The AI wrote Round Robin, but unconditionally adds `tq` even when `rem[i] < tq` — inflating completion times when a process finishes mid-quantum!',
      lines: [
        'if (rem[i] <= tq) {',
        '    time += tq;',
        '    rem[i] = 0;',
        '    tat[i] = time;',
        '}',
      ],
      acceptedLines: [2],
      explanation:
        'Line 2 adds full `tq` instead of `rem[i]`! If `rem[i] == 1` and `tq == 4`, the CPU switches immediately after 1 unit — advancing `time` by `tq` skips 3 phantom idle units.',
      fixSnippet: 'time += rem[i];',
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Why does FCFS suffer from the Convoy Effect while SJF achieves optimal average wait, and how do you compute Round Robin waiting time cleanly without subtle bugs?',
      rubricKeywords: ['Convoy', 'SJF', 'quantum', 'TAT', 'Completion', 'Aging'],
      sampleChecklist: [
        'FCFS blocks short processes behind a long burst (Convoy Effect); sorting shortest first (SJF) reduces every subsequent waiting time.',
        'Priority can starve low-priority tasks unless Aging boosts their priority; Round Robin rotates every `tq` slice and computes `WT = CompletionTime - BurstTime`.',
      ],
    },
    drawers: {
      oaPatterns: [
        'For Priority Scheduling (Ex. 10a) on exams, check whether the question defines `1` as HIGHEST priority (most common) or HIGHEST number as highest priority before sorting.',
      ],
      underTheHood: [
        'Modern Linux CFS (Completely Fair Scheduler) / EEVDF tracks virtual runtime (`vruntime`) in a Red-Black Tree (`O(log n)` pick) rather than fixed Round Robin arrays.',
      ],
    },
  },
  {
    id: 'ch-39',
    chapterNumber: 27,
    trackId: 10,
    title: 'Page Replacement (FIFO, LRU, LFU) & Memory Fit (First/Best/Worst)',
    subtitle: 'Virtual memory page faults, Belady anomaly, frequency tie-breaking & contiguous partition fit',
    mentalModel:
      'Virtual memory frames are like a tiny `F`-slot bookshelf beside your desk: **FIFO** throws out the oldest book placed on the shelf, **LRU** throws out the book untouched for the longest time, and **LFU** throws out the least-read book (oldest on a tie). Contiguous Memory Fit (**First/Best/Worst Fit**) picks which apartment size fits a family with minimum or largest leftover room.',
    keyTakeaways: [
      'Ex. 11 FIFO: Replace the page loaded earliest via a circular pointer `idx = (idx + 1) % F`. Suffers from **Belady\'s Anomaly** (increasing frames can unexpectedly increase faults!).',
      'Ex. 11 LRU: Track each loaded page\'s `lastUsed` step index; on miss with full frames, evict the frame with the **minimum `lastUsed`**.',
      'LFU Tie-Breaker Rule: Track `freq[frame]` and `loadTime[frame]`; on miss with full frames, evict the minimum `freq`, breaking ties by **earliest `loadTime` (FIFO)** — and reset the new page\'s `freq = 1`!',
      'Ex. 12 Contiguous Fixed-Partition Allocation (`blockUsed[j]`): **First-Fit** chooses first free block `>= procSize[i]`; **Best-Fit** chooses smallest free block `>= procSize[i]`; **Worst-Fit** chooses largest free block `>= procSize[i]`.',
      'Fixed partitions suffer **internal fragmentation** (`blockSize[j] - procSize[i]`), while variable partitions suffer **external fragmentation** (solved by compaction or paging).',
    ],
    conceptSteps: [
      {
        title: '1. Ex. 11a — FIFO Page Replacement & Belady\'s Anomaly',
        subtopics: ['Page Hit vs Page Fault Counter', 'Circular Eviction Pointer (fifoPtr + 1) % F', 'Why Hit Updates NOTHING in FIFO', 'Belady Anomaly (F=3 -> 9 vs F=4 -> 10)', 'Fixed-Size Frame Vector Simulation'],
        analogy:
          'A revolving sushi tray with `F` plates: when a new dish misses, whichever plate has been sitting on the tray the longest gets kicked out — EVEN if somebody just ate from it a second ago!',
        explanation:
          '**FIFO Page Replacement** treats RAM frames like a strict circular queue ordered solely by when each page was first loaded. For each incoming `page`, first scan `frames[0..size-1]`: on a **HIT**, do NOTHING in FIFO (do NOT refresh its position or advance `fifoPtr`!). On a **MISS**, increment `faults`: while `frames.size() < F`, simply append `page` into an empty frame; once RAM is full, overwrite `frames[fifoPtr] = page` and advance `fifoPtr = (fifoPtr + 1) % F`. Because FIFO ignores actual recency of use, it can suffer **Belady\'s Anomaly**, where giving a process *more* RAM frames paradoxically causes *more* page faults (famously, `1,2,3,4,1,2,5,1,2,3,4,5` gets `9` faults at `F = 3` yet `10` faults at `F = 4`).',
        snippet: `// Ex. 11 FIFO check (hit updates NOTHING; miss advances circular ptr)
if (!hit) {
    faults++;
    if ((int)frames.size() < F) frames.push_back(page);
    else {
        frames[fifoPtr] = page;
        fifoPtr = (fifoPtr + 1) % F;
    }
}`,
        examples: [
          {
            label: 'Normal: FIFO Trace on Classic Sequence (F = 3 -> 9 Faults)',
            code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int simFIFO(const vector<int>& refs, int F) {
    vector<int> frames;
    int ptr = 0, faults = 0;
    for (int p : refs) {
        if (find(frames.begin(), frames.end(), p) != frames.end()) continue; // Hit!
        faults++;
        if ((int)frames.size() < F) frames.push_back(p);
        else { frames[ptr] = p; ptr = (ptr + 1) % F; }
    }
    return faults;
}

int main() {
    vector<int> refs{1,2,3,4,1,2,5,1,2,3,4,5};
    cout << "F=3 faults=" << simFIFO(refs, 3) << "\\n";
    return 0;
}`,
            expectedOutput: 'F=3 faults=9',
            whyItWorks: 'Dry-run: Misses occur on `1,2,3,4,1,2,5` (`7` faults), then `1` and `2` hit in `[5,1,2]`, then `3` and `4` miss (`9` total), and final `5` hits.',
          },
          {
            label: 'Edge/Gotcha Trap: Belady Anomaly Gives MORE Faults at F = 4 Than F = 3',
            code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int simFIFO(const vector<int>& refs, int F) {
    vector<int> frames;
    int ptr = 0, faults = 0;
    for (int p : refs) {
        if (find(frames.begin(), frames.end(), p) != frames.end()) continue;
        faults++;
        if ((int)frames.size() < F) frames.push_back(p);
        else { frames[ptr] = p; ptr = (ptr + 1) % F; }
    }
    return faults;
}

int main() {
    vector<int> refs{1,2,3,4,1,2,5,1,2,3,4,5};
    cout << "F3=" << simFIFO(refs, 3) << " F4=" << simFIFO(refs, 4) << "\\n";
    return 0;
}`,
            expectedOutput: 'F3=9 F4=10',
            whyItWorks: 'Dry-run: At `F = 4`, hits on `1,2` early prevent them from being reloaded later, shifting eviction order so `1,2,3,4,5` all miss at the end (`10 > 9`)!',
          },
          {
            label: 'Practical Scenario: Verifying FIFO Hit Leaves Circular Pointer Unchanged',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> frames{10, 20, 30};
    int ptr = 0;
    // Reference 10 -> HIT! If buggy code refreshed ptr on hit, 20 would be evicted next.
    // Correct FIFO leaves ptr at 0, so next miss (40) evicts 10!
    frames[ptr] = 40; ptr = (ptr + 1) % 3;
    cout << frames[0] << " " << frames[1] << " " << frames[2] << " nextPtr=" << ptr << "\\n";
    return 0;
}`,
            expectedOutput: '40 20 30 nextPtr=1',
            whyItWorks: 'Even though `10` was just accessed, FIFO evicts `frames[0]` (`10`) on the next miss because `10` entered RAM earliest.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Hit -> do nothing', meaning: 'FIFO never refreshes timestamp on hit — only initial arrival order matters' },
          { symbol: "Belady's Anomaly", meaning: 'FIFO phenomenon where giving MORE RAM frames causes MORE page faults' },
        ],
        rememberHook:
          'FIFO Hit = Hands Off! Only a MISS advances the circular eviction pointer.',
        checkQuestion: 'What does FIFO do on a page HIT vs a page MISS, and why can increasing RAM frames from 3 to 4 increase page faults under FIFO?'
      },
      {
        title: '2. Ex. 11b — LRU (Least Recently Used) Page Replacement',
        subtopics: ['Parallel lastUsed[slot] Timestamp Vector', 'Refreshing lastUsed[j] = step on Page HIT', 'Evicting Victim with Minimum lastUsed[j]', 'Why LRU Has Zero Ties', 'Stack Property Preventing Belady Anomaly'],
        analogy:
          'Unlike FIFO, touching a book on your desk moves it to "just used right now" (`lastUsed[slot] = step`), so the book accumulating the most dust (`min lastUsed`) gets evicted on a full miss.',
        explanation:
          '**LRU** approximates Optimal replacement by assuming a page unused for the longest time won\'t be needed soon. Store parallel vectors `frames` and `lastUsed` of capacity `F`. At reference index `step` (`0, 1, 2...`), scan `frames`: on a **HIT** at slot `j`, you MUST update `lastUsed[j] = step`! On a **MISS**, increment `faults`; if `frames.size() < F`, push `page` and `step`; otherwise scan `0..F-1` for the slot `victim` with the smallest `lastUsed[j]` and replace both `frames[victim] = page` and `lastUsed[victim] = step`. Because every step index `step` is strictly unique, two slots can NEVER tie in `lastUsed`, and because LRU satisfies the **Stack Inclusion Property**, adding more frames NEVER increases page faults.',
        snippet: `// Ex. 11 LRU: HIT updates lastUsed[j] = step; MISS evicts smallest lastUsed
int victim = 0;
for (int j = 1; j < F; j++) {
    if (lastUsed[j] < lastUsed[victim]) victim = j;
}
frames[victim] = page;
lastUsed[victim] = step;`,
        examples: [
          {
            label: 'Normal: LRU Simulation on 7,0,1,2,0,3,0,4 (F = 3 -> 6 Faults)',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> refs{7,0,1,2,0,3,0,4}, fr, lu;
    int F = 3, faults = 0;
    for (int step = 0; step < (int)refs.size(); step++) {
        int p = refs[step], hit = -1;
        for (int j = 0; j < (int)fr.size(); j++) if (fr[j] == p) hit = j;
        if (hit != -1) { lu[hit] = step; continue; } // CRITICAL: refresh on hit!
        faults++;
        if ((int)fr.size() < F) { fr.push_back(p); lu.push_back(step); }
        else {
            int v = 0;
            for (int j = 1; j < F; j++) if (lu[j] < lu[v]) v = j;
            fr[v] = p; lu[v] = step;
        }
    }
    cout << "Faults=" << faults << " Final=" << fr[0] << "," << fr[1] << "," << fr[2] << "\\n";
    return 0;
}`,
            expectedOutput: 'Faults=6 Final=4,0,3',
            whyItWorks: 'Dry-run: `7,0,1` fill (`3`), `2` evicts `7` (`4`), `0` hits (timestamp becomes `4`), `3` evicts `1` (`5`), `0` hits (`6`), `4` evicts `2` (`6` faults), leaving `4,0,3`.',
          },
          {
            label: 'Edge/Gotcha Trap: Forgetting to Update lastUsed on Hit Causes Wrong Eviction',
            code: `#include <iostream>
using namespace std;

int main() {
    // RAM has [A@t=0, B@t=1]. Step 2 hits A!
    int lruWithUpdate    = 1; // A refreshed to t=2, so B(t=1) is victim!
    int lruWithoutUpdate = 0; // Buggy FIFO behavior would wrongly evict A(t=0)!
    cout << "CorrectVictimSlot=" << lruWithUpdate << " BuggySlot=" << lruWithoutUpdate << "\\n";
    return 0;
}`,
            expectedOutput: 'CorrectVictimSlot=1 BuggySlot=0',
            whyItWorks: 'Updating `lastUsed[hit] = step` on every HIT is the exact difference between LRU and FIFO.',
          },
          {
            label: 'Practical Scenario: Confirming Zero Belady Anomaly Under LRU (F=3 vs F=4)',
            code: `#include <iostream>
#include <vector>
using namespace std;

int simLRU(const vector<int>& refs, int F) {
    vector<int> fr, lu; int faults = 0;
    for (int t = 0; t < (int)refs.size(); t++) {
        int p = refs[t], hit = -1;
        for (int j = 0; j < (int)fr.size(); j++) if (fr[j] == p) hit = j;
        if (hit != -1) { lu[hit] = t; continue; }
        faults++;
        if ((int)fr.size() < F) { fr.push_back(p); lu.push_back(t); }
        else { int v = 0; for (int j = 1; j < F; j++) if (lu[j] < lu[v]) v = j; fr[v] = p; lu[v] = t; }
    }
    return faults;
}
int main() {
    vector<int> refs{1,2,3,4,1,2,5,1,2,3,4,5};
    cout << "LRU F3=" << simLRU(refs, 3) << " F4=" << simLRU(refs, 4) << "\\n";
    return 0;
}`,
            expectedOutput: 'LRU F3=10 F4=8',
            whyItWorks: 'Unlike FIFO (`9 -> 10`), LRU strictly drops faults (`10 -> 8`) when given an extra frame.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'lastUsed[j] = step', meaning: 'Refreshed on BOTH hits and initial loads (unlike FIFO!)' },
          { symbol: 'min(lastUsed)', meaning: 'Unique smallest step index `->` zero ties possible in LRU!' },
        ],
        rememberHook:
          'FIFO updates timestamp ONLY on load; LRU updates `lastUsed` on BOTH hit and load!',
        checkQuestion: 'Why can two frames NEVER tie on `lastUsed` in LRU, and why does LRU never suffer Belady\'s Anomaly?'
      },
      {
        title: '3. Ex. 11c — LFU (Least Frequently Used + FIFO Tie-Breaker)',
        subtopics: ['Tracking freq[slot] & loadedAt[slot]', 'Incrementing freq[hit]++ Without Changing loadedAt', 'Minimum freq Victim + FIFO loadedAt Tie-Breaker', 'Resetting freq[victim] = 1 on Replacement', 'Avoiding Inherited Frequency Bug'],
        analogy:
          'Keep a tally counter (`freq`) sticky-note on each frame in RAM. On a miss, evict the lowest tally — and in the standard lab specification, if two frames tie on tally, evict whichever entered RAM earlier!',
        explanation:
          '**LFU** tracks how many times each currently resident page has been referenced using `freq[slot]` alongside `loadedAt[slot]` (the step when that page entered RAM). On a **HIT** at slot `j`, increment `freq[j]++` while keeping `loadedAt[j]` unchanged! On a **MISS** when all `F` frames are full, scan `j = 1..F-1` and replace `victim` whenever `freq[j] < freq[victim]` OR (`freq[j] == freq[victim]` AND `loadedAt[j] < loadedAt[victim]`)—breaking frequency ties in strict FIFO arrival order. Crucially, when the new page replaces `frames[victim]`, reset **`freq[victim] = 1`** and `loadedAt[victim] = step`! Never inherit or increment the evicted page\'s old count.',
        snippet: `// Ex. 11 LFU comparison rule (minimum freq, tie-broken by earliest loadedAt)
if (freq[j] < freq[victim] ||
    (freq[j] == freq[victim] && loadedAt[j] < loadedAt[victim])) {
    victim = j;
}
frames[victim] = page;
freq[victim] = 1;       // Fresh counter for newly loaded page!
loadedAt[victim] = step;`,
        examples: [
          {
            label: 'Normal: LFU Protects Hot Page (freq=2) & Evicts Cold Page (freq=1)',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> refs{1, 2, 1, 3, 4}, fr, freq, loaded;
    int F = 2, faults = 0;
    for (int t = 0; t < (int)refs.size(); t++) {
        int p = refs[t], hit = -1;
        for (int j = 0; j < (int)fr.size(); j++) if (fr[j] == p) hit = j;
        if (hit != -1) { freq[hit]++; continue; }
        faults++;
        if ((int)fr.size() < F) { fr.push_back(p); freq.push_back(1); loaded.push_back(t); }
        else {
            int v = 0;
            for (int j = 1; j < F; j++)
                if (freq[j] < freq[v] || (freq[j] == freq[v] && loaded[j] < loaded[v])) v = j;
            fr[v] = p; freq[v] = 1; loaded[v] = t;
        }
    }
    cout << "Faults=" << faults << " RAM=[" << fr[0] << "," << fr[1] << "]\\n";
    return 0;
}`,
            expectedOutput: 'Faults=4 RAM=[1,4]',
            whyItWorks: 'Dry-run: Page `1` reaches `freq=2` on step `2`, so misses on `3` and `4` keep `1` safely in slot `0` and keep replacing slot `1` (`2 -> 3 -> 4`).',
          },
          {
            label: 'Edge/Gotcha Trap: Frequency Tie Broken by Earliest loadedAt (FIFO)',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> refs{1, 2, 3, 4}, fr, freq, loaded;
    int F = 2;
    for (int t = 0; t < (int)refs.size(); t++) {
        int p = refs[t];
        if ((int)fr.size() < F) { fr.push_back(p); freq.push_back(1); loaded.push_back(t); }
        else {
            int v = 0;
            for (int j = 1; j < F; j++)
                if (freq[j] < freq[v] || (freq[j] == freq[v] && loaded[j] < loaded[v])) v = j;
            fr[v] = p; freq[v] = 1; loaded[v] = t;
        }
    }
    cout << "Final RAM=[" << fr[0] << "," << fr[1] << "]\\n";
    return 0;
}`,
            expectedOutput: 'Final RAM=[3,4]',
            whyItWorks: 'Dry-run: All pages have `freq=1`. `3` evicts `1` (`loaded=0 < 1`) giving `[3(t=2), 2(t=1)]`; then `4` evicts `2` (`loaded=1 < 2`) leaving `[3, 4]`.',
          },
          {
            label: 'Practical Scenario: Why Resetting freq[victim] = 1 Is Mandatory',
            code: `#include <iostream>
using namespace std;

int main() {
    int oldEvictedFreq = 1;
    int correctNewFreq = 1;                   // Fresh newcomer starts at 1!
    int buggyNewFreq   = oldEvictedFreq + 1;  // Buggy! Would fake 2 hits on arrival!
    cout << "Correct=" << correctNewFreq << " Buggy=" << buggyNewFreq << "\\n";
    return 0;
}`,
            expectedOutput: 'Correct=1 Buggy=2',
            whyItWorks: 'Resetting `freq[victim] = 1` ensures a newly loaded page does not inherit artificial priority from the page it just evicted.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'freq[victim] = 1', meaning: 'Newly loaded frame starts cleanly at frequency `1` (does not inherit old count)' },
          { symbol: 'loadedAt[j] < loadedAt[victim]', meaning: 'LFU tie-breaker rule: on frequency tie, evict page that came first (oldest `loadedAt`)' },
        ],
        rememberHook:
          'LFU on hit: `freq++`! LFU on eviction: lowest `(freq, loadedAt)` -> replace and reset `freq = 1`!',
        checkQuestion: 'In LFU, how are frequency ties broken, and what must `freq[victim]` and `loadedAt[victim]` be set to upon replacing a page?'
      },
      {
        title: '4. Ex. 12 — Memory Allocation: First-Fit, Best-Fit & Worst-Fit',
        subtopics: ['Fixed Partitions & used[m] Guard', 'First-Fit (First block >= proc, Fast)', 'Best-Fit (Smallest block >= proc, Min Internal Frag)', 'Worst-Fit (Largest block >= proc, Leaves Big Remainder)', 'Internal Fragmentation = block[j] - proc[i]'],
        analogy:
          'Booking meeting rooms (`blocks`) for teams (`processes`): **First-Fit** grabs the first open room down the hall, **Best-Fit** inspects ALL rooms to find the tightest fit (least leftover chairs), and **Worst-Fit** puts the team in the biggest auditorium so leftover space stays usable.',
        explanation:
          'In **fixed-partition contiguous allocation**, we have `m` partitions (`block[0..m-1]`) and `n` incoming processes (`proc[0..n-1]`), where each partition holds **at most one process** (tracked by `used[m]` initialized to `false`). **First-Fit** scans from `0` and breaks on the first unused block with `block[j] >= proc[i]`—fast, though it clutters low addresses. **Best-Fit** scans all blocks to choose the smallest unused `block[j] >= proc[i]`, minimizing **Internal Fragmentation** (`block[j] - proc[i]`) and often fitting more processes overall. **Worst-Fit** scans all blocks to choose the largest unused `block[j] >= proc[i]`, leaving larger leftover chunks (in dynamic variable-partition systems). Never forget `used[bestIdx] = true;`—forgetting it lets multiple processes overwrite the same fixed partition!',
        snippet: `// Ex. 12 Best-Fit vs First-Fit vs Worst-Fit (Fixed Partitions)
int bestIdx = -1;
for (int j = 0; j < m; j++) {
    if (!used[j] && block[j] >= proc[i]) {
        if (bestIdx == -1 || block[j] < block[bestIdx]) bestIdx = j; // '<' Best, '>' Worst
    }
}
if (bestIdx != -1) used[bestIdx] = true; // Assign process i to partition bestIdx`,
        examples: [
          {
            label: 'Normal: Best-Fit Allocates All 4 Processes vs First-Fit Unallocated',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> blk{100, 500, 200, 300, 600}, proc{212, 417, 112, 426};
    vector<bool> used(blk.size(), false);
    for (int i = 0; i < (int)proc.size(); i++) {
        int b = -1;
        for (int j = 0; j < (int)blk.size(); j++)
            if (!used[j] && blk[j] >= proc[i] && (b == -1 || blk[j] < blk[b])) b = j;
        if (b != -1) { used[b] = true; cout << proc[i] << "->" << blk[b] << " "; }
    }
    return 0;
}`,
            expectedOutput: '212->300 417->500 112->200 426->600 ',
            whyItWorks: 'Dry-run: Best-Fit puts `212` in `300`, saving `500` and `600` for `417` and `426`, whereas First-Fit would waste `500` on `212` and leave `426` unallocated!',
          },
          {
            label: 'Edge/Gotcha Trap: First-Fit vs Worst-Fit Leaving 426 Unallocated',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> blk{100, 500, 200, 300, 600}, proc{212, 417, 112, 426};
    vector<bool> used(blk.size(), false);
    for (int p : proc) {
        int pick = -1;
        for (int j = 0; j < (int)blk.size(); j++)
            if (!used[j] && blk[j] >= p) { pick = j; break; } // First-Fit!
        if (pick != -1) { used[pick] = true; cout << p << "->" << blk[pick] << " "; }
        else cout << p << "->WAIT ";
    }
    return 0;
}`,
            expectedOutput: '212->500 417->600 112->200 426->WAIT ',
            whyItWorks: 'Dry-run: First-Fit grabs `500` for `212` and `600` for `417`, leaving only `100` and `300` free when `426` arrives (`WAIT`).',
          },
          {
            label: 'Practical Scenario: Computing Total Internal Fragmentation Under Best-Fit',
            code: `#include <iostream>
using namespace std;

int main() {
    int chosen[4] = {300, 500, 200, 600};
    int proc[4]   = {212, 417, 112, 426};
    int totalFrag = 0;
    for (int i = 0; i < 4; i++) totalFrag += (chosen[i] - proc[i]);
    cout << "Total Internal Fragmentation=" << totalFrag << "\\n";
    return 0;
}`,
            expectedOutput: 'Total Internal Fragmentation=433',
            whyItWorks: 'Summing unused bytes inside each fixed partition (`88 + 83 + 88 + 174`) equals `433` bytes of internal fragmentation.',
          },
        ],
        symbolBreakdown: [
          { symbol: '`!used[j] && block[j] >= proc[i]`', meaning: 'Fixed-partition eligibility rule' },
          { symbol: 'Internal Fragmentation', meaning: 'Wasted bytes `block[bestIdx] - proc[i]` locked inside the assigned partition' },
        ],
        rememberHook:
          'First-Fit breaks on FIRST `block >= proc`; Best-Fit picks SMALLEST `block >= proc`; Worst-Fit picks LARGEST `block >= proc`!',
        checkQuestion: 'Why does `212, 417, 112, 426` succeed completely under Best-Fit yet fail for `426` under First-Fit and Worst-Fit on `{100, 500, 200, 300, 600}`?'
      },
    ],
    memoryHooks: [
      {
        question: 'Which page replacement algorithm can get MORE page faults when you increase frames from 3 to 4?',
        answer: 'FIFO (Belady\'s Anomaly)! LRU and Optimal are stack algorithms so more frames never increase faults.',
      },
      {
        question: 'In LFU Page Replacement, if two pages in frames both have frequency `1`, which one gets evicted?',
        answer: 'The one that arrived in RAM earliest (FIFO tie-breaker: minimum `loadedAt` step).',
      },
      {
        question: 'Compare First-Fit, Best-Fit, and Worst-Fit memory fragmentation trade-offs.',
        answer: 'First-Fit is fastest; Best-Fit minimizes immediate leftover space per block (creates tiny unusable holes); Worst-Fit leaves large leftover blocks.',
      },
    ],
    predictBeforeRun: {
      prompt: 'Trace `FIFO` vs `LRU` with `F = 3` frames on reference string `7 0 1 2 0 3 0 4`. What are the total faults `[FIFO, LRU]`?',
      brokenCode: `// String: 7, 0, 1 (3 misses -> [7,0,1])
// 2 -> miss (evict 7 -> [2,0,1])
// 0 -> HIT! (FIFO stays oldest=0; LRU refreshes 0!)
// 3 -> miss (FIFO evicts 0! LRU evicts 1!)
// Next ref is 0 -> FIFO MISSES on 0, while LRU HITS!`,
      fixedCode: '// Continue through 4: FIFO gets 7 faults; LRU gets 6 faults!',
      options: ['[7, 6]', '[6, 7]', '[8, 8]', '[6, 6]'],
      correctIndex: 0,
      explanation:
        'At the second `0` (index 6), FIFO had just evicted `0` when `3` arrived (missing again on `0` -> 7 total misses), whereas LRU updated `0` on index 4 so `1` got evicted instead (hitting `0` -> 6 total misses)!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 1,
        caption: 'After `7, 0, 1, 2`: frames hold `[2, 0, 1]` (4 faults). Next page is `0` -> HIT!',
        codeExcerpt: '// Page 0 found in slot 1',
        cells: [
          { id: 'f0', name: 'Slot 0', type: 'page', value: '2 (t=3)', address: '0x9000', region: 'stack' },
          { id: 'f1', name: 'Slot 1', type: 'page', value: '0 (HIT t=4)', address: '0x9004', region: 'heap', note: 'LRU updates t=4' },
          { id: 'f2', name: 'Slot 2', type: 'page', value: '1 (t=2)', address: '0x9008', region: 'stack' },
        ],
      },
      {
        step: 2,
        line: 2,
        caption: 'Page `3` misses! LRU evicts min timestamp (`1` at `t=2`), keeping `0` safe!',
        codeExcerpt: 'frames[victim=2] = 3; lastUsed[2] = 5;',
        cells: [
          { id: 'f0', name: 'Slot 0', type: 'page', value: '2 (t=3)', address: '0x9000', region: 'stack' },
          { id: 'f1', name: 'Slot 1', type: 'page', value: '0 (t=4)', address: '0x9004', region: 'stack' },
          { id: 'f2', name: 'Slot 2', type: 'page', value: '3 (t=5)', address: '0x9008', region: 'heap' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the Best-Fit loop body for fixed-size partitions (Ex. 12):',
      lines: [
        'int bestIdx = -1;',
        'for (int j = 0; j < m; j++) {',
        '    if (!used[j] && block[j] >= proc[i]) {',
        '        if (bestIdx == -1 || block[j] < block[bestIdx]) bestIdx = j; }',
        '} if (bestIdx != -1) { used[bestIdx] = true; alloc[i] = bestIdx; }',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Init `bestIdx = -1`, scan `0..m-1` checking `!used[j] && block[j] >= proc[i]`, keep smaller fitting block, then mark `used[bestIdx] = true`.',
    },
    challenge: {
      title: 'Ex. 11 Lab: FIFO, LRU & LFU Page Fault Simulator in C++',
      prompt:
        'Implement all three Ex. 11 Page Replacement algorithms in C++! Read `F` (`F >= 1`, number of frames) and `N` (length of reference string), followed by `N` integer page IDs.\nSimulate **FIFO**, **LRU**, and **LFU** (tie-breaker on equal minimum frequency: **earliest `loadedAt` step**, and reset `freq = 1` on replacement).\nPrint one line:\n`FIFO: <faults> LRU: <faults> LFU: <faults>`',
      starterFiles: {
        'main.cpp': `#include <iostream>
#include <vector>
using namespace std;

int simFIFO(int F, const vector<int>& pages) {
    // TODO: Return FIFO page faults
    (void)F; (void)pages;
    return 0;
}

int simLRU(int F, const vector<int>& pages) {
    // TODO: Return LRU page faults
    (void)F; (void)pages;
    return 0;
}

int simLFU(int F, const vector<int>& pages) {
    // TODO: Return LFU page faults (FIFO tie-breaker on min freq; reset freq=1 on insert)
    (void)F; (void)pages;
    return 0;
}

int main() {
    int F, N;
    if (!(cin >> F >> N)) return 0;
    vector<int> pages(N);
    for (int i = 0; i < N; i++) cin >> pages[i];

    cout << "FIFO: " << simFIFO(F, pages)
         << " LRU: " << simLRU(F, pages)
         << " LFU: " << simLFU(F, pages) << endl;
    return 0;
}
`,
      },
      solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int simFIFO(int F, const vector<int>& pages) {
    vector<int> frames;
    int ptr = 0, faults = 0;
    for (int p : pages) {
        bool hit = false;
        for (int x : frames) if (x == p) { hit = true; break; }
        if (hit) continue;
        faults++;
        if ((int)frames.size() < F) frames.push_back(p);
        else {
            frames[ptr] = p;
            ptr = (ptr + 1) % F;
        }
    }
    return faults;
}

int simLRU(int F, const vector<int>& pages) {
    vector<int> frames, lastUsed;
    int faults = 0;
    for (int t = 0; t < (int)pages.size(); t++) {
        int p = pages[t];
        int pos = -1;
        for (int j = 0; j < (int)frames.size(); j++) {
            if (frames[j] == p) { pos = j; break; }
        }
        if (pos != -1) {
            lastUsed[pos] = t;
            continue;
        }
        faults++;
        if ((int)frames.size() < F) {
            frames.push_back(p);
            lastUsed.push_back(t);
        } else {
            int victim = 0;
            for (int j = 1; j < F; j++) {
                if (lastUsed[j] < lastUsed[victim]) victim = j;
            }
            frames[victim] = p;
            lastUsed[victim] = t;
        }
    }
    return faults;
}

int simLFU(int F, const vector<int>& pages) {
    vector<int> frames, freq, loadedAt;
    int faults = 0;
    for (int t = 0; t < (int)pages.size(); t++) {
        int p = pages[t];
        int pos = -1;
        for (int j = 0; j < (int)frames.size(); j++) {
            if (frames[j] == p) { pos = j; break; }
        }
        if (pos != -1) {
            freq[pos]++;
            continue;
        }
        faults++;
        if ((int)frames.size() < F) {
            frames.push_back(p);
            freq.push_back(1);
            loadedAt.push_back(t);
        } else {
            int victim = 0;
            for (int j = 1; j < F; j++) {
                if (freq[j] < freq[victim] ||
                    (freq[j] == freq[victim] && loadedAt[j] < loadedAt[victim])) {
                    victim = j;
                }
            }
            frames[victim] = p;
            freq[victim] = 1;
            loadedAt[victim] = t;
        }
    }
    return faults;
}

int main() {
    int F, N;
    if (!(cin >> F >> N)) return 0;
    vector<int> pages(N);
    for (int i = 0; i < N; i++) cin >> pages[i];

    cout << "FIFO: " << simFIFO(F, pages)
         << " LRU: " << simLRU(F, pages)
         << " LFU: " << simLFU(F, pages) << endl;
    return 0;
}
`,
      testCases: [
        {
          id: 'tc-39-1',
          tier: 'basic',
          label: 'Classic 8-page reference string with 3 frames',
          stdin: '3 8\n7 0 1 2 0 3 0 4\n',
          expectedStdout: 'FIFO: 7 LRU: 6 LFU: 6',
        },
        {
          id: 'tc-39-2',
          tier: 'edge',
          label: 'Repeated hot pages showing LFU beats FIFO & LRU',
          stdin: '2 7\n1 1 2 3 1 4 1\n',
          expectedStdout: 'FIFO: 5 LRU: 5 LFU: 4',
        },
        {
          id: 'tc-39-3',
          tier: 'stress',
          label: "Belady's Anomaly sequence at F=4 (10 FIFO faults > 9 at F=3!)",
          stdin: '4 12\n1 2 3 4 1 2 5 1 2 3 4 5\n',
          expectedStdout: 'FIFO: 10 LRU: 8 LFU: 8',
        },
      ],
      localSanitizerCommand: 'g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Audit AI Code: Fixed-Partition Best-Fit Reuse Bug',
      context: 'The AI wrote Ex. 12 Best-Fit for fixed partitions, but forgot to mark `used[bestIdx] = true` so multiple processes steal the exact same single-process partition!',
      lines: [
        'for (int i = 0; i < n; i++) {',
        '    int bestIdx = -1;',
        '    for (int j = 0; j < m; j++) {',
        '        if (!used[j] && block[j] >= proc[i]) {',
        '            if (bestIdx == -1 || block[j] < block[bestIdx]) bestIdx = j;',
        '        }',
        '    }',
        '    if (bestIdx != -1) alloc[i] = bestIdx;',
        '}',
      ],
      acceptedLines: [8],
      explanation:
        'Line 8 stores `alloc[i] = bestIdx` without marking `used[bestIdx] = true`! The next process `i + 1` checks `!used[j]` (still false!) and double-books the same fixed partition.',
      fixSnippet: 'if (bestIdx != -1) { alloc[i] = bestIdx; used[bestIdx] = true; }',
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        "Contrast FIFO, LRU, and LFU page replacement (including Belady's Anomaly and LFU ties), and contrast First-Fit, Best-Fit, and Worst-Fit memory allocation.",
      rubricKeywords: ['FIFO', 'LRU', 'LFU', 'Belady', 'Best-Fit', 'fragmentation'],
      sampleChecklist: [
        'FIFO evicts the oldest loaded frame (suffers Belady\'s Anomaly); LRU refreshes timestamp on every hit and evicts least-recently-used; LFU evicts lowest frequency with FIFO tie-breaker.',
        'First-Fit takes first large-enough partition (fast); Best-Fit finds tightest fit (tiny leftover holes); Worst-Fit picks largest block.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Optimal Page Replacement (Belady / MIN) looks into the future (`evict farthest next use`) to establish the theoretical lower bound on page faults.',
      ],
      underTheHood: [
        'Real CPUs lack per-instruction `lastUsed` stamps in hardware page tables; OS kernels approximate LRU with the **Clock (Second-Chance)** algorithm scanning a single Reference bit `R`!',
      ],
    },
  },
  {
    id: 'ch-40',
    chapterNumber: 28,
    trackId: 10,
    title: 'Disk Scheduling (FCFS/SCAN/C-SCAN), File Allocation & Directories',
    subtitle: 'Disk arm seek distance, Sequential vs Indexed/Chained blocks & Single vs Two-Level Directories',
    mentalModel:
      'Think of a hard-drive arm like an elevator (`SCAN` sweeps up to the top floor `diskSize-1` then reverses back down, while `C-SCAN` jumps from top straight back to floor `0` for uniform wait time). Meanwhile **File Allocation** packs file pages either back-to-back (`Sequential`) or scattered via an **Index/Chain**, organized inside `Single-Level` vs `Two-Level (MFD -> UFD)` folders.',
    keyTakeaways: [
      'Ex. 13 Disk Scheduling (tracks `0 .. diskSize - 1`, initial `head`): **FCFS** sums `|req[i] - cur|` in request order — fair, slow zig-zagging.',
      '**SCAN (Elevator)**: Moves toward high end (`diskSize - 1`) servicing all requests `>= head`, touches boundary `diskSize - 1` (if any requests lie below `head`), then reverses downward.',
      '**C-SCAN (Circular SCAN)**: Moves upward servicing requests `>= head` to `diskSize - 1`, jumps immediately to `0` (`+= (diskSize - 1)` cylinder travel) without servicing downward, then services `< head` ascending.',
      'Ex. 14 File Allocation: **Sequential** allocates contiguous free blocks (`flag == 0`) for fast O(1) offset reads, risking external fragmentation; **Indexed / Chained** allocates non-contiguous blocks using an index array (`r[i][j]`) or next-block pointer, eliminating external fragmentation.',
      'Ex. 15 File Organization: **Single-Level** keeps all files in one root `dir` (causes filename clashes across users); **Two-Level (`dir[10]`)** adds a **Master File Directory (MFD)** pointing to each user\'s own **User File Directory (UFD)**.',
    ],
    conceptSteps: [
      {
        title: '1. Ex. 13 — Disk Scheduling: FCFS vs SCAN vs C-SCAN',
        subtopics: ['FCFS Absolute Head Delta Sum', 'Partitioning Requests into left (< head) & right (>= head)', 'SCAN Elevator Sweep to diskSize - 1 & Reverse to left.front()', 'C-SCAN Circular Jump (diskSize - 1 -> 0) & Ascend to left.back()', 'Empty-Left Edge Case Optimization'],
        analogy:
          'Delivering mail along Street `0..199`: **FCFS** zig-zags wildly from house `98` to `183` to `37` to `122`; **SCAN** sweeps smoothly from `53 -> 199` then reverses down to `14`; **C-SCAN** sweeps `53 -> 199`, dead-heads back to `0`, and sweeps `0 -> 37`.',
        explanation:
          'Disk scheduling minimizes mechanical arm seek distance across cylinders `0 .. diskSize - 1` starting from `head`. **FCFS** visits requests in arrival order, adding `abs(cur - r)` and updating `cur = r`—causing wild zig-zags. For **SCAN** and **C-SCAN** moving **UP** (toward `diskSize - 1`), sort requests and split them into `left` (`< head`, ascending) and `right` (`>= head`, ascending). If `left` is empty, BOTH simply sweep to `right.back()`, costing `right.back() - head`. If `left` is non-empty, **SCAN** MUST touch the upper boundary `diskSize - 1` before reversing down to `left.front()`, totaling `(diskSize - 1 - head) + (diskSize - 1 - left.front())`; **C-SCAN** touches `diskSize - 1`, jumps all the way back to cylinder `0` (`+ (diskSize - 1)`), and climbs up to `left.back()`, totaling `(diskSize - 1 - head) + (diskSize - 1) + left.back()`.',
        snippet: `// Ex. 13 C++ Seek Telescoping Formula (Moving UP toward diskSize - 1)
// Separate sorted requests: left (< head), right (>= head)
// SCAN (up):
//   if (left.empty()) seek = right.back() - head;
//   else seek = (diskSize - 1 - head) + (diskSize - 1 - left.front());
// C-SCAN (up, including full return jump to cylinder 0):
//   if (left.empty()) seek = right.back() - head;
//   else seek = (diskSize - 1 - head) + (diskSize - 1) + left.back();`,
        examples: [
          {
            label: 'Normal: FCFS vs SCAN vs C-SCAN on Classic Textbook Queue (head=53, diskSize=200)',
            code: `#include <iostream>
#include <vector>
#include <algorithm>
#include <cmath>
using namespace std;

int main() {
    vector<int> req{98, 183, 37, 122, 14, 124, 65, 67}, left, right;
    int head = 53, diskSize = 200, fcfs = 0, cur = head;
    for (int r : req) {
        fcfs += abs(cur - r); cur = r;
        if (r < head) left.push_back(r); else right.push_back(r);
    }
    sort(left.begin(), left.end()); sort(right.begin(), right.end());
    int scan  = (diskSize - 1 - head) + (diskSize - 1 - left.front());
    int cscan = (diskSize - 1 - head) + (diskSize - 1) + left.back();
    cout << "FCFS=" << fcfs << " SCAN=" << scan << " CSCAN=" << cscan << "\\n";
    return 0;
}`,
            expectedOutput: 'FCFS=640 SCAN=331 CSCAN=382',
            whyItWorks: 'Dry-run: `FCFS` zig-zags for `640`; `SCAN` sweeps `53->199->14` (`146+185=331`); `C-SCAN` sweeps `53->199->0->37` (`146+199+37=382`).',
          },
          {
            label: 'Edge/Gotcha Trap: All Requests >= head (left.empty()) Avoids Boundary Bounce',
            code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> right{80, 120, 150}; // left is empty!
    int head = 50, diskSize = 200;
    int scanUp  = right.back() - head;       // Stops at 150 (100), does NOT hit 199!
    int buggy   = (diskSize - 1 - head);     // Wrongly adds extra 49 cylinders!
    cout << "Correct=" << scanUp << " Buggy=" << buggy << "\\n";
    return 0;
}`,
            expectedOutput: 'Correct=100 Buggy=149',
            whyItWorks: 'When `left` is empty, neither SCAN nor C-SCAN needs to travel past `right.back()` (`150`) to `199` because there are zero lower cylinders left to visit.',
          },
          {
            label: 'Practical Scenario: Verifying Telescoping Sum Step-by-Step in C-SCAN',
            code: `#include <iostream>
using namespace std;

int main() {
    // Path: 53 -> 65 -> 183 -> 199 -> 0 -> 14 -> 37
    int stepByStep = (65 - 53) + (183 - 65) + (199 - 183) + (199 - 0) + (14 - 0) + (37 - 14);
    int formula    = (199 - 53) + 199 + 37;
    cout << "Step=" << stepByStep << " Formula=" << formula << "\\n";
    return 0;
}`,
            expectedOutput: 'Step=382 Formula=382',
            whyItWorks: 'Because intermediate stops in `right` and `left` are monotonic, their deltas telescope cleanly into `(diskSize - 1 - head) + (diskSize - 1) + left.back()`.',
          },
        ],
        symbolBreakdown: [
          { symbol: '(diskSize - 1) - head', meaning: 'Distance from starting `head` to upper boundary cylinder (e.g. `199`)' },
          { symbol: '+ (diskSize - 1)', meaning: 'C-SCAN full return sweep from cylinder `diskSize - 1` down to `0`' },
        ],
        rememberHook:
          'Moving UP: **SCAN** ends at `left.front()`, **C-SCAN** jumps to `0` then climbs to `left.back()`!',
        checkQuestion: 'Why does SCAN subtract `left.front()` after reaching `diskSize - 1` while C-SCAN adds `left.back()` after jumping to `0`?'
      },
      {
        title: '2. Ex. 14 — Sequential vs Indexed / Chained File Allocation',
        subtopics: ['Disk Block Status Flag (flag == 0 Free)', 'Sequential Two-Pass Check Before Mutating Disk', 'O(1) Direct Offset vs External Fragmentation', 'Indexed Table Allocation (indexTable[file])', 'Chained Linked Allocation (next Block Pointer)'],
        analogy:
          '**Sequential** rents 5 adjacent hotel rooms `[12..16]` for a family; **Indexed/Chained** puts family members in any 5 scattered free rooms and stores the room list on one index card (`r[i][0..4]`) or links room `->` next room.',
        explanation:
          'File systems map logical files onto disk blocks (`struct Block { int bno, flag, next; };` where `flag == 0` means free). **Sequential Allocation** places a file of length `len` into contiguous blocks `[start .. start + len - 1]`, giving blazing `O(1)` direct access (`start + k`) yet suffering external fragmentation and hard file growth; critically, you MUST validate ALL `len` blocks (`start >= 0 && start + len <= TOTAL_BLOCKS && disk[j].flag == 0`) BEFORE setting `flag = 1`, or a mid-range collision leaves half-allocated garbage! **Indexed Allocation** collects any `len` scattered free blocks into an index array (`indexTable[file]`) for fast random lookup with zero external fragmentation, while **Chained (Linked) Allocation** chains free blocks via `disk[prev].next = q` (easy growth, though random access becomes `O(k)` pointer chasing).',
        snippet: `// Ex. 14a Contiguous Sequential Allocation Check in C++
bool fits = (start >= 0 && start + len <= TOTAL_BLOCKS);
for (int j = start; fits && j < start + len; j++) {
    if (disk[j].flag != 0) fits = false;
}
if (fits) {
    for (int j = start; j < start + len; j++) disk[j].flag = 1;
}`,
        examples: [
          {
            label: 'Normal: Two-Pass Sequential Allocation Rejecting Partial Overlap Cleanly',
            code: `#include <iostream>
#include <vector>
using namespace std;

bool allocSeq(vector<int>& flag, int start, int len) {
    if (start < 0 || start + len > (int)flag.size()) return false;
    for (int j = start; j < start + len; j++) if (flag[j] != 0) return false;
    for (int j = start; j < start + len; j++) flag[j] = 1;
    return true;
}

int main() {
    vector<int> disk(8, 0);
    disk[4] = 1; // Block 4 already occupied!
    cout << "Try[2..5]=" << allocSeq(disk, 2, 4)
         << " Try[0..2]=" << allocSeq(disk, 0, 3)
         << " disk[2]=" << disk[2] << "\\n";
    return 0;
}`,
            expectedOutput: 'Try[2..5]=0 Try[0..2]=1 disk[2]=1',
            whyItWorks: 'Dry-run: `[2..5]` hits busy block `4` during pass 1 and aborts *before* marking blocks `2` and `3`, leaving `disk[2]` free so `[0..2]` succeeds afterward.',
          },
          {
            label: 'Edge/Gotcha Trap: Out-of-Bounds Sequential Request Guarded Before Loop',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> disk(10, 0);
    int start = 8, len = 4; // Needs 8,9,10,11 -> overflows 10!
    bool fits = (start >= 0 && start + len <= (int)disk.size());
    cout << "Fits=" << fits << "\\n";
    return 0;
}`,
            expectedOutput: 'Fits=0',
            whyItWorks: 'Checking `start + len <= disk.size()` before indexing `disk[j]` prevents out-of-bounds undefined behavior when a file reaches past the end of the disk.',
          },
          {
            label: 'Practical Scenario: Indexed vs Chained Allocation on Fragmented Disk',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> freeFlag{1, 0, 1, 0, 0, 1}; // Scattered free blocks: 1, 3, 4
    vector<int> idxBlock;
    for (int b = 0; b < (int)freeFlag.size() && (int)idxBlock.size() < 3; b++) {
        if (freeFlag[b] == 0) { freeFlag[b] = 1; idxBlock.push_back(b); }
    }
    cout << "Indexed blocks:";
    for (int b : idxBlock) cout << " " << b;
    cout << "\\n";
    return 0;
}`,
            expectedOutput: 'Indexed blocks: 1 3 4',
            whyItWorks: 'Even though no 3 contiguous blocks exist, Indexed Allocation gathers scattered free blocks `{1, 3, 4}` into `idxBlock` with zero external fragmentation.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'b[j].flag == 0', meaning: 'Marks unallocated free disk block' },
          { symbol: 'r[i][j]', meaning: 'Block table storing allocated block IDs for file `i`' },
        ],
        rememberHook:
          'Sequential = fast direct offset `start + k` (`O(1)`), suffers external fragmentation; Indexed = zero external fragmentation, extra index block lookup.',
        checkQuestion: 'Why must Sequential Allocation check ALL blocks `start .. start + len - 1` before setting `flag = 1`, and how does Indexed Allocation eliminate external fragmentation?'
      },
      {
        title: '3. Ex. 15 — Single-Level vs Two-Level Directory (`struct Dir`)',
        subtopics: ['Single-Level Shared Namespace Name Collisions', 'Two-Level Master File Directory (MFD)', 'Per-User File Directory (UFD)', 'Create Duplicate Guard & Delete Swap/Shift', 'Search Inside Active User Directory'],
        analogy:
          '**Single-Level** dumps everyone\'s `notes.txt` into one shared classroom box (two students CANNOT both name a file `notes.txt`!). **Two-Level** gives each student a labeled locker (**UFD**) registered on a Master Board (**MFD**).',
        explanation:
          'A **Single-Level Directory** keeps every file in one flat root list (`dir`), so two users cannot create files with the same name (`notes.txt`), causing frequent name collisions and slow linear scans. A **Two-Level Directory** solves this by introducing a **Master File Directory (MFD)** indexing per-user **User File Directories (UFD)** (`vector<UserDir>`): `Create` checks for duplicates strictly inside *that user\'s* UFD so `alice/main.cpp` and `bob/main.cpp` coexist peacefully! To `Delete` a file cleanly in fixed-array C implementations, overwrite `fname[pos]` with `fname[--fcnt]` (or shift left with `erase` in `std::vector<std::string>`), and `Search` scans `0..fcnt-1` inside the target UFD.',
        snippet: `// Ex. 15 Two-Level Directory in modern C++ (MFD holds multiple UFDs)
#include <string>
#include <vector>
struct UserDir {
    std::string dname;          // User name in MFD
    std::vector<std::string> files; // User File Directory (UFD)
};
// Check duplicates ONLY inside matching user's UFD; another user may reuse the filename!`,
        examples: [
          {
            label: 'Normal: Two-Level MFD Allowing Same Filename Across Different Users',
            code: `#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

struct UserDir { string user; vector<string> files; };

bool createFile(UserDir& u, const string& f) {
    if (find(u.files.begin(), u.files.end(), f) != u.files.end()) return false;
    u.files.push_back(f);
    return true;
}

int main() {
    UserDir alice{"alice", {}}, bob{"bob", {}};
    cout << createFile(alice, "notes.txt") << " "
         << createFile(bob, "notes.txt") << " "
         << createFile(alice, "notes.txt") << "\\n";
    return 0;
}`,
            expectedOutput: '1 1 0',
            whyItWorks: 'Both `alice` and `bob` create `"notes.txt"` (`1`, `1`) because each owns a separate UFD, while `alice` creating a second `"notes.txt"` is rejected (`0`).',
          },
          {
            label: 'Edge/Gotcha Trap: Deleting File with fcnt-- Swap Without Leaving Gaps',
            code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string fname[3] = {"a.txt", "b.txt", "c.txt"};
    int fcnt = 3;
    // Delete "b.txt" at index 1 using classic lab swap with last element:
    fname[1] = fname[--fcnt];
    for (int i = 0; i < fcnt; i++) cout << fname[i] << " ";
    return 0;
}`,
            expectedOutput: 'a.txt c.txt ',
            whyItWorks: 'Replacing the deleted slot `fname[1]` with `fname[--fcnt]` shrinks `fcnt` from `3` to `2` in `O(1)` time without leaving an empty hole in the array.',
          },
          {
            label: 'Practical Scenario: Searching MFD for User Before Searching UFD',
            code: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct UserDir { string user; vector<string> files; };

int main() {
    vector<UserDir> mfd{{"alice", {"lab1.cpp"}}, {"bob", {"os.cpp"}}};
    string targetUser = "bob", targetFile = "os.cpp";
    bool found = false;
    for (auto& u : mfd)
        if (u.user == targetUser)
            for (auto& f : u.files) if (f == targetFile) found = true;
    cout << "Found=" << found << "\\n";
    return 0;
}`,
            expectedOutput: 'Found=1',
            whyItWorks: 'A Two-Level lookup first locates `bob` in the MFD (`O(users)`) and then scans only `bob`\'s UFD for `os.cpp`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'MFD', meaning: 'Master File Directory indexing each user directory entry' },
          { symbol: 'UFD', meaning: 'User File Directory holding one user personal file list' },
        ],
        rememberHook:
          'Single-Level = 1 shared folder (name clash!). Two-Level = MFD + per-user UFDs (`userA/main.cpp` and `userB/main.cpp` safely coexist!).',
        checkQuestion: 'How does a Two-Level Directory (`MFD` + `UFD`) solve Single-Level naming collisions, and how does `fname[i] = fname[--fcnt]` delete cleanly?'
      },
      {
        title: '4. Legacy Turbo-C/Linux Lab Traps in Ex. 14 & 15',
        subtopics: ['void main() -> int main() + return 0', 'Removing <conio.h> / getch() / clrscr()', 'Replacing random(100) with rand() % 100 (<cstdlib>)', 'Modern <iostream> / <string> vs Old Headers', 'Guarding Fixed Array Bounds (< TOTAL_BLOCKS)'],
        analogy:
          'Reading the printed manual shows pre-standard habits (`void main()`, `getch()`, `random(100)`) that modern `g++` / `clang++` rejects immediately.',
        explanation:
          'Older printed OS lab handouts often mix pre-standard Turbo-C idioms that fail immediately under modern Ubuntu `g++` or `clang++`. First, ISO C++ requires `int main()` returning `0`—`void main()` is a compile error. Second, remove DOS-only `<conio.h>`, `clrscr()`, and `getch()` (modern terminals keep output visible automatically). Third, replace the non-standard Turbo-C `random(100)` macro with `rand() % 100` from `<cstdlib>` (seeded once with `srand(...)` if randomness is desired, or deterministic tests in automated grading). Fourth, prefer `<iostream>`, `<string>`, and `<vector>` with strict bounds checks (`< TOTAL_BLOCKS`, `< MAX_FILES`) so random disk probes never cause out-of-bounds buffer corruption.',
        snippet: `// Modern C++ replacements for legacy manual snippets:
// void main()   -->  int main() { ... return 0; }
// random(100)   -->  rand() % 100  (from <cstdlib>)
// getch();      -->  (omit on Linux/WASM; console already stays visible)`,
        examples: [
          {
            label: 'Normal: Portable Standard C++ Equivalent of Turbo-C Random Probe',
            code: `#include <iostream>
#include <cstdlib>
using namespace std;

int main() {
    srand(42); // Deterministic seed for repeatable trace
    int block = rand() % 50; // Replaces legacy random(50)
    cout << "Probed block=" << block << "\\n";
    return 0;
}`,
            expectedOutput: 'Probed block=16 (platform-dependent PRNG, always in 0..49)',
            whyItWorks: 'Using `<cstdlib>`\'s `srand`/`rand() % 50` compiles portably across GCC, Clang, and MSVC and guarantees `0 <= block < 50`.',
          },
          {
            label: 'Edge/Gotcha Trap: Guarding Fixed-Size Directory & Disk Array Bounds',
            code: `#include <iostream>
using namespace std;

int main() {
    const int MAX_FILES = 2;
    int fcnt = 2;
    bool canAdd = (fcnt < MAX_FILES); // Stops buffer overflow before writing fname[fcnt]!
    cout << "Can add 3rd file: " << canAdd << "\\n";
    return 0;
}`,
            expectedOutput: 'Can add 3rd file: 0',
            whyItWorks: 'Legacy C loops often omitted `fcnt < MAX_FILES`, silently overflowing `fname[10]`; checking capacity upfront prevents stack corruption.',
          },
          {
            label: 'Practical Scenario: Replacing unsafe gets() / strcpy() with std::string',
            code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string dname = "student_alpha_long_name";
    string fname = "report.pdf";
    cout << dname << "/" << fname << " len=" << dname.size() << "\\n";
    return 0;
}`,
            expectedOutput: 'student_alpha_long_name/report.pdf len=23',
            whyItWorks: 'Fixed `char dname[10]` buffers truncate or overflow on names longer than 9 characters, whereas `std::string` grows safely to any length.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'int main()', meaning: 'Mandatory ISO C++ signature (`void main` is ill-formed in `clang++`/`g++`)' },
        ],
        rememberHook:
          'Always change `void main()` -> `int main()` and `random(100)` -> `rand() % 100` before compiling manual snippets with `g++`!',
        checkQuestion: 'Which 3 legacy Turbo-C idioms break modern `g++` compilation, and how do you rewrite each in standard C++?'
      },
    ],
    memoryHooks: [
      {
        question: 'In Ex. 13, what happens in C-SCAN when the disk head reaches the highest cylinder (`diskSize - 1`)?',
        answer: 'It immediately returns to cylinder `0` without servicing any requests on the return trip, then resumes ascending.',
      },
      {
        question: 'Why does Sequential Allocation allow faster random access (`read byte K`) than Chained Allocation?',
        answer: 'Sequential block `k` is directly at `startBlock + k` (`O(1)`), whereas Chained allocation must hop through `k` block pointers (`O(k)`).',
      },
      {
        question: 'What core problem does Two-Level Directory (MFD/UFD) fix over Single-Level Directory?',
        answer: 'Filename collisions across different users (`user1/test.c` vs `user2/test.c`), while isolating each user\'s files.',
      },
    ],
    predictBeforeRun: {
      prompt: 'Disk cylinders `0..199` (`diskSize = 200`), `head = 50`, requests `[90, 120, 30]`. Moving UP first, what is total head seek distance under `FCFS` vs `SCAN`?',
      brokenCode: `// FCFS: |90-50| + |120-90| + |30-120| = 40 + 30 + 90 = 160
// SCAN (up to 199 then down to 30): (199 - 50) + (199 - 30) = 149 + 169 = 318`,
      fixedCode: '// Notice with requests mostly on right, SCAN boundary visit at 199 adds distance!',
      options: ['FCFS: 160, SCAN: 318', 'FCFS: 160, SCAN: 160', 'FCFS: 318, SCAN: 160', 'FCFS: 120, SCAN: 239'],
      correctIndex: 0,
      explanation:
        'FCFS: `|90-50| + |120-90| + |30-120| = 160`. Moving UP in SCAN reaches cylinder `199` (`149`) then reverses to `30` (`169`) -> `318`.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 1,
        caption: 'Start `head = 53` on cylinders `0..199`. Split requests into `left (< 53)` and `right (>= 53)`.',
        codeExcerpt: 'head = 53; left = [14, 37]; right = [65, 67, 98, 122, 124, 183];',
        cells: [
          { id: 'hd', name: 'head', type: 'int', value: '53', address: '0x7000', region: 'stack' },
          { id: 'rt', name: 'right[]', type: 'vec', value: '[65,67,98,122,124,183]', address: '0x8000', region: 'heap' },
          { id: 'lt', name: 'left[]', type: 'vec', value: '[14, 37]', address: '0x8020', region: 'heap' },
        ],
      },
      {
        step: 2,
        line: 2,
        caption: 'SCAN UP moves `53 -> 199` (`+146`) servicing all of `right[]`, hits end `199`, then drops to `14` (`+185`) = `331`.',
        codeExcerpt: 'scanSeek = (199 - 53) + (199 - 14); // 331',
        cells: [
          { id: 'end', name: 'boundary', type: 'int', value: '199', address: '0x7004', region: 'stack' },
          { id: 'sc', name: 'SCAN', type: 'int', value: '331', address: '0x7008', region: 'stack' },
        ],
      },
      {
        step: 3,
        line: 3,
        caption: 'C-SCAN UP jumps `199 -> 0` (`+199`), then climbs `0 -> 37` (`+37`) -> `146 + 199 + 37 = 382`.',
        codeExcerpt: 'cscanSeek = (199 - 53) + 199 + 37; // 382',
        cells: [
          { id: 'cs', name: 'C-SCAN', type: 'int', value: '382', address: '0x700C', region: 'stack' },
          { id: 'fc', name: 'FCFS', type: 'int', value: '640', address: '0x7010', region: 'stack' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the Ex. 14a Sequential File Allocation check across contiguous blocks `start .. start + len - 1`:',
      lines: [
        'bool freeAll = (start >= 0 && start + len <= totalBlocks);',
        'for (int j = start; freeAll && j < start + len; j++) {',
        '    if (blockFlag[j] != 0) freeAll = false; }',
        'if (freeAll) {',
        '    for (int j = start; j < start + len; j++) blockFlag[j] = 1; }',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Check bounds `[0..totalBlocks]`, scan every block in `[start..start+len-1]` for `flag == 0`, then mark `flag = 1` ONLY if all were free.',
    },
    challenge: {
      title: 'Ex. 13 Lab: Disk Scheduling Seek Calculator (FCFS, SCAN & C-SCAN)',
      prompt:
        'Read `head`, `diskSize` (cylinders `0 .. diskSize - 1`), and `n` (`n >= 1`), followed by `n` cylinder requests.\nCompute total head movement under:\n1. **FCFS**: `sum |req[i] - cur|` starting at `head`.\n2. **SCAN (moving UP toward `diskSize - 1` first)**: service `>= head` ascending; if any requests `< head` exist, hit `diskSize - 1` then reverse to `min(< head)`.\n3. **C-SCAN (moving UP toward `diskSize - 1` first)**: service `>= head` ascending; if any requests `< head` exist, hit `diskSize - 1`, jump to `0` (counting `diskSize - 1` return movement), then ascend to `max(< head)`.\nPrint: `FCFS: <val> SCAN: <val> C-SCAN: <val>`',
      starterFiles: {
        'main.cpp': `#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int head, diskSize, n;
    if (!(cin >> head >> diskSize >> n) || n <= 0) return 0;
    vector<int> req(n);
    for (int i = 0; i < n; i++) cin >> req[i];

    // TODO: Compute total seek distance for fcfsSeek, scanSeek, cscanSeek
    long long fcfsSeek = 0, scanSeek = 0, cscanSeek = 0;

    cout << "FCFS: " << fcfsSeek
         << " SCAN: " << scanSeek
         << " C-SCAN: " << cscanSeek << endl;
    return 0;
}
`,
      },
      solutionCode: `#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int head, diskSize, n;
    if (!(cin >> head >> diskSize >> n) || n <= 0) return 0;
    vector<int> req(n);
    for (int i = 0; i < n; i++) cin >> req[i];

    long long fcfsSeek = 0;
    int cur = head;
    for (int r : req) {
        fcfsSeek += abs(r - cur);
        cur = r;
    }

    vector<int> left, right;
    for (int r : req) {
        if (r < head) left.push_back(r);
        else right.push_back(r);
    }
    sort(left.begin(), left.end());
    sort(right.begin(), right.end());

    long long scanSeek = 0, cscanSeek = 0;
    int maxCyl = diskSize - 1;

    if (left.empty()) {
        scanSeek = right.back() - head;
        cscanSeek = right.back() - head;
    } else {
        scanSeek = (maxCyl - head) + (maxCyl - left.front());
        cscanSeek = (maxCyl - head) + maxCyl + left.back();
    }

    cout << "FCFS: " << fcfsSeek
         << " SCAN: " << scanSeek
         << " C-SCAN: " << cscanSeek << endl;
    return 0;
}
`,
      testCases: [
        {
          id: 'tc-40-1',
          tier: 'basic',
          label: 'Silberschatz classic queue at head=53, diskSize=200',
          stdin: '53 200 8\n98 183 37 122 14 124 65 67\n',
          expectedStdout: 'FCFS: 640 SCAN: 331 C-SCAN: 382',
        },
        {
          id: 'tc-40-2',
          tier: 'edge',
          label: 'All requests strictly >= head (no turnaround needed)',
          stdin: '20 100 3\n80 40 60\n',
          expectedStdout: 'FCFS: 120 SCAN: 60 C-SCAN: 60',
        },
        {
          id: 'tc-40-3',
          tier: 'stress',
          label: 'Requests strictly < head (hits boundary then reverses)',
          stdin: '50 200 3\n90 120 30\n',
          expectedStdout: 'FCFS: 160 SCAN: 318 C-SCAN: 378',
        },
      ],
      localSanitizerCommand: 'g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app',
      bugTag: 'signed-overflow',
    },
    auditAi: {
      title: 'Audit AI Code: Sequential File Allocation Partial-Write Bug',
      context: 'The AI marks disk blocks as allocated (`flag = 1`) BEFORE verifying all `len` contiguous blocks are free — corrupting disk state on failure!',
      lines: [
        'for (int j = start; j < start + len; j++) {',
        '    if (b[j].flag == 0) {',
        '        b[j].flag = 1;',
        '    } else {',
        '        printf("Block already allocated\\n");',
        '        break;',
        '    }',
        '}',
      ],
      acceptedLines: [3],
      explanation:
        'Line 3 mutates `b[j].flag = 1` DURING the availability check! If block `start + 2` is already busy, blocks `start` and `start + 1` stay leaked as allocated (`1`) even though the file failed to allocate.',
      fixSnippet: 'First run a read-only check loop verifying ALL `len` blocks have `flag == 0`; set `flag = 1` only after the whole range passes.',
      bugTag: 'memory-leak',
    },
    feynman: {
      question:
        'Contrast FCFS, SCAN, and C-SCAN disk scheduling, explain Sequential vs Indexed file allocation fragmentation trade-offs, and explain why Two-Level Directories exist.',
      rubricKeywords: ['SCAN', 'C-SCAN', 'fragmentation', 'Indexed', 'MFD', 'UFD'],
      sampleChecklist: [
        'SCAN sweeps to disk end then reverses (heavy bias toward middle cylinders), whereas C-SCAN returns straight to cylinder 0 for uniform wait times.',
        'Sequential gives O(1) direct block math but suffers external fragmentation; Indexed/Chained eliminates external fragmentation via index/next pointers.',
        'Two-Level directories add an MFD over per-user UFDs so different users can create files with identical names safely.',
      ],
    },
    drawers: {
      oaPatterns: [
        'LOOK and C-LOOK optimize SCAN / C-SCAN by reversing at the LAST actual request instead of traveling empty all the way to cylinder `diskSize - 1` and `0`!',
      ],
      underTheHood: [
        'Real SSDs lack mechanical seek arms (`O(1)` flash access), so Linux switched modern NVMe I/O schedulers from Elevator SCAN to lightweight queues like `none` and `kyber`.',
      ],
    },
  },
];
