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
        subtopics: ['Iterative Loop & Branch Rules', 'Substitution & Recursion Tree Methods', 'Master Theorem Watershed n^(log_b a)', 'Case 1, Case 2 (log^k n) & Case 3', 'Regularity Condition & Non-Geometric Recurrences', 'Unbalanced Split T(n/3) + T(2n/3) + cn'],
        analogy:
          'Imagine hiring `a` managers who each shrink work by factor `b` at every level: Master Theorem simply asks who does more total work — the army of leaf workers at the bottom (`n^(log_b a)`), the merge boss at the root (`f(n)`), or both tied evenly across every floor!',
        explanation:
          'To analyze iterative code, count dominant steps with four rules: a loop runs `iterations * body`, nested loops multiply bounds, consecutive blocks take `max`, and `if/else` takes `max(if, else)` (plus condition cost). For recursive code `T(n) = a * T(n / b) + f(n)` (`a >= 1`, `b > 1`), **Substitution** guesses a bound and proves it by induction, **Recursion Tree** sums per-level costs down to `log_b(n)` leaves, and **Master Theorem** classifies `f(n)` against the leaf watershed `n^(log_b a)` instantly: **Case 1** (`f(n)` is polynomially smaller, `O(n^(log_b a - eps))`) -> leaves dominate, `Theta(n^(log_b a))`; **Case 2** (`f(n) = Theta(n^(log_b a) * log^k n)` for `k >= 0`) -> balanced across all `log n` levels, `Theta(n^(log_b a) * log^(k + 1) n)`; **Case 3** (`f(n)` is polynomially larger AND regularity `a * f(n / b) <= c * f(n)` holds for some `c < 1`) -> root dominates, `Theta(f(n))`. Edge cases: Master Theorem does NOT apply when `f(n)` differs by only a `log n` gap (like `2T(n/2) + n / log n`), when splits are subtractive (`2T(n - 1) + 1 = Theta(2^n)`), or when subproblems have unequal sizes (`T(n/3) + T(2n/3) + c*n` -> recursion tree gives `O(n log n)`).',
        snippet: `// Master Theorem Quick Reference: let crit = log_b(a)
// 1. T(n) = 7T(n/2) + n^2  -> n^log_2(7) = n^2.81 > n^2 -> Case 1: Theta(n^2.81)
// 2. T(n) = 4T(n/2) + n^2  -> n^log_2(4) = n^2 == n^2   -> Case 2: Theta(n^2 log n)
// 3. T(n) = 3T(n/2) + n^2  -> n^log_2(3) = n^1.58 < n^2 -> Case 3: Theta(n^2)
// 4. T(n) = 2T(n/2) + nlogn -> f(n) = n^1 * log^1 n     -> Case 2: Theta(n log^2 n)`,
        examples: [
          {
            label: 'Normal Trace: Recursion Tree Step Counter Matching Master Theorem Case 2',
            code: `#include <iostream>
using namespace std;

int work(int n) {
    if (n <= 1) return 1;
    return 2 * work(n / 2) + n; // T(n) = 2T(n/2) + n => Theta(n log n)
}

int main() {
    cout << "T(8)=" << work(8) << " T(16)=" << work(16) << "\\n";
    return 0;
}`,
            expectedOutput: 'T(8)=32 T(16)=80',
            whyItWorks: 'At `n = 8`, `log2(8) = 3` levels each do `n = 8` merge work (`3 * 8 = 24`) plus `8` leaf calls = `32`, matching `n * (log2(n) + 1)`.',
          },
          {
            label: 'Edge / Trap Case: Subtractive T(n-1) vs Halving T(n/2) Recurrences',
            code: `#include <iostream>
using namespace std;

int expTree(int n) { return (n <= 0) ? 1 : 2 * expTree(n - 1) + 1; } // 2^n!
int logTree(int n) { return (n <= 1) ? 1 : logTree(n / 2) + 1; }      // log n!

int main() {
    cout << "n=5: 2T(n-1)+1=" << expTree(5) << " T(n/2)+1=" << logTree(5) << "\\n";
    return 0;
}`,
            expectedOutput: 'n=5: 2T(n-1)+1=63 T(n/2)+1=3',
            whyItWorks: 'Master Theorem only handles `n / b` geometric shrinks; `2T(n - 1) + 1` shrinks by `-1` so its tree explodes to `2^(n+1) - 1` (`Theta(2^n)`).',
          },
          {
            label: 'Interview Scenario: Harmonic Loop Sieve Pattern O(n log n)',
            code: `#include <iostream>
using namespace std;

int main() {
    int n = 8, ops = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = i; j <= n; j += i) ops++;
    }
    cout << "Harmonic ops for n=8: " << ops << "\\n";
    return 0;
}`,
            expectedOutput: 'Harmonic ops for n=8: 20',
            whyItWorks: 'Inner loop runs `n/1 + n/2 + ... + n/n = n * H_n`, which looks `O(n²)` at a glance yet sums tightly to `Theta(n log n)`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'a >= 1, b > 1', meaning: 'Number of recursive subcalls (`a`) and input shrink divisor per call (`b`)' },
          { symbol: 'n^(log_b a)', meaning: 'Critical watershed exponent representing total work across recursion leaves' },
          { symbol: 'f(n) * log n', meaning: 'Case 2 tie adds a `log n` factor (generalizes to `log^(k+1) n` when `f` has `log^k n`)' },
        ],
        rememberHook:
          'Compare `f(n)` vs `n^(log_b a)`: Leaves win -> Case 1; Exact Tie -> multiply by `log n` (Case 2); Root `f(n)` wins -> Case 3!',
        checkQuestion: 'Why does `T(n) = 2T(n/2) + n log n` give `Theta(n log^2 n)`, and why does Master Theorem NOT apply to `T(n) = 2T(n - 1) + 1`? Ready for Topic 2?',
      },
      {
        title: '2. Merge Sort, Quick Sort & D&C MaxMin',
        subtopics: ['Merge Sort Guaranteed Theta(n log n)', 'Stability Check (L[i] <= R[j])', 'QuickSort Partition & Pivot Choice', 'QuickSort Theta(n^2) Worst vs Randomized Pivot', 'D&C MaxMin (3n/2) - 2 Comparisons', 'In-Place vs O(n) Auxiliary Buffer'],
        analogy:
          'Merge Sort splits blindly at `mid` and does its sorting work while zipping sorted halves together; QuickSort does its heavy partitioning UP FRONT around a pivot so subarrays never need a merge step.',
        explanation:
          '**Merge Sort** splits `[l..r]` at `mid` (`T(n) = 2T(n/2) + Theta(n) -> Theta(n log n)` in best, average, and worst cases) and merges two sorted runs using `O(n)` temporary heap buffers (`L[]`, `R[]`, plus `O(log n)` call stack). Using `L[i] <= R[j]` preserves **stability** (equal keys stay in original left-before-right order); watch the base case `if (l >= r) return;` because `l <= r` recurses infinitely on 1-element slices! **QuickSort** partitions elements around a pivot so smaller keys sit left and larger sit right: balanced splits run in `Theta(n log n)` with `O(log n)` stack space, while already-sorted or all-equal input with a fixed endpoint pivot produces `(0, n - 1)` splits costing `Theta(n²)` time and `O(n)` stack depth — fixed by randomized or median-of-three pivot selection. **D&C MaxMin** handles `size == 1` (`0` comparisons) and `size == 2` (`1` comparison), and combines two halves in `2` comparisons (`max` and `min`), giving `C(n) = 2C(n/2) + 2 = (3n/2) - 2` comparisons (25% fewer than naive `2n - 2`!).',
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
        examples: [
          {
            label: 'Normal Trace: Merge Sort & D&C MaxMin Exact Comparison Count',
            code: `#include <iostream>
using namespace std;

pair<int,int> maxMin(const int a[], int l, int r, int& cmp) {
    if (l == r) return {a[l], a[l]};
    if (l + 1 == r) { cmp++; return (a[l] < a[r]) ? make_pair(a[l], a[r]) : make_pair(a[r], a[l]); }
    int m = l + (r - l) / 2;
    auto L = maxMin(a, l, m, cmp), R = maxMin(a, m + 1, r, cmp);
    cmp += 2;
    return {min(L.first, R.first), max(L.second, R.second)};
}

int main() {
    int a[] = {54, 26, 93, 17, 77, 31, 44, 55}; int cmp = 0;
    auto mm = maxMin(a, 0, 7, cmp); // n = 8 -> (3*8/2) - 2 = 10 comparisons!
    cout << "Min=" << mm.first << " Max=" << mm.second << " Cmp=" << cmp << "\\n";
    return 0;
}`,
            expectedOutput: 'Min=17 Max=93 Cmp=10',
            whyItWorks: 'For `n = 8`, four base pairs use `4` comparisons and three combines use `6`, totaling `10 = (3*8/2) - 2` vs `14` in a linear scan.',
          },
          {
            label: 'Edge / Trap Case: Lomuto Partition Pivot & Duplicate Stability Trap',
            code: `#include <iostream>
#include <utility>
using namespace std;

int partitionLomuto(int a[], int l, int r) {
    int pivot = a[r], i = l - 1;
    for (int j = l; j < r; j++) {
        if (a[j] <= pivot) swap(a[++i], a[j]);
    }
    swap(a[i + 1], a[r]);
    return i + 1;
}

int main() {
    int sorted[] = {1, 2, 3, 4}; // worst-case input for last-element pivot!
    int p = partitionLomuto(sorted, 0, 3);
    cout << "Pivot index on sorted input: " << p << " (left=3, right=0)\\n";
    return 0;
}`,
            expectedOutput: 'Pivot index on sorted input: 3 (left=3, right=0)',
            whyItWorks: 'Always choosing `a[r]` on sorted input splits `[0..2]` and `[]` (`(n - 1, 0)`), degrading QuickSort to `O(n²)` unless randomized or mid-pivot is used.',
          },
          {
            label: 'Interview Scenario: Counting Inversions via Merge Sort in O(n log n)',
            code: `#include <iostream>
#include <vector>
using namespace std;

long long mergeCount(vector<int>& a, int l, int m, int r) {
    vector<int> L(a.begin() + l, a.begin() + m + 1), R(a.begin() + m + 1, a.begin() + r + 1);
    size_t i = 0, j = 0; int k = l; long long inv = 0;
    while (i < L.size() && j < R.size()) {
        if (L[i] <= R[j]) a[k++] = L[i++];
        else { a[k++] = R[j++]; inv += (long long)(L.size() - i); }
    }
    while (i < L.size()) a[k++] = L[i++];
    while (j < R.size()) a[k++] = R[j++];
    return inv;
}

long long countInv(vector<int>& a, int l, int r) {
    if (l >= r) return 0;
    int m = l + (r - l) / 2;
    return countInv(a, l, m) + countInv(a, m + 1, r) + mergeCount(a, l, m, r);
}

int main() {
    vector<int> a = {2, 4, 1, 3, 5};
    cout << "Inversions: " << countInv(a, 0, 4) << "\\n";
    return 0;
}`,
            expectedOutput: 'Inversions: 3',
            whyItWorks: 'Whenever `R[j] < L[i]`, every remaining item `L[i..end]` exceeds `R[j]`, counting `(n1 - i)` inversions at once in `O(n log n)` total time.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'L[i] <= R[j]', meaning: 'Using `<=` preserves stability (equal keys keep original left-before-right order)' },
          { symbol: '(3n/2) - 2', meaning: 'Exact worst-case comparisons for D&C `MaxMin` (vs `2n - 2` straightforward)' },
        ],
        rememberHook:
          'Merge Sort = Stable & guaranteed `O(n log n)` with `O(n)` buffer; QuickSort = In-place `O(log n)` stack but `O(n²)` worst case without pivot randomization.',
        checkQuestion: 'Why does `L[i] <= R[j]` guarantee Merge Sort stability, and how does Merge Sort count array inversions in `O(n log n)`? Ready for Topic 3?',
      },
      {
        title: '3. Strassen Matrix Multiplication (7 Multiplications)',
        subtopics: ['Naive O(N^3) vs 8-Call Block D&C', 'Strassen 7 Products P1..P7', 'Quadrant Recombination C11..C22', 'Master Theorem 7T(N/2) + O(N^2)', 'Exponent log2(7) = 2.8074', 'Padding & Floating-Point Trade-Offs'],
        analogy:
          'Multiplying two 2x2 sub-blocks normally calls for 8 recursive matrix multiplications (`ae+bg`, `af+bh`, `ce+dg`, `cf+dh`). Volker Strassen found 7 clever add-then-multiply formulas (`P1..P7`) that trade cheap `O(N²)` additions for 1 fewer expensive recursion.',
        explanation:
          'Both the standard triple loop and naive 8-call block D&C (`T(N) = 8T(N/2) + Theta(N²)`) run in `Theta(N³)` because `N^(log_2 8) = N³`. Strassen partitions each `N x N` matrix into four `(N/2) x (N/2)` quadrants (`A = [a b; c d]`, `B = [e f; g h]`) and computes only **7 recursive products**: `P1 = a(f - h)`, `P2 = (a + b)h`, `P3 = (c + d)e`, `P4 = d(g - e)`, `P5 = (a + d)(e + h)`, `P6 = (b - d)(g + h)`, `P7 = (a - c)(e + f)`. Recombining gives `C11 = P5 + P4 - P2 + P6`, `C12 = P1 + P2`, `C21 = P3 + P4`, `C22 = P1 + P5 - P3 - P7`. Because `T(N) = 7T(N/2) + Theta(N²)`, Master Theorem Case 1 drops runtime to `Theta(N^(log_2 7)) = Theta(N^2.8074)` (`O(N²)` workspace per level). Edge cases and practical caveats: odd/non-power-of-two dimensions require zero-padding to the next power of 2 (or peeling last rows/cols), high constant factor from 18 matrix additions/subtractions makes Strassen slower than tiled `O(N³)` loops for small `N`, and subtracting large blocks worsens floating-point rounding error.',
        snippet: `// Strassen 2x2 block recombination from 7 sub-products P1..P7:
// C11 = P5 + P4 - P2 + P6   |   C12 = P1 + P2
// C21 = P3 + P4             |   C22 = P1 + P5 - P3 - P7
// Complexity: T(N) = 7T(N/2) + O(N^2) => O(N^log2(7)) = O(N^2.8074)`,
        examples: [
          {
            label: 'Normal Trace: 2x2 Strassen 7-Product Verification',
            code: `#include <iostream>
using namespace std;

int main() {
    int a=1, b=2, c=3, d=4, e=5, f=6, g=7, h=8;
    int P1 = a*(f-h), P2 = (a+b)*h, P3 = (c+d)*e, P4 = d*(g-e);
    int P5 = (a+d)*(e+h), P6 = (b-d)*(g+h), P7 = (a-c)*(e+f);
    int C11 = P5 + P4 - P2 + P6, C12 = P1 + P2;
    int C21 = P3 + P4,           C22 = P1 + P5 - P3 - P7;
    cout << C11 << " " << C12 << "\\n" << C21 << " " << C22 << "\\n";
    return 0;
}`,
            expectedOutput: '19 22\n43 50',
            whyItWorks: 'Seven scalar products `P1..P7` reconstruct exact `[[1,2],[3,4]] * [[5,6],[7,8]] = [[19,22],[43,50]]` with 7 multiplications instead of 8.',
          },
          {
            label: 'Edge / Trap Case: Zero-Padding Non-Power-of-Two Matrix (3x3 -> 4x4)',
            code: `#include <iostream>
#include <vector>
using namespace std;

int nextPow2(int n) { int p = 1; while (p < n) p <<= 1; return p; }

int main() {
    int n = 3, m = nextPow2(n);
    vector<vector<int> > A(m, vector<int>(m, 0));
    A[0][0] = 2; A[1][1] = 3; A[2][2] = 4;
    cout << "Padded size=" << m << "x" << m << " padCorner=" << A[3][3] << "\\n";
    return 0;
}`,
            expectedOutput: 'Padded size=4x4 padCorner=0',
            whyItWorks: 'Zero-padding `3x3` matrices to `4x4` guarantees exact `N / 2` splits at every recursion level without changing top-left `3x3` output values.',
          },
          {
            label: 'Interview Scenario: Hybrid Crossover Threshold for Cache Efficiency',
            code: `#include <iostream>
using namespace std;

int mulOpsStrassen(int n, int threshold) {
    if (n <= threshold) return n * n * n; // base O(N^3) loop hits L1 cache
    return 7 * mulOpsStrassen(n / 2, threshold);
}

int main() {
    cout << "Pure naive(64)=" << 64*64*64
         << " Hybrid(threshold=16)=" << mulOpsStrassen(64, 16) << "\\n";
    return 0;
}`,
            expectedOutput: 'Pure naive(64)=262144 Hybrid(threshold=16)=200704',
            whyItWorks: 'Stopping Strassen recursion at a cache-friendly threshold avoids excessive sub-matrix allocations and additions on small blocks while keeping asymptotic gains on huge `N`.',
          },
        ],
        symbolBreakdown: [
          { symbol: '7T(N/2)', meaning: 'Reducing branching factor `8 -> 7` shrinks exponent from `log2(8)=3` to `log2(7)=2.8074`' },
          { symbol: 'C11..C22', meaning: 'Reconstructs all 4 quadrants purely by adding/subtracting the 7 products `P1..P7`' },
        ],
        rememberHook:
          'Naive = 8 calls -> `N^(log2 8) = N^3`. Strassen = 7 calls -> `N^(log2 7) = N^2.8074`!',
        checkQuestion: 'Why does reducing recursive sub-calls from `8` to `7` beat `O(N^3)` asymptotically, yet why do real libraries switch back to naive loops for small matrices? Ready for Topic 4?',
      },
      {
        title: '4. Closest Pair of Points & Convex Hull (Graham / Jarvis / D&C)',
        subtopics: ['Closest Pair Divide & Strip Filter', '7-Point Geometric Strip Bound', 'Graham Scan O(n log n) Left-Turn Stack', 'Jarvis March O(nh) Gift Wrapping', 'D&C Hull Upper & Lower Bridges', 'Collinear & Degenerate Input Edge Cases'],
        analogy:
          'Shrink-wrapping nails on a wooden board touches only the outer rim nails (Convex Hull); air-traffic radar splits airspace down the middle and cross-checks only planes inside a narrow center corridor of width `2*d` (Closest Pair).',
        explanation:
          'For **Closest Pair of Points**, sort by `x`, split at `P[n/2]`, recursively compute `d = min(dl, dr)`, collect points with `|x - x_mid| < d` into `strip[]`, and sort `strip[]` by `y`: inside any `d x 2d` box split by the midline, each half-square of side `d/2` can hold at most 1 point (pigeonhole principle), so each point only checks at most **7 subsequent `y`-neighbors** (`O(n)` strip scan -> `O(n log n)` total with pre-sorted `y`, or `O(n log² n)` if re-sorting inside). Watch `n <= 3` base brute-force and duplicate points (`d = 0`). For **2D Convex Hull**: **Graham Scan** picks the lowest-left anchor, sorts by polar angle (`O(n log n)`), and pushes onto a stack while popping any right/collinear turn (`cross(p, q, r) <= 0`); **Jarvis March** (Gift Wrapping) steps counter-clockwise around outer vertices in `O(n * h)` (`h` = hull size — faster than Graham when `h` is tiny, `O(n²)` when all `n` points sit on a circle); **Divide & Conquer Hull** merges non-overlapping left and right circular hulls via **upper and lower tangent bridges** in `O(n log n)`. Use `long long` inside cross products to avoid 32-bit overflow!',
        snippet: `// Cross product orientation check (p -> q -> r) for Graham Scan:
// > 0 : Counter-Clockwise (Left turn - KEEP on hull stack)
// <= 0: Clockwise / Collinear (Right turn - POP previous point)
long long cross(long long px, long long py, long long qx, long long qy, long long rx, long long ry) {
    return (qx - px) * (ry - py) - (qy - py) * (rx - px);
}`,
        examples: [
          {
            label: 'Normal Trace: Monotone Chain / Graham Left-Turn Convex Hull',
            code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Pt { long long x, y; };
long long cross(Pt p, Pt q, Pt r) { return (q.x - p.x)*(r.y - p.y) - (q.y - p.y)*(r.x - p.x); }

int main() {
    vector<Pt> pts = {{0,0}, {2,0}, {1,1}, {2,2}, {0,2}}, hull;
    sort(pts.begin(), pts.end(), [](Pt a, Pt b){ return a.x < b.x || (a.x == b.x && a.y < b.y); });
    for (auto p : pts) {
        while (hull.size() >= 2 && cross(hull[hull.size()-2], hull.back(), p) <= 0) hull.pop_back();
        hull.push_back(p);
    }
    int t = hull.size() + 1;
    for (int i = (int)pts.size() - 2; i >= 0; i--) {
        while ((int)hull.size() >= t && cross(hull[hull.size()-2], hull.back(), pts[i]) <= 0) hull.pop_back();
        hull.push_back(pts[i]);
    }
    hull.pop_back();
    cout << "Hull vertices: " << hull.size() << " (interior (1,1) dropped)\\n";
    return 0;
}`,
            expectedOutput: 'Hull vertices: 4 (interior (1,1) dropped)',
            whyItWorks: 'The `cross <= 0` pop condition discards interior point `(1, 1)` and keeps strictly the 4 outer corners of the `2x2` square in `O(n log n)`.',
          },
          {
            label: 'Edge / Trap Case: Closest Pair Cross-Midline Strip & 64-Bit Cross Guard',
            code: `#include <iostream>
#include <cmath>
using namespace std;

int main() {
    // Left half best d=10, Right half best d=10, yet cross-midline pair (4,0)-(6,0) is d=2!
    double dl = 10.0, dr = 10.0, d = min(dl, dr);
    double stripDist = hypot(6.0 - 4.0, 0.0 - 0.0);
    d = min(d, stripDist);
    long long bigCross = (1000000LL) * (1000000LL); // overflows 32-bit int!
    cout << "Closest d=" << d << " bigCrossOK=" << (bigCross > 0) << "\\n";
    return 0;
}`,
            expectedOutput: 'Closest d=2 bigCrossOK=1',
            whyItWorks: 'Checking the `2*d` strip around `x_mid = 5` catches the `(4, 0)-(6, 0)` pair missed by left and right halves independently, and `long long` prevents overflow.',
          },
          {
            label: 'Interview Scenario: Jarvis March O(nh) vs Graham Scan O(n log n) Comparison',
            code: `#include <iostream>
using namespace std;

int main() {
    int n = 1024;
    int grahamOps = n * 10; // ~ n * log2(n)
    int jarvisTriangle = n * 3, jarvisCircle = n * n;
    cout << "Triangle h=3 -> Jarvis(" << jarvisTriangle << ") < Graham(" << grahamOps
         << "); Circle h=n -> Jarvis(" << jarvisCircle << ")\\n";
    return 0;
}`,
            expectedOutput: 'Triangle h=3 -> Jarvis(3072) < Graham(10240); Circle h=n -> Jarvis(1048576)',
            whyItWorks: 'Jarvis March depends linearly on output hull size `h`, making it `O(n)` when `h` is constant yet quadratic `O(n²)` when all points sit on the hull.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'At most 7 points', meaning: 'Max points inside a `d x 2d` rectangle separated by at least `d` in each half-plane' },
          { symbol: 'O(nh)', meaning: 'Jarvis March wrapping runtime: fast when hull `h` is tiny, `O(n²)` on a circle (`h = n`)' },
          { symbol: 'Upper & Lower Bridges', meaning: 'Tangent lines stitching left & right hulls in D&C Convex Hull' },
        ],
        rememberHook:
          'Closest Pair strip = Check at most 7 `y`-neighbors! Hull Trio = Graham (`O(n log n)` stack), Jarvis (`O(nh)` wrap), D&C (upper/lower bridge).',
        checkQuestion: 'Why do you only need to inspect at most 7 subsequent points in the Closest Pair `y`-sorted strip, and when does Jarvis March beat Graham Scan? Ready for the memory hooks and challenge?',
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
        subtopics: ['5 Greedy Design Components', 'Greedy-Choice & Optimal Substructure', 'Fractional Knapsack Value/Weight Sort', 'Exact Cross-Multiplication Comparator', 'O(n log n) Time & O(1) Extra Space', 'Why Greedy Fails 0/1 Knapsack'],
        analogy:
          'Gold dust can be poured out by the gram (Fractional Knapsack -> always scoop the highest price-per-gram dust first!), whereas sealed laptops cannot be sawed in half (0/1 Knapsack -> Greedy leaves awkward leftover gap space!).',
        explanation:
          'A **Greedy Algorithm** builds a solution step by step using five components: Candidate Set, Selection Function, Feasibility Check, Objective Function, and Solution Check. Each choice is feasible, locally optimal, and irrevocable (never backtracks). Greedy guarantees a global optimum ONLY when BOTH the **Greedy-Choice Property** (some optimal solution contains the first greedy choice) and **Optimal Substructure** hold. In **Fractional Knapsack**, items can be split (`0 <= x_i <= 1`): compute density `v_i / w_i`, sort items descending in `O(n log n)` (using exact 64-bit integer cross-multiplication `(long long)a.v * b.w > (long long)b.v * a.w` so integer division does not truncate ratios!), then pack full items while `w_i <= rem` and take fraction `rem / w_i` of the first item that overflows, stopping in `O(n)` (`O(n log n)` total time, `O(1)` auxiliary space). Edge cases: `W == 0` (profit `0`), `sum(w_i) <= W` (take everything), and **0/1 Knapsack** where Greedy FAILS (e.g., `W = 50` with `(w=10,v=60), (20,100), (30,120)`: ratio-first picks `10 + 20 = 160` plus unused `20` gap instead of `20 + 30 = 220`!).',
        snippet: `// Sort items descending by value/weight ratio without floating-point rounding bugs:
// (itemA.value / itemA.weight) > (itemB.value / itemB.weight)
// Cross-multiply cleanly: (long long)a.v * b.w > (long long)b.v * a.w`,
        examples: [
          {
            label: 'Normal Trace: Fractional Knapsack Descending Ratio Sort & Partial Slice',
            code: `#include <iostream>
#include <vector>
#include <algorithm>
#include <iomanip>
using namespace std;

struct Item { int w, v; };

int main() {
    vector<Item> it = {{18, 25}, {15, 24}, {10, 15}};
    int W = 20;
    sort(it.begin(), it.end(), [](Item a, Item b){ return (long long)a.v * b.w > (long long)b.v * a.w; });
    double prof = 0.0;
    for (auto x : it) {
        if (x.w <= W) { prof += x.v; W -= x.w; }
        else { prof += (double)x.v * W / x.w; break; }
    }
    cout << fixed << setprecision(2) << prof << "\\n";
    return 0;
}`,
            expectedOutput: '31.50',
            whyItWorks: 'Ratios `1.60 > 1.50 > 1.39` pick item `(15, 24)` completely and `5/10` of `(10, 15)` for exact optimal `31.50`.',
          },
          {
            label: 'Edge / Trap Case: Greedy Ratio Failure on 0/1 Whole-Item Knapsack',
            code: `#include <iostream>
using namespace std;

int main() {
    // W = 50; items: (10,60 ratio 6), (20,100 ratio 5), (30,120 ratio 4)
    int greedy01 = 60 + 100;  // takes 10+20=30 kg; 30 kg item does not fit remaining 20 kg!
    int optimal01 = 100 + 120; // skips ratio-6 item to fill all 50 kg (20+30)!
    cout << "Greedy 0/1=" << greedy01 << " vs True Optimal=" << optimal01 << "\\n";
    return 0;
}`,
            expectedOutput: 'Greedy 0/1=160 vs True Optimal=220',
            whyItWorks: 'When items cannot be fractured, taking the highest-ratio item `(10, 60)` strands `20` units of capacity unusable, proving 0/1 Knapsack needs DP or Branch & Bound.',
          },
          {
            label: 'Interview Scenario: Activity Selection by Earliest Finish Time O(n log n)',
            code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<pair<int,int> > act = {{1, 4}, {3, 5}, {0, 6}, {5, 7}, {8, 9}}; // {start, end}
    sort(act.begin(), act.end(), [](auto a, auto b){ return a.second < b.second; });
    int picked = 0, lastEnd = -1;
    for (auto [s, e] : act) {
        if (s >= lastEnd) { picked++; lastEnd = e; }
    }
    cout << "Max non-overlapping activities: " << picked << "\\n";
    return 0;
}`,
            expectedOutput: 'Max non-overlapping activities: 3',
            whyItWorks: 'Picking the activity that finishes earliest (`1..4`, `5..7`, `8..9`) maximizes remaining timeline for future intervals (`O(n log n)`).',
          },
        ],
        symbolBreakdown: [
          { symbol: '0 <= x_i <= 1', meaning: 'Fraction taken of item `i` in Fractional Knapsack (`0/1` restricts `x_i` to `{0, 1}`)' },
          { symbol: 'a.v * b.w > b.v * a.w', meaning: 'Exact integer comparison of value-to-weight ratios without rounding error' },
        ],
        rememberHook:
          'Dust/Sugar/Oil = Fractional = Greedy ratio sort `O(n log n)`. Bricks/Laptops = 0/1 = NOT Greedy (needs DP)!',
        checkQuestion: 'Why does cross-multiplying `a.v * b.w > b.v * a.w` beat floating-point or `int` division, and why does Greedy fail 0/1 Knapsack? Ready for Topic 2?',
      },
      {
        title: '2. Huffman Coding & Prefix-Free Compression Trees',
        subtopics: ['Fixed-Length vs Variable-Length Encoding', 'Prefix-Free Leaf Property', 'Min-Priority Queue n - 1 Merges', 'Weighted Path Cost B(T) = sum(f * depth)', 'O(n log n) Complexity Derivation', 'Single-Symbol Edge Case'],
        analogy:
          'In English text, `e` appears constantly while `z` is rare: give `e` a 1-bit shortcut (`0`) and `z` a longer code (`1100`), AND place every character strictly at a tree LEAF so no codeword is ever the prefix of another!',
        explanation:
          'Fixed-width encoding of `n` unique symbols requires `ceil(log2 n)` bits per symbol regardless of skew. **Prefix-Free Codes** guarantee no codeword forms the prefix of any other codeword, allowing instantaneous left-to-right decoding (`0` = left child, `1` = right child) with zero delimiter bits. **Huffman Algorithm** inserts all `n` character-frequency pairs into a **Min-Heap** `Q`, then loops `n - 1` times: extract the two lowest-frequency nodes `x` and `y`, allocate an internal node `z` with `z.freq = x.freq + y.freq` (`z.left = x`, `z.right = y`), and push `z` back into `Q`. Total work is `O(n)` build + `(n - 1)` pairs of `O(log n)` heap pops/pushes = **`O(n log n)` time** (`O(n)` tree space; `O(n)` time if frequencies arrive pre-sorted using two queues!). Total encoded length equals `B(T) = sum(freq(c) * depth(c))`. Edge case: if the input has only `n = 1` unique symbol, assign a 1-bit code `"0"` (`depth = 1`) instead of an empty 0-bit string!',
        snippet: `// Huffman Cost Check (Example: a:45, b:13, c:12, d:16, e:9, f:5)
// Fixed 3-bit cost = 100k * 3 = 300,000 bits
// Huffman lengths: a=1(0), c=3(100), b=3(101), d=3(111), f=4(1100), e=4(1101)
// Huffman bits = (45*1 + 13*3 + 12*3 + 16*3 + 9*4 + 5*4) * 1000 = 224,000 bits (~25% saved!)`,
        examples: [
          {
            label: 'Normal Trace: Computing Optimal Huffman Bit Cost via Min-Heap',
            code: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    int freqs[] = {45, 13, 12, 16, 9, 5};
    priority_queue<int, vector<int>, greater<int> > pq(freqs, freqs + 6);
    int totalBits = 0;
    while (pq.size() > 1) {
        int x = pq.top(); pq.pop();
        int y = pq.top(); pq.pop();
        totalBits += x + y; // every merge pushes leaves 1 bit deeper!
        pq.push(x + y);
    }
    cout << "Optimal total bits (x1000): " << totalBits << "\\n";
    return 0;
}`,
            expectedOutput: 'Optimal total bits (x1000): 224',
            whyItWorks: 'Each internal merge cost `x + y` equals the sum of leaf frequencies below it, so summing all `n - 1` merge weights equals `sum(f(c) * depth(c)) = 224`!',
          },
          {
            label: 'Edge / Trap Case: Single Unique Character Alphabet (n = 1)',
            code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int uniqueChars = 1, countA = 10;
    string codeA = (uniqueChars == 1) ? "0" : "";
    cout << "Code='" << codeA << "' Bits=" << (countA * (int)codeA.size()) << "\\n";
    return 0;
}`,
            expectedOutput: "Code='0' Bits=10",
            whyItWorks: 'With 1 unique symbol, the merge loop runs `0` times leaving a 0-depth root; explicitly assigning `"0"` ensures each occurrence emits 1 decodable bit.',
          },
          {
            label: 'Interview Scenario: Prefix-Free Bitstream Decoding Walkthrough',
            code: `#include <iostream>
#include <string>
using namespace std;

struct HNode { char ch; HNode *l, *r; };

int main() {
    HNode f{'f',NULL,NULL}, e{'e',NULL,NULL}, fe{'*',&f,&e}, a{'a',NULL,NULL}, root{'*',&a,&fe};
    string bits = "0110"; // a=0, f=10, e=11 -> "0"='a', "11"='e', "0"='a'
    HNode* cur = &root;
    for (char b : bits) {
        cur = (b == '0') ? cur->l : cur->r;
        if (!cur->l && !cur->r) { cout << cur->ch; cur = &root; }
    }
    return 0;
}`,
            expectedOutput: 'aea',
            whyItWorks: 'Because valid characters sit strictly at leaves (`!cur->l && !cur->r`), bitstreams decode deterministically left-to-right in `O(bits)` time with zero ambiguity.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'n - 1 merges', meaning: 'Combining 2 subtrees reduces queue count by `1` each step until `1` root remains' },
          { symbol: 'Prefix-Free', meaning: 'All characters sit ONLY at leaves, never internal ancestors' },
        ],
        rememberHook:
          'Frequent chars = Shallow leaves (short bits). Rare chars = Deep leaves (long bits). Always extract 2 mins from Min-Heap!',
        checkQuestion: 'Why does summing every internal node merge weight `x + y` give the exact Huffman total bit cost `B(T)`, and why must symbols live strictly at leaves? Ready for Topic 3?',
      },
      {
        title: '3. Minimum Spanning Trees: Prim vs Kruskal (Union-Find)',
        subtopics: ['MST Cut Property Proof', 'Prim Single-Tree Growth (Dense O(V^2) / O(E log V))', 'Kruskal Sorted-Forest Approach (Sparse O(E log E))', 'Disjoint Set Path Compression + Rank', 'Self-Loop & Parallel-Edge Handling', 'Tie-Breaking & Multiple Valid MSTs'],
        analogy:
          'Prim builds ONE connected spiderweb outward from a chosen starting vertex; Kruskal gathers a forest of cheap disconnected twigs anywhere on the map and rejects any twig whose endpoints already connect via Union-Find.',
        explanation:
          'Both **Prim** and **Kruskal** greedily build a Minimum Spanning Tree of `|V| - 1` edges with identical optimal total weight (distinct MST shapes can exist only when edge weights tie). Why are both greedy choices safe? By the **Cut Property**, for any split `(S, V - S)` of the graph, the minimum-weight edge crossing between `S` and `V - S` can always be included in some MST. **Prim Algorithm** grows `S` starting from one seed vertex by repeatedly picking the lightest edge leaving `S` (`O(V²)` with an array/matrix for dense graphs `E ~ V²`, or `O(E log V)` with a min-heap). **Kruskal Algorithm** ignores self-loops (`u == v`), keeps the cheapest among parallel edges automatically via sorting all `E` edges in `O(E log E)` time, and merges components when `findRoot(u) != findRoot(v)` using Disjoint Set **Union-Find** with path compression (and union by rank/size) in near-`O(1)` amortized time per edge — ideal for sparse graphs (`E ~ V`). Stop early once `edgesUsed == V - 1`!',
        snippet: `int findRoot(int parent[], int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]]; // path compression halving
        x = parent[x];
    }
    return x;
}
// Kruskal loop stops early as soon as edgesUsed == V - 1`,
        examples: [
          {
            label: 'Normal Trace: Kruskal Union-Find With Path Halving & Early Stop',
            code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Edge { int u, v, w; };
int findR(int p[], int x) { while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; } return x; }

int main() {
    int V = 4, p[4] = {0, 1, 2, 3}, cost = 0, used = 0;
    vector<Edge> E = {{0,1,1}, {1,2,2}, {0,2,3}, {2,3,4}, {0,3,5}};
    sort(E.begin(), E.end(), [](Edge a, Edge b){ return a.w < b.w; });
    for (auto e : E) {
        int ru = findR(p, e.u), rv = findR(p, e.v);
        if (ru != rv) { p[ru] = rv; cost += e.w; if (++used == V - 1) break; }
    }
    cout << "MST=" << cost << " edges=" << used << "\\n";
    return 0;
}`,
            expectedOutput: 'MST=7 edges=3',
            whyItWorks: 'Edges `(0,1,1)`, `(1,2,2)`, and `(2,3,4)` span all 4 vertices while skipping `(0,2,3)` and breaking early before inspecting `(0,3,5)`.',
          },
          {
            label: 'Edge / Trap Case: Self-Loops & Parallel Edges Filtered Automatically',
            code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Edge { int u, v, w; };
int findR(int p[], int x) { return p[x] == x ? x : (p[x] = findR(p, p[x])); }

int main() {
    int p[2] = {0, 1}, cost = 0;
    vector<Edge> E = {{0,0,1}, {0,1,9}, {0,1,4}}; // self-loop w=1, parallel w=9 & w=4!
    sort(E.begin(), E.end(), [](Edge a, Edge b){ return a.w < b.w; });
    for (auto e : E) {
        int ru = findR(p, e.u), rv = findR(p, e.v);
        if (ru != rv) { p[ru] = rv; cost += e.w; }
    }
    cout << "Clean MST=" << cost << "\\n";
    return 0;
}`,
            expectedOutput: 'Clean MST=4',
            whyItWorks: '`findR(0) == findR(0)` rejects the self-loop `(0,0,1)`, and sorting selects parallel edge `4` first so `9` is rejected as a cycle!',
          },
          {
            label: 'Interview Scenario: Min Cost to Connect Points (Dense V=4 Prim Scan O(V^2))',
            code: `#include <iostream>
#include <vector>
#include <cstdlib>
using namespace std;

int main() {
    int x[] = {0, 2, 3, 5}, y[] = {0, 2, 10, 2}, V = 4;
    vector<int> minE(V, 1e9); vector<bool> vis(V, false);
    minE[0] = 0; int total = 0;
    for (int step = 0; step < V; step++) {
        int u = -1;
        for (int i = 0; i < V; i++) if (!vis[i] && (u == -1 || minE[i] < minE[u])) u = i;
        vis[u] = true; total += minE[u];
        for (int v = 0; v < V; v++) {
            int d = abs(x[u] - x[v]) + abs(y[u] - y[v]);
            if (!vis[v] && d < minE[v]) minE[v] = d;
        }
    }
    cout << "Manhattan MST=" << total << "\\n";
    return 0;
}`,
            expectedOutput: 'Manhattan MST=15',
            whyItWorks: 'On complete geometric graphs (`E = V*(V-1)/2`), `O(V²)` Prim avoids building/sorting `O(V²)` edges (`O(V² log V)`) and runs in `O(V²)` time and `O(V)` space.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'FIND-SET(u) != FIND-SET(v)', meaning: 'Prevents adding any edge that closes a cycle inside the growing MST forest' },
          { symbol: 'Prim (Dense) vs Kruskal (Sparse)', meaning: 'Prim keeps 1 connected tree; Kruskal maintains disjoint forest components' },
        ],
        rememberHook:
          'Kruskal = Sort Edges + Union-Find (Sparse). Prim = Grow 1 Vertex Set via Min-Heap / Array (Dense). Both finish at `V - 1` edges!',
        checkQuestion: 'Why does `O(V^2)` array-based Prim beat Kruskal on a complete graph of `V` points, and how does Union-Find automatically skip self-loops and slower parallel edges? Ready for the memory hooks and challenge?',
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
        subtopics: ['Optimal Substructure & Overlapping Subproblems', '2D Table B[i][w] Take vs Skip', 'Pseudo-Polynomial O(n * W) Complexity', 'Backward Item Traceback Rule', '1D Rolling-Array Backward Loop Trap', 'Zero-Capacity & Heavy-Item Guards'],
        analogy:
          'Imagine packing a suitcase for every integer capacity `0..W`, one item at a time: for item `i`, ask "Is my total value higher leaving item `i` out (`B[i-1][w]`), OR making `w_i` space for it (`v_i + B[i-1][w - w_i]`)?"',
        explanation:
          'Dynamic Programming applies whenever a problem satisfies **Optimal Substructure** (optimal solution builds from optimal sub-solutions) and **Overlapping Subproblems** (naive recursion recomputes identical states exponentially, whereas DP caches each `(i, w)` once). Unlike Fractional Knapsack, 0/1 Knapsack forbids splitting items (`x_i` in `{0, 1}`), so Greedy fails. Initialize row `0` and column `0` of `B[n + 1][W + 1]` to `0`. For `i = 1..n` and `w = 1..W`, if `w_i > w`, item `i` cannot fit so copy `B[i - 1][w]`; otherwise set `B[i][w] = max(B[i - 1][w], v_i + B[i - 1][w - w_i])`. Filling takes `O(n * W)` pseudo-polynomial time and space (since `W` is a numeric value, not input bit-length!). To reconstruct chosen items in `O(n)` time, walk backward from `(n, W)`: whenever `B[i][k] != B[i - 1][k]`, item `i` was definitely packed, so record `i` and shrink `k -= w_i`; otherwise skip `i`. Need `O(W)` space? Collapse to a 1D `dp[W + 1]` looping `cap` **backward** from `W` down to `w_i` — looping forward would reuse item `i` multiple times (turning 0/1 into Unbounded Knapsack!).',
        snippet: `// 0/1 Knapsack Traceback from i = n, k = W:
for (int i = n, k = W; i > 0 && k > 0; i--) {
    if (B[i][k] != B[i - 1][k]) {
        chosen.push_back(i);   // item i was packed!
        k -= wt[i - 1];
    }
}`,
        examples: [
          {
            label: 'Normal Trace: 0/1 Knapsack Table + Item Traceback',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n = 3, W = 50, w[] = {10, 20, 30}, v[] = {60, 100, 120};
    vector<vector<int> > B(n + 1, vector<int>(W + 1, 0));
    for (int i = 1; i <= n; i++)
        for (int c = 1; c <= W; c++)
            B[i][c] = (w[i-1] <= c) ? max(B[i-1][c], v[i-1] + B[i-1][c - w[i-1]]) : B[i-1][c];
    cout << "Max=" << B[n][W] << " Items:";
    for (int i = n, k = W; i > 0; i--)
        if (B[i][k] != B[i-1][k]) { cout << " " << i; k -= w[i-1]; }
    return 0;
}`,
            expectedOutput: 'Max=220 Items: 3 2',
            whyItWorks: 'DP skips ratio-best item `1` `(10, 60)` and packs items `2` and `3` `(20 + 30 = 50)` for `220`, and traceback spots both via `B[i][k] != B[i-1][k]`.',
          },
          {
            label: 'Edge / Trap Case: Forward vs Backward Loop in 1D Space-Optimized Knapsack',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int W = 6, w = 2, v = 5;
    vector<int> wrong(W + 1, 0), right(W + 1, 0);
    for (int c = w; c <= W; c++) wrong[c] = max(wrong[c], v + wrong[c - w]); // BUG: reuses item!
    for (int c = W; c >= w; c--) right[c] = max(right[c], v + right[c - w]); // SAFE: 0/1 only!
    cout << "Forward(unbounded)=" << wrong[W] << " Backward(0/1)=" << right[W] << "\\n";
    return 0;
}`,
            expectedOutput: 'Forward(unbounded)=15 Backward(0/1)=5',
            whyItWorks: 'Looping `c` backward reads `right[c - w]` strictly from the previous item row; looping forward reads values already updated by the current item.',
          },
          {
            label: 'Interview Scenario: Partition Equal Subset Sum via 1D Boolean DP',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> a = {1, 5, 11, 5};
    int sum = 22, target = sum / 2;
    vector<bool> dp(target + 1, false); dp[0] = true;
    for (int x : a) for (int c = target; c >= x; c--) dp[c] = dp[c] || dp[c - x];
    cout << "Can partition equally? " << dp[target] << "\\n";
    return 0;
}`,
            expectedOutput: 'Can partition equally? 1',
            whyItWorks: 'Equal partition reduces directly to 0/1 Knapsack subset sum with capacity `totalSum / 2`, returning `true` because `1 + 5 + 5 = 11`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'B[i][k] != B[i-1][k]', meaning: 'Proves max profit at row `i` could not have been achieved without item `i`' },
          { symbol: 'O(n * W)', meaning: 'Pseudo-polynomial: linear in item count `n` and integer capacity `W`' },
        ],
        rememberHook:
          'Item DP row = Take (`v_i + B[i-1][w-w_i]`) vs Skip (`B[i-1][w]`). 1D optimization MUST loop capacity `W` BACKWARD!',
        checkQuestion: 'Why is `O(n * W)` called pseudo-polynomial, and why does a 1D rolling-array 0/1 Knapsack loop capacity `W` backward instead of forward? Ready for Topic 2?',
      },
      {
        title: '2. Longest Common Subsequence (LCS) + O(m+n) Traceback',
        subtopics: ['Subsequence vs Contiguous Substring', 'Why Brute Force Is Exponential O(2^m)', '2D Table c[m+1][n+1] Recurrence', 'Diagonal Match vs Up/Left Mismatch', 'O(m + n) Arrow Traceback', 'Space Compression & Edit Distance'],
        analogy:
          'Compare two DNA strands `X` and `Y` cell-by-cell on a grid: when letters MATCH (`X[i]==Y[j]`), step diagonally `+1` and keep the letter; when they DIFFER, carry forward the better score from above or left.',
        explanation:
          'A **subsequence** preserves relative left-to-right order without requiring contiguous characters (unlike a substring). Brute-forcing all `2^m` subsequences of `X` (`O(n * 2^m)`) explodes quickly, whereas DP solves prefixes `(i, j)` in **`O(m * n)` time and space** (`m = |X|`, `n = |Y|`). Initialize row `0` and column `0` (`c[0][j] = c[i][0] = 0` for empty prefix). Transition: if `X[i - 1] == Y[j - 1]`, extend the prior prefix diagonal `c[i][j] = c[i - 1][j - 1] + 1`; otherwise drop one character from either string, `c[i][j] = max(c[i - 1][j], c[i][j - 1])`. To reconstruct the actual LCS string in **`O(m + n)` time**, start at `(m, n)`: if `X[i - 1] == Y[j - 1]`, prepend `X[i - 1]` and step `(i - 1, j - 1)`; else move to whichever of `(i - 1, j)` or `(i, j - 1)` holds the larger value. Edge cases: empty string (`m == 0` or `n == 0` -> `0`) and zero common characters (`""`). If only length is needed, rolling 2 rows shrinks space to `O(min(m, n))`.',
        snippet: `// LCS recurrence on 1-based DP indices for strings X (len m) and Y (len n):
if (X[i - 1] == Y[j - 1]) c[i][j] = c[i - 1][j - 1] + 1;   // diagonal match!
else c[i][j] = (c[i - 1][j] >= c[i][j - 1]) ? c[i - 1][j] : c[i][j - 1];`,
        examples: [
          {
            label: 'Normal Trace: LCS Table Fill & O(m + n) String Reconstruction',
            code: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    string X = "ABCB", Y = "BDCAB";
    int m = X.size(), n = Y.size();
    vector<vector<int> > c(m + 1, vector<int>(n + 1, 0));
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            c[i][j] = (X[i-1] == Y[j-1]) ? c[i-1][j-1] + 1 : max(c[i-1][j], c[i][j-1]);
    string lcs; int i = m, j = n;
    while (i > 0 && j > 0) {
        if (X[i-1] == Y[j-1]) { lcs.push_back(X[i-1]); i--; j--; }
        else if (c[i-1][j] >= c[i][j-1]) i--; else j--;
    }
    reverse(lcs.begin(), lcs.end());
    cout << "Len=" << c[m][n] << " LCS=" << lcs << "\\n";
    return 0;
}`,
            expectedOutput: 'Len=3 LCS=BCB',
            whyItWorks: 'Diagonal matches accumulate `3` and walking backward from `(4, 5)` recovers `"BCB"` in reverse before reversing in `O(m + n)`.',
          },
          {
            label: 'Edge / Trap Case: Subsequence (Non-Contiguous) vs Substring & Disjoint Input',
            code: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

int lcsLen(const string& a, const string& b) {
    int m = a.size(), n = b.size();
    vector<int> prev(n + 1, 0), cur(n + 1, 0);
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++)
            cur[j] = (a[i-1] == b[j-1]) ? prev[j-1] + 1 : max(prev[j], cur[j-1]);
        prev.swap(cur);
    }
    return prev[n];
}

int main() {
    cout << "Gapped=" << lcsLen("ACE", "ABCDE") << " Disjoint=" << lcsLen("XYZ", "ABC") << "\\n";
    return 0;
}`,
            expectedOutput: 'Gapped=3 Disjoint=0',
            whyItWorks: 'Rolling 2 rows computes LCS length in `O(n)` space: `"ACE"` skips `B` and `D` cleanly (`3`), while disjoint strings return `0`.',
          },
          {
            label: 'Interview Scenario: Minimum Deletions + Insertions to Convert X -> Y',
            code: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    string X = "heap", Y = "pea";
    int m = X.size(), n = Y.size();
    vector<vector<int> > c(m + 1, vector<int>(n + 1, 0));
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            c[i][j] = (X[i-1] == Y[j-1]) ? c[i-1][j-1] + 1 : max(c[i-1][j], c[i][j-1]);
    int lcs = c[m][n]; // "ea" (len 2)
    cout << "Deletions=" << (m - lcs) << " Insertions=" << (n - lcs) << "\\n";
    return 0;
}`,
            expectedOutput: 'Deletions=2 Insertions=1',
            whyItWorks: 'Keeping the LCS `"ea"` intact minimizes edits: delete `h, p` (`4 - 2 = 2`) and insert `p` (`3 - 2 = 1`).',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Diagonal + 1', meaning: 'Matching pair extends the LCS of prefixes `X[1..i-1]`, `Y[1..j-1]` by `1`' },
          { symbol: 'O(m*n) / O(m+n)', meaning: 'Table fill takes `O(mn)`; arrow traceback collects actual LCS string in `O(m+n)`' },
        ],
        rememberHook:
          'Same letter -> Diagonal + 1! Different -> `max(Up, Left)`. Used in DNA alignment and Unix `diff`!',
        checkQuestion: 'How does LCS differ from Longest Common Substring in its mismatch transition, and why does traceback run in `O(m + n)` instead of `O(m * n)`? Ready for Topic 3?',
      },
      {
        title: '3. Matrix Chain Multiplication (MCM) & Optimal BST (OBST)',
        subtopics: ['Parenthesization Cost Gap (10x+)', 'MCM Interval DP m[i][j] & Split s[i][j]', 'Diagonal Chain-Length Loop Order (l = 2..n)', 'Optimal BST Cost With Subtree Weight Sum', 'O(n^3) Time / O(n^2) Space & Knuth O(n^2)', 'Single-Matrix & Unbalanced Key Edge Cases'],
        analogy:
          'Parenthesizing `(AB)C` vs `A(BC)` changes scalar multiplications from `7,500` to `75,000` (10x slower!), just as placing the most-searched word at a dictionary BST root cuts average lookup depth dramatically.',
        explanation:
          'Both **Matrix Chain Multiplication (MCM)** and **Optimal Binary Search Tree (OBST)** use **Interval DP** over subranges `[i..j]`, filling an upper-triangular `n x n` table diagonally by chain length `l = 2..n` so every shorter subproblem `[i..k]` and `[k + 1..j]` is already solved before `[i..j]` reads them (`O(n³)` time, `O(n²)` space). In **MCM**, matrices `A_1..A_n` have dimensions `p[i - 1] x p[i]` (`p` has length `n + 1`): base `m[i][i] = 0`, and testing split `k` (`i <= k < j`) gives cost `m[i][k] + m[k + 1][j] + p[i - 1] * p[k] * p[j]`, saving optimal split `s[i][j] = k` for recursive parenthesization (watch out: `n = 1` matrix needs `0` multiplications, and `p[i-1]*p[k]*p[j]` can overflow `int` on large dimensions!). In **OBST**, sorted keys `k_1 < ... < k_n` have search frequencies `freq[1..n]`: choosing root `k` (`i <= k <= j`) shifts both subtrees one level deeper, adding `+ sum_{t=i..j} freq[t]` to `cost[i][k - 1] + cost[k + 1][j]` (reducing to `O(n²)` with Knuth\'s root-monotonicity optimization!).',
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
        examples: [
          {
            label: 'Normal Trace: MCM Optimal Scalar Cost & Split Reconstruction',
            code: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

string parens(const vector<vector<int> >& s, int i, int j) {
    if (i == j) return "A" + to_string(i);
    return "(" + parens(s, i, s[i][j]) + parens(s, s[i][j] + 1, j) + ")";
}

int main() {
    int p[] = {10, 100, 5, 50}, n = 3; // A1:10x100, A2:100x5, A3:5x50
    vector<vector<int> > m(n + 1, vector<int>(n + 1, 0)), s(n + 1, vector<int>(n + 1, 0));
    for (int l = 2; l <= n; l++)
        for (int i = 1; i <= n - l + 1; i++) {
            int j = i + l - 1; m[i][j] = 1e9;
            for (int k = i; k < j; k++) {
                int q = m[i][k] + m[k+1][j] + p[i-1]*p[k]*p[j];
                if (q < m[i][j]) { m[i][j] = q; s[i][j] = k; }
            }
        }
    cout << "MinOps=" << m[1][n] << " Order=" << parens(s, 1, n) << "\\n";
    return 0;
}`,
            expectedOutput: 'MinOps=7500 Order=((A1A2)A3)',
            whyItWorks: '`((A1A2)A3)` costs `10*100*5 + 10*5*50 = 7,500` ops, beating `(A1(A2A3))` (`75,000`) by `10x`.',
          },
          {
            label: 'Edge / Trap Case: Single-Matrix Chain (n = 1) & OBST Root Frequency Shift',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    // OBST on sorted keys with frequencies [34, 8, 50] -> root at key 3 (50) saves depth!
    int freq[] = {0, 34, 8, 50}, n = 3;
    vector<vector<int> > C(n + 2, vector<int>(n + 2, 0));
    for (int i = 1; i <= n; i++) C[i][i] = freq[i];
    for (int l = 2; l <= n; l++)
        for (int i = 1; i <= n - l + 1; i++) {
            int j = i + l - 1, wsum = 0; C[i][j] = 1e9;
            for (int t = i; t <= j; t++) wsum += freq[t];
            for (int k = i; k <= j; k++) C[i][j] = min(C[i][j], C[i][k-1] + C[k+1][j] + wsum);
        }
    cout << "SingleMCM=0 | OBST MinCost=" << C[1][n] << "\\n";
    return 0;
}`,
            expectedOutput: 'SingleMCM=0 | OBST MinCost=142',
            whyItWorks: 'Putting key `3 (freq 50)` at depth 1, key `1 (freq 34)` at depth 2, and key `2 (freq 8)` at depth 3 costs `50*1 + 34*2 + 8*3 = 142`, minimizing weighted search depth.',
          },
          {
            label: 'Interview Scenario: Burst Balloons / Optimal Triangulation Interval DP Pattern',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    // Same MCM interval DP pattern: solve shorter ranges [l..r] before wider ones!
    vector<int> b = {1, 3, 1, 5, 8, 1};
    int n = 4;
    vector<vector<int> > dp(n + 2, vector<int>(n + 2, 0));
    for (int len = 1; len <= n; len++)
        for (int l = 1; l <= n - len + 1; l++) {
            int r = l + len - 1;
            for (int k = l; k <= r; k++)
                dp[l][r] = max(dp[l][r], dp[l][k-1] + b[l-1]*b[k]*b[r+1] + dp[k+1][r]);
        }
    cout << "Max burst coins: " << dp[1][n] << "\\n";
    return 0;
}`,
            expectedOutput: 'Max burst coins: 167',
            whyItWorks: 'Choosing the LAST balloon `k` to burst inside `[l..r]` decouples `[l..k-1]` and `[k+1..r]` into independent subintervals just like MCM split `k`!',
          },
        ],
        symbolBreakdown: [
          { symbol: 'p[i-1] * p[k] * p[j]', meaning: 'Cost to multiply left block (`p[i-1] x p[k]`) by right block (`p[k] x p[j]`)' },
          { symbol: '+ sum(p_m)', meaning: 'OBST adds subtree weight sum because left/right subtrees drop `1` level deeper under root `k`' },
        ],
        rememberHook:
          'MCM & OBST both try EVERY split `k` between `i` and `j` in 3 nested loops (length -> start -> split) = `O(n³)`!',
        checkQuestion: 'Why must MCM iterate by increasing chain length `l = 2..n` rather than row-by-row, and why does OBST add `+ sum(freq[i..j])` at each split? Ready for Topic 4?',
      },
      {
        title: '4. Floyd-Warshall All-Pairs Shortest Path (O(V^3))',
        subtopics: ['All-Pairs Shortest Path DP State', 'Why k Loop MUST Be Outermost', 'Negative Edge Weight Support', 'Negative Cycle Detection (dist[i][i] < 0)', 'INF + Negative Edge Overflow Guard', 'O(V^3) Time & O(V^2) Space'],
        analogy:
          'Dijkstra explores from 1 airport; Floyd-Warshall lets every city `k = 0..V-1` take a turn as an allowed layover hub: "Is flying `i -> k -> j` using hubs `{0..k}` cheaper than my best route using only `{0..k-1}`?"',
        explanation:
          '**Floyd-Warshall** computes shortest paths between ALL `(i, j)` vertex pairs in **`O(V³)` time and `O(V²)` space**. Define DP state `dist[k][i][j]` = shortest path from `i` to `j` using intermediate vertices only from `{0..k}`; because stage `k` only reads stage `k - 1`, it compresses in-place to 2D `dist[i][j]`. Initialize `dist[i][i] = 0`, `dist[i][j] = min_edge_weight(i, j)`, and `INF` when no direct edge exists. **Crucial Invariant**: loop `k` MUST sit on the **OUTSIDE** of `i` and `j` — putting `k` inside tests un-settled multi-hop paths prematurely and misses shortcuts! Unlike Dijkstra, Floyd-Warshall supports **negative edge weights** cleanly (simply guard `dist[i][k] != INF && dist[k][j] != INF` so unreachable `INF + (-w)` never looks smaller than `INF` or overflows!). After all `V` phases finish, checking `dist[i][i] < 0` for any `i` detects a **negative-weight cycle**!',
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
        examples: [
          {
            label: 'Normal Trace: All-Pairs Relaxation Through Intermediate Hub k',
            code: `#include <iostream>
using namespace std;

int main() {
    const int INF = 1e9, V = 3;
    int d[3][3] = {{0, 4, 11}, {6, 0, 2}, {3, INF, 0}};
    for (int k = 0; k < V; k++)
        for (int i = 0; i < V; i++)
            for (int j = 0; j < V; j++)
                if (d[i][k] != INF && d[k][j] != INF && d[i][k] + d[k][j] < d[i][j])
                    d[i][j] = d[i][k] + d[k][j];
    cout << "0->2=" << d[0][2] << " 2->1=" << d[2][1] << "\\n";
    return 0;
}`,
            expectedOutput: '0->2=6 2->1=7',
            whyItWorks: 'Hub `k = 1` relaxes `0 -> 1 -> 2` from `11` down to `6`, and hub `k = 0` relaxes `2 -> 0 -> 1` from `INF` down to `3 + 4 = 7`.',
          },
          {
            label: 'Edge / Trap Case: Negative Edge + Negative Cycle Detection (d[i][i] < 0)',
            code: `#include <iostream>
using namespace std;

int main() {
    const int INF = 1e9, V = 3;
    int d[3][3] = {{0, 1, INF}, {INF, 0, -2}, {-1, INF, 0}}; // cycle 0->1->2->0 = -2!
    for (int k = 0; k < V; k++)
        for (int i = 0; i < V; i++)
            for (int j = 0; j < V; j++)
                if (d[i][k] != INF && d[k][j] != INF && d[i][k] + d[k][j] < d[i][j])
                    d[i][j] = d[i][k] + d[k][j];
    bool negCycle = false;
    for (int i = 0; i < V; i++) if (d[i][i] < 0) negCycle = true;
    cout << "Negative cycle? " << negCycle << " (d[0][0]=" << d[0][0] << ")\\n";
    return 0;
}`,
            expectedOutput: 'Negative cycle? 1 (d[0][0]=-2)',
            whyItWorks: 'Every vertex starts with `d[i][i] = 0`; any round-trip dropping `d[i][i]` below `0` proves a negative-weight cycle exists.',
          },
          {
            label: 'Interview Scenario: Transitive Closure / Reachability (Warshall Boolean Matrix)',
            code: `#include <iostream>
using namespace std;

int main() {
    int V = 4;
    int reach[4][4] = {{1,1,0,0}, {0,1,1,0}, {0,0,1,1}, {0,0,0,1}}; // 0->1->2->3
    for (int k = 0; k < V; k++)
        for (int i = 0; i < V; i++)
            for (int j = 0; j < V; j++)
                reach[i][j] = reach[i][j] || (reach[i][k] && reach[k][j]);
    cout << "Can 0 reach 3? " << reach[0][3] << " | Can 3 reach 0? " << reach[3][0] << "\\n";
    return 0;
}`,
            expectedOutput: 'Can 0 reach 3? 1 | Can 3 reach 0? 0',
            whyItWorks: 'Replacing `+` and `<` with `&&` and `||` turns Floyd-Warshall into Warshall\'s Transitive Closure computing full reachability in `O(V³)`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'k loop OUTSIDE i, j', meaning: 'Crucial! Stage `k` computes paths using intermediate vertices in `{0..k}` only' },
          { symbol: 'dist[i][k] != INF', meaning: 'Prevents `INF + negative_edge` false relaxation or `INF + INF` overflow' },
          { symbol: 'dist[i][i] < 0', meaning: 'Diagonal drops negative iff vertex `i` lies on a negative-weight cycle' },
        ],
        rememberHook:
          'Floyd-Warshall = Triple loop with `k` on the OUTSIDE (K-I-J = Keep `k` outside!), `O(V³)`, handles negative edges, `dist[i][i] < 0` catches negative cycles!',
        checkQuestion: 'Why must `k` wrap `i` and `j` in Floyd-Warshall, and how do we guard against `INF` arithmetic bugs and detect negative cycles? Ready for the memory hooks and challenge?',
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
      prompt: 'For 0/1 Knapsack with `W = 5` and 4 items `(w=2,v=3), (w=3,v=4), (w=4,v=5), (w=5,v=6)`, what is `B[4][5]` and which items are selected?',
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
        subtopics: ['State-Space Tree DFS + Feasibility', 'N-Queens Diagonal |dr| == |dc|', 'N=1,2,3,4 Solutions & O(N!) Bound', 'Sum of Subsets Lookahead Pruning O(2^N)', 'Hamiltonian Circuit Closing Edge Check', 'Bitmask O(1) N-Queens Optimization'],
        analogy:
          'Think of Sudoku or a dark maze: place one valid step if `isSafe`, dive deeper recursively, and whenever every branch below hits a dead wall, undo your last placement (backtrack!) and try the next candidate.',
        explanation:
          '**Backtracking** systematically explores a **State-Space Tree** in **DFS** order, pruning invalid partial paths immediately with a **Feasibility Function** instead of generating all brute-force leaves (`O(N!)` or `O(2^N)` worst-case, much faster in practice; `O(N)` call-stack space). In **N-Queens**, place one queen per row `0..N-1`: column `col` is safe iff no earlier row `r < row` shares `board[r] == col` or a diagonal (`abs(r - row) == abs(board[r] - col)`). `N = 1` has `1` solution, `N = 2` and `N = 3` have `0`, and `N = 4` yields `(2, 4, 1, 3)` and `(3, 1, 4, 2)`. In **Sum of Subsets**, sort weights ascending and prune whenever `curSum + w[i] > target` OR `curSum + remainingSum < target` (impossible to reach `target` even taking everything left!). In **Hamiltonian Circuit**, extend path `x[0..k]` along edges to unvisited vertices and require an edge from `x[N - 1]` back to `x[0]` at depth `N`.',
        snippet: `bool isSafe(const vector<int>& board, int row, int col) {
    for (int r = 0; r < row; r++) {
        int c = board[r];
        if (c == col || abs(r - row) == abs(c - col)) return false;
    }
    return true;
}`,
        examples: [
          {
            label: 'Normal Trace: 4-Queens Backtracking Finding All Valid Solutions',
            code: `#include <iostream>
#include <vector>
#include <cstdlib>
using namespace std;

bool ok(const vector<int>& b, int r, int c) {
    for (int i = 0; i < r; i++) if (b[i] == c || abs(i - r) == abs(b[i] - c)) return false;
    return true;
}
void solve(int r, int n, vector<int>& b, int& cnt) {
    if (r == n) { cnt++; return; }
    for (int c = 0; c < n; c++) if (ok(b, r, c)) { b[r] = c; solve(r + 1, n, b, cnt); }
}

int main() {
    vector<int> b(4, -1); int cnt = 0;
    solve(0, 4, b, cnt);
    cout << "4-Queens solutions: " << cnt << "\\n";
    return 0;
}`,
            expectedOutput: '4-Queens solutions: 2',
            whyItWorks: 'Backtracking prunes attacked columns/diagonals early and discovers strictly the two symmetric 4-Queens boards (`2 4 1 3` and `3 1 4 2`).',
          },
          {
            label: 'Edge / Trap Case: Sum of Subsets Bounding & N=2,3 Zero-Solution Check',
            code: `#include <iostream>
#include <vector>
using namespace std;

void subsetSum(const vector<int>& w, int idx, int cur, int rem, int M, int& hits) {
    if (cur == M) { hits++; return; }
    if (idx == (int)w.size() || cur > M || cur + rem < M) return; // dual pruning!
    subsetSum(w, idx + 1, cur + w[idx], rem - w[idx], M, hits);
    subsetSum(w, idx + 1, cur, rem - w[idx], M, hits);
}

int main() {
    vector<int> w = {5, 10, 12, 13, 15, 18}; int hits = 0, rem = 73;
    subsetSum(w, 0, 0, rem, 30, hits);
    cout << "Subsets summing to 30: " << hits << "\\n";
    return 0;
}`,
            expectedOutput: 'Subsets summing to 30: 3',
            whyItWorks: 'Checking `cur > M` and `cur + rem < M` cuts dead branches early and returns all `3` valid subsets (`5+10+15`, `5+12+13`, `12+18`).',
          },
          {
            label: 'Interview Scenario: O(1) Bitmask N-Queens Conflict Check',
            code: `#include <iostream>
using namespace std;

int solveMask(int r, int n, int cols, int d1, int d2) {
    if (r == n) return 1;
    int avail = ((1 << n) - 1) & ~(cols | d1 | d2), total = 0;
    while (avail) {
        int bit = avail & -avail; // lowest set safe column bit
        avail -= bit;
        total += solveMask(r + 1, n, cols | bit, (d1 | bit) << 1, (d2 | bit) >> 1);
    }
    return total;
}

int main() {
    cout << "8-Queens bitmask count: " << solveMask(0, 8, 0, 0, 0) << "\\n";
    return 0;
}`,
            expectedOutput: '8-Queens bitmask count: 92',
            whyItWorks: 'Bitmasks shift diagonals `(d1 | bit) << 1` and `(d2 | bit) >> 1` across rows, checking all conflicts in `O(1)` bitwise CPU instructions.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'abs(r - row) == abs(c - col)', meaning: 'Diagonal attack test: two squares share a diagonal iff `|dr| == |dc|`' },
          { symbol: 'Backtracking vs B&B', meaning: 'Backtracking uses DFS + feasibility (all/valid solutions); B&B uses BFS/LC + bounding (optimization)' },
        ],
        rememberHook:
          'Queen diagonal formula: `|row1 - row2| == |col1 - col2|`! And remember `N = 2` and `N = 3` Queens have `0` solutions.',
        checkQuestion: 'Why can Sum of Subsets prune immediately when `cur + remaining < target`, and how does bitmasking reduce N-Queens `isSafe()` from `O(N)` to `O(1)`? Ready for Topic 2?',
      },
      {
        title: '2. Branch & Bound: Live/E/Dead Nodes, LCBB Knapsack & TSP',
        subtopics: ['Live Node, E-Node & Dead Node', 'FIFO / LIFO / Least-Cost (LCBB) Search', 'Upper Bound c_hat vs Best Solution', '0/1 Knapsack Fractional Bound Pruning', 'TSP Matrix Row/Column Reduction Bound', 'Strict Optimization Pruning Edge Cases'],
        analogy:
          'If your best vacation package found so far costs 500 dollars, and entering Road B already guarantees a minimum toll of 550 dollars even under the most optimistic estimate, kill (prune) Road B right at the gate without walking down it!',
        explanation:
          '**Branch & Bound (B&B)** solves **optimization** problems by maintaining a global best objective (`bestProfit` for max or `bestCost` for min) and pruning any subtree whose optimistic bound cannot beat it. In the state-space tree, a **Live Node** is generated and waiting in the frontier, the **E-Node** is currently expanding its children, and a **Dead Node** is either completely expanded or killed by the **Bounding Function**. Unlike pure DFS Backtracking, **Least-Cost Branch & Bound (LCBB)** uses a **Priority Queue** to expand the most promising Live Node first: for **0/1 Knapsack LCBB**, sort items descending by `v_i / w_i`, compute each node\'s fractional upper bound `bound(u) = u.profit + fractionalFill(W - u.weight)` (and integer lower bound `bestProfit`), and push child `v` ONLY if `v.weight <= W` and `v.bound > bestProfit`. For **Traveling Salesperson (TSP) B&B**, reduce every row and column of the cost matrix so each row/column has a `0`; the sum of subtracted constants gives a tight lower bound at each city transition `(i -> j)`, pruning whenever `bound >= bestTourCost`.',
        snippet: `// 0/1 Knapsack B&B Upper Bound (Fractional completion from current node u):
// bound(u) = u.profit + fractional fill of remaining capacity W - u.weight
// If (v.bound > maxProfit) Q.push(v);   // else KILL (prune) subtree!`,
        examples: [
          {
            label: 'Normal Trace: LCBB 0/1 Knapsack With Priority Queue & Upper-Bound Pruning',
            code: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

struct Node { int lvl, prof, wt; double bnd; };
struct Cmp { bool operator()(const Node& a, const Node& b) const { return a.bnd < b.bnd; } };

double bound(int lvl, int prof, int wt, int n, int W, const int w[], const int v[]) {
    if (wt > W) return 0;
    double b = prof; int rem = W - wt;
    for (int i = lvl; i < n; i++) {
        if (w[i] <= rem) { rem -= w[i]; b += v[i]; }
        else { b += (double)v[i] * rem / w[i]; break; }
    }
    return b;
}

int main() {
    int n = 3, W = 50, w[] = {10, 20, 30}, v[] = {60, 100, 120}; // sorted by v/w!
    priority_queue<Node, vector<Node>, Cmp> pq;
    pq.push({0, 0, 0, bound(0, 0, 0, n, W, w, v)});
    int best = 0;
    while (!pq.empty()) {
        Node u = pq.top(); pq.pop();
        if (u.bnd <= best || u.lvl == n) continue;
        int i = u.lvl;
        if (u.wt + w[i] <= W) {
            best = max(best, u.prof + v[i]);
            double bIn = bound(i + 1, u.prof + v[i], u.wt + w[i], n, W, w, v);
            if (bIn > best) pq.push({i + 1, u.prof + v[i], u.wt + w[i], bIn});
        }
        double bOut = bound(i + 1, u.prof, u.wt, n, W, w, v);
        if (bOut > best) pq.push({i + 1, u.prof, u.wt, bOut});
    }
    cout << "LCBB Optimal 0/1 Profit=" << best << "\\n";
    return 0;
}`,
            expectedOutput: 'LCBB Optimal 0/1 Profit=220',
            whyItWorks: 'Sorting by `v/w` makes `bound()` a valid optimistic ceiling; skipping `10` (`bOut = 220`) explores `(20, 30)` to reach `best = 220` and prunes inferior branches.',
          },
          {
            label: 'Edge / Trap Case: Strict vs Non-Strict Pruning & Overweight Child Guard',
            code: `#include <iostream>
using namespace std;

int main() {
    int best = 100, childWeight = 12, W = 10;
    double childUpperBound = 100.0; // ties current best!
    bool pushChild = (childWeight <= W) && (childUpperBound > best);
    cout << "Push tied/overweight node? " << pushChild << "\\n";
    return 0;
}`,
            expectedOutput: 'Push tied/overweight node? 0',
            whyItWorks: 'An infeasible overweight node (`childWeight > W`) or a node whose optimistic upper bound only ties (`<= best`) can never beat `best` and must be pruned immediately.',
          },
          {
            label: 'Interview Scenario: TSP Matrix Row-Reduction Lower Bound Step',
            code: `#include <iostream>
using namespace std;

int main() {
    const int INF = 1e9;
    int cost[3][3] = {{INF, 10, 15}, {12, INF, 8}, {7, 9, INF}};
    int lowerBound = 0;
    for (int r = 0; r < 3; r++) {
        int mn = INF;
        for (int c = 0; c < 3; c++) if (cost[r][c] < mn) mn = cost[r][c];
        lowerBound += mn;
        for (int c = 0; c < 3; c++) if (cost[r][c] != INF) cost[r][c] -= mn;
    }
    cout << "Root Row-Reduced Lower Bound=" << lowerBound << "\\n";
    return 0;
}`,
            expectedOutput: 'Root Row-Reduced Lower Bound=25',
            whyItWorks: 'Every valid TSP tour must leave each of the 3 cities once, so subtracting each row minimum (`10 + 8 + 7 = 25`) proves no tour can cost less than `25`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'E-node vs Live vs Dead', meaning: 'E-node = currently expanding; Live = waiting in queue; Dead = pruned or finished' },
          { symbol: 'Optimization Only', meaning: 'Branch & Bound strictly targets optimization problems using cost/utility bounds' },
        ],
        rememberHook:
          'Backtracking = DFS + Feasibility ("Can this still work?"). Branch & Bound = Priority Queue + Bounding ("Can this beat my best score?").',
        checkQuestion: 'Why must items be sorted by `v / w` descending before computing the 0/1 Knapsack Branch & Bound upper bound, and when does a Live Node become Dead? Ready for Topic 3?',
      },
      {
        title: '3. Randomization (Las Vegas / Monte Carlo) & Rabin-Karp',
        subtopics: ['Las Vegas vs Monte Carlo Algorithms', 'Randomized QuickSort O(n log n) Expected', 'Hiring Problem O(log n) Expected Hires', 'Rabin-Karp Rolling Hash Formula', 'C++ Negative Modulo Wrap (t < 0 -> t += q)', 'Spurious Hits vs Exact Verification'],
        analogy:
          'Las Vegas bets until it ALWAYS wins (runtime varies, answer never lies); Monte Carlo walks away after `k` rounds (runtime fixed, tiny chance of error). Rabin-Karp scans text by sliding a numeric hash window instead of comparing letters one by one!',
        explanation:
          '**Randomized Algorithms** break adversarial worst-case inputs into two families: **Las Vegas** algorithms ALWAYS produce the exact right answer while randomizing runtime — e.g., **Randomized QuickSort** picks a random pivot in `[l..r]` for `O(n log n)` expected time on ANY input, and the **Hiring Problem** (`O(n * c_i + m * c_h)`) drops average hires `m` from `n` down to `H_n = O(log n)` under random candidate order; **Monte Carlo** algorithms finish in deterministic `O(k)` time with a small bounded error probability (like `(1/2)^k` in randomized primality tests, shrinkable via independent trials). **Rabin-Karp String Matching** slides a length-`m` window across length-`n` text (`n >= m`) using polynomial rolling hash `h = d^(m - 1) mod q` and `t_{s + 1} = (d * (t_s - T[s] * h) + T[s + m]) mod q`. Whenever `p == t_s`, you MUST compare characters `T[s..s+m-1] == P` to discard **Spurious Hits** (hash collisions mod `q`). Average runtime is `O(n + m)`, while pathological all-colliding strings degrade to `O(n * m)`. Crucial C++ edge case: after subtracting `T[s] * h`, `t` can become negative, so ALWAYS run `if (t < 0) t += q;`!',
        snippet: `// Rabin-Karp Rolling Hash Slide (base d, prime q):
t = (d * (t - (int)T[s] * h) + (int)T[s + m]) % q;
if (t < 0) t += q;   // C++ % can return negative after subtraction! Always wrap!`,
        examples: [
          {
            label: 'Normal Trace: Rabin-Karp Rolling Hash Matching & Spurious Hit Filter',
            code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string T = "31415926535", P = "26";
    int n = T.size(), m = P.size(), d = 10, q = 11, h = 10 % q, p = 0, t = 0;
    for (int i = 0; i < m; i++) { p = (d * p + (P[i]-'0')) % q; t = (d * t + (T[i]-'0')) % q; }
    int spurious = 0, exact = -1;
    for (int s = 0; s <= n - m; s++) {
        if (p == t) {
            if (T.compare(s, m, P) == 0) exact = s; else spurious++;
        }
        if (s < n - m) { t = (d * (t - (T[s]-'0') * h) + (T[s+m]-'0')) % q; if (t < 0) t += q; }
    }
    cout << "Exact index=" << exact << " Spurious hits=" << spurious << "\\n";
    return 0;
}`,
            expectedOutput: 'Exact index=6 Spurious hits=3',
            whyItWorks: 'Windows `15`, `59`, and `92` all hash to `4 mod 11` (`26 % 11 = 4`), so character verification rejects those `3` Spurious Hits and reports true match index `6`.',
          },
          {
            label: 'Edge / Trap Case: C++ Negative Modulo Wrap in Rolling Hash',
            code: `#include <iostream>
using namespace std;

int main() {
    int d = 256, q = 101, t = 10, outChar = 'z', h = 10, inChar = 'a';
    int raw = (d * (t - outChar * h) + inChar) % q;
    int fixed = raw; if (fixed < 0) fixed += q;
    cout << "raw=" << raw << " wrapped=" << fixed << "\\n";
    return 0;
}`,
            expectedOutput: 'raw=-9 wrapped=92',
            whyItWorks: 'Because C++ `%` keeps negative signs (`-9`), skipping `if (t < 0) t += q;` misses valid hash matches (`92 != -9`).',
          },
          {
            label: 'Interview Scenario: Randomized QuickSort & Monte Carlo Error Scaling',
            code: `#include <iostream>
#include <cmath>
using namespace std;

int main() {
    // 10 independent Monte Carlo trials each with <= 1/2 error -> (1/2)^10 < 0.001
    double err10 = pow(0.5, 10);
    // Expected hires out of n = 1024 candidates in random order ~ ln(1024) + 0.577
    double expHires = log(1024.0) + 0.577;
    cout << "MC error(k=10)=" << err10 << " ExpHires(1024)=" << (int)expHires << "\\n";
    return 0;
}`,
            expectedOutput: 'MC error(k=10)=0.000976562 ExpHires(1024)=7',
            whyItWorks: 'Independent Monte Carlo repetitions shrink error exponentially `(1/2)^k`, while random arrival order shrinks `1024` worst-case hires down to `~7` (`O(log n)`).',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Las Vegas vs Monte Carlo', meaning: 'LV: always exact, expected time. MC: bounded time `O(k)`, error probability e.g. `(1/2)^k`' },
          { symbol: 'Spurious Hit', meaning: 'Window hash matches pattern hash `mod q`, yet characters differ -> verify loop catches it' },
        ],
        rememberHook:
          'Remember `if (t < 0) t += q;` in C++ Rabin-Karp — subtraction inside `% q` goes negative unless re-wrapped!',
        checkQuestion: 'Why does Rabin-Karp need an `O(m)` string comparison whenever `p == t`, and how do Las Vegas and Monte Carlo algorithms trade correctness vs runtime? Ready for Topic 4?',
      },
      {
        title: '4. Complexity Classes (P, NP, NP-Hard, NP-Complete) & Vertex Cover',
        subtopics: ['Class P (Poly-Time Solvable)', 'Class NP (Poly-Time Verifiable)', 'Polynomial-Time Reduction (A <=_p B)', 'NP-Hard vs NP-Complete (SAT, VC, HamCycle)', '2-Approximation Vertex Cover Algorithm', 'Why Adding Both Endpoints Gives <= 2 * OPT'],
        analogy:
          'Solving a giant jigsaw puzzle might take forever (`NP`), yet checking whether a finished puzzle matches the box picture takes 2 seconds (polynomial verifier). **NP-Complete** is the master skeleton key: solve ONE fast and every `NP` problem unlocks (`P = NP`)!',
        explanation:
          '**Class P** holds decision problems solvable in deterministic polynomial time `O(n^k)` (Binary Search, Merge Sort, MST, Dijkstra). **Class NP** holds decision problems whose proposed solution ("certificate") can be **verified** in polynomial time — every `P` problem sits in `NP` (`P <= NP`) because you can ignore the certificate and re-solve it fast. A problem `B` is **NP-Hard** if every problem `A` in `NP` reduces to `B` in polynomial time (`A <=_p B`, meaning `B` is at least as hard as all of `NP`, even if `B` is not in `NP` itself!). **NP-Complete (NPC)** = `NP intersect NP-Hard`: the hardest decision problems inside `NP`, including **SAT (Boolean Satisfiability)**, **Vertex Cover**, **Hamiltonian Cycle**, and **0/1 Knapsack (Decision)**. Because no poly-time exact solver is known for NPC, **Approximation Algorithms** guarantee bounded quality in polynomial time: **`Approx-Vertex-Cover`** picks any uncovered edge `(u, v)`, adds **BOTH** `u` and `v` to cover `C`, and discards all edges touching `u` or `v` (`O(V + E)`). Why does `|C| <= 2 * |C*|` hold on EVERY graph? The picked edges share no endpoints (a matching `M`), so any optimal cover `C*` must include at least `1` vertex per edge (`|C*| >= |M|`), while `C` adds `2` vertices per edge (`|C| = 2 * |M| <= 2 * |C*|`)!',
        snippet: `// 2-Approximation Vertex Cover:
// Pick uncovered edge (u, v) -> add BOTH u and v to C -> remove edges touching u or v.
// Why 2x bound? Any optimal cover MUST pick at least 1 of {u, v} for every matched edge!`,
        examples: [
          {
            label: 'Normal Trace: 2-Approximation Vertex Cover in O(V + E)',
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int V = 4;
    vector<pair<int,int> > edges = {{0,1}, {1,2}, {2,3}, {1,3}};
    vector<bool> inCover(V, false);
    for (auto [u, v] : edges) {
        if (!inCover[u] && !inCover[v]) { inCover[u] = true; inCover[v] = true; }
    }
    cout << "Cover vertices:";
    for (int i = 0; i < V; i++) if (inCover[i]) cout << " " << i;
    return 0;
}`,
            expectedOutput: 'Cover vertices: 0 1 2 3',
            whyItWorks: 'Edge `(0,1)` adds `{0,1}` covering `(1,2)` and `(1,3)`, then `(2,3)` adds `{2,3}`: size `4 <= 2 * OPT` (`OPT = 2`, vertices `{1, 3}` or `{1, 2}` plus `3`).',
          },
          {
            label: 'Edge / Trap Case: Why Greedy Highest-Degree Fails 2-Approx vs Edge-Pair',
            code: `#include <iostream>
using namespace std;

int main() {
    // Polynomial verifier for Hamiltonian Cycle certificate in O(V) time:
    int V = 4, path[] = {0, 1, 2, 3};
    int adj[4][4] = {{0,1,0,1}, {1,0,1,0}, {0,1,0,1}, {1,0,1,0}};
    bool valid = true, seen[4] = {false};
    for (int i = 0; i < V; i++) {
        if (seen[path[i]] || !adj[path[i]][path[(i + 1) % V]]) valid = false;
        seen[path[i]] = true;
    }
    cout << "Certificate verified in O(V): " << valid << "\\n";
    return 0;
}`,
            expectedOutput: 'Certificate verified in O(V): 1',
            whyItWorks: 'Even though **finding** a Hamiltonian Cycle is NP-Complete, **verifying** a candidate cycle takes `O(V)` linear time, placing Hamiltonian Cycle inside `NP`.',
          },
          {
            label: 'Interview Scenario: 3-SAT Certificate Verification & Reduction Direction',
            code: `#include <iostream>
using namespace std;

int main() {
    // Clause 1: (x1 OR !x2 OR x3), Clause 2: (!x1 OR x2 OR x3)
    bool x1 = true, x2 = false, x3 = false;
    bool c1 = x1 || !x2 || x3;
    bool c2 = !x1 || x2 || x3;
    cout << "3-SAT satisfied? " << (c1 && c2) << "\\n";
    return 0;
}`,
            expectedOutput: '3-SAT satisfied? 0',
            whyItWorks: 'Evaluating any assignment takes `O(clauses)` (showing `3-SAT` is in `NP`), while proving `B` is NP-Hard reduces a KNOWN NPC problem `A` into `B` (`A <=_p B`), never backwards!',
          },
        ],
        symbolBreakdown: [
          { symbol: 'NPC = NP ∩ NP-Hard', meaning: 'Hardest problems in `NP`; solving one in poly-time proves `P = NP`' },
          { symbol: 'SAT / VC / HamCycle', meaning: 'Classic NP-Complete decision problems reducible to one another in polynomial time' },
          { symbol: '|C| <= 2 * |C*|', meaning: 'Guaranteed approximation ratio of `Approx-Vertex-Cover` via disjoint edge matching' },
        ],
        rememberHook:
          'P = Solve Fast; NP = Verify Fast; NPC = Hardest in NP (SAT, Vertex Cover, Ham-Cycle). Vertex Cover approx adds BOTH endpoints for a `2x` guarantee!',
        checkQuestion: 'Which direction does a polynomial reduction go to prove problem `B` is NP-Hard (`A <=_p B` or `B <=_p A`), and why does adding both endpoints of uncovered edges guarantee `|C| <= 2 * |C*|`? Ready for the memory hooks and challenge?',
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
