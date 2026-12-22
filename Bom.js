// console.log(window);

// // $  Windows Methods

// // ! alert
// let bom1 = () => {
//   alert("Today is Advance Java is Starting");
// }

// // ! Confirm
// let bom2 = () => {
//   let res = confirm("Are You coming to Class Today");
//   console.log(res);
// }

// // ! Prompt
// let bom3 = () => {
//   let mes = prompt("Enter your name","MANOJ");
//   console.log(mes);
// }

// // ! Open
// let bom4 = () => {
//   open("https://www.flipkart.com/");
// }

// // !  Close
// let bom5 = () => {
//   close();
// }

// // !  Print
// let bom6 = () => {
//   print()
// }

// // $ Properties
// // !  InnerHeight
// console.log(window.innerHeight);

// // !  InnerWidth
// console.log(window.innerWidth);

// // !  Location  object
// console.log(location);

// // $ Properties
// // !  href
// console.log(location.href);

// // !  Protocal
// console.log(location.protocol);

// // !  Hostname
// console.log(location.hostname);

// // !  Pathname
// console.log(location.pathname);

// // $  Methods
// // !  Reload
// let bom7 = () => {
//   location.reload();
// }

// // !  Assign
// let bom8 = () => {
//   location.assign("https://www.flipkart.com")
// }
// // !  Replace
// let bom9 = () => {
//   location.replace("https://www.facebook.com")
// }

// // $  History Object
// console.log(history)

// // !  Forward
// let bom10 = () => {
//   history.forward();
// }

// // !  Back
// let bom11 = () => {
//   history.back()
// }

// // !  Go
// let bom12 = () => {
//   history.go();
// }

// let bom13 = () => {
//   history.go(2)
// }
// let bom14 = () => {
//   history.go(-2)
// }

// // $  Navigator
// console.log(navigator)

// // !  Language
// console.log(navigator.language);

// // !  Online
// console.log(navigator.onLine);

// // !  Geolocation Api
// navigator.geolocation.getCurrentPosition((position) => {
//   console.log(position.coords.latitude);
//   console.log(position.coords.longitude);
// })

// $  Local Storage
// !  SetItem
localStorage.setItem("name", "Vamshi Krishna");
localStorage.setItem("Age", "21");
localStorage.setItem("Is_Student", "true");

// !  getItem
console.log(localStorage.getItem("name"));
console.log(localStorage.getItem("Is_Student"));

// !  removeItem
console.log(localStorage.removeItem("name"));

// !  clear
console.log(localStorage.clear());

// $  Session Storage
// !  SetItem
sessionStorage.setItem("name", " Nithin");
sessionStorage.setItem("Age", "22");
sessionStorage.setItem("Is_Student", "true");

// !  getItem
console.log(sessionStorage.getItem("name"));
console.log(sessionStorage.getItem("Is_Student"));

// !  removeItem
console.log(sessionStorage.removeItem("name"));

// !  clear
console.log(sessionStorage.clear());




