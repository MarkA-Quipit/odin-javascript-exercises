const container = document.querySelector("#container");

// <p> Red
const pRed = document.createElement("p");
pRed.classList.add("red-text");
pRed.textContent = "Hey, I'm red!";
pRed.style.color = "red";
container.appendChild(pRed);

// <h3> Blue
const h3 = document.createElement("h3");
h3.classList.add("blue-text");
h3.textContent = "I'm a blue h3!";
h3.style.color = "blue";
container.appendChild(h3);

// div with children
const div = document.createElement("div");
div.classList.add("box");
div.style.border = "black";
div.style.backgroundColor = "pink";

// <h1>
const divH1 = document.createElement("h1");
divH1.textContent = "I'm in a div";
div.appendChild(divH1);

// <p>
const divP = document.createElement("p");
divP.textContent = "ME TOO!"
div.appendChild(divP);

container.appendChild(div);