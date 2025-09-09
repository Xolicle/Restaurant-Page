import "./style.css";
import myHome from "./Home.js";
import aboutUs from "./aboutUs.js";
import myMenu from "./Menu.js";
// console.log("checking");
const home = document.querySelector(".home");
const menu = document.querySelector(".menu");
const about = document.querySelector(".about");
const content = document.querySelector("#content");
const active = document.querySelector(".active");

home.addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
  content.innerHTML = "";
  myHome();
  menu.classList.remove("active");
  about.classList.remove("active");
  home.classList.add("active");
});
menu.addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
  content.innerHTML = "";
  myMenu();
  home.classList.remove("active");
  about.classList.remove("active");
  menu.classList.add("active");
});
about.addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
  content.innerHTML = "";
  aboutUs();
  menu.classList.remove("active");
  home.classList.remove("active");
  about.classList.add("active");
});
myHome();

// https://www.hackerrank.com/test/63ek10mhil5/60d306ab105867d80fca544041154273
