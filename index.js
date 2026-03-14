/*// const stud = {
//     name:"Max",
//     age:20

// };

// const{ name:newName , age  } = stud;

// console.log(newName);

// const mass = ["max", "vita", "bladvik"];

// const firstpers = mass[0];

// const [first , second , third] = mass;

// console.log(third);
*/

//sav 1 
/*
//1
// const student = {
//     name: "Max",
//     age: 20,
//     gender: "man"
// };


// const {name : studentName ,age : studentAge,gender:studentGender } = student;

// console.log(studentName, studentAge, studentGender);

//2

// const car = {
//     engine: {
//         cylinders: 2,
//         horsepower: 3
//     },
// };

// const {engine: { cylinders : engineCylinders , horsepower : engineHorsepower}} = car;

// console.log(engineCylinders, engineHorsepower);

//3
// const book = {
//     title: "Harry potter",
//     author: "Max"
// }

// const { title , author} = book;

// bookTitle = title;
// bookAuthor = author;

// console.log(bookTitle,bookAuthor);
*/
// sav 2 
/*
//1
// const numbers = [1,2,3];

// const[firstNumber,secondNumber,thirdNumber] = numbers;

//2

// const fruits = ['apple', 'orange', 'banana'];

// const [firstFruit,...restFruits  ] = fruits

// console.log(firstFruit,restFruits);

//3

// const arr1 = [1,2,3];
// const arr2 = [4,5,6];

// const [...restarr1] = arr1;
// const [...restarr2] = arr2;

// const combineArray = [restarr1 , restarr2];

// console.log(combineArray);
*/
// sav 3
/*
// const text = prompt("Введіть текст");
// const spl = text.split(" ");
// let sum;
// for (let k = 0 ; k < spl.length; k++){
// const m = spl[k];

// sum = m[0].toUpperCase()+ m.slice(1);

// spl[k] = sum;

// }
// const result = spl.join(" ");
// console.log(result);
*/
//sav 4
/*
const cssStyle = prompt("Введіть css стиль -");
const result = cssStyle.split("-");
let res;
for (let k = 1; k< result.length; k++){
let sum = result[k];
res = sum[0].toUpperCase() + sum.slice(1);

result[k] = res;

}
console.log(result.join(""));
*/
//sav 5


const newYear = new Date("2027-01-01T00:00:00");
setInterval(function () {
    const now = new Date();
    const diff = newYear - now;


const day = Math.floor(diff/ (1000*60*60*24));
const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
const hvil = Math.floor((diff / (1000 * 60  )) % 60);
const sec = Math.floor((diff /(1000) )%60);

let formatDay = String(day).padStart(3,'0');
let formatSec = String(sec).padStart(2, '0');
let formatHvil = String(hvil).padStart(2,'0');
let formatHours = String(hours).padStart(2, '0');

document.getElementById('days').textContent = formatDay;
document.getElementById('hours').textContent = formatHours;
document.getElementById('minutes').textContent = formatHvil;
document.getElementById('seconds').textContent = formatSec;
}, 
1000)


console.log();














