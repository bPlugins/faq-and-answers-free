"use strict";
(globalThis["webpackChunkfaq_and_answers"] = globalThis["webpackChunkfaq_and_answers"] || []).push([["icon-library"],{

/***/ "../bpl-tools/Components/IconLibrary/IconLibrary.js":
/*!**********************************************************!*\
  !*** ../bpl-tools/Components/IconLibrary/IconLibrary.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _IconLibrary_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./IconLibrary.scss */ "../bpl-tools/Components/IconLibrary/IconLibrary.scss");
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _Loading_Loading__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../Loading/Loading */ "../bpl-tools/Components/Loading/Loading.js");
/* harmony import */ var _utils_functions__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/functions */ "../bpl-tools/utils/functions.js");
/* harmony import */ var _utils_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/common */ "../bpl-tools/utils/common.js");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./utils/icons */ "../bpl-tools/Components/IconLibrary/utils/icons.js");

/**
	* IconLibrary Component
	*
	* @props className (optional): '' (String)
	* @props label (optional): __('Icon Library') (String)
	* @props value (required): The selected icon (String)
	* @props onChange (optional): (Function)
	*/











// Every SVG string goes through sanitizeSVG before it is injected, bundled icons too. Each icon is
// cleaned once: the grid re-renders on every scroll and keystroke.
const safeSVGCache = new Map();
const safeSVG = svg => {
  if (!safeSVGCache.has(svg)) {
    safeSVGCache.set(svg, (0,_utils_common__WEBPACK_IMPORTED_MODULE_4__.sanitizeSVG)(svg));
  }
  return safeSVGCache.get(svg);
};
const prefix = 'bPlIconLibrary';

