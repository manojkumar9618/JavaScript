// console.log(document);
// console.dir(document);

// //$ Select the elements
// //! doc.getElementById()
let para = document.getElementById("para");
console.log(para);

// //! doc.getElementsByClassName()
// let heading = document.getElementsByClassName("heading");
// console.log(heading);

// //! doc.getElementsByTagName()
// let div = document.getElementsByTagName("div");
// console.log(div);

// //! doc.querySelector()
// let paragraph = document.querySelector("#para");
// console.log(paragraph);

// let headingtags = document.querySelector(".heading");
// console.log(headingtags);

// let divtag = document.querySelector("div");
// console.log(divtag);

// //! doc.querySelectorAll()
// let para_all = document.querySelectorAll("#para");
// console.log(para_all);

// let heading_all = document.querySelectorAll(".heading");
// console.log(heading_all);

// let div_all = document.querySelectorAll("div");
// console.log(div_all);

// $  Changing the Content
// !  Get the content
// let get = document.getElementById("get");
// console.log("Inner Content: " + get.innerText);
// console.log("Text Content: " + get.textContent);
// console.log("Inner Html: " + get.innerHTML);

// // !  Set the content
// let set = document.querySelector("#set");
// set.innerText = ("Game adakuraaa class loo.....");
// set.textContent = ("Nice ra Babu.........")
// set.innerHTML = ("<h1>Hii madam......</h1>")

// // !  change theh styles
// let art = document.getElementById("container");
// art.style.border = "2px solid red";
// art.style.height = "200px";
// art.style.width = "200px";
// art.style.backgroundColor = "skyblue";
// art.style.borderRadius = "50%";


// let cricketers = document.getElementsByTagName("img")
// for (i = 0; i < cricketers.length; i++) {
//   cricketers[i].style.height = "250px";
//   cricketers[i].style.width = "200px";
//   cricketers[i].style.border = "3px solid yellow";
  
// }

// // Working with attributes
// let anchor_tag = document.getElementById("anchor");
// console.log(anchor_tag.hasAttribute("href"));
// anchor_tag.setAttribute("href", "https://www.flipkart.com");
// anchor_tag.removeAttribute("target");
// console.log(anchor_tag);
// console.log(anchor_tag.hasAttribute("target"));

// // Class Manipulation
// let div = document.querySelector("#div");
// div.classList.add("mounika");
// div.classList.add("srinisha");
// div.classList.remove("srinisha");
// div.classList.toggle("monty");
// div.classList.toggle("mounika");
// console.log(div.classList);
// console.log(div.classList.contains("monty"));

// // Create element
// let para = document.createElement("p");
// console.log(para);
// para.textContent = "Good Morning guys!!!!";
// document.body.append(para);
// document.body.prepend(para);
// para.remove();

// !  DOM Traversing
console.log(para.parentElement);
console.log(document.body.children);
console.log(document.body.firstElementChild);
console.log(document.body.lastElementChild);
console.log(para.nextElementSibling);
console.log(para.previousElementSibling);