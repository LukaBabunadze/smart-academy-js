// console.log(1);

// setTimeout(() => {
//   console.log(2);
// }, 500);

// console.log(3);

// const intervalId = setInterval(() => {
//   console.log("repeat");
// }, 500);

// setTimeout(() => {
//   clearInterval(intervalId);
// }, 1500);

// setTimeout(() => {
//   console.log("ნაბიჯი პირველი");
//   setTimeout(() => {
//     console.log("ნაბიჯი მეორე");
//     setTimeout(() => {
//       console.log("ნაბიჯი მესამე");
//     }, 1000);
//   }, 1000);
// }, 1000);

// console.log(1);
// Promise; //pending | fulfilled | rejected
// console.log(2);

// const myPromise = new Promise((resolve, reject) => {
//   let x = 10;
//   if (x > 5) {
//     resolve("x მეტია ხუთზე");
//   } else {
//     reject("x არ ყოფილა 5-ზე მეტი");
//   }
// });

// myPromise
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error);
//   })
//   .finally(() => {
//     console.log("Done");
//   });

// const myPromiseFunc = () => {
//   return new Promise((resolve, reject) => {
//     return setTimeout(() => {
//       resolve("მეორე");
//     }, 1000);
//   });
// };

// const myFunc = async () => {
//   console.log("პირველი");
//   console.log(await myPromiseFunc());
//   console.log("მესამე");
// };

// myFunc();

// try {
//   const x = 10;
//   x = 20;
//   console.log(x);
// } catch (error) {
//   console.error("this is error ", error);
// } finally{
    
// }

// console.log("ეს ვეღარ გაეშვება იმიტომ რომ const ცვლადის მნიშვნელობა შეიცვალა");
