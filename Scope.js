// // * 1. Global Scope
// var a = 151;
// let b = 153;
// const c = 145;

// console.log(a);
// console.log(b);
// console.log(c);

// // @  inside the function
// function sample() {
//   console.log(a);
//   console.log(b);
//   console.log(c);
// }
// sample();

// // @ inside the Block
// {
//   console.log(a);
//   console.log(b);
//   console.log(c);

// }

// // @ Global Scope Vs Script Scope
// console.log(window);
// console.log(window.a);
// console.log(window.b);
// console.log(window.c);


// * 2. Function / Local Scope
function test() {
  // var d = 23;
  // let e = 34;
  // const f = 45;
  // console.log(d);
  // console.log(e);
  // console.log(f);
 }
test();

//@ outside the function
  // console.log(d);
  // console.log(e);
// console.log(f);
  

// * Block Scope
// {
//   var d = 23;
//   let e = 34;
//   const f = 45;
//   console.log(d);
//   console.log(e);
//   console.log(f);
// }
// console.log(e);


// * 4. Lexical Scope
function num() {
  let lunch = " Briyani";
  function num1() {
    console.log(lunch);
    
  }
}
