// Метод - свойство объекта значение которого - функция
//console.log("hellow"); // объект\точечная запись-оператор\матод\(вызов метода)\'аргумент' - тип данных string
// метод=функция= возвращает значение
//myFunction(a,b) // вырожение возвращает значение и выполняет функцию

//перпеменная дает повторный доступ к значению
// PascalCase для наименования типов и классов только с БольшойБуквы
// camleCase наименомание всех переменных которые не изменяюся

// let num = 42;                     // Number
// let bigInt = 9007199254740991n;   // BigInt
// let str = "Hello, world!";        // String
// let isTrue = true;                // Boolean
// let sym = Symbol('id');           // Symbol
// let undefinedVar;                 // Undefined
// let empty = null;                 // Null
// let obj = { name: "Alice" };      // Object

// let arr = [1, 2, 3];              // Array (объект)
// let greet = function() {          // Function (объект)
//   console.log("Hello!");
// };
// let now = new Date();             // Date (объект)
// let regex = /ab+c/;               // RegExp (объект)
// let map = new Map();              // Map (объект)
// let set = new Set([1, 2, 3]);     // Set (объект)

//\let\ \const\ - обьевление переменных
// \let a\ - обьявление переменной а\ а = trye присвоение ей значение с возможностью переприсванивания
// \const a = 10\ обявление переменной а и присваиваем ей значение 10 без возможности переприсваивания
// = это оператор

// let myName;
// console.log(myName);
// myName = "Den";
// console.log(myName);

// const myName = "Den";
// console.log(myName);

// ТИПЫ ДАННЫХ
//6 примитивных типов
// "10" number "abc" string, "tru, false" boolean, "null" = null, "undefined" неопределенное значение, symbol символ
//1 ссылочный тип
// object объект {
//  a:10
//  b:true
// }
// const objectA = {
//   a: 10,
//   b: true,
// };

// const copy0fA = objectA;
// copy0fA.a = 20;
// copy0fA.c = "abc";

// ДИНАМИЧЕСКАЯ ТИПИЗАЦИЯ переменных
// function a() {
//   console.log("Denis");
// }
// a();

// a = 10;
// a();

// const a = () => {
//   console.log("Denis");
// };
// a();

// a = 10;
// a();

// ОБЪЕКТЫ
// {} - объект
// внутри объекта находятся свойства объекта

// const myCity = {
//   city: "Anapa",
//   popular: true,
//   country: "Russia",
// };
// console.log(myCity.city);

// const myCity = {
//   city: "Anapa",
// };
// myCity.city = "Moscow";
// console.log(myCity.city);

// const myCity = {
//   city: "Anapa",
// };
// myCity.popular = true;

// myCity.countru = "Russia";

// delete myCity.popular;

// console.log(myCity);

// const myCity = {
//   city: "Anapa",
// };
// myCity["popular"] = true;
// console.log(myCity);

// const myCity = {
//   city: "Anapa",
//   info: {
//     isPopular: true,
//     country: "Russia",
//   },
// };
// console.log(myCity.info.isPopular); // точечная запись

// delete myCity.info["isPopular"]; //Скобочная запись

// console.log(myCity);

// const name = "Denis";
// const post = 23;
// const userProf = {
//   name,
//   post,
//   hasSignet: false,
// };
// console.log(userProf);

// const myCity = {
//   city: "Anapa",
//   cityGreeting() { // метод
//     console.log("Greetings");
//   },
// };
// myCity.cityGreeting();

// МУТАЦИЯ

// const a = 10;
// let b = a;
// console.log(b);

// Значение ссылочного типа
// const person = {
//   name: "Den",
//   age: 21,
// };
// person.age = 31;
// person.isAdult = true;

// console.log(person.age);
// console.log(person.isAdult);

// Мутирование копии
// const person = {
//   name: "Den",
//   age: 21,
// };
// const person2 = person;
// person2.age = 31;
// person2.isAdult = true;

// console.log(person.age);
// console.log(person.isAdult);

// Как избежать мутации
// const person = {
//   name: "Den",
//   age: 31,
// };
// const person2 = Object.assign({}, person);
// person2.age = 32;
// console.log(person2.age);
// console.log(person.age);

