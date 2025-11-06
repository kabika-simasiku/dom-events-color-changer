const btn = document.getElementById("colorBtn");
const colorCode = document.getElementById("colorCode");

//Event listener for button element
btn.addEventListener("click", () => {
  const randomColor = getRandomColor();
  document.body.style.backgroundColor = randomColor;
  colorCode.textContent = `Current color: ${randomColor}`;
});

//Random color generator function
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
