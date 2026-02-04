// 1
document.getElementById("mainTitle");
mainTitle.innerText = "Welcome to the DOM Laboratory";

// 2
let infos = document.getElementsByClassName("info");
for (let info of infos) {
  info.style.color = "red";
}

// 3
let section1 = document.getElementById("section1");
let paragraphs = section1.getElementsByTagName("p");
for (let p of paragraphs) {
  p.style.background = "lightblue";
}

// 4
let firstParagraph = document
  .querySelector("#section1")
  .querySelector("p");
firstParagraph.style.fontWeight = "bold";

// 5
let listItems = document
  .querySelector("#myList")
  .querySelectorAll("li");
for (let li of listItems) {
  li.style.border = "1px solid black";
}

// 6
let myLink = document.querySelector("#myLink");
myLink.textContent = "Visit Google";

// 7
let section4 = document.querySelector("#section4");
section4.style.background = "orange";

// 8
let infoList = document.querySelectorAll(".info");
infoList[1].style.fontSize = "20px";

9
let divs = document.getElementsByTagName("div");
for (let div of divs) {
  div.classList.add("highlight");
}

// 10
let outputTitle = document.querySelector("#output h2");
outputTitle.textContent = "DOM Output Area";



let p1 = document.getElementById("p1");
p1.textContent = "This text was updated using textContent()";

// 12
let section2 = document.getElementById("section2");
section2.innerHTML = '<a href="#">New Dynamic Link</a>';

// 13
console.log(myLink.getAttribute("href"));

// 14
myLink.setAttribute("href", "https://example.com");

// 15
section1.style.background = "green";
let section3 = document.getElementById("section3");
section3.style.color = "blue";

// 16
section1.classList.add("highlight");

// 17
section1.classList.remove("highlight");



// 18
let newParagraph = document.createElement("p");
newParagraph.innerText = "New Paragraph Created!";
let output = document.getElementById("output");
output.appendChild(newParagraph);

// 19
let newLi = document.createElement("li");
newLi.innerText = "Item D";
document.getElementById("myList").appendChild(newLi);

// 20
let newDiv = document.createElement("div");
newDiv.className = "card";
newDiv.innerText = "Dynamically Added Box";
document.body.appendChild(newDiv);

// 21
let list = document.getElementById("myList");
let itemX = document.createElement("li");
itemX.innerText = "Item X";
list.insertBefore(itemX, list.children[1]);

// 22
let newP = document.createElement("p");
newP.innerText = "Inserted Paragraph";
section1.insertBefore(newP, section1.children[1]);

// 23
let alertBtn = document.createElement("button");
alertBtn.innerText = "Alert";
alertBtn.onclick = function () {
  alert("Hello!");
};
document.getElementById("section4").appendChild(alertBtn);

// 24
output.innerHTML += "<h2>Extra Output</h2>";

// 25
let p1Clone = p1.cloneNode(true);
section3.appendChild(p1Clone);




// 26
list.children[0].remove();

// 27
document.getElementById("section4").remove();

// 28
list.lastElementChild.remove();

// 29
let btnMsg = document.getElementById("btnMsg");
if (btnMsg) {
  btnMsg.remove();
}

// 30
let replacedItem = document.createElement("li");
replacedItem.innerText = "Replaced Item";
list.replaceChild(replacedItem, list.children[0]);

// 31
let newTitle = document.createElement("h1");
newTitle.innerText = "DOM Mastery in Progress";
mainTitle.replaceWith(newTitle);

// 32
let infoParas = document.querySelectorAll(".info");
for (let info of infoParas) {
  let newP2 = document.createElement("p");
  newP2.innerText = "Replaced Info Paragraph";
  info.replaceWith(newP2);
}

// 33
let btn = document.createElement("button");
btn.innerText = "Click Here";
section2.replaceChild(btn, section2.querySelector("a"));

// 34
let newH2 = document.createElement("h2");
newH2.innerText = "Replaced Output Title";
output.replaceChild(newH2, output.querySelector("h2"));