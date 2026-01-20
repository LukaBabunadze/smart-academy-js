const title = document.getElementById("title");
title.innerHTML = "<button>Hello</button>";
title.textContent = "Hi Guys";
title.style.color = "red";
title.style.fontSize = "5rem";

const paragraphs = document.getElementsByTagName("p");
// console.log(paragraphs);

const pars = document.getElementsByClassName("par")[2];
// console.log(pars)

const websiteTitle = document.querySelector("#title");
// console.log(websiteTitle)

const texts = document.querySelectorAll(".par")[0];
// console.log(texts)

const image = document.getElementById("dog");
image.alt = "dog-image";
image.setAttribute("alt", "new-dog-image");
image.src = "./dog.jpeg";
image.id = "new-dog";
image.style.width = "40px";
image.style.height = "40px";
console.log(image);

const span = document.getElementsByTagName("span")[0];
span.classList.add("span-active");
span.classList.add("span-inactive");
span.classList.remove("span-active");
console.log(span);

const list = document.querySelector("#list");
const listItem = document.createElement("li");
listItem.textContent = "first list item";
list.appendChild(listItem);

const secondItem = document.createElement("li");
secondItem.textContent = "seond list item";
list.appendChild(secondItem);

secondItem.remove();
console.log(list);

const addButton = document.querySelector(".button");
addButton.addEventListener("click", () => {
  console.log("button clicked");
});
console.log(addButton);
