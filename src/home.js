import jbpImg from "./images/jbp.jpg";

export default function loadHome() {
    const contentElement = document.getElementById("content");
    contentElement.innerHTML = "";

    const headerElement = document.createElement("div");
    headerElement.textContent = "Miyata en";

    const descriptionElement = document.createElement("div");
    descriptionElement.textContent = "Discover a restaurant where every order is a living work of art. Choose, style, and take home your very own bonsai, surrounded by a serene, zen-inspired atmosphere. Eat with your eyes, nurture with your hands, and bring home a piece of tranquility.";

    const imageElement = document.createElement("img");
    imageElement.src = jbpImg;

    contentElement.appendChild(headerElement);
    contentElement.appendChild(descriptionElement);
    contentElement.appendChild(imageElement);
    return;
};