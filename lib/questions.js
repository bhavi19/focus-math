// Generates questions based on type and difficulty
// difficulty: 'easy' | 'medium' | 'hard'

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randNonZero(min, max) {
  let n;
  do { n = rand(min, max); } while (n === 0);
  return n;
}

const RANGES = {
  easy:   { small: [1, 9],   med: [1, 12],  big: [2, 6]  },
  medium: { small: [2, 15],  med: [5, 30],  big: [2, 9]  },
  hard:   { small: [5, 25],  med: [10, 50], big: [3, 12] },
};

// ─── Arithmetic generators ──────────────────────────────────────────────────

function addQuestion(diff) {
  const [min, max] = RANGES[diff].med;
  const a = rand(min, max), b = rand(min, max);
  return { question: `${a} + ${b} = ?`, answer: a + b };
}

function subQuestion(diff) {
  const [min, max] = RANGES[diff].med;
  let a = rand(min, max), b = rand(min, max);
  if (b > a) [a, b] = [b, a];
  return { question: `${a} − ${b} = ?`, answer: a - b };
}

function mulQuestion(diff) {
  const [min, max] = RANGES[diff].big;
  const a = rand(min, max), b = rand(min, max);
  return { question: `${a} × ${b} = ?`, answer: a * b };
}

function divQuestion(diff) {
  const [min, max] = RANGES[diff].big;
  const b = randNonZero(min, max);
  const answer = rand(1, max);
  const a = b * answer;
  return { question: `${a} ÷ ${b} = ?`, answer };
}

// ─── Algebra generators ─────────────────────────────────────────────────────

function solveXAddition(diff) {
  // x + b = c  →  x = c - b
  const [min, max] = RANGES[diff].med;
  const x = rand(min, max);
  const b = rand(1, max);
  const c = x + b;
  const side = Math.random() > 0.5;
  return {
    question: side ? `x + ${b} = ${c}` : `${b} + x = ${c}`,
    answer: x,
  };
}

function solveXSubtraction(diff) {
  // x - b = c  →  x = c + b
  const [min, max] = RANGES[diff].med;
  const x = rand(min + 2, max);
  const b = rand(1, x - 1);
  const c = x - b;
  return { question: `x − ${b} = ${c}`, answer: x };
}

function solveXMultiplication(diff) {
  // a * x = c  →  x = c / a
  const [min, max] = RANGES[diff].big;
  const a = randNonZero(min, max);
  const x = rand(1, max);
  const c = a * x;
  return { question: `${a}x = ${c}`, answer: x };
}

function solveXLinear(diff) {
  // ax + b = c  →  x = (c - b) / a
  const [min, max] = RANGES[diff].big;
  const a = randNonZero(min, max);
  const x = rand(1, 10);
  const b = rand(1, max);
  const c = a * x + b;
  return { question: `${a}x + ${b} = ${c}`, answer: x };
}

// ─── Pool by type & difficulty ───────────────────────────────────────────────

const ARITHMETIC_GENERATORS = [addQuestion, subQuestion, mulQuestion, divQuestion];
const ALGEBRA_GENERATORS = [solveXAddition, solveXSubtraction, solveXMultiplication, solveXLinear];

export function generateQuestion(types, difficulty) {
  // types: array of 'arithmetic' | 'algebra'
  const pool = [];
  if (types.includes('arithmetic')) pool.push(...ARITHMETIC_GENERATORS);
  if (types.includes('algebra'))    pool.push(...ALGEBRA_GENERATORS);

  if (pool.length === 0) pool.push(...ARITHMETIC_GENERATORS);

  const gen = pool[Math.floor(Math.random() * pool.length)];
  return gen(difficulty);
}
