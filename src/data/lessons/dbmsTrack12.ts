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
        subtopics: [
          'Flat-File Drawbacks (Redundancy & Anomalies)',
          'ANSI/SPARC 3-Schema (External, Conceptual, Internal)',
          'Logical vs Physical Data Independence',
          'Query Processor (DDL/DML Compiler & Eval)',
          'Storage Manager (Buffer, File, Auth, Transaction)',
        ],
        analogy:
          'Storing records in scattered CSV files causes duplication and contradictions when someone changes an address in one file but not another — a DBMS acts as one guarded, synchronized vault!',
        explanation:
          'Flat-file systems suffer from data redundancy, isolation, concurrent update anomalies, and partial-write crashes. A **DBMS** separates data from application programs using the **ANSI/SPARC 3-Schema Architecture**. At the top sits the **External Level** (custom role-based Views hiding sensitive columns). In the middle sits the **Conceptual (Logical) Level** (tables, data types, keys, and integrity constraints). At the bottom sits the **Internal (Physical) Level** (heap files, B+ tree pages, and disk blocks). **Physical Data Independence** lets DBAs add indexes or move storage without touching queries (easy to achieve), while **Logical Data Independence** shields user Views when tables split or evolve. Inside the engine, the **Query Processor** parses DDL/DML and optimizes plans, while the **Storage Manager** coordinates the Buffer Pool, File allocation, Authorization, and Transactions.',
        snippet: `layers = [
    "External Level (Views / Role Filters)",
    "Conceptual Level (Tables, Keys, Constraints)",
    "Internal Level (Heap Files, B+ Trees, Disk Pages)",
]
print("Insulates physical tuning:", layers[1])`,
        examples: [
          {
            label: 'Normal: External View Insulating Users from Table Details',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE emp(id INT PRIMARY KEY, name TEXT, salary INT);
INSERT INTO emp VALUES (1, 'Asha', 90000), (2, 'Ben', 80000);
CREATE VIEW public_dir AS SELECT id, name FROM emp;
""")
print(db.execute("SELECT * FROM public_dir").fetchall())`,
            expectedOutput: "[(1, 'Asha'), (2, 'Ben')]",
            whyItWorks: 'The External View `public_dir` exposes only `(id, name)` while keeping `salary` hidden inside the Conceptual table.',
          },
          {
            label: 'Edge/Trap: Physical Data Independence via Index Creation',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users(id INT PRIMARY KEY, email TEXT)")
db.execute("INSERT INTO users VALUES (1, 'a@x.com'), (2, 'b@x.com')")
db.execute("CREATE INDEX idx_email ON users(email)")  # Physical layer change only!
print(db.execute("SELECT id FROM users WHERE email = 'b@x.com'").fetchone())`,
            expectedOutput: '(2,)',
            whyItWorks: 'Adding a physical B-Tree index changes the Internal layer only — existing SQL queries keep running untouched (**Physical Data Independence**).',
          },
          {
            label: 'Real Mini-Scenario: Logical Data Independence During Table Split',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE stu_core(id INT PRIMARY KEY, name TEXT);
CREATE TABLE stu_contact(id INT PRIMARY KEY, city TEXT);
INSERT INTO stu_core VALUES (1, 'Ria');
INSERT INTO stu_contact VALUES (1, 'Pune');
CREATE VIEW student_view AS
  SELECT c.id, c.name, k.city FROM stu_core c JOIN stu_contact k USING(id);
""")
print(db.execute("SELECT * FROM student_view").fetchall())`,
            expectedOutput: "[(1, 'Ria', 'Pune')]",
            whyItWorks: 'Even after splitting `student` into two normalized tables at the Conceptual layer, redefining the External `student_view` keeps client queries unbroken.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Physical Independence', meaning: 'Change indexes/disk layout without rewriting table schemas or queries' },
          { symbol: 'Logical Independence', meaning: 'Add/split tables without breaking External Views' },
          { symbol: 'Storage Manager', meaning: 'Coordinates Buffer Pool, File allocation, Auth & Transactions' },
        ],
        rememberHook: 'External (Views) -> Conceptual (Logical Tables) -> Internal (Physical Disk Blocks); Physical Independence is easiest!',
        checkQuestion: 'How do Logical Data Independence and Physical Data Independence differ across the 3 ANSI/SPARC layers? Ready for Topic 2?',
      },
      {
        title: '2. ER Modeling & Extended ER (Cardinalities, Weak Entities, ISA)',
        subtopics: [
          'Simple, Composite, Multivalued & Derived Attributes',
          'Relationship Cardinality (1:1, 1:M, M:M)',
          'Partial vs Total Participation',
          'Weak Entities & Identifying Owners',
          'EER ISA Specialization/Generalization & Aggregation',
        ],
        analogy:
          'A **Weak Entity** (like `OrderItem` or `Dependent`) has no standalone ID badge — it borrows identity from its **Identifying Owner** via a double-diamond identifying relationship!',
        explanation:
          'Entity-Relationship (ER) modeling maps real-world domains before creating SQL tables. Attributes can be Simple or Composite (`Name` split into `First` and `Last`), Single-valued or Multivalued (`{Phone}`, double oval), and Stored or Derived (`Age` computed from `DOB`, dashed oval). Relationships express **Cardinality** (`1:1`, `1:M`, `M:1`, `M:M`) and **Participation** (single line = Partial, double line = Total, meaning every `Employee` must belong to a `Department`). **Extended ER (EER)** adds `ISA` hierarchies — top-down **Specialization** (`Employee -> Engineer, Manager`, disjoint vs overlapping, total vs partial) and bottom-up **Generalization** — plus **Aggregation** to treat a relationship set itself as a higher-level entity.',
        snippet: `# ER-to-Relational Mapping Golden Rules:
# Regular Entity      -> Table with its PK
# Weak Entity         -> Table with Owner PK + Partial Key as composite PK
# 1:M Relationship    -> Put "1"-side PK as Foreign Key inside the "Many"-side table!
# M:M Relationship    -> Create a brand-new Junction Table(PK_A, PK_B)
print("1:M rule -> Foreign key goes on the MANY side!")`,
        examples: [
          {
            label: 'Normal: Mapping a 1:M Relationship (Dept to Employee)',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE dept(did INT PRIMARY KEY, dname TEXT);
CREATE TABLE emp(eid INT PRIMARY KEY, ename TEXT, did INT REFERENCES dept(did));
INSERT INTO dept VALUES (10, 'Data');
INSERT INTO emp VALUES (1, 'Asha', 10), (2, 'Dev', 10);
""")
print(db.execute("SELECT ename FROM emp WHERE did = 10").fetchall())`,
            expectedOutput: "[('Asha',), ('Dev',)]",
            whyItWorks: 'In `1:M` (`dept : emp`), placing `did` on the Many (`emp`) table avoids multivalued cells in `dept`.',
          },
          {
            label: 'Edge/Trap: Weak Entity Composite Primary Key',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE orders(oid INT PRIMARY KEY);
CREATE TABLE order_item(
  oid INT REFERENCES orders(oid),
  line_no INT,
  sku TEXT,
  PRIMARY KEY (oid, line_no)
);
INSERT INTO orders VALUES (100), (101);
INSERT INTO order_item VALUES (100, 1, 'Pen'), (101, 1, 'Book');
""")
print(db.execute("SELECT oid, line_no, sku FROM order_item").fetchall())`,
            expectedOutput: "[(100, 1, 'Pen'), (101, 1, 'Book')]",
            whyItWorks: 'Partial key `line_no = 1` repeats across orders, so a Weak Entity MUST combine owner PK `oid` + partial key `line_no` as `(oid, line_no)`.',
          },
          {
            label: 'Real Mini-Scenario: M:M Junction Table (Students <-> Courses)',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE student(sid INT PRIMARY KEY, name TEXT);
CREATE TABLE course(cid TEXT PRIMARY KEY);
CREATE TABLE enroll(sid INT, cid TEXT, PRIMARY KEY(sid, cid));
INSERT INTO student VALUES (1, 'Kiran');
INSERT INTO course VALUES ('DB'), ('ML');
INSERT INTO enroll VALUES (1, 'DB'), (1, 'ML');
""")
print(db.execute("SELECT s.name, e.cid FROM student s JOIN enroll e USING(sid)").fetchall())`,
            expectedOutput: "[('Kiran', 'DB'), ('Kiran', 'ML')]",
            whyItWorks: 'Because one student takes many courses and one course has many students (`M:M`), a dedicated `enroll(sid, cid)` junction table is mandatory.',
          },
        ],
        symbolBreakdown: [
          { symbol: '1:M Mapping', meaning: 'Add PK of 1-side as Foreign Key in Many-side table' },
          { symbol: 'M:M Mapping', meaning: 'Cannot embed cleanly -> create dedicated junction table' },
          { symbol: 'Weak Entity', meaning: 'Total participation + partial key + owner PK = composite PK' },
          { symbol: 'ISA Hierarchy', meaning: 'EER specialization/generalization with attribute inheritance' },
        ],
        rememberHook: 'In `1:M`, the Foreign Key ALWAYS moves to the **Many (`M`)** side; `M:M` ALWAYS spawns a **junction table**!',
        checkQuestion: 'Why does a Weak Entity need its Owner PK in its Primary Key, and how do `1:M` vs `M:M` map to SQL tables? Ready for Topic 3?',
      },
      {
        title: '3. Keys Hierarchy & Integrity Constraints',
        subtopics: [
          'Superkey vs Candidate Key (Minimality)',
          'Primary Key & Alternate Keys',
          'Domain & Key Uniqueness Constraints',
          'Entity Integrity (PK != NULL)',
          'Referential Integrity & SQLite PRAGMA',
        ],
        analogy:
          'Every `(ID, Email)` pair is a **Superkey** (too bulky); minimal `{ID}` and `{Email}` alone are **Candidate Keys**; pick `{ID}` as **Primary Key** and `{Email}` becomes an **Alternate Key**.',
        explanation:
          'A **Superkey** is any column set that uniquely identifies every row (including extra redundant columns). A **Candidate Key** is a minimal Superkey — removing any single column destroys uniqueness. The DBA picks one Candidate Key as the **Primary Key (PK)**, and the remaining Candidate Keys become **Alternate Keys**. Four constraints protect relational integrity: **Domain Constraints** enforce valid data types and ranges, **Entity Integrity** forbids `NULL` in any Primary Key column, **Key Uniqueness** rejects duplicate PK/`UNIQUE` keys, and **Referential Integrity** ensures every non-null **Foreign Key** matches an existing parent Primary Key.',
        snippet: `import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("PRAGMA foreign_keys = ON")  # CRITICAL in SQLite!
