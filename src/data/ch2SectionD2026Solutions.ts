import { AnimatedProofQuestion } from './ch2SectionC2024Solutions';

export const ch2SectionD2026Solutions: AnimatedProofQuestion[] = [
  {
    number: 17,
    year: 2026,
    section: 'Section (D)',
    questionText:
      'Use the mathematical induction principle to prove that $4n < 2^n$ for all natural numbers $n \\ge 5$. (2026)',
    lines: [
      {
        id: 'd2026-q17-1',
        kind: 'text',
        content: 'Let $P(n)$ denote the statement $4n < 2^n$ for $n \\ge 5$.',
      },
      {
        id: 'd2026-q17-2',
        kind: 'text',
        content: '**(1)** For $n = 5$,',
      },
      {
        id: 'd2026-q17-3',
        kind: 'math',
        indent: true,
        content: '\\text{L.H.S.} = 4(5) = 20,',
      },
      {
        id: 'd2026-q17-4',
        kind: 'math',
        indent: true,
        content: '\\text{R.H.S.} = 2^5 = 32.',
      },
      {
        id: 'd2026-q17-5',
        kind: 'math',
        indent: true,
        content: '\\therefore \\quad \\text{L.H.S.} < \\text{R.H.S.}',
      },
      {
        id: 'd2026-q17-6',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = 5$.',
      },
      {
        id: 'd2026-q17-7',
        kind: 'text',
        content:
          '**(2)** Assume that the statement is true for $n = k$, where $k \\ge 5$, that is,',
      },
      {
        id: 'd2026-q17-8',
        kind: 'math',
        indent: true,
        content: '4k < 2^k.',
      },
      {
        id: 'd2026-q17-9',
        kind: 'text',
        indent: true,
        content:
          'We will show that the statement is true for $n = k + 1$, that is, we have to show that',
      },
      {
        id: 'd2026-q17-10',
        kind: 'math',
        indent: true,
        content: '4(k + 1) < 2^{k+1}.',
      },
      {
        id: 'd2026-q17-11',
        kind: 'text',
        indent: true,
        content: 'It is proved that',
      },
      {
        id: 'd2026-q17-12',
        kind: 'math',
        indent: true,
        content: '4(k + 1) = 4k + 4',
      },
      {
        id: 'd2026-q17-13',
        kind: 'math',
        indent: true,
        content: '< 2^k + 4',
      },
      {
        id: 'd2026-q17-14',
        kind: 'math',
        indent: true,
        content: '\\le 2^k + 2^k \\quad (\\because k \\ge 5, \\; 4 \\le 2^k)',
      },
      {
        id: 'd2026-q17-15',
        kind: 'math',
        indent: true,
        content: '= 2 \\cdot 2^k',
      },
      {
        id: 'd2026-q17-16',
        kind: 'math',
        indent: true,
        content: '= 2^{k+1}.',
      },
      {
        id: 'd2026-q17-17',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = k + 1$.',
      },
      {
        id: 'd2026-q17-18',
        kind: 'text',
        content:
          '**(3)** Hence, by the principle of mathematical induction, the statement $P(n)$ is true for all natural numbers $n \\ge 5$.',
      },
    ],
  },
  {
    number: 18,
    year: 2026,
    section: 'Section (D)',
    questionText:
      'Prove that $1^2 - 2^2 + 3^2 - 4^2 + \\cdots + (-1)^{n-1}n^2 = (-1)^{n-1}\\dfrac{n(n + 1)}{2}$ by using the mathematical induction principle for all natural numbers $n$. (2026)',
    lines: [
      {
        id: 'd2026-q18-1',
        kind: 'text',
        content: 'Let $P(n)$ denote the statement',
      },
      {
        id: 'd2026-q18-2',
        kind: 'math',
        content:
          '1^2 - 2^2 + 3^2 - \\cdots + (-1)^{n-1}n^2 = (-1)^{n-1}\\frac{n(n + 1)}{2}.',
      },
      {
        id: 'd2026-q18-3',
        kind: 'text',
        content: '**(1)** For $n = 1$,',
      },
      {
        id: 'd2026-q18-4',
        kind: 'math',
        indent: true,
        content: '\\text{L.H.S.} = 1^2 = 1,',
      },
      {
        id: 'd2026-q18-5',
        kind: 'math',
        indent: true,
        content: '\\text{R.H.S.} = (-1)^0 \\frac{1(1 + 1)}{2} = 1.',
      },
      {
        id: 'd2026-q18-6',
        kind: 'math',
        indent: true,
        content: '\\therefore \\quad \\text{L.H.S.} = \\text{R.H.S.}',
      },
      {
        id: 'd2026-q18-7',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = 1$.',
      },
      {
        id: 'd2026-q18-8',
        kind: 'text',
        content:
          '**(2)** Assume that the statement is true for $n = k$, where $k \\ge 1$, that is,',
      },
      {
        id: 'd2026-q18-9',
        kind: 'math',
        indent: true,
        content:
          '1^2 - 2^2 + \\cdots + (-1)^{k-1}k^2 = (-1)^{k-1}\\frac{k(k + 1)}{2}.',
      },
      {
        id: 'd2026-q18-10',
        kind: 'text',
        indent: true,
        content:
          'We will show that the statement is true for $n = k + 1$, that is, we have to show that',
      },
      {
        id: 'd2026-q18-11',
        kind: 'math',
        indent: true,
        content:
          '1^2 - 2^2 + \\cdots + (-1)^{k-1}k^2 + (-1)^k(k + 1)^2 = (-1)^k\\frac{(k + 1)(k + 2)}{2}.',
      },
      {
        id: 'd2026-q18-12',
        kind: 'text',
        indent: true,
        content: 'It is proved that',
      },
      {
        id: 'd2026-q18-13',
        kind: 'math',
        indent: true,
        content:
          '1^2 - 2^2 + \\cdots + (-1)^{k-1}k^2 + (-1)^k(k + 1)^2 = (-1)^{k-1}\\frac{k(k + 1)}{2} + (-1)^k(k + 1)^2',
      },
      {
        id: 'd2026-q18-14',
        kind: 'math',
        indent: true,
        content: '= (-1)^k\\left((k + 1)^2 - \\frac{k(k + 1)}{2}\\right)',
      },
      {
        id: 'd2026-q18-15',
        kind: 'math',
        indent: true,
        content: '= (-1)^k\\frac{2(k + 1)^2 - k(k + 1)}{2}',
      },
      {
        id: 'd2026-q18-16',
        kind: 'math',
        indent: true,
        content: '= (-1)^k\\frac{(k + 1)(k + 2)}{2}.',
      },
      {
        id: 'd2026-q18-17',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = k + 1$.',
      },
      {
        id: 'd2026-q18-18',
        kind: 'text',
        content:
          '**(3)** Hence, by the principle of mathematical induction, the statement $P(n)$ is true for all natural numbers $n$.',
      },
    ],
  },
  {
    number: 19,
    year: 2026,
    section: 'Section (D)',
    questionText:
      'Use the mathematical induction principle to prove that $x^{2n} - y^{2n}$ is divisible by $x + y$ for all natural numbers $n$. (2026)',
    lines: [
      {
        id: 'd2026-q19-1',
        kind: 'text',
        content:
          'Let $P(n)$ denote the statement that $x^{2n} - y^{2n}$ is divisible by $x + y$.',
      },
      {
        id: 'd2026-q19-2',
        kind: 'text',
        content: '**(1)** For $n = 1$,',
      },
      {
        id: 'd2026-q19-3',
        kind: 'math',
        indent: true,
        content: 'x^2 - y^2 = (x + y)(x - y).',
      },
      {
        id: 'd2026-q19-4',
        kind: 'text',
        indent: true,
        content:
          'Since $x^2 - y^2$ is divisible by $x + y$, the statement is true for $n = 1$.',
      },
      {
        id: 'd2026-q19-5',
        kind: 'text',
        content: '**(2)** Assume that the statement is true for $n = k$, that is,',
      },
      {
        id: 'd2026-q19-6',
        kind: 'math',
        indent: true,
        content: 'x^{2k} - y^{2k} \\text{ is divisible by } x + y.',
      },
      {
        id: 'd2026-q19-7',
        kind: 'text',
        indent: true,
        content:
          'We will show that the statement is true for $n = k + 1$, that is, we have to show that',
      },
      {
        id: 'd2026-q19-8',
        kind: 'math',
        indent: true,
        content: 'x^{2k+2} - y^{2k+2} \\text{ is divisible by } x + y.',
      },
      {
        id: 'd2026-q19-9',
        kind: 'text',
        indent: true,
        content: 'It is proved that',
      },
      {
        id: 'd2026-q19-10',
        kind: 'math',
        indent: true,
        content:
          'x^{2k+2} - y^{2k+2} = x^2 x^{2k} - x^2 y^{2k} + x^2 y^{2k} - y^{2k} y^2',
      },
      {
        id: 'd2026-q19-11',
        kind: 'math',
        indent: true,
        content: '= x^2(x^{2k} - y^{2k}) + y^{2k}(x^2 - y^2)',
      },
      {
        id: 'd2026-q19-12',
        kind: 'math',
        indent: true,
        content: '= x^2(x^{2k} - y^{2k}) + y^{2k}(x - y)(x + y).',
      },
      {
        id: 'd2026-q19-13',
        kind: 'text',
        indent: true,
        content:
          'Since both $x^2(x^{2k} - y^{2k})$ and $y^{2k}(x - y)(x + y)$ are divisible by $x + y$, their sum is also divisible by $x + y$. So, the statement is true for $n = k + 1$.',
      },
      {
        id: 'd2026-q19-14',
        kind: 'text',
        content:
          '**(3)** Hence, by the principle of mathematical induction, the statement $P(n)$ is true for all natural numbers $n \\ge 1$.',
      },
    ],
  },
  {
    number: 20,
    year: 2026,
    section: 'Section (D)',
    questionText:
      'Prove that $4n < n^2 - 5$ for all natural numbers $n \\ge 6$ by using the mathematical induction. (2026)',
    lines: [
      {
        id: 'd2026-q20-1',
        kind: 'text',
        content: 'Let $P(n)$ denote the statement $4n < n^2 - 5$ for $n \\ge 6$.',
      },
      {
        id: 'd2026-q20-2',
        kind: 'text',
        content: '**(1)** For $n = 6$,',
      },
      {
        id: 'd2026-q20-3',
        kind: 'math',
        indent: true,
        content: '\\text{L.H.S.} = 4(6) = 24,',
      },
      {
        id: 'd2026-q20-4',
        kind: 'math',
        indent: true,
        content: '\\text{R.H.S.} = 6^2 - 5 = 31.',
      },
      {
        id: 'd2026-q20-5',
        kind: 'math',
        indent: true,
        content: '\\therefore \\quad \\text{L.H.S.} < \\text{R.H.S.}',
      },
      {
        id: 'd2026-q20-6',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = 6$.',
      },
      {
        id: 'd2026-q20-7',
        kind: 'text',
        content:
          '**(2)** Assume that the statement is true for $n = k$, where $k \\ge 6$, that is,',
      },
      {
        id: 'd2026-q20-8',
        kind: 'math',
        indent: true,
        content: '4k < k^2 - 5.',
      },
      {
        id: 'd2026-q20-9',
        kind: 'text',
        indent: true,
        content:
          'We will show that the statement is true for $n = k + 1$, that is, we have to show that',
      },
      {
        id: 'd2026-q20-10',
        kind: 'math',
        indent: true,
        content: '4(k + 1) < (k + 1)^2 - 5.',
      },
      {
        id: 'd2026-q20-11',
        kind: 'text',
        indent: true,
        content: 'It is proved that',
      },
      {
        id: 'd2026-q20-12',
        kind: 'math',
        indent: true,
        content: '4(k + 1) = 4k + 4',
      },
      {
        id: 'd2026-q20-13',
        kind: 'math',
        indent: true,
        content: '< k^2 - 5 + 4 \\quad (\\because 4k < k^2 - 5)',
      },
      {
        id: 'd2026-q20-14',
        kind: 'math',
        indent: true,
        content: '= k^2 - 1',
      },
      {
        id: 'd2026-q20-15',
        kind: 'math',
        indent: true,
        content: '< k^2 + 2k - 4 \\quad (\\because k \\ge 6, \\; 2k - 4 > -1)',
      },
      {
        id: 'd2026-q20-16',
        kind: 'math',
        indent: true,
        content: '= (k + 1)^2 - 5.',
      },
      {
        id: 'd2026-q20-17',
        kind: 'text',
        indent: true,
        content:
          'Hence, $4(k + 1) < (k + 1)^2 - 5$, so the statement is true for $n = k + 1$.',
      },
      {
        id: 'd2026-q20-18',
        kind: 'text',
        content:
          '**(3)** Hence, by the principle of mathematical induction, the statement $P(n)$ is true for all natural numbers $n \\ge 6$.',
      },
    ],
  },
];
