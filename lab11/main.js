// Завдання 1: іменована функція — сума чисел від 1 до n
function calculateSum(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}
console.log("Завдання 1: calculateSum(10) =", calculateSum(10));

// Завдання 2: функціональний вираз — добуток двох чисел
const multiply = function (a, b) {
  return a * b;
};
console.log("Завдання 2: multiply(6, 7) =", multiply(6, 7));

// Завдання 3: стрілкова функція — піднесення a до степеня b
const power = (a, b) => a ** b;
console.log("Завдання 3: power(2, 10) =", power(2, 10));

// Завдання 4: рекурсія — гармонічний ряд H(n) = 1 + 1/2 + ... + 1/n
function harmonicSeries(n) {
  if (n <= 1) {
    return 1; // базовий випадок
  }
  return 1 / n + harmonicSeries(n - 1); // рекурсивний виклик
}
console.log("Завдання 4: harmonicSeries(5) =", harmonicSeries(5));

// Завдання 5: замикання — створення множника
function createMultiplier(multiplier) {
  return function (number) {
    return number * multiplier;
  };
}
const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log("Завдання 5: double(4) =", double(4), "; triple(4) =", triple(4));

// Завдання 6*: колбек для елементів Set
function processSet(set, callback) {
  set.forEach(element => {
    callback(element);
  });
}
const numbersSet = new Set([1, 2, 3, 4, 5]);
console.log("Завдання 6: квадрати елементів множини Set");
processSet(numbersSet, x => console.log(`${x}^2 = ${x * x}`));