conn.execute("CREATE TABLE dept(id INT PRIMARY KEY, name TEXT)")
conn.execute("CREATE TABLE emp(id INT PRIMARY KEY, dept_id INT REFERENCES dept(id))")
conn.execute("INSERT INTO dept VALUES (1, 'CSE')")
conn.execute("INSERT INTO emp VALUES (101, 1)")
print(conn.execute("SELECT name FROM dept").fetchall())`,
        examples: [
          {
            label: 'Normal: Enforcing Entity, Domain & Key Constraints',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE user(id INT PRIMARY KEY, email TEXT UNIQUE, age INT CHECK(age >= 0))")
db.execute("INSERT INTO user VALUES (1, 'a@b.com', 21)")
print(db.execute("SELECT * FROM user").fetchall())`,
            expectedOutput: "[(1, 'a@b.com', 21)]",
            whyItWorks: '`PRIMARY KEY` enforces Entity Integrity + uniqueness, `UNIQUE` preserves Alternate Key `email`, and `CHECK` enforces the domain constraint.',
          },
          {
            label: 'Edge/Trap: SQLite Ignores Foreign Keys Until PRAGMA foreign_keys = ON',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE dept(id INT PRIMARY KEY)")
db.execute("CREATE TABLE emp(id INT PRIMARY KEY, did INT REFERENCES dept(id))")
db.execute("INSERT INTO emp VALUES (1, 999)")  # Allowed silently before PRAGMA!
db.execute("PRAGMA foreign_keys = ON")
try:
    db.execute("INSERT INTO emp VALUES (2, 999)")
except sqlite3.IntegrityError as err:
    print("Blocked after PRAGMA:", err)`,
            expectedOutput: 'Blocked after PRAGMA: FOREIGN KEY constraint failed',
            whyItWorks: 'SQLite disables foreign key checks by default for backwards compatibility; `PRAGMA foreign_keys = ON` activates Referential Integrity enforcement.',
          },
          {
            label: 'Real Mini-Scenario: Distinguishing Superkey vs Minimal Candidate Key',
            code: `rows = [
    {"id": 1, "email": "a@x.com", "dept": "AI"},
    {"id": 2, "email": "b@x.com", "dept": "AI"},
]
def is_superkey(cols):
    seen = {tuple(r[c] for c in cols) for r in rows}
    return len(seen) == len(rows)

print("id+dept superkey?", is_superkey(["id", "dept"]))
print("dept alone superkey?", is_superkey(["dept"]))
print("id minimal?", is_superkey(["id"]) and not is_superkey([]))`,
            expectedOutput: 'id+dept superkey? True\ndept alone superkey? False\nid minimal? True',
            whyItWorks: '`{id, dept}` uniquely identifies rows (Superkey), but dropping `dept` leaves `{id}` still unique — proving `{id, dept}` is NOT minimal (not a Candidate Key).',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Superkey vs Candidate Key', meaning: 'Candidate Key is a MINIMAL Superkey (no removable column)' },
          { symbol: 'Entity Integrity', meaning: 'Primary Key attributes cannot contain NULL' },
          { symbol: 'Referential Integrity', meaning: 'Foreign Key must match an existing parent PK (or be NULL)' },
        ],
        rememberHook: 'Every Candidate Key is a Superkey, NOT vice versa! And SQLite ignores FKs until `PRAGMA foreign_keys = ON`!',
        checkQuestion: 'Why is `{id, dept}` a Superkey yet NOT a Candidate Key, and what does `PRAGMA foreign_keys = ON` change in SQLite? Ready for Topic 4?',
      },
      {
        title: '4. Cascading Referential Actions (ON DELETE CASCADE / SET NULL)',
        subtopics: [
          'ON DELETE RESTRICT / NO ACTION',
          'ON DELETE CASCADE Auto-Cleanup',
          'ON DELETE SET NULL Orphan Safe-Keep',
          'ON UPDATE CASCADE Propagation',
        ],
        analogy:
          'If a parent `Department` closes, should the DB **block** deletion (`RESTRICT`), **auto-delete** child records (`CASCADE`), or **clear** their FK (`SET NULL`)?',
        explanation:
          'When a child table declares `FOREIGN KEY (dept_id) REFERENCES dept(id)`, deleting or updating a referenced parent row needs an explicit rule. By default (`ON DELETE RESTRICT` or `NO ACTION`), the DBMS raises an `IntegrityError` if any child row points to that parent. Using **`ON DELETE CASCADE`** automatically deletes all referencing child rows whenever the parent row is deleted. Using **`ON DELETE SET NULL`** preserves the child records while setting their foreign key column to `NULL` (great when keeping historical orders after a user account is removed).',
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
        examples: [
          {
            label: 'Normal: ON DELETE CASCADE Cleans Child Rows',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE post(id INTEGER PRIMARY KEY);
CREATE TABLE comment(id INTEGER PRIMARY KEY, pid INTEGER REFERENCES post(id) ON DELETE CASCADE);
INSERT INTO post VALUES (1);
INSERT INTO comment VALUES (10, 1), (11, 1);
DELETE FROM post WHERE id = 1;
""")
print("Comments left:", db.execute("SELECT COUNT(*) FROM comment").fetchone()[0])`,
            expectedOutput: 'Comments left: 0',
            whyItWorks: 'Deleting `post(1)` cascades cleanly through the foreign key constraint and removes comments `10` and `11`.',
          },
          {
            label: 'Edge/Trap: Default RESTRICT Blocks Parent Deletion',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE dept(id INTEGER PRIMARY KEY);
CREATE TABLE emp(id INTEGER PRIMARY KEY, did INTEGER REFERENCES dept(id) ON DELETE RESTRICT);
INSERT INTO dept VALUES (5);
INSERT INTO emp VALUES (1, 5);
""")
try:
    db.execute("DELETE FROM dept WHERE id = 5")
except sqlite3.IntegrityError:
    print("Blocked: child emp still references dept 5")`,
            expectedOutput: 'Blocked: child emp still references dept 5',
            whyItWorks: '`RESTRICT` refuses to delete the parent row while any referencing child row still exists.',
          },
          {
            label: 'Real Mini-Scenario: Preserving Audit Invoices via ON DELETE SET NULL',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE rep(id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE invoice(id INTEGER PRIMARY KEY, rep_id INTEGER REFERENCES rep(id) ON DELETE SET NULL, amt INT);
INSERT INTO rep VALUES (7, 'Sam');
INSERT INTO invoice VALUES (501, 7, 1200);
DELETE FROM rep WHERE id = 7;
""")
print("Invoice retained:", db.execute("SELECT * FROM invoice").fetchall())`,
            expectedOutput: '[(501, None, 1200)]',
            whyItWorks: '`ON DELETE SET NULL` removes the rep without destroying financial audit history, clearing `rep_id` to `NULL` (`None`).',
          },
        ],
        symbolBreakdown: [
          { symbol: 'PRAGMA foreign_keys = ON', meaning: 'Activates real FK & cascade enforcement in SQLite' },
          { symbol: 'ON DELETE CASCADE', meaning: 'Deleting parent automatically deletes referencing child rows' },
          { symbol: 'ON DELETE SET NULL', meaning: 'Unlinks child FK cleanly without deleting child row' },
          { symbol: 'ON DELETE RESTRICT', meaning: 'Rejects parent deletion if any child row still references it' },
        ],
        rememberHook: 'In SQLite/Pyodide, ALWAYS run `PRAGMA foreign_keys = ON` first; choose `CASCADE` (delete children) vs `SET NULL` (keep children)!',
        checkQuestion: 'When would you choose `ON DELETE SET NULL` over `ON DELETE CASCADE` in a real database schema? Ready for Memory Trace & Lab 45?',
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
        subtopics: [
          'Selection σ (Horizontal Row Filter)',
          'Projection π (Vertical Column Slice + Auto-Dedupe)',
          'Rename ρ & Cartesian Product R × S',
          'Set Union ∪, Intersection ∩ & Difference −',
          'Union Compatibility Rule',
        ],
        analogy:
          '`σ` is a horizontal row-scissors (`WHERE`); `π` is a vertical column-scissors (`SELECT DISTINCT`); `R × S` pairs EVERY row of `R` with EVERY row of `S`!',
        explanation:
          'Relational Algebra is a procedural set-based language underlying SQL query plans. Unary operators take one table: **Selection `σ_cond(R)`** keeps rows matching a predicate (`WHERE`), **Projection `π_cols(R)`** keeps only named columns (and because pure Relational Algebra works on mathematical Sets, `π` automatically removes duplicate rows just like `SELECT DISTINCT`!), and **Rename `ρ_x(R)`** aliases relations or columns. Binary operators combine two relations: **Cartesian Product `R × S`** pairs every row of `R` with every row of `S` (`|R| * |S|` rows), while **Union `∪`**, **Intersection `∩`**, and **Set Difference `−`** require **Union Compatibility** (same number of columns and compatible column domains).',
        snippet: `# SQL equivalents of Relational Algebra core ops:
