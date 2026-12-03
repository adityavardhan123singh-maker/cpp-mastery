import type { LessonData } from '../../types/curriculum';

export const DAA_TRACK6_LESSONS: LessonData[] = [
  {
    id: 'ch-20',
    chapterNumber: 20,
    trackId: 6,
    title: 'Recurrences, Master Theorem & Divide & Conquer',
    subtitle: 'Algorithm Specs, Loop Rules, Master Method, Merge/QuickSort, Strassen, MaxMin, Closest Pair & Convex Hull',
    mentalModel:
      'Think of Divide & Conquer like running a tournament bracket: split the problem into smaller equal brackets, solve each sub-bracket independently, and fuse their winners at the merge table — while Master Theorem predicts total cost just by comparing split fan-out vs merge work.',
    keyTakeaways: [
      'Algorithms require 6 traits: Input (>=0), Output (>=1), Unambiguous, Finiteness, Feasibility, and Language-Independence.',
      'Master Theorem solves T(n) = aT(n/b) + f(n) (a >= 1, b > 1) by comparing f(n) against watershed n^(log_b a): Case 1 leaves dominate -> Theta(n^log_b a), Case 2 tie -> Theta(n^log_b a * log^(k+1) n), Case 3 root dominates -> Theta(f(n)).',
      'Merge Sort achieves guaranteed Theta(n log n) in best/avg/worst cases (O(n) temp space); QuickSort runs Theta(n log n) best/avg in-place, but Theta(n^2) worst-case on sorted input without randomized pivot.',
      'Strassen trims 2x2 block matrix multiplications from 8 down to 7 (T(n) = 7T(n/2) + Theta(n^2) -> Theta(n^2.8074)); D&C MaxMin cuts comparisons to (3n/2) - 2.',
      'Closest Pair runs in O(n log n) by checking at most 7 neighbors inside a y-sorted middle 2d strip; Convex Hull runs in O(n log n) via Graham Scan or D&C upper/lower bridge merge (Jarvis March O(nh)).',
    ],
    conceptSteps: [
      {
        title: '1. Loop Counting Rules, Recurrences & Master Theorem',
        analogy:
          'Imagine hiring `a` managers who each shrink work by factor `b` every level: Master Theorem simply asks who works harder — the leaf workers at the bottom (`n^(log_b a)`), the merge boss at the top (`f(n)`), or both tied evenly!',
        explanation:
          'To analyze iterative code: (1) Loop runs `size * body`, (2) Nested loops multiply sizes, (3) Consecutive blocks take `max`, (4) `if/else` takes `max(if, else)`. For recursive code `T(n) = aT(n/b) + f(n)` (or unbalanced trees like `T(n/3) + T(2n/3) + cn -> O(n log n)`): Substitution guesses and proves via induction; Recursion Tree sums per-level geometric series; Master Theorem classifies into 3 cases instantly. Beware: Master Theorem fails when `f(n)` is not polynomially smaller/larger or on non-geometric splits like `2T(n-1)+1 = O(2^n)`.',
        snippet: `// Master Theorem Quick Reference: let crit = log_b(a)
// 1. T(n) = 7T(n/2) + n^2  -> n^log_2(7) = n^2.81 > n^2 -> Case 1: Theta(n^2.81)
// 2. T(n) = 4T(n/2) + n^2  -> n^log_2(4) = n^2 == n^2   -> Case 2: Theta(n^2 log n)
// 3. T(n) = 3T(n/2) + n^2  -> n^log_2(3) = n^1.58 < n^2 -> Case 3: Theta(n^2)
// 4. T(n) = 2T(n/2) + nlogn -> f(n) = n^1 * log^1 n     -> Case 2: Theta(n log^2 n)`,
        symbolBreakdown: [
          { symbol: 'a >= 1, b > 1', meaning: 'Number of recursive subcalls (a) and input shrink divisor per call (b)' },
          { symbol: 'n^(log_b a)', meaning: 'Critical watershed exponent representing total work across recursion leaves' },
          { symbol: 'f(n) * log n', meaning: 'Case 2 tie adds a log n factor (and generalizes to log^(k+1) n when f has log^k n)' },
        ],
        rememberHook:
          'Compare f(n) vs n^(log_b a): Leaves win -> Case 1; Exact Tie -> multiply by log n (Case 2); Root f(n) wins -> Case 3!',
      },
      {
        title: '2. Merge Sort, Quick Sort & D&C MaxMin',
        analogy:
          'Merge Sort splits blindly at mid and does its heavy sorting while zipping halves together; QuickSort does its heavy lifting UP FRONT around a pivot so subarrays need zero merge step.',
        explanation:
          'Merge Sort guarantees Theta(n log n) even on reverse-sorted arrays because splits are always 50-50 (`L[n1+1]`, `R[n2+1]` with sentinel or bounds check). QuickSort picks pivot `A[p]` and moves `leftmark`/`rightmark` inward to swap out-of-place items; balanced splits yield `2T(n/2) + O(n) = Theta(n log n)`, while already-sorted arrays without randomization split `(0, n-1)` giving `Theta(n^2)`. Similarly, D&C `MaxMin(i, j)` solves pairs (`size <= 2`) in 1 comparison and combines halves in 2 comparisons: `C(n) = 2C(n/2) + 2` saves 25% over naive `2(n-1)`, yielding `(3n/2) - 2` exact comparisons.',
        snippet: `void mergeHalves(int a[], int l, int m, int r) {
    int n1 = m - l + 1, n2 = r - m;
    int* L = new int[n1];
    int* R = new int[n2];
    for (int i = 0; i < n1; i++) L[i] = a[l + i];
    for (int j = 0; j < n2; j++) R[j] = a[m + 1 + j];
    int i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
        a[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    }
    while (i < n1) a[k++] = L[i++];
    while (j < n2) a[k++] = R[j++];
    delete[] L;
    delete[] R;
}`,
        symbolBreakdown: [
          { symbol: 'L[i] <= R[j]', meaning: 'Using <= preserves stability (equal keys keep original left-before-right order)' },
          { symbol: '(3n/2) - 2', meaning: 'Exact worst-case comparisons for D&C MaxMin (vs 2n - 2 straightforward)' },
        ],
        rememberHook:
          'Merge Sort = Stable & guaranteed O(n log n) with O(n) heap buffer; QuickSort = In-place O(1) extra space (plus O(log n) call stack) but O(n^2) worst case.',
      },
      {
        title: '3. Strassen Matrix Multiplication (7 Multiplications)',
        analogy:
          'Multiplying two 2x2 sub-blocks normally calls for 8 recursive matrix multiplications (`ae+bg, af+bh, ce+dg, cf+dh`). Volker Strassen found 7 clever add-then-multiply combinations (`P1..P7`) that trade cheap O(n^2) additions for 1 fewer expensive recursion.',
        explanation:
          'Naive triple-loop and naive 8-call D&C (`T(N) = 8T(N/2) + O(N^2)`) both run in `O(N^3)` because `n^(log_2 8) = n^3`. By forming `P1 = a(f-h)`, `P2 = (a+b)h`, `P3 = (c+d)e`, `P4 = d(g-e)`, `P5 = (a+d)(e+h)`, `P6 = (b-d)(g+h)`, and `P7 = (a-c)(e+f)`, Strassen lowers `T(N) = 7T(N/2) + Theta(N^2) = Theta(N^2.8074)`. On exams also list why Strassen is avoided for small/practical matrices: high constant factors, extra recursion memory, sparse matrix algorithms beat it, and subtraction adds floating-point rounding error.',
        snippet: `// Strassen 2x2 block recombination from 7 sub-products P1..P7:
// C11 = P5 + P4 - P2 + P6   |   C12 = P1 + P2
// C21 = P3 + P4             |   C22 = P1 + P5 - P3 - P7
// Complexity: T(N) = 7T(N/2) + O(N^2) => O(N^log2(7)) = O(N^2.8074)`,
        symbolBreakdown: [
          { symbol: '7T(N/2)', meaning: 'Reducing branching factor 8 -> 7 shrinks exponent from log2(8)=3 to log2(7)=2.8074' },
          { symbol: 'C11..C22', meaning: 'Reconstructs all 4 quadrants purely by adding/subtracting the 7 products P1..P7' },
        ],
        rememberHook:
          'Naive = 8 calls -> N^(log2 8) = N^3. Strassen = 7 calls -> N^(log2 7) = N^2.8074!',
      },
      {
        title: '4. Closest Pair of Points & Convex Hull (Graham / Jarvis / D&C)',
        analogy:
          'Shrink-wrapping nails on a wooden board snaps only the outer rim nails (Convex Hull); air-traffic radar splits airspace down the middle and only cross-checks planes hovering inside a narrow center corridor of width 2d (Closest Pair).',
        explanation:
          'For **Closest Pair**, sort by `x`, divide at `P[n/2]`, get `d = min(dl, dr)`, collect points with `|x - x_mid| < d` into `strip[]`, sort `strip[]` by `y`: geometrically at most **7 points ahead** in `y` can lie closer than `d` (giving O(n) strip scan -> `O(n log n)` total with pre-sorted y, or `O(n log^2 n)` if sorting inside). For **Convex Hull**: **Graham Scan** sorts points radially around leftmost `x0` and uses a stack checking left-turns (cross product > 0) in `O(n log n)`; **Jarvis March** (Gift Wrapping) sweeps counter-clockwise around the outside in `O(nh)` (`h` = hull vertices); **Divide & Conquer Hull** merges non-overlapping left/right circular doubly linked hulls via **upper & lower bridges** in `O(n log n)`.',
        snippet: `// Cross product orientation check (p -> q -> r) for Graham Scan:
// > 0 : Counter-Clockwise (Left turn - KEEP on hull stack)
// <= 0: Clockwise / Collinear (Right turn - POP previous point)
long long cross(long long px, long long py, long long qx, long long qy, long long rx, long long ry) {
    return (qx - px) * (ry - py) - (qy - py) * (rx - px);
}`,
        symbolBreakdown: [
          { symbol: 'At most 7 points', meaning: 'Max points inside a d x 2d rectangle separated by at least d in each half-plane' },
          { symbol: 'O(nh)', meaning: 'Jarvis March wrapping runtime: fast when hull h is tiny, O(n^2) on a circle (h = n)' },
          { symbol: 'Upper & Lower Bridges', meaning: 'Tangent lines stitching left & right hulls in D&C Convex Hull' },
        ],
        rememberHook:
          'Closest Pair strip = Check at most 7 y-neighbors! Hull Trio = Graham (O(n log n) stack), Jarvis (O(nh) wrap), D&C (upper/lower bridge).',
      },
    ],
    memoryHooks: [
      {
        question: 'Solve T(n) = 4T(n/2) + n^2 using Master Theorem.',
        answer: 'n^(log_2 4) = n^2 matches f(n) = n^2 -> Case 2 gives Theta(n^2 log n)!',
      },
      {
        question: 'Why does the Closest Pair y-sorted strip loop NOT take O(n^2) time?',
        answer: 'Each point only checks neighbors whose y-gap is < d, which geometry limits to at most 7 subsequent points -> O(n)!',
      },
      {
        question: 'When is Jarvis March faster or slower than Graham Scan for Convex Hull?',
        answer: 'Jarvis is O(nh): faster when h is small (e.g. h = 3 -> O(n)), slower than Graham O(n log n) when h = Theta(n) on a circle (O(n^2)).',
      },
    ],
    predictBeforeRun: {
      prompt: 'Apply Master Theorem to Strassen vs Standard D&C Matrix Multiplication: `T(n) = 7T(n/2) + n^2` vs `T(n) = 8T(n/2) + n^2`. Which Case applies and what is Strassen\'s complexity?',
      brokenCode: `// Tempting guess: "f(n) = n^2 is huge, so Case 3 makes it Theta(n^2)!"`,
      fixedCode: `// Compute watershed: n^(log_2 7) = n^2.8074. Since n^2 = O(n^(2.8074 - eps)), leaves dominate!`,
      options: [
        'Case 3 -> Theta(n^2)',
        'Case 2 -> Theta(n^2 log n)',
        'Case 1 -> Theta(n^(log_2 7)) ~ Theta(n^2.8074)',
        'Master Theorem does not apply',
      ],
      correctIndex: 2,
      explanation:
        'Because `a = 7, b = 2`, the leaf term `n^(log_2 7) = n^2.8074` grows polynomially faster than `f(n) = n^2`. Thus Case 1 dominates, yielding `Theta(n^2.8074)`.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 1,
        caption: 'Merge Sort splits `[54, 26, 93, 17]` recursively down to 1-element sorted leaves `[54] [26] [93] [17]`',
        codeExcerpt: 'mergeSort(a, 0, 1); mergeSort(a, 2, 3);',
        cells: [
          { id: 'c0', name: 'L_half', type: 'subarray', value: '[54, 26]', address: '0x7000', region: 'stack', note: 'Splits to [54] and [26]' },
          { id: 'c1', name: 'R_half', type: 'subarray', value: '[93, 17]', address: '0x7010', region: 'stack', note: 'Splits to [93] and [17]' },
        ],
      },
      {
        step: 2,
        line: 2,
        caption: 'Unwinding merges sorted runs `[26, 54]` + `[17, 93]` into `[17, 26, 54, 93]` using temporary L[] and R[] buffers',
        codeExcerpt: 'mergeHalves(a, 0, 1, 3);',
        cells: [
          { id: 'L', name: 'temp L[]', type: 'int[2]', value: '[26, 54]', address: '0x8000', region: 'heap', note: 'Freed via delete[]' },
          { id: 'R', name: 'temp R[]', type: 'int[2]', value: '[17, 93]', address: '0x8010', region: 'heap', note: 'Freed via delete[]' },
          { id: 'A', name: 'a[0..3]', type: 'int[4]', value: '[17, 26, 54, 93]', address: '0x7000', region: 'stack' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the D&C `maxMin(a, l, r)` steps when `r - l > 1` (after base cases size 1 and size 2):',
      lines: [
        'int mid = l + (r - l) / 2;',
        'Pair leftRes = maxMin(a, l, mid);',
        'Pair rightRes = maxMin(a, mid + 1, r);',
        'res.mx = (leftRes.mx > rightRes.mx) ? leftRes.mx : rightRes.mx;',
        'res.mn = (leftRes.mn < rightRes.mn) ? leftRes.mn : rightRes.mn;',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Compute mid first, conquer left [l..mid] and right [mid+1..r], then combine max and min with 2 comparisons.',
    },
    challenge: {
      title: 'Divide & Conquer Lab: Merge Sort + D&C MaxMin',
      prompt:
        'Read `n` (`n >= 1`) followed by `n` integers. Use **Divide and Conquer Merge Sort** to sort the array ascending AND compute `Min` and `Max` via a **recursive D&C `findMaxMin(a, l, r)`** function (`size 1`, `size 2` base cases, split at `mid` otherwise). Print:\nLine 1: `Sorted:` followed by space-separated sorted values,\nLine 2: `Min: <min> Max: <max>`. Free any heap arrays allocated during Merge Sort.',
      starterFiles: {
        'main.cpp': `#include <iostream>
#include <vector>
using namespace std;

struct MinMax {
    int mn;
    int mx;
};

MinMax findMaxMin(const vector<int>& a, int l, int r) {
    // TODO: Base cases (l == r) and (l + 1 == r), else recurse & combine
    MinMax res = {a[l], a[l]};
    return res;
}

void mergeSort(vector<int>& a, int l, int r) {
    // TODO: Divide at mid, recurse, allocate temp L/R or merge cleanly
}

int main() {
    int n;
    if (!(cin >> n) || n <= 0) return 0;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    MinMax mm = findMaxMin(a, 0, n - 1);
    mergeSort(a, 0, n - 1);

    cout << "Sorted:";
    for (int i = 0; i < n; i++) cout << " " << a[i];
    cout << endl;
    cout << "Min: " << mm.mn << " Max: " << mm.mx << endl;
    return 0;
}
`,
      },
      solutionCode: `#include <iostream>
#include <vector>
using namespace std;

struct MinMax {
    int mn;
    int mx;
};

MinMax findMaxMin(const vector<int>& a, int l, int r) {
    MinMax res;
    if (l == r) {
        res.mn = a[l];
        res.mx = a[l];
        return res;
    }
    if (l + 1 == r) {
        if (a[l] < a[r]) {
            res.mn = a[l];
            res.mx = a[r];
        } else {
            res.mn = a[r];
            res.mx = a[l];
        }
        return res;
    }
    int mid = l + (r - l) / 2;
    MinMax left = findMaxMin(a, l, mid);
    MinMax right = findMaxMin(a, mid + 1, r);
    res.mn = (left.mn < right.mn) ? left.mn : right.mn;
    res.mx = (left.mx > right.mx) ? left.mx : right.mx;
    return res;
}

void mergeHalves(vector<int>& a, int l, int m, int r) {
    int n1 = m - l + 1;
    int n2 = r - m;
    int* L = new int[n1];
    int* R = new int[n2];
    for (int i = 0; i < n1; i++) L[i] = a[l + i];
    for (int j = 0; j < n2; j++) R[j] = a[m + 1 + j];

    int i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) a[k++] = L[i++];
        else a[k++] = R[j++];
    }
    while (i < n1) a[k++] = L[i++];
    while (j < n2) a[k++] = R[j++];

    delete[] L;
    delete[] R;
}

void mergeSort(vector<int>& a, int l, int r) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeSort(a, l, mid);
    mergeSort(a, mid + 1, r);
    mergeHalves(a, l, mid, r);
}

int main() {
    int n;
    if (!(cin >> n) || n <= 0) return 0;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    MinMax mm = findMaxMin(a, 0, n - 1);
    mergeSort(a, 0, n - 1);

    cout << "Sorted:";
    for (int i = 0; i < n; i++) cout << " " << a[i];
    cout << endl;
    cout << "Min: " << mm.mn << " Max: " << mm.mx << endl;
    return 0;
}
`,
      testCases: [
        {
          id: 'tc-20-1',
          tier: 'basic',
          label: '9-element unsorted D&C slide array',
          stdin: '9\n54 26 93 17 77 31 44 55 20\n',
          expectedStdout: 'Sorted: 17 20 26 31 44 54 55 77 93\nMin: 17 Max: 93',
        },
        {
          id: 'tc-20-2',
          tier: 'edge',
          label: 'Single element array',
          stdin: '1\n-42\n',
          expectedStdout: 'Sorted: -42\nMin: -42 Max: -42',
        },
        {
          id: 'tc-20-3',
          tier: 'stress',
          label: 'Negative duplicates & reverse order',
          stdin: '6\n10 -5 10 0 -99 3\n',
          expectedStdout: 'Sorted: -99 -5 0 3 10 10\nMin: -99 Max: 10',
        },
      ],
      localSanitizerCommand: 'g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app',
      bugTag: 'signed-overflow',
    },
    auditAi: {
      title: 'Audit AI Code: Binary Search & Merge Base-Case Trap',
      context: 'The AI wrote Merge Sort, but when `l == r` (single-element subarray) it recurses infinitely and blows the stack!',
      lines: [
        'void mergeSort(int a[], int l, int r) {',
        '    if (l <= r) {',
        '        int mid = l + (r - l) / 2;',
        '        mergeSort(a, l, mid);',
        '        mergeSort(a, mid + 1, r);',
        '        mergeHalves(a, l, mid, r);',
        '    }',
        '}',
      ],
      acceptedLines: [1],
      explanation:
        'Line 2 uses `l <= r` instead of `l < r`! When `l == r` (1 element), `mid = l` and `mergeSort(a, l, mid)` calls `mergeSort(a, l, l)` forever -> Stack Overflow.',
      fixSnippet: 'if (l < r) {',
      bugTag: 'signed-overflow',
    },
    feynman: {
      question:
        'How does Master Theorem tell whether the leaves or the merge step dominate, and why does Strassen reduce matrix multiplication from O(N^3) to O(N^2.8074)?',
      rubricKeywords: ['log_b', 'leaves', 'Strassen', '7', '8', 'Master'],
      sampleChecklist: [
        'Master Theorem compares f(n) against leaf work n^(log_b a): smaller -> Case 1 leaves win, equal -> Case 2 multiply by log n, larger -> Case 3 f(n) wins.',
        'Standard D&C matrix multiplication makes 8 recursive calls on N/2 blocks (log2 8 = 3 -> N^3), while Strassen uses algebra to compute only 7 recursive products P1..P7 (log2 7 = 2.8074).',
      ],
    },
    drawers: {
      oaPatterns: [
        'Inversion Count in an array piggybacks directly on Merge Sort: whenever R[j] < L[i], add (n1 - i) inversions in O(n log n)!',
        'QuickSelect finds the K-th smallest element in O(n) average time by recursing into ONLY ONE side of Partition.',
      ],
      underTheHood: [
        'CPUs switch from Strassen/Merge recursion to naive loop-tiled base cases around N <= 32..64 because L1 cache hits make small O(N^3)/O(N^2) loops faster than recursive function calls.',
      ],
    },
  },
  {
    id: 'ch-21',
    chapterNumber: 21,
    trackId: 6,
    title: 'Greedy Algorithms: Knapsack, Huffman & MST',
    subtitle: 'Greedy-Choice Property, Fractional Knapsack, Prefix-Free Huffman Codes, Prim vs Kruskal',
    mentalModel:
      'Greedy is a one-way express train: at every station pick the best-looking deal right now, lock it in forever (never backtrack), and keep rolling — guaranteed optimal ONLY when both Greedy-Choice and Optimal Substructure hold.',
    keyTakeaways: [
      'Two requirements for a Greedy proof: (1) Greedy-Choice Property (local optimum extends to global optimum) and (2) Optimal Substructure; decisions are Feasible, Locally Optimal, and Unalterable.',
      'Fractional Knapsack allows taking slices 0 <= x_i <= 1: sorting by Value/Weight ratio (p_i / w_i) descending gives the exact optimal profit in O(n log n). (Warning: Greedy FAILS for 0/1 Knapsack!)',
      'Huffman Coding builds an optimal Prefix-Free binary code tree bottom-up using a Min-Heap: repeatedly extract the 2 lowest-frequency nodes and merge them (n - 1 merges) in O(n log n).',
      'Minimum Spanning Tree (MST) connects V vertices with V - 1 edges at minimal weight: Prim grows 1 connected tree outward (best on dense graphs), Kruskal sorts all E edges and uses Union-Find cycle checks (best on sparse graphs).',
    ],
    conceptSteps: [
      {
        title: '1. Greedy Components & Fractional vs 0/1 Knapsack Trap',
        analogy:
          'Gold dust can be poured out by the gram (Fractional Knapsack -> always scoop highest price-per-gram first!), whereas sealed laptops cannot be sawed in half (0/1 Knapsack -> Greedy leaves wasted gap space!).',
        explanation:
          'Every Greedy algorithm uses 5 components: Candidate set, Selection function, Feasibility check, Objective function, and Solution check. In **Fractional Knapsack**, compute `ratio[i] = profit[i] / weight[i]`, sort items descending in `O(n log n)`, then take full items while `weight + w[i] <= cap` and fill any leftover capacity with fraction `(cap - weight) / w[i]`. Total cost is `O(n log n)`. NEVER apply Greedy to **0/1 Knapsack** (where items cannot split) — you need Dynamic Programming or Branch & Bound there!',
        snippet: `// Sort items descending by value/weight ratio without floating-point rounding bugs:
// (itemA.value / itemA.weight) > (itemB.value / itemB.weight)
// Cross-multiply cleanly: (long long)a.v * b.w > (long long)b.v * a.w`,
        symbolBreakdown: [
          { symbol: '0 <= x_i <= 1', meaning: 'Fraction taken of item i in Fractional Knapsack (0/1 restricts x_i in {0, 1})' },
          { symbol: 'a.v * b.w > b.v * a.w', meaning: 'Exact integer comparison of value-to-weight ratios' },
        ],
        rememberHook:
          'Dust/Sugar/Oil = Fractional = Greedy ratio sort O(n log n). Bricks/Laptops = 0/1 = NOT Greedy (needs DP)!',
      },
      {
        title: '2. Huffman Coding & Prefix-Free Compression Trees',
        analogy:
          'In Morse code or English, `E` appears everywhere so give `E` a 1-2 bit shortcut (`0`), while rare `Z` gets a long `1100` code — AND put every letter strictly at a tree LEAF so no codeword starts another!',
        explanation:
          'Fixed-length ASCII burns `ceil(log2 k)` bits per character even on skewed texts. **Prefix codes** ensure no codeword is a prefix of another, enabling unambiguous left-to-right decoding (`0` = left edge, `1` = right edge). **Huffman(C)** inserts all `n` characters into a Min-Priority Queue `Q`, loops `n - 1` times extracting the 2 minimum frequencies `x, y`, creates internal parent `z` with `f[z] = f[x] + f[y]`, and re-inserts `z`. Time complexity: `O(n log n)`. Tree cost is `B(T) = sum(f(c) * depth(c))`.',
        snippet: `// Huffman Cost Check (Slide Example: a:45, b:13, c:12, d:16, e:9, f:5)
// Fixed 3-bit cost = 100k * 3 = 300,000 bits
// Huffman lengths: a=1(0), c=3(100), b=3(101), d=3(111), f=4(1100), e=4(1101)
// Huffman bits = (45*1 + 13*3 + 12*3 + 16*3 + 9*4 + 5*4) * 1000 = 224,000 bits (~25% saved!)`,
        symbolBreakdown: [
          { symbol: 'n - 1 merges', meaning: 'Combining 2 subtrees reduces queue count by 1 each step until 1 root remains' },
          { symbol: 'Prefix-Free', meaning: 'All characters sit ONLY at leaves, never internal ancestors' },
        ],
        rememberHook:
          'Frequent chars = Shallow leaves (short bits). Rare chars = Deep leaves (long bits). Always extract 2 mins from Min-Heap!',
      },
      {
        title: '3. Minimum Spanning Trees: Prim vs Kruskal (Union-Find)',
        analogy:
          'Prim builds ONE connected spiderweb outward from a chosen vertex; Kruskal collects a forest of cheap disconnected twigs anywhere on the map and only skips twigs whose endpoints already touch via Union-Find.',
        explanation:
          'Both algorithms greedily produce an MST of `|V| - 1` edges with equal minimum total weight (edge order or ties may differ). **Prim Algorithm** grows a single tree `V_T` starting at any root and picks the minimum edge `(v*, u*)` leaving `V_T` (`O(E log V)` with min-heap — best for dense graphs `E ~ V^2`). **Kruskal Algorithm** removes loops/parallel edges (keeping cheapest), sorts edges non-decreasing (`O(E log E)`), and adds `(u, v)` iff `FIND-SET(u) != FIND-SET(v)` (`UNION(u, v)`) — best for sparse graphs `E ~ V`.',
        snippet: `int findRoot(int parent[], int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]]; // path compression halving
        x = parent[x];
    }
    return x;
}
// Kruskal loop stops early as soon as edgesUsed == V - 1`,
        symbolBreakdown: [
          { symbol: 'FIND-SET(u) != FIND-SET(v)', meaning: 'Prevents adding any edge that closes a cycle inside the growing MST forest' },
          { symbol: 'Prim (Dense) vs Kruskal (Sparse)', meaning: 'Prim keeps 1 connected tree; Kruskal maintains disjoint forest components' },
        ],
        rememberHook:
          'Kruskal = Sort Edges + Union-Find (Sparse). Prim = Grow 1 Vertex Set via Min-Heap (Dense). Both finish at V - 1 edges!',
      },
    ],
    memoryHooks: [
      {
        question: 'Why does Fractional Knapsack fail on 0/1 Knapsack if items cannot be split?',
        answer: 'A greedy high-ratio item may leave an awkward leftover gap that cannot take another whole item, whereas two slightly lower-ratio items could pack the capacity completely!',
      },
      {
        question: 'How many total Extract-Min calls happen in Huffman Coding for n unique characters?',
        answer: 'n - 1 iterations x 2 extracts per iteration = 2(n - 1) Extract-Min operations -> O(n log n).',
      },
      {
        question: 'What distinguishes a Prefix Code from a non-prefix variable code like {0, 1, 10, 11}?',
        answer: 'In {0, 1, 10, 11}, codeword "1" is a prefix of "10" and "11", making decoding ambiguous!',
      },
    ],
    predictBeforeRun: {
      prompt: 'Given capacity `W = 20` and 3 items `(w=18, p=25)`, `(w=15, p=24)`, `(w=10, p=15)`: which item does Fractional Knapsack pick FIRST and what is the maximum profit?',
      brokenCode: `// Wrong naive greed: pick largest raw profit P1=25 (weight 18), leaving 2/15 of P2: 25 + 3.2 = 28.2`,
      fixedCode: `// Sort by p/w ratio descending: item2 (1.6) > item3 (1.5) > item1 (1.39)!`,
      options: [
        'Item 1 first -> 28.20',
        'Item 2 first (ratio 1.60), then 5/10 of Item 3 (ratio 1.50) -> 31.50',
        'Item 3 first -> 27.00',
        'Item 1 + Item 3 -> 40.00',
      ],
      correctIndex: 1,
      explanation:
        'Ratios are Item 1: `25/18 = 1.39`, Item 2: `24/15 = 1.60`, Item 3: `15/10 = 1.50`. Greedy picks full Item 2 (`w=15, p=24`), leaving `5` units from Item 3 (`5/10 * 15 = 7.5`), giving `31.50`!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 1,
        caption: 'Huffman Queue Q = [f:5, e:9, c:12, b:13, d:16, a:45] -> merge 2 smallest: f:5 + e:9 = z14',
        codeExcerpt: 'z = node(left=f:5, right=e:9, freq=14); Insert(Q, z);',
        cells: [
          { id: 'q0', name: 'z14', type: 'HuffNode', value: 'freq=14 (f+e)', address: '0x2100', region: 'heap', note: 'Merged f(0) + e(1)' },
          { id: 'q1', name: 'c, b, d, a', type: 'MinHeap', value: '12, 13, 16, 45', address: '0x2120', region: 'heap' },
        ],
      },
      {
        step: 2,
        line: 2,
        caption: 'After merging c+b=25, z14+d=30, z25+z30=55, root z100 links a:45 on bit `0` and rest on bit `1`',
        codeExcerpt: 'root = node(left=a:45, right=z55, freq=100);',
        cells: [
          { id: 'rt', name: 'root(100)', type: 'HuffNode', value: 'a=0 (depth 1), e=1101 (depth 4)', address: '0x2180', region: 'heap', note: 'Total bits: 224,000' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines for Greedy Fractional Knapsack after items are already sorted descending by value/weight ratio:',
      lines: [
        'double totalProfit = 0.0; int rem = cap;',
        'for (int i = 0; i < n && rem > 0; i++) {',
        '    if (items[i].w <= rem) { rem -= items[i].w; totalProfit += items[i].v; }',
        '    else { totalProfit += items[i].v * ((double)rem / items[i].w); rem = 0; }',
        '}',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Initialize totalProfit and rem, loop while items and capacity remain, take full items when w <= rem or take exact fractional slice otherwise.',
    },
    challenge: {
      title: 'Greedy Lab: Fractional Knapsack & Ratio Sorter',
      prompt:
        'Read `n` (`n >= 1`) and knapsack capacity `W` (`W >= 0`), followed by `n` pairs `w_i v_i` (positive integer weight & profit). Solve **Fractional Knapsack** greedily by sorting items descending by `v_i / w_i` ratio (using exact integer cross-multiplication `(long long)a.v * b.w > (long long)b.v * a.w`). Print `MaxProfit: X.XX` formatted to exactly **2 decimal places** using `<iomanip>` (`fixed << setprecision(2)`).',
      starterFiles: {
        'main.cpp': `#include <iostream>
#include <vector>
#include <algorithm>
#include <iomanip>
using namespace std;

struct Item {
    int w;
    int v;
};

int main() {
    int n, W;
    if (!(cin >> n >> W)) return 0;
    vector<Item> items(n);
    for (int i = 0; i < n; i++) cin >> items[i].w >> items[i].v;

    // TODO: Sort descending by v/w ratio, accumulate profit greedily,
    // and print: MaxProfit: X.XX
    return 0;
}
`,
      },
      solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
#include <iomanip>
using namespace std;

struct Item {
    int w;
    int v;
};

bool cmpRatio(const Item& a, const Item& b) {
    return (long long)a.v * b.w > (long long)b.v * a.w;
}

int main() {
    int n, W;
    if (!(cin >> n >> W)) return 0;
    vector<Item> items(n);
    for (int i = 0; i < n; i++) cin >> items[i].w >> items[i].v;

    sort(items.begin(), items.end(), cmpRatio);

    double profit = 0.0;
    int rem = W;
    for (int i = 0; i < n && rem > 0; i++) {
        if (items[i].w <= rem) {
            profit += items[i].v;
            rem -= items[i].w;
        } else {
            profit += (double)items[i].v * rem / items[i].w;
            rem = 0;
        }
    }

    cout << "MaxProfit: " << fixed << setprecision(2) << profit << endl;
    return 0;
}
`,
      testCases: [
        {
          id: 'tc-21-1',
          tier: 'basic',
          label: 'DAA Unit 3 slide example (W=20, 3 items -> 31.50)',
          stdin: '3 20\n18 25\n15 24\n10 15\n',
          expectedStdout: 'MaxProfit: 31.50',
        },
        {
          id: 'tc-21-2',
          tier: 'edge',
          label: 'Zero knapsack capacity W=0',
          stdin: '2 0\n5 50\n10 100\n',
          expectedStdout: 'MaxProfit: 0.00',
        },
        {
          id: 'tc-21-3',
          tier: 'stress',
          label: '5 items C=100 slide problem (164.00)',
          stdin: '5 100\n10 20\n20 30\n30 66\n40 40\n50 60\n',
          expectedStdout: 'MaxProfit: 164.00',
        },
      ],
      localSanitizerCommand: 'g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app',
      bugTag: 'signed-overflow',
    },
    auditAi: {
      title: 'Audit AI Code: Integer Division Ratio Truncation Bug',
      context: 'The comparator tries to sort Fractional Knapsack items by profit/weight ratio, but drops fractions and sorts wrong!',
      lines: [
        'bool cmp(const Item& a, const Item& b) {',
        '    int r1 = a.v / a.w;',
        '    int r2 = b.v / b.w;',
        '    return r1 > r2;',
        '}',
      ],
      acceptedLines: [1, 2],
      explanation:
        'Lines 2-3 use `int` division `a.v / a.w`! Both `25 / 18` (`1.388`) and `24 / 15` (`1.60`) and `15 / 10` (`1.50`) truncate to `1`, destroying ratio order! Use `(long long)a.v * b.w > (long long)b.v * a.w` (or `double`).',
      fixSnippet: 'return (long long)a.v * b.w > (long long)b.v * a.w;',
      bugTag: 'signed-overflow',
    },
    feynman: {
      question:
        'Explain when Greedy works vs fails (using Fractional vs 0/1 Knapsack), and how Huffman builds a prefix-free compression tree.',
      rubricKeywords: ['Fractional', '0/1', 'ratio', 'prefix', 'Min-Heap', 'O(n log n)'],
      sampleChecklist: [
        'Fractional Knapsack has Greedy Choice + Optimal Substructure so sorting by value/weight guarantees optimal profit in O(n log n), whereas 0/1 Knapsack cannot split items so greedy ratio fails.',
        'Huffman inserts frequencies into a Min-Priority Queue, merges the 2 smallest nodes (n - 1) times assigning 0 left / 1 right, guaranteeing all characters sit at leaves (prefix-free).',
      ],
    },
    drawers: {
      oaPatterns: [
        'Activity Selection / Meeting Rooms sorts intervals by EARLIEST finish time (or sweeps start/end events) in O(n log n).',
        'Job Sequencing with Deadlines sorts by profit descending and assigns each job to the latest free slot <= deadline.',
      ],
      underTheHood: [
        'DEFLATE (used inside PNG, ZIP, HTTP gzip) pairs LZ77 back-references with canonical Huffman coding tables.',
      ],
    },
  },
  {
    id: 'ch-22',
    chapterNumber: 22,
    trackId: 6,
    title: 'Dynamic Programming: 0/1 Knapsack, LCS, MCM, OBST & Floyd-Warshall',
    subtitle: 'Optimal Substructure, Overlapping Subproblems, Tabulation, Tracebacks & All-Pairs Shortest Path',
    mentalModel:
      'If Recursion forgets what it already computed (recomputing Fibonacci(5) a thousand times), Dynamic Programming keeps a scratchpad table: solve tiny subproblems once bottom-up, look them up in O(1), and walk backward along arrows to reconstruct the optimal answer!',
    keyTakeaways: [
      'DP applies whenever a problem has BOTH (1) Optimal Substructure (Bellman Principle) and (2) Overlapping Subproblems.',
      '0/1 Knapsack DP: B[i, w] = max(B[i-1, w], v_i + B[i-1, w - w_i]) in O(n*W) time & space; traceback checks B[i, k] != B[i-1, k] to list chosen items.',
      'Matrix Chain Multiplication (MCM): m[i, j] = min_{i <= k < j}(m[i, k] + m[k+1, j] + p[i-1]*p[k]*p[j]) filled diagonally by chain length l = 2..n in O(n^3) time, O(n^2) space.',
      'Longest Common Subsequence (LCS): c[i, j] = c[i-1, j-1]+1 if X[i]==Y[j] else max(c[i-1, j], c[i, j-1]) in O(mn); traceback recovers string in O(m+n).',
      'OBST minimizes search cost sum(level * freq) in O(n^3) (O(n^2) via Knuth monotonicity); Floyd-Warshall relaxes dist[i][j] via intermediate vertex k = 1..V in O(V^3) (allows negative edges, detects negative cycle if dist[i][i] < 0).',
    ],
    conceptSteps: [
      {
        title: '1. 0/1 Knapsack DP & Item Traceback (O(nW))',
        analogy:
          'Imagine packing a suitcase capacity 1..W one item at a time: for item `i`, ask "Am I better off leaving item `i` behind (`B[i-1][w]`), OR clearing `w_i` kg space for item `i` (`v_i + B[i-1][w - w_i]`)?"',
        explanation:
          'Unlike Fractional Knapsack, 0/1 Knapsack cannot cut items, so Greedy fails. Initialize `B[0][w] = 0` and `B[i][0] = 0`. For `i = 1..n` and `w = 1..W`, if `w_i > w` copy `B[i-1][w]`; otherwise pick `max(B[i-1][w], v_i + B[i-1][w - w_i])`. Answer sits at `B[n][W]`. To find WHICH items were packed, walk backward from `(n, W)`: if `B[i][k] != B[i-1][k]`, item `i` was definitely chosen so record `i` and set `k -= w_i`; either way step `i--`. Complexity: `O(n * W)`.',
        snippet: `// 0/1 Knapsack Traceback from i = n, k = W:
for (int i = n, k = W; i > 0 && k > 0; i--) {
    if (B[i][k] != B[i - 1][k]) {
        chosen.push_back(i);   // item i was packed!
        k -= wt[i - 1];
    }
}`,
        symbolBreakdown: [
          { symbol: 'B[i][k] != B[i-1][k]', meaning: 'Proves max profit at row i could not have been achieved without item i' },
          { symbol: 'O(n * W)', meaning: 'Pseudo-polynomial: linear in item count n and integer capacity W' },
        ],
        rememberHook:
          'Item DP row = Take (`v_i + B[i-1][w-w_i]`) vs Skip (`B[i-1][w]`). Changed from cell directly above? You packed it!',
      },
      {
        title: '2. Longest Common Subsequence (LCS) + O(m+n) Traceback',
        analogy:
          'Compare DNA strands `X` and `Y` grid-by-grid: when characters MATCH (`X[i]==Y[j]`), step diagonally `+1` and save the match; when they MISMATCH, inherit the higher score from top or left.',
        explanation:
          'A **subsequence** keeps relative order without requiring contiguous characters. Brute-forcing all `2^m` subsequences is exponential; DP builds `(m+1) x (n+1)` table `c` in `O(m * n)` time/space (`c[0][j] = c[i][0] = 0`). Transition: `if (X[i-1] == Y[j-1]) c[i][j] = c[i-1][j-1] + 1;` else `max(c[i-1][j], c[i][j-1])`. Traceback starts at `(m, n)`: if characters match, prepend char and move `(i-1, j-1)`, else step toward whichever of `c[i-1][j]` or `c[i][j-1]` is larger (`O(m + n)`).',
        snippet: `// LCS recurrence on 1-based DP indices for strings X (len m) and Y (len n):
if (X[i - 1] == Y[j - 1]) c[i][j] = c[i - 1][j - 1] + 1;   // diagonal match!
else c[i][j] = (c[i - 1][j] >= c[i][j - 1]) ? c[i - 1][j] : c[i][j - 1];`,
        symbolBreakdown: [
          { symbol: 'Diagonal + 1', meaning: 'Matching pair extends the LCS of prefixes X[1..i-1], Y[1..j-1] by 1' },
          { symbol: 'O(m*n) / O(m+n)', meaning: 'Table fill takes O(mn); arrow traceback collects actual LCS string in O(m+n)' },
        ],
        rememberHook:
          'Same letter -> Diagonal + 1! Different -> Max(Up, Left). Used in DNA matching and Unix `diff`!',
      },
      {
        title: '3. Matrix Chain Multiplication (MCM) & Optimal BST (OBST)',
        analogy:
          'Parenthesizing `(AB)C` vs `A(BC)` changes scalar multiplications from `7,500` to `75,000` (10x slower!), just like putting the most-searched word at a dictionary BST root cuts average lookup depth.',
        explanation:
          'Both **MCM** and **OBST** fill an upper-triangular DP table diagonally by chain length `l = 2..n` (`O(n^3)` time, `O(n^2)` space): (1) For **MCM**, matrices `A_1..A_n` have dimensions `p[i-1] x p[i]`, diagonal `m[i][i] = 0`, and split `k` (`i <= k < j`) gives `m[i][j] = min(m[i][k] + m[k+1][j] + p[i-1]*p[k]*p[j])`, recording best split in `s[i][j] = k`. (2) For **OBST**, sorted keys with frequencies `p_1..p_n` choose root `k` (`i <= k <= j`) minimizing `C[i][j] = min(C[i][k-1] + C[k+1][j]) + sum_{m=i..j} p_m` (every deeper subtree node shifts 1 level lower, adding total subtree probability!).',
        snippet: `// MCM 3-loop diagonal fill (length l from 2 to n):
for (int l = 2; l <= n; l++) {
    for (int i = 1; i <= n - l + 1; i++) {
        int j = i + l - 1;
        m[i][j] = INF;
        for (int k = i; k < j; k++) {
            int q = m[i][k] + m[k + 1][j] + p[i - 1] * p[k] * p[j];
            if (q < m[i][j]) { m[i][j] = q; s[i][j] = k; }
        }
    }
}`,
        symbolBreakdown: [
          { symbol: 'p[i-1] * p[k] * p[j]', meaning: 'Cost to multiply left block (p[i-1] x p[k]) by right block (p[k] x p[j])' },
          { symbol: '+ sum(p_m)', meaning: 'OBST adds subtree weight sum because left/right subtrees drop 1 level deeper under root k' },
        ],
        rememberHook:
          'MCM & OBST both try EVERY split k between i and j in 3 nested loops (length -> start -> split) = O(n^3)!',
      },
      {
        title: '4. Floyd-Warshall All-Pairs Shortest Path (O(V^3))',
        analogy:
          'Dijkstra runs from 1 source; Floyd-Warshall lets every vertex `k = 0..V-1` take a turn as an intermediate airport hub: "Is flying `i -> k -> j` cheaper than my current best `i -> j`?"',
        explanation:
          'Floyd-Warshall computes shortest distances between ALL `(i, j)` pairs in a weighted directed/undirected graph (`O(V^3)` time, `O(V^2)` space). Initialize `dist[i][i] = 0`, `dist[i][j] = weight(i, j)`, and `INF` if no direct edge. Outer loop `k` MUST wrap `i` and `j`! Unlike Dijkstra, Floyd-Warshall handles **negative edge weights** cleanly (provided there is no negative-weight cycle, which shows up as `dist[i][i] < 0`).',
        snippet: `for (int k = 0; k < V; k++) {
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            if (dist[i][k] != INF && dist[k][j] != INF &&
                dist[i][k] + dist[k][j] < dist[i][j]) {
                dist[i][j] = dist[i][k] + dist[k][j];
            }
        }
    }
}`,
        symbolBreakdown: [
          { symbol: 'k loop OUTSIDE i, j', meaning: 'Crucial! Stage k computes paths using intermediate vertices in {0..k} only' },
          { symbol: 'dist[i][k] != INF', meaning: 'Prevents INF + negative edge or INF + INF overflow' },
        ],
        rememberHook:
          'Floyd-Warshall = Triple loop with `k` on the OUTSIDE (K-I-J = Keep K outside!), O(V^3), handles negative edges!',
      },
    ],
    memoryHooks: [
      {
        question: 'In Matrix Chain Multiplication `(A_10x100 * B_100x5 * C_5x50)`, why does `((AB)C)` beat `(A(BC))`?',
        answer: '((AB)C) does 10*100*5 + 10*5*50 = 7,500 multiplications, whereas (A(BC)) does 100*5*50 + 10*100*50 = 75,000 (10x more!).',
      },
      {
        question: 'How does 0/1 Knapsack DP traceback know whether item `i` was chosen?',
        answer: 'If B[i][k] != B[i-1][k], item i MUST be inside the optimal bag (subtract w_i from k and continue upward).',
      },
      {
        question: 'In Floyd-Warshall, what goes wrong if you put loop `k` inside `i` and `j` instead of outermost?',
        answer: 'You mix un-relaxed paths before earlier hubs k-1 finish settling, missing multi-hop shortcuts!',
      },
    ],
    predictBeforeRun: {
      prompt: 'For 0/1 Knapsack with `W = 5` and 4 items `(w=2,v=3), (w=3,v=4), (w=4,v=5), (w=5,v=6)` (from SRM Unit 3 slides), what is `B[4][5]` and which items are selected?',
      brokenCode: `// Greedy ratio sort picks (2,3) [ratio 1.5], remaining cap 3 fits (3,4) -> happens to match here;
// Wait: what if item 4 had (w=5, v=6)? Greedy picks (2,3) first? Let's trace exact DP!`,
      fixedCode: `// Row 1: 0 0 3 3 3 3 | Row 2: 0 0 3 4 4 7 | Row 3: 0 0 3 4 5 7 | Row 4: 0 0 3 4 5 7`,
      options: [
        'MaxValue = 6, Items = {4}',
        'MaxValue = 7, Items = {1, 2} (weights 2 + 3 = 5, values 3 + 4 = 7)',
        'MaxValue = 8, Items = {1, 3}',
        'MaxValue = 9, Items = {2, 3}',
      ],
      correctIndex: 1,
      explanation:
        'At `B[4][5] = 7`: `B[4][5] == B[3][5]` (skip 4), `B[3][5] == B[2][5]` (skip 3), `B[2][5] (7) != B[1][5] (3)` -> take Item 2 (`k = 5-3 = 2`), `B[1][2] (3) != B[0][2] (0)` -> take Item 1. Selected: `{1, 2}` with value `7`!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 1,
        caption: 'LCS("ABCB", "BDCAB"): Row 1 (`A`) matches `A` at col 4 (`c[1][4] = c[0][3] + 1 = 1`)',
        codeExcerpt: 'if (X[0] == Y[3]) c[1][4] = c[0][3] + 1;',
        cells: [
          { id: 'c14', name: 'c[1][4]', type: 'int', value: '1 (diag match A)', address: '0x9010', region: 'stack', note: 'Row A vs Col A' },
          { id: 'c25', name: 'c[2][5]', type: 'int', value: '2 (diag match B)', address: '0x9024', region: 'stack' },
        ],
      },
      {
        step: 2,
        line: 2,
        caption: 'Bottom-right cell `c[4][5] = 3` (`B == B`), traceback follows matches -> `BCB` in O(m+n)',
        codeExcerpt: 'c[4][5] = c[3][4] + 1 = 3; // LCS = "BCB"',
        cells: [
          { id: 'c33', name: 'c[3][3]', type: 'int', value: '2 (diag match C)', address: '0x9030', region: 'stack' },
          { id: 'c45', name: 'c[4][5]', type: 'int', value: '3 -> "BCB"', address: '0x9048', region: 'stack', note: 'Final LCS length = 3' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines for the DP LCS table fill (`c[0..m][0..n]` already zero-initialized on row 0 and col 0):',
      lines: [
        'for (int i = 1; i <= m; i++) {',
        '    for (int j = 1; j <= n; j++) {',
        '        if (X[i - 1] == Y[j - 1]) c[i][j] = c[i - 1][j - 1] + 1;',
        '        else c[i][j] = (c[i - 1][j] >= c[i][j - 1]) ? c[i - 1][j] : c[i][j - 1];',
        '    }',
        '}',
      ],
      correctOrder: [0, 1, 2, 3, 4, 5],
      hint: 'Loop i from 1..m, loop j from 1..n, match adds 1 to diagonal c[i-1][j-1], mismatch takes max of top and left.',
    },
    challenge: {
      title: 'DP Lab: 0/1 Knapsack Solver + Item Traceback',
      prompt:
        'Read `n` (`n >= 1`) and capacity `W` (`W >= 0`), followed by `n` item pairs `w_i v_i`. Build the bottom-up `dp[n+1][W+1]` table for **0/1 Knapsack** (`O(nW)`), then trace back from `(n, W)` to find the exact selected item indices (`1`-based). If multiple subsets tie, prefer standard traceback (`dp[i][k] != dp[i-1][k]` -> take `i` and set `k -= w[i-1]`). Print:\nLine 1: `MaxValue: <val>`\nLine 2: `Selected:` followed by ascending space-separated `1`-based indices (or ` none` if empty).',
      starterFiles: {
        'main.cpp': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, W;
    if (!(cin >> n >> W)) return 0;
    vector<int> w(n), v(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> v[i];

    // TODO: Fill dp[n+1][W+1] bottom-up, traceback selected 1-based indices,
    // and print MaxValue & Selected.
    return 0;
}
`,
      },
      solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, W;
    if (!(cin >> n >> W)) return 0;
    vector<int> w(n), v(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> v[i];

    vector<vector<int> > dp(n + 1, vector<int>(W + 1, 0));

    for (int i = 1; i <= n; i++) {
        for (int cap = 1; cap <= W; cap++) {
            if (w[i - 1] <= cap) {
                int take = v[i - 1] + dp[i - 1][cap - w[i - 1]];
                int skip = dp[i - 1][cap];
                dp[i][cap] = (take > skip) ? take : skip;
            } else {
                dp[i][cap] = dp[i - 1][cap];
            }
        }
    }

    vector<int> selected;
    int k = W;
    for (int i = n; i >= 1 && k > 0; i--) {
        if (dp[i][k] != dp[i - 1][k]) {
            selected.push_back(i);
            k -= w[i - 1];
        }
    }
    reverse(selected.begin(), selected.end());

    cout << "MaxValue: " << dp[n][W] << endl;
    cout << "Selected:";
    if (selected.empty()) cout << " none";
    else {
        for (int i = 0; i < (int)selected.size(); i++) cout << " " << selected[i];
    }
    cout << endl;
    return 0;
}
`,
      testCases: [
        {
          id: 'tc-22-1',
          tier: 'basic',
          label: 'Unit 3 slide example (W=5, 4 items -> 7, Items 1 2)',
          stdin: '4 5\n2 3\n3 4\n4 5\n5 6\n',
          expectedStdout: 'MaxValue: 7\nSelected: 1 2',
        },
        {
          id: 'tc-22-2',
          tier: 'edge',
          label: 'All items exceed capacity -> none selected',
          stdin: '2 3\n5 10\n4 20\n',
          expectedStdout: 'MaxValue: 0\nSelected: none',
        },
        {
          id: 'tc-22-3',
          tier: 'stress',
          label: 'Unit 3 Ex 1 (n=4, W=8 -> 8, Items 2 4)',
          stdin: '4 8\n2 1\n3 2\n4 5\n5 6\n',
          expectedStdout: 'MaxValue: 8\nSelected: 2 4',
        },
      ],
      localSanitizerCommand: 'g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app',
      bugTag: 'uninitialized-var',
    },
    auditAi: {
      title: 'Audit AI Code: Floyd-Warshall Loop Ordering & INF Overflow',
      context: 'The AI put vertex loop `k` innermost and skipped the `INF` check when relaxing negative edges.',
      lines: [
        'for (int i = 0; i < V; i++) {',
        '    for (int j = 0; j < V; j++) {',
        '        for (int k = 0; k < V; k++) {',
        '            if (dist[i][k] + dist[k][j] < dist[i][j])',
        '                dist[i][j] = dist[i][k] + dist[k][j];',
        '        }',
        '    }',
        '}',
      ],
      acceptedLines: [0, 2, 3],
      explanation:
        'Two critical bugs: (1) Intermediate vertex loop `k` MUST be the outermost loop so stage `k` can rely on complete `k-1` paths! (2) Line 4 adds `dist[i][k] + dist[k][j]` without checking `!= INF`, causing signed integer overflow!',
      fixSnippet: `for (int k = 0; k < V; k++)
    for (int i = 0; i < V; i++)
        for (int j = 0; j < V; j++)
            if (dist[i][k] != INF && dist[k][j] != INF && dist[i][k] + dist[k][j] < dist[i][j])
                dist[i][j] = dist[i][k] + dist[k][j];`,
      bugTag: 'signed-overflow',
    },
    feynman: {
      question:
        'What two properties must hold to use Dynamic Programming, and how does DP compare against both Divide & Conquer and Greedy?',
      rubricKeywords: ['Optimal Substructure', 'Overlapping', 'table', 'bottom-up', 'Greedy', 'Divide'],
      sampleChecklist: [
        'DP requires Optimal Substructure and Overlapping Subproblems so each subproblem is computed once and stored in a table.',
        'Divide & Conquer solves independent subproblems recursively top-down without sharing a table; Greedy locks one irreversible local choice without computing subproblem tables.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Space-Optimized 0/1 Knapsack shrinks the 2D table down to a 1D array `dp[W+1]` looping capacity `cap` BACKWARD from `W` down to `w[i]`.',
        'Edit Distance (Levenshtein) extends the LCS grid with Insert / Delete / Replace transitions in O(mn).',
      ],
      underTheHood: [
        'Rolling-array DP keeps only 2 rows (or 1 backward row) in L1 cache instead of allocating multi-megabyte 2D tables.',
      ],
    },
  },
  {
    id: 'ch-23',
    chapterNumber: 23,
    trackId: 6,
    title: 'Backtracking, Branch & Bound, Randomization & P/NP',
    subtitle: 'N-Queens, Subset Sum, LCBB Knapsack/TSP, Las Vegas/Monte Carlo, Rabin-Karp, Vertex Cover & NPC',
    mentalModel:
      'Backtracking is a maze explorer dropping breadcrumbs and backing up on dead ends; Branch & Bound brings a GPS bound estimate to prune bad branches before even entering them; and P vs NP divides what computers solve fast from what only verifies fast.',
    keyTakeaways: [
      'Backtracking uses DFS on a State-Space Tree with a Feasibility check to find ALL/first valid solutions (N-Queens O(N!), Sum of Subsets O(2^N), Hamiltonian Circuit O(N!)).',
      'Branch & Bound uses a Priority Queue / BFS with Bounding Functions (c_hat upper bound, u integer bound) to prune non-optimal branches on Optimization problems (LCBB 0/1 Knapsack, TSP).',
      'Randomized Algorithms split into Las Vegas (ALWAYS correct, expected runtime e.g. Randomized QuickSort O(n log n)) and Monte Carlo (fixed deterministic runtime O(k), tiny error probability (1/2)^k).',
      'Rabin-Karp matches string patterns via rolling hash t_{s+1} = (d(t_s - T[s+1]*h) + T[s+m+1]) mod q in O(n+m) average (verify characters on hash hits to discard Spurious Hits).',
      'Complexity Classes: P (poly-time solvable) <= NP (poly-time verifiable); NP-Complete = NP intersect NP-Hard (e.g. SAT, Vertex Cover, Hamiltonian Cycle, 0/1 Knapsack). 2-Approx Vertex Cover picks edge (u,v) and adds BOTH.',
    ],
    conceptSteps: [
      {
        title: '1. Backtracking: N-Queens, Sum of Subsets & Hamiltonian Cycle',
        analogy:
          'Think of Sudoku or a dark maze: place one move if `isSafe`, dive deeper recursively, and if every move below hits a dead wall, erase your last move (backtrack!) and try the next choice.',
        explanation:
          'Backtracking searches a **State-Space Tree** in **DFS** order guided by a **Feasibility Function**: (1) **N-Queens** places queen `row` in column `c = 0..N-1` only if no prior queen shares `col[c]` or diagonals (`row - col` / `row + col`). `N=1` has 1 trivial solution; `N=2, 3` have 0; `N=4` yields `(2,4,1,3)` and `(3,1,4,2)` (`O(N!)`). (2) **Sum of Subsets** explores include/exclude branches `W` to hit target `M`, pruning whenever `sum > M` or `sum + remaining < M` (`O(2^N)`). (3) **Hamiltonian Circuit** extends path `x[0..k]` via edges unused so far and checks closing edge back to start.',
        snippet: `bool isSafe(const vector<int>& board, int row, int col) {
    for (int r = 0; r < row; r++) {
        int c = board[r];
        if (c == col || abs(r - row) == abs(c - col)) return false;
    }
    return true;
}`,
        symbolBreakdown: [
          { symbol: 'abs(r - row) == abs(c - col)', meaning: 'Diagonal attack test: two squares share a diagonal iff |dr| == |dc|' },
          { symbol: 'Backtracking vs B&B', meaning: 'Backtracking uses DFS + feasibility (decision/all solutions); B&B uses BFS/LC + bounding (optimization)' },
        ],
        rememberHook:
          'Queen diagonal formula: `|row1 - row2| == |col1 - col2|`! And remember `N=2` and `N=3` Queens are impossible.',
      },
      {
        title: '2. Branch & Bound: Live/E/Dead Nodes, LCBB Knapsack & TSP',
        analogy:
          'If your best holiday package found so far costs \$500, and entering Road B already guarantees a minimum toll of \$550 (even optimistically!), don\'t walk down Road B — kill (prune) that whole subtree right at the gate!',
        explanation:
          'In State-Space Trees, a **Live Node** is generated but unexpanded; the **E-Node** is currently expanding; a **Dead Node** is finished or killed by a **Bounding Function**. **Least-Cost Branch & Bound (LCBB)** uses a Priority Queue to expand the most promising node first. For **0/1 Knapsack LCBB**, sort items by `v/w` ratio and compute each node\'s fractional upper bound `c_hat` (and integer lower bound `u`); any subtree whose optimistic bound cannot beat `maxProfit` gets pruned immediately. Similarly **TSP Branch & Bound** reduces cost matrix rows/cols to compute lower bounds at each city step.',
        snippet: `// 0/1 Knapsack B&B Upper Bound (Fractional completion from current node u):
// bound(u) = u.profit + fractional fill of remaining capacity W - u.weight
// If (v.bound > maxProfit) Q.push(v);   // else KILL (prune) subtree!`,
        symbolBreakdown: [
          { symbol: 'E-node vs Live vs Dead', meaning: 'E-node = currently expanding; Live = waiting in queue; Dead = pruned or finished' },
          { symbol: 'Optimization Only', meaning: 'Branch & Bound strictly targets optimization problems using cost/utility bounds' },
        ],
        rememberHook:
          'Backtracking = DFS + Feasibility ("Can this still work?"). Branch & Bound = Priority Queue + Bounding ("Can this beat my best score?").',
      },
      {
        title: '3. Randomization (Las Vegas / Monte Carlo) & Rabin-Karp',
        analogy:
          'Las Vegas bets until it ALWAYS wins (runtime varies, answer never lies); Monte Carlo walks out after `k` rounds (runtime fixed, answer mostly right). Rabin-Karp checks sliding windows by hashing numbers instead of letters!',
        explanation:
          '**Randomized QuickSort** picks a random pivot in `[p..r]`, achieving **O(n log n) expected time** on every input (a **Las Vegas** algorithm). Similarly the **Hiring Problem** (`O(n * c_i + m * c_h)`) drops average hires `m` from worst-case `n` down to `O(log n)` when candidates arrive in random permutation. **Rabin-Karp String Matching** computes pattern hash `p` and sliding text hash `t_{s+1} = (d * (t_s - T[s]*h) + T[s+m]) mod q` (`h = d^(m-1) mod q`). Whenever `p == t_s`, compare characters to distinguish an **Exact Match** from a **Spurious Hit** (hash collision mod `q`).',
        snippet: `// Rabin-Karp Rolling Hash Slide (base d, prime q):
t = (d * (t - (int)T[s] * h) + (int)T[s + m]) % q;
if (t < 0) t += q;   // C++ % can return negative after subtraction! Always wrap!`,
        symbolBreakdown: [
          { symbol: 'Las Vegas vs Monte Carlo', meaning: 'LV: always exact, expected time. MC: bounded time O(k), error probability e.g. (1/2)^k' },
          { symbol: 'Spurious Hit', meaning: 'Window hash matches pattern hash mod q, yet characters differ -> verify loop catches it' },
        ],
        rememberHook:
          'Remember `if (t < 0) t += q;` in C++ Rabin-Karp — subtraction inside `% q` goes negative unless re-wrapped!',
      },
      {
        title: '4. Complexity Classes (P, NP, NP-Hard, NP-Complete) & Vertex Cover',
        analogy:
          'Solving a jigsaw puzzle might take forever (`NP`), yet checking whether a completed puzzle actually forms the picture takes 2 seconds (`polynomial verifier`). **NP-Complete** is the master skeleton key: crack ONE in polynomial time and EVERY problem in `NP` cracks (`P = NP`)!',
        explanation:
          '**Class P** = decision problems solvable in deterministic polynomial time `O(n^k)` (Sorting, Searching, MST, Dijkstra). **Class NP** = decision problems whose proposed solution ("certificate") can be **verified** in polynomial time (every P problem sits inside `NP`: `P <= NP`). **NP-Hard** = problems at least as hard as every problem in `NP`. **NP-Complete (NPC)** = problems in BOTH `NP` and `NP-Hard`: **Boolean Satisfiability (SAT)**, **0/1 Knapsack (Decision)**, **Hamiltonian Cycle**, and **Vertex Cover**. Because no poly-time exact algorithm is known for NPC, **Approximation Algorithms** guarantee near-optimal poly-time bounds — e.g. `Approx-Vertex-Cover` picks any uncovered edge `(u, v)`, adds **BOTH `u` and `v`** to cover `C`, and removes incident edges, guaranteeing `|C| <= 2 * |C*|`!',
        snippet: `// 2-Approximation Vertex Cover:
// Pick uncovered edge (u, v) -> add BOTH u and v to C -> remove edges touching u or v.
// Why 2x bound? Any optimal cover MUST pick at least 1 of {u, v} for every matched edge!`,
        symbolBreakdown: [
          { symbol: 'NPC = NP ∩ NP-Hard', meaning: 'Hardest problems in NP; solving one in poly-time proves P = NP' },
          { symbol: 'SAT / VC / HamCycle', meaning: 'Core exam NP-Complete problems from Unit 5' },
        ],
        rememberHook:
          'P = Solve Fast; NP = Verify Fast; NPC = Hardest in NP (SAT, Vertex Cover, Ham-Cycle). Vertex Cover approx adds BOTH endpoints for a 2x guarantee!',
      },
    ],
    memoryHooks: [
      {
        question: 'In Rabin-Karp (`Text = 31415926535, Pattern = 26, Q = 11`), what is a Spurious Hit?',
        answer: 'A window like `15`, `59`, or `92` whose `mod 11` hash equals `26 mod 11 = 4`, yet its actual digits are not `26`!',
      },
      {
        question: 'Why are `N = 2` and `N = 3` impossible in N-Queens?',
        answer: 'On 2x2 or 3x3 boards, placing queens without sharing rows, columns, or diagonals leaves too few safe squares for all N queens.',
      },
      {
        question: 'State the 1-line difference between Las Vegas and Monte Carlo randomized algorithms.',
        answer: 'Las Vegas always produces the right answer (random runtime); Monte Carlo finishes in deterministic time (small chance of wrong answer).',
      },
    ],
    predictBeforeRun: {
      prompt: 'Suppose `Approx-Vertex-Cover` runs on a single edge `1 -- 2` (`|C*| = 1`). Why does the algorithm output `{1, 2}` of size `2` instead of picking just `1`?',
      brokenCode: `// Suppose we greedily add BOTH endpoints u and v of uncovered edge (u, v):`,
      fixedCode: `// Adding BOTH endpoints guarantees at most 2 * |C*| on ANY graph, because optimal C* needs >= 1 endpoint per chosen disjoint edge.`,
      options: [
        'It makes a mistake and fails to cover the graph',
        'Picking both endpoints guarantees covering the edge without solving NP-Hard choices, keeping size <= 2 * OPT across all graphs',
        'Adding only u always produces optimal vertex cover on general graphs',
        'Complexity becomes O(2^V)',
      ],
      correctIndex: 1,
      explanation:
        'Choosing an arbitrary edge\'s endpoints picks a disjoint matching of edges; even the optimal cover `C*` had to pick at least 1 vertex from every matched pair, so adding both (`2` per pair) can never exceed `2 * |C*|` while running in polynomial `O(V + E)` time!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 1,
        caption: '4-Queens Backtracking places Q1 at `(row=1, col=1)`: Row 2 dead-ends at `(2,3)` and `(2,4)` -> backtracks all the way to Row 1!',
        codeExcerpt: 'board[0] = 0 -> dead end at row 2; backtrack board[0] = 1;',
        cells: [
          { id: 'q1', name: 'Q1 (dead)', type: 'pos', value: 'row 1, col 1 -> backtrack', address: '0xA000', region: 'ub', note: 'No safe row 3/4 completion' },
          { id: 'q1ok', name: 'Q1 (ok)', type: 'pos', value: 'row 1, col 2', address: '0xA004', region: 'stack', note: 'Next column shift' },
        ],
      },
      {
        step: 2,
        line: 2,
        caption: 'First 4-Queens solution discovered: `(2, 4, 1, 3)` — and second symmetrical solution `(3, 1, 4, 2)`!',
        codeExcerpt: 'Solution 1: [2, 4, 1, 3] | Solution 2: [3, 1, 4, 2]',
        cells: [
          { id: 's1', name: 'sol 1', type: 'int[4]', value: '[2, 4, 1, 3]', address: '0xA020', region: 'heap', note: 'Zero row/col/diag conflicts' },
          { id: 's2', name: 'sol 2', type: 'int[4]', value: '[3, 1, 4, 2]', address: '0xA030', region: 'heap' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the recursive N-Queens Backtracking solver lines (trying `col = 0 .. N - 1` at `row`):',
      lines: [
        'if (row == n) { count++; return; }',
        'for (int col = 0; col < n; col++) {',
        '    if (isSafe(board, row, col)) {',
        '        board[row] = col;',
        '        solve(board, row + 1, n, count);',
        '    }',
        '}',
      ],
      correctOrder: [0, 1, 2, 3, 4, 5, 6],
      hint: 'Check base case row == n first, then iterate columns 0..n-1, test isSafe, assign board[row] = col, and recurse row + 1.',
    },
    challenge: {
      title: 'Backtracking Lab: N-Queens Solver (Count & First Placement)',
      prompt:
        'Read one integer `n` (`1 <= n <= 10`). Use **Backtracking** to explore all valid N-Queens placements (row `0 .. n-1`, column `0 .. n-1` in lexicographical order) such that no two queens share the same column or diagonal. Print:\nLine 1: `Count: <totalSolutions>`\nLine 2: `First:` followed by space-separated **1-indexed** column positions of the lexicographically first solution (e.g. `First: 2 4 1 3` for `n=4`), or `First: none` if `Count` is `0` (`n=2` or `n=3`).',
      starterFiles: {
        'main.cpp': `#include <iostream>
#include <vector>
#include <cstdlib>
using namespace std;

bool isSafe(const vector<int>& board, int row, int col) {
    // TODO: Check column conflict and |r - row| == |c - col| diagonal conflict
    return false;
}

void backtrack(int row, int n, vector<int>& board, int& solCount, vector<int>& firstSol) {
    // TODO: Base case row == n, else try col = 0 .. n - 1
}

int main() {
    int n;
    if (!(cin >> n)) return 0;

    vector<int> board(n, -1);
    vector<int> firstSol;
    int solCount = 0;

    backtrack(0, n, board, solCount, firstSol);

    cout << "Count: " << solCount << endl;
    cout << "First:";
    if (firstSol.empty()) cout << " none";
    else {
        for (int i = 0; i < n; i++) cout << " " << (firstSol[i] + 1);
    }
    cout << endl;
    return 0;
}
`,
      },
      solutionCode: `#include <iostream>
#include <vector>
#include <cstdlib>
using namespace std;

bool isSafe(const vector<int>& board, int row, int col) {
    for (int r = 0; r < row; r++) {
        int c = board[r];
        if (c == col || abs(r - row) == abs(c - col)) return false;
    }
    return true;
}

void backtrack(int row, int n, vector<int>& board, int& solCount, vector<int>& firstSol) {
    if (row == n) {
        solCount++;
        if (solCount == 1) firstSol = board;
        return;
    }
    for (int col = 0; col < n; col++) {
        if (isSafe(board, row, col)) {
            board[row] = col;
            backtrack(row + 1, n, board, solCount, firstSol);
            board[row] = -1;
        }
    }
}

int main() {
    int n;
    if (!(cin >> n)) return 0;

    vector<int> board(n, -1);
    vector<int> firstSol;
    int solCount = 0;

    backtrack(0, n, board, solCount, firstSol);

    cout << "Count: " << solCount << endl;
    cout << "First:";
    if (firstSol.empty()) cout << " none";
    else {
        for (int i = 0; i < n; i++) cout << " " << (firstSol[i] + 1);
    }
    cout << endl;
    return 0;
}
`,
      testCases: [
        {
          id: 'tc-23-1',
          tier: 'basic',
          label: 'Classic 4-Queens -> Count 2, First 2 4 1 3',
          stdin: '4\n',
          expectedStdout: 'Count: 2\nFirst: 2 4 1 3',
        },
        {
          id: 'tc-23-2',
          tier: 'edge',
          label: 'Impossible 3-Queens -> Count 0, First none',
          stdin: '3\n',
          expectedStdout: 'Count: 0\nFirst: none',
        },
        {
          id: 'tc-23-3',
          tier: 'stress',
          label: '8-Queens -> 92 solutions, lexicographically first',
          stdin: '8\n',
          expectedStdout: 'Count: 92\nFirst: 1 5 8 6 3 7 2 4',
        },
      ],
      localSanitizerCommand: 'g++ -std=c++20 -fsanitize=address,undefined -g main.cpp -o app && ./app',
      bugTag: 'signed-overflow',
    },
    auditAi: {
      title: 'Audit AI Code: Rabin-Karp Negative Modulo & Spurious Hit Bug',
      context: 'The AI rolled the Rabin-Karp hash without wrapping negative remainders and accepted hash equality without checking characters!',
      lines: [
        'for (int s = 0; s <= n - m; s++) {',
        '    if (p == t) {',
        '        cout << "Match at " << s << endl;',
        '    }',
        '    if (s < n - m) {',
        '        t = (d * (t - T[s] * h) + T[s + m]) % q;',
        '    }',
        '}',
      ],
      acceptedLines: [1, 5],
      explanation:
        'Two bugs: (1) Line 2 prints `"Match"` on hash equality `p == t` WITHOUT verifying `T[s..s+m-1] == P[0..m-1]`, mistaking Spurious Hits for true matches! (2) Line 6 forgets `if (t < 0) t += q;` after C++ `%` on a negative subtraction.',
      fixSnippet: `if (p == t && T.compare(s, m, P) == 0) cout << "Match at " << s << endl;
if (s < n - m) {
    t = (d * (t - T[s] * h) + T[s + m]) % q;
    if (t < 0) t += q;
}`,
      bugTag: 'signed-overflow',
    },
    feynman: {
      question:
        'Distinguish Backtracking from Branch & Bound, contrast Las Vegas vs Monte Carlo algorithms, and explain P, NP, NP-Hard, and NP-Complete in plain English.',
      rubricKeywords: ['DFS', 'bounding', 'Las Vegas', 'Monte Carlo', 'verify', 'NP-Complete'],
      sampleChecklist: [
        'Backtracking searches DFS with feasibility checks (all solutions); Branch & Bound searches optimization trees with bounding functions in a priority queue to prune suboptimal subtrees.',
        'Las Vegas is always right with expected runtime; Monte Carlo finishes in deterministic time with small error probability.',
        'P solves in polynomial time; NP verifies certificates in polynomial time; NP-Complete sits in both NP and NP-Hard (SAT, Vertex Cover, Hamiltonian Cycle).',
      ],
    },
    drawers: {
      oaPatterns: [
        'Bitmasking diagonals (`cols`, `diag1`, `diag2`) cuts N-Queens `isSafe()` from O(N) down to O(1) per cell!',
        'KMP uses an O(m) LPS prefix table to guarantee strict O(n+m) worst-case string search without Rabin-Karp spurious collisions.',
      ],
      underTheHood: [
        'Production SAT solvers (CDCL) combine Backtracking with conflict-driven clause learning and unit propagation to solve millions of Boolean variables despite worst-case NP-Completeness.',
      ],
    },
  },
];
