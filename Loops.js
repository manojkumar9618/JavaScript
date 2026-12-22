// ! 1. for Loop

for (let i = 1; i <= 10; i++){
  console.log(i);
}

// ! 2. while Loop

let battery = 40;
while (battery < 100) {
  console.log("Charging  .............");
  battery += 10;
}

// ! 3. do-while_loop

let age = 28;
do {
  console.log("Good Morning Guys ..........");
  age++;
}
while (age > 50)  

// ! 4. for in Loop

let Student = {
  name: "NitinYadav",
  age: 23,
  subject: "Java"
}
for (let keys in Student) {
  // console.log(Student)
  // console.log(typeof Student)
  console.log(keys)
}

// ! 5. for of - loop

// @ USING  ARRAY

let arr = ["HTML", "CSS", "JAVASCRIPT"];
for (let man of arr) {
  console.log(arr);
  // console.log(typeof arr)
}

// @  USING STRING  

let s = "NITHIN";
for (let man of s) {
  console.log(man);
  // console.log(typeof man)
}