# sigma_{age > 20}(Students)    -> SELECT * FROM Students WHERE age > 20;
# pi_{dept}(Students)           -> SELECT DISTINCT dept FROM Students;
# R - S (Set Difference)        -> SELECT id FROM R EXCEPT SELECT id FROM S;
r = {("A",), ("B",)}
s = {("B",)}
print("R - S =", r - s, "R x S size =", len(r) * len(s))`,
        examples: [
          {
            label: 'Normal: Selection (σ) & Deduplicated Projection (π) in SQL',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE stu(id INT, dept TEXT, gpa REAL);
INSERT INTO stu VALUES (1,'AI',9.1), (2,'AI',8.2), (3,'SE',7.5);
""")
# pi_dept(sigma_{gpa > 8.0}(stu))
rows = db.execute("SELECT DISTINCT dept FROM stu WHERE gpa > 8.0").fetchall()
print(rows)`,
            expectedOutput: "[('AI',)]",
            whyItWorks: '`WHERE gpa > 8.0` performs Selection `σ`, and `SELECT DISTINCT dept` performs Set Projection `π` collapsing two `AI` rows into one.',
          },
          {
            label: 'Edge/Trap: Cartesian Product Size Explosion & Union Compatibility',
            code: `R = [(1, "A"), (2, "B"), (3, "C")]
S = [("X",), ("Y",)]
prod = [(r, s) for r in R for s in S]
print("Product rows:", len(prod), "| Union-compatible?", len(R[0]) == len(S[0]))`,
            expectedOutput: 'Product rows: 6 | Union-compatible? False',
            whyItWorks: '`R × S` produces `3 * 2 = 6` tuples regardless of schema, whereas `R ∪ S` or `R − S` requires equal arity (`2 != 1` fails Union Compatibility).',
          },
          {
            label: 'Real Mini-Scenario: Set Difference (R − S) for Unenrolled Students',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE all_stu(id INT); CREATE TABLE paid(id INT);
INSERT INTO all_stu VALUES (1),(2),(3);
INSERT INTO paid VALUES (1),(3);
""")
unpaid = db.execute("SELECT id FROM all_stu EXCEPT SELECT id FROM paid").fetchall()
print("Unpaid IDs:", unpaid)`,
            expectedOutput: '[(2,)]',
            whyItWorks: 'SQL `EXCEPT` directly implements Relational Algebra Set Difference `all_stu − paid`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'σ_cond(R)', meaning: 'Selection: filters rows matching condition (SQL WHERE)' },
          { symbol: 'π_cols(R)', meaning: 'Projection: keeps columns & removes duplicate tuples (SELECT DISTINCT)' },
          { symbol: 'R ∪ S / R − S', meaning: 'Set Union & Set Difference (must share same arity & compatible domains)' },
          { symbol: 'R × S', meaning: 'Cartesian Product yielding |R| * |S| paired tuples' },
        ],
        rememberHook: '`σ` = Rows (horizontal); `π` = Columns (vertical, auto-DISTINCT in pure RA); `∪`/`−` need Union Compatibility!',
        checkQuestion: 'Why does pure Relational Algebra Projection `π` eliminate duplicates unlike plain `SELECT col`, and what does Union Compatibility require? Ready for Topic 2?',
      },
      {
        title: '2. Joins: Theta Join, Natural Join & Left/Right/Full Outer Joins',
        subtopics: [
          'Theta Join (R ⋈_θ S) & Equijoin',
          'Natural Join (R ⋈ S) Shared-Name Rule',
          'Natural Join Degrading to R × S Trap',
          'Left, Right & Full Outer Joins (NULL Padding)',
        ],
        analogy:
          'Inner/Natural Joins drop orphan rows with no match; **Left Outer Join** keeps every row from the left table and fills unmatched right columns with `NULL`!',
        explanation:
          'A **Theta Join `R ⋈_θ S`** is simply `σ_θ(R × S)` — a Cartesian product filtered by a join condition `θ`. When `θ` equates columns with identical names across `R` and `S` and deduplicates those shared columns, it is a **Natural Join `R ⋈ S`**. Watch out for a classic exam trap: if `R` and `S` share NO column names, Natural Join matches on zero conditions and silently degrades into a full Cartesian Product `R × S`! When you must preserve unmatched rows instead of dropping them, use **Outer Joins** (`⟕` Left, `⟖` Right, `⟗` Full), which pad missing columns on the non-matching side with `NULL`.',
        snippet: `import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE stu(id INT, name TEXT);
CREATE TABLE grade(id INT, marks INT);
INSERT INTO stu VALUES (1,'Asha'), (2,'Ben');
INSERT INTO grade VALUES (1, 95);
""")
print(db.execute("SELECT stu.name, grade.marks FROM stu LEFT JOIN grade USING(id)").fetchall())`,
        examples: [
          {
            label: 'Normal: Natural Join vs Left Outer Join',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE stu(id INT, name TEXT);
CREATE TABLE grade(id INT, marks INT);
INSERT INTO stu VALUES (1,'Asha'), (2,'Ben');
INSERT INTO grade VALUES (1, 95);
""")
inner_res = db.execute("SELECT name, marks FROM stu NATURAL JOIN grade").fetchall()
left_res = db.execute("SELECT name, marks FROM stu LEFT JOIN grade USING(id)").fetchall()
print("Natural:", inner_res, "| Left:", left_res)`,
            expectedOutput: "Natural: [('Asha', 95)] | Left: [('Asha', 95), ('Ben', None)]",
            whyItWorks: 'Natural Join drops `Ben` because he has no grade row, whereas `LEFT JOIN` keeps `Ben` with `marks = None` (`NULL`).',
          },
          {
            label: 'Edge/Trap: Natural Join with Zero Shared Column Names Becomes R × S',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE a(x INT); CREATE TABLE b(y INT);
INSERT INTO a VALUES (1), (2);
INSERT INTO b VALUES (10), (20), (30);
""")
rows = db.execute("SELECT * FROM a NATURAL JOIN b").fetchall()
print("Row count:", len(rows), "| Sample:", rows[:2])`,
            expectedOutput: 'Row count: 6 | Sample: [(1, 10), (1, 20)]',
            whyItWorks: 'Because `a(x)` and `b(y)` share no column names, `NATURAL JOIN` returns all `2 * 3 = 6` Cartesian pairs.',
          },
          {
            label: 'Real Mini-Scenario: Finding Customers With Zero Orders via LEFT JOIN',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE cust(cid INT, name TEXT);
CREATE TABLE ord(oid INT, cid INT);
INSERT INTO cust VALUES (1,'Maya'), (2,'Leo');
INSERT INTO ord VALUES (100, 1);
""")
idle = db.execute("""
SELECT c.name FROM cust c LEFT JOIN ord o ON c.cid = o.cid
WHERE o.oid IS NULL
""").fetchall()
print("No-order customers:", idle)`,
            expectedOutput: "[('Leo',)]",
            whyItWorks: 'A `LEFT JOIN` followed by `WHERE o.oid IS NULL` isolates left-table rows that had zero matches on the right.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'R ⋈ S (Natural Join)', meaning: 'Matches on all shared column names automatically and dedupes them' },
          { symbol: 'LEFT JOIN', meaning: 'Keeps ALL left rows; puts NULL on missing right matches' },
          { symbol: '⋈_θ (Theta Join)', meaning: 'Cartesian product filtered by arbitrary condition θ' },
        ],
        rememberHook: 'No shared column names -> Natural Join silently becomes `R × S` (`|R| * |S|` rows)! Use `LEFT JOIN` to keep unmatched rows.',
        checkQuestion: 'What happens when two tables have no matching column names in a Natural Join, and how does `LEFT JOIN ... WHERE right.id IS NULL` find orphans? Ready for Topic 3?',
      },
      {
        title: '3. Relational Division (÷) & Double NOT EXISTS in SQL',
        subtopics: [
          'Universal Quantification ("For ALL" / ÷)',
          'R(X, Y) ÷ S(Y) Semantics',
          'Double NOT EXISTS Translation in SQL',
          'GROUP BY + HAVING COUNT(DISTINCT) Alternative',
          'Empty Divisor Edge Case',
        ],
        analogy:
          '"Students who took **ALL** required courses" = "Students for whom **there does NOT exist** any required course they **did NOT** take!"',
        explanation:
          'Relational Division `R(X, Y) ÷ S(Y)` finds every `X` associated in `R` with **EVERY** `Y` present in `S` (for example, students enrolled in ALL required courses). Because SQL has no built-in `DIVIDE` operator, write `R ÷ S` cleanly using **double `NOT EXISTS`**: select each candidate `e1.student` such that there does NOT exist a required course `r` for which there does NOT exist an enrollment `(e1.student, r.course)`. Alternatively, when `enroll` has valid foreign keys into `req`, you can filter `WHERE course IN (SELECT course FROM req)`, group by `student`, and check `HAVING COUNT(DISTINCT course) = (SELECT COUNT(*) FROM req)`. Watch the edge case: if `req` is empty, double `NOT EXISTS` returns every student!',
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
        examples: [
          {
            label: 'Normal: Relational Division via Double NOT EXISTS in SQLite',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE req(course TEXT);
CREATE TABLE enroll(student TEXT, course TEXT);
INSERT INTO req VALUES ('DB'), ('OS');
INSERT INTO enroll VALUES ('Asha','DB'),('Asha','OS'),('Ben','DB');
""")
res = db.execute("""
SELECT DISTINCT e1.student FROM enroll e1
WHERE NOT EXISTS (
  SELECT 1 FROM req r WHERE NOT EXISTS (
    SELECT 1 FROM enroll e2 WHERE e2.student = e1.student AND e2.course = r.course
  )
)""").fetchall()
print("Took ALL required:", res)`,
            expectedOutput: "[('Asha',)]",
            whyItWorks: '`Asha` has enrollments for both `DB` and `OS`, whereas `Ben` is missing `OS` so the outer `NOT EXISTS` rejects `Ben`.',
          },
          {
            label: 'Edge/Trap: Extra Non-Required Courses Break Naive COUNT(*)',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE req(c TEXT); CREATE TABLE enr(s TEXT, c TEXT);
INSERT INTO req VALUES ('DB'), ('OS');
INSERT INTO enr VALUES ('Ben','DB'), ('Ben','AI'), ('Ben','DB'); -- 3 rows, missing OS!
""")
safe = db.execute("""
SELECT s FROM enr WHERE c IN (SELECT c FROM req)
GROUP BY s HAVING COUNT(DISTINCT c) = (SELECT COUNT(*) FROM req)
""").fetchall()
print("Safe COUNT(DISTINCT) result:", safe)`,
            expectedOutput: 'Safe COUNT(DISTINCT) result: []',
            whyItWorks: '`Ben` had 3 rows (`DB`, `AI`, duplicate `DB`) yet missed `OS`; filtering `c IN (SELECT c FROM req)` and counting `DISTINCT c` prevents false positives.',
          },
          {
            label: 'Real Mini-Scenario: Suppliers Providing Every Critical Part',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE crit(part TEXT); CREATE TABLE sup(sid INT, part TEXT);
INSERT INTO crit VALUES ('CPU'),('RAM');
INSERT INTO sup VALUES (1,'CPU'),(1,'RAM'),(1,'SSD'),(2,'CPU');
""")
winners = db.execute("""
SELECT DISTINCT s1.sid FROM sup s1
WHERE NOT EXISTS (
  SELECT 1 FROM crit c WHERE NOT EXISTS (
    SELECT 1 FROM sup s2 WHERE s2.sid = s1.sid AND s2.part = c.part
  )
)""").fetchall()
print("Qualified suppliers:", winners)`,
            expectedOutput: 'Qualified suppliers: [(1,)]',
            whyItWorks: 'Supplier `1` supplies `CPU`, `RAM`, plus extra `SSD`; double `NOT EXISTS` verifies coverage of every required item in `crit`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'R(X, Y) ÷ S(Y)', meaning: 'Returns X values paired with EVERY Y value present in S' },
          { symbol: 'Double NOT EXISTS', meaning: 'Standard relational calculus "for all (∀)" SQL pattern' },
          { symbol: 'COUNT(DISTINCT c)', meaning: 'Alternative Division check after filtering c IN req' },
        ],
        rememberHook: '`"For ALL"` in Relational Calculus/SQL = double negation (`NOT EXISTS ... NOT EXISTS`) or filtered `COUNT(DISTINCT)`!',
        checkQuestion: 'Why can a naive `HAVING COUNT(*) = (SELECT COUNT(*) FROM req)` fail on duplicate or extra rows, and how does double `NOT EXISTS` solve Division? Ready for Topic 4?',
      },
      {
        title: '4. Tuple (TRC) & Domain Relational Calculus (DRC) + Safe Queries',
        subtopics: [
          'Procedural RA vs Declarative Calculus',
          'Tuple Relational Calculus {t | P(t)}',
          'Domain Relational Calculus {<x, y> | P}',
          'Quantifiers ∃ (EXISTS) & ∀ (FOR ALL)',
          'Safe Expressions & Codd Equivalence Theorem',
        ],
        analogy:
          'Relational Algebra tells the engine *steps to execute* (procedural); **Relational Calculus** writes mathematical set notation describing the desired *properties* (declarative)!',
        explanation:
          'In **Tuple Relational Calculus (TRC)**, variables represent entire tuples (rows), written `{t | t ∈ Student ∧ t.gpa > 8.5}`, using `∃` (there exists) and `∀` (for all). In **Domain Relational Calculus (DRC)**, variables range over single attribute values instead of whole rows, written `{<n> | ∃id, g (<id, n, g> ∈ Student ∧ g > 8.5)}`. An **unsafe expression** such as `{t | ¬(t ∈ Student)}` asks for every possible tuple NOT in the database — an infinite result! To prevent infinite answers, restrict formulas to **Safe Expressions** where every output value comes strictly from the database domain. By **Codd\'s Theorem**, Relational Algebra, Safe TRC, and Safe DRC all have identical expressive power.',
        snippet: `# Equivalence across RA, TRC, and SQL:
# RA : pi_{name}(sigma_{gpa > 8.5}(Student))
# TRC: {t.name | Student(t) AND t.gpa > 8.5}
# SQL: SELECT name FROM Student WHERE gpa > 8.5;
print("RA, Safe TRC, and Safe DRC have IDENTICAL expressive power (Codd Theorem)!")`,
        examples: [
          {
            label: 'Normal: Translating TRC / DRC Predicates to Python Comprehensions',
            code: `students = [(1, "Asha", 9.1), (2, "Ben", 7.8), (3, "Ria", 8.9)]
# DRC: {<name> | exists id, gpa (<id, name, gpa> in students and gpa > 8.5)}
drc_out = [name for (_id, name, gpa) in students if gpa > 8.5]
print("DRC result:", drc_out)`,
            expectedOutput: "DRC result: ['Asha', 'Ria']",
            whyItWorks: 'Unpacking `(_id, name, gpa)` mirrors DRC domain variables bound strictly to tuples inside `students` (safe expression).',
          },
          {
            label: 'Edge/Trap: Unsafe Negation vs Bounded Safe Negation',
            code: `all_ids = {1, 2, 3}
banned = {2}
# UNSAFE: {x | x not in banned} -> infinite universe of integers!
# SAFE  : {x | x in all_ids and x not in banned}
safe_res = sorted(x for x in all_ids if x not in banned)
print("Bounded safe negation:", safe_res)`,
            expectedOutput: 'Bounded safe negation: [1, 3]',
            whyItWorks: 'Binding `x` with a positive domain predicate (`x in all_ids`) keeps the result finite, turning an unsafe formula into a safe query.',
          },
          {
            label: 'Real Mini-Scenario: Existential Quantifier (∃) Across Two Tables',
            code: `depts = [{"did": 10, "loc": "BLR"}, {"did": 20, "loc": "DEL"}]
