import mapleImage from "./images/maple.jpg";
import zelkovaImage from "./images/elm.jpg";
import hornbeamImage from "./images/hornbeam.jpg";

export default function loadMenu() {
    const contentElement = document.getElementById("content");
    contentElement.innerHTML = "";

    const headerElement = document.createElement("div");
    headerElement.textContent = "Menu";

    class Item {
        constructor(name, price, description, image) {
            this.name = name;
            this.price = price;
            this.description = description;
            this.image = image;
        }
    }

    const tridentMaple = new Item(
        "Trident Maple (Acer buergerianum)",
        "$50.00",
        "a small deciduous tree prized in bonsai for its three-lobed leaves, smooth bark, and vibrant seasonal colors.",
        mapleImage
    );

    const zelkova = new Item(
        "Japanese Zelkova (Zelkova Serrata)",
        "$50.00",
        "a graceful deciduous tree valued in bonsai for its fine, serrated leaves, elegant branch structure, and smooth gray bark.",
        zelkovaImage
    );

    const hornbeam = new Item(
        "Korean Hornbeam (Carpinus coreana)",
        "$50.00",
        "a small, deciduous tree prized in bonsai for its dense, serrated foliage and elegant, twisting branches.",
        hornbeamImage
    );

    const menuArray = [tridentMaple, zelkova, hornbeam];

    function displayMenuItems() {
        menuArray.forEach(item => {
            const itemContainer = document.createElement("div");
            contentElement.appendChild(itemContainer);

            const itemNameElement = document.createElement("div");
            itemNameElement.textContent = item.name;
            itemContainer.appendChild(itemNameElement);

            const itemPriceElement = document.createElement("div");
            itemPriceElement.textContent = item.price;
            itemContainer.appendChild(itemPriceElement);

            const itemDescriptionElement = document.createElement("div");
            itemDescriptionElement.textContent = item.description;
            itemContainer.appendChild(itemDescriptionElement);

            const itemImageElement = document.createElement("img");
            itemImageElement.src = item.image;
            itemContainer.appendChild(itemImageElement);
        });
    }

    displayMenuItems();


    contentElement.appendChild(headerElement);
};