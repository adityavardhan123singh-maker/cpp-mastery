export interface TranslatedError {
  headline: string;
  explanation: string;
  fix: string;
  lineNumber?: number;
}

interface ErrorPattern {
  regex: RegExp;
  headline: string;
  explanation: string;
  fix: string;
}

const ERROR_PATTERNS: ErrorPattern[] = [
  {
    regex: /expected ';'|expected ';' after/i,
    headline: 'Missing Semicolon (;)',
    explanation: 'C++ statements and class/struct definitions must end with a semicolon.',
    fix: 'Check the highlighted line (or the line right above it) and add a trailing ";".',
  },
  {
    regex: /use of undeclared identifier '([^']+)'|'([^']+)' was not declared in this scope/i,
    headline: 'Undeclared Identifier',
    explanation: 'The compiler has not seen this variable, function, or type name yet.',
    fix: 'Check spelling, add the missing #include (or std:: prefix), or declare it before use.',
  },
  {
    regex: /undefined reference to/i,
    headline: 'Linker Error: Missing Definition',
    explanation: 'A function or symbol was declared, so compiling passed, but the linker could not find its body.',
    fix: 'Make sure the function has a matching implementation body and all .cpp files are compiled together.',
  },
  {
    regex: /cannot convert .* to .*|no viable conversion/i,
    headline: 'Type Mismatch',
    explanation: 'You are passing or assigning a value whose type does not match what is expected (e.g., int vs int*).',
    fix: 'Use & (address-of), * (dereference), or static_cast<TargetType>(...) intentionally.',
  },
  {
    regex: /no matching member function|no matching function for call to/i,
    headline: 'No Matching Overload',
    explanation: 'The arguments you passed do not match any available function or constructor signature.',
    fix: 'Check argument count, parameter types, and whether a const qualifier or explicit constructor applies.',
  },
  {
    regex: /uninitialized|is used uninitialized/i,
    headline: 'Uninitialized Variable Warning',
    explanation: 'Reading a local primitive before assigning it causes Undefined Behavior.',
    fix: 'Initialize every variable at declaration (e.g., int total = 0;).',
  },
  {
    regex: /overflow in expression|signed integer overflow/i,
    headline: 'Integer Overflow Detected',
    explanation: 'Arithmetic exceeded the 32-bit int range (~2.14e9).',
    fix: 'Promote an operand before multiplying: static_cast<long long>(a) * b or 1LL * a * b.',
  },
  {
    regex: /address of stack memory associated with local variable .* returned|returns address of local/i,
    headline: 'Dangling Pointer / Reference Returned',
    explanation: 'A local stack variable dies when the function returns, making its address invalid.',
    fix: 'Return the value directly (return x;) instead of returning &x or a local reference.',
  },
  {
    regex: /IndentationError:/i,
    headline: 'Python IndentationError',
    explanation: 'Python groups blocks (`if`, `for`, `def`) strictly by spaces—every line in the same block must align.',
    fix: 'Use consistent 4-space indentation after every colon `:` and remove accidental extra spaces.',
  },
  {
    regex: /SyntaxError:/i,
    headline: 'Python SyntaxError',
    explanation: 'Python encountered invalid syntax such as a missing colon `:`, unclosed quote/bracket, or `=` instead of `==`.',
    fix: 'Inspect the highlighted line (and the line directly above it) for missing `:`, `)`, or quotes.',
  },
  {
    regex: /NameError: name '([^']+)' is not defined/i,
    headline: 'Python NameError (Undefined Name)',
    explanation: 'You used a variable or function name before assigning it (or misspelled it—Python is case-sensitive).',
    fix: 'Check spelling/capitalization and assign or `import` the name before referencing it.',
  },
  {
    regex: /TypeError:/i,
    headline: 'Python TypeError',
    explanation: 'An operation was applied to incompatible types (e.g., adding string + int or indexing a non-subscriptable object).',
    fix: 'Convert types explicitly with `int()`, `float()`, or `str()`, or verify the object type.',
  },
  {
    regex: /ValueError:|IndexError:|KeyError:|ZeroDivisionError:/i,
    headline: 'Python Runtime Error',
    explanation: 'The code hit invalid input conversion, out-of-range list index, missing dictionary key, or division by zero.',
    fix: 'Validate `input()` format, list indices (`len(lst)`), dict `.get(key)`, or non-zero divisors.',
  },
];

