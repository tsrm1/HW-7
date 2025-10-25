// ****************************************
// 1) Создайте массив чисел и выведите значения массива в консоль.
// (Используйте цикл).
console.log("Task 1");

const arr = [4, 2, 8, 6, 12, 5, 21, 24, 20, 22, 8, 7, 6, 9];

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}

// 2) Создайте массив произвольных чисел(от 2 до 24) и
// выведите все числа, которые меньше 20, но больше 8.
// (Используйте цикл).
console.log("Task 2");

for (let i = 0; i < arr.length; i++) {
  if (arr[i] < 20 && arr[i] > 8) {
    console.log(arr[i]);
  }
}

// 3) Создайте массив чисел и найдите минимальное значение.
console.log("Task 3");

let minimum = arr[0];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] < minimum) {
    minimum = arr[i];
  }
}
console.log(`Минимальное число: ${minimum}`);

// 4) *Создайте массив чисел и обновите значение элемента по индексу.
console.log("Task 4");

console.log(arr[0]);
arr[0] = 8;
console.log(arr[0]);

// 5) * Создайте массив слов. Найдите самое длинное слово в массиве.
// (У строк, также как и у массивов, есть свойство length,
// которое измеряет длину строки).
console.log("Task 5");

const words = ["I", "go", "great", "holiday", "international", "party"];

let numberOfLargestWord = 0;
let maxLength = 0;

for (let i = 0; i < words.length; i++) {
  if (words[i].length > maxLength) {
    numberOfLargestWord = i;
    maxLength = words[i].length;
  }
}
console.log(
  `Largest word is "${words[numberOfLargestWord]}", have ${maxLength} simbols.`
);
