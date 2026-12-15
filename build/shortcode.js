/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/shortcode/shortcode.scss":
/*!**************************************!*\
  !*** ./src/shortcode/shortcode.scss ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "@wordpress/i18n":
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
/***/ ((module) => {

module.exports = window["wp"]["i18n"];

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
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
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
/************************************************************************/
var __webpack_exports__ = {};
/*!************************************!*\
  !*** ./src/shortcode/shortcode.js ***!
  \************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _shortcode_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./shortcode.scss */ "./src/shortcode/shortcode.scss");



/**
 * "Copy To Clipboard" for the Shortcode column on the Awesome FAQ list.
 *
 * Bound here rather than through an onclick attribute in the PHP markup
 * (includes/class_faaAdmin.php), so the list prints no inline JavaScript.
 * One listener on the document covers every row, including rows WordPress
 * adds after load (Quick Edit redraws the row it saved).
 */
const copyText = async input => {
  if (window.navigator.clipboard && window.isSecureContext) {
    await window.navigator.clipboard.writeText(input.value);
    return;
  }

  // Sites served over plain http have no Clipboard API.
  input.select();
  input.setSelectionRange(0, input.value.length);
  document.execCommand('copy');
};
document.addEventListener('click', async event => {
  const input = event.target.closest('.bPlAdminShortcode input');
  if (!input) {
    return;
  }
  const tooltip = input.parentElement.querySelector('.tooltip');
  try {
    await copyText(input);
  } catch (e) {
    // Leave the text selected so it can still be copied by hand.
    input.select();
    return;
  }
  if (tooltip) {
    tooltip.textContent = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Copied Successfully!', 'faq-and-answers');
    setTimeout(() => {
      tooltip.textContent = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Copy To Clipboard', 'faq-and-answers');
    }, 1500);
  }
});
/******/ })()
;
//# sourceMappingURL=shortcode.js.map