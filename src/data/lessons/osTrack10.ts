import type { LessonData } from '../../types/curriculum';

export const OS_TRACK10_LESSONS: LessonData[] = [
  {
    id: 'ch-36',
    chapterNumber: 24,
    trackId: 10,
    title: 'Processes (fork), Pthreads, Semaphores, Reader-Writer & Dining Philosophers',
    subtitle: '21CSC202J Ex. 3–7: Process trees, wait/vfork, POSIX threads, SysV/POSIX semaphores & deadlock-free sync',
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
        analogy:
          'When a cell splits by mitosis (`fork()`), BOTH cells keep executing from the line right after `fork()`, each believing it is running the same recipe — except the parent receives the newborn child ID (`> 0`) while the child receives `0`.',
        explanation:
          'Include `<unistd.h>` and `<sys/wait.h>` on Linux (`gcc`/`g++`). `fork()` clones memory (separate variables `a, b` afterward!), whereas `vfork()` shares the same address space. Use `wait(NULL)` in the parent block (`pid > 0`) so the parent waits for the child (`pid == 0`) to finish. On SRM exams, every `fork()` doubles active processes: 3 sequential `fork()` calls or `for (i = 0; i < n; i++) fork()` produce `2^n` total processes (`2^n - 1` children). Remember short-circuit `&&` / `||` evaluation carefully for `fork() && fork() || fork()`.',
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
        symbolBreakdown: [
          { symbol: 'pid == 0', meaning: 'Inside the newly created child process (`getpid()` != parent, `getppid()` == parent)' },
          { symbol: 'pid > 0', meaning: 'Inside the parent process (`pid` equals the newborn child PID)' },
          { symbol: '2^n - 1', meaning: 'Exact number of child processes created by `n` unconditional `fork()` calls' },
        ],
        rememberHook:
          '`fork()` = 1 call, 2 returns! Child gets `0`, parent gets `child_pid`. Unconditional `n` forks -> `2^n` prints, `2^n - 1` children!',
      },
      {
        title: '2. Ex. 4 — POSIX Multithreading (<pthread.h>)',
        analogy:
          'Splitting processes copies the whole kitchen; spawning threads keeps ONE kitchen (global arrays `evenarr[]`, `oddarr[]`) with 3 workers executing `Even()`, `Odd()`, and `SumN()` simultaneously.',
        explanation:
          'POSIX threads live in `<pthread.h>` (compile with `g++ app.cpp -lpthread`). A thread start routine always has signature `void* fn(void* arg)`. Main spawns threads via `pthread_create(&threads[i], NULL, fn, arg)`, blocks cleanly until each completes with `pthread_join(threads[i], NULL)`, and checks identities with `pthread_self()` / `pthread_equal(t1, t2)`. Note: on modern 64-bit Linux, pass `&t` (or `(void*)(intptr_t)t`) instead of casting `int` directly to `void*` to avoid pointer truncation warnings.',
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
        symbolBreakdown: [
          { symbol: 'void* (*)(void*)', meaning: 'Mandatory worker function signature required by `pthread_create`' },
          { symbol: 'pthread_join(tid, NULL)', meaning: 'Blocks caller until worker `tid` finishes — prevents reading half-computed sums!' },
          { symbol: '-lpthread', meaning: 'Linker flag needed on Linux GCC/G++ for POSIX threads (`pthread_*` symbols)' },
        ],
        rememberHook:
          'Threads share globals & heap but keep private stacks; NEVER read global results before `pthread_join()` finishes!',
      },
      {
        title: '3. Ex. 5 — Mutual Exclusion with System V & POSIX Semaphores',
        analogy:
          'Two chefs grabbing `shared = shared + 1` and `shared = shared - 1` at the same time overwrite each other if preempted (`sleep(1)`). Putting `sem_wait(&s)` before and `sem_post(&s)` after wraps the Critical Section in an atomic lock.',
        explanation:
          'SRM Ex. 5 covers two Linux semaphore APIs: (1) **System V (`<sys/ipc.h>`, `<sys/sem.h>`)** creates a semaphore set with `semget((key_t)6, 1, IPC_CREAT | 0666)`, updates value via `semctl(semid, 0, SETVAL, 1)`, and performs wait/signal via `semop(semid, &sop, 1)` where `sem_op < 0` acquires, `0` waits-for-zero, and `> 0` releases. (2) **POSIX (`<semaphore.h>`, `-lpthread -lrt`)** calls `sem_init(&s, 0, 1)` (`0` = shared across threads), `sem_wait(&s)` (P / wait), `sem_post(&s)` (V / signal), and `sem_destroy(&s)`. With initial `shared = 1`, `Thread1 (+1)` followed by `Thread2 (-1)` preserves `Final value of shared is 1`.',
        snippet: `// Ex. 5 POSIX Critical Section Guard (-lpthread -lrt)
sem_wait(&s);             // Decrement semaphore (blocks if s == 0)
int x = shared;           // Critical section start
x++;
shared = x;               // Safe update: Thread 2 cannot enter here
sem_post(&s);             // Increment semaphore & wake waiting thread`,
        symbolBreakdown: [
          { symbol: 'sem_init(&s, pshared, val)', meaning: '`pshared=0` shares across threads; `val=1` creates a binary mutex semaphore' },
          { symbol: 'semop sem_op', meaning: 'SysV `struct sembuf`: negative = P(wait), positive = V(signal), zero = wait until 0' },
        ],
        rememberHook:
          'Always pair `sem_wait(&s)` at entry with `sem_post(&s)` on EVERY exit path — missing `sem_post` causes permanent deadlock!',
      },
      {
        title: '4. Ex. 6 & 7 — First Readers-Writers & Dining Philosophers',
        analogy:
          'In a library (Readers-Writers), 10 people can read silently together, but the janitor (Writer) needs the room empty; so the FIRST reader locks the janitor out and the LAST reader unlocks the door. For Dining Philosophers, seating at most 4 people around 5 chopsticks guarantees someone always gets a pair!',
        explanation:
          'In **First Readers-Writers (Ex. 6)**, `pthread_mutex_t mutex` protects the integer `numreader` while `sem_t wrt` locks the shared database (`cnt`). Each reader increments `numreader` under `mutex`: if `numreader == 1`, it executes `sem_wait(&wrt)`. After reading, under `mutex` it decrements `numreader`: if `numreader == 0`, it calls `sem_post(&wrt)`. Writers simply wrap updates in `sem_wait(&wrt)` / `sem_post(&wrt)`. In **Dining Philosophers (Ex. 7)**, 5 philosophers naively grabbing `chopstick[i]` then `chopstick[(i+1)%5]` can all pick up 1 chopstick and **deadlock forever**. Using `sem_t room` initialized to **`4`** caps active contenders to 4, breaking Coffman\'s circular-wait condition!',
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
        symbolBreakdown: [
          { symbol: 'numreader == 1 / == 0', meaning: 'Only first reader blocks writers; only last reader releases `wrt` semaphore' },
          { symbol: 'sem_init(&room, 0, 4)', meaning: 'Pigeonhole limit: 4 diners sharing 5 chopsticks guarantees >= 1 complete pair!' },
        ],
        rememberHook:
          'First Reader acquires `wrt`; Last Reader releases `wrt`! Dining Philosophers `room = 4` breaks circular deadlock!',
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
      prompt: 'Trace Ex. 3 Q3 from the SRM manual — how many times is `"SRMIST"` printed?',
      brokenCode: `#include <stdio.h>
#include <unistd.h>
int main() {
    fork();
    fork();
    fork();
    printf("SRMIST\\n");
    return 0;
}`,
      fixedCode: '// Total processes after 3 unconditional forks = 2^3 = 8',
      options: ['3 times', '6 times', '8 times (7 child processes created)', '4 times'],
      correctIndex: 2,
      explanation:
        'Each `fork()` doubles every existing process (`1 -> 2 -> 4 -> 8`). All 8 processes reach `printf("SRMIST\\n")`, creating 7 child processes and printing 8 lines.',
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
    subtitle: '21CSC202J Ex. 8: Allocation, Max, Need matrix, Safety Algorithm & Resource-Request Rollback',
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
        analogy:
          'Every borrower tells the bank up front the maximum cash (`Max`) their project could ever require. If the bank already lent them `Allocation`, the worst-case remaining demand is simply `Need = Max - Allocation`.',
        explanation:
          'Given `n` processes (`P0..P(n-1)`) and `m` resource types (`A, B, C...`), Ex. 8 computes `Need[i][j] = Max[i][j] - Allocation[i][j]`. Always double-check that `Allocation[i][j] <= Max[i][j]` (no negative `Need`). An unsafe state does NOT guarantee immediate deadlock, but means the OS can no longer prevent deadlock if every process demands its remaining `Max`.',
        snippet: `// Compute Need matrix (n processes, m resources)
for (int i = 0; i < n; i++) {
    for (int j = 0; j < m; j++) {
        need[i][j] = maxMat[i][j] - alloc[i][j];
    }
}`,
        symbolBreakdown: [
          { symbol: 'Available[j]', meaning: 'Free instances currently sitting in the OS pool for resource Rj' },
          { symbol: 'Need[i][j]', meaning: '`Max[i][j] - Allocation[i][j]` — remaining resources Pi might request' },
        ],
        rememberHook:
          'First line of EVERY Banker problem on an exam: build the `Need = Max - Allocation` table before doing anything else!',
      },
      {
        title: '2. Safety Algorithm (Finding a Safe Sequence)',
        analogy:
          'Pick any unfinished customer whose shopping list fits inside your current cash drawer (`Need[i] <= Work`). Once they finish, they return ALL toys they previously borrowed (`Work += Allocation[i]`), making your drawer bigger for the next customer!',
        explanation:
          'Initialize `Work[j] = Available[j]` and `Finish[i] = false`. Scan processes up to `n` passes: whenever `Finish[i] == false` and for every `0 <= j < m`, `Need[i][j] <= Work[j]`, mark `Finish[i] = true`, update `Work[j] += Allocation[i][j]`, and append `i` to `safeSeq`. If `safeSeq.size() == n`, all processes finish cleanly -> **SAFE**; otherwise **UNSAFE**.',
        snippet: `bool canRun = true;
for (int j = 0; j < m; j++) {
    if (need[i][j] > work[j]) { canRun = false; break; }
}
if (!finish[i] && canRun) {
    for (int j = 0; j < m; j++) work[j] += alloc[i][j];
    finish[i] = true;
    safeSeq.push_back(i);
}`,
        symbolBreakdown: [
          { symbol: 'work[j] += alloc[i][j]', meaning: 'Finished process returns ONLY what it held (`Allocation`), NEVER `Max`!' },
          { symbol: 'safeSeq.size() == n', meaning: 'True iff every single process completed without deadlock' },
        ],
        rememberHook:
          'Compare `Need <= Work`, then add back **`Allocation`** (NEVER `Max`!) into `Work`!',
      },
      {
        title: '3. Resource-Request Algorithm (Pretend & Rollback)',
        analogy:
          'Before actually handing out requested loans, the banker runs a dry-run simulation on a scratchpad: if the dry-run leaves a Safe Sequence, approve; if UNSAFE, erase the scratchpad and tell `Pi` to wait!',
        explanation:
          'When process `Pi` asks for `Request[0..m-1]`: (1) Reject with error if any `Request[j] > Need[i][j]`. (2) Make `Pi` wait if any `Request[j] > Available[j]`. (3) Temporarily update `Available[j] -= Request[j]`, `Allocation[i][j] += Request[j]`, `Need[i][j] -= Request[j]`. (4) Run Safety Algorithm: if SAFE, grant permanently; if UNSAFE, restore the old state!',
        snippet: `// Step 3: Pretend-allocate Request[0..m-1] to process p
for (int j = 0; j < m; j++) {
    avail[j] -= req[j];
    alloc[p][j] += req[j];
    need[p][j] -= req[j];
}
// Step 4: If !isSafe(...), undo: avail += req; alloc -= req; need += req;`,
        symbolBreakdown: [
          { symbol: 'avail -= req; need -= req', meaning: 'Giving resources shrinks BOTH the free pool AND process P remaining need' },
          { symbol: 'alloc[p][j] += req[j]', meaning: 'Process P now holds more allocated instances' },
        ],
        rememberHook:
          'Grant = `Avail -= Req`, `Alloc += Req`, `Need -= Req` -> Test Safety -> Rollback if UNSAFE!',
      },
      {
        title: '4. Deadlock Conditions vs Avoidance Complexity',
        analogy:
          'Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait are the 4 legs of the deadlock table; Banker\'s Algorithm keeps the system outside unsafe regions by requiring advance `Max` claims.',
        explanation:
          'Each outer pass that marks at least 1 process costs `O(n * m)` work across `n` passes -> **`O(n^2 * m)`** total time. Note SRM practical caveat: Banker\'s assumes fixed `n` processes, fixed `m` resources, and known advance `Max`, which makes it classic for theory/labs while real OSes often rely on lock ordering or timeout recovery.',
        snippet: `// Complexity: outer loop at most n iterations x n processes x m resources
// Total time = O(n^2 * m), Space = O(n * m) for Allocation/Max/Need`,
        symbolBreakdown: [
          { symbol: 'O(n^2 * m)', meaning: 'Worst-case comparison count in Safety check across `n` passes' },
        ],
        rememberHook:
          'Safe State -> NEVER deadlocks. Unsafe State -> MAY deadlock (NOT guaranteed immediate deadlock, just lost safety guarantee).',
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
    subtitle: '21CSC202J Ex. 9 & 10: Turnaround Time, Waiting Time, Gantt charts, Convoy Effect & Quantum Simulation',
    mentalModel:
      'CPU scheduling is a supermarket checkout line: **FCFS** serves whoever arrives first (stuck behind someone with 100 items = Convoy Effect), **SJF** puts the 2-item shopper first to shrink everyone\'s average wait, **Priority** calls VIPs first, and **Round Robin** gives every customer a strict `tq`-second timer before rotating to the back of the circular queue!',
    keyTakeaways: [
      'Core formulas (with Arrival Time `AT = 0` per SRM manual): `Turnaround Time (TAT) = Completion Time (CT) - AT`, `Waiting Time (WT) = TAT - Burst Time (BT)`.',
      'Ex. 9a FCFS: `wt[0] = 0`, `wt[i] = wt[i - 1] + bt[i - 1]`. Simple & starvation-free, but suffers from the **Convoy Effect** when a long CPU burst blocks short processes.',
      'Ex. 9b Non-Preemptive SJF: Sort jobs in ascending burst-time order (`std::stable_sort` preserves input ID order on ties). Provably minimizes average waiting time among non-preemptive policies, though long jobs risk **starvation**.',
      'Ex. 10a Priority Scheduling: Sort jobs by priority value; solve starvation of low-priority tasks via **Aging** (gradually boosting priority over time).',
      'Ex. 10b Round Robin: Circular queue with Time Quantum `tq`. Each turn consumes `slice = min(rem[i], tq)` and advances `time += slice`; when `rem[i] == 0`, set `tat[i] = time` and `wt[i] = tat[i] - bt[i]`.',
    ],
    conceptSteps: [
      {
        title: '1. Ex. 9a — FCFS & The Convoy Effect',
        analogy:
          'One giant semi-truck (`bt = 24`) entering a single-lane highway ahead of two motorcycles (`bt = 3, 3`) forces both motorcycles to wait 24+ units — average wait explodes!',
        explanation:
          'When all `n` processes arrive at `t = 0` (the standard assumption in SRM Ex. 9–10), process `0` starts at `0` (`wt[0] = 0`, `tat[0] = bt[0]`), and each subsequent process `i` waits for the cumulative bursts before it: `wt[i] = wt[i - 1] + bt[i - 1]`, `tat[i] = wt[i] + bt[i]`. Divide sums by `(double)n` — never do integer division!',
        snippet: `// Ex. 9a FCFS (AT = 0)
wt[0] = 0;
tat[0] = bt[0];
for (int i = 1; i < n; i++) {
    wt[i] = wt[i - 1] + bt[i - 1];
    tat[i] = wt[i] + bt[i];
}`,
        symbolBreakdown: [
          { symbol: 'TAT = CT - AT', meaning: 'Total time spent in system from arrival until final completion' },
          { symbol: 'WT = TAT - BT', meaning: 'Pure time spent idle in ready queue waiting for the CPU' },
        ],
        rememberHook:
          'NEVER divide integer sums by `n` (`totalWT / n`) — cast `static_cast<double>(totalWT) / n` or averages truncate!',
      },
      {
        title: '2. Ex. 9b & 10a — Non-Preemptive SJF & Priority Scheduling',
        analogy:
          'Non-preemptive SJF is just FCFS AFTER sorting the waiting line by burst time ascending (`P2(3), P3(3), P1(24)`)! Priority Scheduling is the same sort, keyed on priority instead of burst.',
        explanation:
          'Bundle each process in a `struct Proc { int id; int bt; int prio; };`. For **SJF**, sort ascending by `bt` (use `std::stable_sort` so equal burst times stay in input order). For **Priority**, sort by priority (convention matters: smallest number = highest priority in Silberschatz/SRM Linux examples). After sorting, apply the exact same prefix-sum formula `wt[i] = wt[i-1] + p[i-1].bt`!',
        snippet: `struct Proc { int id, bt, prio; };
// Ex. 9b SJF sort: shortest burst first (ties keep original order)
stable_sort(p.begin(), p.end(), [](const Proc& a, const Proc& b) {
    return a.bt < b.bt;
});
// Then reuse: wt[i] = wt[i - 1] + p[i - 1].bt;`,
        symbolBreakdown: [
          { symbol: 'stable_sort', meaning: 'Sorts by shortest burst while preserving FIFO order for equal burst times' },
          { symbol: 'Aging', meaning: 'Gradually increasing priority of waiting processes so low-priority jobs never starve' },
        ],
        rememberHook:
          'Non-preemptive SJF & Priority = Sort Ready Queue ONCE -> Run FCFS prefix sum!',
      },
      {
        title: '3. Ex. 10b — Round Robin Circular Queue & Time Quantum `tq`',
        analogy:
          'Every child on a playground slide gets at most `tq` seconds per turn: if they finish early (`rem <= tq`), they go home right away (`CT = time`); otherwise they use `tq` seconds and cycle to the end of the queue.',
        explanation:
          'Avoid buggy nested loop approximations when coding Round Robin! Keep `rem[i] = bt[i]`, global clock `t = 0`, and either cyclic passes (when all `AT = 0`) or a `std::queue<int>`. For each `i` with `rem[i] > 0`: `int slice = min(rem[i], tq); t += slice; rem[i] -= slice;`. The instant `rem[i] == 0`, record `tat[i] = t` (since `AT = 0`) and **`wt[i] = t - bt[i]`**! Watch out for `tq` extremes: huge `tq ->` degenerates to FCFS; tiny `tq ->` huge context-switch overhead.',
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
        symbolBreakdown: [
          { symbol: 'slice = min(rem[i], tq)', meaning: 'CPU runs at most `tq` units, never wasting idle slack time' },
          { symbol: 'wt[i] = time - bt[i]', meaning: 'Cleanest Round Robin waiting time formula: Completion - Burst (when AT = 0)' },
        ],
        rememberHook:
          'In Round Robin, NEVER manually sum intermediate waits across turns — simply save finish clock `tat[i] = time`, then `wt[i] = tat[i] - bt[i]`!',
      },
      {
        title: '4. Comparing All 4 SRM Schedulers',
        analogy:
          'Pick the right tool per workload: batch throughput loves SJF, interactive terminals need Round Robin\'s bounded response time, critical tasks need Priority (+ Aging), and simple queues use FCFS.',
        explanation:
          'On exams compare: **FCFS** (non-preemptive, zero starvation, Convoy Effect), **SJF** (minimum avg WT, impossible to know exact future bursts in real OS without exponential averaging), **Priority** (VIP preemption option, starvation solved by Aging), and **Round Robin** (preemptive fair time-slicing, avg WT higher than SJF but guarantees low response time).',
        snippet: `// Gantt trace check: P0(bt=10), P1(bt=5), P2(bt=8), tq = 4
// t: 0--4(P0) --8(P1) --12(P2) --16(P0) --17(P1 done) --21(P2 done) --23(P0 done)
// TAT: P0=23, P1=17, P2=21  =>  WT: P0=13, P1=12, P2=13`,
        symbolBreakdown: [
          { symbol: 'Avg WT (RR above)', meaning: '(13 + 12 + 13) / 3 = 12.67 (vs SJF P1(5), P2(8), P0(10): (0+5+13)/3 = 6.00)' },
        ],
        rememberHook:
          'SJF minimizes Average Wait; Round Robin minimizes Worst Response Time!',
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
    subtitle: '21CSC202J Ex. 11 & 12: Virtual memory page faults, Belady anomaly, frequency tie-breaking & contiguous partition fit',
    mentalModel:
      'Virtual memory frames are like a tiny `F`-slot bookshelf beside your desk: **FIFO** throws out the oldest book placed on the shelf, **LRU** throws out the book untouched for the longest time, and **LFU** throws out the least-read book (oldest on a tie). Contiguous Memory Fit (**First/Best/Worst Fit**) picks which apartment size fits a family with minimum or largest leftover room.',
    keyTakeaways: [
      'Ex. 11 FIFO: Replace the page loaded earliest via a circular pointer `idx = (idx + 1) % F`. Suffers from **Belady\'s Anomaly** (increasing frames can unexpectedly increase faults!).',
      'Ex. 11 LRU: Track each loaded page\'s `lastUsed` step index; on miss with full frames, evict the frame with the **minimum `lastUsed`**.',
      'Ex. 11 LFU (SRM rule): Track `freq[frame]` and `loadTime[frame]`; on miss with full frames, evict the minimum `freq`, breaking ties by **earliest `loadTime` (FIFO)** — and reset the new page\'s `freq = 1`!',
      'Ex. 12 Contiguous Fixed-Partition Allocation (`blockUsed[j]`): **First-Fit** chooses first free block `>= procSize[i]`; **Best-Fit** chooses smallest free block `>= procSize[i]`; **Worst-Fit** chooses largest free block `>= procSize[i]`.',
      'Fixed partitions suffer **internal fragmentation** (`blockSize[j] - procSize[i]`), while variable partitions suffer **external fragmentation** (solved by compaction or paging).',
    ],
    conceptSteps: [
      {
        title: '1. Ex. 11a — FIFO Page Replacement & Belady\'s Anomaly',
        analogy:
          'A revolving sushi tray with `F` plates: when a new dish misses, whichever plate has been sitting on the tray the longest gets kicked out — EVEN if somebody just ate from it a second ago!',
        explanation:
          'Check if `page` is already inside `frames[0..F-1]`. On **HIT**, do NOTHING in FIFO (do NOT move its queue position!). On **MISS**, increment `faults`: if an empty slot exists (`< F`), insert there; otherwise overwrite `frames[fifoPtr]` and advance `fifoPtr = (fifoPtr + 1) % F`. Classic exam trap: for `1,2,3,4,1,2,5,1,2,3,4,5`, `F=3` gets **9** faults while `F=4` gets **10** faults (Belady\'s Anomaly!).',
        snippet: `// Ex. 11 FIFO check (hit updates NOTHING; miss advances circular ptr)
if (!hit) {
    faults++;
    if ((int)frames.size() < F) frames.push_back(page);
    else {
        frames[fifoPtr] = page;
        fifoPtr = (fifoPtr + 1) % F;
    }
}`,
        symbolBreakdown: [
          { symbol: 'Hit -> do nothing', meaning: 'FIFO never refreshes timestamp on hit — only initial arrival order matters' },
          { symbol: "Belady's Anomaly", meaning: 'FIFO phenomenon where giving MORE RAM frames causes MORE page faults' },
        ],
        rememberHook:
          'FIFO Hit = Hands Off! Only a MISS advances the circular eviction pointer.',
      },
      {
        title: '2. Ex. 11b — LRU (Least Recently Used) Page Replacement',
        analogy:
          'Unlike FIFO, touching a book on your desk moves it to "just used right now" (`lastUsed[slot] = step`), so the book accumulating the most dust (`min lastUsed`) gets evicted on a full miss.',
        explanation:
          'Keep parallel vectors `frames` and `lastUsed` of max size `F`. Scan at step `t`: if `frames[j] == page`, set `lastUsed[j] = t` (CRITICAL: update on HIT!). On MISS: if `frames.size() < F`, push `page` and `lastUsed = t`; otherwise find slot `victim` minimizing `lastUsed[j]` and replace both `frames[victim]` and `lastUsed[victim] = t`. Stack algorithms like LRU NEVER suffer Belady\'s Anomaly.',
        snippet: `// Ex. 11 LRU: HIT updates lastUsed[j] = step; MISS evicts smallest lastUsed
int victim = 0;
for (int j = 1; j < F; j++) {
    if (lastUsed[j] < lastUsed[victim]) victim = j;
}
frames[victim] = page;
lastUsed[victim] = step;`,
        symbolBreakdown: [
          { symbol: 'lastUsed[j] = step', meaning: 'Refreshed on BOTH hits and initial loads (unlike FIFO!)' },
          { symbol: 'min(lastUsed)', meaning: 'Unique smallest step index -> zero ties possible in LRU!' },
        ],
        rememberHook:
          'FIFO updates timestamp ONLY on load; LRU updates `lastUsed` on BOTH hit and load!',
      },
      {
        title: '3. Ex. 11c — LFU (Least Frequently Used + FIFO Tie-Breaker)',
        analogy:
          'Keep a tally counter (`freq`) sticky-note on each frame in RAM. On a miss, evict the lowest tally — and per SRM manual page 37, if two frames tie on tally, evict whichever entered RAM earlier!',
        explanation:
          'Store `freq[slot]` AND `loadedAt[slot]`. On **HIT** at slot `j`: increment `freq[j]++` (keep `loadedAt[j]` unchanged!). On **MISS** when full: pick `victim` with smaller `freq`, or equal `freq` and smaller `loadedAt[j]`. Set `frames[victim] = page`, **`freq[victim] = 1`**, `loadedAt[victim] = step`. Watch the subtle bug: NEVER add `+1` to an evicted page\'s old count — reset `freq = 1` for the newcomer!',
        snippet: `// Ex. 11 LFU comparison rule (minimum freq, tie-broken by earliest loadedAt)
if (freq[j] < freq[victim] ||
    (freq[j] == freq[victim] && loadedAt[j] < loadedAt[victim])) {
    victim = j;
}
frames[victim] = page;
freq[victim] = 1;       // Fresh counter for newly loaded page!
loadedAt[victim] = step;`,
        symbolBreakdown: [
          { symbol: 'freq[victim] = 1', meaning: 'Newly loaded frame starts cleanly at frequency 1 (does not inherit old count)' },
          { symbol: 'loadedAt[j] < loadedAt[victim]', meaning: 'SRM rule: on frequency tie, evict page that came first (oldest loadedAt)' },
        ],
        rememberHook:
          'LFU on hit: `freq++`! LFU on eviction: lowest `(freq, loadedAt)` -> replace and reset `freq = 1`!',
      },
      {
        title: '4. Ex. 12 — Memory Allocation: First-Fit, Best-Fit & Worst-Fit',
        analogy:
          'Booking meeting rooms (`blocks`) for teams (`processes`): **First-Fit** grabs the first open room down the hall, **Best-Fit** inspects ALL rooms to find the tightest fit (least leftover chairs), and **Worst-Fit** puts the team in the biggest auditorium so leftover space stays usable.',
        explanation:
          'Given `m` memory partitions (`block[0..m-1]`) and `n` processes (`proc[0..n-1]`): each partition holds at most 1 process (`used[j] == true` or `block[j] -= proc[i]` depending on fixed vs variable partitioning — SRM Ex. 12 specifically defines **fixed-sized partitions, each partition contains at most one process**, producing `Internal Fragmentation = block[j] - proc[i]`). Keep a `used[m]` boolean array (`false` initially) so an allocated partition isn\'t reused!',
        snippet: `// Ex. 12 Best-Fit vs First-Fit vs Worst-Fit (Fixed Partitions)
int bestIdx = -1;
for (int j = 0; j < m; j++) {
    if (!used[j] && block[j] >= proc[i]) {
        if (bestIdx == -1 || block[j] < block[bestIdx]) bestIdx = j; // '<' Best, '>' Worst
    }
}
if (bestIdx != -1) used[bestIdx] = true; // Assign process i to partition bestIdx`,
        symbolBreakdown: [
          { symbol: '!used[j] && block[j] >= proc[i]', meaning: 'Fixed-partition eligibility rule from SRM Ex. 12' },
          { symbol: 'Internal Fragmentation', meaning: 'Wasted bytes `block[bestIdx] - proc[i]` locked inside the assigned partition' },
        ],
        rememberHook:
          'First-Fit breaks on FIRST `block >= proc`; Best-Fit picks SMALLEST `block >= proc`; Worst-Fit picks LARGEST `block >= proc`!',
      },
    ],
    memoryHooks: [
      {
        question: 'Which page replacement algorithm can get MORE page faults when you increase frames from 3 to 4?',
        answer: 'FIFO (Belady\'s Anomaly)! LRU and Optimal are stack algorithms so more frames never increase faults.',
      },
      {
        question: 'In SRM Ex. 11 LFU, if two pages in frames both have frequency `1`, which one gets evicted?',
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
    subtitle: '21CSC202J Ex. 13, 14 & 15: Disk arm seek distance, Sequential vs Indexed/Chained blocks & Single vs Two-Level Directories',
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
        analogy:
          'Delivering mail along Street `0..199`: **FCFS** zig-zags wildly from house `98` to `183` to `37` to `122`; **SCAN** sweeps smoothly from `53 -> 199` then reverses down to `14`; **C-SCAN** sweeps `53 -> 199`, dead-heads back to `0`, and sweeps `0 -> 37`.',
        explanation:
          'Split requests around `head` into `left` (`< head`, sorted ascending) and `right` (`>= head`, sorted ascending). **FCFS** sums `abs(cur - r); cur = r`. Moving **UP** in **SCAN**: service `right` up to `right.back()`; if `left` is non-empty, you MUST reach the end wall `diskSize - 1` first (`abs((diskSize - 1) - cur)`), then sweep down to `left.front()`. Moving **UP** in **C-SCAN**: if `left` is non-empty, sweep to `diskSize - 1`, jump to `0` (`+ (diskSize - 1)`), and ascend to `left.back()`!',
        snippet: `// Ex. 13 C++ Seek Telescoping Formula (Moving UP toward diskSize - 1)
// Separate sorted requests: left (< head), right (>= head)
// SCAN (up):
//   if (left.empty()) seek = right.back() - head;
//   else seek = (diskSize - 1 - head) + (diskSize - 1 - left.front());
// C-SCAN (up, including full return jump to cylinder 0):
//   if (left.empty()) seek = right.back() - head;
//   else seek = (diskSize - 1 - head) + (diskSize - 1) + left.back();`,
        symbolBreakdown: [
          { symbol: '(diskSize - 1) - head', meaning: 'Distance from starting head to upper boundary cylinder (e.g. 199)' },
          { symbol: '+ (diskSize - 1)', meaning: 'C-SCAN full return sweep from cylinder `diskSize - 1` down to `0`' },
        ],
        rememberHook:
          'Moving UP: **SCAN** ends at `left.front()`, **C-SCAN** jumps to `0` then climbs to `left.back()`!',
      },
      {
        title: '2. Ex. 14 — Sequential vs Indexed / Chained File Allocation',
        analogy:
          '**Sequential** rents 5 adjacent hotel rooms `[12..16]` for a family; **Indexed/Chained** puts family members in any 5 scattered free rooms and stores the room list on one index card (`r[i][0..4]`) or links room `->` next room.',
        explanation:
          'Use `struct Block { int bno; int flag; int next; };` where `flag == 0` means free. In **Sequential**, before allocating length `len` starting at `start`, inspect `start .. start + len - 1` to confirm `start + len <= diskBlocks` AND every `b[j].flag == 0`! Only then set `flag = 1`. In **Indexed / Chained**, allocate any `len` free blocks (`b[q].flag == 0`), record `indexTable[fileId].push_back(q)` (or chain `b[prev].next = q`) — zero external fragmentation, easy file growth.',
        snippet: `// Ex. 14a Contiguous Sequential Allocation Check in C++
bool fits = (start >= 0 && start + len <= TOTAL_BLOCKS);
for (int j = start; fits && j < start + len; j++) {
    if (disk[j].flag != 0) fits = false;
}
if (fits) {
    for (int j = start; j < start + len; j++) disk[j].flag = 1;
}`,
        symbolBreakdown: [
          { symbol: 'b[j].flag == 0', meaning: 'Marks unallocated free disk block' },
          { symbol: 'r[i][j]', meaning: 'SRM manual Ex. 14b block table storing allocated block IDs for file `i`' },
        ],
        rememberHook:
          'Sequential = fast direct offset `start + k` (`O(1)`), suffers external fragmentation; Indexed = zero external fragmentation, extra index block lookup.',
      },
      {
        title: '3. Ex. 15 — Single-Level vs Two-Level Directory (`struct Dir`)',
        analogy:
          '**Single-Level** dumps everyone\'s `notes.txt` into one shared classroom box (two students CANNOT both name a file `notes.txt`!). **Two-Level** gives each student a labeled locker (**UFD**) registered on a Master Board (**MFD**).',
        explanation:
          'Look at SRM Ex. 15 (pages 42–43): it defines `struct { char dname[10], fname[10][10]; int fcnt; } dir;` for Single-Level and `dir[10]` for Two-Level (replace legacy `void main()` / `getch()` with standard `int main()`, `std::string`, and `std::vector`). Every directory **Create** must reject duplicate filenames inside the SAME UFD, **Delete** removes by shifting/swapping the last name (`fname[--fcnt]`), and **Search** scans `0..fcnt-1`.',
        snippet: `// Ex. 15 Two-Level Directory in modern C++ (MFD holds multiple UFDs)
#include <string>
#include <vector>
struct UserDir {
    std::string dname;          // User name in MFD
    std::vector<std::string> files; // User File Directory (UFD)
};
// Check duplicates ONLY inside matching user's UFD; another user may reuse the filename!`,
        symbolBreakdown: [
          { symbol: 'MFD', meaning: 'Master File Directory indexing each user directory entry' },
          { symbol: 'UFD', meaning: 'User File Directory holding one user personal file list' },
        ],
        rememberHook:
          'Single-Level = 1 shared folder (name clash!). Two-Level = MFD + per-user UFDs (`userA/main.cpp` and `userB/main.cpp` safely coexist!).',
      },
      {
        title: '4. Legacy Turbo-C/Linux Lab Traps in Ex. 14 & 15',
        analogy:
          'Reading the printed manual shows pre-standard habits (`void main()`, `getch()`, `random(100)`) that modern `g++` / `clang++` rejects immediately.',
        explanation:
          'When coding Ex. 14 & 15 in Ubuntu `g++` or this studio: replace `void main()` with `int main()` returning `0`; replace non-standard `random(100)` (`<stdlib.h>` Turbo-C macro) with `rand() % 100` from `<cstdlib>`; remove `<conio.h>` / `getch()`; and guard array bounds (`< TOTAL_BLOCKS`, `< 10`) so random probes never overflow disk arrays.',
        snippet: `// Modern C++ replacements for SRM Manual pages 40-43:
// void main()   -->  int main() { ... return 0; }
// random(100)   -->  rand() % 100  (from <cstdlib>)
// getch();      -->  (omit on Linux/WASM; console already stays visible)`,
        symbolBreakdown: [
          { symbol: 'int main()', meaning: 'Mandatory ISO C++ signature (void main is ill-formed in clang++/g++)' },
        ],
        rememberHook:
          'Always change `void main()` -> `int main()` and `random(100)` -> `rand() % 100` before compiling manual snippets with `g++`!',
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
