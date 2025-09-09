import loadHome from "./home.js";
import loadMenu from "./menu.js";

loadHome();

const homeButton = document.getElementById("home-button");
const menumButton = document.getElementById("menu-button");

homeButton.addEventListener("click", () => {
    loadHome();
});

menumButton.addEventListener("click", () => {
    loadMenu();
});