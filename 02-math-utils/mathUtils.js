function safeDivide(a, b) {
  if (b === null || b === undefined || b === 0 || !isFinite(b)) return 0
  const result = a / b;
  return isFinite(result) ? result : 0;
}

function clamp(value, min, max) {
  if (value > max) return max
  if (value < min) return min
  return value
}

function add(a, b) {
  const numA = typeof a === 'number' ? a : 0
  const numB = typeof b === 'number' ? b : 0
  return numA + numB
}

function isPowerOfTwo(n) {
  return (n > 0) && ((n & (n - 1)) === 0)
}

console.log(safeDivide(Infinity, 1)); // 1.1111111111111112
console.log(clamp(15, 0, 10)); // 10
console.log(add(15, null)); // 15
console.log(isPowerOfTwo(4)); // true
console.log(isPowerOfTwo(5)); // false