emps = [{"name": "Asha", "did": 10}, {"name": "Dev", "did": 20}]
# TRC: {e.name | e in emps and exists d in depts (d.did == e.did and d.loc == "BLR")}
blr_emps = [e["name"] for e in emps if any(d["did"] == e["did"] and d["loc"] == "BLR" for d in depts)]
print("BLR staff:", blr_emps)`,
            expectedOutput: "BLR staff: ['Asha']",
            whyItWorks: '`any(...)` directly evaluates the existential quantifier `∃ d ∈ depts` matching the join condition.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'TRC {t | P(t)}', meaning: 'Tuple Relational Calculus — variables bind to full rows' },
          { symbol: 'DRC {<x,y> | P}', meaning: 'Domain Relational Calculus — variables bind to individual column domains' },
          { symbol: 'Unsafe Query', meaning: 'E.g. NOT(R(t)) — produces infinite outside values (forbidden!)' },
          { symbol: 'Codd Theorem', meaning: 'RA, Safe TRC, and Safe DRC are equally expressive' },
        ],
        rememberHook: 'Codd\'s Theorem: Relational Algebra == Safe TRC == Safe DRC in expressive power; always bound negations for Safety!',
        checkQuestion: 'What makes `{t | ¬(t ∈ Student)}` unsafe, and how do TRC and DRC differ in what their variables represent? Ready for Memory Trace & Lab 46?',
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
        subtopics: [
          'SQL Clause Execution Order (FROM -> LIMIT)',
          'WHERE (Row Filter) vs HAVING (Group Filter)',
          'SELECT Alias Visibility Trap',
          'COUNT(*) vs COUNT(col) vs COUNT(DISTINCT)',
          'NULL Skipping in SUM / AVG / MIN / MAX',
        ],
        analogy:
          'You cannot filter `WHERE SUM(amt) > 500` because `WHERE` runs **BEFORE** `GROUP BY` even forms buckets — `HAVING` runs **AFTER**!',
        explanation:
          'Although SQL starts with `SELECT`, the engine actually evaluates clauses in this order: `FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT`. That execution order explains two classic bugs: `SELECT` column aliases cannot be referenced inside `WHERE` (because `SELECT` hasn\'t run yet!), and aggregate filters like `SUM(amt) > 500` belong in `HAVING` rather than `WHERE`. Also watch `NULL` behavior carefully: `COUNT(*)` counts every row including `NULL`s, whereas `COUNT(col)`, `SUM(col)`, `AVG(col)`, `MIN(col)`, and `MAX(col)` completely skip `NULL` rows — so `AVG(bonus)` divides by `COUNT(bonus)`, NOT total rows!',
        snippet: `import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE emp(dept TEXT, bonus INT);
