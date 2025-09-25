const Image = document.querySelector("img");
Image.addEventListener("click", () => {
  const Src = Image.getAttribute("src");
  if (Src === "images/frut.jpg") {
    Image.setAttribute("src", "images/aqua.jpg");
  } else {
    Image.setAttribute("src", "images/frut.jpg");
  }
});
let MyButton = document.querySelector("button");
let myHeading = document.querySelector("h1");
function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Frugiter is cool, ${myName}`;
  }
}
if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Mozilla is cool, ${storedName}`;
}
MyButton.addEventListener("click", () => {
  setUserName();
});
