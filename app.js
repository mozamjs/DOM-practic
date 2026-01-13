

console.log("hello world");

// document object model


//selecting or targeting elements.

// const h1 = document.getElementById("head-one");

// const h1 = document.querySelector("#head-two")
// h1.innerHTML = "change thorugh js"
// console.log(h1.innerText)

// const h1 = document.querySelectorAll(".heading");
// h1[2].innerHTML = "changed"

// const h1= document.getElementsByClassName('heading')
// h1[1].innerHTML= "change"

// const h1 = document.getElementsByTagName('h1')

// h1[2].innerHTML = "change"


// console.log(document.childNodes[1].childNodes[1].childNodes[5].innerHTML)



// 🧠 Important Interview Tip
// ❌ childNodes

// Includes:

// Text nodes
// Spaces
// Line breaks
// Elements 

// ✅ children

// Includes:

// ONLY element nodes

// const para = document.querySelector(".para");
// console.log(para.childNodes[0].nodeType)

// console.log(para.childNodes);
// console.log(para.children);



// console.log(ul.firstChild);
// console.log(ul.LastChild.parentNode);

const ul = document.querySelector("ul");
// ul.innerHTML = `<li id= "li1">Home</li><li id= "li2">About</li><li id= "li3">Contect</li><li id= "li4">services</li>`

// 2nd method to create list

const li1 = document.createElement('LI');
const li2 = document.createElement('LI');
const li3 = document.createElement('LI');
const text1 = document.createTextNode('Home');
const text2 = document.createTextNode('About');
const text3 = document.createTextNode('Contact');
li1.appendChild(text1);
li2.appendChild(text2);
li3.appendChild(text3)

ul.appendChild(li1)
ul.appendChild(li2)
ul.appendChild(li3)

















