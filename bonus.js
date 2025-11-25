// case 1
// var createCounter = function(init) {
//     let current = init
//     return {
//         increment (){
//             current +=1
//             return current
//         },
//         reset (){
//                 current = init
//                 return current
//         },
//         decrement (){
//             current -=1
//             return current
//         }
//     }

// };

//   const counter = createCounter(5)
//   console.log(counter.increment());
//   console.log(counter.reset());
//   console.log(counter.decrement());

// --------------------------------------------------------------------

//case 2

// var createCounter = function (init) {
//   let current = init;
//   return {
//     increment() {
//       current += 1;
//       return current;
//     },
//     increment() {
//       current += 1;
//       return current;
//     },
//     decrement() {
//       current -= 1;
//       return current;
//     },
//     reset() {
//       current = init;
//       return current;
//     },
//     reset() {
//       current = init;
//       return current;
//     },
//   };
// };

// const counter = createCounter(0);
// console.log(counter.increment());
// console.log(counter.increment());
// console.log(counter.decrement());
// console.log(counter.reset());
// console.log(counter.reset());
