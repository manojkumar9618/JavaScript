// !  SetTimeOut()
// setTimeout(() => {
//   console.log("Hi Ra Nithin ...............");
// }, 2000);

// function demo(){
//   console.log("Happy Birthday Shikar Dhawan🎂🎂🎂🎂🎂")
// }
// setTimeout(demo, 3000);

// function cricketer(name, team) {
//   console.log(`One of the Best Finisher ${name} His Given 5 Tropies for His team ${team}`);
// }
// setTimeout(cricketer, 4000, "MS.DHONI", "CSK");


// !  ClearTimeOut()
// let timer=setTimeout(function hi() {
//   console.log("Tell Them Hiiiii....!!!!!");
// }, 5000);

// setTimeout(function hii() {
//   clearTimeout(timer);
//   console.log("Djangooo Is Going On At 2:30pm")
// }, 3000)

// !  SetInterval()
// setInterval(() => {
//   document.writeln("<h1>Hi Ra Mammaa.............</h1>")
// },2000)

// function demo() {
//   document.writeln("<h1>Em Chestunavvv raaa .................</h1>")
// }
// setInterval(demo, 3000)

// function movie(name, hero) {
//   console.log(`the Movie Name is ${name} .The Hero Name was ${hero}`)
// }
// setInterval(movie, 2000, "JathiRatanalu", "NaveenPolishetty")


// !  ClearInterval()
let count = 0;
let inter = setInterval(() => {
  console.log(count)
  count++;
  if (count > 10) {
    clearInterval(inter);
    document.writeln("<h1>Completed......................</h1>")
  }
},1000)