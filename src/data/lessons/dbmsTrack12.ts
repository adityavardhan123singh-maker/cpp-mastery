import type { LessonData } from '../../types/curriculum';

export const DBMS_TRACK12_LESSONS: LessonData[] = [
  {
    id: 'ch-45',
    chapterNumber: 17,
    trackId: 12,
    language: 'python',
    title: 'DBMS Architecture, ER Modeling & Relational Keys',
    subtitle: 'ANSI/SPARC 3-schema, Data Independence, ER/EER cardinality/ISA & Referential Integrity',
    mentalModel:
      'Think of an **ER Diagram** as the architectural blueprint of a building (Entities = rooms, Attributes = measurements, Relationships = hallways), and the **Relational Model** as pouring those rooms into rigid spreadsheet **Tables** connected by unbreakable **Primary Key -> Foreign Key** locks!',
    keyTakeaways: [
      'DBMS fixes flat-file drawbacks (redundancy, isolation, concurrent update anomalies, crash corruption) via centralized schema, Query Processor, Storage Manager, and **ANSI/SPARC 3-Schema Architecture** (External Views, Conceptual Schema, Internal Physical layout).',
      '**Logical Data Independence** protects user views when conceptual tables change; **Physical Data Independence** protects conceptual schemas when disk storage/indexes change (far easier to achieve!).',
      'Key hierarchy: **Superkey** (uniquely identifies rows, may hold extras) -> **Candidate Key** (minimal Superkey!) -> **Primary Key** (`NOT NULL` + unique, chosen by DBA) + **Alternate Keys** + **Foreign Key** (enforces Referential Integrity).',
      '**Extended ER (EER)** adds `ISA` **Specialization/Generalization** (attribute inheritance, disjoint vs overlapping, total vs partial completeness) and **Aggregation** (treating a relationship set as a higher-level entity).',
    ],
    conceptSteps: [
      {
        title: '1. File Systems vs DBMS & ANSI/SPARC 3-Schema Architecture',
        analogy:
          'Storing college records in scattered CSV files causes duplication and contradictions when a student changes address in one file but not another — DBMS acts as one guarded vault!',
        explanation:
          'A **DBMS** separates *data* from *programs* via three layers: (1) **External Level** (custom Views per user/role), (2) **Conceptual/Logical Level** (all tables, types, constraints), and (3) **Physical/Internal Level** (B+ tree files, pages, disk blocks). Inside the engine, the **Query Processor** (DDL interpreter, DML compiler, evaluation engine) translates SQL, while the **Storage Manager** (Buffer Manager, File Manager, Transaction/Authorization Manager) safely reads/writes disk.',
        snippet: `layers = [
    "External Level (Views / Role Filters)",
    "Conceptual Level (Tables, Keys, Constraints)",
    "Internal Level (Heap Files, B+ Trees, Disk Pages)",
]
print("Insulates physical tuning:", layers[1])`,
        symbolBreakdown: [
          { symbol: 'Physical Independence', meaning: 'Change indexes/disk layout without rewriting table schemas or queries' },
          { symbol: 'Logical Independence', meaning: 'Add/split tables without breaking External Views' },
          { symbol: 'Storage Manager', meaning: 'Coordinates Buffer Pool, File allocation, Auth & Transactions' },
        ],
        rememberHook: 'External (Views) -> Conceptual (Logical Tables) -> Internal (Physical Disk Blocks).',
      },
      {
        title: '2. ER Modeling & Extended ER (Cardinalities, Weak Entities, ISA)',
        analogy:
          'A **Weak Entity** (like `OrderItem` or `Dependent`) has no standalone ID badge — it borrows identity from its **Identifying Owner** via a **double-diamond** identifying relationship!',
        explanation:
          'Attributes classify as Simple vs Composite (`Name -> First, Last`), Single-valued vs Multivalued (`{Phone}`, double oval), Stored vs Derived (`Age` from `DOB`, dashed oval). Relationships carry **Cardinality** (`1:1`, `1:M`, `M:1`, `M:M`) and **Participation** (Partial = single line vs Total = double line: every `Employee` must belong to a `Department`). **EER** adds `ISA` Inheritance (Top-down **Specialization** vs Bottom-up **Generalization**) and **Aggregation**.',
        snippet: `# ER-to-Relational Mapping Golden Rules:
# 1. Regular Entity      -> Table with its PK
# 2. Weak Entity         -> Table with Owner PK + Partial Key as composite PK
# 3. 1:M Relationship    -> Put "1"-side PK as Foreign Key inside the "Many"-side table!
# 4. M:M Relationship    -> Create a brand-new Junction Table(PK_A, PK_B)
print("1:M rule -> Foreign key goes on the MANY side!")`,
        symbolBreakdown: [
          { symbol: '1:M Mapping', meaning: 'Add PK of 1-side as Foreign Key in Many-side table' },
          { symbol: 'M:M Mapping', meaning: 'Cannot embed cleanly -> create dedicated junction table' },
          { symbol: 'Weak Entity', meaning: 'Total participation + partial key + owner PK = full PK' },
        ],
        rememberHook: 'In `1:M`, the Foreign Key ALWAYS moves to the **Many (`M`)** side; `M:M` ALWAYS spawns a **junction table**!',
      },
      {
        title: '3. Keys Hierarchy & Integrity Constraints',
        analogy:
          'Every `(ID, Email)` pair is a **Superkey** (too bulky); minimal `{ID}` and `{Email}` alone are **Candidate Keys**; pick `{ID}` as **Primary Key** and `{Email}` becomes an **Alternate Key**.',
        explanation:
          'Four fundamental constraints keep relational data trustworthy: (1) **Domain Constraint** (`age INT` rejects text), (2) **Entity Integrity** (Primary Key columns can NEVER be `NULL`), (3) **Key Uniqueness** (no two rows share the same PK or `UNIQUE` key), and (4) **Referential Integrity** (a **Foreign Key** value MUST exist in the referenced parent Primary Key or be `NULL`).',
        snippet: `import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("PRAGMA foreign_keys = ON")  # CRITICAL in SQLite!
conn.execute("CREATE TABLE dept(id INT PRIMARY KEY, name TEXT)")
conn.execute("CREATE TABLE emp(id INT PRIMARY KEY, dept_id INT REFERENCES dept(id))")
conn.execute("INSERT INTO dept VALUES (1, 'CSE')")
conn.execute("INSERT INTO emp VALUES (101, 1)")
print(conn.execute("SELECT name FROM dept").fetchall())`,
        symbolBreakdown: [
          { symbol: 'Superkey vs Candidate Key', meaning: 'Candidate Key is a MINIMAL Superkey (no removable column)' },
          { symbol: 'Entity Integrity', meaning: 'Primary Key attributes cannot contain NULL' },
          { symbol: 'Referential Integrity', meaning: 'Foreign Key must match an existing parent PK (or be NULL)' },
        ],
        rememberHook: 'Every Candidate Key is a Superkey, NOT vice versa! And SQLite disables FKs until `PRAGMA foreign_keys = ON`!',
      },
      {
        title: '4. Cascading Referential Actions (ON DELETE CASCADE / SET NULL)',
        analogy:
          'If a parent `Department` closes, should the DB **block** deletion (`RESTRICT`), **auto-delete** child records (`CASCADE`), or **clear** their FK (`SET NULL`)?',
        explanation:
          'When declaring `FOREIGN KEY (dept_id) REFERENCES dept(id)`, choose a clean deletion policy: `ON DELETE RESTRICT` (default error if children exist), `ON DELETE CASCADE` (deleting a `dept` deletes every linked `emp` row automatically), or `ON DELETE SET NULL` (keeps employee rows with `dept_id = NULL`).',
        snippet: `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE dept(id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE emp(id INTEGER PRIMARY KEY, dept_id INTEGER REFERENCES dept(id) ON DELETE CASCADE);
INSERT INTO dept VALUES (10, 'AI');
INSERT INTO emp VALUES (1, 10), (2, 10);
DELETE FROM dept WHERE id = 10;
""")
print("Remaining emps:", db.execute("SELECT * FROM emp").fetchall())  # []`,
        symbolBreakdown: [
          { symbol: 'PRAGMA foreign_keys = ON', meaning: 'Activates real FK & cascade enforcement in SQLite' },
          { symbol: 'ON DELETE CASCADE', meaning: 'Deleting parent automatically deletes referencing child rows' },
          { symbol: 'ON DELETE SET NULL', meaning: 'Unlinks child FK cleanly without deleting child row' },
        ],
        rememberHook: 'In SQLite/Pyodide, ALWAYS execute `PRAGMA foreign_keys = ON` first or `REFERENCES` is ignored!',
      },
    ],
    memoryHooks: [
      { question: 'Differentiate Superkey vs Candidate Key.', answer: 'A Superkey uniquely identifies tuples (may have redundant attributes); a Candidate Key is a minimal Superkey.' },
      { question: 'Where does the Foreign Key go when mapping a `1:M` ER relationship?', answer: 'Always on the `M` (Many) side table, referencing the `1`-side Primary Key.' },
      { question: 'Why might SQLite allow inserting a bogus Foreign Key without error?', answer: 'Because `PRAGMA foreign_keys = ON` is OFF by default per connection in SQLite!' },
    ],
    predictBeforeRun: {
      prompt: 'If `dept(id=1)` has 2 employees via `ON DELETE CASCADE`, what happens after `DELETE FROM dept WHERE id = 1` with `PRAGMA foreign_keys = ON`?',
      brokenCode: `# dept(1, 'CS'), emp(101, dept_id=1), emp(102, dept_id=1)
# DELETE FROM dept WHERE id = 1;`,
      fixedCode: 'Both child employee rows are automatically deleted.',
      options: [
        'Foreign key constraint error blocks DELETE',
        'Employees stay with dept_id = 1',
        'Both employees (101, 102) are automatically deleted too',
        'Employees stay with dept_id = NULL',
      ],
      correctIndex: 2,
      explanation: '`ON DELETE CASCADE` propagates the parent deletion down to all referencing child rows cleanly.',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 3,
        caption: '`PRAGMA foreign_keys = ON` activates Referential Integrity: inserting `emp(dept_id=99)` when `dept 99` does not exist throws `IntegrityError`.',
        codeExcerpt: 'INSERT INTO emp VALUES (5, "Bob", 99) -> FK_REJECT',
        cells: [
          { id: 'fk', name: 'FK Check (dept=99)', type: 'Constraint', value: 'REJECT (No parent!)', address: '0xE010', region: 'stack', note: 'Parent PK missing' },
        ],
      },
      {
        step: 2,
        line: 7,
        caption: '`DELETE FROM dept WHERE id = 1` triggers `ON DELETE CASCADE`, removing linked child rows inside `emp`.',
        codeExcerpt: 'DELETE FROM dept -> cascades to emp',
        cells: [
          { id: 'cas', name: 'Cascade Sweep', type: 'Trigger', value: 'Child rows deleted', address: '0xE050', region: 'heap', note: 'No orphan FKs left' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the SQLite Python statements to enforce foreign keys and cascade deletes:',
      lines: [
        'import sqlite3',
        'conn = sqlite3.connect(":memory:")',
        'conn.execute("PRAGMA foreign_keys = ON")',
        'conn.execute("CREATE TABLE dept(id INT PRIMARY KEY, name TEXT)")',
        'conn.execute("CREATE TABLE emp(id INT PRIMARY KEY, dept_id INT REFERENCES dept(id) ON DELETE CASCADE)")',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Import -> connect -> turn ON foreign_keys PRAGMA -> create parent table -> create child table referencing parent.',
    },
    challenge: {
      title: 'DBMS Lab 1: Relational Referential Integrity & ON DELETE CASCADE',
      prompt:
        'Using `sqlite3` in memory with **`PRAGMA foreign_keys = ON`**, create:\n- `dept(id INTEGER PRIMARY KEY, name TEXT NOT NULL)`\n- `emp(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept_id INTEGER NOT NULL REFERENCES dept(id) ON DELETE CASCADE)`\nRead integer `n`, then `n` commands:\n- `DEPT|<id>|<name>`: insert into `dept`\n- `EMP|<id>|<name>|<dept_id>`: try inserting into `emp`; if `sqlite3.IntegrityError` occurs, print `FK_REJECT:<id>`\n- `DEL_DEPT|<id>`: delete from `dept` where `id = <id>`\nFinally, query remaining employees joined with `dept` ordered by `emp.id ASC` and print `<emp_id>:<emp_name>:<dept_name>` (or `EMPTY` if none remain).',
      starterFiles: {
        'main.py': `import sqlite3

conn = sqlite3.connect(":memory:")
# TODO: enable PRAGMA foreign_keys = ON and create dept & emp tables

n = int(input())
for _ in range(n):
    parts = input().strip().split("|")
    cmd = parts[0]
    # TODO: handle DEPT, EMP (catch sqlite3.IntegrityError -> print FK_REJECT:<id>), DEL_DEPT

# TODO: SELECT emp.id, emp.name, dept.name FROM emp JOIN dept ON emp.dept_id = dept.id ORDER BY emp.id ASC
`,
      },
      solutionCode: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("PRAGMA foreign_keys = ON")
conn.executescript("""
CREATE TABLE dept(
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL
);
CREATE TABLE emp(
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    dept_id INTEGER NOT NULL REFERENCES dept(id) ON DELETE CASCADE
);
""")

n = int(input())
for _ in range(n):
    parts = input().strip().split("|")
    cmd = parts[0]
    if cmd == "DEPT":
        conn.execute("INSERT INTO dept(id, name) VALUES (?, ?)", (int(parts[1]), parts[2]))
    elif cmd == "EMP":
        eid, ename, did = int(parts[1]), parts[2], int(parts[3])
        try:
            conn.execute("INSERT INTO emp(id, name, dept_id) VALUES (?, ?, ?)", (eid, ename, did))
        except sqlite3.IntegrityError:
            print(f"FK_REJECT:{eid}")
    elif cmd == "DEL_DEPT":
        conn.execute("DELETE FROM dept WHERE id = ?", (int(parts[1]),))

rows = conn.execute(
    "SELECT emp.id, emp.name, dept.name FROM emp JOIN dept ON emp.dept_id = dept.id ORDER BY emp.id ASC"
).fetchall()
if not rows:
    print("EMPTY")
else:
    for eid, ename, dname in rows:
        print(f"{eid}:{ename}:{dname}")
`,
      testCases: [
        {
          id: 'tc-45-1',
          tier: 'basic',
          label: 'Valid FK insert, bad FK reject & cascade delete',
          stdin: '6\nDEPT|1|CSE\nDEPT|2|ECE\nEMP|10|Asha|1\nEMP|11|Vikram|99\nEMP|12|Neha|2\nDEL_DEPT|1\n',
          expectedStdout: 'FK_REJECT:11\n12:Neha:ECE',
        },
        {
          id: 'tc-45-2',
          tier: 'edge',
          label: 'Deleting all parent departments leaves EMPTY table',
          stdin: '3\nDEPT|5|AI\nEMP|20|Rohan|5\nDEL_DEPT|5\n',
          expectedStdout: 'EMPTY',
        },
        {
          id: 'tc-45-3',
          tier: 'stress',
          label: 'Duplicate Primary Key on EMP also raises IntegrityError cleanly',
          stdin: '4\nDEPT|1|IT\nEMP|1|Sam|1\nEMP|1|Dup|1\nEMP|2|Zoya|1\n',
          expectedStdout: 'FK_REJECT:1\n1:Sam:IT\n2:Zoya:IT',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot SQLite FK & Parameterized SQL Bugs',
      context: 'Select ALL buggy lines below.',
      lines: [
        'import sqlite3',
        'db = sqlite3.connect(":memory:")',
        'db.execute("CREATE TABLE c(id INT PRIMARY KEY, pid INT REFERENCES p(id))")',
        'name = "O\'Reilly"',
        'db.execute(f"INSERT INTO users VALUES (\'{name}\')")',
      ],
      acceptedLines: [1, 4],
      explanation:
        'Line 2 never runs `db.execute("PRAGMA foreign_keys = ON")`, so SQLite silently ignores every Foreign Key constraint! Line 5 uses string interpolation `f"...{name}..."` — crashing on quotes AND opening SQL Injection (`VALUES (?)`, `(name,)` fixes it!).',
      fixSnippet: `db.execute("PRAGMA foreign_keys = ON")
db.execute("INSERT INTO users VALUES (?)", (name,))`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain Physical vs Logical Data Independence, Candidate Key vs Superkey, and how 1:M vs M:M ER relationships convert into SQL tables.',
      rubricKeywords: ['candidate', 'superkey', 'foreign', 'cascade', 'logical', 'physical'],
      sampleChecklist: [
        'Physical independence changes disk/index layout without changing schema; logical protects views from schema edits.',
        'Candidate key is a minimal superkey; Foreign Key enforces Referential Integrity.',
        '1:M places PK on the Many side; M:M creates a separate junction table.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Always clarify: Entity Integrity = `PK != NULL`; Referential Integrity = `FK matches parent PK or is NULL`.',
      ],
      underTheHood: [
        'Always pass parameters as tuples `execute("... WHERE id = ?", (x,))` — the SQL driver prepares and binds values outside SQL grammar, killing SQL Injection completely.',
      ],
    },
  },
  {
    id: 'ch-46',
    chapterNumber: 18,
    trackId: 12,
    language: 'python',
    title: 'Relational Algebra, Calculus & SQL Query Translation',
    subtitle: 'Select/Project/Rename, Set ops, Joins (Natural/Theta/Outer), Division (÷) & TRC/DRC',
    mentalModel:
      'SQL asks *what* you want; **Relational Algebra (RA)** is the assembly-language pipeline inside the DB query planner: filter rows horizontally (**Select `σ`**), slice columns vertically (**Project `π`**), glue matching tables (**Join `⋈`**), and check "every/all" requirements using **Division (`÷`)**!',
    keyTakeaways: [
      'Core RA operators: **Selection $\\sigma_p(R)$** filters rows (`WHERE`), **Projection $\\pi_{cols}(R)$** selects & deduplicates columns (`SELECT DISTINCT`), **Rename $\\rho_x(R)$** aliases relations/columns (`AS`), plus **Cartesian Product $R \\times S$**, **Union $\\cup$**, and **Set Difference $-$** (requiring Union Compatibility: same arity & compatible column types).',
      'Joins combine product + filter cleanly: **Theta Join $R \\bowtie_\\theta S$**, **Natural Join $R \\bowtie S$** (auto-matches shared column names and deduplicates them), and **Left / Right / Full Outer Joins** (preserving unmatched rows with `NULL` padding).',
      '**Relational Division ($R \\div S$)** answers "Find X associated with **EVERY** Y in $S$" (e.g., students enrolled in ALL required courses) — translated into SQL cleanly via **double `NOT EXISTS`** (or `GROUP BY ... HAVING COUNT(DISTINCT c) = (SELECT COUNT(*) FROM req)`).',
      '**Tuple Relational Calculus (TRC)** (`{t | P(t)}`) and **Domain Relational Calculus (DRC)** (`{<x, y> | P(x, y)}`) are **non-procedural** declarative counterparts to Relational Algebra; restrict formulas to **Safe Expressions** (finite answers only!).',
    ],
    conceptSteps: [
      {
        title: '1. Unary & Binary Relational Algebra (σ, π, ρ, ∪, −, ×)',
        analogy:
          '`σ` is a horizontal row-scissors (`WHERE`); `π` is a vertical column-scissors (`SELECT DISTINCT`); `R × S` pairs EVERY row of `R` with EVERY row of `S`!',
        explanation:
          'Unlike SQL (which keeps duplicate rows unless `DISTINCT` is specified), pure **Relational Algebra operates on mathematical Sets**, so Projection `π_city(Student)` automatically eliminates duplicates! Binary Set ops (`∪`, `∩`, `−`) require **Union Compatibility**: identical column count and matching column domains.',
        snippet: `# SQL equivalents of Relational Algebra core ops:
# sigma_{age > 20}(Students)    -> SELECT * FROM Students WHERE age > 20;
# pi_{dept}(Students)           -> SELECT DISTINCT dept FROM Students;
# R - S (Set Difference)        -> SELECT id FROM R EXCEPT SELECT id FROM S;
r = {("A",), ("B",)}
s = {("B",)}
print("R - S =", r - s, "R x S size =", len(r) * len(s))`,
        symbolBreakdown: [
          { symbol: 'σ_cond(R)', meaning: 'Selection: filters rows matching condition (SQL WHERE)' },
          { symbol: 'π_cols(R)', meaning: 'Projection: keeps columns & removes duplicate tuples (SELECT DISTINCT)' },
          { symbol: 'R ∪ S / R − S', meaning: 'Set Union & Set Difference (must share same column schema)' },
        ],
        rememberHook: '`σ` = Rows (horizontal); `π` = Columns (vertical, auto-DISTINCT in pure RA)!',
      },
      {
        title: '2. Joins: Theta Join, Natural Join & Left/Right/Full Outer Joins',
        analogy:
          'Inner/Natural Joins drop orphan rows with no match; **Left Outer Join** keeps every row from the left table and fills unmatched right columns with `NULL`!',
        explanation:
          '`R ⋈ S` (**Natural Join**) equates columns having identical names across `R` and `S` and outputs one copy of each shared column. Watch out: if `R` and `S` share NO column names, Natural Join degrades into full Cartesian Product `R × S`! **Outer Joins** (`⟕` Left, `⟖` Right, `⟗` Full) preserve non-matching rows instead of discarding them.',
        snippet: `import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE stu(id INT, name TEXT);
CREATE TABLE grade(id INT, marks INT);
INSERT INTO stu VALUES (1,'Asha'), (2,'Ben');
INSERT INTO grade VALUES (1, 95);
""")
print(db.execute("SELECT stu.name, grade.marks FROM stu LEFT JOIN grade USING(id)").fetchall())`,
        symbolBreakdown: [
          { symbol: 'R ⋈ S (Natural Join)', meaning: 'Matches on all shared column names automatically' },
          { symbol: 'LEFT JOIN', meaning: 'Keeps ALL left rows; puts NULL on missing right matches' },
          { symbol: '⋈_θ (Theta Join)', meaning: 'Cartesian product filtered by arbitrary condition θ' },
        ],
        rememberHook: 'No shared column names -> Natural Join silently becomes `R × S` (`|R| * |S|` rows)!',
      },
      {
        title: '3. Relational Division (÷) & Double NOT EXISTS in SQL',
        analogy:
          '"Students who took **ALL** required courses" = "Students for whom **there does NOT exist** any required course they **did NOT** take!"',
        explanation:
          'Relational Division `R(X, Y) ÷ S(Y)` is one of the top viva & OA topics missing from basic SQL tutorials. Because SQL has no `DIVIDE` keyword, translate $R \\div S$ via double `NOT EXISTS`: find every student `s` such that NO required course `r` lacks a matching `(s, r)` enrollment row (AND guard empty `req` separately if needed!).',
        snippet: `-- Find students enrolled in EVERY course listed in req(course):
SELECT DISTINCT e1.student
FROM enroll e1
WHERE NOT EXISTS (
    SELECT 1 FROM req r
    WHERE NOT EXISTS (
        SELECT 1 FROM enroll e2
        WHERE e2.student = e1.student AND e2.course = r.course
    )
);`,
        symbolBreakdown: [
          { symbol: 'R(X, Y) ÷ S(Y)', meaning: 'Returns X values paired with EVERY Y value present in S' },
          { symbol: 'Double NOT EXISTS', meaning: 'Standard relational calculus "for all (∀)" SQL pattern' },
        ],
        rememberHook: '`"For ALL"` in Relational Calculus/SQL = double negation (`NOT EXISTS ... NOT EXISTS`)!',
      },
      {
        title: '4. Tuple (TRC) & Domain Relational Calculus (DRC) + Safe Queries',
        analogy:
          'Relational Algebra tells the engine *steps to execute* (procedural); **Relational Calculus** writes mathematical set notation describing the desired *properties* (declarative)!',
        explanation:
          'In **TRC**, variables range over entire tuples: `{t | t ∈ Student ∧ t.gpa > 8.5}` using `∃` (EXISTS) and `∀` (FOR ALL). In **DRC**, variables range over single column values: `{<n> | ∃id, g (<id, n, g> ∈ Student ∧ g > 8.5)}`. An **unsafe query** like `{t | ¬(t ∈ Student)}` returns infinite tuples outside the database; restrict queries so every variable is bounded by positive domain predicates (**Safety**).',
        snippet: `# Equivalence across RA, TRC, and SQL:
# RA : pi_{name}(sigma_{gpa > 8.5}(Student))
# TRC: {t.name | Student(t) AND t.gpa > 8.5}
# SQL: SELECT name FROM Student WHERE gpa > 8.5;
print("RA, Safe TRC, and Safe DRC have IDENTICAL expressive power (Codd Theorem)!")`,
        symbolBreakdown: [
          { symbol: 'TRC {t | P(t)}', meaning: 'Tuple Relational Calculus — variables bind to full rows' },
          { symbol: 'DRC {<x,y> | P}', meaning: 'Domain Relational Calculus — variables bind to individual column domains' },
          { symbol: 'Unsafe Query', meaning: 'E.g. NOT(R(t)) — produces infinite outside values (forbidden!)' },
        ],
        rememberHook: 'Codd\'s Theorem: Relational Algebra ≡ Safe TRC ≡ Safe DRC in expressive power!',
      },
    ],
    memoryHooks: [
      { question: 'Does pure Relational Algebra Projection `π` keep or drop duplicate rows?', answer: 'Pure RA uses mathematical Sets, so `π` automatically eliminates duplicates (like `SELECT DISTINCT`).' },
      { question: 'How do you write Relational Division ($R \\div S$) in SQL?', answer: 'Double `NOT EXISTS`: "select X where NOT EXISTS required Y such that NOT EXISTS matching (X, Y) row" (or `GROUP BY ... HAVING COUNT = ...`).' },
      { question: 'What is Codd\'s Completeness Theorem?', answer: 'Relational Algebra, Safe Tuple Calculus (TRC), and Safe Domain Calculus (DRC) all share exact equal expressive power.' },
    ],
    predictBeforeRun: {
      prompt: 'What happens if table `A` has `(3 rows)` and table `B` has `(4 rows)` with ZERO shared column names, and you run `SELECT * FROM A NATURAL JOIN B`?',
      brokenCode: `-- A(a_id, val) has 3 rows; B(b_id, tag) has 4 rows
SELECT COUNT(*) FROM A NATURAL JOIN B;`,
      fixedCode: '12 rows (Cartesian product A × B).',
      options: ['Syntax Error', '0 rows', '7 rows', '12 rows (full Cartesian product A x B)'],
      correctIndex: 3,
      explanation: 'When two tables share ZERO matching column names, `NATURAL JOIN` falls back cleanly to a full Cross Product (`3 * 4 = 12` rows)!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 4,
        caption: 'Natural Join / Semijoin (`ANY`): `enroll JOIN req` matches any student taking `C1` OR `C2` (`Alice, Bob, Cara`).',
        codeExcerpt: 'SELECT DISTINCT student FROM enroll JOIN req USING(course)',
        cells: [
          { id: 'any', name: 'Join Match', type: 'Set', value: '{Alice, Bob, Cara}', address: '0xF010', region: 'heap', note: 'At least 1 required course' },
        ],
      },
      {
        step: 2,
        line: 8,
        caption: 'Relational Division (`ALL` = `enroll ÷ req`): Double `NOT EXISTS` checks every required course — only `Alice` took both `C1` and `C2`!',
        codeExcerpt: 'WHERE NOT EXISTS (req WHERE NOT EXISTS (enroll))',
        cells: [
          { id: 'all', name: 'Division Result', type: 'Set', value: '{Alice}', address: '0xF050', region: 'heap', note: 'Enrolled in EVERY req course' },
        ],
      },
    ],
    parsons: {
      prompt: 'Arrange the SQL Relational Division query finding students taking ALL required courses:',
      lines: [
        'SELECT DISTINCT s.student FROM enroll s',
        'WHERE NOT EXISTS (',
        '  SELECT 1 FROM req r WHERE NOT EXISTS (',
        '    SELECT 1 FROM enroll e WHERE e.student = s.student AND e.course = r.course',
        '  ));',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'Outer distinct student -> outer NOT EXISTS -> scan req r + inner NOT EXISTS -> match e.student and e.course.',
    },
    challenge: {
      title: 'DBMS Lab 2: SQL Join vs Relational Division ("At Least One" vs "ALL")',
      prompt:
        'Using `sqlite3` in memory, create:\n- `req(course TEXT PRIMARY KEY)`\n- `enroll(student TEXT, course TEXT, PRIMARY KEY(student, course))`\nRead:\n- Line 1: space-separated required course IDs (inserted into `req`)\n- Line 2: integer `m`, followed by `m` lines of `student,course` (insert with `INSERT OR IGNORE` into `enroll`)\nRun two SQL queries sorted alphabetically by `student` and print:\n1. `ANY:<comma-separated students or NONE>` — students taking AT LEAST ONE course in `req` (`INNER JOIN`)\n2. `ALL:<comma-separated students or NONE>` — students taking **EVERY** course in `req` (**Relational Division** `enroll ÷ req`! Hint: if `req` is non-empty, use double `NOT EXISTS` across `DISTINCT student FROM enroll`).',
      starterFiles: {
        'main.py': `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE req(course TEXT PRIMARY KEY);
CREATE TABLE enroll(student TEXT, course TEXT, PRIMARY KEY(student, course));
""")

req_courses = input().strip().split()
for c in req_courses:
    db.execute("INSERT OR IGNORE INTO req(course) VALUES (?)", (c,))

m = int(input())
for _ in range(m):
    stu, crs = input().strip().split(",")
    db.execute("INSERT OR IGNORE INTO enroll(student, course) VALUES (?, ?)", (stu, crs))

# TODO: Query 1 -> ANY (students taking >= 1 course in req, sorted ASC)
# TODO: Query 2 -> ALL (Relational Division: students taking EVERY course in req, sorted ASC)
`,
      },
      solutionCode: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE req(course TEXT PRIMARY KEY);
CREATE TABLE enroll(student TEXT, course TEXT, PRIMARY KEY(student, course));
""")

req_courses = input().strip().split()
for c in req_courses:
    db.execute("INSERT OR IGNORE INTO req(course) VALUES (?)", (c,))

m = int(input())
for _ in range(m):
    stu, crs = input().strip().split(",")
    db.execute("INSERT OR IGNORE INTO enroll(student, course) VALUES (?, ?)", (stu, crs))

any_rows = [r[0] for r in db.execute(
    "SELECT DISTINCT e.student FROM enroll e JOIN req r ON e.course = r.course ORDER BY e.student ASC"
).fetchall()]

all_rows = [r[0] for r in db.execute("""
SELECT DISTINCT s.student
FROM enroll s
WHERE NOT EXISTS (
    SELECT 1 FROM req r
    WHERE NOT EXISTS (
        SELECT 1 FROM enroll e
        WHERE e.student = s.student AND e.course = r.course
    )
)
ORDER BY s.student ASC
""").fetchall()]

print("ANY:" + (",".join(any_rows) if any_rows else "NONE"))
print("ALL:" + (",".join(all_rows) if all_rows else "NONE"))
`,
      testCases: [
        {
          id: 'tc-46-1',
          tier: 'basic',
          label: 'Natural Join vs Relational Division across 3 students',
          stdin: 'C1 C2\n5\nBob,C1\nAlice,C1\nAlice,C2\nCara,C2\nDave,C9\n',
          expectedStdout: 'ANY:Alice,Bob,Cara\nALL:Alice',
        },
        {
          id: 'tc-46-2',
          tier: 'edge',
          label: 'No student took every required course',
          stdin: 'DB OS\n3\nAnu,DB\nRaj,OS\nZed,ML\n',
          expectedStdout: 'ANY:Anu,Raj\nALL:NONE',
        },
        {
          id: 'tc-46-3',
          tier: 'stress',
          label: 'Extra electives do not break Relational Division match',
          stdin: 'A B C\n7\nMeera,A\nMeera,B\nMeera,C\nMeera,Z\nKabir,A\nKabir,B\nMeera,C\n',
          expectedStdout: 'ANY:Kabir,Meera\nALL:Meera',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot Relational Algebra & Division Bugs',
      context: 'Select ALL flawed SQL/RA queries below.',
      lines: [
        '-- Goal: students enrolled in ALL required courses',
        'SELECT student FROM enroll WHERE course IN (SELECT course FROM req);',
        '-- Goal: safe TRC query',
        '-- {t | NOT(t IN Student)}',
        'SELECT DISTINCT student FROM enroll;',
      ],
      acceptedLines: [1, 3],
      explanation:
        'Line 2 uses `IN` which checks **ANY** (at least one) required course — NOT **ALL** required courses! Line 4 is an **Unsafe TRC expression** producing infinite tuples outside the `Student` relation.',
      fixSnippet: `SELECT DISTINCT s.student FROM enroll s WHERE NOT EXISTS (
  SELECT 1 FROM req r WHERE NOT EXISTS (
    SELECT 1 FROM enroll e WHERE e.student = s.student AND e.course = r.course));`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain how `σ`, `π`, `⋈`, and `÷` (Relational Division) work, why pure RA differs from SQL on duplicates, and what makes a TRC/DRC expression Unsafe.',
      rubricKeywords: ['select', 'project', 'join', 'division', 'not exists', 'unsafe'],
      sampleChecklist: [
        'Selection filters rows, Projection selects distinct columns, Natural Join matches shared columns.',
        'Relational Division finds entities linked to EVERY target row via double NOT EXISTS.',
        'Unsafe calculus expressions like NOT(R(t)) yield infinite results outside database domains.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Alternative SQL pattern for Division when `(student, course)` is unique: `SELECT e.student FROM enroll e JOIN req r USING(course) GROUP BY e.student HAVING COUNT(*) = (SELECT COUNT(*) FROM req)`.',
      ],
      underTheHood: [
        'Relational Algebra Equivalence Rules let query optimizers push `σ` (selections) **below Joins** (`σ(R ⋈ S) ≡ σ(R) ⋈ S`), slashing intermediate row counts before expensive joins run!',
      ],
    },
  },
  {
    id: 'ch-47',
    chapterNumber: 19,
    trackId: 12,
    language: 'python',
    title: 'SQL Mastery: Constraints, Subqueries, Views, Triggers & PL/SQL',
    subtitle: 'DDL/DML/TCL, WHERE vs HAVING, COUNT(*)/NULLs, Correlated EXISTS, Views, Triggers & Parse Lifecycle',
    mentalModel:
      'Think of a SQL query as an assembly line running **in reverse** of how you write it: `FROM/JOIN` builds rows -> `WHERE` filters individual rows -> `GROUP BY` buckets them -> `HAVING` filters whole buckets -> `SELECT` picks columns -> `ORDER BY` sorts! Meanwhile, **Triggers** attach automatic reaction scripts (`BEFORE`/`AFTER`) right onto table writes.',
    keyTakeaways: [
      'SQL Sub-languages: **DDL** (`CREATE`, `ALTER`, `DROP`, `TRUNCATE` — structural), **DML** (`SELECT`, `INSERT`, `UPDATE`, `DELETE`), **DCL** (`GRANT`, `REVOKE`), and **TCL** (`COMMIT`, `ROLLBACK`, `SAVEPOINT`). Remember `DELETE` is row-logged & rollbackable; `TRUNCATE` resets pages quickly!',
      '`COUNT(*)` counts ALL rows including `NULL`s; `COUNT(col)` skips `NULL`s; `COUNT(DISTINCT col)` counts unique non-null values! Filter single rows BEFORE grouping with **`WHERE`**, and aggregate buckets AFTER grouping with **`HAVING`**.',
      'Set ops (`UNION` dedupes vs `UNION ALL` fast keep-all, `INTERSECT`, `MINUS`/`EXCEPT`); Correlated Subqueries re-run inner checks per outer row (`EXISTS` / `NOT EXISTS`, `IN`, `ANY`, `ALL`). **Views** restrict access (`WITH CHECK OPTION`, not always updatable if using joins/aggregates).',
      '**PL/SQL** wraps procedural logic (`DECLARE`/`BEGIN`/`EXCEPTION`/`END`, `%TYPE`, cursors `%FOUND`/`%ROWCOUNT`, procedures `IN`/`OUT`, triggers `:OLD`/`:NEW`); SQL optimizers skip expensive **Hard Parsing** via Shared Pool **Soft Parses**.',
    ],
    conceptSteps: [
      {
        title: '1. Execution Order, WHERE vs HAVING & NULL Aggregate Traps',
        analogy:
          'You cannot filter `WHERE SUM(amt) > 500` because `WHERE` runs **BEFORE** `GROUP BY` even forms buckets — `HAVING` runs **AFTER**!',
        explanation:
          'SQL evaluation order: `FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT`. Note two classic OA traps: (1) aliases declared in `SELECT` cannot be used inside `WHERE`, and (2) `NULL` is ignored by `SUM`, `AVG`, `MIN`, `MAX`, and `COUNT(col)`, whereas `COUNT(*)` counts every row regardless of `NULL`!',
        snippet: `import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE emp(dept TEXT, bonus INT);
INSERT INTO emp VALUES ('AI', 100), ('AI', NULL), ('SE', 200);
""")
print(db.execute("SELECT COUNT(*), COUNT(bonus), AVG(bonus) FROM emp").fetchone())
# (3, 2, 150.0) -- AVG ignores NULL!`,
        symbolBreakdown: [
          { symbol: 'COUNT(*) vs COUNT(col)', meaning: 'COUNT(*) includes NULL rows; COUNT(col) skips NULLs' },
          { symbol: 'WHERE vs HAVING', meaning: 'WHERE filters raw rows pre-group; HAVING filters aggregated groups' },
          { symbol: 'AVG(col)', meaning: 'Divides sum by NON-NULL count (NOT COUNT(*))!' },
        ],
        rememberHook: '`WHERE` filters rows BEFORE `GROUP BY`; `HAVING` filters buckets AFTER `GROUP BY`!',
      },
      {
        title: '2. Subqueries (Correlated EXISTS), Set Ops & Updatable Views',
        analogy:
          '`UNION ALL` simply glues two lists together fast (`O(n)`); `UNION` forces an extra sort/hash pass to remove duplicates.',
        explanation:
          'A **Non-correlated Subquery** (`WHERE sal > (SELECT AVG(sal) FROM emp)`) executes once. A **Correlated Subquery** (`WHERE EXISTS (SELECT 1 FROM orders o WHERE o.cid = c.id)`) references the outer row (`c.id`) and **short-circuits** cleanly on the first match (`EXISTS` handles `NULL` safely unlike `NOT IN`!). **Views** encapsulate complex SELECTs — a View with `GROUP BY`, `DISTINCT`, or multi-table joins is **read-only** (not directly `INSERT`/`UPDATE`able without an `INSTEAD OF` trigger).',
        snippet: `-- Trap: NOT IN returns ZERO rows if inner subquery contains even ONE NULL!
-- Safe replacement:
-- SELECT name FROM users u WHERE NOT EXISTS (SELECT 1 FROM banned b WHERE b.uid = u.id);
print("Prefer NOT EXISTS over NOT IN whenever nullable columns exist!")`,
        symbolBreakdown: [
          { symbol: 'UNION vs UNION ALL', meaning: 'UNION removes duplicates; UNION ALL keeps all rows faster' },
          { symbol: 'NOT EXISTS vs NOT IN', meaning: 'NOT EXISTS stays safe when subquery column can hold NULL' },
          { symbol: 'Non-Updatable View', meaning: 'Views with DISTINCT, GROUP BY, or Joins block direct DML writes' },
        ],
        rememberHook: '`x NOT IN (1, NULL)` evaluates to UNKNOWN -> **0 rows**! Use `NOT EXISTS` instead!',
      },
      {
        title: '3. PL/SQL Blocks, Cursors, Procedures & Triggers (BEFORE/AFTER)',
        analogy:
          'A **Trigger** is a security camera wired directly to a table — even if an engineer runs an ad-hoc `INSERT` outside the app, `AFTER INSERT` automatically writes an audit log row!',
        explanation:
          'Oracle/PostgreSQL procedural SQL (**PL/SQL**) uses `DECLARE` (vars anchored via `emp.sal%TYPE`), `BEGIN ... EXCEPTION ... END`, Explicit **Cursors** (`OPEN`, `FETCH`, `CLOSE` + `%FOUND`, `%NOTFOUND`, `%ISOPEN`, `%ROWCOUNT`), and Stored Procedures (`IN`, `OUT`, `IN OUT`). **Triggers** fire `BEFORE` or `AFTER` (`INSERT`/`UPDATE`/`DELETE`) with `:OLD` and `:NEW` row references (SQLite also supports `CREATE TRIGGER ... AFTER INSERT ... BEGIN ... END;` natively using `NEW.<col>`!).',
        snippet: `import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE acct(id INT, bal INT);
CREATE TABLE log(msg TEXT);
CREATE TRIGGER trg_log AFTER INSERT ON acct
BEGIN
  INSERT INTO log VALUES ('OPEN:' || NEW.id || ':' || NEW.bal);
END;
INSERT INTO acct VALUES (7, 500);
""")
print(db.execute("SELECT * FROM log").fetchall())`,
        symbolBreakdown: [
          { symbol: 'NEW / OLD (:NEW / :OLD)', meaning: 'Access post-change / pre-change column values inside Triggers' },
          { symbol: '%TYPE / %ROWCOUNT', meaning: 'PL/SQL column-type anchor & cursor row counter' },
          { symbol: 'CHECK Constraint', meaning: 'Rejects any INSERT/UPDATE violating domain predicate' },
        ],
        rememberHook: 'Triggers fire automatically inside the DB engine (`AFTER INSERT` sees `NEW.col`) — zero app bypass possible!',
      },
      {
        title: '4. Query Processing Lifecycle & Hard vs Soft Parse',
        analogy:
          'Reusing parameterized `WHERE id = ?` plans from the **Shared Pool** is like reading a cached GPS route (**Soft Parse**); building string-concatenated SQL forces full CPU re-routing (**Hard Parse**)!',
        explanation:
          'Every SQL statement travels through: (1) **Syntax Check** -> (2) **Semantic Check** (tables/columns/permissions exist) -> (3) **Shared Pool Lookup** (match hash? **Soft Parse**! Cache miss -> **Hard Parse**) -> (4) **Optimizer** (picks cheapest index/join plan using table statistics) -> (5) **Row Source Generation** -> (6) **Execution Engine**.',
        snippet: `# Parameterized queries maximize Soft Parses AND block SQL Injection:
sql_template = "SELECT * FROM orders WHERE cust = ?"
print("Cached plan key:", sql_template)`,
        symbolBreakdown: [
          { symbol: 'Soft Parse', meaning: 'Query text + binds hit cached execution plan in Shared Pool' },
          { symbol: 'Hard Parse', meaning: 'Miss triggers full Optimizer cost search + plan generation' },
          { symbol: 'Optimizer', meaning: 'Chooses index scan vs full table scan & join order' },
        ],
        rememberHook: 'Syntax -> Semantic -> Shared Pool (Soft vs Hard Parse) -> Optimizer -> Row Source Gen -> Execute.',
      },
    ],
    memoryHooks: [
      { question: 'Why does `SELECT * FROM emp WHERE x NOT IN (SELECT y FROM t)` fail silently if `t.y` contains `NULL`?', answer: 'SQL three-valued logic evaluates `x != NULL` as `UNKNOWN`, causing `NOT IN` to reject every row!' },
      { question: 'Compare `DELETE` vs `TRUNCATE` vs `DROP`.', answer: '`DELETE` (DML) removes rows one-by-one and can `ROLLBACK`; `TRUNCATE` (DDL) deallocates all table pages fast; `DROP` deletes the entire schema + data.' },
      { question: 'Contrast a **Soft Parse** vs **Hard Parse**.', answer: 'Soft Parse reuses an existing execution plan cached in the Shared Pool; Hard Parse must re-optimize join order & access paths from scratch.' },
    ],
    predictBeforeRun: {
      prompt: 'Table `scores` has 4 rows: `(10), (NULL), (20), (30)`. What does `SELECT COUNT(*), COUNT(val), AVG(val) FROM scores` return?',
      brokenCode: `-- scores(val): 10, NULL, 20, 30
SELECT COUNT(*), COUNT(val), AVG(val) FROM scores;`,
      fixedCode: '(4, 3, 20.0)',
      options: ['(4, 4, 15.0)', '(4, 3, 20.0)', '(3, 3, 20.0)', 'NULL'],
      correctIndex: 1,
      explanation: '`COUNT(*)` counts all 4 rows (`4`), `COUNT(val)` skips `NULL` (`3`), and `AVG(val)` averages the 3 non-null numbers `(10+20+30)/3 = 20.0`!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 4,
        caption: '`CHECK(amount > 0)` rejects invalid negative/zero inserts BEFORE the row or trigger runs (`CHECK_REJECT`).',
        codeExcerpt: 'amount INTEGER CHECK(amount > 0)',
        cells: [
          { id: 'chk', name: 'CHECK Guard', type: 'Constraint', value: 'amount > 0 verified', address: '0xE210', region: 'stack', note: 'Rejects <= 0' },
        ],
      },
      {
        step: 2,
        line: 8,
        caption: '`AFTER INSERT ON orders` Trigger fires automatically per valid insert, writing `(NEW.cust, NEW.amount)` into `audit_log`.',
        codeExcerpt: 'INSERT INTO audit_log VALUES (NEW.cust, NEW.amount)',
        cells: [
          { id: 'trg', name: 'Trigger audit_log', type: 'AFTER INSERT', value: 'Auto-logged row', address: '0xE250', region: 'heap', note: 'Runs inside DB engine' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the SQL clauses matching logical execution and valid syntax:',
      lines: [
        'SELECT cust, COUNT(*), SUM(amount) AS total',
        'FROM orders',
        'WHERE amount > 0',
        'GROUP BY cust',
        'HAVING SUM(amount) >= 100 ORDER BY total DESC;',
      ],
      correctOrder: [0, 1, 2, 3, 4],
      hint: 'SELECT -> FROM -> WHERE (row filter) -> GROUP BY -> HAVING + ORDER BY.',
    },
    challenge: {
      title: 'SQL Lab 3: CHECK Constraints, GROUP BY/HAVING & AFTER INSERT Trigger',
      prompt:
        'Using `sqlite3` in memory, set up:\n1. `orders(id INTEGER PRIMARY KEY AUTOINCREMENT, cust TEXT NOT NULL, amount INTEGER NOT NULL CHECK(amount > 0))`\n2. `audit_log(cust TEXT, amount INTEGER)`\n3. Trigger `trg_order_audit AFTER INSERT ON orders` that inserts `(NEW.cust, NEW.amount)` into `audit_log` automatically!\nRead Line 1: integer `min_total` (`HAVING` threshold), Line 2: integer `m`, then `m` lines of `BUY|<cust>|<amount>`:\n- Insert into `orders`; if `sqlite3.IntegrityError` (`CHECK` fails), print `CHECK_REJECT:<amount>`\nAfter processing all rows:\n- Print groups from `orders` matching `HAVING SUM(amount) >= min_total` ordered by `SUM(amount) DESC, cust ASC` as `<cust>:<count>:<sum>` (or `NO_VIP` if zero groups qualify).\n- Finally query `SELECT COUNT(*), COUNT(DISTINCT cust) FROM audit_log` and print `AUDIT:events=<count>,unique=<uniq>`.',
      starterFiles: {
        'main.py': `import sqlite3

db = sqlite3.connect(":memory:")
# TODO: create orders (with CHECK amount > 0), audit_log, and AFTER INSERT trigger trg_order_audit

min_total = int(input())
m = int(input())
for _ in range(m):
    _, cust, amt = input().strip().split("|")
    # TODO: INSERT INTO orders(cust, amount); on IntegrityError print f"CHECK_REJECT:{amt}"

# TODO: query orders GROUP BY cust HAVING SUM(amount) >= min_total ORDER BY SUM(amount) DESC, cust ASC
# TODO: query audit_log COUNT(*), COUNT(DISTINCT cust) and print AUDIT:events=...,unique=...
`,
      },
      solutionCode: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE orders(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cust TEXT NOT NULL,
    amount INTEGER NOT NULL CHECK(amount > 0)
);
CREATE TABLE audit_log(
    cust TEXT,
    amount INTEGER
);
CREATE TRIGGER trg_order_audit AFTER INSERT ON orders
BEGIN
    INSERT INTO audit_log(cust, amount) VALUES (NEW.cust, NEW.amount);
END;
""")

min_total = int(input())
m = int(input())
for _ in range(m):
    _, cust, amt = input().strip().split("|")
    try:
        db.execute("INSERT INTO orders(cust, amount) VALUES (?, ?)", (cust, int(amt)))
    except sqlite3.IntegrityError:
        print(f"CHECK_REJECT:{amt}")

groups = db.execute(
    """
    SELECT cust, COUNT(*), SUM(amount) AS total
    FROM orders
    GROUP BY cust
    HAVING SUM(amount) >= ?
    ORDER BY total DESC, cust ASC
    """,
    (min_total,),
).fetchall()

if not groups:
    print("NO_VIP")
else:
    for c, cnt, tot in groups:
        print(f"{c}:{cnt}:{tot}")

ev, uniq = db.execute("SELECT COUNT(*), COUNT(DISTINCT cust) FROM audit_log").fetchone()
print(f"AUDIT:events={ev},unique={uniq}")
`,
      testCases: [
        {
          id: 'tc-47-1',
          tier: 'basic',
          label: 'CHECK rejection, HAVING ranking & Trigger verification',
          stdin: '150\n5\nBUY|Riya|100\nBUY|Aman|200\nBUY|Riya|-20\nBUY|Riya|80\nBUY|Dev|50\n',
          expectedStdout: 'CHECK_REJECT:-20\nAman:1:200\nRiya:2:180\nAUDIT:events=4,unique=3',
        },
        {
          id: 'tc-47-2',
          tier: 'edge',
          label: 'Zero groups satisfy HAVING threshold -> NO_VIP',
          stdin: '500\n2\nBUY|Asha|100\nBUY|Asha|0\n',
          expectedStdout: 'CHECK_REJECT:0\nNO_VIP\nAUDIT:events=1,unique=1',
        },
        {
          id: 'tc-47-3',
          tier: 'stress',
          label: 'Tie-break equal totals alphabetically by cust ASC',
          stdin: '100\n3\nBUY|Zed|100\nBUY|Amy|60\nBUY|Amy|40\n',
          expectedStdout: 'Amy:2:100\nZed:1:100\nAUDIT:events=3,unique=2',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot WHERE vs HAVING & Nullable NOT IN Traps',
      context: 'Select ALL buggy SQL queries below.',
      lines: [
        'SELECT dept, COUNT(*) FROM emp WHERE SUM(sal) > 5000 GROUP BY dept;',
        'SELECT dept, AVG(sal) FROM emp GROUP BY dept HAVING COUNT(*) >= 2;',
        'SELECT name FROM stu WHERE id NOT IN (SELECT mentor_id FROM team); -- mentor_id can be NULL',
        'SELECT name FROM stu UNION ALL SELECT name FROM alumni;',
      ],
      acceptedLines: [0, 2],
      explanation:
        'Line 1 puts aggregate `SUM(sal)` inside `WHERE` (invalid! Use `HAVING SUM(sal) > 5000` after `GROUP BY`). Line 3 uses `NOT IN` over nullable `mentor_id`, returning 0 rows whenever any `NULL` exists (`NOT EXISTS` is safe!).',
      fixSnippet: `SELECT dept, COUNT(*) FROM emp GROUP BY dept HAVING SUM(sal) > 5000;
SELECT name FROM stu s WHERE NOT EXISTS (SELECT 1 FROM team t WHERE t.mentor_id = s.id);`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain SQL logical execution order (`WHERE` vs `GROUP BY` vs `HAVING`), `COUNT(*)` vs `COUNT(col)`, Triggers (`BEFORE`/`AFTER`), and Hard vs Soft Parsing.',
      rubricKeywords: ['having', 'where', 'count', 'trigger', 'not exists', 'soft parse'],
      sampleChecklist: [
        'WHERE runs before GROUP BY on individual rows; HAVING filters aggregated groups afterward.',
        'COUNT(*) counts NULLs; COUNT(col) excludes NULLs.',
        'Triggers execute inside the DB automatically on writes; Soft Parse reuses cached plans from Shared Pool.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Top Interview Query ("2nd Highest Salary"): `SELECT MAX(sal) FROM emp WHERE sal < (SELECT MAX(sal) FROM emp)` handles duplicates + empty cleanly (`NULL` instead of crash)!',
      ],
      underTheHood: [
        'A View containing `WITH CHECK OPTION` validates inserts/updates through the View so no row is written that immediately disappears from the View\'s own `WHERE` filter!',
      ],
    },
  },
  {
    id: 'ch-48',
    chapterNumber: 20,
    trackId: 12,
    language: 'python',
    title: 'Normalization (1NF–BCNF/4NF), Attribute Closure & B+ Tree Indexing',
    subtitle: 'Armstrong Axioms, X+ Candidate Keys, Lossless/Dependency Preservation & B-Tree vs B+ Tree',
    mentalModel:
      'Think of **Normalization** as eliminating copy-paste clutter from tables: every column should depend on **"The Key (`1NF`), The Whole Key (`2NF`), and Nothing But The Key (`3NF`/`BCNF`) — so help me Codd!"** Meanwhile, think of a **B+ Tree Index** as a book\'s multi-level table of contents whose bottom leaf pages are linked left-to-right for lightning-fast range scans.',
    keyTakeaways: [
      'Unnormalized tables suffer **Insertion**, **Update**, and **Deletion Anomalies**. **Functional Dependency $X \\to Y$** means $X$ uniquely determines $Y$, governed by **Armstrong\'s Axioms** (Reflexivity, Augmentation, Transitivity).',
      'Compute **Attribute Closure $X^+$** by starting with `res = set(X)` and repeatedly adding `RHS` whenever `LHS <= res`. If $X^+ = R$, $X$ is a **Superkey**; if minimal, $X$ is a **Candidate Key** (its attributes are **Prime**).',
      'Normal Forms strictly tighten: **1NF** (atomic cells, no repeating groups) -> **2NF** (no Partial Dependency: proper subset of a Candidate Key -> non-prime attr) -> **3NF** (no Transitive Dependency: non-superkey -> non-prime attr) -> **BCNF** (for EVERY non-trivial FD $X \\to Y$, **$X$ MUST be a Superkey**!). **4NF** eliminates Multivalued Dependencies ($X \\twoheadrightarrow Y$).',
      '**B-Tree vs B+ Tree**: B-Trees store row pointers inside internal nodes too; **B+ Trees** store pointers ONLY in **linked leaf nodes**, giving higher fanout (shallower tree!) and `O(log_B N + K)` sequential range scans (`BETWEEN a AND b`).',
    ],
    conceptSteps: [
      {
        title: '1. Anomalies, Functional Dependencies & Attribute Closure (X+)',
        analogy:
          'If a single table mixes `(StudentID, Name, DeptID, DeptHead)`, changing one `DeptHead` forces updating 500 student rows (**Update Anomaly**), and deleting the last student erases the department (**Deletion Anomaly**)!',
        explanation:
          'Functional Dependency `DeptID -> DeptHead` says equal `DeptID` rows always share equal `DeptHead`. Using **Attribute Closure (`X+`)**, you start with `closure = set(X)` and loop over FDs `L -> R`: whenever `L.issubset(closure)`, add `R` into `closure` until nothing changes! `X` is a **Superkey** iff `closure == all_attributes`.',
        snippet: `def attr_closure(X, fds):
    res = set(X)
    changed = True
    while changed:
        changed = False
        for lhs, rhs in fds:
            if lhs.issubset(res) and not rhs.issubset(res):
                res |= rhs
                changed = True
    return res

print(sorted(attr_closure("AB", [(set("AB"), set("C")), (set("C"), set("D"))])))`,
        symbolBreakdown: [
          { symbol: 'X -> Y', meaning: 'Two rows sharing X values MUST share Y values' },
          { symbol: 'X+ == R', meaning: 'Proves attribute set X is a Superkey of relation R' },
          { symbol: 'Armstrong Axioms', meaning: 'Reflexivity, Augmentation, Transitivity (+ Union/Decomposition)' },
        ],
        rememberHook: 'To test whether $X$ is a Superkey, NEVER guess — compute $X^+$ and check `X+ == R`!',
      },
      {
        title: '2. The Normal Form Ladder: 1NF -> 2NF -> 3NF -> BCNF -> 4NF',
        analogy:
          'Memory rhyme taught worldwide: **"The Key (1NF), The Whole Key (2NF), And Nothing But The Key (3NF/BCNF)!"**',
        explanation:
          '**1NF**: every cell holds one atomic value. **2NF**: no *Partial* FD (`CandidateKey_part -> non_prime`). **3NF**: for every non-trivial FD `X -> A`, EITHER `X` is a Superkey OR `A` is a Prime attribute (part of some Candidate Key). **BCNF** removes the loophole: for EVERY non-trivial FD `X -> Y`, `X` MUST be a Superkey! (3NF is ALWAYS achievable preserving all FDs + Lossless Join; BCNF guarantees Lossless Join, though occasionally sacrifices preserving one FD.)',
        snippet: `# Check BCNF for every non-trivial FD (L -> R):
# Violation iff (not R <= L) AND (closure(L) != All_Attrs)!
# Check 3NF allows exception if every attribute in (R - L) is Prime!
print("Every BCNF relation is automatically in 3NF -> 2NF -> 1NF!")`,
        symbolBreakdown: [
          { symbol: '2NF Ban', meaning: 'No Proper-Subset-of-Candidate-Key -> Non-Prime Attribute' },
          { symbol: '3NF Rule', meaning: 'L is Superkey OR (R - L) contains only Prime attributes' },
          { symbol: 'BCNF Rule', meaning: 'STRICT: L MUST be a Superkey for EVERY non-trivial L -> R' },
        ],
        rememberHook: 'BCNF check is 1 rule: for any `L -> R` (where `R ⊈ L`), is `L+ == R_all`? If NOT -> BCNF violation!',
      },
      {
        title: '3. Lossless Join & Dependency Preservation',
        analogy:
          'Chopping a table in half must guarantee you can glue the halves back with a **Natural Join** without inventing bogus phantom rows (**Lossless Join**)!',
        explanation:
          'When decomposing `R` into `R1` and `R2`: the split is **Lossless** iff their intersection `R1 ∩ R2` is a **Superkey** of EITHER `R1` or `R2` (`(R1 ∩ R2 -> R1)` or `(R1 ∩ R2 -> R2)`). A decomposition is **Dependency-Preserving** if every original FD can be checked inside a single decomposed table without expensive cross-table joins!',
        snippet: `def is_lossless(r1, r2, fds):
    inter = set(r1) & set(r2)
    if not inter:
        return False
    cl = attr_closure(inter, fds)
    return set(r1).issubset(cl) or set(r2).issubset(cl)
print("Shared key -> Lossless!", is_lossless("ABC", "CD", [(set("C"), set("D"))]))`,
        symbolBreakdown: [
          { symbol: 'Lossless Join Test', meaning: '`(R1 ∩ R2)+` must cover `R1` OR `R2`!' },
          { symbol: '3NF Synthesis', meaning: 'Always achieves BOTH Lossless Join + Dependency Preservation' },
          { symbol: 'BCNF Decomposition', meaning: 'Always Lossless, removes ALL FD redundancy, may drop 1 FD' },
        ],
        rememberHook: 'Splitting `R` into `R1, R2` without sharing a key creates spurious rows (**Lossy Join**) on `R1 ⋈ R2`!',
      },
      {
        title: '4. Physical Indexes: Primary/Secondary, B+ Trees & Extendible Hashing',
        analogy:
          'Without an index, `WHERE id = 999` scans 10 million disk blocks (`O(N)`); a **B+ Tree** finds the block in 3–4 disk reads (`O(log_B N)`)!',
        explanation:
          '**Primary Index** indexes the sorted key file (sparse — 1 entry per data block); **Secondary Index** indexes an unsorted column (MUST be dense — 1 entry per row!). **B+ Trees** dominate databases over classic B-Trees because internal nodes hold ONLY routing keys (no payload pointers -> huge fanout -> depth 3–4 holds hundreds of millions of rows!), and leaf nodes form a **linked list** for rapid `>=` / `BETWEEN` range scans. **Extendible Hashing** grows hash directories dynamically via prefix bits (`global_depth`).',
        snippet: `# Why B+ Trees beat Hash Indexes for range queries:
# Hash Index: O(1) for WHERE id = 50, FAILS on WHERE age BETWEEN 20 AND 30!
# B+ Tree   : O(log_B N) seek to leaf 20, then walk linked leaf pointers to 30!
print("Range query -> B+ Tree; Exact equality only -> Hash Index")`,
        symbolBreakdown: [
          { symbol: 'Sparse vs Dense Index', meaning: 'Sparse = 1 entry/block (sorted file only); Dense = 1 entry/record' },
          { symbol: 'B+ Tree Leaves', meaning: 'Store ALL keys + record pointers, linked sequentially for range scans' },
          { symbol: 'Hash Index', meaning: 'O(1) equality lookup; useless for BETWEEN / LIKE prefix% ranges' },
        ],
        rememberHook: 'B+ Tree stores ALL data pointers in linked leaves (ideal for `BETWEEN`); Hash indexes only accelerate `=`!',
      },
    ],
    memoryHooks: [
      { question: 'What exact condition defines **BCNF**?', answer: 'For EVERY non-trivial Functional Dependency $X \\to Y$, $X$ must be a **Superkey** of the relation.' },
      { question: 'When is decomposing $R$ into $R_1$ and $R_2$ guaranteed **Lossless**?', answer: 'When $(R_1 \\cap R_2)$ is a **Superkey** for either $R_1$ or $R_2$.' },
      { question: 'Why do PostgreSQL / MySQL InnoDB use **B+ Trees** instead of B-Trees or Hash Indexes as default?', answer: 'Higher internal node fanout (shallower disk hops) AND linked leaf nodes enabling fast ordered range scans.' },
    ],
    predictBeforeRun: {
      prompt: 'Relation `R(A, B, C, D)` has FDs `AB -> C` and `C -> D`. Is `C -> D` a BCNF violation?',
      brokenCode: `# R = {A, B, C, D}; FDs = { AB -> C, C -> D }
# Candidate Key = {A, B}`,
      fixedCode: 'YES — C is not a Superkey (C+ = {C, D} != ABCD), so C -> D violates BCNF (and 3NF!).',
      options: [
        'No — both C and D are prime',
        'No — C is on the LHS so it is a key',
        'Yes — C+ = {C, D}, so C is NOT a Superkey -> BCNF & 3NF violation',
        'Only violates 2NF, not BCNF',
      ],
      correctIndex: 2,
      explanation: 'Compute `C+ = {C, D}` — missing `A` and `B`! Since `C` is NOT a Superkey and `D` is non-prime (`AB` is the only Candidate Key), `C -> D` violates **3NF AND BCNF**!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 5,
        caption: 'Attribute Closure fixed-point loop expands `AB+`: starts `{A, B}` -> triggers `AB->C` -> `{A, B, C}` -> triggers `C->D` -> `{A, B, C, D}` (Superkey!).',
        codeExcerpt: 'AB -> {A,B,C} -> {A,B,C,D} == R',
        cells: [
          { id: 'cl', name: 'Closure(AB)', type: 'Set', value: "{'A','B','C','D'}", address: '0xF100', region: 'heap', note: 'Superkey! (covers all R)' },
        ],
      },
      {
        step: 2,
        line: 9,
        caption: 'BCNF Violation Detector tests `C+ = {C, D} != {A,B,C,D}` -> flags `C->D` as a non-superkey determinant!',
        codeExcerpt: 'if not rhs <= lhs and closure(lhs) != R: violate!',
        cells: [
          { id: 'viol', name: 'BCNF Violations', type: 'list', value: "['C->D']", address: '0xF140', region: 'heap', note: 'Decompose R into CD, ABC' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the Attribute Closure `X+` fixed-point loop in Python:',
      lines: [
        'def closure(attrs, fds):',
        '    res = set(attrs)',
        '    while True:',
        '        added = [rhs for lhs, rhs in fds if lhs <= res and not rhs <= res]',
        '        if not added: return res',
        '        for rhs in added: res |= rhs',
      ],
      correctOrder: [0, 1, 2, 3, 4, 5],
      hint: 'Init res = set(attrs) -> fixed-point while loop -> find applicable FDs adding new attrs -> stop when empty -> union added.',
    },
    challenge: {
      title: 'DBMS Lab 4: Attribute Closure (X+) & BCNF Violation Detector',
      prompt:
        'Read:\n- Line 1: space-separated attributes of relation `R` (e.g. `A B C D`)\n- Line 2: integer `k`, followed by `k` FD lines formatted `LHS->RHS` (e.g. `AB->C`)\n- Last line: query attribute string `X` (e.g. `AB`)\nCompute & print exactly 3 lines:\n1. `closure=<sorted_letters>` (e.g. `closure=ABCD`)\n2. `superkey=<True/False>` (`closure == set(R)`)\n3. `bcnf_violations=<comma-separated sorted FD strings or NONE>` — every FD `LHS->RHS` that is non-trivial (`not set(RHS) <= set(LHS)`) AND where `closure(LHS) != set(R)`!',
      starterFiles: {
        'main.py': `R = set(input().strip().split())
k = int(input())
fds = []
for _ in range(k):
    raw = input().strip()
    lhs, rhs = raw.split("->")
    fds.append((raw, set(lhs), set(rhs)))
query_x = input().strip()

def compute_closure(start_set):
    # TODO: fixed-point expand start_set using fds
    pass

# TODO: print closure=..., superkey=..., and bcnf_violations=...
`,
      },
      solutionCode: `R = set(input().strip().split())
k = int(input())
fds = []
for _ in range(k):
    raw = input().strip()
    lhs, rhs = raw.split("->")
    fds.append((raw, set(lhs), set(rhs)))
query_x = input().strip()

def compute_closure(start_set):
    res = set(start_set)
    changed = True
    while changed:
        changed = False
        for _, lhs, rhs in fds:
            if lhs.issubset(res) and not rhs.issubset(res):
                res |= rhs
                changed = True
    return res

cl = compute_closure(set(query_x))
print("closure=" + "".join(sorted(cl)))
print(f"superkey={cl == R}")

violations = sorted(
    raw for raw, lhs, rhs in fds
    if not rhs.issubset(lhs) and compute_closure(lhs) != R
)
print("bcnf_violations=" + (",".join(violations) if violations else "NONE"))
`,
      testCases: [
        {
          id: 'tc-48-1',
          tier: 'basic',
          label: 'Transitive FD C->D flagged as BCNF violation; AB is Superkey',
          stdin: 'A B C D\n2\nAB->C\nC->D\nAB\n',
          expectedStdout: 'closure=ABCD\nsuperkey=True\nbcnf_violations=C->D',
        },
        {
          id: 'tc-48-2',
          tier: 'edge',
          label: 'All LHS attributes are Superkeys -> BCNF clean (NONE)',
          stdin: 'A B C\n2\nA->BC\nB->A\nB\n',
          expectedStdout: 'closure=ABC\nsuperkey=True\nbcnf_violations=NONE',
        },
        {
          id: 'tc-48-3',
          tier: 'stress',
          label: 'Trivial FD A->A ignored, partial query X not superkey',
          stdin: 'A B C\n3\nA->A\nAB->C\nC->B\nAC\n',
          expectedStdout: 'closure=ABC\nsuperkey=True\nbcnf_violations=C->B',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot Normalization & Indexing Conceptual Bugs',
      context: 'Select ALL false/buggy statements or code lines below.',
      lines: [
        '# Claim A: Every BCNF schema preserves 100% of original Functional Dependencies.',
        '# Claim B: A Secondary Index on an unsorted column can be Sparse (1 entry/block).',
        '# Claim C: Every Binary Lossless decomposition requires (R1 & R2)+ to cover R1 or R2.',
        '# Claim D: B+ Trees link leaf pages sequentially for fast BETWEEN range queries.',
      ],
      acceptedLines: [0, 1],
      explanation:
        'Line 1 (Claim A) is **FALSE**: BCNF guarantees Lossless Join, NOT always Dependency Preservation (**3NF** guarantees both!). Line 2 (Claim B) is **FALSE**: Sparse indexes ONLY work when the underlying data file is physically sorted on that search key — unsorted Secondary Indexes MUST be Dense!',
      fixSnippet: `# 3NF always preserves all FDs + Lossless Join; Secondary Indexes must ALWAYS be Dense!`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain how Attribute Closure ($X^+$) finds Superkeys, contrast `2NF` vs `3NF` vs `BCNF`, and explain why DBs prefer `B+ Trees` over Hash or B-Tree indexes.',
      rubricKeywords: ['closure', 'superkey', '2nf', '3nf', 'bcnf', 'leaf'],
      sampleChecklist: [
        'Compute X+ iteratively via FDs; X+ == R proves Superkey.',
        '2NF bans partial FDs, 3NF bans non-prime transitive FDs, BCNF requires every determinant to be a Superkey.',
        'B+ Trees put pointers only in linked leaves, maximizing fanout and speeding range scans.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Classic Exam Shortcut: Check Candidate Keys by putting **attributes that NEVER appear on any FD RHS** into EVERY Candidate Key first — they can never be inferred from anything else!',
      ],
      underTheHood: [
        'MySQL InnoDB\'s **Clustered Index** literally stores the full row payload inside the B+ Tree leaf pages of the Primary Key (`PRIMARY KEY` lookups take 1 tree traversal, zero extra heap hops!).',
      ],
    },
  },
  {
    id: 'ch-49',
    chapterNumber: 21,
    trackId: 12,
    language: 'python',
    title: 'Transactions (ACID), Concurrency Control, ARIES Recovery & NoSQL',
    subtitle: 'RAID/Slotted Pages, Conflict Serializability, 2PL/Deadlocks/MVCC, WAL/ARIES & NoSQL Stores',
    mentalModel:
      'Think of **ACID Transactions** as an all-or-nothing bank wire (`Atomicity`), where concurrent tellers lock rows cleanly (**Strict 2PL / Snapshot MVCC**) without crossing edges into a cycle (**Conflict Serializability**), and every edit is written to the **WAL Log BEFORE touching disk pages** so **ARIES** can replay/undo crashes seamlessly!',
    keyTakeaways: [
      'Storage & RAID: **RAID 0** stripes for speed (0 redundancy), **RAID 1** mirrors disks, **RAID 5** distributes single parity across disks, **RAID 6** handles dual-disk failure. Variable-length records live cleanly inside **Slotted Pages** (header slot offsets + end-grown records).',
      '**ACID**: **A**tomicity (all/nothing, Undo/Redo recovery), **C**onsistency (valid invariants), **I**solation (Concurrency Control prevents **Dirty Read**, **Lost Update**, **Non-Repeatable Read**, **Phantom Read**), **D**urability (WAL survives crash).',
      '**Conflict Serializability**: Two ops `O_i, O_j` from different transactions on the same item conflict iff **at least one is a Write (`W`)**. Draw directed edge `Ti -> Tj`; schedule is Conflict-Serializable iff the **Precedence Graph is ACYCLIC**. Prevent schedules with deadlocks via **Strict 2PL**, **Wait-Die / Wound-Wait**, **Timestamp Ordering**, or **Snapshot Isolation / MVCC**.',
      '**ARIES 3-Pass Crash Recovery** runs `(1) Analysis` (rebuilds Transaction Table + Dirty Page Table from last Checkpoint), `(2) Redo` (repeats history from `min(RecLSN)` checking `PageLSN`), and `(3) Undo` (rolls back active crash losers backwards logging **CLRs**). For horizontal web scale, **NoSQL** offers **Key-Value** (`Redis`), **Columnar** (`Cassandra`), **Document** (`MongoDB`), and **Graph** (`Neo4j`).',
    ],
    conceptSteps: [
      {
        title: '1. Storage Hierarchy, RAID 0–6 & Slotted Page Layout',
        analogy:
          'Think of a **Slotted Page** like a two-way bus: Slot metadata headers grow **forward** from the top while variable-length records grow **backward** from the bottom — letting records move internally without breaking external `RID` `(page_id, slot_num)` pointers!',
        explanation:
          'Disk redundancy uses **RAID**: **0** (striping, zero fault tolerance), **1** (100% mirror, fastest read safety), **5** (block striping + distributed parity, tolerates 1 failed drive), **6** (P+Q dual parity, tolerates 2 simultaneous drive failures). Inside 4KB/8KB disk blocks, Buffer Manager tracks Dirty Pages & Pin Counts (`pin_count > 0` blocks eviction!).',
        snippet: `raid = {
    "RAID 0": "Fast striping, 0 fault tolerance",
    "RAID 1": "Mirroring (50% capacity, 1+ disk safe)",
    "RAID 5": "Striped + 1 distributed parity (1 disk fail safe)",
    "RAID 6": "Striped + dual parity (2 simultaneous disk fails safe)",
}
print(raid["RAID 6"])`,
        symbolBreakdown: [
          { symbol: 'Slotted Page', meaning: 'Offsets grow down, variable tuples grow up (stable Row IDs!)' },
          { symbol: 'RAID 1 vs 5 vs 6', meaning: 'Mirror (50%) vs 1-parity (N-1)/N vs 2-parity (N-2)/N' },
          { symbol: 'Buffer Manager', meaning: 'Caches disk pages in RAM frames via pin/dirty flags' },
        ],
        rememberHook: 'RAID 0 = 0 redundancy; RAID 1 = Mirror; RAID 5 = 1 failure; RAID 6 = 2 simultaneous failures!',
      },
      {
        title: '2. ACID, Anomalies & Precedence Graph (Conflict Serializability)',
        analogy:
          'If Transaction `T1` writes `X` before `T2` reads `X` (`T1 -> T2`), AND `T2` writes `Y` before `T1` reads `Y` (`T2 -> T1`), they form an impossible time-loop cycle (`T1 <-> T2`) — NOT Conflict Serializable!',
        explanation:
          'Transaction states flow: `Active -> Partially Committed -> Committed` (or `Failed -> Aborted`). Uncontrolled interleaving causes **Dirty Read** (`W1(X)` before `T1` aborts, read by `T2`), **Lost Update**, **Unrepeatable Read**, and **Phantom Read**. To verify **Conflict Serializability**, scan pairs `(op_i, op_j)` with `i < j`: if `tx_i != tx_j`, same item `X`, and `W` in `{op_i, op_j}`, add edge `tx_i -> tx_j`. **Acyclic Precedence Graph <=> Conflict Serializable!**',
        snippet: `# Conflict Matrix between T_i (earlier) and T_j (later) on SAME item X:
# R_i(X), R_j(X) -> NO conflict (reads commute!)
# R_i(X), W_j(X) -> Conflict (T_i -> T_j)
# W_i(X), R_j(X) -> Conflict (T_i -> T_j)
# W_i(X), W_j(X) -> Conflict (T_i -> T_j)
print("Only Read-Read never conflicts!")`,
        symbolBreakdown: [
          { symbol: 'Dirty Read', meaning: 'Reading uncommitted data written by a transaction that later rolls back' },
          { symbol: 'Precedence Graph', meaning: 'Directed graph of conflicting order edges Ti -> Tj' },
          { symbol: 'Acyclic <=> Serializable', meaning: 'Topological sort exists giving an equivalent serial run order' },
        ],
        rememberHook: 'Two ops on same item by different TX conflict iff **at least one is `W`**; **cycle = NOT Conflict Serializable**!',
      },
      {
        title: '3. Locking (Strict 2PL), Deadlock Prevention & MVCC',
        analogy:
          'Strict **2PL** never drops ANY write lock until `COMMIT` — stopping dirty reads cold! And **Wait-Die** makes young transactions abort (`Die`) rather than block older ones, guaranteeing zero deadlocks!',
        explanation:
          '**Two-Phase Locking (2PL)** separates *Growing* (acquire only) and *Shrinking* (release only) phases; **Strict 2PL** holds all exclusive (`X`) locks until commit (ensuring **Cascadeless** schedules). Deadlocks use **Wait-Die** (older waits, younger dies/restarts), **Wound-Wait** (older preempts/wounds younger, younger waits), or **Wait-For Graph** cycle detection. Modern DBs (PostgreSQL/InnoDB) also pair **MVCC / Snapshot Isolation**: readers read a consistent snapshot timestamp WITHOUT blocking writers!',
        snippet: `# Wait-Die vs Wound-Wait (let T_old have smaller Timestamp, e.g. TS(1) < TS(5)):
#Wait-Die (Non-preemptive):
#   Old requests lock held by Young -> Old WAITS
#   Young requests lock held by Old -> Young DIES (aborts + keeps same TS!)
#Wound-Wait (Preemptive):
#   Old requests lock held by Young -> Young is WOUNDED (aborted!)
print("Both guarantee zero Deadlock cycles via Timestamp ordering!")`,
        symbolBreakdown: [
          { symbol: 'Strict 2PL', meaning: 'Holds Exclusive locks until Commit/Abort -> prevents cascading aborts' },
          { symbol: 'Multiple Granularity', meaning: 'Intention locks (IS, IX, SIX) lock hierarchy top-down cleanly' },
          { symbol: 'MVCC / Snapshot', meaning: 'Writers keep version chains so readers never block writers' },
        ],
        rememberHook: 'Strict 2PL holds X-locks to Commit; **Wait-Die**: Old waits, Young dies; **MVCC**: Readers don\'t block writers!',
      },
      {
        title: '4. WAL, ARIES 3-Pass Recovery & NoSQL Families',
        analogy:
          '**Write-Ahead Logging (WAL)** writes edits into a sequential crash-proof diary **BEFORE** overwriting actual DB pages on disk — so even if power dies mid-update, **ARIES** knows exactly what to **Redo** and what to **Undo**!',
        explanation:
          'In **Steal / No-Force** buffer policy (fast! Dirty pages can flush before commit, and committed pages need not flush immediately), **ARIES** runs 3 phases after crash: (1) **Analysis** scans forward from last **Checkpoint** to rebuild active TXs & Dirty Page Table (`RecLSN`); (2) **Redo** repeats history forward from earliest `RecLSN` unless `PageLSN >= log.LSN`; (3) **Undo** rolls back uncommitted losers backwards logging **CLRs** (Compensation Log Records). Beyond relational DBs, **NoSQL** splits into 4 families: **Key-Value** (Redis, DynamoDB), **Column-Family** (Cassandra, HBase), **Document** (MongoDB), and **Graph** (Neo4j).',
        snippet: `aries_phases = ["1. Analysis (find losers + DPT)", "2. Redo (repeat history via PageLSN)", "3. Undo (rollback losers + log CLRs)"]
nosql_map = {"Key-Value": "Redis", "Column": "Cassandra", "Document": "MongoDB", "Graph": "Neo4j"}
print(aries_phases[0], "| Graph DB:", nosql_map["Graph"])`,
        symbolBreakdown: [
          { symbol: 'WAL (Write-Ahead Log)', meaning: 'Must flush undo/redo log records to disk BEFORE dirty data page writes' },
          { symbol: 'ARIES Analysis/Redo/Undo', meaning: 'Reconstructs state -> replays history idempotently -> rolls back uncommitted' },
          { symbol: '4 NoSQL Models', meaning: 'Key-Value (Redis), Column (Cassandra), Document (MongoDB), Graph (Neo4j)' },
        ],
        rememberHook: 'WAL = Log to disk BEFORE Data page! ARIES = **Analysis -> Redo -> Undo** (exact order!).',
      },
    ],
    memoryHooks: [
      { question: 'Which 4 concurrency anomalies violate weak isolation?', answer: 'Dirty Read, Lost Update, Unrepeatable Read, and Phantom Read.' },
      { question: 'How does **Wound-Wait** prevent Deadlocks cleanly?', answer: 'When an Older transaction needs a lock held by a Younger one, it preempts (**wounds**) the younger transaction instead of waiting.' },
      { question: 'Name the 3 phases of **ARIES Crash Recovery** in order.', answer: 'Analysis -> Redo (repeat history using LSN/PageLSN) -> Undo (rollback active uncommitted transactions with CLRs).' },
    ],
    predictBeforeRun: {
      prompt: 'Schedule `S = W1(X) R2(X) W2(Y) R1(Y)`. Is `S` Conflict Serializable?',
      brokenCode: `# Ops: W1(X)  R2(X)  W2(Y)  R1(Y)
# Edges on X: T1 -> T2
# Edges on Y: T2 -> T1`,
      fixedCode: 'NO — Cycle T1 -> T2 -> T1 makes Conflict Serializability False.',
      options: [
        'Yes — T1 always finishes first',
        'Yes — R and W on Y do not conflict',
        'No — W1(X)->R2(X) adds T1->T2 and W2(Y)->R1(Y) adds T2->T1 (Cycle!)',
        'Only fails if both touch X',
      ],
      correctIndex: 2,
      explanation: '`W1(X)` before `R2(X)` creates `T1->T2`, and `W2(Y)` before `R1(Y)` creates `T2->T1`. A 2-cycle means `S` is **NOT Conflict Serializable**!',
    },
    visualizerSteps: [
      {
        step: 1,
        line: 5,
        caption: 'Conflict Scanner pairs `(W1(X), R2(X))` and `(W2(Y), R1(Y))` because different transactions touch the same item with at least one Write.',
        codeExcerpt: 'if tx_i != tx_j and item_i == item_j and ("W" in (op_i, op_j)): add_edge',
        cells: [
          { id: 'edg', name: 'Directed Edges', type: 'Graph', value: 'T1->T2, T2->T1', address: '0xG100', region: 'heap', note: 'Same item + >=1 W' },
        ],
      },
      {
        step: 2,
        line: 9,
        caption: 'Kahn / DFS Cycle Check finds remaining in-degree > 0 (`T1` & `T2` mutually blocked) -> `SERIALIZABLE=False`.',
        codeExcerpt: 'serializable = (visited_count == len(txs))',
        cells: [
          { id: 'ser', name: 'SERIALIZABLE', type: 'bool', value: 'False (Cycle!)', address: '0xG140', region: 'stack', note: 'Unsafe concurrent schedule' },
        ],
      },
    ],
    parsons: {
      prompt: 'Order the lines to build the Conflict Precedence Graph edges cleanly:',
      lines: [
        'edges = set()',
        'for i in range(len(ops)):',
        '    op1, tx1, item1 = ops[i]',
        '    for j in range(i + 1, len(ops)):',
        '        op2, tx2, item2 = ops[j]',
        '        if tx1 != tx2 and item1 == item2 and ("W" in (op1, op2)): edges.add((tx1, tx2))',
      ],
      correctOrder: [0, 1, 2, 3, 4, 5],
      hint: 'Init empty edge set -> outer loop i -> unpack i -> inner loop j > i -> unpack j -> check different tx, same item, at least one W.',
    },
    challenge: {
      title: 'DBMS Lab 5: Precedence Graph Builder & Conflict Serializability Checker',
      prompt:
        'Read one line of space-separated schedule operations like `W1(X) R2(X) W2(Y) R1(Y)` (each token has format `<R|W><tx_num>(<item>)`, e.g. `R12(BAL)`).\nRules:\n- For every pair `i < j` with `tx_i != tx_j`, `item_i == item_j`, and at least one operation equal to `W`, add directed edge `tx_i -> tx_j`.\n- Collect all participating transactions (`T<tx_num>`) and check whether the directed Precedence Graph is acyclic.\nPrint exactly 2 lines:\n1. Unique sorted edges `T<from>->T<to>` comma-joined (sorted numerically by `(from_num, to_num)`), or `NO_EDGES` if none.\n2. `SERIALIZABLE=<True/False>` (`True` iff acyclic, `False` if any cycle exists).',
      starterFiles: {
        'main.py': `import re

tokens = input().strip().split()
ops = []
for tok in tokens:
    m = re.fullmatch(r"([RW])(\\d+)\\(([^)]+)\\)", tok)
    op, tx, item = m.group(1), int(m.group(2)), m.group(3)
    ops.append((op, tx, item))

# TODO: build unique edges set((tx_i, tx_j)) for conflicts (tx_i != tx_j, same item, >= 1 'W')
# TODO: run Kahn's topological sort or DFS cycle check across all distinct txs
# TODO: print sorted edges (T1->T2,...) or NO_EDGES, then SERIALIZABLE=<True/False>
`,
      },
      solutionCode: `import re
from collections import deque

tokens = input().strip().split()
ops = []
txs = set()
for tok in tokens:
    m = re.fullmatch(r"([RW])(\\d+)\\(([^)]+)\\)", tok)
    op, tx, item = m.group(1), int(m.group(2)), m.group(3)
    ops.append((op, tx, item))
    txs.add(tx)

edges = set()
for i in range(len(ops)):
    op1, tx1, it1 = ops[i]
    for j in range(i + 1, len(ops)):
        op2, tx2, it2 = ops[j]
        if tx1 != tx2 and it1 == it2 and ("W" in (op1, op2)):
            edges.add((tx1, tx2))

sorted_edges = sorted(edges)
print(",".join(f"T{u}->T{v}" for u, v in sorted_edges) if sorted_edges else "NO_EDGES")

adj = {t: [] for t in txs}
indeg = {t: 0 for t in txs}
for u, v in sorted_edges:
    adj[u].append(v)
    indeg[v] += 1

q = deque([t for t in txs if indeg[t] == 0])
visited = 0
while q:
    u = q.popleft()
    visited += 1
    for v in adj[u]:
        indeg[v] -= 1
        if indeg[v] == 0:
            q.append(v)

print(f"SERIALIZABLE={visited == len(txs)}")
`,
      testCases: [
        {
          id: 'tc-49-1',
          tier: 'basic',
          label: 'Cycle T1 <-> T2 fails Conflict Serializability',
          stdin: 'W1(X) R2(X) W2(Y) R1(Y)\n',
          expectedStdout: 'T1->T2,T2->T1\nSERIALIZABLE=False',
        },
        {
          id: 'tc-49-2',
          tier: 'edge',
          label: 'Read-Read operations never conflict -> NO_EDGES + Serializable',
          stdin: 'R1(X) R2(X) R3(X)\n',
          expectedStdout: 'NO_EDGES\nSERIALIZABLE=True',
        },
        {
          id: 'tc-49-3',
          tier: 'stress',
          label: 'Interleaved DAG T1->T2->T3 (acyclic) IS Conflict Serializable',
          stdin: 'R1(A) W2(A) R2(B) W3(B) W1(C) R3(C)\n',
          expectedStdout: 'T1->T2,T1->T3,T2->T3\nSERIALIZABLE=True',
          isHidden: true,
        },
      ],
      localSanitizerCommand: 'python3 main.py',
      bugTag: 'python-logic',
    },
    auditAi: {
      title: 'Spot ACID, Concurrency & ARIES Recovery Bugs',
      context: 'Select ALL false claims below.',
      lines: [
        '# Claim A: Two reads R1(X) and R2(X) create a conflict edge T1 -> T2.',
        '# Claim B: Strict 2PL releases exclusive locks as soon as the final Write finishes, BEFORE COMMIT.',
        '# Claim C: WAL requires flushing log records to disk BEFORE overwriting dirty database pages.',
        '# Claim D: ARIES runs Analysis -> Redo -> Undo in that exact order.',
      ],
      acceptedLines: [0, 1],
      explanation:
        'Line 1 (Claim A) is **FALSE**: Reads commute cleanly (`Read-Read` NEVER conflicts!). Line 2 (Claim B) is **FALSE**: Regular 2PL allows early release, whereas **Strict 2PL** MUST hold exclusive (`X`) locks until **COMMIT/ABORT** so no other TX can read uncommitted dirty writes!',
      fixSnippet: `# Only W-R, R-W, W-W conflict; Strict 2PL holds ALL X-locks until COMMIT/ABORT!`,
      bugTag: 'python-logic',
    },
    feynman: {
      question:
        'Explain how Precedence Graphs decide Conflict Serializability, contrast Strict 2PL vs Snapshot MVCC, and trace ARIES Analysis -> Redo -> Undo after a crash.',
      rubricKeywords: ['precedence', 'cycle', 'strict 2pl', 'mvcc', 'wal', 'aries'],
      sampleChecklist: [
        'Conflicting ops (same item, diff TX, >=1 Write) build edges; acyclic DAG means Conflict Serializable.',
        'Strict 2PL holds exclusive locks until commit; MVCC serves readers snapshot versions without blocking writers.',
        'WAL writes log before dirty page flush; ARIES runs Analysis -> Redo -> Undo using LSNs and CLRs.',
      ],
    },
    drawers: {
      oaPatterns: [
        'Remember: Every **Conflict-Serializable** schedule is **View-Serializable**, NOT vice versa (**Blind Writes** like `W2(X)` can make a schedule View-Serializable even with a precedence cycle)!',
      ],
      underTheHood: [
        'Why does PostgreSQL run **MVCC** `VACUUM`? Because updating/deleting a row marks the old tuple dead rather than overwriting it in place, keeping snapshots fast until `VACUUM` reclaims dead tuple slots!',
      ],
    },
  },
];
