// Лабораторна робота №9

//  Завдання 1 
console.log(" Завдання 1 ");
console.log("a =", a); // undefined: var «піднімається», але значення ще не присвоєно
var a = 10;
// console.log(b); // була б помилка: let до рядка оголошення недоступна
let b = 20;
// console.log(c); // була б помилка: const до рядка оголошення недоступна
const c = 30;

// Завдання 2 
console.log(" Завдання 2 ");
function testScope() {
  if (true) {
    var x = 5;
    let y = 10;
    const z = 15;
  }
  console.log("x =", x); // 5: var видно в усій функції, а не лише в блоці if
  // console.log(y); // була б помилка: let існує тільки всередині блоку if
  // console.log(z); // була б помилка: const існує тільки всередині блоку if
}
testScope();

//  Завдання 3 
console.log(" Завдання 3 ");
console.log('5 + "5" =', 5 + "5"); // "55": число стає рядком і рядки склеюються
console.log('"5" - 2 =', "5" - 2); // 3: рядок стає числом
console.log("true + false =", true + false); // 1: true це 1, false це 0
console.log("null + 1 =", null + 1); // 1: null рахується як 0
console.log("undefined + 1 =", undefined + 1); // NaN: з undefined число не вийде
console.log("0 == false:", 0 == false); // true: false приводиться до 0
console.log("0 === false:", 0 === false); // false: типи різні (число і логічний)

//  Завдання 4 
console.log(" Завдання 4 ");
const person = {
  name: "John",
  age: 30
};
person.age = 31; // змінити вміст об'єкта можна
person.city = "New York"; // додати властивість теж можна
console.log("person:", person); // age став 31, з'явилось city
// person = { name: "Alice", age: 25 }; // була б помилка: const не дозволяє підмінити сам об'єкт

// Object.freeze() забороняє змінювати об'єкт
const frozenPerson = Object.freeze({
  name: "John",
  age: 30
});
frozenPerson.age = 31; // тихо ігнорується
frozenPerson.city = "New York"; // тихо ігнорується
console.log("frozenPerson:", frozenPerson); // залишився без змін

//  Завдання 5 
console.log(" Завдання 5 ");
function checkType(value) {
  return typeof value;
}
console.log("checkType(10):", checkType(10)); // number
console.log("checkType('Hello'):", checkType("Hello")); // string
console.log("checkType(null):", checkType(null)); // object (відома особливість JavaScript)