// The three icon sets are ~3.2MB of JSON. Importing them statically put all of
// it in the consuming plugin's main editor bundle, where it was downloaded on
// every editor page load even though the picker is only opened occasionally.
// They are fetched with import() on first open instead, so webpack emits them
// as separate chunks. Resolved once per page, then reused by every instance.
let iconSetsPromise = null;
const loadIconSets = () => {
  if (!iconSetsPromise) {
    iconSetsPromise = Promise.all([__webpack_require__.e(/*! import() | bpl-icons-fontawesome */ "bpl-icons-fontawesome").then(__webpack_require__.t.bind(__webpack_require__, /*! ./icons/font-awesome.json */ "../bpl-tools/Components/IconLibrary/icons/font-awesome.json", 23)), __webpack_require__.e(/*! import() | bpl-icons-bootstrap */ "bpl-icons-bootstrap").then(__webpack_require__.t.bind(__webpack_require__, /*! ./icons/bootstrap.json */ "../bpl-tools/Components/IconLibrary/icons/bootstrap.json", 23)), __webpack_require__.e(/*! import() | bpl-icons-lucid */ "bpl-icons-lucid").then(__webpack_require__.t.bind(__webpack_require__, /*! ./icons/lucidicons.json */ "../bpl-tools/Components/IconLibrary/icons/lucidicons.json", 23))]).then(([fontAwesome, bootstrap, lucid]) => ({
      fontawesome: fontAwesome.default || fontAwesome,
      bootstrap: bootstrap.default || bootstrap,
      lucid: lucid.default || lucid
    })).catch(err => {
      // Let a failed load be retried the next time the modal is opened.
      iconSetsPromise = null;
      throw err;
    });
  }
  return iconSetsPromise;
};
const IconLibrary = ({
  className = '',
  label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Icon Library', "faq-and-answers"),
  value,
  onChange = () => {}
}) => {
  const [isOpen, setIsOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [iconLibrary, setIconLibrary] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all');
  const [searchQuery, setSearchQuery] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [searchedIcons, setSearchedIcons] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({});
  const [selectIcon, setSelectIcon] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(value || '');
  const [currentPage, setCurrentPage] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(1);
  const [iconSets, setIconSets] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [loadError, setLoadError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const iconRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const containerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const sentinelRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const items = [{
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('All Icons', "faq-and-answers"),
    value: 'all'
  }, {
    label: 'Font Awesome',
    value: 'fontawesome'
  }, {
    label: 'Bootstrap',
    value: 'bootstrap'
  }, {
    label: 'Lucid Icons',
    value: 'lucid'
  }];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!isOpen || iconSets) {
      return;
    }
    let cancelled = false;
    setLoadError(false);
    loadIconSets().then(sets => {
      if (!cancelled) {
        setIconSets(sets);
      }
    }).catch(() => {
      if (!cancelled) {
        setLoadError(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen]);
  const library = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => iconSets ? {
    fontawesome: {
      label: 'Font Awesome',
      styles: ['regular', 'solid', 'brands'],
      icons: iconSets.fontawesome
    },
    bootstrap: {
      label: 'Bootstrap',
      styles: ['regular', 'fill'],
      icons: iconSets.bootstrap
    },
    lucid: {
      label: 'Lucid Icons',
      styles: ['regular'],
      icons: iconSets.lucid
    }
  } : {}, [iconSets]);
  const icons = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (!iconSets) {
      return {
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('All Icons', "faq-and-answers"),
        icons: []
      };
    }
    return iconLibrary !== 'all' ? library[iconLibrary] : {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('All Icons', "faq-and-answers"),
      icons: [...iconSets.fontawesome, ...iconSets.bootstrap, ...iconSets.lucid]
    };
  }, [iconSets, iconLibrary, library]);
  const handleSearch = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_utils_functions__WEBPACK_IMPORTED_MODULE_5__.debounce)((sq, allIcons) => {
    const query = (sq || '').trim().toLowerCase();
    if (!query) {
      setSearchedIcons({
        icons: allIcons
      });
      return;
    }
    const filteredIcons = allIcons.filter(icon => {
      const iconLabel = icon.label ? icon.label.toLowerCase() : '';
      const terms = icon.terms ? icon.terms.map(term => term.toLowerCase()) : [];
      return terms.some(term => term.includes(query)) || iconLabel.includes(query);
    });
    setSearchedIcons({
      icons: filteredIcons
    });
  }, 300), []);
  const handleInputChange = e => {
    const sq = e.target.value;
    setSearchQuery(sq);
    setCurrentPage(1);
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
    handleSearch(sq, icons.icons || []);
  };
  const handleCategoryChange = val => {
    setIconLibrary(val);
    setSearchQuery('');
    setCurrentPage(1);
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setSearchedIcons({
      icons: icons.icons
    });
    setCurrentPage(1);
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  }, [iconLibrary, iconSets]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setSelectIcon(value);
  }, [isOpen]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const handle = e => {
      if (!iconRef?.current?.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handle);
    return () => {
      document.removeEventListener('mousedown', handle);
    };
  }, [isOpen, iconRef?.current]);
  const totalIcons = searchedIcons?.icons?.length || 0;
  const hasMore = currentPage * 100 < totalIcons;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const sentinel = sentinelRef.current;
    const container = containerRef.current;
    if (!sentinel || !container || !isOpen || !hasMore) {
      return undefined;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries[0]?.isIntersecting) {
        setCurrentPage(prev => prev + 1);
      }
    }, {
      root: container,
      rootMargin: '150px',
      threshold: 0
    });
    observer.observe(sentinel);
    return () => {
      observer.disconnect();
    };
  }, [isOpen, hasMore, currentPage, searchedIcons]);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: prefix
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: className
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_6__["default"], {
    className: ""
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Flex, {
    align: "center",
    gap: 4,
    justify: "right"
  }, value && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "panel-icon",
    dangerouslySetInnerHTML: {
      __html: (0,_utils_common__WEBPACK_IMPORTED_MODULE_4__.sanitizeSVG)(value)
    }
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    variant: "primary",
    onClick: () => setIsOpen(true),
    icon: "edit"
  }), value && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    className: `${prefix}-removeIconBtn`,
    variant: "tertiary",
    onClick: () => onChange(''),
    icon: "trash"
  }))), isOpen && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}ModalWrapper ${isOpen ? 'isOpen' : ''}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: iconRef,
    className: `${prefix}Modal`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}Header`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}HeaderLogo`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_utils_icons__WEBPACK_IMPORTED_MODULE_7__.LogoSmall, null), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h3", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Icon Library', "faq-and-answers"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}HeaderClose`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_utils_icons__WEBPACK_IMPORTED_MODULE_7__.XMarkIcon, {
    onClick: () => setIsOpen(false)
  }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}Body`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}Sidebar`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("ul", {
    className: `${prefix}SidebarMenu`
  }, items.map((item, i) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    key: i,
    className: `${item.value === iconLibrary ? 'active' : ''}`,
    onClick: () => handleCategoryChange(item.value)
  }, item.label)))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}Main`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}Search`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    value: searchQuery,
    onChange: handleInputChange,
    type: "text",
    className: `${prefix}SearchInput`,
    placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Filter by name...', "faq-and-answers"),
    disabled: !iconSets
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_utils_icons__WEBPACK_IMPORTED_MODULE_7__.MagnifyingGlass, {
    className: `${prefix}SearchIcon`
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}IconsWrapper`
  }, loadError && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: `${prefix}LoadError`
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Could not load the icons. Please close and reopen the library to try again.', "faq-and-answers")), !iconSets && !loadError && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}-loadingWrapper`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Loading_Loading__WEBPACK_IMPORTED_MODULE_8__["default"], {
    text: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Loading icons...', "faq-and-answers"),
    orientation: "vertical"
  })), iconSets && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: containerRef,
    className: `${prefix}Icons`
  }, searchedIcons?.icons?.length === 0 && searchQuery && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: `${prefix}NoResults`
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('No icons found matching your search.', "faq-and-answers")), searchedIcons?.icons?.slice(0, currentPage * 100).map((icon, iconIdx) => {
    const svgIcons = icon.svg || {};
    return Object.keys(svgIcons).map(key => {
      const svgContent = svgIcons[key];
      const isSelected = selectIcon === svgContent;
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        key: `${icon.label}-${key}-${iconIdx}`,
        onClick: () => setSelectIcon(svgContent),
        className: `${prefix}Icon ${isSelected ? 'isActive' : ''} `
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
        dangerouslySetInnerHTML: {
          __html: safeSVG(svgContent)
        }
      }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        className: `${prefix}IconLabel`,
        title: icon.label
      }, icon.label));
    });
  }), hasMore && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: sentinelRef,
    className: `${prefix}Sentinel`
  }))))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}Footer`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    className: `${prefix}FooterInsert`,
    onClick: () => {
      onChange(selectIcon);
      setIsOpen(false);
    }
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Insert', "faq-and-answers"))))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (IconLibrary);

/***/ }),

/***/ "../bpl-tools/Components/IconLibrary/utils/icons.js":
/*!**********************************************************!*\
  !*** ../bpl-tools/Components/IconLibrary/utils/icons.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LogoSmall: () => (/* binding */ LogoSmall),
/* harmony export */   MagnifyingGlass: () => (/* binding */ MagnifyingGlass),
/* harmony export */   XMarkIcon: () => (/* binding */ XMarkIcon)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../utils/data */ "../bpl-tools/utils/data.js");


const LogoSmall = props => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 512",
  ...props
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  fill: _utils_data__WEBPACK_IMPORTED_MODULE_1__.primaryColor,
  d: "m470 163.9c-0.1 35.6-15.8 68-40.5 91.2-24.1 23-57 37.2-92 37.2h-15.4c-38.6 0-69.9 31.3-69.9 69.9v115.2h-89.4c-10.8 0-19.4-8.8-19.4-19.5v-143.8c0-8.7-4.9-17.3-13-20.5-8.3-3.3-16.9-0.9-22.3 4.3-0.2 0.3-0.4 0.4-0.6 0.6-11.3 12.3-27.4 19.9-45.3 19.9-36.8 0-66-31.9-61.8-69.4 3.3-28.9 27.3-52 56.2-54.6 20.2-1.7 38.7 6.2 51.2 19.7 4.8 4.8 12.1 7.3 19.6 5.5 9.6-2.2 16.1-11.3 16.1-21.3v-144c0-10.8 8.7-19.4 19.4-19.4h63.3c11.1 0 21.2 8.1 22.1 19.1 0.4 6.5-1.9 12.4-6 16.5-12.3 11.4-20.1 27.6-20.1 45.6 0 34.4 27.9 62.1 62.2 62.1 34.4 0 62.1-27.7 62.1-62.1 0-18-7.6-34.1-19.8-45.4-0.2-0.2-0.3-0.4-0.6-0.6-4.7-4.9-7-12.2-5-19.7 2.4-9.6 11.8-15.7 21.7-15.6 34.9 0.5 66.5 14.7 89.4 37.6 23.4 23.5 37.9 55.7 37.8 91.5z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  fill: _utils_data__WEBPACK_IMPORTED_MODULE_1__.secondaryColor,
  d: "m470 348.7c0 71.1-57.6 128.7-128.7 128.7h-89.1v-115.2c0-38.6 31.3-69.9 69.9-69.9h15.4c35 0 67.9-14.2 92-37.2 0.9 0.8 1.9 1.7 2.7 2.7 23.4 23.2 37.8 55.4 37.8 90.9z"
}));
const MagnifyingGlass = props => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  height: 20,
  viewBox: "0 0 512 512",
  ...props
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"
}));
const XMarkIcon = props => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  height: 20,
  viewBox: "0 0 20 20",
  fill: "currentColor",
  stroke: "currentColor",
  ...props
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z"
}));

/***/ }),

/***/ "../bpl-tools/Components/Loading/Loading.js":
/*!**************************************************!*\
  !*** ../bpl-tools/Components/Loading/Loading.js ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/Components/Loading/style.scss");

/**
	* Loading Component
	*
	* @props className (optional): '' (String)
	* @props text (optional): 'Loading...' (String)
	* @props orientation (optional): 'horizontal' (String)
	* @props iconSize (optional): '2rem' (String)
	* @props iconThickness (optional): '4px' (String)
	* @props textSize (optional): '18px' (String)
	*/



const Loading = ({
  className = '',
  text = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Loading...', "faq-and-answers"),
  orientation = 'horizontal',
  iconSize = '2rem',
  iconThickness = '4px',
  textSize = '18px'
}) => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `bPlLoading ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `loadingContent ${orientation}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "loadingSpinner",
    style: {
      width: iconSize,
      height: iconSize,
      borderWidth: iconThickness
    }
  }), text && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: "loadingText",
    style: {
      fontSize: textSize
    }
  }, text)));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Loading);

/***/ }),

/***/ "../bpl-tools/Components/IconLibrary/IconLibrary.scss":
/*!************************************************************!*\
  !*** ../bpl-tools/Components/IconLibrary/IconLibrary.scss ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/Loading/style.scss":
/*!**************************************************!*\
  !*** ../bpl-tools/Components/Loading/style.scss ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ })

}]);
//# sourceMappingURL=icon-library.js.map