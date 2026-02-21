let noButton = document.getElementById("no");

noButton.addEventListener("mouseover", function() {
  let x = Math.random() * 250;
  let y = Math.random() * 80;

  noButton.style.left = x + "px";
  noButton.style.top = y + "px";
});