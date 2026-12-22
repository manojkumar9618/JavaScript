// var a = 10;
// let b = 20;
// function demo() {
//   const c = 30;
//   console.log(a + c);
// }
// demo();


console.log('Start...................................');
function outer() {
  var a = 10;
  let b = 20;
  function inner() {
    const c = 30;
    console.log(a + c);

  }
  inner();

}
outer();
console.log("End...............")