export function translateCompilerError(rawOutput: string): TranslatedError | null {
  if (!rawOutput.trim()) return null;

  const cppMatch = rawOutput.match(/(?:main|account|[a-zA-Z0-9_]+)\.(?:cpp|hpp|h|cc):(\d+):/);
  const pyMatches = [...rawOutput.matchAll(/File\s+"main\.py",\s+line\s+(\d+)/g)];
  const lineNumber = cppMatch
    ? Number(cppMatch[1])
    : pyMatches.length > 0
      ? Number(pyMatches[pyMatches.length - 1][1])
      : undefined;

  for (const pattern of ERROR_PATTERNS) {
    if (pattern.regex.test(rawOutput)) {
      return {
        headline: pattern.headline,
        explanation: pattern.explanation,
        fix: pattern.fix,
        lineNumber,
      };
    }
  }

  if (/error:/i.test(rawOutput)) {
    return {
      headline: 'Compilation Error',
      explanation: 'Clang reported a syntax or type rule violation.',
      fix: 'Inspect the first "error:" line in the raw compiler output—fixing the first error often clears cascading errors below it.',
      lineNumber,
    };
  }

  return null;
}

export function detectLogicTraps(
  code: string,
  language: 'cpp' | 'python',
  expected: string,
  actual: string
): string[] {
  const traps: string[] = [];
  const normExp = expected.trim();
  const normAct = actual.trim();

  if (normExp && normAct && normExp.toLowerCase() === normAct.toLowerCase()) {
    traps.push(
      'Case or whitespace mismatch: your text matches ignoring capitalization/spacing — double-check exact spelling and spaces.'
    );
  } else if (
    normExp &&
    normAct &&
    normExp.replace(/\s+/g, '') === normAct.replace(/\s+/g, '')
  ) {
    traps.push(
      'Spacing or newline mismatch: your characters match, only spaces or line breaks differ.'
    );
  }

  if (normExp.includes('.') && !normAct.includes('.') && /\w\s*\/\s*\w/.test(code)) {
    traps.push(
      language === 'cpp'
        ? 'Integer division check: `a / b` on two `int` values drops decimals in C++. Try `static_cast<double>(a) / b` or `1.0 * a / b`.'
        : 'Floor vs float division check: `//` drops decimals while `/` keeps decimals in Python.'
    );
  }

  if (language === 'cpp') {
    if (/for\s*\([^;]*;[^;]*<=[^;]*\b(?:size\(\)|length|n|N)\b/.test(code)) {
      traps.push(
        'Possible off-by-one loop (`<=`): 0-indexed arrays/vectors run `0` to `n - 1` (`< n`, not `<= n`).'
      );
    }
    if (/cin\s*>>/.test(code) && /getline\s*\(/.test(code) && !/\.ignore\s*\(|ws\b/.test(code)) {
      traps.push(
        '`cin >>` leaves a trailing newline (`\\n`) in the buffer! Add `cin.ignore();` (or `cin >> ws`) before `getline()`.'
      );
    }
    if (/(?:if|while)\s*\([^=!<>()]*\s=\s[^=]/.test(code)) {
      traps.push(
        'Assignment inside condition (`=` instead of `==`): `if (x = 5)` assigns `5` instead of comparing.'
      );
    }
  } else {
    if (/def\s+\w+\([^)]*=\s*(?:\[\]|\{\})/.test(code)) {
      traps.push(
        'Mutable default argument (`=[]` or `={}`): shared across calls in Python! Default to `None` and create a fresh list inside the function.'
      );
    }
    if (/range\s*\([^,]+,\s*[^)]+\)/.test(code) && normExp && !normAct) {
      traps.push(
        'Check `range(start, stop)`: Python stops at `stop - 1` (remember stop is excluded).'
      );
    }
  }

  return traps.slice(0, 3);
}
