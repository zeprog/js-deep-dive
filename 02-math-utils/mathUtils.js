function safeDivide(a, b) {
  return !b ? 0 : a / b
}

function clamp(value, min, max) {
  return value > max ? max : min
}

function add(a, b) {
  if (a ?? b) {
    if (typeof a !== 'number') {
      a = 0
    }
    if (typeof b !== 'number') {
      b = 0
    }
    return a + b
  }
}

function isPowerOfTwo(n) {
  return (n > 0) && ((n & (n - 1)) === 0) ? true : false
}

console.log(safeDivide(10, 9)); // 1.1111111111111112
console.log(clamp(15, 0, 10)); // 10
console.log(add(15, null)); // 15
console.log(isPowerOfTwo(4)); // true
console.log(isPowerOfTwo(5)); // false