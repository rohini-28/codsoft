let slides = document.querySelectorAll(".slide");
let index = 0;

setInterval(() => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}, 3000);

let cartCount = 0;

function addCart(){
  cartCount++;
  document.getElementById("count").innerText = cartCount;
}

function toggleMenu(){
  let menu = document.getElementById("menu");
  menu.style.display =
    menu.style.display === "block" ? "none" : "block";
}
