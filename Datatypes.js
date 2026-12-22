// @ Primitive DataType

// ! 1. number
let age = 23;
let price = 2500.43;
console.log(typeof age);
console.log(typeof price);

// ! 2. String
let Student1 = 'hariPrasad';
let Student2 = "Harsha Vardhan";
let Student3 = `Abhishek`;
console.log(typeof Student1);
console.log(typeof Student2);
console.log(typeof Student3);

// ! 3. Boolean
let is_Student = true;
let is_Trainer = false;
console.log(typeof is_Student);
console.log(typeof is_Trainer);

// ! 4. Undefinned
let a;
console.log(typeof a);

// ! 5. null
let nitin = null;
console.log(typeof nitin);

// ! 6.bigInt
let num = 1234567809876543215467898765434567897654n;
console.log(typeof num);

// ! 7. Symbol
let frd = Symbol("Rajesh");
let BE_frd = Symbol("Rajesh");
console.log(ffrd == BE_frd);



// @Non - Primitive DataType

// ! 1. Object
let frds = {
  institite_frd: "Vamshi Krishna",
  age: 23,
  is_Student:true
}
console.log(frds);
console.log(typeof frds);

// ! 2. Array
let arr = ["Nitin", 'vishnu', `gayatri`];
console.log(arr);
console.log(typeof arr);

// ! 3. Function
function view() {
  console.log("Good Morning Guys.....!!!!!!!!!!............")
}
view();
console.log(typeof view);