// ИЛИ
// const person = {
//   name: "Den",
//   age: 31,
// };
// const person2 = { ...person };//Оператор разделения объекта на свойства.
// person2.age = 32;
// console.log(person2.age);
// console.log(person.age);

//ИЛИ
// const person = {
//   name: "Den",
//   age: 31,
// };
// const person2 = JSON.parse(JSON.stringify(person));// Ссылки на вложенные объекты не сохранаются!
// person2.age = 32;
// console.log(person2.age);
// console.log(person.age);

// ФУНКЦИИ

// let a = "14";
// let b = "88";

// let c;
// c = a + b;
// console.log(c);

// a = 8;
// b = 10;
// c = a + b;
// console.log(c);

// Оптимизация кода выше
// let a = 14;
// let b = 88;
// function sum(a, b) {
//   const c = a + b;
//   console.log(c);
// }
// sum(a, b);// sum - именная функция

// a = 8;
// b = 12;
// sum(a, b);

// function myFn(a, b) {
//   let c;
//   a = a + 1;
//   c = a + b;
//   return c;
// }
// myFn(20, 3);
// console.log(myFn(20, 3));

// передача значений по ссылке
// const personOne = {
//   name: "Den",
//   age: 31,
// };
// function increasePersonAge(person) {
//   person.age += 1;
//   return person;
// }
// increasePersonAge(personOne);
// console.log(personOne.age);

// Создание копии объекта
// const personOne = {
//   name: "Den",
//   age: 31,
// };
// function increasePersonAge(person) {
//   const updatedPerson = Object.assign({}, person);
//   updatedPerson.age += 1;
//   return updatedPerson;
// }
// const updatedPerson = increasePersonAge(personOne);
// console.log(personOne.age);
// console.log(updatedPerson.age);

//КОЛБЕК ФУНКЦИИ

// function anotherFunction() {
//     // действие
// }
// function fnWithCallback(callbackFunction) {
//     callbackFunction()
// }
// fnWithCallback(anotherFunction)

// function printMyName() {
//   console.log("Den");
// }
// setTimeout(printMyName, 5000);

// ЦЕПОЧКА ОБЛАСТЕЙ ВИДИМОСТИ

// const f = 5;
// function myFn() {
//   function inFn() {
//     console.log(f);
//   }
//   inFn();
// }
// myFn();

// Жизненный цикл переменных
// let a;
// let b;
// function myFn() {
//   let b;
//   a = true;
//   b = 10;
//   console.log(a);
// }
// myFn();
// console.log(a);
// console.log(b);
// return;

// Типы облостей видимости

// function myFn() {
//   let a = true;
//   console.log(a);
// }
// myFn();
// console.log(a);

// не рекомендуется изменять переменные с внешних областей видимости

// СТРОГИЙ РЕЖИМ - "use strict"
// "use strict";
// function myFn() {
//   a = true;
//   console.log(a);
// }
// myFn();
// console.log(a);
// ReferenceError: a is not defined

// Оператор - это встроенная функция
// + - * / Арифметические
// === !== <= >= Сравнения
// ! && || Логические
// = Присваивания
// текстовые операторы
// typeof проверить тип значение
// instanceof проверить пренадлежность классу
// new
// delite

// УНАРНЫЕ ОПЕРАТОРЫ
// a++ увеличение на еденицу
// +a конвертирование операнта
// delete a удаляет объект
// typeof a возвращает тип объекта
// new Object() создание нового объекта

// БИНАРНЫЕ ОПЕРАТОРЫ
// a = 5
// a + b
// a += 5
// a === b
// a && b

// ИНФИКСНАЯ ЗАПИСЬ
// a = true
// a + b
// a += 5
// a || b
// a > b

// ПРЕФИКСНАЯ ЗАПИСЬ
// ++a
// a: number = 10;
// delete a;
// b = "str";
// c = {};
// typeof a;

// console.log(typeof c);

// ПОСТФИКСНАЯ ЗАПИСЬ
// a++
// myFunction()

// Приоритетность операторов

// Логические операторы
// !-не &&-и  ||-или

// Ложные значения

// Boolean(value)-> false 0 '' undefined null

console.log(dfilg);

