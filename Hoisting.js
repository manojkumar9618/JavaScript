// ! variable Hoisting
// $var
// console.log(m);
// var m = 200;

// $ let
// console.log(n);
// let n = 300;

// $ const
// console.log(o);
// const o = 400;

// ! Function hoisting

// $ Function Declaration hoisting
// greet()
// function greet() {
//   console.log("Hello Guys.............")
// }

// $ Function Expression hoisting
// @ Using var
// say();
// var say = function() {
//   console.log("Food is Ready");
// }  Uncaught TypeError: say is not a function

// @ Using let
// says();
// let says = function() {
//   console.log("Food is Ready");
// }  Uncaught ReferenceError: Cannot access 'says' before initialization

// @ Using const
// sassy();
// const sassy = function() {
//   console.log("Food is Ready");
// }   Uncaught ReferenceError: Cannot access 'sassy' before initialization


// ! Re-Declare
// $ var
var a = 10;
var a = 20;
console.log(a);

// $ let
// let b = 20;
// let b = 30;
// console.log(b);

// $ Const
// const c = 40;
// const c = 50;
// console.log(c);

// ! Re- initalization
// $ var
var d = 10;
d = 21;
console.log(d);

// $ let 
let e = 54;
e = 59;
console.log(e);

// $ const
// const f = "hiii";
// f = 'Byeee';
// console.log(f);


//! Declaration without initialization
// $ var
var p ;
console.log(p);
// $ let
let q;
console.log(p);

// $ const
// const r;
// console.log(r);
