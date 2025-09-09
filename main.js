/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/home.js":
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadHome)\n/* harmony export */ });\n/* harmony import */ var _images_jbp_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/jbp.jpg */ \"./src/images/jbp.jpg\");\n\n\nfunction loadHome() {\n    const contentElement = document.getElementById(\"content\");\n    contentElement.innerHTML = \"\";\n\n    const headerElement = document.createElement(\"div\");\n    headerElement.textContent = \"Miyata en\";\n\n    const descriptionElement = document.createElement(\"div\");\n    descriptionElement.textContent = \"Discover a restaurant where every order is a living work of art. Choose, style, and take home your very own bonsai, surrounded by a serene, zen-inspired atmosphere. Eat with your eyes, nurture with your hands, and bring home a piece of tranquility.\";\n\n    const imageElement = document.createElement(\"img\");\n    imageElement.src = _images_jbp_jpg__WEBPACK_IMPORTED_MODULE_0__;\n\n    contentElement.appendChild(headerElement);\n    contentElement.appendChild(descriptionElement);\n    contentElement.appendChild(imageElement);\n};\n\n//# sourceURL=webpack://restaurant-page/./src/home.js?\n}");

/***/ }),

/***/ "./src/images/elm.jpg":
/*!****************************!*\
  !*** ./src/images/elm.jpg ***!
  \****************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"c108ce3076bf58aa6856.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/elm.jpg?\n}");

/***/ }),

/***/ "./src/images/hornbeam.jpg":
/*!*********************************!*\
  !*** ./src/images/hornbeam.jpg ***!
  \*********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"8a33c6fccd996d285546.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/hornbeam.jpg?\n}");

/***/ }),

/***/ "./src/images/jbp.jpg":
/*!****************************!*\
  !*** ./src/images/jbp.jpg ***!
  \****************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"03970c01cfaf41a4ded1.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/jbp.jpg?\n}");

/***/ }),

/***/ "./src/images/maple.jpg":
/*!******************************!*\
  !*** ./src/images/maple.jpg ***!
  \******************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"afb69e52d51bb3938e63.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/maple.jpg?\n}");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n\n\n\n(0,_home_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\n\nconst homeButton = document.getElementById(\"home-button\");\nconst menumButton = document.getElementById(\"menu-button\");\n\nhomeButton.addEventListener(\"click\", () => {\n    (0,_home_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\n});\n\nmenumButton.addEventListener(\"click\", () => {\n    (0,_menu_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\n});\n\n//# sourceURL=webpack://restaurant-page/./src/index.js?\n}");

/***/ }),

/***/ "./src/menu.js":
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadMenu)\n/* harmony export */ });\n/* harmony import */ var _images_maple_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/maple.jpg */ \"./src/images/maple.jpg\");\n/* harmony import */ var _images_elm_jpg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/elm.jpg */ \"./src/images/elm.jpg\");\n/* harmony import */ var _images_hornbeam_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./images/hornbeam.jpg */ \"./src/images/hornbeam.jpg\");\n\n\n\n\nfunction loadMenu() {\n    const contentElement = document.getElementById(\"content\");\n    contentElement.innerHTML = \"\";\n\n    const headerElement = document.createElement(\"div\");\n    headerElement.textContent = \"Menu\";\n\n    class Item {\n        constructor(name, price, description, image) {\n            this.name = name;\n            this.price = price;\n            this.description = description;\n            this.image = image;\n        }\n    }\n\n    const tridentMaple = new Item(\n        \"Trident Maple (Acer buergerianum)\",\n        \"$50.00\",\n        \"a small deciduous tree prized in bonsai for its three-lobed leaves, smooth bark, and vibrant seasonal colors.\",\n        _images_maple_jpg__WEBPACK_IMPORTED_MODULE_0__\n    );\n\n    const zelkova = new Item(\n        \"Japanese Zelkova (Zelkova Serrata)\",\n        \"$50.00\",\n        \"a graceful deciduous tree valued in bonsai for its fine, serrated leaves, elegant branch structure, and smooth gray bark.\",\n        _images_elm_jpg__WEBPACK_IMPORTED_MODULE_1__\n    );\n\n    const hornbeam = new Item(\n        \"Korean Hornbeam (Carpinus coreana)\",\n        \"$50.00\",\n        \"a small, deciduous tree prized in bonsai for its dense, serrated foliage and elegant, twisting branches.\",\n        _images_hornbeam_jpg__WEBPACK_IMPORTED_MODULE_2__\n    );\n\n    const menuArray = [tridentMaple, zelkova, hornbeam];\n\n    function displayMenuItems() {\n        menuArray.forEach(item => {\n            const itemContainer = document.createElement(\"div\");\n            contentElement.appendChild(itemContainer);\n\n            const itemNameElement = document.createElement(\"div\");\n            itemNameElement.textContent = item.name;\n            itemContainer.appendChild(itemNameElement);\n\n            const itemPriceElement = document.createElement(\"div\");\n            itemPriceElement.textContent = item.price;\n            itemContainer.appendChild(itemPriceElement);\n\n            const itemDescriptionElement = document.createElement(\"div\");\n            itemDescriptionElement.textContent = item.description;\n            itemContainer.appendChild(itemDescriptionElement);\n\n            const itemImageElement = document.createElement(\"img\");\n            itemImageElement.src = item.image;\n            itemContainer.appendChild(itemImageElement);\n        });\n    }\n\n    displayMenuItems();\n\n\n    contentElement.appendChild(headerElement);\n};\n\n//# sourceURL=webpack://restaurant-page/./src/menu.js?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;