INSERT INTO emp VALUES ('AI', 100), ('AI', NULL), ('SE', 200);
""")
print(db.execute("SELECT COUNT(*), COUNT(bonus), AVG(bonus) FROM emp").fetchone())
# (3, 2, 150.0) -- AVG ignores NULL!`,
        examples: [
          {
            label: 'Normal: WHERE Pre-Filter + GROUP BY + HAVING Post-Filter',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE sale(dept TEXT, amt INT);
INSERT INTO sale VALUES ('AI', 100), ('AI', 300), ('SE', 50), ('SE', 80);
""")
q = "SELECT dept, SUM(amt) FROM sale WHERE amt >= 60 GROUP BY dept HAVING SUM(amt) >= 200"
print(db.execute(q).fetchall())`,
            expectedOutput: "[('AI', 400)]",
            whyItWorks: '`WHERE amt >= 60` drops the `50` row first, `GROUP BY dept` sums the remaining rows (`AI: 400`, `SE: 80`), and `HAVING` keeps only `AI`.',
          },
          {
            label: 'Edge/Trap: COUNT(*) vs COUNT(col) vs AVG(col) With NULLs',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE score(v INT);
INSERT INTO score VALUES (10), (NULL), (20), (20);
""")
res = db.execute("SELECT COUNT(*), COUNT(v), COUNT(DISTINCT v), AVG(v) FROM score").fetchone()
print(res)`,
            expectedOutput: '(4, 3, 2, 16.666666666666668)',
            whyItWorks: '`COUNT(*)` sees 4 rows, `COUNT(v)` skips the `NULL` (3), `COUNT(DISTINCT v)` counts `{10, 20}` (2), and `AVG(v)` computes `(10+20+20)/3`.',
          },
          {
            label: 'Real Mini-Scenario: Replacing NULL with COALESCE Before Averaging',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE bonus(emp TEXT, val INT);
INSERT INTO bonus VALUES ('A', 300), ('B', NULL), ('C', 0);
""")
raw_avg, zero_avg = db.execute("SELECT AVG(val), AVG(COALESCE(val, 0)) FROM bonus").fetchone()
print("Skip NULL:", raw_avg, "| Treat NULL as 0:", zero_avg)`,
            expectedOutput: 'Skip NULL: 150.0 | Treat NULL as 0: 100.0',
            whyItWorks: '`COALESCE(val, 0)` turns `NULL` into `0` before `AVG` divides across all 3 employees instead of only 2.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'COUNT(*) vs COUNT(col)', meaning: 'COUNT(*) includes NULL rows; COUNT(col) skips NULLs' },
          { symbol: 'WHERE vs HAVING', meaning: 'WHERE filters raw rows pre-group; HAVING filters aggregated groups' },
          { symbol: 'AVG(col)', meaning: 'Divides sum by NON-NULL count (NOT COUNT(*))!' },
        ],
        rememberHook: '`WHERE` filters rows BEFORE `GROUP BY`; `HAVING` filters buckets AFTER `GROUP BY`; `AVG` skips `NULL`!',
        checkQuestion: 'Why does `AVG(col)` differ from `SUM(col) / COUNT(*)`, and why does `WHERE` reject aggregate functions? Ready for Topic 2?',
      },
      {
        title: '2. Subqueries (Correlated EXISTS), Set Ops & Updatable Views',
        subtopics: [
          'Non-Correlated vs Correlated Subqueries',
          'Short-Circuiting with EXISTS / NOT EXISTS',
          'The NOT IN + NULL Silent Zero-Row Trap',
          'UNION vs UNION ALL & INTERSECT / EXCEPT',
          'Updatable vs Read-Only Views',
        ],
        analogy:
          '`UNION ALL` simply glues two lists together fast (`O(n)`); `UNION` forces an extra sort or hash pass to remove duplicates.',
        explanation:
          'A **Non-correlated Subquery** (`WHERE sal > (SELECT AVG(sal) FROM emp)`) runs once independently, whereas a **Correlated Subquery** (`WHERE EXISTS (SELECT 1 FROM orders o WHERE o.cid = c.id)`) references the outer row (`c.id`) and short-circuits on the first match. Beware a notorious SQL trap: `x NOT IN (1, NULL)` evaluates `x != 1 AND x != NULL`, which becomes `UNKNOWN` under SQL three-valued logic and returns **ZERO rows**! Always prefer `NOT EXISTS` when the inner column can contain `NULL`. For Set operations, `UNION ALL` keeps all rows quickly while `UNION` deduplicates. **Views** encapsulate saved `SELECT`s (adding `WITH CHECK OPTION` validates inserts), but Views containing `GROUP BY`, `DISTINCT`, or multi-table joins are **non-updatable** directly.',
        snippet: `-- Trap: NOT IN returns ZERO rows if inner subquery contains even ONE NULL!
-- Safe replacement:
-- SELECT name FROM users u WHERE NOT EXISTS (SELECT 1 FROM banned b WHERE b.uid = u.id);
print("Prefer NOT EXISTS over NOT IN whenever nullable columns exist!")`,
        examples: [
          {
            label: 'Normal: UNION vs UNION ALL Row Counts',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE a(x INT); CREATE TABLE b(x INT);
INSERT INTO a VALUES (1), (2);
INSERT INTO b VALUES (2), (3);
""")
u_dedup = db.execute("SELECT x FROM a UNION SELECT x FROM b").fetchall()
u_all = db.execute("SELECT x FROM a UNION ALL SELECT x FROM b").fetchall()
print("UNION:", len(u_dedup), "| UNION ALL:", len(u_all))`,
            expectedOutput: 'UNION: 3 | UNION ALL: 4',
            whyItWorks: '`UNION` deduplicates shared `2` into 3 rows, whereas `UNION ALL` appends both result sets without deduplication.',
          },
          {
            label: 'Edge/Trap: NOT IN Returns 0 Rows When Subquery Has NULL',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE u(id INT); CREATE TABLE blk(id INT);
INSERT INTO u VALUES (1), (2), (3);
INSERT INTO blk VALUES (2), (NULL);
""")
bad = db.execute("SELECT id FROM u WHERE id NOT IN (SELECT id FROM blk)").fetchall()
good = db.execute("SELECT id FROM u WHERE NOT EXISTS (SELECT 1 FROM blk WHERE blk.id = u.id)").fetchall()
print("NOT IN:", bad, "| NOT EXISTS:", good)`,
            expectedOutput: 'NOT IN: [] | NOT EXISTS: [(1,), (3,)]',
            whyItWorks: '`id != NULL` evaluates to `UNKNOWN`, poisoning the whole `AND` chain inside `NOT IN`; `NOT EXISTS` checks `blk.id = u.id` safely.',
          },
          {
            label: 'Real Mini-Scenario: Correlated Subquery Finding Above-Dept-Avg Earners',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE emp(name TEXT, dept TEXT, sal INT);
INSERT INTO emp VALUES ('A','AI',100), ('B','AI',200), ('C','SE',80), ('D','SE',90);
""")
top = db.execute("""
SELECT e.name FROM emp e
WHERE e.sal > (SELECT AVG(e2.sal) FROM emp e2 WHERE e2.dept = e.dept)
""").fetchall()
print("Above own dept avg:", top)`,
            expectedOutput: "[('B',), ('D',)]",
            whyItWorks: 'The inner query recalculates average salary for each employee\'s own `e.dept` (`150` for AI, `85` for SE).',
          },
        ],
        symbolBreakdown: [
          { symbol: 'UNION vs UNION ALL', meaning: 'UNION removes duplicates; UNION ALL keeps all rows faster' },
          { symbol: 'NOT EXISTS vs NOT IN', meaning: 'NOT EXISTS stays safe when subquery column can hold NULL' },
          { symbol: 'Non-Updatable View', meaning: 'Views with DISTINCT, GROUP BY, or Joins block direct DML writes' },
        ],
        rememberHook: '`x NOT IN (1, NULL)` evaluates to UNKNOWN -> **0 rows**! Always use `NOT EXISTS` on nullable subqueries!',
        checkQuestion: 'Why does `NOT IN` silently return zero rows when even one `NULL` appears in the subquery, and what makes a View non-updatable? Ready for Topic 3?',
      },
      {
        title: '3. PL/SQL Blocks, Cursors, Procedures & Triggers (BEFORE/AFTER)',
        subtopics: [
          'PL/SQL Structure (DECLARE/BEGIN/EXCEPTION/END)',
          '%TYPE Anchors & Explicit Cursors (%FOUND, %ROWCOUNT)',
          'Stored Procedures (IN, OUT, IN OUT)',
          'Triggers (BEFORE/AFTER + :OLD/:NEW)',
          'SQLite CREATE TRIGGER Automation',
        ],
        analogy:
          'A **Trigger** is a security camera wired directly to a table — even if an engineer runs an ad-hoc `INSERT` outside the app, `AFTER INSERT` automatically writes an audit log row!',
        explanation:
          'Procedural SQL extensions like Oracle/PostgreSQL **PL/SQL** wrap SQL inside `DECLARE ... BEGIN ... EXCEPTION ... END` blocks. Variables anchor to column types via `emp.sal%TYPE`, Explicit **Cursors** iterate multi-row queries (`OPEN`, `FETCH`, `CLOSE` with `%FOUND`, `%NOTFOUND`, `%ISOPEN`, `%ROWCOUNT`), and Stored Procedures accept `IN`, `OUT`, and `IN OUT` parameters. **Triggers** fire automatically `BEFORE` or `AFTER` an `INSERT`, `UPDATE`, or `DELETE`, inspecting `OLD` (`:OLD`) and `NEW` (`:NEW`) row values right inside the database engine (SQLite supports `CREATE TRIGGER` natively using `NEW.<col>` and `OLD.<col>`!).',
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
        examples: [
          {
            label: 'Normal: AFTER UPDATE Audit Trigger Recording OLD -> NEW',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE acct(id INT PRIMARY KEY, bal INT);
CREATE TABLE audit(txt TEXT);
CREATE TRIGGER trg_bal AFTER UPDATE OF bal ON acct
BEGIN
  INSERT INTO audit VALUES (OLD.bal || '->' || NEW.bal);
END;
INSERT INTO acct VALUES (1, 100);
UPDATE acct SET bal = 250 WHERE id = 1;
""")
print(db.execute("SELECT * FROM audit").fetchall())`,
            expectedOutput: "[('100->250',)]",
            whyItWorks: 'The `AFTER UPDATE` trigger reads both `OLD.bal` and `NEW.bal` automatically whenever `acct.bal` changes.',
          },
          {
            label: 'Edge/Trap: BEFORE INSERT Trigger Raising Error to Block Bad Writes',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE item(id INT PRIMARY KEY, qty INT);
CREATE TRIGGER chk_qty BEFORE INSERT ON item
WHEN NEW.qty < 0
BEGIN
  SELECT RAISE(ABORT, 'negative qty blocked');
END;
""")
try:
    db.execute("INSERT INTO item VALUES (1, -5)")
except sqlite3.IntegrityError as err:
    print("Trigger blocked:", err)`,
            expectedOutput: 'Trigger blocked: negative qty blocked',
            whyItWorks: 'A `BEFORE` trigger can validate `NEW.qty` and call `RAISE(ABORT, ...)` to cancel invalid writes regardless of which client runs SQL.',
          },
          {
            label: 'Real Mini-Scenario: Cursor Batch Fetch Pattern in Python/SQLite',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("CREATE TABLE t(v INT); INSERT INTO t VALUES (10),(20),(30);")
cur = db.execute("SELECT v FROM t")
first_two = cur.fetchmany(2)
print("Fetched batch:", first_two, "| Remaining:", cur.fetchall())`,
            expectedOutput: 'Fetched batch: [(10,), (20,)] | Remaining: [(30,)]',
            whyItWorks: 'DB-API cursors mirror PL/SQL explicit cursors (`OPEN`/`FETCH`/`CLOSE`), streaming rows in bounded batches rather than loading everything at once.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'NEW / OLD (:NEW / :OLD)', meaning: 'Access post-change / pre-change column values inside Triggers' },
          { symbol: '%TYPE / %ROWCOUNT', meaning: 'PL/SQL column-type anchor & cursor row counter' },
          { symbol: 'BEFORE vs AFTER Trigger', meaning: 'BEFORE validates/modifies NEW; AFTER logs/propagates committed changes' },
        ],
        rememberHook: 'Triggers execute automatically inside the DB engine (`BEFORE` validates `NEW`; `AFTER` logs `OLD`/`NEW`) — zero app bypass possible!',
        checkQuestion: 'Why use a `BEFORE` trigger vs an `AFTER` trigger, and what do `OLD` and `NEW` refer to on `INSERT`, `UPDATE`, and `DELETE`? Ready for Topic 4?',
      },
      {
        title: '4. Query Processing Lifecycle & Hard vs Soft Parse',
        subtopics: [
          'Syntax & Semantic Checks',
          'Shared Pool Plan Caching',
          'Soft Parse (Cache Hit) vs Hard Parse (Cache Miss)',
          'Cost-Based Optimizer (Stats & Join Order)',
          'Row Source Generation & Execution',
        ],
        analogy:
          'Reusing parameterized `WHERE id = ?` plans from the **Shared Pool** is like reading a cached GPS route (**Soft Parse**); building string-concatenated SQL forces full CPU re-routing (**Hard Parse**)!',
        explanation:
          'Every SQL query travels through a six-stage pipeline inside the engine. First comes the **Syntax Check** (valid SQL grammar), followed by the **Semantic Check** (tables, columns, and user privileges exist). Next, the engine hashes the SQL text to check the **Shared Pool**: a cache hit performs a fast **Soft Parse** reusing the compiled execution plan, whereas a cache miss triggers an expensive **Hard Parse**. During a Hard Parse, the **Cost-Based Optimizer** uses table statistics and histograms to choose between index scans vs full table scans and pick join order, hands the winning plan to **Row Source Generation**, and finally runs it in the **Execution Engine**. Parameterized bind variables (`?`) both maximize Soft Parses and block SQL Injection!',
        snippet: `# Parameterized queries maximize Soft Parses AND block SQL Injection:
sql_template = "SELECT * FROM orders WHERE cust = ?"
print("Cached plan key:", sql_template)`,
        examples: [
          {
            label: 'Normal: Parameterized Binding Reuses One Plan Template',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("CREATE TABLE ord(id INT, cust TEXT); INSERT INTO ord VALUES (1,'Asha'),(2,'Ben');")
sql = "SELECT id FROM ord WHERE cust = ?"
print(db.execute(sql, ("Asha",)).fetchone(), db.execute(sql, ("Ben",)).fetchone())`,
            expectedOutput: '(1,) (2,)',
            whyItWorks: 'Both queries share the exact same `sql` string with `?` bind parameters, maximizing plan cache reuse (**Soft Parse**).',
          },
          {
            label: 'Edge/Trap: String Formatting Causes Hard Parses & SQL Injection',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("CREATE TABLE usr(name TEXT, role TEXT); INSERT INTO usr VALUES ('Asha','user'),('Root','admin');")
evil = "' OR '1'='1"
# Unsafe f-string alters query structure AND defeats plan caching:
bad = db.execute(f"SELECT name FROM usr WHERE name = '{evil}'").fetchall()
safe = db.execute("SELECT name FROM usr WHERE name = ?", (evil,)).fetchall()
print("Injected:", bad, "| Parameterized:", safe)`,
            expectedOutput: "Injected: [('Asha',), ('Root',)] | Parameterized: []",
            whyItWorks: 'Parameter binding treats `evil` strictly as literal data after parsing, neutralizing SQL injection while keeping one cacheable SQL plan.',
          },
          {
            label: 'Real Mini-Scenario: Inspecting Optimizer Plan Choice via EXPLAIN QUERY PLAN',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("CREATE TABLE item(id INT PRIMARY KEY, tag TEXT); CREATE INDEX idx_tag ON item(tag);")
plan = db.execute("EXPLAIN QUERY PLAN SELECT id FROM item WHERE tag = 'sale'").fetchall()
print(plan[0][-1])`,
            expectedOutput: 'SEARCH item USING INDEX idx_tag (tag=?)',
            whyItWorks: 'The Optimizer chose `SEARCH ... USING INDEX idx_tag` instead of `SCAN item`, avoiding a full table scan.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Soft Parse', meaning: 'Query text + binds hit cached execution plan in Shared Pool' },
          { symbol: 'Hard Parse', meaning: 'Cache miss triggers full Optimizer cost search + plan generation' },
          { symbol: 'Optimizer', meaning: 'Uses table statistics to pick index vs full scan & join order' },
          { symbol: 'WHERE col = ?', meaning: 'Bind placeholder enabling Soft Parses AND blocking SQL injection' },
        ],
        rememberHook: 'Syntax -> Semantic -> Shared Pool (Soft vs Hard Parse) -> Optimizer -> Row Source Gen -> Execute; always use `?` binds!',
        checkQuestion: 'Why do string-concatenated SQL queries hurt both Shared Pool Soft Parse rates and security? Ready for Memory Trace & Lab 47?',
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
        subtopics: [
          'Insertion, Update & Deletion Anomalies',
          'Functional Dependency X -> Y',
          'Armstrong Axioms (Reflexivity, Augmentation, Transitivity)',
          'Computing Attribute Closure X+',
          'Finding Superkeys & Candidate Keys via X+',
        ],
        analogy:
          'If a single table mixes `(StudentID, Name, DeptID, DeptHead)`, changing one `DeptHead` forces updating 500 student rows (**Update Anomaly**), and deleting the last student erases the department (**Deletion Anomaly**)!',
        explanation:
          'Unnormalized tables duplicate facts, causing **Insertion Anomalies** (cannot insert a new department without a student), **Update Anomalies** (partial edits leave contradictions), and **Deletion Anomalies** (deleting the last student wipes out department metadata). A **Functional Dependency `X -> Y`** means two rows sharing identical `X` values must also share identical `Y` values, governed by **Armstrong\'s Axioms** (Reflexivity, Augmentation, and Transitivity). To test whether `X` is a **Superkey** without guessing, compute its **Attribute Closure `X+`**: initialize `res = set(X)` and repeatedly add `RHS` whenever `LHS` is a subset of `res` until fixed. `X` is a Superkey iff `X+ == R` (all attributes), and a **Candidate Key** if no proper subset of `X` also closes to `R`.',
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
        examples: [
          {
            label: 'Normal: Computing Transitive Attribute Closure X+',
            code: `def closure(x, fds):
    res = set(x)
    while True:
        added = [r for l, r in fds if l <= res and not r <= res]
        if not added:
            return sorted(res)
        for r in added:
            res |= r

fds = [(set("A"), set("B")), (set("B"), set("CD"))]
print("A+ =", closure("A", fds), "| Superkey for ABCD?", closure("A", fds) == list("ABCD"))`,
            expectedOutput: "A+ = ['A', 'B', 'C', 'D'] | Superkey for ABCD? True",
            whyItWorks: 'Starting from `{A}`, `A -> B` adds `B`, then `B -> CD` adds `C` and `D`, proving `A` alone determines the entire relation `ABCD`.',
          },
          {
            label: 'Edge/Trap: Composite Candidate Key Where Neither Half Suffices',
            code: `def closure(x, fds):
    res = set(x)
    while any(l <= res and not r <= res for l, r in fds):
        for l, r in fds:
            if l <= res:
                res |= r
    return res

fds = [(set("AB"), set("C")), (set("C"), set("D")), (set("D"), set("A"))]
for k in ["A", "B", "AB", "BC"]:
    print(k, "-> Superkey?", closure(k, fds) == set("ABCD"))`,
            expectedOutput: 'A -> Superkey? False\nB -> Superkey? False\nAB -> Superkey? True\nBC -> Superkey? True',
            whyItWorks: '`B` never appears on the RHS of any FD, so `B` MUST appear in every Candidate Key (`AB`, `BC`, `BD` are all Candidate Keys!).',
          },
          {
            label: 'Real Mini-Scenario: Finding All Minimal Candidate Keys Programmatically',
            code: `from itertools import combinations

attrs = "ABCD"
fds = [(set("A"), set("B")), (set("B"), set("C"))]  # D not on RHS -> must be in every key!
def cl(x):
    r = set(x)
    while any(a <= r and not b <= r for a, b in fds):
        for a, b in fds:
            if a <= r: r |= b
    return r

keys = []
for sz in range(1, len(attrs) + 1):
    for comb in combinations(attrs, sz):
        s = set(comb)
        if cl(s) == set(attrs) and not any(k <= s for k in keys):
            keys.append(s)
print("Candidate Keys:", ["".join(sorted(k)) for k in keys])`,
            expectedOutput: "Candidate Keys: ['AD']",
            whyItWorks: 'Testing subsets from smallest to largest and rejecting supersets of already-found keys finds every minimal Candidate Key cleanly.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'X -> Y', meaning: 'Two rows sharing X values MUST share Y values' },
          { symbol: 'X+ == R', meaning: 'Proves attribute set X is a Superkey of relation R' },
          { symbol: 'Armstrong Axioms', meaning: 'Reflexivity, Augmentation, Transitivity (+ Union/Decomposition)' },
        ],
        rememberHook: 'To test whether `X` is a Superkey, NEVER guess — compute `X+` and check `X+ == R`!',
        checkQuestion: 'Why must any attribute never appearing on the RHS of any FD belong to EVERY Candidate Key? Ready for Topic 2?',
      },
      {
        title: '2. The Normal Form Ladder: 1NF -> 2NF -> 3NF -> BCNF -> 4NF',
        subtopics: [
          '1NF (Atomic Cells, No Repeating Groups)',
          '2NF (Ban Partial Key Dependencies)',
          '3NF (Ban Transitive Non-Prime Dependencies)',
          'BCNF (Every LHS Must Be a Superkey)',
          '4NF (Eliminate Multivalued Dependencies X ->> Y)',
        ],
        analogy:
          'Memory rhyme taught worldwide: **"The Key (1NF), The Whole Key (2NF), And Nothing But The Key (3NF/BCNF)!"**',
        explanation:
          'Each Normal Form tightens schema discipline step by step. **1NF** requires atomic cell values with no comma-separated lists or repeating groups. **2NF** bans **Partial Dependencies**, meaning no proper subset of a Candidate Key can determine a non-prime attribute (note: tables with single-column keys are automatically in 2NF!). **3NF** bans **Transitive Dependencies**: for every non-trivial FD `X -> A`, either `X` is a Superkey OR `A` is a **Prime** attribute (part of some Candidate Key). **BCNF** removes even that Prime-RHS loophole: for EVERY non-trivial FD `X -> Y`, `X` MUST be a Superkey! Finally, **4NF** removes independent **Multivalued Dependencies (`X ->> Y`)** (like storing `{Course, Hobby}` for a student in one cross-product table).',
        snippet: `# Check BCNF for every non-trivial FD (L -> R):
# Violation iff (not R <= L) AND (closure(L) != All_Attrs)!
# Check 3NF allows exception if every attribute in (R - L) is Prime!
print("Every BCNF relation is automatically in 3NF -> 2NF -> 1NF!")`,
        examples: [
          {
            label: 'Normal: Checking BCNF vs 3NF on Sample Functional Dependencies',
            code: `def is_bcnf(all_attrs, fds, cl_fn):
    for lhs, rhs in fds:
        if not rhs.issubset(lhs) and cl_fn(lhs) != all_attrs:
            return False, f"Violation: {''.join(sorted(lhs))} -> {''.join(sorted(rhs))}"
    return True, "BCNF OK"

cl = lambda x: set("ABC") if "AB" in "".join(sorted(x)) else set(x)
print(is_bcnf(set("ABC"), [(set("AB"), set("C")), (set("C"), set("B"))], cl))`,
            expectedOutput: "(False, 'Violation: C -> B')",
            whyItWorks: 'Here Candidate Keys are `AB` and `AC` (so `B` is Prime -> 3NF holds!), yet `C -> B` fails BCNF because `C` is NOT a Superkey.',
          },
          {
            label: 'Edge/Trap: Single-Column Candidate Key Auto-Satisfies 2NF, Fails 3NF',
            code: `def check_3nf_single_pk(pk, fds):
    # Single-attr PK has no proper non-empty subset -> always 2NF!
    # Fails 3NF if non-key X -> non-prime Y:
    return [f"{l}->{r}" for l, r in fds if l != pk and r != pk]

print("3NF violations in Emp(ID, Dept, DeptHead):", check_3nf_single_pk("ID", [("ID", "Dept"), ("Dept", "DeptHead")]))`,
            expectedOutput: "3NF violations in Emp(ID, Dept, DeptHead): ['Dept->DeptHead']",
            whyItWorks: '`Emp` is already in 2NF because `{ID}` cannot have partial dependencies, yet `ID -> Dept -> DeptHead` violates 3NF (`Dept` is not a Superkey and `DeptHead` is non-prime).',
          },
          {
            label: 'Real Mini-Scenario: Fixing 1NF Comma-List & 4NF Cross-Product',
            code: `# Unnormalized 1NF violation: (Student=1, Skills="Py,SQL")
raw = [(1, "Py,SQL"), (2, "SQL")]
nf1 = [(sid, skill) for sid, s in raw for skill in s.split(",")]
print("1NF atomic rows:", nf1)`,
            expectedOutput: "1NF atomic rows: [(1, 'Py'), (1, 'SQL'), (2, 'SQL')]",
            whyItWorks: 'Splitting `"Py,SQL"` into separate atomic rows brings the table into 1NF (and putting `(sid, skill)` alone avoids 4NF multivalued cross-products).',
          },
        ],
        symbolBreakdown: [
          { symbol: '2NF Ban', meaning: 'No Proper-Subset-of-Candidate-Key -> Non-Prime Attribute' },
          { symbol: '3NF Rule', meaning: 'L is Superkey OR (R - L) contains only Prime attributes' },
          { symbol: 'BCNF Rule', meaning: 'STRICT: L MUST be a Superkey for EVERY non-trivial L -> R' },
          { symbol: '4NF Rule', meaning: 'Separates independent Multivalued Dependencies X ->> Y' },
        ],
        rememberHook: 'BCNF check is 1 rule: for any `L -> R` (where `R` not subset of `L`), is `L+ == R_all`? If NOT -> BCNF violation!',
        checkQuestion: 'Can a table be in 3NF yet fail BCNF, and why is a table with a single-attribute Candidate Key automatically in 2NF? Ready for Topic 3?',
      },
      {
        title: '3. Lossless Join & Dependency Preservation',
        subtopics: [
          'Spurious Tuples (Lossy Join Trap)',
          'Lossless Join Test via (R1 ∩ R2)+',
          'Dependency Preservation Meaning',
          '3NF Synthesis vs BCNF Tradeoff',
        ],
        analogy:
          'Chopping a table in half must guarantee you can glue the halves back with a **Natural Join** without inventing bogus phantom rows (**Lossless Join**)!',
        explanation:
          'Normalizing splits a big relation `R` into smaller tables `R1` and `R2`. A decomposition is a **Lossless Join** iff you can join `R1 ⋈ R2` back into the exact original rows of `R` without generating fake **spurious tuples**. The exact mathematical test: compute `(R1 ∩ R2)+` — the split is Lossless iff the shared attributes `R1 ∩ R2` form a **Superkey** of EITHER `R1` or `R2`! A decomposition is **Dependency-Preserving** if every original FD `L -> R` can be verified inside one single decomposed table without expensive cross-table joins. Every schema has a **3NF** decomposition that is BOTH Lossless and Dependency-Preserving, whereas **BCNF** always guarantees Lossless Join but may occasionally drop preservation of one cross-table FD.',
        snippet: `def is_lossless(r1, r2, fds):
    inter = set(r1) & set(r2)
    if not inter:
        return False
    cl = attr_closure(inter, fds)
    return set(r1).issubset(cl) or set(r2).issubset(cl)
print("Shared key -> Lossless!", is_lossless("ABC", "CD", [(set("C"), set("D"))]))`,
        examples: [
          {
            label: 'Normal: Verifying Lossless Join via Shared Superkey',
            code: `def closure(x, fds):
    r = set(x)
    while any(a <= r and not b <= r for a, b in fds):
        for a, b in fds:
            if a <= r: r |= b
    return r

fds = [(set("A"), set("B")), (set("B"), set("C"))]
r1, r2 = set("AB"), set("BC")
inter = r1 & r2  # {'B'}
print("Inter:", inter, "| Lossless?", r1 <= closure(inter, fds) or r2 <= closure(inter, fds))`,
            expectedOutput: "Inter: {'B'} | Lossless? True",
            whyItWorks: '`R1 ∩ R2 = {B}`, and `B+ = {B, C}` covers `R2`, guaranteeing `R1 ⋈ R2` never produces spurious tuples.',
          },
          {
            label: 'Edge/Trap: Lossy Split Creates Spurious Phantom Rows',
            code: `orig = {(1, "AI", "Lab1"), (2, "AI", "Lab2")}
r1 = {(id_, dept) for id_, dept, _ in orig}
r2 = {(dept, lab) for _, dept, lab in orig}
rejoined = {(id_, d, lab) for id_, d in r1 for d2, lab in r2 if d == d2}
print("Orig count:", len(orig), "| Lossy rejoin count:", len(rejoined))`,
            expectedOutput: 'Orig count: 2 | Lossy rejoin count: 4',
            whyItWorks: 'Because `dept` (`"AI"`) is NOT a key of either `r1` or `r2`, joining on `dept` invents 2 bogus rows (`(1, AI, Lab2)` and `(2, AI, Lab1)`).',
          },
          {
            label: 'Real Mini-Scenario: BCNF Lossless Split vs Lost Cross-Table FD',
            code: `# Classic R(A, B, C) with AB -> C and C -> B
# BCNF splits on C -> B into R1(C, B) and R2(A, C)
r1, r2 = set("CB"), set("AC")
print("Shared attr:", r1 & r2, "| R1 covers C->B?", {"C", "B"} <= r1)
print("AB->C preserved inside one table?", {"A", "B", "C"} <= r1 or {"A", "B", "C"} <= r2)`,
            expectedOutput: "Shared attr: {'C'} | R1 covers C->B? True\nAB->C preserved inside one table? False",
            whyItWorks: '`{C}` is a key of `R1(C, B)` so the BCNF split is Lossless, yet `AB -> C` spans both tables and is no longer preserved in a single table.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Lossless Join Test', meaning: '`(R1 ∩ R2)+` must cover `R1` OR `R2`!' },
          { symbol: '3NF Synthesis', meaning: 'Always achieves BOTH Lossless Join + Dependency Preservation' },
          { symbol: 'BCNF Decomposition', meaning: 'Always Lossless, removes ALL FD redundancy, may drop 1 FD' },
        ],
        rememberHook: 'Splitting `R` into `R1, R2` without `R1 ∩ R2` being a Superkey of one half creates bogus rows (**Lossy Join**)!',
        checkQuestion: 'What exact condition on `R1 ∩ R2` guarantees a Lossless Join, and what tradeoff exists between 3NF and BCNF? Ready for Topic 4?',
      },
      {
        title: '4. Physical Indexes: Primary/Secondary, B+ Trees & Extendible Hashing',
        subtopics: [
          'Primary (Sparse) vs Secondary (Dense) Index',
          'B-Tree vs B+ Tree Internal & Leaf Nodes',
          'Linked Leaves for O(log_B N + K) Range Scans',
          'Hash Index O(1) Equality vs Range Failure',
          'Extendible Hashing (Global/Local Depth)',
        ],
        analogy:
          'Without an index, `WHERE id = 999` scans 10 million disk blocks (`O(N)`); a **B+ Tree** finds the block in 3 to 4 disk reads (`O(log_B N)`)!',
        explanation:
          'Databases index disk pages to avoid full table scans. A **Primary Index** sits on a physically sorted key file and can be **sparse** (one pointer per disk block), whereas a **Secondary Index** indexes an unsorted column and MUST be **dense** (one pointer per row). **B+ Trees** outperform classic B-Trees in database engines because internal nodes store ONLY routing keys (no payload pointers!), maximizing branching factor (fanout) so 3 to 4 levels index hundreds of millions of rows; meanwhile, all record pointers live in the **linked leaf nodes**, enabling ultra-fast `BETWEEN a AND b` range scans. **Hash Indexes** and **Extendible Hashing** (which grows buckets dynamically via `global_depth` prefix bits) give `O(1)` exact-match lookups (`=`) but cannot answer range queries.',
        snippet: `# Why B+ Trees beat Hash Indexes for range queries:
# Hash Index: O(1) for WHERE id = 50, FAILS on WHERE age BETWEEN 20 AND 30!
# B+ Tree   : O(log_B N) seek to leaf 20, then walk linked leaf pointers to 30!
print("Range query -> B+ Tree; Exact equality only -> Hash Index")`,
        examples: [
          {
            label: 'Normal: B+ Tree Leaf Range Scan vs Binary Seek',
            code: `from bisect import bisect_left

# Simulated sorted B+ Tree leaf keys linked left-to-right:
leaves = [10, 15, 22, 28, 35, 41, 50]
idx = bisect_left(leaves, 20)
range_hits = []
while idx < len(leaves) and leaves[idx] <= 40:
    range_hits.append(leaves[idx])
    idx += 1
print("BETWEEN 20 AND 40:", range_hits)`,
            expectedOutput: 'BETWEEN 20 AND 40: [22, 28, 35]',
            whyItWorks: 'Seeking down the tree locates the start key (`22`), then walking linked leaf pointers sequentially collects the entire range without re-traversing the tree.',
          },
          {
            label: 'Edge/Trap: Sparse Index Only Works When File Is Sorted on Index Key',
            code: `blocks = [[10, 14, 19], [20, 25, 29], [30, 33, 38]]
sparse_idx = [(b[0], i) for i, b in enumerate(blocks)]  # 1 entry per block!
target = 25
blk = max(i for k, i in sparse_idx if k <= target)
print("Sparse index entries:", len(sparse_idx), "| Found in block:", blk, target in blocks[blk])`,
            expectedOutput: 'Sparse index entries: 3 | Found in block: 1 True',
            whyItWorks: 'Because rows are physically sorted by key across blocks, storing just the first key per block (`sparse_idx`) locates `25` in block `1` — impossible on unsorted secondary columns.',
          },
          {
            label: 'Real Mini-Scenario: Extendible Hashing Directory Prefix Lookup',
            code: `global_depth = 2
buckets = {"00": [4, 8], "01": [1], "10": [2, 6], "11": [3]}
def lookup_bucket(key):
    prefix = format(key, "04b")[-global_depth:]
    return prefix, buckets[prefix]

print("Key 6 ->", lookup_bucket(6))`,
            expectedOutput: "Key 6 -> ('10', [2, 6])",
            whyItWorks: 'Extendible Hashing routes keys using the last `global_depth` hash bits and doubles the directory only when a bucket with `local_depth == global_depth` overflows.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Sparse vs Dense Index', meaning: 'Sparse = 1 entry/block (sorted file only); Dense = 1 entry/record' },
          { symbol: 'B+ Tree Leaves', meaning: 'Store ALL keys + record pointers, linked sequentially for range scans' },
          { symbol: 'Hash Index', meaning: 'O(1) equality lookup; useless for BETWEEN / LIKE prefix% ranges' },
          { symbol: 'Extendible Hashing', meaning: 'Dynamic hash directory using global_depth / local_depth bit prefixes' },
        ],
        rememberHook: 'B+ Tree keeps ONLY keys in internal nodes (high fanout!) and links ALL data pointers in leaves (`BETWEEN`); Hash indexes only accelerate `=`!',
        checkQuestion: 'Why do B+ Trees have shallower depth than B-Trees of the same order, and why must a Secondary Index be dense rather than sparse? Ready for Memory Trace & Lab 48?',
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
        subtopics: [
          'RAID 0 (Striping, Zero Redundancy)',
          'RAID 1 (Mirroring) vs RAID 5 (Single Parity)',
          'RAID 6 (Dual P+Q Parity)',
          'Slotted Page Layout (Offsets + End-Grown Tuples)',
          'Buffer Manager Pin Count & Dirty Flag',
        ],
        analogy:
          'Think of a **Slotted Page** like a two-way bus: Slot metadata headers grow **forward** from the top while variable-length records grow **backward** from the bottom — letting records move internally without breaking external `RID` `(page_id, slot_num)` pointers!',
        explanation:
          'At the storage layer, **RAID** balances speed against fault tolerance: **RAID 0** stripes blocks across drives for speed with zero redundancy; **RAID 1** mirrors 100% of data (`50%` usable capacity); **RAID 5** distributes single parity across `N` drives (`(N - 1) / N` usable, survives 1 disk failure); and **RAID 6** uses dual P+Q parity (`(N - 2) / N` usable, survives 2 simultaneous failures). Inside 4KB/8KB disk pages, **Slotted Pages** store fixed slot offsets at the front and grow variable-length records backward from the end so compactions keep external `(page_id, slot_num)` IDs stable. Above disk, the **Buffer Manager** caches pages in RAM frames tracking `pin_count` (never evict while `pin_count > 0`) and `dirty` flags.',
        snippet: `raid = {
    "RAID 0": "Fast striping, 0 fault tolerance",
    "RAID 1": "Mirroring (50% capacity, 1+ disk safe)",
    "RAID 5": "Striped + 1 distributed parity (1 disk fail safe)",
    "RAID 6": "Striped + dual parity (2 simultaneous disk fails safe)",
}
print(raid["RAID 6"])`,
        examples: [
          {
            label: 'Normal: Comparing Usable Capacity Across RAID Levels (4 x 2TB Disks)',
            code: `n, tb = 4, 2
usable = {
    "RAID 0": n * tb,
    "RAID 1": (n // 2) * tb,
    "RAID 5": (n - 1) * tb,
    "RAID 6": (n - 2) * tb,
}
print("Usable TB:", usable)`,
            expectedOutput: "Usable TB: {'RAID 0': 8, 'RAID 1': 4, 'RAID 5': 6, 'RAID 6': 4}",
            whyItWorks: 'With 4 drives, RAID 5 sacrifices 1 drive of space for single parity, while RAID 6 sacrifices 2 drives for dual-failure tolerance.',
          },
          {
            label: 'Edge/Trap: Buffer Frame Eviction Blocked When pin_count > 0',
            code: `frames = [
    {"page": 10, "pin": 2, "dirty": True},
    {"page": 11, "pin": 0, "dirty": True},
]
evictable = [f["page"] for f in frames if f["pin"] == 0]
print("Can evict:", evictable)`,
            expectedOutput: 'Can evict: [11]',
            whyItWorks: 'Page `10` is actively pinned by 2 queries (`pin == 2`), so the Buffer Manager MUST choose an unpinned page (`pin == 0`, flushing first if `dirty`).',
          },
          {
            label: 'Real Mini-Scenario: Slotted Page Compaction Preserving Stable RIDs',
            code: `page_size = 100
slots = {0: (80, 20), 1: None, 2: (40, 20)}  # Slot 1 deleted -> 20B hole!
# Compact slot 2 to offset 60; external RID (page=5, slot=2) stays unchanged!
slots[2] = (60, 20)
print("Stable slot 2 offset:", slots[2], "| Free top space:", 60)`,
            expectedOutput: 'Stable slot 2 offset: (60, 20) | Free top space: 60',
            whyItWorks: 'Indexes point to `(page_id, slot_num)`, so moving bytes inside the page only updates slot 2\'s internal offset without updating any B+ tree!',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Slotted Page', meaning: 'Offsets grow down, variable tuples grow up (stable Row IDs!)' },
          { symbol: 'RAID 1 vs 5 vs 6', meaning: 'Mirror (50%) vs 1-parity (N-1)/N vs 2-parity (N-2)/N' },
          { symbol: 'Buffer Manager', meaning: 'Caches disk pages in RAM frames via pin_count and dirty flags' },
        ],
        rememberHook: 'RAID 0 = 0 redundancy; RAID 1 = Mirror; RAID 5 = 1 failure; RAID 6 = 2 simultaneous failures; never evict `pin_count > 0`!',
        checkQuestion: 'How does a Slotted Page compact deleted records without breaking B+ Tree indexes, and why does RAID 6 survive two simultaneous drive failures? Ready for Topic 2?',
      },
      {
        title: '2. ACID, Anomalies & Precedence Graph (Conflict Serializability)',
        subtopics: [
          'ACID Properties & Transaction States',
          'Dirty Read, Lost Update, Unrepeatable & Phantom Read',
          'Conflict Rule (Same Item, Diff TX, >=1 Write)',
          'Precedence Graph Cycle Check',
        ],
        analogy:
          'If Transaction `T1` writes `X` before `T2` reads `X` (`T1 -> T2`), AND `T2` writes `Y` before `T1` reads `Y` (`T2 -> T1`), they form an impossible time-loop cycle (`T1 <-> T2`) — NOT Conflict Serializable!',
        explanation:
          '**ACID** stands for **Atomicity** (all-or-nothing), **Consistency** (valid invariants), **Isolation** (concurrent execution looks serial), and **Durability** (committed changes survive crashes). Weak isolation permits **Dirty Reads** (reading uncommitted writes that later abort), **Lost Updates**, **Unrepeatable Reads** (same row changes mid-transaction), and **Phantom Reads** (new matching rows appear on re-query). To check **Conflict Serializability**, scan pairs `(op_i, op_j)` with `i < j`: two operations from different transactions on the **same item `X`** conflict iff **at least one is a Write (`W`)** — `R-R` never conflicts! Draw directed edge `Ti -> Tj` for every conflict; a schedule is Conflict Serializable iff its **Precedence Graph is ACYCLIC**.',
        snippet: `# Conflict Matrix between T_i (earlier) and T_j (later) on SAME item X:
# R_i(X), R_j(X) -> NO conflict (reads commute!)
# R_i(X), W_j(X) -> Conflict (T_i -> T_j)
# W_i(X), R_j(X) -> Conflict (T_i -> T_j)
# W_i(X), W_j(X) -> Conflict (T_i -> T_j)
print("Only Read-Read never conflicts!")`,
        examples: [
          {
            label: 'Normal: Building Precedence Graph Edges from a Schedule',
            code: `sched = [("T1", "R", "X"), ("T2", "W", "X"), ("T2", "R", "Y"), ("T1", "R", "Y")]
edges = set()
for i in range(len(sched)):
    for j in range(i + 1, len(sched)):
        t1, o1, item1 = sched[i]
        t2, o2, item2 = sched[j]
        if t1 != t2 and item1 == item2 and ("W" in (o1, o2)):
            edges.add((t1, t2))
print("Conflict edges:", sorted(edges))`,
            expectedOutput: "Conflict edges: [('T1', 'T2')]",
            whyItWorks: '`R1(Y)` and `R2(Y)` do NOT conflict, leaving only `T1 -> T2` (`R1(X)` before `W2(X)`) — acyclic, so equivalent to serial `T1 -> T2`!',
          },
          {
            label: 'Edge/Trap: Cycle Means NOT Conflict Serializable',
            code: `sched = [("T1", "R", "X"), ("T2", "W", "X"), ("T2", "W", "Y"), ("T1", "R", "Y")]
edges = {
    (sched[i][0], sched[j][0])
    for i in range(len(sched)) for j in range(i + 1, len(sched))
    if sched[i][0] != sched[j][0] and sched[i][2] == sched[j][2] and "W" in (sched[i][1], sched[j][1])
}
has_cycle = any((b, a) in edges for a, b in edges)
print("Edges:", sorted(edges), "| Cycle?", has_cycle)`,
            expectedOutput: "Edges: [('T1', 'T2'), ('T2', 'T1')] | Cycle? True",
            whyItWorks: '`T1 -> T2` on `X` plus `T2 -> T1` on `Y` forms a 2-node cycle, proving no serial order has identical conflict ordering.',
          },
          {
            label: 'Real Mini-Scenario: Atomic SQLite Transaction Rollback on Error',
            code: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE bank(id INT PRIMARY KEY, bal INT CHECK(bal >= 0))")
db.execute("INSERT INTO bank VALUES (1, 100), (2, 100)")
try:
    with db:
        db.execute("UPDATE bank SET bal = bal + 150 WHERE id = 2")
        db.execute("UPDATE bank SET bal = bal - 150 WHERE id = 1")  # Fails CHECK!
except sqlite3.IntegrityError:
    pass
print("Balances unchanged:", db.execute("SELECT * FROM bank").fetchall())`,
            expectedOutput: 'Balances unchanged: [(1, 100), (2, 100)]',
            whyItWorks: '`with db:` wraps both updates in an atomic transaction; when the second fails `CHECK(bal >= 0)`, SQLite rolls back the first automatically.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Dirty Read', meaning: 'Reading uncommitted data written by a transaction that later rolls back' },
          { symbol: 'Precedence Graph', meaning: 'Directed graph of conflicting order edges Ti -> Tj' },
          { symbol: 'Acyclic <=> Serializable', meaning: 'Topological sort exists giving an equivalent serial run order' },
        ],
        rememberHook: 'Two ops on same item by different TX conflict iff **at least one is `W`**; **cycle = NOT Conflict Serializable**!',
        checkQuestion: 'Why do `R1(X)` and `R2(X)` never add an edge to a Precedence Graph, and what does a cycle prove? Ready for Topic 3?',
      },
      {
        title: '3. Locking (Strict 2PL), Deadlock Prevention & MVCC',
        subtopics: [
          'Two-Phase Locking (Growing vs Shrinking)',
          'Strict 2PL & Cascadeless Schedules',
          'Deadlock Prevention (Wait-Die vs Wound-Wait)',
          'Multiple Granularity (IS, IX, SIX)',
          'MVCC / Snapshot Isolation (Readers != Writers)',
        ],
        analogy:
          'Strict **2PL** never drops ANY write lock until `COMMIT` — stopping dirty reads cold! And **Wait-Die** makes young transactions abort (`Die`) rather than block older ones, guaranteeing zero deadlocks!',
        explanation:
          '**Two-Phase Locking (2PL)** guarantees conflict serializability by splitting every transaction into a **Growing Phase** (acquire locks only) and a **Shrinking Phase** (release locks only). **Strict 2PL** goes further by holding all exclusive (`X`) write locks until `COMMIT` or `ABORT`, preventing dirty reads and **cascading aborts**. To prevent deadlocks without cycle detection, **Wait-Die** (non-preemptive: older waits, younger aborts/`Dies` keeping its original timestamp) and **Wound-Wait** (preemptive: older aborts/`Wounds` younger, younger waits) impose a strict timestamp direction. Hierarchical locking uses intention locks (`IS`, `IX`, `SIX`). Modern engines like PostgreSQL and MySQL InnoDB also use **MVCC (Multi-Version Concurrency Control)** / **Snapshot Isolation**: writers create new row versions so readers read a consistent snapshot without ever blocking writers!',
        snippet: `# Wait-Die vs Wound-Wait (let T_old have smaller Timestamp, e.g. TS(1) < TS(5)):
# Wait-Die (Non-preemptive):
#   Old requests lock held by Young -> Old WAITS
#   Young requests lock held by Old -> Young DIES (aborts + keeps same TS!)
# Wound-Wait (Preemptive):
#   Old requests lock held by Young -> Young is WOUNDED (aborted!)
print("Both guarantee zero Deadlock cycles via Timestamp ordering!")`,
        examples: [
          {
            label: 'Normal: Simulating Wait-Die vs Wound-Wait Decisions',
            code: `def resolve_lock(req_ts, holder_ts, mode):
    req_is_older = req_ts < holder_ts
    if mode == "wait-die":
        return "WAIT" if req_is_older else "DIE (abort requester)"
    return "WOUND (abort holder)" if req_is_older else "WAIT"

print("Old asks Young (wait-die):", resolve_lock(1, 5, "wait-die"))
print("Old asks Young (wound-wait):", resolve_lock(1, 5, "wound-wait"))`,
            expectedOutput: 'Old asks Young (wait-die): WAIT\nOld asks Young (wound-wait): WOUND (abort holder)',
            whyItWorks: 'Wait-Die only lets older transactions wait (`req_ts < holder_ts`), whereas Wound-Wait lets older transactions preempt younger holders.',
          },
          {
            label: 'Edge/Trap: Wait-For Graph Deadlock Cycle Detection',
            code: `# T1 waits for T2; T2 waits for T1 -> Deadlock!
waits_for = {"T1": {"T2"}, "T2": {"T1"}}
deadlock = any(b in waits_for and a in waits_for[b] for a, bs in waits_for.items() for b in bs)
print("Deadlock detected:", deadlock)`,
            expectedOutput: 'Deadlock detected: True',
            whyItWorks: 'Even under Strict 2PL, two transactions requesting locks in opposite orders (`A then B` vs `B then A`) form a cycle in the Wait-For Graph.',
          },
          {
            label: 'Real Mini-Scenario: MVCC Snapshot Versioning (Readers Never Block)',
            code: `versions = [(1, 100), (5, 250)]  # (commit_ts, balance)
def read_snapshot(snap_ts):
    valid = [val for ts, val in versions if ts <= snap_ts]
    return valid[-1]

print("Reader @ TS=3:", read_snapshot(3), "| Reader @ TS=6:", read_snapshot(6))`,
            expectedOutput: 'Reader @ TS=3: 100 | Reader @ TS=6: 250',
            whyItWorks: 'Under MVCC, a reader starting at `TS=3` sees the committed `100` version even while a writer commits `250` at `TS=5`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'Strict 2PL', meaning: 'Holds Exclusive locks until Commit/Abort -> prevents cascading aborts' },
          { symbol: 'Wait-Die / Wound-Wait', meaning: 'Timestamp-ordered deadlock prevention (young keeps TS on restart!)' },
          { symbol: 'IS / IX / SIX', meaning: 'Intention locks for fast Multiple Granularity (DB -> Table -> Row)' },
          { symbol: 'MVCC / Snapshot', meaning: 'Writers keep version chains so readers never block writers' },
        ],
        rememberHook: 'Strict 2PL holds X-locks to Commit; **Wait-Die**: Old waits, Young dies; **Wound-Wait**: Old wounds Young; **MVCC**: Readers never block writers!',
        checkQuestion: 'Why must a restarted transaction in Wait-Die keep its ORIGINAL timestamp instead of getting a fresh one, and how does MVCC keep readers unblocked? Ready for Topic 4?',
      },
      {
        title: '4. WAL, ARIES 3-Pass Recovery & NoSQL Families',
        subtopics: [
          'Steal / No-Force Buffer Policy',
          'Write-Ahead Logging (WAL) Rule',
          'ARIES Phase 1: Analysis (Checkpoint + DPT)',
          'ARIES Phase 2: Redo (PageLSN) & Phase 3: Undo (CLRs)',
          '4 NoSQL Families (KV, Column, Document, Graph)',
        ],
        analogy:
          '**Write-Ahead Logging (WAL)** writes edits into a sequential crash-proof diary **BEFORE** overwriting actual DB pages on disk — so even if power dies mid-update, **ARIES** knows exactly what to **Redo** and what to **Undo**!',
        explanation:
          'High-speed databases use a **Steal / No-Force** buffer policy: dirty uncommitted pages may be written to disk (`Steal`), and committed pages don\'t have to flush to disk immediately (`No-Force`) as long as the **WAL** log record hits disk first! After a crash, **ARIES** recovers in three exact passes. First, **Analysis** scans forward from the last Checkpoint to rebuild the Active Transaction Table and Dirty Page Table (`RecLSN`). Second, **Redo** repeats history forward from the smallest `RecLSN`, skipping any page whose `PageLSN >= log.LSN` (idempotent!). Third, **Undo** rolls back active uncommitted loser transactions backward, writing **CLRs** (Compensation Log Records) so even a crash during recovery never repeats undo work. Beyond SQL, **NoSQL** scales horizontally via **Key-Value** (`Redis`), **Column-Family** (`Cassandra`), **Document** (`MongoDB`), and **Graph** (`Neo4j`).',
        snippet: `aries_phases = ["Analysis (find losers + DPT)", "Redo (repeat history via PageLSN)", "Undo (rollback losers + log CLRs)"]
nosql_map = {"Key-Value": "Redis", "Column": "Cassandra", "Document": "MongoDB", "Graph": "Neo4j"}
print(aries_phases[0], "| Graph DB:", nosql_map["Graph"])`,
        examples: [
          {
            label: 'Normal: Choosing Between the 4 NoSQL Data Models',
            code: `def pick_nosql(workload):
    return {
        "session_cache": "Key-Value (Redis)",
        "time_series_wide": "Column-Family (Cassandra)",
        "nested_json_catalog": "Document (MongoDB)",
        "social_shortest_path": "Graph (Neo4j)",
    }[workload]

print(pick_nosql("nested_json_catalog"), "|", pick_nosql("social_shortest_path"))`,
            expectedOutput: 'Document (MongoDB) | Graph (Neo4j)',
            whyItWorks: 'Document stores index flexible JSON schemas naturally, whereas Graph stores traverse multi-hop relationships in `O(degree)` without joins.',
          },
          {
            label: 'Edge/Trap: ARIES Redo Idempotency Check (PageLSN >= log.LSN)',
            code: `page_lsn = 50
log_records = [(40, "SET x=1"), (50, "SET x=2"), (60, "SET x=3")]
reapplied = [lsn for lsn, _ in log_records if page_lsn < lsn]
print("Skipped <=50, Reapplied:", reapplied)`,
            expectedOutput: 'Skipped <=50, Reapplied: [60]',
            whyItWorks: 'Because `PageLSN == 50` proves logs `40` and `50` already reached the disk page before the crash, Redo only reapplies `LSN 60`.',
          },
          {
            label: 'Real Mini-Scenario: Mini ARIES 3-Pass Crash Recovery Simulation',
            code: `logs = [
    (1, "T1", "W", "A", 10, 20),
    (2, "T2", "W", "B", 50, 99),
    (3, "T1", "COMMIT", None, None, None),
]
# Analysis: T1 committed, T2 is an active loser!
# Redo: apply all writes -> A=20, B=99
state = {"A": 10, "B": 50}
losers = {"T1", "T2"}
for _, tx, op, k, old, new in logs:
    if op == "W": state[k] = new
    elif op == "COMMIT": losers.discard(tx)
# Undo losers backwards:
for _, tx, op, k, old, new in reversed(logs):
    if tx in losers and op == "W": state[k] = old
print("Recovered:", state, "| Undone TXs:", sorted(losers))`,
            expectedOutput: "Recovered: {'A': 20, 'B': 50} | Undone TXs: ['T2']",
            whyItWorks: 'Analysis identifies `T2` as uncommitted, Redo repeats all logged writes (`A=20, B=99`), and Undo reverses `T2` back to `B=50` while keeping committed `T1`.',
          },
        ],
        symbolBreakdown: [
          { symbol: 'WAL (Write-Ahead Log)', meaning: 'Must flush undo/redo log records to disk BEFORE dirty data page writes' },
          { symbol: 'ARIES Analysis/Redo/Undo', meaning: 'Reconstructs state -> replays history idempotently -> rolls back uncommitted' },
          { symbol: 'CLR', meaning: 'Compensation Log Record written during Undo so recovery is crash-safe' },
          { symbol: '4 NoSQL Models', meaning: 'Key-Value (Redis), Column (Cassandra), Document (MongoDB), Graph (Neo4j)' },
        ],
        rememberHook: 'WAL = Log to disk BEFORE Data page! ARIES = **Analysis -> Redo -> Undo** (exact order!); `PageLSN >= log.LSN` skips Redo.',
        checkQuestion: 'Why does ARIES Redo repeat history even for loser transactions before Undo rolls them back, and when do you pick Graph vs Document NoSQL? Ready for Memory Trace & Lab 49?',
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
