function sumAll(arr) {
  if ( arr.length !== 2) {
    return "The function accepts only an array of two numbers!";
  }

  const start = Math.min(arr[0], arr[1]);
  const end = Math.max(arr[0], arr[1]);

  let res = 0;

  for (let i = start; i <= end; i++) {
    res += i;
  }

  return res;
}
