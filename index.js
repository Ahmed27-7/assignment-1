// 1

// let x = "123";
// let y = Number(x);
// function calc() {
//         console.log(y + 7);
// }
// calc();

//1  Another Answer

// let x = Number("123");
// function calc() {
//         console.log(y + 7);
// }
// calc();

// --------------------------------------------------------------------

//2

// let x = 0;
// function check() {
//   if (x == 0) {
//     console.log("invalid");
//   } else {
//     console.log("not invalid");
//   }
// }
// check();

// --------------------------------------------------------------------

//3

// function oddNumber() {
//   for (let i = 1; i <= 10; i++) {
//     if (i % 2 == 0) {
//       continue;
//     }
//     console.log(i);
//   }
// }
// oddNumber();

// --------------------------------------------------------------------

//4

// let numbers = [1, 2, 3, 4, 5];
// let result = numbers.filter(checkNum);

// function checkNum(numbers) {
//   return numbers % 2 == 0;
// }
// console.log(result);

// --------------------------------------------------------------------

//5

// let x = [1, 2, 3];
// let y = [4, 5, 6];
// function z() {
//   console.log([...x, ...y]);
// }
// z();

// --------------------------------------------------------------------

//6

// let days = {
//   1: "Sunday",
//   2: "Monday",
//   3: "Tuesday",
//   4: "Wednesday",
//   5: "Thursday",
//   6: "Friday",
//   7: "Saturday",
// };
// let numOfDay = 3;

// function nameOfDay() {
//   switch (numOfDay) {
//     case 1:
//       console.log(days[1]);
//       break;
//     case 2:
//       console.log(days[2]);
//       break;
//     case 3:
//       console.log(days[3]);
//       break;
//     case 4:
//       console.log(days[4]);
//       break;
//     case 5:
//       console.log(days[5]);
//       break;
//     case 6:
//       console.log(days[6]);
//       break;
//     case 7:
//       console.log(days[7]);
//       break;
//   }
// }
// nameOfDay();

//وممكن ماحطش variable لرقم اليوم واحط parameter لل function اسمها numOfDay ولما اجى اعمل call لل function اكتب جوه ال call رقم اليوم

// --------------------------------------------------------------------

//7

// // let char = ["a", "ab", "abc"];
// function length(char) {
//   console.log(char.map((item) => item.length));
// }
// length( ["a", "ab", "abc"]);

// --------------------------------------------------------------------
//8

// let x = 15;
// function checkNumber() {
//   if (x % 3 == 0 && x % 5 == 0) {
//     console.log("Divisible by both");
//   } else {
//     console.log(" Not divisible by both");
//   }
// }
// checkNumber()

// --------------------------------------------------------------------

//9

// let n = 6
// let x = ()=>{
//     return n**2;

// }
// console.log(x());

// --------------------------------------------------------------------

//10

// let person = { name: "john", age: 20 };

// function personInfo({ name, age }) {
//   console.log(name, "is", age, "years old");
// }
// personInfo(person);

// --------------------------------------------------------------------

//11

// function sum(n1,n2,n3,n4,n5) {
//     console.log(n1+n2+n3+n4+n5);

// }

// sum(1,2,3,4,5)

// --------------------------------------------------------------------

//12

// function x(degree) {
//   return new Promise((resolve, rejact) => {
//     setTimeout(() => {
//       if (degree >= 50) {
//         resolve("success");
//       } else {
//         rejact("failure");
//       }
//     }, 3000);
//   });
// }
// async function y() {
//   let result = await x(70)
//     .then((message) => {
//       return message;
//     })
//     .catch((message) => {
//       return message;
//     });
//   console.log(result);
// }
// y();

// --------------------------------------------------------------------

//13

// let n = [1, 3, 7, 9, 2, 4];

// function checkNum(n) {
//   return Math.max(...n);
// }
// console.log(checkNum(n));

// --------------------------------------------------------------------

//14

// let x = {
//   name: "john",
//   age: 30,
// };
// function objKeys(obj) {
//   return Object.keys(obj);
// }

// console.log(objKeys(x));

// --------------------------------------------------------------------

//15      Answer by function

// function textSplit(words) {
//   return words.split(" ");
// }
// console.log(textSplit("The Quick Brown Fox"));

//15     Answer without function

// let text = "The Quick Brown Fox";
// const myArray = text.split(" ");
// console.log(myArray);

//==================================================================================================

/*


(1)


forEach :هى method خاصه بال array يعنى لو عندى array وعايز ادى order لكل عنصر من عناصر ال array بستخدمها
for of : هى syntax بتسمح بتكرار العناصر القابله للتكرار زى ال arrays

                    --------------------------------------------------------------------

(2)

hoisting : هو مبدا الرفع بمعنى انه بياخد الكود ويعدى عليه سطر سطر ياخد كل ال declerations يرفعها لل top level لل scope بتاعه
temporal dead zone (TDZ): هو بيوصف المده الزمنيه اللى موجود فيها ال variable بس مش مسموح نستخدمه
var => undefined
let => Error
const => Error

                    --------------------------------------------------------------------

(3)
== : دى بتقارن بين two value بس ع حسب القيمه فقط
example : 5 == "5"  => true
=== : دى بتقارن بين two value ع حسب القيمه وال data type
example 1 : 5 === "5"  => false
example 2 : 5 === 5  => true

                    --------------------------------------------------------------------

(4)

how try-catch works : ده بيتعمل عشان يتعامل مع ال errors من غير ما الكود يبوظ
try : بنكتب فيها الكود
catch : بنكتب طريقة حل الخطا او التعامل معاه او طريقه تانيه للكود او رساله لل user مثلا

why it is important in async operations : علشان ال system او ال site مايقفش او يعطل بسبب ال error

                    --------------------------------------------------------------------

(5)

type conversion : ده بيحول ال input من type ل type تانى
example : number("123") => 123
        string (john) => "john"

type coercion : ده بيبقى تحويل تلقائى من ال JS
example : console.log (5 + "5") => "55"

*/
