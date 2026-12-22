// ! 1.  Functional Declaration
//#  A. Normal Function

function nithin() {
  console.log("Room velli sadukoo raaa");
}
nithin();

// # B. Parameterized Function

function Sub(c, d) {
  console.log(c - d);

}
Sub(12, 10);
Sub(20);
Sub(null, undefined)


// # C. Return Function

function demo(a,b) {
  return a+" Are Physically Close " +b;
}

// $  Directly calling
console.log(demo("Sins", "matoza"))

// $  Storing inside a variable
let pin = demo("Babe", 24);
console.log(pin);

// ! 2. Function Expression
// @ A. Normal  Anonynous Function

let nit = function () {
  console.log("Good Morning Qspiders");
}
nit();

// $ . Parameterized Function

let pit = function (z1 , z2) {
  console.log(z1 == z2);
}
pit(12, 12);
// $ . Return Function
let jit = function (job) {
  return "Congualtions Bro You Are Selected" + job;
}
console.log(jit("MicroSoft"));


// @ B. 1. Normal Arrow Function

let arrow1 = () => {
  console.log("hi Babe.....")
}
arrow1();

// @ B. 2. Parameterized Arrow Function

let arrow2 = (w1, w2) => {
  console.log('Division of two number is : ' +  w1 / w2);
}
arrow2(21, 7);

// @ B. 3. a. Implicit Return Arrow Function

let arrow3 = (placed) => "You Deserveed these job" + placed;
console.log(arrow3("SoftWareDeveloper"))

// @ B .3. b. Explicit Return Arrow Function

let arrow4 = (e, d) => {
  return e * d;
}
console.log(arrow4(5, 6));

  // ! 3. IIFE(IMMEDIATE INVOKED FUNCTION EXPRESSION)

  // @ A. Normal IIFE

  (function(){
    console.log("Nithin is palying RC 24 ");
})();
  
// @ B. Parameterized IIFE

((name) => {
  console.log("Qspider is teching the best teaching for " + name);
})
  ("Nithin");

// @ C. Return IIFE

let addition = ( (x, y) => {
  return x + y;
})
  (30 + 5);
console.log(addition);


// ! 3. Higher Order Function  Or CallBack Function

// # Normal function
function das() {
  console.log("Hello Guys>>>>.......")
}
function das1(fn) {
  fn();

}
das1(das);

// # with PArameters and Return Function
function add2(v, u) {
  return v ** u;
}
function Cals(v, u, fn) {
  return fn(v, u);
}
let dass = Cals(10, 20, add2);
console.log(dass);

// # returning function
// function day1() {
//   function day2() {
    
//   }
//   return day2;
// }


// #Using Arrow Function returning Function

let calucateBill = (price) => {
  return (Quntity) => {
    return (discount) => {
      return (deliveryCharges) => {
        return price * Quntity - discount + deliveryCharges;
      }
    }
  }
}
let res1 = calucateBill(1000);
let res2 = res1(2);
let res3 = res2(200);
let res4 = res3(50);
console.log(res4);
//# Currying Function

function mul1(p, q, r) {
  return p * q * r;
}
console.log(mul1(10, 20, 30));

function mul2(t) {
  return function(u) {
    return function (g) {
      return t * u * g;
      
    }
  }
}
let tubb = mul2(10)(20)(30);
console.log(tubb);