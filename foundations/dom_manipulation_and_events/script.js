const container = document.querySelector("#container");

// Creation of <p>
const pRed = document.createElement("p");
pRed.classList.add("red-text");
pRed.textContent = "Hey, I'm red!";
pRed.style.color = "red";
container.appendChild(pRed);



// Sample
// const container = document.querySelector("#container");

// const content = document.createElement("div");
// content.classList.add("content");
// content.textContent = "This is the glorious text-content!";

// container.appendChild(content);
