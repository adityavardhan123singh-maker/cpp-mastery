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
        analogy:
          'Cooking without preparing ingredients ruins the dish — in Data Science, Step 3 (Data Preparation) consumes ~80% of real engineering time before Modeling even begins!',
        explanation:
          'Every end-to-end project follows 6 structured stages: (1) Define Research Goal & Project Charter, (2) Retrieve internal/external data, (3) **Data Preparation** (handle missing values, outliers, duplicates, join schemas, normalize units), (4) **Exploratory Data Analysis (EDA)** via plots and stats, (5) **Data Modeling** (train/test ML models), and (6) **Presentation & Automation**. Scale brings the **4 Vs**: Volume, Velocity, Variety, and Veracity.',
        snippet: `stages = [
    "1. Research Goal", "2. Data Retrieval",
    "3. Data Preparation (Clean/Join/Transform)",
    "4. EDA", "5. Modeling", "6. Present & Automate"
]
print("Most time-intensive:", stages[2])`,
        symbolBreakdown: [
          { symbol: 'Data Preparation', meaning: 'Cleansing, outlier handling, merging & transforming raw fields' },
          { symbol: '4 Vs', meaning: 'Volume, Velocity, Variety, Veracity' },
          { symbol: 'EDA', meaning: 'Graphical & statistical exploration before fitting any model' },
        ],
        rememberHook: 'Goal -> Retrieve -> Prepare (80% effort!) -> EDA -> Model -> Present.',
      },
      {
        title: '2. NumPy Internals: strides, nbytes, Transpose (.T), Stack & Split',
        analogy:
          '`arr.T` does not physically rearrange RAM — it just swaps the `strides` tuple (row-step vs column-step) instantaneously!',
        explanation:
          'An `ndarray` tracks `shape`, `dtype`, `nbytes` (`size * itemsize`), and `strides` (how many bytes to jump along each axis). Combining arrays uses `np.concatenate((a, b), axis=0/1)` or helpers `np.vstack` (rows) / `np.hstack` (columns). Splitting uses `np.split` (exact equal parts) or `np.array_split` (handles uneven sizes without crashing), plus `np.where(cond, x, y)` for fast vectorized branching.',
        snippet: `import numpy as np

a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6]])
stacked = np.vstack((a, b))          # 3x2 vertical stack
parts = np.array_split(stacked, 2)   # Uneven split OK!
flagged = np.where(a > 2, 1, 0)      # Vectorized if/else
print(stacked.shape, a.nbytes, flagged.tolist())`,
        symbolBreakdown: [
          { symbol: 'a.strides', meaning: 'Bytes stepped per dimension (enables zero-copy views & .T)' },
          { symbol: 'np.vstack / np.hstack', meaning: 'Stack arrays vertically (axis 0) or horizontally (axis 1)' },
          { symbol: 'np.where(c, T, F)', meaning: 'Element-wise vectorized ternary selection' },
        ],
        rememberHook: '`np.split` throws `ValueError` on uneven splits; `np.array_split` never fails!',
      },
      {
        title: '3. NumPy Linear Algebra: np.linalg (det, inv, solve, rank & eig)',
        analogy:
          'Never invert a matrix with `inv(A) @ b` just to solve $Ax = b$ when `np.linalg.solve(A, b)` is faster and much more numerically accurate!',
        explanation:
          'Linear algebra drives regression, PCA, and neural networks. `np.trace(A)` sums the main diagonal, `np.linalg.matrix_rank(A)` finds independent rows/columns, `np.linalg.det(A)` checks invertibility (`det == 0` means Singular!), `np.linalg.inv(A)` computes $A^{-1}$, `np.linalg.matrix_power(A, k)` raises $A^k$, and `np.linalg.eig(A)` returns `(eigenvalues, eigenvectors)`.',
        snippet: `import numpy as np

A = np.array([[2.0, 1.0], [1.0, 3.0]])
b = np.array([5.0, 10.0])

print("Rank:", np.linalg.matrix_rank(A))  # 2
print("Det:", round(np.linalg.det(A), 2))# 5.0
x = np.linalg.solve(A, b)                # [1., 3.]
vals, vecs = np.linalg.eig(A)
print("Solve:", x, "Eigenvals:", np.round(vals, 2))`,
        symbolBreakdown: [
          { symbol: 'np.linalg.det(A)', meaning: 'Determinant — near 0 means singular / non-invertible matrix' },
          { symbol: 'np.linalg.solve(A, b)', meaning: 'Solves linear system Ax = b accurately without explicit inv()' },
          { symbol: 'np.linalg.eig(A)', meaning: 'Returns eigenvalues and unit eigenvectors' },
        ],
        rememberHook: 'If `abs(det(A)) < 1e-9`, the matrix is Singular and has no unique `solve()` or `inv()`!',
      },
      {
        title: '4. Probability Distributions with np.random (Generator API)',
        analogy:
          'Simulating dice (`choice`), coin-flip streaks (`binomial`), or natural heights (`normal`) in 1 line lets you run Monte Carlo experiments cleanly.',
        explanation:
          'Modern NumPy recommends `rng = np.random.default_rng(seed)` (reproducible without mutating global RNG state!). Key distributions include `rng.uniform(low, high, size)`, `rng.normal(loc, scale, size)` (Gaussian bell curve), `rng.binomial(n, p, size)` (successes in $n$ trials), `rng.poisson(lam, size)` (event arrivals per window), `rng.exponential(scale, size)` (wait times), and `rng.choice(arr, size, replace=False)` (sampling without replacement).',
        snippet: `import numpy as np

rng = np.random.default_rng(42)
heights = rng.normal(loc=170.0, scale=6.0, size=4)
flips = rng.binomial(n=10, p=0.5, size=3)
sample = rng.choice(["A", "B", "C", "D"], size=2, replace=False)
print(np.round(heights, 1), flips, sample)`,
        symbolBreakdown: [
          { symbol: 'default_rng(seed)', meaning: 'Modern reproducible NumPy random number generator' },
          { symbol: 'normal(loc, scale)', meaning: 'Gaussian distribution with mean=loc and std=scale' },
          { symbol: 'choice(..., replace=False)', meaning: 'Unique random draw without duplicate picks' },
        ],
        rememberHook: 'Always pass a fixed seed (`default_rng(42)`) in experiments so results stay reproducible!',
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
        analogy:
          'When a plane crashes, investigators read the black-box recorder (`pdb.pm()`); when stepping live, `n` hops over subroutines while `s` dives inside them.',
        explanation:
          'Insert `breakpoint()` (built-in since Python 3.7, replaces old `import pdb; pdb.set_trace()`) or launch scripts under the debugger via `python -m pdb app.py`. Inside `(Pdb)`, remember the core letters: `n` (next line), `s` (step into), `r` (return out of current function), `c` (continue to next breakpoint), `w` (where — prints call stack), `p var` (evaluate/print), and `q` (quit).',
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
        symbolBreakdown: [
          { symbol: 'breakpoint()', meaning: 'Drops execution into interactive pdb debugger prompt' },
          { symbol: 'n vs s', meaning: 'n executes current line stepping OVER calls; s enters INSIDE the call' },
          { symbol: 'pdb.pm()', meaning: 'Post-mortem debug at the exact traceback frame after a crash' },
        ],
        rememberHook: '`n` steps over, `s` steps into, `w` shows stack frames, `c` continues!',
      },
      {
        title: '2. Automated Testing with unittest & Virtual Environments (venv)',
        analogy:
          '`venv` gives every project its own clean toolbox so upgrading Pandas for Project B never breaks Project A!',
        explanation:
          'Create an isolated environment with `python -m venv .venv` (never pollute global system Python!). In `unittest`, subclass `unittest.TestCase`: methods MUST start with `test_`! `setUp()` runs fresh before EVERY test method (great for temp DBs/objects) and `tearDown()` cleans up after. Use `self.assertEqual(got, exp)`, `self.assertTrue(...)`, and `with self.assertRaises(ValueError): ...`.',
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
        symbolBreakdown: [
          { symbol: 'python -m venv env', meaning: 'Creates isolated project-local Python + pip environment' },
          { symbol: 'setUp(self)', meaning: 'Fixture hook executed freshly before every test_* method' },
          { symbol: 'assertRaises(Exc)', meaning: 'Passes ONLY if the expected exception is thrown' },
        ],
        rememberHook: 'Only methods named `test_*` get executed by `unittest`! Always isolate setup in `setUp()`.',
      },
      {
        title: '3. JSON Parsing & Schema Validation Boundaries',
        analogy:
          'External JSON is untrusted baggage at airport security: `json.loads()` only checks syntax (`{}` matches), NOT whether required fields or positive numbers exist!',
        explanation:
          '`json.loads(text)` raises `json.JSONDecodeError` on malformed syntax (single quotes, trailing commas, unclosed braces). After parsing succeeds, ALWAYS validate the **schema** manually (or with libraries like `jsonschema`/`pydantic`): verify expected container type (`isinstance(data, list)`), required keys (`"price" in item`), exact field types (beware `isinstance(True, int)` is `True` in Python — check `not isinstance(x, bool)`!), and domain bounds (`qty >= 1`).',
        snippet: `import json

raw = '[{"item": "Book", "qty": 2}]'
data = json.loads(raw)
valid = isinstance(data, list) and all(
    isinstance(d, dict) and isinstance(d.get("qty"), int)
    and not isinstance(d.get("qty"), bool) and d["qty"] >= 1
    for d in data
)
print("Valid JSON payload:", valid)`,
        symbolBreakdown: [
          { symbol: 'json.loads(s)', meaning: 'Parses JSON string into Python dicts/lists/primitives' },
          { symbol: 'not isinstance(x, bool)', meaning: 'Crucial check because bool inherits from int in Python!' },
          { symbol: 'JSONDecodeError', meaning: 'Exception thrown on invalid JSON syntax' },
        ],
        rememberHook: 'In Python, `isinstance(True, int)` is `True`! Always reject booleans when validating integer schemas.',
      },
      {
        title: '4. IEEE-754 Floating-Point Limits, math.isclose & Decimal',
        analogy:
          'Just like `1/3` repeats forever in base-10 (`0.3333...`), `0.1` repeats forever in base-2 binary (`0.000110011...`) — storing a rounded approximation!',
        explanation:
          'Standard floats use 64-bit IEEE-754 binary fractions. Consequently, `0.1 + 0.2 == 0.30000000000000004` (`0.1 + 0.2 == 0.3` evaluates to `False`!). Never test monetary equality with raw float `==`. Use `math.isclose(a, b, rel_tol=1e-9)` for scientific floats, or `from decimal import Decimal` initialized from **strings** (`Decimal("0.1")`, NEVER `Decimal(0.1)`!) for exact decimal arithmetic.',
        snippet: `import math
from decimal import Decimal

print("Float == :", (0.1 + 0.2) == 0.3)          # False!
print("isclose  :", math.isclose(0.1 + 0.2, 0.3))# True
print("Decimal  :", Decimal("0.1") + Decimal("0.2") == Decimal("0.3")) # True`,
        symbolBreakdown: [
          { symbol: 'math.isclose(a, b)', meaning: 'Safe tolerance-based float comparison' },
          { symbol: 'Decimal("0.1")', meaning: 'Exact base-10 decimal arithmetic (must pass string!)' },
          { symbol: 'IEEE-754', meaning: 'Hardware binary float standard where 0.1 + 0.2 != 0.3' },
        ],
        rememberHook: 'Pass STRINGS to `Decimal("0.1")`; passing `Decimal(0.1)` copies the binary float error right into Decimal!',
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
        analogy:
          'Sorting exam papers into separate piles by Department (`Split`), averaging each pile (`Apply`), and writing a summary report table (`Combine`).',
        explanation:
          'Before aggregating, fix missing `NaN` values cleanly: use `pd.to_numeric(s, errors="coerce")` to turn bad strings like `"NA"` into `NaN`, then impute with `df["col"].fillna(df["col"].mean())` or drop broken rows with `df.dropna()`. Then call `df.groupby("dept")["salary"].agg(["count", "mean"])`.',
        snippet: `import pandas as pd

df = pd.DataFrame({
    "dept": ["Eng", "Eng", "Sales"],
    "sal": [120.0, 200.0, None]
})
df["sal"] = df["sal"].fillna(df["sal"].mean())
summary = df.groupby("dept")["sal"].agg(["count", "mean"])
print(summary)`,
        symbolBreakdown: [
          { symbol: 'pd.to_numeric(..., coerce)', meaning: 'Converts bad text strings cleanly to NaN instead of crashing' },
          { symbol: 'fillna(val)', meaning: 'Replaces NaN entries with mean, median, or domain default' },
          { symbol: 'groupby(k).agg([...])', meaning: 'Runs multiple aggregates per group cleanly in one pass' },
        ],
        rememberHook: 'Split by key -> Apply aggregate (`count`, `mean`, `sum`) -> Combine sorted groups!',
      },
      {
        title: '2. Nominal vs Ordinal Encoding & The Dummy Variable Trap',
        analogy:
          'Encoding `{Red=1, Green=2, Blue=3}` tricks a model into thinking `Blue > Red` and `Average(Red, Blue) == Green` — nonsense! One-Hot gives each Nominal color its own 0/1 switch.',
        explanation:
          '**Ordinal** categories have true rank (`Small < Medium < Large` -> `0, 1, 2`). **Nominal** categories have NO order (`Chennai`, `Delhi`, `Mumbai`). Use `pd.get_dummies(series, drop_first=True)` for One-Hot Encoding: with $K$ unique cities, keeping $K-1$ columns prevents exact collinearity (**Dummy Variable Trap** where $c_1 + c_2 + c_3 = 1$ always!).',
        snippet: `import pandas as pd

cities = pd.Series(["Chennai", "Delhi", "Mumbai", "Chennai"])
# 3 cities -> drop_first=True emits 2 columns (Delhi, Mumbai)
# When both are 0, model knows city == Chennai!
ohe = pd.get_dummies(cities, drop_first=True, dtype=int)
print(list(ohe.columns), ohe.shape)`,
        symbolBreakdown: [
          { symbol: 'Ordinal', meaning: 'Ordered categories (map cleanly to 0, 1, 2...)' },
          { symbol: 'Nominal', meaning: 'Unordered labels -> require One-Hot binary columns' },
          { symbol: 'drop_first=True', meaning: 'Drops 1 of K columns to avoid Dummy Variable Trap collinearity' },
        ],
        rememberHook: 'K distinct Nominal categories -> `K` full dummy columns OR `K - 1` with `drop_first=True`!',
      },
      {
        title: '3. Scaling Beyond RAM: Out-of-Core, Sparse, Dask & MapReduce',
        analogy:
          'You don\'t try to swallow a whole buffet in one bite — read huge CSVs in streaming **chunks** or store mostly-zero matrices as coordinate pairs (**Sparse**)!',
        explanation:
          'Standard Pandas loads the entire dataset into RAM. For gigabyte+ datasets: (1) **Chunking & Mini-Batch Online Learning** (`pd.read_csv(..., chunksize=10000)` or `partial_fit`), (2) **Compressed columnar / parallel frameworks** (`bcolz`, `Dask` lazy task graphs), (3) **MapReduce** (parallel `Map` emission per shard + shuffle + `Reduce` merge), and (4) **Sparse Matrices** (CSR/COO storing only `(row, col, non_zero_val)`).',
        snippet: `# Concept: Sparse representation vs Dense storage
dense = [0, 0, 0, 9, 0, 0, 0, 4, 0, 0]
sparse_pairs = [(i, v) for i, v in enumerate(dense) if v != 0]
print("Stored pairs only:", sparse_pairs) # [(3, 9), (7, 4)]`,
        symbolBreakdown: [
          { symbol: 'Dask / bcolz', meaning: 'Chunked/compressed out-of-core arrays exceeding physical RAM' },
          { symbol: 'MapReduce', meaning: 'Distributed Map -> Shuffle-by-Key -> Reduce aggregation' },
          { symbol: 'Sparse Matrix', meaning: 'Skips zeros to cut RAM 10x–1000x on NLP / recommendation data' },
        ],
        rememberHook: 'Out-of-memory fix toolkit: Chunking + Online Learning, Dask/bcolz, Sparse matrices, MapReduce.',
      },
      {
        title: '4. Matplotlib & DataFrame EDA (Univariate, Bivariate, Multivariate)',
        analogy:
          'Always visualize distributions before computing summary metrics — two completely different datasets (**Anscombe\'s Quartet**) can share identical mean and variance!',
        explanation:
          'In `matplotlib.pyplot as plt`, create figures with `plt.plot(x, y, marker="o", linestyle="--")`, label axes via `plt.xlabel()`/`plt.ylabel()`/`plt.title()`, enable `plt.grid(True)`, and arrange multi-panel views with `plt.subplot(rows, cols, idx)`. Pandas DataFrames wrap plots cleanly (`df.plot(kind=...)`): **Univariate** (`hist`, `box` for median/IQR/outliers), **Bivariate** (`scatter`, `bar`/`barh`, `line`, `area`, `pie`), and **Multivariate** (hue-colored scatter, correlation heatmaps).',
        snippet: `# Standard EDA plot taxonomy in Pandas + Matplotlib:
# plt.subplot(1, 2, 1); df["salary"].plot(kind="hist", title="Univariate")
# plt.subplot(1, 2, 2); df.plot(kind="scatter", x="exp", y="salary")
eda_kinds = {"univariate": ["hist", "box"], "bivariate": ["scatter", "bar", "line"]}
print(eda_kinds["univariate"])`,
        symbolBreakdown: [
          { symbol: 'plt.subplot(r, c, i)', meaning: 'Places chart #i inside an r-by-c multi-plot grid' },
          { symbol: 'Univariate (hist/box)', meaning: 'Inspects single-column spread, skewness, and outliers' },
          { symbol: 'Bivariate (scatter/bar)', meaning: 'Inspects correlation or group differences across 2 columns' },
        ],
        rememberHook: '`hist`/`box` = 1 variable (Univariate); `scatter`/`bar` = 2 variables (Bivariate)!',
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
        analogy:
          'A **Project** is the whole shopping mall (`settings.py`, root `urls.py`); each **App** (`blog`, `users`) is an individual store plugged into `INSTALLED_APPS`.',
        explanation:
          'When an HTTP request arrives: (1) WSGI/ASGI hands it to **Middleware** hooks (sessions, auth, CSRF checks), (2) **`urls.py`** regex/path matcher finds the matching **View** function, (3) the **View** queries **Models** (`Article.objects.filter(...)`), (4) renders a **Template** (`render(request, "list.html", context)`), and returns an `HttpResponse`.',
        snippet: `# Classic Django project setup & MVT flow:
# $ python -m venv .venv && django-admin startproject shop
# $ python manage.py startapp catalog   (add 'catalog' to INSTALLED_APPS)

# In catalog/urls.py:
# path("items/<int:item_id>/", views.item_detail, name="detail")
mvt = {"Model": "DB ORM", "View": "Request Logic", "Template": "HTML UI"}
print("MVT Core:", mvt["View"])`,
        symbolBreakdown: [
          { symbol: 'startproject vs startapp', meaning: 'Creates site container vs modular reusable feature app' },
          { symbol: 'Middleware', meaning: 'Request/response hooks wrapping views (Auth, Security, CSRF)' },
          { symbol: 'render(req, tmpl, ctx)', meaning: 'Binds context dict into HTML template and returns HttpResponse' },
        ],
        rememberHook: 'MVC Controller == Django URL Dispatcher + Framework; Django View == MVC Controller logic!',
      },
      {
        title: '2. Templates, Auto-Escaping & CSRF Security (403 Protection)',
        analogy:
          '`{% csrf_token %}` acts like an unforgeable cinema ticket stub tied to the user\'s session — an attacker website cannot guess that secret token when tricking a user\'s browser into posting!',
        explanation:
          'Inside Django HTML templates, `{{ post.title }}` prints escaped variables (neutralizing `<script>` XSS injections!), while `{% for p in posts %} ... {% endfor %}` controls loops. On every POST/PUT/DELETE form, Django\'s `CsrfViewMiddleware` requires `{% csrf_token %}` — missing tokens immediately reject with HTTP **`403 Forbidden`**.',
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
        symbolBreakdown: [
          { symbol: '{{ expr }}', meaning: 'Template variable interpolation (auto-HTML-escaped!)' },
          { symbol: '{% tag %}', meaning: 'Template logic tag (`for`, `if`, `csrf_token`, `extends`)' },
          { symbol: '{% csrf_token %}', meaning: 'Hidden cryptographic token preventing Cross-Site Request Forgery' },
        ],
        rememberHook: 'Double braces `{{ }}` = print variable; brace-percent `{% %}` = logic tag; missing CSRF -> 403!',
      },
      {
        title: '3. Models, ORM Queries & Two-Step Migrations',
        analogy:
          '`makemigrations` writes the architectural blueprint (`0001_initial.py`); `migrate` actually pours the concrete SQL tables into SQLite/PostgreSQL!',
        explanation:
          'Define tables as Python subclasses of `models.Model` (`CharField`, `IntegerField`, `ForeignKey`, `DateTimeField`). Register models in `admin.py` via `admin.site.register(Article)` to get an instant admin dashboard. After ANY change to `models.py`, run `makemigrations` then `migrate` — skipping `makemigrations` means Django never sees your field edits!',
        snippet: `# Concept: models.py -> makemigrations -> migrate
class ArticleSchema:
    fields = {"title": "CharField(max_length=120)", "views": "IntegerField(default=0)"}

# Query equivalents in Django ORM:
# Article.objects.filter(views__gte=100).order_by("-views")
print("Fields:", list(ArticleSchema.fields.keys()))`,
        symbolBreakdown: [
          { symbol: 'models.Model', meaning: 'ORM base class mapping Python classes to relational DB tables' },
          { symbol: 'makemigrations', meaning: 'Diffs models.py changes into versioned Python migration files' },
          { symbol: 'migrate', meaning: 'Executes pending migrations as real SQL DDL on database' },
        ],
        rememberHook: 'Edit `models.py` -> `makemigrations` (record diff) -> `migrate` (apply SQL)!',
      },
      {
        title: '4. Forms & Custom clean() Validators (ValidationError)',
        analogy:
          'Never trust HTML `minlength` in the browser (anybody can edit DevTools!) — Forms re-run `is_valid()` and custom `clean_<field>()` on the server before touching the DB.',
        explanation:
          'Django `forms.Form` / `ModelForm` validates POST payloads via `form.is_valid()`. Writing a method `def clean_title(self):` inspects `self.cleaned_data["title"]` and throws `forms.ValidationError("...")` if rules fail (e.g., banned words or title too short). Only when `is_valid()` passes does the View save and return HTTP **`201 Created`** / `302 Redirect`.',
        snippet: `class ValidationError(Exception):
    pass

def validate_article_title(title):
    cleaned = title.strip()
    if len(cleaned) < 3:
        raise ValidationError("Title must be at least 3 chars")
    return cleaned

print("Clean:", validate_article_title("  Django Guide  "))`,
        symbolBreakdown: [
          { symbol: 'form.is_valid()', meaning: 'Runs built-in types + custom clean_* checks -> True/False' },
          { symbol: 'cleaned_data', meaning: 'Normalized safe dictionary populated ONLY after validation succeeds' },
          { symbol: 'ValidationError', meaning: 'Standard Django exception attaching field-level error messages' },
        ],
        rememberHook: 'CSRF runs FIRST (403 if bad); then Form validation (`400` on `ValidationError`); then Save (`201`)!',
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
