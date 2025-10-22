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
//     return Math.floor(Math.random() * 1000000);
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
// const user = new User("ergpoerg", "poejrpog");
// console.log(user.id);
