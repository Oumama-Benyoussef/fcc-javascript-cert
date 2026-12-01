function fibonacci(n) {
  if (n < 0) return 0;
  if (n === 0 || n === 1) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

function sumFibs(nbr) {
  let sum = 0;

  for (let i = 0; ; i++) {
    const fib = fibonacci(i);
    if (fib > nbr) break;
    if (fib % 2 !== 0) {
      sum += fib;
    }
  }

  return sum;
}
