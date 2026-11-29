import { AnimatedProofQuestion } from './ch2SectionC2024Solutions';

export const ch2SectionD2025Solutions: AnimatedProofQuestion[] = [
  {
    number: 7,
    year: 2025,
    section: 'Section (D)',
    questionText:
      'Prove that $\\dfrac{1}{1 \\cdot 3} + \\dfrac{1}{3 \\cdot 5} + \\dfrac{1}{5 \\cdot 7} + \\cdots + \\dfrac{1}{(2n - 1)(2n + 1)} = \\dfrac{n}{2n + 1}$ for all natural numbers $n$ by the use of the mathematical induction principle. (2025)',
    lines: [
      {
        id: 'd2025-q7-1',
        kind: 'text',
        content: 'Let $P(n)$ denote the statement',
      },
      {
        id: 'd2025-q7-2',
        kind: 'math',
        content:
          '\\frac{1}{1 \\cdot 3} + \\frac{1}{3 \\cdot 5} + \\cdots + \\frac{1}{(2n - 1)(2n + 1)} = \\frac{n}{2n + 1}.',
      },
      {
        id: 'd2025-q7-3',
        kind: 'text',
        content: '**(1)** For $n = 1$,',
      },
      {
        id: 'd2025-q7-4',
        kind: 'math',
        indent: true,
        content: '\\text{L.H.S.} = \\frac{1}{1 \\cdot 3} = \\frac{1}{3},',
      },
      {
        id: 'd2025-q7-5',
        kind: 'math',
        indent: true,
        content: '\\text{R.H.S.} = \\frac{1}{2 \\cdot 1 + 1} = \\frac{1}{3}.',
      },
      {
        id: 'd2025-q7-6',
        kind: 'math',
        indent: true,
        content: '\\therefore \\quad \\text{L.H.S.} = \\text{R.H.S.}',
      },
      {
        id: 'd2025-q7-7',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = 1$.',
      },
      {
        id: 'd2025-q7-8',
        kind: 'text',
        content: '**(2)** Assume that the statement is true for $n = k$, that is,',
      },
      {
        id: 'd2025-q7-9',
        kind: 'math',
        indent: true,
        content:
          '\\frac{1}{1 \\cdot 3} + \\cdots + \\frac{1}{(2k - 1)(2k + 1)} = \\frac{k}{2k + 1}.',
      },
      {
        id: 'd2025-q7-10',
        kind: 'text',
        indent: true,
        content:
          'We will show that the statement is true for $n = k + 1$, that is, we have to show that',
      },
      {
        id: 'd2025-q7-11',
        kind: 'math',
        indent: true,
        content:
          '\\frac{1}{1 \\cdot 3} + \\cdots + \\frac{1}{(2k - 1)(2k + 1)} + \\frac{1}{(2k + 1)(2k + 3)} = \\frac{k + 1}{2k + 3}.',
      },
      {
        id: 'd2025-q7-12',
        kind: 'text',
        indent: true,
        content: 'It is proved that',
      },
      {
        id: 'd2025-q7-13',
        kind: 'math',
        indent: true,
        content:
          '\\frac{1}{1 \\cdot 3} + \\cdots + \\frac{1}{(2k - 1)(2k + 1)} + \\frac{1}{(2k + 1)(2k + 3)} = \\frac{k}{2k + 1} + \\frac{1}{(2k + 1)(2k + 3)}',
      },
      {
        id: 'd2025-q7-14',
        kind: 'math',
        indent: true,
        content: '= \\frac{k(2k + 3) + 1}{(2k + 1)(2k + 3)}',
      },
      {
        id: 'd2025-q7-15',
        kind: 'math',
        indent: true,
        content: '= \\frac{2k^2 + 3k + 1}{(2k + 1)(2k + 3)}',
      },
      {
        id: 'd2025-q7-16',
        kind: 'math',
        indent: true,
        content: '= \\frac{(k + 1)(2k + 1)}{(2k + 1)(2k + 3)}',
      },
      {
        id: 'd2025-q7-17',
        kind: 'math',
        indent: true,
        content: '= \\frac{k + 1}{2k + 3}.',
      },
      {
        id: 'd2025-q7-18',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = k + 1$.',
      },
      {
        id: 'd2025-q7-19',
        kind: 'text',
        content:
          '**(3)** Hence, by the principle of mathematical induction, the statement $P(n)$ is true for all natural numbers $n$.',
      },
    ],
  },
  {
    number: 8,
    year: 2025,
    section: 'Section (D)',
    questionText:
      'Prove that $1 + \\dfrac{1}{1 + 2} + \\dfrac{1}{1 + 2 + 3} + \\cdots + \\dfrac{1}{1 + 2 + 3 + \\cdots + n} = \\dfrac{2n}{n + 1}$ for all natural numbers $n$ by the use of the mathematical induction principle. (2025)',
    lines: [
      {
        id: 'd2025-q8-1',
        kind: 'text',
        content: 'Let $P(n)$ denote the statement',
      },
      {
        id: 'd2025-q8-2',
        kind: 'math',
        content:
          '1 + \\frac{1}{1 + 2} + \\frac{1}{1 + 2 + 3} + \\cdots + \\frac{1}{1 + 2 + \\cdots + n} = \\frac{2n}{n + 1}.',
      },
      {
        id: 'd2025-q8-3',
        kind: 'text',
        content: '**(1)** For $n = 1$,',
      },
      {
        id: 'd2025-q8-4',
        kind: 'math',
        indent: true,
        content: '\\text{L.H.S.} = 1,',
      },
      {
        id: 'd2025-q8-5',
        kind: 'math',
        indent: true,
        content: '\\text{R.H.S.} = \\frac{2 \\cdot 1}{1 + 1} = 1.',
      },
      {
        id: 'd2025-q8-6',
        kind: 'math',
        indent: true,
        content: '\\therefore \\quad \\text{L.H.S.} = \\text{R.H.S.}',
      },
      {
        id: 'd2025-q8-7',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = 1$.',
      },
      {
        id: 'd2025-q8-8',
        kind: 'text',
        content: '**(2)** Assume that the statement is true for $n = k$, that is,',
      },
      {
        id: 'd2025-q8-9',
        kind: 'math',
        indent: true,
        content: '1 + \\frac{1}{1 + 2} + \\cdots + \\frac{1}{1 + 2 + \\cdots + k} = \\frac{2k}{k + 1}.',
      },
      {
        id: 'd2025-q8-10',
        kind: 'text',
        indent: true,
        content:
          'We will show that the statement is true for $n = k + 1$, that is, we have to show that',
      },
      {
        id: 'd2025-q8-11',
        kind: 'math',
        indent: true,
        content:
          '1 + \\frac{1}{1 + 2} + \\cdots + \\frac{1}{1 + 2 + \\cdots + k} + \\frac{1}{1 + 2 + \\cdots + k + (k + 1)} = \\frac{2(k + 1)}{k + 2}.',
      },
      {
        id: 'd2025-q8-12',
        kind: 'text',
        indent: true,
        content: 'It is proved that',
      },
      {
        id: 'd2025-q8-13',
        kind: 'math',
        indent: true,
        content:
          '1 + \\frac{1}{1 + 2} + \\cdots + \\frac{1}{1 + 2 + \\cdots + k} + \\frac{1}{1 + 2 + \\cdots + k + (k + 1)} = \\frac{2k}{k + 1} + \\frac{1}{1 + 2 + \\cdots + k + (k + 1)}',
      },
      {
        id: 'd2025-q8-14',
        kind: 'math',
        indent: true,
        content: '= \\frac{2k}{k + 1} + \\frac{2}{(k + 1)(k + 2)}',
      },
      {
        id: 'd2025-q8-15',
        kind: 'math',
        indent: true,
        content: '= \\frac{2k(k + 2) + 2}{(k + 1)(k + 2)}',
      },
      {
        id: 'd2025-q8-16',
        kind: 'math',
        indent: true,
        content: '= \\frac{2k^2 + 4k + 2}{(k + 1)(k + 2)}',
      },
      {
        id: 'd2025-q8-17',
        kind: 'math',
        indent: true,
        content: '= \\frac{2(k + 1)^2}{(k + 1)(k + 2)}',
      },
      {
        id: 'd2025-q8-18',
        kind: 'math',
        indent: true,
        content: '= \\frac{2(k + 1)}{k + 2}.',
      },
      {
        id: 'd2025-q8-19',
        kind: 'text',
        indent: true,
        content:
          '**Note.** The denominator $1 + 2 + \\cdots + (k + 1)$ is an AP. Using $S_n = \\frac{n}{2}(a + L)$ with $a = 1$, $L = k + 1$, and $n = k + 1$,',
      },
      {
        id: 'd2025-q8-20',
        kind: 'math',
        indent: true,
        content:
          '1 + 2 + \\cdots + (k + 1) = S_{k+1} = \\frac{k + 1}{2}\\big(1 + (k + 1)\\big) = \\frac{(k + 1)(k + 2)}{2}.',
      },
      {
        id: 'd2025-q8-21',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = k + 1$.',
      },
      {
        id: 'd2025-q8-22',
        kind: 'text',
        content:
          '**(3)** Hence, by the principle of mathematical induction, the statement $P(n)$ is true for all natural numbers $n$.',
      },
    ],
  },
  {
    number: 9,
    year: 2025,
    section: 'Section (D)',
    questionText:
      'Prove that $\\dfrac{1}{3} + \\dfrac{1}{9} + \\dfrac{1}{27} + \\cdots + \\dfrac{1}{3^n} = \\dfrac{3^n - 1}{2(3^n)}$ for all natural numbers $n$, by using the principle of the mathematical induction. (2025)',
    lines: [
      {
        id: 'd2025-q9-1',
        kind: 'text',
        content: 'Let $P(n)$ denote the statement',
      },
      {
        id: 'd2025-q9-2',
        kind: 'math',
        content:
          '\\frac{1}{3} + \\frac{1}{3^2} + \\cdots + \\frac{1}{3^n} = \\frac{3^n - 1}{2 \\cdot 3^n}.',
      },
      {
        id: 'd2025-q9-3',
        kind: 'text',
        content: '**(1)** For $n = 1$,',
      },
      {
        id: 'd2025-q9-4',
        kind: 'math',
        indent: true,
        content: '\\text{L.H.S.} = \\frac{1}{3},',
      },
      {
        id: 'd2025-q9-5',
        kind: 'math',
        indent: true,
        content: '\\text{R.H.S.} = \\frac{3^1 - 1}{2 \\cdot 3^1} = \\frac{1}{3}.',
      },
      {
        id: 'd2025-q9-6',
        kind: 'math',
        indent: true,
        content: '\\therefore \\quad \\text{L.H.S.} = \\text{R.H.S.}',
      },
      {
        id: 'd2025-q9-7',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = 1$.',
      },
      {
        id: 'd2025-q9-8',
        kind: 'text',
        content: '**(2)** Assume that the statement is true for $n = k$, that is,',
      },
      {
        id: 'd2025-q9-9',
        kind: 'math',
        indent: true,
        content:
          '\\frac{1}{3} + \\frac{1}{3^2} + \\cdots + \\frac{1}{3^k} = \\frac{3^k - 1}{2 \\cdot 3^k}.',
      },
      {
        id: 'd2025-q9-10',
        kind: 'text',
        indent: true,
        content:
          'We will show that the statement is true for $n = k + 1$, that is, we have to show that',
      },
      {
        id: 'd2025-q9-11',
        kind: 'math',
        indent: true,
        content:
          '\\frac{1}{3} + \\frac{1}{3^2} + \\cdots + \\frac{1}{3^k} + \\frac{1}{3^{k+1}} = \\frac{3^{k+1} - 1}{2 \\cdot 3^{k+1}}.',
      },
      {
        id: 'd2025-q9-12',
        kind: 'text',
        indent: true,
        content: 'It is proved that',
      },
      {
        id: 'd2025-q9-13',
        kind: 'math',
        indent: true,
        content:
          '\\frac{1}{3} + \\frac{1}{3^2} + \\cdots + \\frac{1}{3^k} + \\frac{1}{3^{k+1}} = \\frac{3^k - 1}{2 \\cdot 3^k} + \\frac{1}{3^{k+1}}',
      },
      {
        id: 'd2025-q9-14',
        kind: 'math',
        indent: true,
        content: '= \\frac{3(3^k - 1) + 2}{2 \\cdot 3^{k+1}}',
      },
      {
        id: 'd2025-q9-15',
        kind: 'math',
        indent: true,
        content: '= \\frac{3^{k+1} - 1}{2 \\cdot 3^{k+1}}.',
      },
      {
        id: 'd2025-q9-16',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = k + 1$.',
      },
      {
        id: 'd2025-q9-17',
        kind: 'text',
        content:
          '**(3)** Hence, by the principle of mathematical induction, the statement $P(n)$ is true for all natural numbers $n$.',
      },
    ],
  },
  {
    number: 10,
    year: 2025,
    section: 'Section (D)',
    questionText:
      'Prove that $1^3 + 3^3 + 5^3 + \\cdots + (2n - 1)^3 = n^2(2n^2 - 1)$ for all natural numbers $n$ by the use of the mathematical induction principle. (2025)',
    lines: [
      {
        id: 'd2025-q10-1',
        kind: 'text',
        content: 'Let $P(n)$ denote the statement $1^3 + 3^3 + \\cdots + (2n - 1)^3 = n^2(2n^2 - 1)$.',
      },
      {
        id: 'd2025-q10-2',
        kind: 'text',
        content: '**(1)** For $n = 1$,',
      },
      {
        id: 'd2025-q10-3',
        kind: 'math',
        indent: true,
        content: '\\text{L.H.S.} = 1^3 = 1,',
      },
      {
        id: 'd2025-q10-4',
        kind: 'math',
        indent: true,
        content: '\\text{R.H.S.} = 1^2\\big(2(1)^2 - 1\\big) = 1.',
      },
      {
        id: 'd2025-q10-5',
        kind: 'math',
        indent: true,
        content: '\\therefore \\quad \\text{L.H.S.} = \\text{R.H.S.}',
      },
      {
        id: 'd2025-q10-6',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = 1$.',
      },
      {
        id: 'd2025-q10-7',
        kind: 'text',
        content: '**(2)** Assume that the statement is true for $n = k$, that is,',
      },
      {
        id: 'd2025-q10-8',
        kind: 'math',
        indent: true,
        content: '1^3 + 3^3 + \\cdots + (2k - 1)^3 = k^2(2k^2 - 1).',
      },
      {
        id: 'd2025-q10-9',
        kind: 'text',
        indent: true,
        content:
          'We will show that the statement is true for $n = k + 1$, that is, we have to show that',
      },
      {
        id: 'd2025-q10-10',
        kind: 'math',
        indent: true,
        content:
          '1^3 + 3^3 + \\cdots + (2k - 1)^3 + (2k + 1)^3 = (k + 1)^2\\big(2(k + 1)^2 - 1\\big).',
      },
      {
        id: 'd2025-q10-11',
        kind: 'text',
        indent: true,
        content: 'It is proved that',
      },
      {
        id: 'd2025-q10-12',
        kind: 'math',
        indent: true,
        content:
          '1^3 + 3^3 + \\cdots + (2k - 1)^3 + (2k + 1)^3 = k^2(2k^2 - 1) + (2k + 1)^3',
      },
      {
        id: 'd2025-q10-13',
        kind: 'math',
        indent: true,
        content: '= k^2(2k^2 - 1) + (8k^3 + 12k^2 + 6k + 1)',
      },
      {
        id: 'd2025-q10-14',
        kind: 'math',
        indent: true,
        content: '= 2k^4 - k^2 + 8k^3 + 12k^2 + 6k + 1',
      },
      {
        id: 'd2025-q10-15',
        kind: 'math',
        indent: true,
        content: '= 2k^4 + 8k^3 + 11k^2 + 6k + 1',
      },
      {
        id: 'd2025-q10-16',
        kind: 'math',
        indent: true,
        content: '= 2k^2(k^2 + 2k + 1) + 4k(k^2 + 2k + 1) + (k^2 + 2k + 1)',
      },
      {
        id: 'd2025-q10-17',
        kind: 'math',
        indent: true,
        content: '= (k^2 + 2k + 1)(2k^2 + 4k + 1)',
      },
      {
        id: 'd2025-q10-18',
        kind: 'math',
        indent: true,
        content: '= (k + 1)^2(2k^2 + 4k + 1)',
      },
      {
        id: 'd2025-q10-19',
        kind: 'math',
        indent: true,
        content: '= (k + 1)^2\\big(2(k + 1)^2 - 1\\big).',
      },
      {
        id: 'd2025-q10-20',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = k + 1$.',
      },
      {
        id: 'd2025-q10-21',
        kind: 'text',
        content:
          '**(3)** Hence, by the principle of mathematical induction, the statement $P(n)$ is true for all natural numbers $n$.',
      },
    ],
  },
  {
    number: 11,
    year: 2025,
    section: 'Section (D)',
    questionText:
      'Prove that $2^2 + 4^2 + 6^2 + \\cdots + (2n)^2 = \\dfrac{2}{3}n(n + 1)(2n + 1)$ for all natural numbers $n$ by using the mathematical induction. (2025)',
    lines: [
      {
        id: 'd2025-q11-1',
        kind: 'text',
        content: 'Let $P(n)$ denote the statement',
      },
      {
        id: 'd2025-q11-2',
        kind: 'math',
        content: '2^2 + 4^2 + \\cdots + (2n)^2 = \\frac{2}{3}n(n + 1)(2n + 1).',
      },
      {
        id: 'd2025-q11-3',
        kind: 'text',
        content: '**(1)** For $n = 1$,',
      },
      {
        id: 'd2025-q11-4',
        kind: 'math',
        indent: true,
        content: '\\text{L.H.S.} = 2^2 = 4,',
      },
      {
        id: 'd2025-q11-5',
        kind: 'math',
        indent: true,
        content: '\\text{R.H.S.} = \\frac{2}{3}(1)(1 + 1)(2 \\cdot 1 + 1) = 4.',
      },
      {
        id: 'd2025-q11-6',
        kind: 'math',
        indent: true,
        content: '\\therefore \\quad \\text{L.H.S.} = \\text{R.H.S.}',
      },
      {
        id: 'd2025-q11-7',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = 1$.',
      },
      {
        id: 'd2025-q11-8',
        kind: 'text',
        content: '**(2)** Assume that the statement is true for $n = k$, that is,',
      },
      {
        id: 'd2025-q11-9',
        kind: 'math',
        indent: true,
        content: '2^2 + 4^2 + \\cdots + (2k)^2 = \\frac{2}{3}k(k + 1)(2k + 1).',
      },
      {
        id: 'd2025-q11-10',
        kind: 'text',
        indent: true,
        content:
          'We will show that the statement is true for $n = k + 1$, that is, we have to show that',
      },
      {
        id: 'd2025-q11-11',
        kind: 'math',
        indent: true,
        content:
          '2^2 + 4^2 + \\cdots + (2k)^2 + (2k + 2)^2 = \\frac{2}{3}(k + 1)(k + 2)(2k + 3).',
      },
      {
        id: 'd2025-q11-12',
        kind: 'text',
        indent: true,
        content: 'It is proved that',
      },
      {
        id: 'd2025-q11-13',
        kind: 'math',
        indent: true,
        content:
          '2^2 + 4^2 + \\cdots + (2k)^2 + (2k + 2)^2 = \\frac{2}{3}k(k + 1)(2k + 1) + 4(k + 1)^2',
      },
      {
        id: 'd2025-q11-14',
        kind: 'math',
        indent: true,
        content: '= \\frac{2}{3}(k + 1)\\big(k(2k + 1) + 6(k + 1)\\big)',
      },
      {
        id: 'd2025-q11-15',
        kind: 'math',
        indent: true,
        content: '= \\frac{2}{3}(k + 1)(2k^2 + 7k + 6)',
      },
      {
        id: 'd2025-q11-16',
        kind: 'math',
        indent: true,
        content: '= \\frac{2}{3}(k + 1)(k + 2)(2k + 3).',
      },
      {
        id: 'd2025-q11-17',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = k + 1$.',
      },
      {
        id: 'd2025-q11-18',
        kind: 'text',
        content:
          '**(3)** Hence, by the principle of mathematical induction, the statement $P(n)$ is true for all natural numbers $n$.',
      },
    ],
  },
  {
    number: 12,
    year: 2025,
    section: 'Section (D)',
    questionText:
      'Show by the principle of mathematical induction that $2^{2n-1} + 5^{2n-1}$ is divisible by $7$ for all natural numbers $n$. (2025)',
    lines: [
      {
        id: 'd2025-q12-1',
        kind: 'text',
        content: 'Let $P(n)$ denote the statement that $2^{2n-1} + 5^{2n-1}$ is divisible by $7$.',
      },
      {
        id: 'd2025-q12-2',
        kind: 'subheading',
        content: 'Method 1',
      },
      {
        id: 'd2025-q12-3',
        kind: 'text',
        content: '**(1)** For $n = 1$,',
      },
      {
        id: 'd2025-q12-4',
        kind: 'math',
        indent: true,
        content: '2^{2(1)-1} + 5^{2(1)-1} = 2 + 5 = 7 = 7 \\cdot 1.',
      },
      {
        id: 'd2025-q12-5',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = 1$.',
      },
      {
        id: 'd2025-q12-6',
        kind: 'text',
        content: '**(2)** Assume that the statement is true for $n = k$, that is,',
      },
      {
        id: 'd2025-q12-7',
        kind: 'math',
        indent: true,
        content: '2^{2k-1} + 5^{2k-1} = 7m \\text{ for some integer } m.',
      },
      {
        id: 'd2025-q12-8',
        kind: 'text',
        indent: true,
        content:
          'We will show that the statement is true for $n = k + 1$, that is, we have to show that $2^{2(k+1)-1} + 5^{2(k+1)-1}$ is divisible by $7$. It is proved that',
      },
      {
        id: 'd2025-q12-9',
        kind: 'math',
        indent: true,
        content: '2^{2(k+1)-1} + 5^{2(k+1)-1} = 4 \\cdot 2^{2k-1} + 25 \\cdot 5^{2k-1}',
      },
      {
        id: 'd2025-q12-10',
        kind: 'math',
        indent: true,
        content: '= 4(2^{2k-1} + 5^{2k-1}) + 21 \\cdot 5^{2k-1}',
      },
      {
        id: 'd2025-q12-11',
        kind: 'math',
        indent: true,
        content: '= 4(7m) + 21 \\cdot 5^{2k-1}',
      },
      {
        id: 'd2025-q12-12',
        kind: 'math',
        indent: true,
        content: '= 7(4m + 3 \\cdot 5^{2k-1}).',
      },
      {
        id: 'd2025-q12-13',
        kind: 'text',
        indent: true,
        content:
          'Since $4m + 3 \\cdot 5^{2k-1}$ is an integer, the expression is divisible by $7$. So, the statement is true for $n = k + 1$.',
      },
      {
        id: 'd2025-q12-14',
        kind: 'text',
        content:
          '**(3)** Hence, by the principle of mathematical induction, the statement $P(n)$ is true for all natural numbers $n$.',
      },
      {
        id: 'd2025-q12-15',
        kind: 'subheading',
        content: 'Method 2',
      },
      {
        id: 'd2025-q12-16',
        kind: 'text',
        content: '**(1)** For $n = 1$,',
      },
      {
        id: 'd2025-q12-17',
        kind: 'text',
        indent: true,
        content: '$2^{2(1)-1} + 5^{2(1)-1} = 2 + 5 = 7$, which is divisible by $7$.',
      },
      {
        id: 'd2025-q12-18',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = 1$.',
      },
      {
        id: 'd2025-q12-19',
        kind: 'text',
        content: '**(2)** Assume that the statement is true for $n = k$, that is,',
      },
      {
        id: 'd2025-q12-20',
        kind: 'math',
        indent: true,
        content: '2^{2k-1} + 5^{2k-1} \\text{ is divisible by } 7.',
      },
      {
        id: 'd2025-q12-21',
        kind: 'text',
        indent: true,
        content:
          'We will show that the statement is true for $n = k + 1$, that is, we have to show that $2^{2(k+1)-1} + 5^{2(k+1)-1}$ is divisible by $7$. It is proved that',
      },
      {
        id: 'd2025-q12-22',
        kind: 'math',
        indent: true,
        content: '2^{2(k+1)-1} + 5^{2(k+1)-1} = 4 \\cdot 2^{2k-1} + 25 \\cdot 5^{2k-1}',
      },
      {
        id: 'd2025-q12-23',
        kind: 'math',
        indent: true,
        content: '= 4(2^{2k-1} + 5^{2k-1}) + 21 \\cdot 5^{2k-1}.',
      },
      {
        id: 'd2025-q12-24',
        kind: 'text',
        indent: true,
        content:
          'Since both $4(2^{2k-1} + 5^{2k-1})$ and $21 \\cdot 5^{2k-1}$ are divisible by $7$, their sum is also divisible by $7$. So, the statement is true for $n = k + 1$.',
      },
      {
        id: 'd2025-q12-25',
        kind: 'text',
        content:
          '**(3)** Hence, by the principle of mathematical induction, the statement $P(n)$ is true for all natural numbers $n$.',
      },
    ],
  },
  {
    number: 13,
    year: 2025,
    section: 'Section (D)',
    questionText:
      'Use the mathematical induction principle to prove that $3^n - 1$ is divisible by $2$ for all natural numbers $n$. (2025)',
    lines: [
      {
        id: 'd2025-q13-1',
        kind: 'text',
        content: 'Let $P(n)$ denote the statement that $3^n - 1$ is divisible by $2$.',
      },
      {
        id: 'd2025-q13-2',
        kind: 'subheading',
        content: 'Method 1',
      },
      {
        id: 'd2025-q13-3',
        kind: 'text',
        content: '**(1)** For $n = 1$,',
      },
      {
        id: 'd2025-q13-4',
        kind: 'math',
        indent: true,
        content: '3^1 - 1 = 2 = 2 \\cdot 1.',
      },
      {
        id: 'd2025-q13-5',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = 1$.',
      },
      {
        id: 'd2025-q13-6',
        kind: 'text',
        content: '**(2)** Assume that the statement is true for $n = k$, that is,',
      },
      {
        id: 'd2025-q13-7',
        kind: 'math',
        indent: true,
        content: '3^k - 1 = 2m \\text{ for some integer } m.',
      },
      {
        id: 'd2025-q13-8',
        kind: 'text',
        indent: true,
        content:
          'We will show that the statement is true for $n = k + 1$, that is, we have to show that $3^{k+1} - 1$ is divisible by $2$. It is proved that',
      },
      {
        id: 'd2025-q13-9',
        kind: 'math',
        indent: true,
        content: '3^{k+1} - 1 = 3 \\cdot 3^k - 1',
      },
      {
        id: 'd2025-q13-10',
        kind: 'math',
        indent: true,
        content: '= 3(3^k - 1) + 2',
      },
      {
        id: 'd2025-q13-11',
        kind: 'math',
        indent: true,
        content: '= 3(2m) + 2',
      },
      {
        id: 'd2025-q13-12',
        kind: 'math',
        indent: true,
        content: '= 2(3m + 1).',
      },
      {
        id: 'd2025-q13-13',
        kind: 'text',
        indent: true,
        content:
          'Since $3m + 1$ is an integer, the expression is divisible by $2$. So, the statement is true for $n = k + 1$.',
      },
      {
        id: 'd2025-q13-14',
        kind: 'text',
        content:
          '**(3)** Hence, by the principle of mathematical induction, the statement $P(n)$ is true for all natural numbers $n$.',
      },
      {
        id: 'd2025-q13-15',
        kind: 'subheading',
        content: 'Method 2',
      },
      {
        id: 'd2025-q13-16',
        kind: 'text',
        content: '**(1)** For $n = 1$,',
      },
      {
        id: 'd2025-q13-17',
        kind: 'text',
        indent: true,
        content: '$3^1 - 1 = 3 - 1 = 2$, which is divisible by $2$.',
      },
      {
        id: 'd2025-q13-18',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = 1$.',
      },
      {
        id: 'd2025-q13-19',
        kind: 'text',
        content: '**(2)** Assume that the statement is true for $n = k$, that is,',
      },
      {
        id: 'd2025-q13-20',
        kind: 'math',
        indent: true,
        content: '3^k - 1 \\text{ is divisible by } 2.',
      },
      {
        id: 'd2025-q13-21',
        kind: 'text',
        indent: true,
        content:
          'We will show that the statement is true for $n = k + 1$, that is, we have to show that $3^{k+1} - 1$ is divisible by $2$. It is proved that',
      },
      {
        id: 'd2025-q13-22',
        kind: 'math',
        indent: true,
        content: '3^{k+1} - 1 = 3 \\cdot 3^k - 1',
      },
      {
        id: 'd2025-q13-23',
        kind: 'math',
        indent: true,
        content: '= 3(3^k - 1) + 2.',
      },
      {
        id: 'd2025-q13-24',
        kind: 'text',
        indent: true,
        content:
          'Since both $3(3^k - 1)$ and $2$ are divisible by $2$, their sum is also divisible by $2$. So, the statement is true for $n = k + 1$.',
      },
      {
        id: 'd2025-q13-25',
        kind: 'text',
        content:
          '**(3)** Hence, by the principle of mathematical induction, the statement $P(n)$ is true for all natural numbers $n$.',
      },
    ],
  },
  {
    number: 14,
    year: 2025,
    section: 'Section (D)',
    questionText:
      'Use the mathematical induction principle to prove that $n! > 3^n$ for all natural numbers $n \\ge 7$. (2025)',
    lines: [
      {
        id: 'd2025-q14-1',
        kind: 'text',
        content: 'Let $P(n)$ denote the statement $n! > 3^n$ for $n \\ge 7$.',
      },
      {
        id: 'd2025-q14-2',
        kind: 'text',
        content: '**(1)** For $n = 7$,',
      },
      {
        id: 'd2025-q14-3',
        kind: 'math',
        indent: true,
        content: '\\text{L.H.S.} = 7! = 5040,',
      },
      {
        id: 'd2025-q14-4',
        kind: 'math',
        indent: true,
        content: '\\text{R.H.S.} = 3^7 = 2187.',
      },
      {
        id: 'd2025-q14-5',
        kind: 'math',
        indent: true,
        content: '\\therefore \\quad \\text{L.H.S.} > \\text{R.H.S.}',
      },
      {
        id: 'd2025-q14-6',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = 7$.',
      },
      {
        id: 'd2025-q14-7',
        kind: 'text',
        content: '**(2)** Assume that the statement is true for $n = k$, where $k \\ge 7$, that is,',
      },
      {
        id: 'd2025-q14-8',
        kind: 'math',
        indent: true,
        content: 'k! > 3^k.',
      },
      {
        id: 'd2025-q14-9',
        kind: 'text',
        indent: true,
        content:
          'We will show that the statement is true for $n = k + 1$, that is, we have to show that $(k + 1)! > 3^{k+1}$. It is proved that',
      },
      {
        id: 'd2025-q14-10',
        kind: 'math',
        indent: true,
        content: '(k + 1)! = (k + 1)k!',
      },
      {
        id: 'd2025-q14-11',
        kind: 'math',
        indent: true,
        content: '> (k + 1)3^k',
      },
      {
        id: 'd2025-q14-12',
        kind: 'math',
        indent: true,
        content: '> 3 \\cdot 3^k \\quad (\\because k \\ge 7, \\; 3 < k + 1)',
      },
      {
        id: 'd2025-q14-13',
        kind: 'math',
        indent: true,
        content: '= 3^{k+1}.',
      },
      {
        id: 'd2025-q14-14',
        kind: 'text',
        indent: true,
        content: 'So, the statement is true for $n = k + 1$.',
      },
      {
        id: 'd2025-q14-15',
        kind: 'text',
        content:
          '**(3)** Hence, by the principle of mathematical induction, the statement $P(n)$ is true for all natural numbers $n \\ge 7$.',
      },
    ],
  },
];
