import type { LessonData } from '../../types/curriculum';

export const DATA_SCIENCE_TRACK11_LESSONS: LessonData[] = [
  {
    id: 'ch-41',
    chapterNumber: 13,
    trackId: 11,
    language: 'python',
    title: 'Data Science Lifecycle, NumPy Linear Algebra & Random Sampling',
    subtitle: '6-step DS process, 4 Vs of Big Data, strides/stack/split/where & np.linalg / np.random',
    mentalModel:
      'Think of NumPy arrays as super-powered memory grids: slicing creates a zero-copy camera lens over the same RAM (`strides`), `np.linalg` solves whole systems of linear equations in one C-accelerated call, and `np.where` acts as a vectorized `if/else` across millions of cells at once.',
    keyTakeaways: [
      'The 6-step Data Science workflow runs sequentially (with feedback loops): Set Goal -> Retrieve Data -> Data Preparation (Cleansing/Integrating/Transforming) -> Data Exploration (EDA) -> Data Modeling -> Presentation & Automation.',
      'Big Data is characterized by the **4 Vs**: **Volume** (terabytes+), **Velocity** (real-time streams), **Variety** (structured/text/video), and **Veracity** (noise/accuracy).',
      '`ndarray` performance comes from `strides` (byte jumps to next row/col) and zero-copy views (`base`), while `concatenate`, `vstack`/`hstack`, `split`/`hsplit`/`vsplit`, `where`, and `sort` reshape data cleanly.',
      '`np.linalg` handles matrix algebra (`matrix_rank`, `trace`, `det`, `inv`, `solve`, `eig`) and `np.random` samples distributions (`choice`, `normal`, `binomial`, `poisson`, `uniform`).',
    ],
    conceptSteps: [
      {
        title: '1. The 6-Step Data Science Process & 4 Vs of Big Data',
        subtopics: [
          'Research Goal & Project Charter',
          'Data Retrieval (Internal & External)',
          'Data Preparation (Clean, Join, Transform)',
          'Exploratory Data Analysis (EDA)',
          'Modeling & Presentation / Automation',
          '4 Vs: Volume, Velocity, Variety, Veracity',
        ],
        analogy:
          'Cooking without preparing ingredients ruins the dish — in Data Science, **Data Preparation** consumes around 80% of real engineering time before Modeling even begins!',
        explanation:
          'Every end-to-end data project follows six structured stages with feedback loops. First, you define the **Research Goal & Project Charter** so you know what business question you are answering. Next, you **Retrieve Data** from internal databases or external APIs, then enter **Data Preparation** where you fix missing values, tame outliers, deduplicate rows, join schemas, and normalize units. After that, **Exploratory Data Analysis (EDA)** uncovers patterns via charts and summary statistics before **Data Modeling** trains and evaluates predictive models. Finally, **Presentation & Automation** delivers dashboards or production pipelines. At web scale, datasets are described by the **4 Vs**: **Volume** (terabytes or petabytes), **Velocity** (streaming real-time events), **Variety** (tables, text, images, video), and **Veracity** (noise, missing fields, and trustworthiness).',
        snippet: `stages = [
    "Research Goal", "Data Retrieval",
    "Data Preparation (Clean/Join/Transform)",
    "EDA", "Modeling", "Present & Automate"
]
print("Most time-intensive:", stages[2])`,
        examples: [
          {
            label: 'Normal: Tracking 6-Stage Pipeline Progress',
            code: `stages = ["Goal", "Retrieve", "Prepare", "EDA", "Model", "Present"]
hours = {"Goal": 2, "Retrieve": 4, "Prepare": 24, "EDA": 5, "Model": 4, "Present": 1}
prep_share = round(hours["Prepare"] / sum(hours.values()) * 100, 1)
print("Stages:", len(stages), "| Prep %:", prep_share)`,
            expectedOutput: 'Stages: 6 | Prep %: 60.0',
            whyItWorks: 'Summing stage hours shows how Data Preparation dominates project effort compared to model fitting.',
          },
          {
            label: 'Edge/Trap: Skipping Preparation Corrupts Averages',
            code: `raw_ages = [22, 25, -999, 28, None]
clean_ages = [a for a in raw_ages if a is not None and 0 < a < 120]
print("Raw mean:", round(sum(x for x in raw_ages if x is not None) / 4, 1))
print("Clean mean:", round(sum(clean_ages) / len(clean_ages), 1))`,
            expectedOutput: 'Raw mean: -231.0\nClean mean: 25.0',
            whyItWorks: 'Sentinel error codes like `-999` and `None` wreck downstream stats unless Data Preparation filters or imputes them first.',
          },
          {
            label: 'Real Mini-Scenario: Classifying Workload by the 4 Vs',
            code: `stream = {"size_tb": 12, "events_per_sec": 5000, "formats": ["json", "img"], "null_rate": 0.18}
profile = {
    "Volume": f"{stream['size_tb']}TB",
    "Velocity": f"{stream['events_per_sec']}/s",
    "Variety": len(stream["formats"]),
    "Veracity_loss": f"{int(stream['null_rate'] * 100)}%",
}
print(profile)`,
            expectedOutput: "{'Volume': '12TB', 'Velocity': '5000/s', 'Variety': 2, 'Veracity_loss': '18%'}",
            whyItWorks: 'Mapping real telemetry metrics directly onto Volume, Velocity, Variety, and Veracity helps size storage and cleaning pipelines.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Data Preparation', meaning: 'Cleansing, outlier handling, merging & transforming raw fields (~80% of effort)' },
          { symbol: '4 Vs', meaning: 'Volume (size), Velocity (speed), Variety (formats), Veracity (noise/trust)' },
          { symbol: 'EDA', meaning: 'Graphical & statistical exploration before fitting any ML model' },
        ],
        rememberHook: 'Goal -> Retrieve -> Prepare (80% effort!) -> EDA -> Model -> Present; scale = 4 Vs.',
        checkQuestion: 'Can you name all 6 Data Science lifecycle stages and explain what each of the 4 Vs measures? Ready for Topic 2?',
      },
      {
        title: '2. NumPy Internals: strides, nbytes, Transpose (.T), Stack & Split',
        subtopics: [
          'ndarray shape, dtype & nbytes',
          'Zero-Copy Views & strides',
          'Transpose (.T) via Stride Swap',
          'np.concatenate, np.vstack & np.hstack',
          'np.split vs np.array_split',
          'Vectorized np.where(cond, x, y)',
        ],
        analogy:
          '`arr.T` does not physically rearrange RAM — it just swaps the `strides` tuple (row-step vs column-step) instantaneously like rotating a camera lens!',
        explanation:
          'A NumPy `ndarray` stores a contiguous buffer in memory and tracks `shape` (dimensions), `dtype` (element type), `nbytes` (`size * itemsize`), and `strides` (how many bytes to jump to reach the next element along each axis). Because slicing and `.T` (transpose) only adjust `strides` and offsets, they create **zero-copy views** (`view.base is original`), meaning modifying a view modifies the original array! To combine arrays, use `np.concatenate((a, b), axis=0/1)` or shortcuts `np.vstack` (stack rows vertically) and `np.hstack` (stack columns horizontally). To divide arrays, `np.split` requires exact equal parts and raises `ValueError` otherwise, whereas `np.array_split` handles uneven sizes gracefully. Finally, `np.where(cond, x, y)` applies fast vectorized `if/else` across entire arrays without Python loops.',
        snippet: `import numpy as np

a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6]])
stacked = np.vstack((a, b))          # 3x2 vertical stack
parts = np.array_split(stacked, 2)   # Uneven split OK!
flagged = np.where(a > 2, 1, 0)      # Vectorized if/else
print(stacked.shape, a.nbytes, flagged.tolist())`,
        examples: [
          {
            label: 'Normal: vstack, hstack & Vectorized np.where',
            code: `import numpy as np

top = np.array([[10, 20], [30, 40]])
row = np.array([[50, 60]])
vert = np.vstack((top, row))
labels = np.where(vert >= 35, "HIGH", "LOW")
print("Shape:", vert.shape, "| Labels row 2:", labels[2].tolist())`,
            expectedOutput: "Shape: (3, 2) | Labels row 2: ['HIGH', 'HIGH']",
            whyItWorks: '`vstack` appends `row` along axis 0 to give `(3, 2)`, and `np.where` evaluates every cell in C speed without a `for` loop.',
          },
          {
            label: 'Edge/Trap: np.split Fails Unevenly & .T Shares Memory',
            code: `import numpy as np

arr = np.array([[1, 2, 3], [4, 5, 6]])
t_view = arr.T
t_view[0, 1] = 99   # Mutates arr[1, 0]!
chunks = np.array_split(np.arange(5), 2)
print("Original arr[1,0]:", arr[1, 0], "| Uneven sizes:", [len(c) for c in chunks])`,
            expectedOutput: 'Original arr[1,0]: 99 | Uneven sizes: [3, 2]',
            whyItWorks: '`.T` returns a zero-copy view sharing RAM (`t_view.base is arr`), and `array_split` splits 5 items into `[3, 2]` where `np.split` would raise `ValueError`.',
          },
          {
            label: 'Real Mini-Scenario: Batching Sensor Readings & Clamping Spikes',
            code: `import numpy as np

readings = np.array([18.5, 22.0, 999.0, 21.0, 19.5])
cleaned = np.where(readings > 100.0, np.nan, readings)
batches = np.array_split(cleaned, 2)
print("Batch counts:", [len(b) for b in batches], "| NaNs:", int(np.isnan(cleaned).sum()))`,
            expectedOutput: 'Batch counts: [3, 2] | NaNs: 1',
            whyItWorks: '`np.where` masks out the `999.0` sensor spike as `NaN` in one pass, and `array_split` safely chunks odd-length telemetry.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'a.strides', meaning: 'Bytes stepped per dimension (enables zero-copy views & instant .T)' },
          { symbol: 'np.vstack / np.hstack', meaning: 'Stack arrays vertically (axis 0 rows) or horizontally (axis 1 columns)' },
          { symbol: 'np.array_split(a, k)', meaning: 'Splits into k chunks without crashing on uneven lengths' },
          { symbol: 'np.where(c, T, F)', meaning: 'Element-wise vectorized ternary selection' },
        ],
        rememberHook: '`.T` is a zero-copy stride swap (mutations affect original!); `np.split` fails on uneven sizes while `np.array_split` never fails!',
        checkQuestion: 'Why does mutating `arr.T` change `arr` too, and when should you pick `np.array_split` over `np.split`? Ready for Topic 3?',
      },
      {
        title: '3. NumPy Linear Algebra: np.linalg (det, inv, solve, rank & eig)',
        subtopics: [
          'np.trace & matrix_rank',
          'Determinant (det) & Singular Matrix Trap',
          'inv(A) vs np.linalg.solve(A, b)',
          'np.linalg.matrix_power(A, k)',
          'Eigenvalues & Eigenvectors (np.linalg.eig)',
        ],
        analogy:
          'Never invert a matrix with `inv(A) @ b` just to solve `Ax = b` when `np.linalg.solve(A, b)` is faster and much more numerically accurate!',
        explanation:
          'Linear algebra drives regression, PCA, and neural networks. Use `np.trace(A)` to sum the main diagonal and `np.linalg.matrix_rank(A)` to count linearly independent rows or columns. `np.linalg.det(A)` computes the determinant, which checks invertibility: if `det == 0` (or near `1e-12`), the matrix is **Singular** and cannot be inverted! When invertible, `np.linalg.inv(A)` computes `A^(-1)`, `np.linalg.matrix_power(A, k)` raises `A` to the `k`-th matrix power (`A @ A @ ...`, NOT element-wise `A ** k`!), `np.linalg.solve(A, b)` solves `Ax = b` directly via LU factorization, and `np.linalg.eig(A)` returns `(eigenvalues, eigenvectors)`.',
        snippet: `import numpy as np

A = np.array([[2.0, 1.0], [1.0, 3.0]])
b = np.array([5.0, 10.0])

print("Rank:", np.linalg.matrix_rank(A))  # 2
print("Det:", round(np.linalg.det(A), 2))# 5.0
x = np.linalg.solve(A, b)                # [1., 3.]
vals, vecs = np.linalg.eig(A)
print("Solve:", x, "Eigenvals:", np.round(vals, 2))`,
        examples: [
          {
            label: 'Normal: Solving Ax = b, Rank, Power & Eigenvalues',
            code: `import numpy as np

A = np.array([[2.0, 1.0], [1.0, 3.0]])
b = np.array([5.0, 10.0])
x = np.linalg.solve(A, b)
A2 = np.linalg.matrix_power(A, 2)
print("x:", x.tolist(), "| trace(A):", np.trace(A), "| A2[0,0]:", A2[0, 0])`,
            expectedOutput: 'x: [1.0, 3.0] | trace(A): 5.0 | A2[0,0]: 5.0',
            whyItWorks: '`solve(A, b)` finds `x = [1, 3]` directly (`2*1 + 1*3 = 5`, `1*1 + 3*3 = 10`), and `matrix_power(A, 2)` computes `A @ A` rather than element-wise `A ** 2`.',
          },
          {
            label: 'Edge/Trap: Singular Matrix (det == 0) Raises LinAlgError',
            code: `import numpy as np

S = np.array([[1.0, 2.0], [2.0, 4.0]])   # Row 2 is 2 * Row 1!
print("Rank:", np.linalg.matrix_rank(S), "| Det:", round(float(np.linalg.det(S)), 6))
try:
    np.linalg.inv(S)
except np.linalg.LinAlgError as err:
    print("Caught:", err)`,
            expectedOutput: 'Rank: 1 | Det: 0.0\nCaught: Singular matrix',
            whyItWorks: 'Because row 2 is a scalar multiple of row 1, rank drops to 1 and `det == 0`, so `inv(S)` throws `LinAlgError`.',
          },
          {
            label: 'Real Mini-Scenario: Solving Pricing Mix from Two Receipts',
            code: `import numpy as np

# Receipt 1: 3 coffees + 2 muffins = 230
# Receipt 2: 1 coffee  + 4 muffins = 210
coeffs = np.array([[3.0, 2.0], [1.0, 4.0]])
totals = np.array([230.0, 210.0])
coffee, muffin = np.linalg.solve(coeffs, totals)
print(f"Coffee={coffee:.0f}, Muffin={muffin:.0f}")`,
            expectedOutput: 'Coffee=50, Muffin=40',
            whyItWorks: 'Encoding linear constraints into matrix `coeffs` and vector `totals` lets `np.linalg.solve` recover exact unit prices in one call.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'np.linalg.det(A)', meaning: 'Determinant — near 0 means singular / non-invertible matrix' },
          { symbol: 'np.linalg.solve(A, b)', meaning: 'Solves linear system Ax = b accurately without explicit inv()' },
          { symbol: 'matrix_power(A, k)', meaning: 'True matrix multiplication `A @ A ...` `k` times (unlike element-wise `A ** k`)' },
          { symbol: 'np.linalg.eig(A)', meaning: 'Returns eigenvalues and unit eigenvectors' },
        ],
        rememberHook: 'If `abs(det(A)) < 1e-9`, the matrix is Singular (`rank < n`) and has no `inv()` or unique `solve()`!',
        checkQuestion: 'Why is `np.linalg.solve(A, b)` preferred over `np.linalg.inv(A) @ b`, and how does `matrix_power(A, 2)` differ from `A ** 2`? Ready for Topic 4?',
      },
      {
        title: '4. Probability Distributions with np.random (Generator API)',
        subtopics: [
          'default_rng(seed) Reproducibility',
          'uniform & normal (Gaussian Bell Curve)',
          'binomial (Successes in n Trials)',
          'poisson (Event Rate) & exponential (Wait Time)',
          'choice(arr, size, replace=False)',
        ],
        analogy:
          'Simulating dice (`choice`), coin-flip streaks (`binomial`), or natural heights (`normal`) in one line lets you run Monte Carlo experiments cleanly.',
        explanation:
          'Modern NumPy recommends creating an isolated generator via `rng = np.random.default_rng(seed)` so your experiments stay reproducible without mutating global random state. Key continuous distributions include `rng.uniform(low, high, size)` (flat range), `rng.normal(loc, scale, size)` (Gaussian bell curve with mean `loc` and standard deviation `scale`), and `rng.exponential(scale, size)` (inter-arrival wait times). Key discrete distributions include `rng.binomial(n, p, size)` (number of successes in `n` independent trials), `rng.poisson(lam, size)` (rare event arrivals per window), and `rng.choice(arr, size, replace=False)` (sampling without replacement, like shuffling unique winners).',
        snippet: `import numpy as np

rng = np.random.default_rng(42)
heights = rng.normal(loc=170.0, scale=6.0, size=4)
flips = rng.binomial(n=10, p=0.5, size=3)
sample = rng.choice(["A", "B", "C", "D"], size=2, replace=False)
print(np.round(heights, 1), flips, sample)`,
        examples: [
          {
            label: 'Normal: Reproducible Gaussian & Poisson Sampling',
            code: `import numpy as np

r1 = np.random.default_rng(7)
r2 = np.random.default_rng(7)
print("Same seed match:", np.array_equal(r1.normal(0, 1, 3), r2.normal(0, 1, 3)))
print("Poisson sample len:", len(r1.poisson(lam=4.0, size=5)))`,
            expectedOutput: 'Same seed match: True\nPoisson sample len: 5',
            whyItWorks: 'Two `default_rng(7)` generators initialized with the same seed produce the exact same sequence of random draws.',
          },
          {
            label: 'Edge/Trap: choice(..., replace=False) Exceeding Pool Size',
            code: `import numpy as np

rng = np.random.default_rng(1)
pool = ["A", "B", "C"]
try:
    rng.choice(pool, size=5, replace=False)
except ValueError as err:
    safe_pick = rng.choice(pool, size=min(5, len(pool)), replace=False)
    print("Caught ->", err, "| Safe len:", len(safe_pick))`,
            expectedOutput: 'Caught -> Cannot take a larger sample than population when replace is False | Safe len: 3',
            whyItWorks: 'Without replacement (`replace=False`), you cannot draw more unique items than exist in `pool`; clamping `size` to `len(pool)` prevents crashes.',
          },
          {
            label: 'Real Mini-Scenario: Monte Carlo A/B Conversion Estimate',
            code: `import numpy as np

rng = np.random.default_rng(42)
# 1000 daily sessions, 5% conversion rate, simulated over 365 days
daily_conversions = rng.binomial(n=1000, p=0.05, size=365)
print("Expected ~50/day -> Avg:", round(float(daily_conversions.mean()), 1))`,
            expectedOutput: 'Expected ~50/day -> Avg: 50.1',
            whyItWorks: '`rng.binomial(n=1000, p=0.05, size=365)` models a full year of daily signups around mean `n * p = 50`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'default_rng(seed)', meaning: 'Modern reproducible NumPy random number generator' },
          { symbol: 'normal(loc, scale)', meaning: 'Gaussian distribution with mean=loc and std=scale' },
          { symbol: 'binomial(n, p) / poisson(lam)', meaning: 'Discrete success count in n trials / arrival rate per interval' },
          { symbol: 'choice(..., replace=False)', meaning: 'Unique random draw without duplicate picks' },
        ],
        rememberHook: 'Always pass a fixed seed (`default_rng(42)`) for reproducibility, and clamp `size <= len(pool)` when `replace=False`!',
        checkQuestion: 'Why is `default_rng(seed)` preferred over legacy `np.random.seed()`, and when does `choice(..., replace=False)` raise `ValueError`? Ready for Memory Trace & Lab 41?',
      },
    ],
    memoryHooks: [
      { question: 'What are the 4 Vs of Big Data?', answer: 'Volume, Velocity, Variety, Veracity.' },
      { question: 'What happens if `np.linalg.det(A) == 0` and you call `np.linalg.inv(A)`?', answer: '`LinAlgError: Singular matrix` — rows are linearly dependent so rank < n.' },
      { question: 'Why prefer `np.split` vs `np.array_split`?', answer: '`split` fails if array length is not evenly divisible; `array_split` distributes remainder cleanly.' },
    ],
    predictBeforeRun: {
      prompt: 'What does `np.where(np.array([2, -5, 8, 0]) > 0, 1, -1)` produce?',
      brokenCode: `import numpy as np
arr = np.array([2, -5, 8, 0])
print(np.where(arr > 0, 1, -1).tolist())`,
      fixedCode: 'np.where returns 1 wherever condition is True and -1 otherwise.',
      options: ['[1, 0, 1, 0]', '[1, -1, 1, -1]', '[True, False, True, False]', 'TypeError'],
      correctIndex: 1,
      explanation: '`2 > 0` and `8 > 0` become `1`, while `-5` and `0` (`0 > 0` is False) become `-1`, giving `[1, -1, 1, -1]`.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 3,
        caption: 'Vectorized `strides`: `A` (2x2 float64 = 32 bytes) accesses `A.T` cleanly by swapping stride step sizes (16, 8) -> (8, 16) with zero copy.',
        codeExcerpt: 'A_T = A.T  # swaps strides only',
        cells: [
          { id: 'buf', name: 'RAM Buffer', type: 'float64[4]', value: '[2.0, 1.0, 1.0, 3.0]', address: '0xA100', region: 'heap', note: '32 contiguous bytes' },
          { id: 'st', name: 'A.T.strides', type: 'tuple', value: '(8, 16)', address: '0xA140', region: 'stack', note: 'Zero-copy transposed view' },
        ],
      },
      {
        step: 2,
        line: 6,
        caption: '`np.linalg.solve(A, b)` solves `2x + y = 5`, `x + 3y = 10` directly via LU factorization without forming `inv(A)`.',
        codeExcerpt: 'x = np.linalg.solve(A, b)',
        cells: [
          { id: 'sol', name: 'x', type: 'ndarray(2,)', value: '[1.0, 3.0]', address: '0xA200', region: 'heap', note: 'Exact linear solution' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to check matrix invertibility safely before solving Ax = b:',
      lines: [
        'import numpy as np',
        'det = np.linalg.det(A)',
        'if abs(det) > 1e-9:',
        '    x = np.linalg.solve(A, b)',
        'else: x = None',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Import NumPy -> compute det -> guard abs(det) > tolerance -> solve -> fallback.',
    },
    challenge: {
      title: 'DS Lab 1: Matrix Diagnostics, Solver & Vectorized Mask',
      prompt:
        'Read integer `n` on Line 1, then `n` rows of `n` floats (matrix `A`), then 1 line of `n` floats (vector `b`).\nPrint exactly 3 lines:\n1. `rank=<int> det=<float:.2f> trace=<float:.2f>` (clamp `-0.00` to `0.00` when `abs(v) < 1e-9`)\n2. If `abs(det) > 1e-9`, print `solve=` + space-separated solution `np.linalg.solve(A, b)` formatted to 2 decimals (`1.00 3.00`); otherwise print `SINGULAR`\n3. Flatten `A` row-major (`A.ravel()`) and use `np.where(..., 1, 0)` to mark entries strictly `> 0`, printing `masked=<list>` (e.g. `masked=[1, 0, 1, 1]`).',
      starterFiles: {
        'main.py': `import numpy as np

n = int(input())
A = np.array([list(map(float, input().split())) for _ in range(n)])
b = np.array(list(map(float, input().split())))

def clean_zero(v):
    return 0.0 if abs(v) < 1e-9 else float(v)

# TODO: compute rank, det, trace; print line 1
# TODO: check abs(det) > 1e-9 -> solve Ax=b or SINGULAR
# TODO: print masked=[...] using np.where(A.ravel() > 0, 1, 0)
`,
      },
      solutionCode: `import numpy as np

n = int(input())
A = np.array([list(map(float, input().split())) for _ in range(n)])
b = np.array(list(map(float, input().split())))

def clean_zero(v):
    return 0.0 if abs(v) < 1e-9 else float(v)

rank = int(np.linalg.matrix_rank(A))
det = clean_zero(np.linalg.det(A))
tr = clean_zero(np.trace(A))
print(f"rank={rank} det={det:.2f} trace={tr:.2f}")

if abs(det) > 1e-9:
    x = np.linalg.solve(A, b)
    fmt = " ".join(f"{clean_zero(v):.2f}" for v in x)
    print(f"solve={fmt}")
else:
    print("SINGULAR")

masked = np.where(A.ravel() > 0, 1, 0).tolist()
print(f"masked={masked}")
`,
      testCases: [
        {
          id: 'tc-41-1',
          tier: 'basic',
          label: 'Invertible 2x2 system solved cleanly',
          stdin: '2\n2 1\n1 3\n5 10\n',
          expectedStdout: 'rank=2 det=5.00 trace=5.00\nsolve=1.00 3.00\nmasked=[1, 1, 1, 1]',
        },
        {
          id: 'tc-41-2',
          tier: 'edge',
          label: 'Singular linearly dependent matrix',
          stdin: '2\n1 2\n2 4\n3 6\n',
          expectedStdout: 'rank=1 det=0.00 trace=5.00\nSINGULAR\nmasked=[1, 1, 1, 1]',
        },
        {
          id: 'tc-42-3-hidden-41',
          tier: 'stress',
          label: '3x3 matrix with negatives and zero entries',
          stdin: '3\n1 0 -2\n0 2 0\n0 0 4\n4 6 8\n',
          expectedStdout: 'rank=3 det=8.00 trace=7.00\nsolve=8.00 3.00 2.00\nmasked=[1, 0, 0, 0, 1, 0, 0, 0, 1]',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot NumPy Split & Linear Algebra Pitfalls',
      context: 'Select ALL buggy lines below.',
      lines: [
        'import numpy as np',
        'A = np.array([[1, 2], [2, 4]])',
        'x = np.linalg.inv(A) @ np.array([3, 6])',
        'parts = np.split(np.arange(5), 2)',
        'mask = np.where(A > 0, 1, 0)',
      ],
      acceptedLines: [2, 3],
      explanation:
        'Line 3 crashes with `LinAlgError: Singular matrix` because `det(A) == 0`; Line 4 crashes with `ValueError: array split does not result in an equal division` because 5 cannot split into 2 equal parts (`np.array_split` fixes it!).',
      fixSnippet: `if abs(np.linalg.det(A)) > 1e-9:
    x = np.linalg.solve(A, b)
parts = np.array_split(np.arange(5), 2)`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain the 6 steps of the Data Science lifecycle, why `np.linalg.solve` beats explicit `inv()`, and how `np.where` + `strides` make NumPy fast.',
      rubricKeywords: ['prepare', 'eda', 'strides', 'determinant', 'singular', 'where'],
      sampleChecklist: [
        'Goal -> Retrieve -> Data Preparation -> EDA -> Modeling -> Presentation/Automation.',
        'det == 0 means Singular (no unique inverse); solve(A, b) is numerically more accurate than inv(A) @ b.',
        'strides let views and transposes reuse the same RAM buffer with zero copies.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Check `arr.flags["OWNDATA"]` or `arr.base is not None` to test whether a NumPy slice is sharing memory with a parent array!',
      ],
      underTheHood: [
        'NumPy calls BLAS/LAPACK routines in C/Fortran inside `np.linalg` — releasing Python overhead entirely during matrix solves.',
      ],
    },
  },
  {
    id: 'ch-42',
    chapterNumber: 14,
    trackId: 11,
    language: 'python',
    title: 'Debugging (pdb), Testing (unittest), JSON Schemas & IEEE-754 Floats',
    subtitle: 'pdb commands, unittest.TestCase & fixtures, python -m venv, JSON validation & Decimal math',
    mentalModel:
      'Printing `print(x)` is guessing in the dark; `pdb` freezes time inside a crashing stack frame so you can inspect variables live, `unittest` builds a repeatable safety net, and `Decimal` stops binary floating-point rounding (`0.1 + 0.2 = 0.30000000000000004`) from ruining money math!',
    keyTakeaways: [
      'Know the 3 bug classes: **Syntax Errors** (caught at parse time), **Runtime Errors / Exceptions** (`ZeroDivisionError`, `KeyError`), and **Logical Bugs** (runs cleanly but wrong answer!).',
      '`pdb` (`breakpoint()`) inspects live execution: `n` (**n**ext line over calls), `s` (**s**tep into function), `c` (**c**ontinue), `l` (**l**ist source), `w` (**w**here stack trace), `p expr` (**p**rint), and `pdb.pm()` for post-mortem after a crash.',
      '`unittest.TestCase` organizes checks into `test_*` methods using `assertEqual`, `assertRaises`, and per-test `setUp()` / `tearDown()` fixtures; isolate dependencies per project with `python -m venv .venv`.',
      'IEEE-754 binary floats cannot represent `0.1` or `0.2` exactly: NEVER write `0.1 + 0.2 == 0.3`! Compare floats with `math.isclose(a, b)` or use `decimal.Decimal("0.1")` for exact financial totals.',
    ],
    conceptSteps: [
      {
        title: '1. Debugging with pdb & Post-Mortem Inspection',
        subtopics: [
          'breakpoint() vs python -m pdb',
          'n (Step Over) vs s (Step Into)',
          'r (Return) & c (Continue)',
          'w (Where Call Stack) & l (List Source)',
          'p expr (Print) & pdb.pm() Post-Mortem',
        ],
        analogy:
          'When a plane crashes, investigators read the black-box recorder (`pdb.pm()`); when stepping live, `n` hops over subroutines while `s` dives inside them.',
        explanation:
          'Printing variables everywhere leaves clutter behind; Python\'s built-in **`pdb`** debugger freezes execution right at the suspect line so you can inspect every frame live. Insert **`breakpoint()`** (built-in since Python 3.7, replacing `import pdb; pdb.set_trace()`) or start a script via `python -m pdb app.py`. Inside the `(Pdb)` prompt, `n` (**next**) runs the current line stepping OVER function calls, while `s` (**step**) dives INSIDE the called function. Use `r` (**return**) to finish the current function, `c` (**continue**) to resume until the next breakpoint, `w` (**where**) to view the call stack, `l` (**list**) to view surrounding source, `p expr` to evaluate expressions, and `pdb.pm()` to inspect the exact stack frame after an uncaught crash.',
        snippet: `# Cheat sheet inside (Pdb) prompt:
# n -> step OVER function call to next line
# s -> step INTO function call body
# w -> print full call stack (Where am I?)
# p total -> print expression value live
# c -> continue until next breakpoint()
def calc_discount(price, pct):
    # breakpoint()
    return price * (1 - pct / 100.0)
print(calc_discount(200, 15))`,
        examples: [
          {
            label: 'Normal: Inspecting Intermediate Steps Cleanly',
            code: `def apply_tax(amount, rate):
    tax = round(amount * rate, 2)
    # In pdb: p tax  -> inspect before returning
    return round(amount + tax, 2)

print("Total:", apply_tax(200.0, 0.18))`,
            expectedOutput: 'Total: 236.0',
            whyItWorks: 'Splitting `tax` onto its own line gives `pdb` a clean stopping point where `p tax` reveals intermediate math before returning.',
          },
          {
            label: 'Edge/Trap: Stepping Over (n) vs Stepping Into (s) a Buggy Helper',
            code: `def discount_rate(tier):
    return 20 if tier == "VIP" else 5

def final_price(price, tier):
    # Pressing 'n' skips discount_rate; pressing 's' enters it!
    pct = discount_rate(tier.strip())
    return price * (1 - pct / 100)

print(final_price(100, " VIP "))`,
            expectedOutput: '80.0',
            whyItWorks: 'If `tier` had trailing spaces, stepping INTO `discount_rate` with `s` reveals why `" VIP "` failed equality before `.strip()` fixed it.',
          },
          {
            label: 'Real Mini-Scenario: Post-Mortem Traceback Inspection Pattern',
            code: `import traceback

def divide_batch(nums, denom):
    return [n / denom for n in nums]

try:
    divide_batch([10, 20], 0)
except ZeroDivisionError as err:
    tb_lines = traceback.format_exc().strip().splitlines()
    print("Last line:", tb_lines[-1])`,
            expectedOutput: 'Last line: ZeroDivisionError: division by zero',
            whyItWorks: 'In an interactive shell, calling `pdb.pm()` right after an unhandled exception drops you onto the failing frame shown at the bottom of the traceback.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'breakpoint()', meaning: 'Drops execution into interactive pdb debugger prompt' },
          { symbol: 'n vs s', meaning: 'n executes current line stepping OVER calls; s enters INSIDE the call' },
          { symbol: 'w / p expr', meaning: 'Prints full call stack / evaluates variable or expression live' },
          { symbol: 'pdb.pm()', meaning: 'Post-mortem debug at the exact traceback frame after a crash' },
        ],
        rememberHook: '`n` steps over, `s` steps into, `w` shows stack frames, `c` continues, `pdb.pm()` inspects crashes!',
        checkQuestion: 'When would you press `s` instead of `n` in `pdb`, and what does `pdb.pm()` let you inspect? Ready for Topic 2?',
      },
      {
        title: '2. Automated Testing with unittest & Virtual Environments (venv)',
        subtopics: [
          'python -m venv .venv Isolation',
          'unittest.TestCase & test_* Prefix',
          'setUp() & tearDown() Per-Test Fixtures',
          'assertEqual, assertTrue & assertAlmostEqual',
          'with self.assertRaises(Exc):',
        ],
        analogy:
          '`venv` gives every project its own clean toolbox so upgrading Pandas for Project B never breaks Project A!',
        explanation:
          'Before installing packages, create an isolated environment with `python -m venv .venv` so dependencies never collide across projects. To guard code against regressions, Python\'s built-in **`unittest`** framework uses classes inheriting from `unittest.TestCase`. Only methods starting with **`test_`** are discovered and executed! To avoid shared-state pollution across tests, put fresh setup in **`setUp()`** (runs before EVERY test method) and cleanup in **`tearDown()`** (runs after EVERY test method). Verify outputs with `self.assertEqual(got, exp)`, `self.assertTrue(...)`, and confirm failure paths with `with self.assertRaises(ValueError): ...`.',
        snippet: `import unittest

class TestMath(unittest.TestCase):
    def setUp(self):
        self.nums = [10, 20, 30]

    def test_sum(self):
        self.assertEqual(sum(self.nums), 60)

    def test_zero_div(self):
        with self.assertRaises(ZeroDivisionError):
            _ = 10 / 0

suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestMath)
print("Tests loaded:", suite.countTestCases())`,
        examples: [
          {
            label: 'Normal: Running a TestCase Programmatically',
            code: `import io, unittest

class TestCalc(unittest.TestCase):
    def setUp(self):
        self.items = [5, 10, 15]
    def test_total(self):
        self.assertEqual(sum(self.items), 30)

res = unittest.TextTestRunner(stream=io.StringIO()).run(
    unittest.defaultTestLoader.loadTestsFromTestCase(TestCalc)
)
print("Ran:", res.testsRun, "| OK:", res.wasSuccessful())`,
            expectedOutput: 'Ran: 1 | OK: True',
            whyItWorks: '`TestLoader` discovers `test_total`, calls `setUp()` first, runs the assertion, and reports `wasSuccessful() == True`.',
          },
          {
            label: 'Edge/Trap: Missing test_ Prefix Is Silently Skipped',
            code: `import unittest

class TestNamingTrap(unittest.TestCase):
    def check_broken(self):      # Wrong prefix! Never runs!
        self.assertEqual(1, 999)
    def test_real(self):
        self.assertEqual(2 + 2, 4)

suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestNamingTrap)
print("Discovered count:", suite.countTestCases())`,
            expectedOutput: 'Discovered count: 1',
            whyItWorks: '`unittest` only loads methods starting with `test_`, so `check_broken` is completely ignored — always start test methods with `test_`!',
          },
          {
            label: 'Real Mini-Scenario: Verifying Negative Price Guard with assertRaises',
            code: `import io, unittest

def set_price(p):
    if p < 0:
        raise ValueError("negative price")
    return p

class TestPricing(unittest.TestCase):
    def test_rejects_negative(self):
        with self.assertRaises(ValueError):
            set_price(-10)

res = unittest.TextTestRunner(stream=io.StringIO()).run(
    unittest.defaultTestLoader.loadTestsFromTestCase(TestPricing)
)
print("Error guard passed:", res.wasSuccessful())`,
            expectedOutput: 'Error guard passed: True',
            whyItWorks: '`with self.assertRaises(ValueError):` passes ONLY when `set_price(-10)` throws `ValueError`, catching missing validation immediately.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'python -m venv .venv', meaning: 'Creates isolated project-local Python + pip environment' },
          { symbol: 'setUp(self) / tearDown(self)', meaning: 'Fixture hooks executed freshly before/after every test_* method' },
          { symbol: 'assertRaises(Exc)', meaning: 'Passes ONLY if the expected exception is thrown' },
        ],
        rememberHook: 'Only methods named `test_*` get executed by `unittest`! Isolate fresh fixtures in `setUp()`.',
        checkQuestion: 'Why does `setUp()` run before EVERY test method instead of once, and why is `check_sum()` skipped by `unittest`? Ready for Topic 3?',
      },
      {
        title: '3. JSON Parsing & Schema Validation Boundaries',
        subtopics: [
          'json.loads() & json.dumps()',
          'Handling json.JSONDecodeError',
          'Container & Required Key Checks',
          'The isinstance(True, int) Bool Trap',
          'Domain Range Validation (qty >= 1)',
        ],
        analogy:
          'External JSON is untrusted baggage at airport security: `json.loads()` only checks syntax (`{}` matches), NOT whether required fields or positive numbers exist!',
        explanation:
          'Calling `json.loads(text)` turns JSON text into Python dicts, lists, strings, numbers, booleans, and `None`, raising `json.JSONDecodeError` on syntax errors like single quotes, trailing commas, or unclosed braces. However, valid JSON syntax does NOT guarantee valid business data! Always validate the **schema** after parsing: check the outer container type (`isinstance(data, list)`), check required keys (`"qty" in item`), verify exact field types — watching out for Python\'s inheritance trap where `isinstance(True, int)` evaluates to **`True`** (always add `not isinstance(x, bool)`!) — and enforce domain bounds such as `qty >= 1`.',
        snippet: `import json

raw = '[{"item": "Book", "qty": 2}]'
data = json.loads(raw)
valid = isinstance(data, list) and all(
    isinstance(d, dict) and isinstance(d.get("qty"), int)
    and not isinstance(d.get("qty"), bool) and d["qty"] >= 1
    for d in data
)
print("Valid JSON payload:", valid)`,
        examples: [
          {
            label: 'Normal: Parsing & Validating a Clean Order List',
            code: `import json

payload = '[{"sku": "KB-1", "qty": 3}]'
items = json.loads(payload)
total_qty = sum(row["qty"] for row in items)
print("Parsed count:", len(items), "| Total qty:", total_qty)`,
            expectedOutput: 'Parsed count: 1 | Total qty: 3',
            whyItWorks: 'Double-quoted valid JSON parses cleanly via `json.loads` into a Python `list` of `dict` records ready for aggregation.',
          },
          {
            label: 'Edge/Trap: Single Quotes (JSONDecodeError) & Bool-as-Int Trap',
            code: `import json

try:
    json.loads("{'qty': 2}")   # Single quotes are INVALID JSON!
except json.JSONDecodeError:
    print("Blocked bad JSON syntax")

qty = True
print("isinstance(True, int):", isinstance(qty, int), "| Strict int:", type(qty) is int)`,
            expectedOutput: 'Blocked bad JSON syntax\nisinstance(True, int): True | Strict int: False',
            whyItWorks: 'JSON strictly requires double quotes, and `bool` subclasses `int` in Python so `isinstance(True, int)` silently returns `True` unless you reject `bool`.',
          },
          {
            label: 'Real Mini-Scenario: Filtering Valid API Records at Ingestion',
            code: `import json

raw = '[{"id": 1, "qty": 2}, {"id": 2, "qty": true}, {"id": 3, "qty": 0}]'
records = json.loads(raw)
valid = [
    r for r in records
    if isinstance(r.get("qty"), int) and not isinstance(r.get("qty"), bool) and r["qty"] >= 1
]
print("Accepted IDs:", [r["id"] for r in valid])`,
            expectedOutput: 'Accepted IDs: [1]',
            whyItWorks: 'Record 2 (`qty: true`) fails the `not isinstance(..., bool)` check and record 3 (`qty: 0`) fails `qty >= 1`, leaving only valid record 1.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'json.loads(s)', meaning: 'Parses JSON string into Python dicts/lists/primitives' },
          { symbol: 'not isinstance(x, bool)', meaning: 'Crucial check because bool inherits from int in Python!' },
          { symbol: 'JSONDecodeError', meaning: 'Exception thrown on invalid JSON syntax (single quotes, trailing commas)' },
        ],
        rememberHook: 'In Python, `isinstance(True, int)` is `True`! Always reject `bool` and enforce domain bounds after `json.loads()`.',
        checkQuestion: 'Why does `json.loads("{\'a\': 1}")` fail, and why must integer schema validators check `not isinstance(x, bool)`? Ready for Topic 4?',
      },
      {
        title: '4. IEEE-754 Floating-Point Limits, math.isclose & Decimal',
        subtopics: [
          'Binary IEEE-754 Float Representation',
          'Why 0.1 + 0.2 != 0.3',
          'math.isclose(a, b, rel_tol=1e-9)',
          'decimal.Decimal("0.1") from Strings',
          'The Decimal(0.1) Float-Copy Trap',
        ],
        analogy:
          'Just like `1 / 3` repeats forever in base-10 (`0.3333...`), `0.1` repeats forever in base-2 binary (`0.000110011...`) — storing a tiny rounded approximation!',
        explanation:
          'Standard Python `float` values use 64-bit IEEE-754 binary fractions. Because `0.1` and `0.2` have no exact finite representation in base-2, `0.1 + 0.2` equals `0.30000000000000004`, so `(0.1 + 0.2) == 0.3` returns **`False`**! Never compare floats with raw `==` for scientific or financial totals. For scientific calculations, use **`math.isclose(a, b, rel_tol=1e-9)`** to allow tiny rounding tolerance. For money, invoices, and tax calculations, use **`from decimal import Decimal`** initialized from **strings** like `Decimal("0.1")` — NEVER pass a binary float like `Decimal(0.1)`, because that copies the binary rounding error straight into Decimal!',
        snippet: `import math
from decimal import Decimal

print("Float == :", (0.1 + 0.2) == 0.3)          # False!
print("isclose  :", math.isclose(0.1 + 0.2, 0.3))# True
print("Decimal  :", Decimal("0.1") + Decimal("0.2") == Decimal("0.3")) # True`,
        examples: [
          {
            label: 'Normal: Comparing Floats with math.isclose',
            code: `import math

total = 0.1 + 0.2
print("Raw equal:", total == 0.3, "| isclose:", math.isclose(total, 0.3))`,
            expectedOutput: 'Raw equal: False | isclose: True',
            whyItWorks: '`math.isclose` checks whether the tiny `5.55e-17` IEEE-754 difference falls within relative tolerance `1e-9`.',
          },
          {
            label: 'Edge/Trap: Passing Float vs String into Decimal()',
            code: `from decimal import Decimal

bad = Decimal(0.1)      # Copies IEEE-754 binary approximation!
good = Decimal("0.1")   # Exact base-10 value!
print("From float:", str(bad)[:12], "| From str:", good)`,
            expectedOutput: 'From float: 0.1000000000 | From str: 0.1',
            whyItWorks: '`Decimal(0.1)` converts the already-imprecise binary float `0.10000000000000000555...`, whereas `Decimal("0.1")` parses base-10 digits cleanly.',
          },
          {
            label: 'Real Mini-Scenario: Exact Invoice Subtotal + 18% GST Rounding',
            code: `from decimal import Decimal, ROUND_HALF_UP

price = Decimal("19.99")
qty = Decimal("3")
subtotal = price * qty
total = (subtotal * Decimal("1.18")).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
print("Subtotal:", subtotal, "| Final Bill:", total)`,
            expectedOutput: 'Subtotal: 59.97 | Final Bill: 70.76',
            whyItWorks: 'Using string-initialized `Decimal` with `.quantize(Decimal("0.01"))` guarantees exact cent-level accounting with zero binary drift.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'math.isclose(a, b)', meaning: 'Safe tolerance-based float comparison' },
          { symbol: 'Decimal("0.1")', meaning: 'Exact base-10 decimal arithmetic (must pass string!)' },
          { symbol: 'quantize(Decimal("0.01"))', meaning: 'Rounds monetary Decimal totals cleanly to 2 decimal places' },
          { symbol: 'IEEE-754', meaning: 'Hardware binary float standard where 0.1 + 0.2 != 0.3' },
        ],
        rememberHook: 'Pass STRINGS to `Decimal("0.1")`; passing `Decimal(0.1)` copies the IEEE-754 float error right into Decimal!',
        checkQuestion: 'Why does `Decimal(0.1)` fail exactness while `Decimal("0.1")` succeeds, and when should you use `math.isclose` vs `Decimal`? Ready for Memory Trace & Lab 42?',
      },
    ],
    memoryHooks: [
      { question: 'What is the difference between `n` and `s` in `pdb`?', answer: '`n` executes the line stepping over function calls; `s` steps inside the called function body.' },
      { question: 'Why does `(0.1 + 0.2) == 0.3` return `False` in Python?', answer: 'IEEE-754 binary floats cannot store 0.1 or 0.2 cleanly, resulting in `0.30000000000000004`.' },
      { question: 'Why check `not isinstance(x, bool)` when validating `int` in JSON?', answer: 'Because `bool` is a subclass of `int` (`isinstance(True, int) == True`)!' },
    ],
    predictBeforeRun: {
      prompt: 'What does `isinstance(True, int) and Decimal("0.1") + Decimal("0.2") == Decimal("0.3")` evaluate to?',
      brokenCode: `from decimal import Decimal
print(isinstance(True, int), Decimal("0.1") + Decimal("0.2") == Decimal("0.3"))`,
      fixedCode: 'bool subclasses int, and Decimal exact base-10 strings add cleanly.',
      options: ['False True', 'True False', 'True True', 'False False'],
      correctIndex: 2,
      explanation: '`bool` inherits from `int` (`isinstance(True, int)` is `True`), AND `Decimal("0.1") + Decimal("0.2")` equals exact `Decimal("0.3")`, printing `True True`!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 3,
        caption: 'IEEE-754 float `0.1 + 0.2` rounds in binary to `0.30000000000000004`, failing `== 0.3`, while `Decimal("0.1")` stores exact digits `(1, -1)`.',
        codeExcerpt: 'exact = Decimal("0.1") + Decimal("0.2")',
        cells: [
          { id: 'flt', name: '0.1 + 0.2 (float)', type: 'float', value: '0.30000000000000004', address: '0xB100', region: 'heap', note: 'Binary rounding tail' },
          { id: 'dec', name: 'Decimal total', type: 'Decimal', value: "Decimal('0.3')", address: '0xB140', region: 'heap', note: 'Exact base-10 precision' },
        ],
      },
      {
        step: 2,
        line: 5,
        caption: 'Schema guard inspects each JSON dict: non-bool int `qty >= 1` and valid non-negative decimal string `price`.',
        codeExcerpt: 'not isinstance(q, bool) and isinstance(q, int)',
        cells: [
          { id: 'sch', name: 'schema_valid', type: 'bool', value: 'True', address: '0xB180', region: 'stack', note: 'Safe boundary validated' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to parse untrusted JSON safely and add exact Decimal prices:',
      lines: [
        'import json',
        'from decimal import Decimal',
        'items = json.loads(raw_text)',
        'total = sum(Decimal(str(it["price"])) * it["qty"] for it in items)',
        'print(f"{total:.2f}")',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Imports -> parse JSON -> sum Decimal totals -> formatted print.',
    },
    challenge: {
      title: 'Engineering Lab: Safe JSON Schema Validator & Exact Decimal Checkout',
      prompt:
        'Read Line 1 (`raw_json`) and Line 2 (`expected_str`).\nValidate & compute strictly in this order:\n1. Parse `raw_json` with `json.loads()`. If `json.JSONDecodeError`, print `INVALID_JSON` and exit.\n2. Verify payload is a `list` of `dict`s where every dict has:\n   - `"price"`: string/int/float (NOT bool) convertible to non-negative `Decimal(str(...))`\n   - `"qty"`: strict `int` (`isinstance(q, int) and not isinstance(q, bool)`) with `q >= 1`\n   If any check fails, print `SCHEMA_ERROR` and exit.\n3. Compute `exact = sum(Decimal(str(x["price"])) * x["qty"] ...)` and float sum `flt = sum(float(x["price"]) * x["qty"] ...)`, then print:\n`total={exact:.2f} exact_match={exact == Decimal(expected_str)} close_float={math.isclose(flt, float(expected_str))}`',
      starterFiles: {
        'main.py': `import json
import math
from decimal import Decimal, InvalidOperation

raw_json = input()
expected_str = input().strip()

# TODO: parse JSON -> INVALID_JSON on JSONDecodeError
# TODO: validate list of dicts with valid non-bool price >= 0 and non-bool int qty >= 1 -> SCHEMA_ERROR
# TODO: compute Decimal total & float total and print formatted line
`,
      },
      solutionCode: `import json
import math
from decimal import Decimal, InvalidOperation

raw_json = input()
expected_str = input().strip()

try:
    data = json.loads(raw_json)
except json.JSONDecodeError:
    print("INVALID_JSON")
    raise SystemExit(0)

if not isinstance(data, list):
    print("SCHEMA_ERROR")
    raise SystemExit(0)

exact = Decimal("0")
flt = 0.0
for item in data:
    if not isinstance(item, dict) or "price" not in item or "qty" not in item:
        print("SCHEMA_ERROR")
        raise SystemExit(0)
    q = item["qty"]
    p_raw = item["price"]
    if isinstance(q, bool) or not isinstance(q, int) or q < 1 or isinstance(p_raw, bool):
        print("SCHEMA_ERROR")
        raise SystemExit(0)
    try:
        p_dec = Decimal(str(p_raw))
    except (InvalidOperation, ValueError):
        print("SCHEMA_ERROR")
        raise SystemExit(0)
    if p_dec < 0:
        print("SCHEMA_ERROR")
        raise SystemExit(0)
    exact += p_dec * q
    flt += float(p_raw) * q

exp_dec = Decimal(expected_str)
print(f"total={exact:.2f} exact_match={exact == exp_dec} close_float={math.isclose(flt, float(expected_str))}")
`,
      testCases: [
        {
          id: 'tc-42-1',
          tier: 'basic',
          label: 'Classic IEEE-754 0.10 + 0.20 == 0.30 exact Decimal check',
          stdin: '[{"price": "0.10", "qty": 1}, {"price": "0.20", "qty": 1}]\n0.30\n',
          expectedStdout: 'total=0.30 exact_match=True close_float=True',
        },
        {
          id: 'tc-42-2',
          tier: 'edge',
          label: 'Malformed JSON caught cleanly',
          stdin: '{broken_json\n0.00\n',
          expectedStdout: 'INVALID_JSON',
        },
        {
          id: 'tc-42-3',
          tier: 'stress',
          label: 'Schema validation rejects bool qty or qty < 1',
          stdin: '[{"price": "19.99", "qty": 0}]\n0.00\n',
          expectedStdout: 'SCHEMA_ERROR',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot unittest & Floating-Point Money Bugs',
      context: 'Select ALL buggy lines below.',
      lines: [
        'import unittest',
        'from decimal import Decimal',
        'class CalcTests(unittest.TestCase):',
        '    def check_tax(self):',
        '        self.assertEqual(Decimal(0.1) + Decimal(0.2), Decimal(0.3))',
        '        assert (0.1 + 0.2) == 0.3',
      ],
      acceptedLines: [3, 4, 5],
      explanation:
        'Line 4 does NOT start with `test_`, so `unittest` silently skips it! Line 5 passes binary floats `0.1` instead of strings `"0.1"` into `Decimal()`; Line 6 uses raw `==` on IEEE-754 floats (`0.1 + 0.2 != 0.3`).',
      fixSnippet: `    def test_tax(self):
        self.assertEqual(Decimal("0.1") + Decimal("0.2"), Decimal("0.3"))
        self.assertTrue(math.isclose(0.1 + 0.2, 0.3))`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain `pdb` navigation (`n` vs `s` vs `w`), why `unittest` requires `test_*` methods, and why financial code MUST use `Decimal("...")` instead of binary `float`.',
      rubricKeywords: ['pdb', 'step', 'unittest', 'ieee', 'decimal', 'schema'],
      sampleChecklist: [
        'n steps over calls, s steps into calls, w shows the stack traceback.',
        'unittest discovers methods prefixed with test_ and runs setUp before each.',
        'Binary IEEE-754 floats cannot represent 0.1 exactly; Decimal("0.1") avoids rounding error.',
      ],
    },
    drawers: {
      oaPatterns: [
        'In interviews, if asked how to test code throwing an exception, cite `with self.assertRaises(ValueError): ...` — NEVER write bare `try/except` inside tests where forgetting `self.fail()` hides missing errors!',
      ],
      underTheHood: [
        'Python runs `bool` as `class bool(int)` (`True == 1`, `False == 0`) — which is why `isinstance(True, int)` is `True` and JSON `{"qty": true}` sneaks past naive `isinstance(q, int)` checks!',
      ],
    },
  },
  {
    id: 'ch-43',
    chapterNumber: 15,
    trackId: 11,
    language: 'python',
    title: 'Pandas GroupBy, Feature Encoding, Big Data Patterns & EDA Plots',
    subtitle: 'split-apply-combine, Nominal vs Ordinal/One-Hot Encoding, Dask/Sparse/MapReduce & Matplotlib EDA',
    mentalModel:
      'Think of `groupby` as **Split -> Apply -> Combine**: slice a table into mini-tables per category, summarize each mini-table (`mean`, `count`), and glue the summaries back together. And think of **One-Hot Encoding** as turning text categories into binary indicator columns — dropping 1 redundant column to avoid the Dummy Variable Trap!',
    keyTakeaways: [
      '`df.groupby("col").agg(["count", "mean"])` implements **Split-Apply-Combine**, transforming group columns into the result index (call `.reset_index()` if you need flat columns).',
      'Encode categorical features carefully: **Ordinal** (`Low < Med < High`) maps to ordered numbers `[0, 1, 2]`, while **Nominal** (`Chennai`, `Delhi`, `Mumbai`) MUST use **One-Hot Encoding** (`pd.get_dummies(col, drop_first=True)`) so ML models don\'t invent fake ordering or suffer multicollinearity (**Dummy Variable Trap**).',
      'When data exceeds RAM, use **chunking / out-of-core tools (`Dask`, `bcolz`)**, **online mini-batch algorithms**, **MapReduce**, or **sparse matrices** (storing only non-zero entries).',
      'EDA classifies plots into **Univariate** (1 variable: `hist`, `box`), **Bivariate** (2 variables: `scatter`, grouped `bar`), and **Multivariate** (3+ variables: `subplot` grids, pairplots, colored scatter).',
    ],
    conceptSteps: [
      {
        title: '1. Pandas GroupBy (Split-Apply-Combine) & Handling Missing Values',
        subtopics: [
          'pd.to_numeric(..., errors="coerce")',
          'fillna() Imputation vs dropna()',
          'Split-Apply-Combine Pattern',
          'groupby(col).agg(["count", "mean"])',
          'Flattening Index with reset_index()',
        ],
        analogy:
          'Sorting exam papers into separate piles by Department (`Split`), averaging each pile (`Apply`), and writing a summary report table (`Combine`).',
        explanation:
          'Before grouping data, clean broken values so aggregates do not silently skew or crash. Call `pd.to_numeric(s, errors="coerce")` to turn invalid text like `"NA"` into `NaN`, then either impute missing entries with `df["col"].fillna(df["col"].mean())` or drop incomplete rows with `df.dropna()`. Once clean, `df.groupby("dept")["salary"].agg(["count", "mean"])` implements **Split-Apply-Combine**, splitting rows by key, applying multiple aggregates per bucket, and combining the results into a summary DataFrame (call `.reset_index()` if you want flat columns again).',
        snippet: `import pandas as pd

df = pd.DataFrame({
    "dept": ["Eng", "Eng", "Sales"],
    "sal": [120.0, 200.0, None]
})
df["sal"] = df["sal"].fillna(df["sal"].mean())
summary = df.groupby("dept")["sal"].agg(["count", "mean"])
print(summary)`,
        examples: [
          {
            label: 'Normal: Mean Imputation + GroupBy Aggregation',
            code: `import pandas as pd

df = pd.DataFrame({"dept": ["Eng", "Eng", "Sales"], "sal": [120.0, 200.0, None]})
df["sal"] = df["sal"].fillna(df["sal"].mean())
out = df.groupby("dept")["sal"].agg(["count", "mean"]).reset_index()
print(out.to_dict(orient="records"))`,
            expectedOutput: "[{'dept': 'Eng', 'count': 2, 'mean': 160.0}, {'dept': 'Sales', 'count': 1, 'mean': 160.0}]",
            whyItWorks: '`fillna` fills `Sales` with the column mean `160.0`, then `groupby` computes both `count` and `mean` per department and `reset_index()` restores `dept` as a regular column.',
          },
          {
            label: 'Edge/Trap: Coercing Dirty Strings Before Grouping',
            code: `import pandas as pd

df = pd.DataFrame({"team": ["A", "A", "B"], "pts": ["10", "bad", "20"]})
df["pts"] = pd.to_numeric(df["pts"], errors="coerce")
print("NaNs:", int(df["pts"].isna().sum()), "| Sums:", df.groupby("team")["pts"].sum().to_dict())`,
            expectedOutput: "NaNs: 1 | Sums: {'A': 10.0, 'B': 20.0}",
            whyItWorks: '`errors="coerce"` converts `"bad"` cleanly to `NaN` instead of crashing, and Pandas `sum()` skips `NaN` automatically.',
          },
          {
            label: 'Real Mini-Scenario: Regional Revenue & Average Order Report',
            code: `import pandas as pd

orders = pd.DataFrame({
    "region": ["North", "South", "North", "South"],
    "amt": [250.0, 400.0, 350.0, 200.0]
})
report = orders.groupby("region")["amt"].agg(["count", "sum", "mean"])
print(report.loc["North"].to_dict())`,
            expectedOutput: "{'count': 2.0, 'sum': 600.0, 'mean': 300.0}",
            whyItWorks: 'Passing `["count", "sum", "mean"]` to `.agg()` computes all three business metrics in a single grouped pass.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'pd.to_numeric(..., coerce)', meaning: 'Converts bad text strings cleanly to NaN instead of crashing' },
          { symbol: 'fillna(val)', meaning: 'Replaces NaN entries with mean, median, or domain default' },
          { symbol: 'groupby(k).agg([...])', meaning: 'Runs multiple aggregates per group cleanly in one pass' },
          { symbol: 'reset_index()', meaning: 'Turns grouped index keys back into normal columns' },
        ],
        rememberHook: 'Clean `NaN`s first -> Split by key -> Apply aggregate (`count`, `mean`, `sum`) -> Combine (+ `reset_index()` if flat)!',
        checkQuestion: 'What does `errors="coerce"` do in `pd.to_numeric()`, and why call `.reset_index()` after `groupby`? Ready for Topic 2?',
      },
      {
        title: '2. Nominal vs Ordinal Encoding & The Dummy Variable Trap',
        subtopics: [
          'Ordinal Categories (Ordered Numbers)',
          'Nominal Categories (Unordered Labels)',
          'One-Hot Encoding with pd.get_dummies',
          'Dummy Variable Trap (Perfect Collinearity)',
          'drop_first=True (K to K - 1 Columns)',
        ],
        analogy:
          'Encoding `{Red=1, Green=2, Blue=3}` tricks a model into thinking `Blue > Red` and `Average(Red, Blue) == Green` — nonsense! One-Hot gives each Nominal color its own 0/1 switch.',
        explanation:
          'Machine learning models need numbers, not raw text, so how you encode categories matters deeply. **Ordinal** categories have a genuine rank order (`Small < Medium < Large`), so mapping them to `0, 1, 2` preserves ordering accurately. **Nominal** categories have NO intrinsic order (`Chennai`, `Delhi`, `Mumbai`), so assigning integers creates fake distance relationships. Instead, use **One-Hot Encoding** via `pd.get_dummies(series, drop_first=True, dtype=int)`. With `K` distinct cities, keeping all `K` binary columns creates the **Dummy Variable Trap** because `c1 + c2 + c3 == 1` on every row (perfect multicollinearity that breaks linear/logistic regression!). Setting `drop_first=True` emits `K - 1` columns, where all zeros represent the dropped baseline city cleanly.',
        snippet: `import pandas as pd

cities = pd.Series(["Chennai", "Delhi", "Mumbai", "Chennai"])
# 3 cities -> drop_first=True emits 2 columns (Delhi, Mumbai)
# When both are 0, model knows city == Chennai!
ohe = pd.get_dummies(cities, drop_first=True, dtype=int)
print(list(ohe.columns), ohe.shape)`,
        examples: [
          {
            label: 'Normal: Ordinal Mapping vs One-Hot drop_first=True',
            code: `import pandas as pd

df = pd.DataFrame({"size": ["Small", "Large"], "city": ["Chennai", "Delhi"]})
df["size_ord"] = df["size"].map({"Small": 0, "Medium": 1, "Large": 2})
ohe = pd.get_dummies(df["city"], drop_first=True, dtype=int)
print("Ord:", df["size_ord"].tolist(), "| OHE cols:", list(ohe.columns))`,
            expectedOutput: "Ord: [0, 2] | OHE cols: ['Delhi']",
            whyItWorks: 'Ordered sizes map to `[0, 2]` while unordered cities expand to `K - 1` binary columns (`Chennai` is implied when `Delhi == 0`).',
          },
          {
            label: 'Edge/Trap: Demonstrating Full K Dummy Column Collinearity',
            code: `import pandas as pd

colors = pd.Series(["Red", "Green", "Blue"])
full = pd.get_dummies(colors, drop_first=False, dtype=int)
row_sums = full.sum(axis=1).tolist()
safe = pd.get_dummies(colors, drop_first=True, dtype=int)
print("Full sums always 1:", row_sums, "| Safe cols:", safe.shape[1])`,
            expectedOutput: 'Full sums always 1: [1, 1, 1] | Safe cols: 2',
            whyItWorks: 'Every row in `full` sums to `1`, meaning `Red = 1 - Green - Blue` (exact collinearity); `drop_first=True` removes that redundancy.',
          },
          {
            label: 'Real Mini-Scenario: Encoding Mixed Customer Features for ML',
            code: `import pandas as pd

customers = pd.DataFrame({
    "tier": ["Bronze", "Gold", "Silver"],
    "plan": ["Free", "Pro", "Pro"]
})
customers["tier_num"] = customers["tier"].map({"Bronze": 1, "Silver": 2, "Gold": 3})
encoded = pd.get_dummies(customers.drop(columns=["tier"]), drop_first=True, dtype=int)
print(encoded.to_dict(orient="records"))`,
            expectedOutput: "[{'tier_num': 1, 'plan_Pro': 0}, {'tier_num': 3, 'plan_Pro': 1}, {'tier_num': 2, 'plan_Pro': 1}]",
            whyItWorks: 'Combining ordinal `.map()` for `tier` and `get_dummies(drop_first=True)` for `plan` yields an all-numeric feature matrix free of fake ordering or collinearity.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Ordinal', meaning: 'Ordered categories (map cleanly to 0, 1, 2...)' },
          { symbol: 'Nominal', meaning: 'Unordered labels -> require One-Hot binary columns' },
          { symbol: 'drop_first=True', meaning: 'Drops 1 of K columns to avoid Dummy Variable Trap collinearity' },
        ],
        rememberHook: 'K distinct Nominal categories -> `K` full dummy columns (trap!) OR `K - 1` with `drop_first=True`!',
        checkQuestion: 'Why is integer encoding bad for Nominal labels like cities, and how does `drop_first=True` prevent the Dummy Variable Trap? Ready for Topic 3?',
      },
      {
        title: '3. Scaling Beyond RAM: Out-of-Core, Sparse, Dask & MapReduce',
        subtopics: [
          'Chunking (chunksize) & Online partial_fit',
          'Out-of-Core Engines (Dask & bcolz)',
          'MapReduce (Map -> Shuffle -> Reduce)',
          'Sparse Matrices (CSR / COO Pairs)',
        ],
        analogy:
          'You don\'t try to swallow a whole buffet in one bite — read huge CSVs in streaming **chunks** or store mostly-zero matrices as coordinate pairs (**Sparse**)!',
        explanation:
          'Standard Pandas loads the entire dataset into RAM, which crashes with `MemoryError` on multi-gigabyte files. Four engineering patterns scale beyond physical memory. First, **Chunking & Online Mini-Batch Learning** streams slices (`pd.read_csv(..., chunksize=10000)`) and updates models incrementally (`partial_fit`). Second, **Out-of-Core / Columnar tools** like `Dask` (lazy parallel task graphs) and `bcolz` (compressed chunks) operate on data residing on disk. Third, **MapReduce** distributes work across machines by running `Map` per shard, shuffling identical keys together, and running `Reduce` to aggregate. Fourth, **Sparse Matrices** (CSR/COO) store only `(row, col, non_zero_value)` coordinates, cutting RAM 10x to 1000x on NLP bag-of-words or user-item matrices.',
        snippet: `# Concept: Sparse representation vs Dense storage
dense = [0, 0, 0, 9, 0, 0, 0, 4, 0, 0]
sparse_pairs = [(i, v) for i, v in enumerate(dense) if v != 0]
print("Stored pairs only:", sparse_pairs) # [(3, 9), (7, 4)]`,
        examples: [
          {
            label: 'Normal: Sparse Coordinate Storage vs Dense Array',
            code: `dense = [0, 0, 5, 0, 0, 0, 0, 8, 0, 0]
coo = [(i, v) for i, v in enumerate(dense) if v != 0]
rebuilt = [0] * len(dense)
for i, v in coo:
    rebuilt[i] = v
print("Sparse entries:", len(coo), "| Exact match:", rebuilt == dense)`,
            expectedOutput: 'Sparse entries: 2 | Exact match: True',
            whyItWorks: 'Storing only the 2 non-zero `(index, value)` pairs skips all 8 zeros while reconstructing the exact original vector losslessly.',
          },
          {
            label: 'Edge/Trap: Streaming Chunked Mean Without Loading Full List',
            code: `def stream_chunks(n_total, size):
    for start in range(0, n_total, size):
        yield list(range(start + 1, min(start + size, n_total) + 1))

total_sum, total_cnt = 0, 0
for chunk in stream_chunks(10, 3):
    total_sum += sum(chunk)
    total_cnt += len(chunk)
print("Streaming mean:", total_sum / total_cnt)`,
            expectedOutput: 'Streaming mean: 5.5',
            whyItWorks: 'Even when an uneven final chunk arrives (`[10]`), tracking running `total_sum` and `total_cnt` computes the exact global mean in `O(1)` RAM.',
          },
          {
            label: 'Real Mini-Scenario: Mini MapReduce Word Frequency Count',
            code: `from collections import defaultdict

docs = ["data science scales", "big data scales fast"]
mapped = [(w, 1) for doc in docs for w in doc.split()]
shuffled = defaultdict(list)
for k, v in mapped:
    shuffled[k].append(v)
reduced = {k: sum(vs) for k, vs in sorted(shuffled.items())}
print(reduced)`,
            expectedOutput: "{'big': 1, 'data': 2, 'fast': 1, 'scales': 2, 'science': 1}",
            whyItWorks: 'Each document emits `(word, 1)` pairs (`Map`), groups by key (`Shuffle`), and sums counts per key (`Reduce`) just like Hadoop/Spark.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Dask / bcolz', meaning: 'Chunked/compressed out-of-core arrays exceeding physical RAM' },
          { symbol: 'chunksize / partial_fit', meaning: 'Streams CSV rows in batches for out-of-core online updates' },
          { symbol: 'MapReduce', meaning: 'Distributed Map -> Shuffle-by-Key -> Reduce aggregation' },
          { symbol: 'Sparse Matrix', meaning: 'Skips zeros to cut RAM 10x-1000x on NLP / recommendation data' },
        ],
        rememberHook: 'Out-of-memory fix toolkit: Chunking + Online Learning, Dask/bcolz, Sparse matrices, and MapReduce!',
        checkQuestion: 'When do Sparse matrices save the most RAM, and how do Map, Shuffle, and Reduce work together? Ready for Topic 4?',
      },
      {
        title: '4. Matplotlib & DataFrame EDA (Univariate, Bivariate, Multivariate)',
        subtopics: [
          'plt.plot, Labels, Title & Grid',
          'plt.subplot(rows, cols, idx) Grids',
          'Univariate Plots (hist, box & IQR)',
          'Bivariate Plots (scatter, bar, line, area, pie)',
          'Multivariate Views (Hue Scatter & Heatmaps)',
        ],
        analogy:
          'Always visualize distributions before computing summary metrics — two completely different datasets (**Anscombe\'s Quartet**) can share identical mean and variance!',
        explanation:
          'In `matplotlib.pyplot as plt`, build clean figures using `plt.plot(x, y, marker="o", linestyle="--")`, label axes via `plt.xlabel()`, `plt.ylabel()`, and `plt.title()`, toggle `plt.grid(True)`, and arrange multi-panel views with `plt.subplot(rows, cols, idx)`. Pandas DataFrames wrap these directly with `df.plot(kind=...)`. EDA splits charts by variable count: **Univariate** plots inspect 1 column (`hist` for shape/skew, `box` for median, IQR, and outliers), **Bivariate** plots inspect 2 columns (`scatter` for correlation, `bar`/`barh`, `line`, `area`, `pie`), and **Multivariate** plots inspect 3 or more columns via hue-colored scatter plots, pairplots, or correlation heatmaps.',
        snippet: `# Standard EDA plot taxonomy in Pandas + Matplotlib:
# plt.subplot(1, 2, 1); df["salary"].plot(kind="hist", title="Univariate")
# plt.subplot(1, 2, 2); df.plot(kind="scatter", x="exp", y="salary")
eda_kinds = {"univariate": ["hist", "box"], "bivariate": ["scatter", "bar", "line"]}
print(eda_kinds["univariate"])`,
        examples: [
          {
            label: 'Normal: Selecting Plot Kinds by Variable Count',
            code: `def pick_plot(num_vars, has_numeric_pair=True):
    if num_vars == 1:
        return "hist / box (Univariate)"
    if num_vars == 2:
        return "scatter (Bivariate)" if has_numeric_pair else "bar (Bivariate)"
    return "hue-scatter / heatmap (Multivariate)"

print(pick_plot(1), "|", pick_plot(2), "|", pick_plot(3))`,
            expectedOutput: 'hist / box (Univariate) | scatter (Bivariate) | hue-scatter / heatmap (Multivariate)',
            whyItWorks: 'Matching chart type to variable count and data type prevents misleading visuals like line plots on unordered categories.',
          },
          {
            label: 'Edge/Trap: Same Mean & Range, Totally Different Distribution',
            code: `import pandas as pd

a = pd.Series([10, 10, 10, 50, 50, 50])   # Bimodal extremes
b = pd.Series([28, 29, 30, 30, 31, 32])   # Tightly centered
print("Means:", a.mean(), b.mean(), "| Stds:", round(a.std(), 1), round(b.std(), 1))`,
            expectedOutput: 'Means: 30.0 30.0 | Stds: 21.9 1.4',
            whyItWorks: 'Both series share mean `30.0`, yet a histogram or box plot immediately exposes `a` as bimodal while `b` clusters around `30`.',
          },
          {
            label: 'Real Mini-Scenario: Computing Box-Plot Outliers via IQR Rule',
            code: `import pandas as pd

salaries = pd.Series([40, 42, 45, 48, 50, 52, 120])
q1, q3 = salaries.quantile(0.25), salaries.quantile(0.75)
iqr = q3 - q1
upper_fence = q3 + 1.5 * iqr
outliers = salaries[salaries > upper_fence].tolist()
print(f"IQR={iqr}, Upper={upper_fence}, Outliers={outliers}")`,
            expectedOutput: 'IQR=7.5, Upper=62.25, Outliers=[120]',
            whyItWorks: 'A box plot flags points above `Q3 + 1.5 * IQR` as dots, cleanly isolating `120` as an outlier above `62.25`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'plt.subplot(r, c, i)', meaning: 'Places chart #i inside an r-by-c multi-plot grid' },
          { symbol: 'Univariate (hist/box)', meaning: 'Inspects single-column spread, skewness, IQR, and outliers' },
          { symbol: 'Bivariate (scatter/bar)', meaning: 'Inspects correlation or group differences across 2 columns' },
          { symbol: 'Multivariate', meaning: 'Visualizes 3+ features simultaneously (hue scatter, correlation heatmap)' },
        ],
        rememberHook: '`hist`/`box` = 1 variable (Univariate); `scatter`/`bar` = 2 variables (Bivariate); hue/heatmap = 3+ (Multivariate)!',
        checkQuestion: 'Why can two datasets have the same mean yet look completely different on a histogram or box plot? Ready for Memory Trace & Lab 43?',
      },
    ],
    memoryHooks: [
      { question: 'Why pass `drop_first=True` in `pd.get_dummies()`?', answer: 'To drop 1 redundant dummy column out of K categories and prevent the Dummy Variable Trap (perfect multicollinearity).' },
      { question: 'Name 3 techniques for datasets larger than RAM.', answer: 'Chunking/online mini-batch learning, Dask/bcolz out-of-core storage, sparse matrices, and MapReduce.' },
      { question: 'Which plots diagnose Univariate outliers vs Bivariate correlation?', answer: '`boxplot` / `hist` for Univariate distributions; `scatter` plot for Bivariate correlation.' },
    ],
    predictBeforeRun: {
      prompt: 'If a column `city` has 4 unique values (`["BLR", "CHN", "DEL", "MUM"]`), how many columns does `pd.get_dummies(city, drop_first=True)` return?',
      brokenCode: `import pandas as pd
s = pd.Series(["BLR", "CHN", "DEL", "MUM"])
print(pd.get_dummies(s, drop_first=True).shape[1])`,
      fixedCode: 'K - 1 columns (4 - 1 = 3).',
      options: ['4', '3', '2', '1'],
      correctIndex: 1,
      explanation: 'With `K = 4` unique nominal values, `drop_first=True` removes the first sorted level (`BLR`) and keeps `K - 1 = 3` dummy columns.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 4,
        caption: '`fillna(mean)` imputes missing `NaN` values (`140.0`) before `groupby("dept")` splits rows cleanly.',
        codeExcerpt: 'df["salary"] = df["salary"].fillna(mean_sal)',
        cells: [
          { id: 'imp', name: 'Imputed Mean', type: 'float', value: '140.0', address: '0xC100', region: 'heap', note: 'Replaces NA safely' },
        ],
      },
      {
        step: 2,
        line: 8,
        caption: '`pd.get_dummies(..., drop_first=True)` expands 3 cities into 2 non-redundant binary indicator columns.',
        codeExcerpt: 'ohe = pd.get_dummies(df["city"], drop_first=True)',
        cells: [
          { id: 'ohe', name: 'ohe.shape[1]', type: 'int', value: '2', address: '0xC140', region: 'stack', note: 'K - 1 avoids Dummy Trap' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to parse missing numbers cleanly, impute the column mean, and run groupby:',
      lines: [
        'import pandas as pd',
        'df["salary"] = pd.to_numeric(df["salary"], errors="coerce")',
        'mean_val = df["salary"].mean()',
        'df["salary"] = df["salary"].fillna(0.0 if pd.isna(mean_val) else mean_val)',
        'res = df.groupby("dept")["salary"].agg(["count", "mean"])',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Import -> coerce numeric -> compute mean -> fillna -> groupby + agg.',
    },
    challenge: {
      title: 'DS Lab 2: Pandas Missing Imputation, GroupBy & One-Hot Pipeline',
      prompt:
        'Read integer `n`, then `n` CSV lines `dept,city,salary` (note `salary` may be `NA`).\n1. Parse into a Pandas DataFrame, converting `salary` via `pd.to_numeric(..., errors="coerce")`.\n2. Replace `NaN` salaries with the overall column mean (`0.0` if all entries are `NaN`).\n3. Run `df.groupby("dept")["salary"].agg(["count", "mean"])` sorted alphabetically by `dept`, printing one line per department:\n   `<dept>:count=<int>,mean=<float:.1f>`\n4. Run `pd.get_dummies(df["city"], drop_first=True)` and print final line:\n   `ohe_cols=<int>`',
      starterFiles: {
        'main.py': `import pandas as pd

n = int(input())
rows = [input().strip().split(",") for _ in range(n)]
df = pd.DataFrame(rows, columns=["dept", "city", "salary"])

# TODO: convert salary numeric (coerce), fillna with mean (0.0 if all NaN)
# TODO: groupby("dept")["salary"].agg(["count", "mean"]) sorted by dept and print
# TODO: print ohe_cols=<int> using pd.get_dummies(df["city"], drop_first=True)
`,
      },
      solutionCode: `import pandas as pd

n = int(input())
rows = [input().strip().split(",") for _ in range(n)]
df = pd.DataFrame(rows, columns=["dept", "city", "salary"])

df["salary"] = pd.to_numeric(df["salary"], errors="coerce")
mean_sal = df["salary"].mean()
df["salary"] = df["salary"].fillna(0.0 if pd.isna(mean_sal) else mean_sal)

summary = df.groupby("dept")["salary"].agg(["count", "mean"]).sort_index()
for dept, row in summary.iterrows():
    print(f"{dept}:count={int(row['count'])},mean={float(row['mean']):.1f}")

ohe = pd.get_dummies(df["city"], drop_first=True)
print(f"ohe_cols={ohe.shape[1]}")
`,
      testCases: [
        {
          id: 'tc-43-1',
          tier: 'basic',
          label: 'Impute single NA, aggregate 2 depts & 3 cities -> 2 OHE cols',
          stdin: '4\nEng,Chennai,120\nEng,Delhi,200\nSales,Chennai,NA\nSales,Mumbai,100\n',
          expectedStdout: 'Eng:count=2,mean=160.0\nSales:count=2,mean=120.0\nohe_cols=2',
        },
        {
          id: 'tc-43-2',
          tier: 'edge',
          label: 'Single unique city -> ohe_cols=0',
          stdin: '2\nHR,Pune,80\nHR,Pune,120\n',
          expectedStdout: 'HR:count=2,mean=100.0\nohe_cols=0',
        },
        {
          id: 'tc-43-3',
          tier: 'stress',
          label: 'All NA salaries gracefully default mean to 0.0',
          stdin: '2\nOps,BLR,NA\nOps,HYD,NA\n',
          expectedStdout: 'Ops:count=2,mean=0.0\nohe_cols=1',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot Data Leakage, Dummy Trap & Encoding Bugs',
      context: 'Select ALL buggy lines below.',
      lines: [
        'import pandas as pd',
        'df["color_id"] = df["color"].map({"Red": 1, "Blue": 2, "Green": 3})',
        'X = pd.get_dummies(df["city"], drop_first=False)',
        'df["sal"] = pd.to_numeric(df["sal"], errors="coerce")',
        'df["sal"] = df["sal"].fillna(df["sal"].mean())',
      ],
      acceptedLines: [1, 2],
      explanation:
        'Line 2 forces artificial integer ordering (`Green > Red`) onto a **Nominal** color column (`One-Hot` needed!). Line 3 keeps all `K` dummy columns (`drop_first=False`), creating exact linear dependence (**Dummy Variable Trap**) for linear models!',
      fixSnippet: `ohe = pd.get_dummies(df[["color", "city"]], drop_first=True)`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain Split-Apply-Combine in `groupby()`, why Nominal columns need One-Hot Encoding with `drop_first=True`, and how `Dask`/Sparse matrices solve datasets larger than RAM.',
      rubricKeywords: ['split', 'nominal', 'ordinal', 'dummy', 'sparse', 'univariate'],
      sampleChecklist: [
        'groupby splits into groups, applies agg functions, and combines results.',
        'Nominal features lack order; drop_first=True removes 1 column to avoid multicollinearity.',
        'Sparse matrices skip zeros, while Dask/chunking process data larger than memory.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Notice `groupby("k", as_index=False)` keeps the grouping column as a normal DataFrame column right away instead of pushing it into the row index!',
      ],
      underTheHood: [
        'Anscombe\'s Quartet famously has 4 tables with identical mean, variance, and correlation — reminding every engineer to run visual EDA plots alongside numbers.',
      ],
    },
  },
  {
    id: 'ch-44',
    chapterNumber: 16,
    trackId: 11,
    language: 'python',
    title: 'Web Backends with Django: MVT, URL Routing, ORM, Forms & CSRF',
    subtitle: 'virtualenv, startproject vs startapp, urls/views, Templates, Middleware, Migrations & CSRF security',
    mentalModel:
      'Think of Django **MVT** like a clean restaurant: **`urls.py`** is the host reading the URL and escorting the request to a table; the **View** (Python) fetches ingredients from the **Model** (SQL database via ORM), validates incoming order **Forms** (checking **CSRF** security stamps), and renders the **Template** HTML plate back to the browser!',
    keyTakeaways: [
      'Django uses **MVT** (**Model-View-Template**): `Model` manages SQL tables via ORM, `View` handles Python business logic (`HttpRequest -> HttpResponse`), and `Template` handles HTML presentation (Django itself plays the "Controller" via URL routing).',
      'Project setup runs `django-admin startproject mysite` (global settings + root `urls.py`) and `python manage.py startapp blog` (modular feature app registered in `INSTALLED_APPS`).',
      'Templates use `{{ variable }}` for output (HTML-auto-escaped against XSS!) and `{% if %}...{% endif %}` / `{% for %}...{% endfor %}` tags; every `<form method="post">` MUST embed `{% csrf_token %}` so Middleware blocks forged cross-site POST attacks (**403 Forbidden**).',
      'Schema updates use two commands: `python manage.py makemigrations` (creates migration diff files from `models.py`) followed by `python manage.py migrate` (executes SQL on the DB); custom field validators raise `ValidationError`.',
    ],
    conceptSteps: [
      {
        title: '1. MVT Architecture, startproject vs startapp & Request Lifecycle',
        subtopics: [
          'MVT (Model-View-Template) vs MVC',
          'startproject vs startapp & INSTALLED_APPS',
          'WSGI / ASGI & Middleware Hooks',
          'urls.py Path Routing & View Function',
          'render(request, template, context) -> HttpResponse',
        ],
        analogy:
          'A **Project** is the whole shopping mall (`settings.py`, root `urls.py`); each **App** (`blog`, `users`) is an individual store plugged into `INSTALLED_APPS`.',
        explanation:
          'Django follows **MVT (Model-View-Template)** rather than traditional MVC: the **Model** talks to SQL tables via ORM, the **View** holds Python request-handling logic, the **Template** renders HTML, and Django\'s own URL dispatcher acts as the Controller. When an HTTP request arrives over WSGI or ASGI, it first passes through **Middleware** hooks (sessions, authentication, CSRF checks). Next, `urls.py` matches the path pattern and calls the matching **View** function, which queries **Models** (`Article.objects.filter(...)`) and returns `render(request, "list.html", context)` as an `HttpResponse`.',
        snippet: `# Classic Django project setup & MVT flow:
# python -m venv .venv && django-admin startproject shop
# python manage.py startapp catalog   (add 'catalog' to INSTALLED_APPS)

# In catalog/urls.py:
# path("items/<int:item_id>/", views.item_detail, name="detail")
mvt = {"Model": "DB ORM", "View": "Request Logic", "Template": "HTML UI"}
print("MVT Core:", mvt["View"])`,
        examples: [
          {
            label: 'Normal: Simulating URL Dispatch to a View',
            code: `def item_detail(item_id):
    db = {1: "Keyboard", 2: "Mouse"}
    return f"200 OK -> {db[item_id]}" if item_id in db else "404 Not Found"

routes = {"items/1": lambda: item_detail(1), "items/2": lambda: item_detail(2)}
print(routes["items/1"]())`,
            expectedOutput: '200 OK -> Keyboard',
            whyItWorks: 'The URL dispatcher matches `"items/1"` and invokes `item_detail(1)`, which fetches from the model layer and returns an HTTP response.',
          },
          {
            label: 'Edge/Trap: Unregistered App / Missing Route Returns 404',
            code: `installed_apps = {"catalog"}
routes = {"/catalog/items/": "catalog.views.list_items"}

def dispatch(app, path):
    if app not in installed_apps or path not in routes:
        return "404 Not Found"
    return f"200 -> {routes[path]}"

print(dispatch("blog", "/blog/posts/"), "|", dispatch("catalog", "/catalog/items/"))`,
            expectedOutput: '404 Not Found | 200 -> catalog.views.list_items',
            whyItWorks: 'Creating an app with `startapp` without adding it to `INSTALLED_APPS` and `urls.py` causes Django to miss its routes and models.',
          },
          {
            label: 'Real Mini-Scenario: Middleware Pipeline Wrapping View Execution',
            code: `def auth_middleware(req):
    if not req.get("user"):
        return 401, "Login required"
    return 200, f"Welcome {req['user']}"

print(auth_middleware({"path": "/dash"}))
print(auth_middleware({"path": "/dash", "user": "Asha"}))`,
            expectedOutput: "(401, 'Login required')\n(200, 'Welcome Asha')",
            whyItWorks: 'Middleware intercepts every incoming request before the View runs, short-circuiting unauthenticated requests cleanly.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'startproject vs startapp', meaning: 'Creates site container vs modular reusable feature app' },
          { symbol: 'Middleware', meaning: 'Request/response hooks wrapping views (Auth, Security, CSRF)' },
          { symbol: 'render(req, tmpl, ctx)', meaning: 'Binds context dict into HTML template and returns HttpResponse' },
        ],
        rememberHook: 'MVC Controller == Django URL Dispatcher + Framework; Django View == MVC Controller logic!',
        checkQuestion: 'What is the difference between `startproject` and `startapp`, and in what order do Middleware, `urls.py`, and Views run? Ready for Topic 2?',
      },
      {
        title: '2. Templates, Auto-Escaping & CSRF Security (403 Protection)',
        subtopics: [
          '{{ expr }} Auto-Escaped Variables',
          'XSS Prevention on Untrusted Text',
          '{% for %} & {% if %} Control Tags',
          '{% csrf_token %} on POST Forms',
          'CsrfViewMiddleware & 403 Forbidden',
        ],
        analogy:
          '`{% csrf_token %}` acts like an unforgeable cinema ticket stub tied to the user\'s session — an attacker website cannot guess that secret token when tricking a user\'s browser into posting!',
        explanation:
          'Inside Django HTML templates, double braces `{{ post.title }}` print variables and automatically HTML-escape special characters (`<` becomes `&lt;`), neutralizing `<script>` Cross-Site Scripting (XSS) injections by default. Brace-percent tags like `{% for p in posts %} ... {% endfor %}` and `{% if %} ... {% endif %}` handle control flow. On every state-changing `POST`, `PUT`, or `DELETE` HTML form, you MUST include `{% csrf_token %}`: Django\'s `CsrfViewMiddleware` verifies the token against the session cookie and immediately rejects forged requests with HTTP **`403 Forbidden`** before your view executes.',
        snippet: `# Example Django template snippet:
html_template = """
<form method="post" action="/create">
  {% csrf_token %}
  {% for field in form %}
    <label>{{ field.label }}</label> {{ field }}
  {% endfor %}
</form>
"""
print("CSRF protected:", "csrf_token" in html_template)`,
        examples: [
          {
            label: 'Normal: Rendering Auto-Escaped Template Output',
            code: `import html

def render_greeting(username):
    safe = html.escape(username)
    return f"<h1>Hello, {safe}</h1>"

print(render_greeting("Asha"))`,
            expectedOutput: '<h1>Hello, Asha</h1>',
            whyItWorks: 'Clean strings render normally inside `{{ username }}` HTML slots.',
          },
          {
            label: 'Edge/Trap: Auto-Escaping Neutralizes Script Tags + Missing CSRF 403',
            code: `import html

xss_input = "<script>alert(1)</script>"
print("Escaped:", html.escape(xss_input))

def csrf_check(method, token, expected):
    if method == "POST" and token != expected:
        return 403
    return 200

print("Missing CSRF status:", csrf_check("POST", None, "sec123"))`,
            expectedOutput: 'Escaped: &lt;script&gt;alert(1)&lt;/script&gt;\nMissing CSRF status: 403',
            whyItWorks: 'Auto-escaping turns `<script>` into inert text entities, while `CsrfViewMiddleware` rejects `POST` payloads missing the session token with `403`.',
          },
          {
            label: 'Real Mini-Scenario: Form Post Verification Before Mutating State',
            code: `session_token = "tok_9f8a"
post_req = {"method": "POST", "csrfmiddlewaretoken": "tok_9f8a", "title": "Note"}

if post_req["csrfmiddlewaretoken"] == session_token:
    print("201 Saved:", post_req["title"])
else:
    print("403 Forbidden")`,
            expectedOutput: '201 Saved: Note',
            whyItWorks: 'Only when the submitted hidden form token matches the user\'s session token does the server allow the write to proceed.',
          },
        ],
        symbolBreakdown: [
          { symbol: '{{ expr }}', meaning: 'Template variable interpolation (auto-HTML-escaped against XSS!)' },
          { symbol: '{% tag %}', meaning: 'Template logic tag (`for`, `if`, `csrf_token`, `extends`)' },
          { symbol: '{% csrf_token %}', meaning: 'Hidden cryptographic token preventing Cross-Site Request Forgery (403 if missing)' },
        ],
        rememberHook: 'Double braces `{{ }}` = auto-escaped variable; `{% %}` = logic tag; missing CSRF on POST -> `403 Forbidden`!',
        checkQuestion: 'Why does `{{ user_input }}` stop basic XSS, and what status code does Django return if `{% csrf_token %}` is missing from a POST form? Ready for Topic 3?',
      },
      {
        title: '3. Models, ORM Queries & Two-Step Migrations',
        subtopics: [
          'models.Model Fields & ForeignKey',
          'admin.site.register() Instant Admin',
          'makemigrations (Versioned Diff File)',
          'migrate (Execute SQL DDL)',
          'ORM .filter() & .order_by()',
        ],
        analogy:
          '`makemigrations` writes the architectural blueprint (`0001_initial.py`); `migrate` actually pours the concrete SQL tables into SQLite or PostgreSQL!',
        explanation:
          'Django Models define database tables as Python classes inheriting from `models.Model`, using typed fields like `CharField`, `IntegerField`, `ForeignKey`, and `DateTimeField`. Registering a model in `admin.py` via `admin.site.register(Article)` generates a ready-to-use admin interface automatically. Whenever you create or modify `models.py`, you MUST run two commands in sequence: `python manage.py makemigrations` generates the Python migration diff file, and `python manage.py migrate` runs the actual SQL `CREATE TABLE` or `ALTER TABLE` statements against your database. Afterward, the ORM lets you query without raw SQL via `Article.objects.filter(views__gte=100).order_by("-views")`.',
        snippet: `# Concept: models.py -> makemigrations -> migrate
class ArticleSchema:
    fields = {"title": "CharField(max_length=120)", "views": "IntegerField(default=0)"}

# Query equivalents in Django ORM:
# Article.objects.filter(views__gte=100).order_by("-views")
print("Fields:", list(ArticleSchema.fields.keys()))`,
        examples: [
          {
            label: 'Normal: ORM Filter & Descending Sort via SQLite Backing',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE article(id INT PRIMARY KEY, title TEXT, views INT);
INSERT INTO article VALUES (1, 'Intro', 50), (2, 'ORM', 240), (3, 'CSRF', 120);
""")
# Equivalent to Article.objects.filter(views__gte=100).order_by("-views")
rows = db.execute("SELECT title, views FROM article WHERE views >= 100 ORDER BY views DESC").fetchall()
print(rows)`,
            expectedOutput: "[('ORM', 240), ('CSRF', 120)]",
            whyItWorks: 'Django\'s ORM compiles `.filter(views__gte=100).order_by("-views")` into parameterized SQL `WHERE views >= 100 ORDER BY views DESC`.',
          },
          {
            label: 'Edge/Trap: Forgetting migrate After Editing models.py',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE article(id INT PRIMARY KEY, title TEXT)")
# Developer added 'views' in models.py, ran makemigrations, FORGOT migrate!
try:
    db.execute("SELECT views FROM article")
except sqlite3.OperationalError as err:
    print("DB crash:", err)`,
            expectedOutput: 'DB crash: no such column: views',
            whyItWorks: '`makemigrations` only creates the migration file; until `migrate` runs, the database table still lacks the new column.',
          },
          {
            label: 'Real Mini-Scenario: Two-Step Migration Workflow Simulation',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
migrations = [
    ("0001_initial", "CREATE TABLE post(id INTEGER PRIMARY KEY, title TEXT);"),
    ("0002_add_views", "ALTER TABLE post ADD COLUMN views INTEGER DEFAULT 0;"),
]
for name, sql in migrations:
    db.execute(sql)
db.execute("INSERT INTO post(title, views) VALUES ('Django', 15)")
print(db.execute("SELECT title, views FROM post").fetchall())`,
            expectedOutput: "[('Django', 15)]",
            whyItWorks: 'Applying numbered migrations sequentially brings the database schema cleanly from `0001_initial` to `0002_add_views` without losing existing tables.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'models.Model', meaning: 'ORM base class mapping Python classes to relational DB tables' },
          { symbol: 'makemigrations', meaning: 'Diffs models.py changes into versioned Python migration files' },
          { symbol: 'migrate', meaning: 'Executes pending migrations as real SQL DDL on database' },
          { symbol: '.filter(x__gte=100)', meaning: 'ORM lookup translating `__gte` into `>= 100` SQL safely' },
        ],
        rememberHook: 'Edit `models.py` -> `makemigrations` (record diff) -> `migrate` (apply SQL to DB)!',
        checkQuestion: 'What breaks if you run `makemigrations` without running `migrate` afterward, and how does `views__gte=100` translate to SQL? Ready for Topic 4?',
      },
      {
        title: '4. Forms & Custom clean() Validators (ValidationError)',
        subtopics: [
          'forms.Form & ModelForm Lifecycle',
          'form.is_valid() & cleaned_data',
          'Custom clean_<field>() Methods',
          'Raising ValidationError Safely',
          'HTTP 400 vs 201 / 302 Responses',
        ],
        analogy:
          'Never trust HTML `minlength` in the browser (anybody can edit DevTools!) — Forms re-run `is_valid()` and custom `clean_<field>()` on the server before touching the DB.',
        explanation:
          'Django `forms.Form` and `ModelForm` sanitize and validate untrusted POST payloads via `form.is_valid()`. Built-in field types parse strings into Python ints, booleans, or dates, and writing `def clean_title(self):` lets you inspect `self.cleaned_data["title"]` and raise `forms.ValidationError("...")` if domain rules fail. Crucially, `cleaned_data` is only populated after validation succeeds! Only when `is_valid()` returns `True` should your view save the record and return HTTP **`201 Created`** (or `302 Redirect`), returning HTTP **`400 Bad Request`** (or re-rendering form errors) when validation fails.',
        snippet: `class ValidationError(Exception):
    pass

def validate_article_title(title):
    cleaned = title.strip()
    if len(cleaned) < 3:
        raise ValidationError("Title must be at least 3 chars")
    return cleaned

print("Clean:", validate_article_title("  Django Guide  "))`,
        examples: [
          {
            label: 'Normal: Validating & Normalizing Title via clean_title',
            code: `class ValidationError(Exception):
    pass

def clean_title(raw):
    val = raw.strip()
    if len(val) < 3:
        raise ValidationError("Too short")
    return val

print("Saved:", clean_title("  ORM Basics  "))`,
            expectedOutput: 'Saved: ORM Basics',
            whyItWorks: '`clean_title` strips leading/trailing whitespace, passes the length check, and returns the normalized value for `cleaned_data`.',
          },
          {
            label: 'Edge/Trap: Whitespace-Only Input Bypasses Naive len(raw) Check',
            code: `class ValidationError(Exception):
    pass

def clean_title(raw):
    val = raw.strip()
    if len(val) < 3:
        raise ValidationError("Title must have >= 3 non-space chars")
    return val

try:
    clean_title("     ")
except ValidationError as err:
    print("400 Bad Request ->", err)`,
            expectedOutput: '400 Bad Request -> Title must have >= 3 non-space chars',
            whyItWorks: 'Five spaces have `len("     ") == 5`, so `.strip()` before checking length is essential to stop empty titles from entering the database.',
          },
          {
            label: 'Real Mini-Scenario: Full Server-Side Form Validation Pipeline',
            code: `def submit_form(payload):
    errors = {}
    email = payload.get("email", "").strip()
    age = payload.get("age", 0)
    if "@" not in email:
        errors["email"] = "Invalid email"
    if not isinstance(age, int) or isinstance(age, bool) or age < 13:
        errors["age"] = "Must be 13+"
    return (400, errors) if errors else (201, {"email": email, "age": age})

print(submit_form({"email": "bad", "age": 10}))
print(submit_form({"email": "a@b.com", "age": 20}))`,
            expectedOutput: "(400, {'email': 'Invalid email', 'age': 'Must be 13+'})\n(201, {'email': 'a@b.com', 'age': 20})",
            whyItWorks: 'Collecting field errors across all validators returns `400` with clear feedback on invalid input and `201` with `cleaned_data` on success.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'form.is_valid()', meaning: 'Runs built-in types + custom clean_* checks -> True/False' },
          { symbol: 'cleaned_data', meaning: 'Normalized safe dictionary populated ONLY after validation succeeds' },
          { symbol: 'ValidationError', meaning: 'Standard Django exception attaching field-level error messages' },
        ],
        rememberHook: 'CSRF runs FIRST (`403` if bad); then Form validation (`400` on `ValidationError`); then Save (`201` / `302`)!',
        checkQuestion: 'Why must server-side `clean_<field>()` run even when the HTML `<input>` already has `minlength`, and in what order do CSRF and Form validation run? Ready for Memory Trace & Lab 44?',
      },
    ],
    memoryHooks: [
      { question: 'What is the difference between `makemigrations` and `migrate`?', answer: '`makemigrations` generates Python schema migration files; `migrate` runs their SQL against the DB.' },
      { question: 'What HTTP error does Django return on a POST request missing a valid CSRF token?', answer: '`403 Forbidden` (blocked by `CsrfViewMiddleware` before the view even executes!).' },
      { question: 'Contrast `{{ x }}` vs `{% if x %}` in Django Templates.', answer: '`{{ x }}` renders and auto-escapes a variable; `{% ... %}` executes control-flow/template tags.' },
    ],
    predictBeforeRun: {
      prompt: 'Which two commands apply a newly added `published` column in `models.py` to your database?',
      brokenCode: `# Changed Article(models.Model) by adding: published = models.BooleanField(default=False)
# Now run in terminal:`,
      fixedCode: 'python manage.py makemigrations && python manage.py migrate',
      options: [
        'python manage.py runserver only',
        'python manage.py migrate only',
        'python manage.py makemigrations then python manage.py migrate',
        'django-admin startapp models',
      ],
      correctIndex: 2,
      explanation: 'Running `migrate` alone finds nothing new unless `makemigrations` first packages the `models.py` diff into a migration file!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 4,
        caption: 'Request Middleware Pipeline: `POST /articles/create` hits `CsrfViewMiddleware` BEFORE reaching URL dispatcher/view -> `403` if token invalid.',
        codeExcerpt: 'if method == "POST" and csrf != "1": return "403 CSRF_FAILED"',
        cells: [
          { id: 'mw', name: 'CsrfMiddleware', type: 'hook', value: 'PASS (token==1)', address: '0xD100', region: 'stack', note: 'Runs before view' },
        ],
      },
      {
        step: 2,
        line: 8,
        caption: 'URL Router maps `/articles/<slug>` dynamically and View runs Form validator (`ValidationError` -> `400`, success -> `201`).',
        codeExcerpt: 'if path.startswith("/articles/"): slug = ...',
        cells: [
          { id: 'rt', name: 'Matched View', type: 'str', value: 'detail(slug)', address: '0xD140', region: 'heap', note: 'MVT dispatch' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the Django POST handler lifecycle lines in exact execution sequence:',
      lines: [
        'if csrf_token != "1": return "403 CSRF_FAILED"',
        'cleaned = title.strip()',
        'if len(cleaned) < 3: return "400 VALIDATION_ERROR"',
        'save_to_model(user, cleaned)',
        'return f"201 CREATED:{cleaned} by {user}"',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Security Middleware (CSRF) -> Clean input -> Validate length -> Save ORM model -> 201 Response.',
    },
    challenge: {
      title: 'Web Backend Lab: MVT Router, CSRF Middleware & Form Validator',
      prompt:
        'Simulate a mini Django request dispatcher (`urls.py` + `CsrfMiddleware` + `View` + `Form` validator).\nRead integer `n`, then `n` lines formatted as `METHOD|PATH|CSRF_VALID|USER|TITLE`:\n- `GET /articles` -> `200 VIEW:articles`\n- `GET /articles/<slug>` (where `<slug>` is a non-empty single path segment containing no `/`) -> `200 VIEW:detail(<slug>)`\n- `POST /articles/create`:\n  1. If `CSRF_VALID != "1"` -> `403 CSRF_FAILED`\n  2. Else if `len(TITLE.strip()) < 3` -> `400 VALIDATION_ERROR`\n  3. Else -> `201 CREATED:<TITLE.strip()> by <USER>`\n- Everything else -> `404 NOT_FOUND`',
      starterFiles: {
        'main.py': `n = int(input())

def dispatch(method, path, csrf_valid, user, title):
    # TODO: handle GET /articles, GET /articles/<slug>, POST /articles/create (CSRF -> validate -> 201), else 404
    pass

for _ in range(n):
    m, p, c, u, t = input().split("|")
    print(dispatch(m, p, c, u, t))
`,
      },
      solutionCode: `n = int(input())

def dispatch(method, path, csrf_valid, user, title):
    if method == "GET" and path == "/articles":
        return "200 VIEW:articles"
    if method == "GET" and path.startswith("/articles/"):
        slug = path[len("/articles/"):]
        if slug and "/" not in slug:
            return f"200 VIEW:detail({slug})"
        return "404 NOT_FOUND"
    if method == "POST" and path == "/articles/create":
        if csrf_valid != "1":
            return "403 CSRF_FAILED"
        cleaned = title.strip()
        if len(cleaned) < 3:
            return "400 VALIDATION_ERROR"
        return f"201 CREATED:{cleaned} by {user}"
    return "404 NOT_FOUND"

for _ in range(n):
    m, p, c, u, t = input().split("|")
    print(dispatch(m, p, c, u, t))
`,
      testCases: [
        {
          id: 'tc-44-1',
          tier: 'basic',
          label: 'Route dispatch, dynamic slug & valid CSRF POST creation',
          stdin: '4\nGET|/articles|0|anon|\nGET|/articles/numpy-101|0|anon|\nPOST|/articles/create|0|raj|My Guide\nPOST|/articles/create|1|raj|  Django MVT  \n',
          expectedStdout: '200 VIEW:articles\n200 VIEW:detail(numpy-101)\n403 CSRF_FAILED\n201 CREATED:Django MVT by raj',
        },
        {
          id: 'tc-44-2',
          tier: 'edge',
          label: 'Whitespace-only title fails server ValidationError',
          stdin: '2\nPOST|/articles/create|1|ana|  hi \nGET|/articles/a/b|1|ana|\n',
          expectedStdout: '400 VALIDATION_ERROR\n404 NOT_FOUND',
        },
        {
          id: 'tc-44-3',
          tier: 'stress',
          label: 'Wrong HTTP method on /articles/create + empty trailing slash',
          stdin: '2\nGET|/articles/|1|dev|\nPUT|/articles/create|1|dev|Valid Title\n',
          expectedStdout: '404 NOT_FOUND\n404 NOT_FOUND',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot Django MVT & Form Security Bugs',
      context: 'Select ALL buggy patterns in this conceptual Django view/template snippet.',
      lines: [
        '# POST form HTML: <form method="post" action="/pay/">',
        '#     <input name="amount">',
        '# </form>',
        'def pay_view(request):',
        '    amt = int(request.POST["amount"])  # accepts negative values & skips Form',
        '    return HttpResponse(f"Paid {amt}")',
      ],
      acceptedLines: [0, 4],
      explanation:
        'Line 1 omits `{% csrf_token %}` inside a POST form (fails CSRF protection / causes `403`); Line 5 trusts raw `request.POST["amount"]` without `Form.is_valid()` / non-negative validation (`ValueError` or negative transfer bug!).',
      fixSnippet: `<form method="post">{% csrf_token %}{{ form.as_p }}</form>`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Trace a Django POST request from browser URL through Middleware (`csrf_token`), View, Form `ValidationError`, and ORM Models (`makemigrations` vs `migrate`).',
      rubricKeywords: ['mvt', 'urls', 'middleware', 'csrf', 'makemigrations', 'migrate'],
      sampleChecklist: [
        'urls.py maps paths to Views; Models manage SQL via ORM; Templates render auto-escaped HTML.',
        'CsrfViewMiddleware rejects forged POSTs missing csrf_token with 403.',
        'makemigrations creates schema diff files; migrate executes SQL on the database.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Classic Backend Interview Q: Why return `redirect()` (`302`) instead of directly rendering HTML after a successful `POST`? To follow the **PRG (Post/Redirect/Get)** pattern so hitting Refresh doesn\'t charge a user twice!',
      ],
      underTheHood: [
        'Django\'s ORM evaluates QuerySets lazily: `qs = Article.objects.filter(...)` triggers ZERO SQL queries until you iterate, slice, or call `len(qs)` / `list(qs)`!',
      ],
    },
  },
];
