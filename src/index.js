import loadHome from "./home.js";

loadHome();

const homeButton = document.getElementById("home-button");
const menumButton = document.getElementById("menu-button");
const aboutButton = document.getElementById("about-button");
const contactButton = document.getElementById("contact-button");

homeButton.addEventListener("click", () => {
    loadHome();
});