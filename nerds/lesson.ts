// class Engine {
//   drive() {
//     console.log("Дрыгатель тарахтит");
//   }
// }
// class Wheel {
//   drive() {
//     console.log("Колеса крутятся");
//   }
// }
// class Freshener {
//   drive() {
//     console.log("кондей дует");
//   }
// }

// import { sayHelloWorld } from "./src";

// class Track {
//   class_freshener: Freshener;

//   constructor(constructor_freshener: Freshener) {
//     this.class_freshener = constructor_freshener;
//   }
// }

// // const constructor_freshener = new Freshener();
// // const track = new Track(constructor_freshener);

// class TurbeCar {
//   freshener: Freshener;
//   constructor(freshener: Freshener) {
//     this.freshener = freshener;
//   }
// }

// class Car {
//   engine: Engine;
//   wheel: Wheel[];
//   freshener: Freshener;

//   constructor(freshener: Freshener) {
//     this.freshener = freshener;
//     this.engine = new Engine();
//     this.wheel = [];
//     this.wheel.push(new Wheel());
//     this.wheel.push(new Wheel());
//     this.wheel.push(new Wheel());
//     this.wheel.push(new Wheel());
//   }
//   drive() {
//     this.engine.drive();
//     for (let i = 0; i < this.wheel.length; i++) {
//       this.wheel[i].drive();
//     }
//     this.freshener.drive();
//   }
// }
// const freshener = new Freshener();
// const man = new Car(freshener);
// man.drive();

// class User {
//   private _username: string;
//   private _password: string;
//   private _id: number;

//   constructor(username: string, password: string) {
//     this._username = username;
//     this._password = password;
//     this._id = this.generateRandomId();
//   }

//   private generateRandomId(): number {
//     return Math.floor(Math.random() * 100);
//   }

//   get username(): string {
//     return this._username;
//   }

//   set username(value: string) {
//     this._username = value;
//   }

//   get password(): string {
//     return this._password;
//   }

//   set password(value: string) {
//     this._password = value;
//   }

//   get id(): number {
//     return this._id;
//   }
// }

// const user = new User("Denis", "q1w2e3r4");
// console.log(user);

class Person {
  #firstName: string;
  private _lastName: string;
  private _age: number;
  constructor(firstName: string, lastName: string, age: number) {
    this.#firstName = firstName;
    this._lastName = lastName;
    this._age = age <= 0 ? 0 : age;
  }
  greeting() {
    console.log(`Привет, я чиловый парень и меня зовут ${this.#firstName}`);
  }
  get fullName() {
    return `Фамилия ${this._lastName}; Имя ${this.#firstName}`;
  }

  get firstName(): string {
    return this.#firstName;
  }
  set firstName(value: string) {
    this.#firstName = value;
  }
  get lastName(): string {
    return this._lastName;
  }
  set lastName(value: string) {
    this._lastName = value;
  }
  get age(): number {
    return this._age;
  }
  set age(value: number) {
    this._age = value < 0 ? 0 : value;
  }
}
const person1 = new Person("Den", "Denis", -1);
console.log(person1.age);

class Employee extends Person {
  private inn: number;
  private snils: number;

  constructor(
    firstName: string,
    lastName: string,
    age: number,
    inn: number,
    snils: number
  ) {
    super(firstName, lastName, age);
    this.inn = inn;
    this.snils = snils;
  }
  greeting() {
    console.log(`Привет, я РАБотник и меня зовут ${this.firstName}`);
  }
}
const employee1 = new Employee("Denis", "Denis", 35, 123321123, 333222111);

class Developer extends Employee {
  private level: string;
  constructor(
    firstName: string,
    lastName: string,
    age: number,
    inn: number,
    snils: number,
    level: string
  ) {
    super(firstName, lastName, age, inn, snils);
    this.level = level;
  }
  public greeting() {
    console.log(`Привет, я БАТЯтестер и меня зовут ${this.firstName}`);
  }
}
const dev = new Developer(
  "Dionisiy",
  "Denis",
  31,
  123321123,
  333222111,
  "MIDDLE"
);

// person1.greeting();
// employee1.greeting();
// dev.greeting();
const personList: Person[] = [person1, employee1, dev];
function massGreeting(persons: Person[]) {
  for (let i = 0; i < persons.length; i++) {
    const person = persons[i];
    person.greeting();
  }
}
massGreeting(personList);
