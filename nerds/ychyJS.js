// function выборБлатХаты(имя, ...ништяки) {
//   console.log(`крутизнаХаты: ${имя}`);
//   for (let i = 0; i < ништяки.length; i++) {
//     console.log(`- ${ништяки[i]}`);
//   }

//   return ништяки.length + 1;
// }

// const count1 = выборБлатХаты(
//   "у Поля",
//   "сральник",
//   "умывальник",
//   "холодос",
//   "пиво Новоросс"
// );
// const count2 = выборБлатХаты(
//   "у Дена",
//   "сральник",
//   "умывальник",
//   "холодос",
//   "пиво Новоросс",
//   "кондей",
//   "ТВ приставка хуявей"
// );

// if (count1 > count2) {
//   console.log(`Первая хата круче: ${count1} ништяков`);
// } else if (count2 > count1) {
//   console.log(`Вторая хата круче: ${count2} ништяков`);
// } else {
//   console.log(`Обе хаты крутые.`);
// }

let sum = function (a, b) {
  return a + b;
};

let sumArrow = (a, b) => {
  a + b;
  console.log(a, b);
  return a + b;
};
