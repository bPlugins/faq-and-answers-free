import { sanitizeSVG } from "../../../bpl-tools/utils/common";
import { dropHiddenMarkup, dropRemoteAttributes, hasHiddenMarkup, isolateIcon } from "./safeStyles";
import { produce } from "immer";

export const updateData = (attr, value, ...props) => {
  if (props.length === 0) {
    return value;
  }
  const [currentProp, ...remainingProps] = props;
  if (remainingProps.length === 0) {
    return produce(attr, draft => {
      draft[currentProp] = value;
    });
  }
  return produce(attr, draft => {
    if (!Object.prototype.hasOwnProperty.call(draft, currentProp)) {
      draft[currentProp] = {};
    }
    draft[currentProp] = updateData(draft[currentProp], value, ...remainingProps);
  });
};



export const themeSwitch = (theme, attributes) => {
  return produce(attributes, (draft) => {

    draft['theme'] = theme;


    switch (theme) {
      case 'default':
        draft['Styles'] = {
          "container": {
            "background": {
              "color": "#fff"
            },
            "padding": {
              "desktop": {
                "top": "10px",
                "left": "10px",
                "bottom": "10px",
                "right": "10px"
              },
              "tablet": {
                "top": "8px",
                "left": "8px",
                "bottom": "8px",
                "right": "8px"
              },
              "mobile": {
                "top": "8px",
                "left": "8px",
                "bottom": "8px",
                "right": "8px"
              }
            },
            "border": {
              "width": "2px",
              "style": "solid",
              "color": "black",
              "side": "all",
              "radius": "5px"
            }
          },
          "heading": {
            "bg": {
              "color": "linear-gradient(135deg, #4a90e2, #2c5282)"
            },
            "title": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 24,
                  "tablet": 16,
                  "mobile": 12
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "textAlign": "center",
              "colors": {
                "color": "#1a202c"
              }
            },
            "subTitle": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 14,
                  "tablet": 12,
                  "mobile": 9
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "textAlign": "center",
              "colors": {
                "color": "#1a202c"
              }
            },
            "button": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 14,
                  "tablet": 12,
                  "mobile": 9
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "colors": {
                "color": "#ffff"
              },
              "background": {
                "color": "transparent"
              },
              "padding": {
                "desktop": {
                  "top": "8px",
                  "left": "20px",
                  "bottom": "8px",
                  "right": "20px"
                },
                "tablet": {
                  "top": "8px",
                  "left": "18px",
                  "bottom": "8px",
                  "right": "18px"
                },
                "mobile": {
                  "top": "8px",
                  "left": "18px",
                  "bottom": "8px",
                  "right": "18px"
                }
              },
              "border": {
                "width": "2px",
                "style": "solid",
                "color": "#fff",
                "side": "all",
                "radius": "25px"
              }
            }
          },
          "content": {
            "question": {
              "typo": {
                "fontWeight": 400,
                "fontSize": {
                  "desktop": 20,
                  "tablet": 16,
                  "mobile": 15
                },
                "lineHeight": 1.5,
                "fontFamily": 'Aleo'
              },
              "colors": {
                "color": "#2d3e50"
              },
              "background": {
                "color": "#e9e9e9"
              },
              "padding": {
                "desktop": {
                  "top": "15px",
                  "left": "20px",
                  "bottom": "15px",
                  "right": "20px"
                },
                "tablet": {
                  "top": "12px",
                  "left": "18px",
                  "bottom": "12px",
                  "right": "18px"
                },
                "mobile": {
                  "top": "10px",
                  "left": "14px",
                  "bottom": "10px",
                  "right": "14px"
                }
              },
              "border": {
                "width": "0px",
                "style": "solid",
                "color": "",
                "side": "all",
                "radius": "2px"
              }
            },
            "answer": {
              "typo": {
                "fontWeight": 400,
                "fontSize": {
                  "desktop": 17,
                  "tablet": 15,
                  "mobile": 13
                },
                "lineHeight": 1.5,
                "fontFamily": 'Aleo'
              },
              "colors": {
                "color": "#444"
              },
              "background": {
                "color": "#f9f9f9"
              },
              "padding": {
                "desktop": {
                  "top": "20px",
                  "left": "35px",
                  "bottom": "20px",
                  "right": "10px"
                },
                "tablet": {
                  "top": "16px",
                  "left": "26px",
                  "bottom": "16px",
                  "right": "26px"
                },
                "mobile": {
                  "top": "14px",
                  "left": "18px",
                  "bottom": "14px",
                  "right": "18px"
                }
              }
            },
            "icon": {
              "background": {
                "color": "#5a7184"
              },
              "size": {
                "desktop": "40px",
                "tablet": null,
                "mobile": null
              },
              "colors": {
                "color": "#fff"
              },
              "padding": {
                "desktop": {
                  "top": "5px",
                  "left": "5px",
                  "bottom": "5px",
                  "right": "5px"
                },
                "tablet": {
                  "top": "3px",
                  "left": "3px",
                  "bottom": "3px",
                  "right": "3px"
                },
                "mobile": {
                  "top": "2px",
                  "left": "2px",
                  "bottom": "2px",
                  "right": "2px"
                }
              },
              "border": {
                "width": "0px",
                "style": "solid",
                "color": "",
                "side": "all",
                "radius": "2px"
              }
            }
          }
        }
        break;
      case 'themeTwo':
        draft['Styles'] = {
          "container": {
            "background": {
              "color": "#fff"
            },
            "padding": {
              "desktop": {
                "top": "25px",
                "left": "25px",
                "bottom": "25px",
                "right": "25px"
              },
              "tablet": {
                "top": "25px",
                "left": "25px",
                "bottom": "25px",
                "right": "25px"
              },
              "mobile": {
                "top": "25px",
                "left": "25px",
                "bottom": "25px",
                "right": "25px"
              }
            },
            "border": {
              "width": "3px",
              "style": "solid",
              "color": "#3B3B6F",
              "side": "bottom",
              "radius": "7px"
            }
          },
          "heading": {
            "bg": {
              "color": "linear-gradient(135deg, #4a90e2, #2c5282)"
            },
            "title": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 24,
                  "tablet": 20,
                  "mobile": 25
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "textAlign": "center",
              "colors": {
                "color": "#1a202c"
              }
            },
            "subTitle": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 14,
                  "tablet": 12,
                  "mobile": 9
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "textAlign": "center",
              "colors": {
                "color": "#1a202c"
              }
            },
            "button": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 14,
                  "tablet": 12,
                  "mobile": 9
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "colors": {
                "color": "#ffff"
              },
              "background": {
                "color": "transparent"
              },
              "padding": {
                "desktop": {
                  "top": "8px",
                  "left": "20px",
                  "bottom": "8px",
                  "right": "20px"
                },
                "tablet": {
                  "top": "8px",
                  "left": "18px",
                  "bottom": "8px",
                  "right": "18px"
                },
                "mobile": {
                  "top": "8px",
                  "left": "18px",
                  "bottom": "8px",
                  "right": "18px"
                }
              },
              "border": {
                "width": "2px",
                "style": "solid",
                "color": "#fff",
                "side": "all",
                "radius": "25px"
              }
            }
          },
          "content": {
            "question": {
              "typo": {
                "fontWeight": 400,
                "fontSize": {
                  "desktop": 20,
                  "tablet": 18,
                  "mobile": 18
                },
                "lineHeight": 1.5,
                "fontFamily": 'Aleo'
              },
              "colors": {
                "color": "#111"
              },
              "background": {
                "color": "transparent"
              },
              "padding": {
                "desktop": {
                  "top": "2px",
                  "left": "20px",
                  "bottom": "0px",
                  "right": "0px"
                },
                "tablet": {
                  "top": "2px",
                  "left": "20px",
                  "bottom": "0px",
                  "right": "0px"
                },
                "mobile": {
                  "top": "2px",
                  "left": "20px",
                  "bottom": "0px",
                  "right": "0px"
                }
              },
              "border": {
                "width": "3px",
                "style": "solid",
                "color": "black",
                "side": "bottom",
                "radius": "2px"
              }
            },
            "answer": {
              "typo": {
                "fontWeight": 400,
                "fontSize": {
                  "desktop": 16,
                  "tablet": 16,
                  "mobile": 14
                },
                "lineHeight": 1.5,
                "fontFamily": 'Aleo'
              },
              "colors": {
                "color": "#555"
              },
              "background": {
                "color": "transparent"
              },
              "padding": {
                "desktop": {
                  "top": "0px",
                  "left": "20px",
                  "bottom": "0px",
                  "right": "0px"
                },
                "tablet": {
                  "top": "0px",
                  "left": "20px",
                  "bottom": "0px",
                  "right": "0px"
                },
                "mobile": {
                  "top": "0px",
                  "left": "20px",
                  "bottom": "0px",
                  "right": "0px"
                }
              }
            },
            "icon": {
              "background": {
                "color": "#5a7184"
              },
              "size": {
                "desktop": "40px",
                "tablet": null,
                "mobile": null
              },
              "colors": {
                "color": "#fff"
              },
              "padding": {
                "desktop": {
                  "top": "5px",
                  "left": "5px",
                  "bottom": "5px",
                  "right": "5px"
                },
                "tablet": {
                  "top": "3px",
                  "left": "3px",
                  "bottom": "3px",
                  "right": "3px"
                },
                "mobile": {
                  "top": "2px",
                  "left": "2px",
                  "bottom": "2px",
                  "right": "2px"
                }
              },
              "border": {
                "width": "0px",
                "style": "solid",
                "color": "",
                "side": "all",
                "radius": "2px"
              }
            }
          }
        }
        draft['column']["desktop"] = 2
        draft['column']["tablet"] = 1
        draft['column']["mobile"] = 1
        draft['column']["gapX"] = "13px"
        draft['column']["gapY"] = "16px"

        break;
      case 'themeOne':
        draft['Styles'] = {
          "container": {
            "background": {
              "color": "#fff"
            },
            "padding": {
              "desktop": {
                "top": "10px",
                "left": "10px",
                "bottom": "10px",
                "right": "10px"
              },
              "tablet": {
                "top": "8px",
                "left": "8px",
                "bottom": "8px",
                "right": "8px"
              },
              "mobile": {
                "top": "8px",
                "left": "8px",
                "bottom": "8px",
                "right": "8px"
              }
            },
            "border": {
              "width": "2px",
              "style": "solid",
              "color": "black",
              "side": "all",
              "radius": "5px"
            }
          },
          "heading": {
            "bg": {
              "color": "linear-gradient(135deg, #4a90e2, #2c5282)"
            },
            "title": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 24,
                  "tablet": 16,
                  "mobile": 12
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "textAlign": "center",
              "colors": {
                "color": "#1a202c"
              }
            },
            "subTitle": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 14,
                  "tablet": 12,
                  "mobile": 9
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "textAlign": "center",
              "colors": {
                "color": "#1a202c"
              }
            },
            "button": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 14,
                  "tablet": 12,
                  "mobile": 9
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "colors": {
                "color": "#ffff"
              },
              "background": {
                "color": "transparent"
              },
              "padding": {
                "desktop": {
                  "top": "8px",
                  "left": "20px",
                  "bottom": "8px",
                  "right": "20px"
                },
                "tablet": {
                  "top": "8px",
                  "left": "18px",
                  "bottom": "8px",
                  "right": "18px"
                },
                "mobile": {
                  "top": "8px",
                  "left": "18px",
                  "bottom": "8px",
                  "right": "18px"
                }
              },
              "border": {
                "width": "2px",
                "style": "solid",
                "color": "#fff",
                "side": "all",
                "radius": "25px"
              }
            }
          },
          "content": {
            "question": {
              "typo": {
                "fontWeight": 400,
                "fontSize": {
                  "desktop": 20,
                  "tablet": 16,
                  "mobile": 15
                },
                "lineHeight": 1.5,
                "fontFamily": 'Aleo'
              },
              "colors": {
                "color": "#2d3e50"
              },
              "background": {
                "color": "#FDFDFD"
              },
              "padding": {
                "desktop": {
                  "top": "15px",
                  "left": "20px",
                  "bottom": "15px",
                  "right": "20px"
                },
                "tablet": {
                  "top": "12px",
                  "left": "18px",
                  "bottom": "12px",
                  "right": "18px"
                },
                "mobile": {
                  "top": "10px",
                  "left": "14px",
                  "bottom": "10px",
                  "right": "14px"
                }
              },
              "border": {
                "width": "0px",
                "style": "solid",
                "color": "",
                "side": "all",
                "radius": "2px"
              }
            },
            "answer": {
              "typo": {
                "fontWeight": 400,
                "fontSize": {
                  "desktop": 17,
                  "tablet": 15,
                  "mobile": 13
                },
                "lineHeight": 1.5,
                "fontFamily": 'Aleo'
              },
              "colors": {
                "color": "#444"
              },
              "background": {
                "color": "#f9f9f9"
              },
              "padding": {
                "desktop": {
                  "top": "20px",
                  "left": "35px",
                  "bottom": "20px",
                  "right": "10px"
                },
                "tablet": {
                  "top": "16px",
                  "left": "26px",
                  "bottom": "16px",
                  "right": "26px"
                },
                "mobile": {
                  "top": "14px",
                  "left": "18px",
                  "bottom": "14px",
                  "right": "18px"
                }
              }
            },
            "icon": {
              "background": {
                "color": "#5a7184"
              },
              "size": {
                "desktop": "40px",
                "tablet": null,
                "mobile": null
              },
              "colors": {
                "color": "#fff"
              },
              "padding": {
                "desktop": {
                  "top": "5px",
                  "left": "5px",
                  "bottom": "5px",
                  "right": "5px"
                },
                "tablet": {
                  "top": "3px",
                  "left": "3px",
                  "bottom": "3px",
                  "right": "3px"
                },
                "mobile": {
                  "top": "2px",
                  "left": "2px",
                  "bottom": "2px",
                  "right": "2px"
                }
              },
              "border": {
                "width": "0px",
                "style": "solid",
                "color": "",
                "side": "all",
                "radius": "21px"
              }
            }
          }
        }

        break;
      case 'themeNine':
        draft['Styles'] = {
          "container": {
            "background": {
              "color": "#fff"
            },
            "padding": {
              "desktop": {
                "top": "10px",
                "left": "10px",
                "bottom": "10px",
                "right": "10px"
              },
              "tablet": {
                "top": "8px",
                "left": "8px",
                "bottom": "8px",
                "right": "8px"
              },
              "mobile": {
                "top": "8px",
                "left": "8px",
                "bottom": "8px",
                "right": "8px"
              }
            },
            "border": {
              "width": "2px",
              "style": "solid",
              "color": "black",
              "side": "all",
              "radius": "5px"
            }
          },
          "heading": {
            "bg": {
              "color": "linear-gradient(135deg, #4a90e2, #2c5282)"
            },
            "title": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 24,
                  "tablet": 16,
                  "mobile": 12
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "textAlign": "center",
              "colors": {
                "color": "#1a202c"
              }
            },
            "subTitle": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 14,
                  "tablet": 12,
                  "mobile": 9
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "textAlign": "center",
              "colors": {
                "color": "#1a202c"
              }
            },
            "button": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 14,
                  "tablet": 12,
                  "mobile": 9
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "colors": {
                "color": "#ffff"
              },
              "background": {
                "color": "transparent"
              },
              "padding": {
                "desktop": {
                  "top": "8px",
                  "left": "20px",
                  "bottom": "8px",
                  "right": "20px"
                },
                "tablet": {
                  "top": "8px",
                  "left": "18px",
                  "bottom": "8px",
                  "right": "18px"
                },
                "mobile": {
                  "top": "8px",
                  "left": "18px",
                  "bottom": "8px",
                  "right": "18px"
                }
              },
              "border": {
                "width": "2px",
                "style": "solid",
                "color": "#fff",
                "side": "all",
                "radius": "25px"
              }
            }
          },
          "content": {
            "question": {
              "typo": {
                "fontWeight": 400,
                "fontSize": {
                  "desktop": 20,
                  "tablet": 16,
                  "mobile": 15
                },
                "lineHeight": 1.5,
                "fontFamily": 'Aleo'
              },
              "colors": {
                "color": "#FAFDFF"
              },
              "background": {
                "color": "#1C87A3"
              },
              "padding": {
                "desktop": {
                  "top": "15px",
                  "left": "20px",
                  "bottom": "15px",
                  "right": "20px"
                },
                "tablet": {
                  "top": "17px",
                  "left": "18px",
                  "bottom": "17px",
                  "right": "18px"
                },
                "mobile": {
                  "top": "13px",
                  "left": "14px",
                  "bottom": "13px",
                  "right": "14px"
                }
              },
              "border": {
                "width": "0px",
                "style": "solid",
                "color": "",
                "side": "all",
                "radius": "2px"
              }
            },
            "answer": {
              "typo": {
                "fontWeight": 400,
                "fontSize": {
                  "desktop": 17,
                  "tablet": 15,
                  "mobile": 13
                },
                "lineHeight": 1.5,
                "fontFamily": 'Aleo'
              },
              "colors": {
                "color": "#444"
              },
              "background": {
                "color": "#f9f9f9"
              },
              "padding": {
                "desktop": {
                  "top": "20px",
                  "left": "35px",
                  "bottom": "20px",
                  "right": "10px"
                },
                "tablet": {
                  "top": "16px",
                  "left": "26px",
                  "bottom": "16px",
                  "right": "26px"
                },
                "mobile": {
                  "top": "14px",
                  "left": "18px",
                  "bottom": "14px",
                  "right": "18px"
                }
              }
            },
            "icon": {
              "background": {
                "color": "#56d0b9"
              },
              "size": {
                "desktop": "60px",
                "tablet": "60px",
                "mobile": "50px"
              },
              "colors": {
                "color": "#ffffff"
              },
              "padding": {
                "desktop": {
                  "top": "5px",
                  "left": "5px",
                  "bottom": "5px",
                  "right": "5px"
                },
                "tablet": {
                  "top": "3px",
                  "left": "3px",
                  "bottom": "3px",
                  "right": "3px"
                },
                "mobile": {
                  "top": "2px",
                  "left": "2px",
                  "bottom": "2px",
                  "right": "2px"
                }
              },
              "border": {
                "width": "0px",
                "style": "solid",
                "color": "",
                "side": "all",
                "radius": "6px"
              }
            }
          }
        }

        break;
      case 'themeThree':
        draft['Styles'] = {
          "container": {
            "background": {
              "color": "#fff"
            },
            "padding": {
              "desktop": {
                "top": "0px",
                "left": "0px",
                "bottom": "0px",
                "right": "0px"
              },
              "tablet": {
                "top": "0px",
                "left": "0px",
                "bottom": "0px",
                "right": "0px"
              },
              "mobile": {
                "top": "0px",
                "left": "0px",
                "bottom": "0px",
                "right": "0px"
              }
            },
            "border": {
              "width": "2px",
              "style": "solid",
              "color": "black",
              "side": "all",
              "radius": "5px"
            }
          },
          "heading": {
            "bg": {
              "color": "linear-gradient(135deg, #4a90e2, #2c5282)"
            },
            "title": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 24,
                  "tablet": 16,
                  "mobile": 12
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "textAlign": "center",
              "colors": {
                "color": "#1a202c"
              }
            },
            "subTitle": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 14,
                  "tablet": 12,
                  "mobile": 9
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "textAlign": "center",
              "colors": {
                "color": "#1a202c"
              }
            },
            "button": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 14,
                  "tablet": 12,
                  "mobile": 9
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "colors": {
                "color": "#ffff"
              },
              "background": {
                "color": "transparent"
              },
              "padding": {
                "desktop": {
                  "top": "8px",
                  "left": "20px",
                  "bottom": "8px",
                  "right": "20px"
                },
                "tablet": {
                  "top": "8px",
                  "left": "18px",
                  "bottom": "8px",
                  "right": "18px"
                },
                "mobile": {
                  "top": "8px",
                  "left": "18px",
                  "bottom": "8px",
                  "right": "18px"
                }
              },
              "border": {
                "width": "2px",
                "style": "solid",
                "color": "#fff",
                "side": "all",
                "radius": "25px"
              }
            }
          },
          "content": {
            "question": {
              "typo": {
                "fontWeight": 400,
                "fontSize": {
                  "desktop": 20,
                  "tablet": 16,
                  "mobile": 14
                },
                "lineHeight": 1,
                "fontFamily": 'Aleo'
              },
              "colors": {
                "color": "#1b3d4a"
              },
              "background": {
                "color": "#b9edf1"
              },
              "padding": {
                "desktop": {
                  "top": "8px",
                  "left": "6px",
                  "bottom": "30px",
                  "right": "6px"
                },
                "tablet": {
                  "top": "8px",
                  "left": "6px",
                  "bottom": "30px",
                  "right": "6px"
                },
                "mobile": {
                  "top": "8px",
                  "left": "5px",
                  "bottom": "1px",
                  "right": "5px"
                }
              },
              "border": {
                "width": "0px",
                "style": "solid",
                "color": "",
                "side": "all",
                "radius": "2px"
              }
            },
            "answer": {
              "typo": {
                "fontWeight": 400,
                "fontSize": {
                  "desktop": 16,
                  "tablet": 14,
                  "mobile": 12
                },
                "lineHeight": 1.5,
                "fontFamily": 'Aleo'
              },
              "colors": {
                "color": "#444"
              },
              "background": {
                "color": "transparent"
              },
              "padding": {
                "desktop": {
                  "top": "10px",
                  "left": "10px",
                  "bottom": "10px",
                  "right": "30px"
                },
                "tablet": {
                  "top": "10px",
                  "left": "10px",
                  "bottom": "10px",
                  "right": "30px"
                },
                "mobile": {
                  "top": "5px",
                  "left": "13px",
                  "bottom": "5px",
                  "right": "5px"
                }
              }
            },
            "icon": {
              "background": {
                "color": "#5a7184"
              },
              "size": {
                "desktop": "40px",
                "tablet": null,
                "mobile": null
              },
              "colors": {
                "color": "#fff"
              },
              "padding": {
                "desktop": {
                  "top": "5px",
                  "left": "5px",
                  "bottom": "5px",
                  "right": "5px"
                },
                "tablet": {
                  "top": "3px",
                  "left": "3px",
                  "bottom": "3px",
                  "right": "3px"
                },
                "mobile": {
                  "top": "2px",
                  "left": "2px",
                  "bottom": "2px",
                  "right": "2px"
                }
              },
              "border": {
                "width": "0px",
                "style": "solid",
                "color": "",
                "side": "all",
                "radius": "24px"
              }
            }
          }
        }
        draft['column']["desktop"] = 2
        draft['column']["tablet"] = 1
        draft['column']["mobile"] = 1
        draft['column']["gapX"] = "0px"
        draft['column']["gapY"] = "0px"
        break;
      case 'themeFour':
        draft['Styles'] = {
          "container": {
            "background": {
              "color": "#fff"
            },
            "padding": {
              "desktop": {
                "top": "10px",
                "left": "10px",
                "bottom": "10px",
                "right": "10px"
              },
              "tablet": {
                "top": "8px",
                "left": "8px",
                "bottom": "8px",
                "right": "8px"
              },
              "mobile": {
                "top": "8px",
                "left": "8px",
                "bottom": "8px",
                "right": "8px"
              }
            },
            "border": {
              "width": "2px",
              "style": "solid",
              "color": "black",
              "side": "all",
              "radius": "5px"
            }
          },
          "heading": {
            "bg": {
              "color": "linear-gradient(135deg, #4a90e2, #2c5282)"
            },
            "title": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 24,
                  "tablet": 16,
                  "mobile": 12
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "textAlign": "center",
              "colors": {
                "color": "#1a202c"
              }
            },
            "subTitle": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 14,
                  "tablet": 12,
                  "mobile": 9
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "textAlign": "center",
              "colors": {
                "color": "#1a202c"
              }
            },
            "button": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 14,
                  "tablet": 12,
                  "mobile": 9
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "colors": {
                "color": "#ffff"
              },
              "background": {
                "color": "transparent"
              },
              "padding": {
                "desktop": {
                  "top": "8px",
                  "left": "20px",
                  "bottom": "8px",
                  "right": "20px"
                },
                "tablet": {
                  "top": "8px",
                  "left": "18px",
                  "bottom": "8px",
                  "right": "18px"
                },
                "mobile": {
                  "top": "8px",
                  "left": "18px",
                  "bottom": "8px",
                  "right": "18px"
                }
              },
              "border": {
                "width": "2px",
                "style": "solid",
                "color": "#fff",
                "side": "all",
                "radius": "25px"
              }
            }
          },
          "content": {
            "question": {
              "typo": {
                "fontWeight": 400,
                "fontSize": {
                  "desktop": 20,
                  "tablet": 16,
                  "mobile": 15
                },
                "lineHeight": 0,
                "fontFamily": 'Aleo'
              },
              "colors": {
                "color": "#1b3d4a"
              },
              "background": {
                "color": "#b9edf1"
              },
              "padding": {
                "desktop": {
                  "top": "6px",
                  "left": "20px",
                  "bottom": "2px",
                  "right": "20px"
                },
                "tablet": {
                  "top": "6px",
                  "left": "18px",
                  "bottom": "2px",
                  "right": "18px"
                },
                "mobile": {
                  "top": "6px",
                  "left": "14px",
                  "bottom": "2px",
                  "right": "14px"
                }
              },
              "border": {
                "width": "0px",
                "style": "solid",
                "color": "",
                "side": "all",
                "radius": "2px"
              }
            },
            "answer": {
              "typo": {
                "fontWeight": 400,
                "fontSize": {
                  "desktop": 16,
                  "tablet": 12,
                  "mobile": 14
                },
                "lineHeight": 1.5,
                "fontFamily": 'Aleo'
              },
              "colors": {
                "color": "#444"
              },
              "background": {
                "color": "transparent"
              },
              "padding": {
                "desktop": {
                  "top": "20px",
                  "left": "35px",
                  "bottom": "20px",
                  "right": "50px"
                },
                "tablet": {
                  "top": "20px",
                  "left": "26px",
                  "bottom": "20px",
                  "right": "26px"
                },
                "mobile": {
                  "top": "20px",
                  "left": "18px",
                  "bottom": "20px",
                  "right": "18px"
                }
              }
            },
            "icon": {
              "background": {
                "color": "#5a7184"
              },
              "size": {
                "desktop": "40px",
                "tablet": null,
                "mobile": null
              },
              "colors": {
                "color": "#fff"
              },
              "padding": {
                "desktop": {
                  "top": "5px",
                  "left": "5px",
                  "bottom": "5px",
                  "right": "5px"
                },
                "tablet": {
                  "top": "3px",
                  "left": "3px",
                  "bottom": "3px",
                  "right": "3px"
                },
                "mobile": {
                  "top": "2px",
                  "left": "2px",
                  "bottom": "2px",
                  "right": "2px"
                }
              },
              "border": {
                "width": "0px",
                "style": "solid",
                "color": "",
                "side": "all",
                "radius": "24px"
              }
            }
          }
        }
        draft['column']["desktop"] = 2
        draft['column']["tablet"] = 1
        draft['column']["mobile"] = 1
        draft['column']["gapX"] = "13px"
        draft['column']["gapY"] = "16px"
        break;
      case 'themeThirteen':
        draft['Styles'] = {
          "container": {
            "background": {
              "color": "#fff"
            },
            "padding": {
              "desktop": {
                "top": "10px",
                "left": "10px",
                "bottom": "10px",
                "right": "10px"
              },
              "tablet": {
                "top": "8px",
                "left": "8px",
                "bottom": "8px",
                "right": "8px"
              },
              "mobile": {
                "top": "8px",
                "left": "8px",
                "bottom": "8px",
                "right": "8px"
              }
            },
            "border": {
              "width": "2px",
              "style": "solid",
              "color": "black",
              "side": "all",
              "radius": "5px"
            }
          },
          "heading": {
            "bg": {
              "color": "linear-gradient(135deg, #4a90e2, #2c5282)"
            },
            "title": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 24,
                  "tablet": 16,
                  "mobile": 12
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "textAlign": "center",
              "colors": {
                "color": "#1a202c"
              }
            },
            "subTitle": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 14,
                  "tablet": 12,
                  "mobile": 9
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "textAlign": "center",
              "colors": {
                "color": "#1a202c"
              }
            },
            "button": {
              "typo": {
                "fontWeight": 600,
                "fontSize": {
                  "desktop": 14,
                  "tablet": 12,
                  "mobile": 9
                },
                "lineHeight": 1.5,
                "fontFamily": "Montserrat, sans-serif"
              },
              "colors": {
                "color": "#ffff"
              },
              "background": {
                "color": "transparent"
              },
              "padding": {
                "desktop": {
                  "top": "8px",
                  "left": "20px",
                  "bottom": "8px",
                  "right": "20px"
                },
                "tablet": {
                  "top": "8px",
                  "left": "18px",
                  "bottom": "8px",
                  "right": "18px"
                },
                "mobile": {
                  "top": "8px",
                  "left": "18px",
                  "bottom": "8px",
                  "right": "18px"
                }
              },
              "border": {
                "width": "2px",
                "style": "solid",
                "color": "#fff",
                "side": "all",
                "radius": "25px"
              }
            }
          },
          "content": {
            "question": {
              "typo": {
                "fontWeight": 400,
                "fontSize": {
                  "desktop": 20,
                  "tablet": 16,
                  "mobile": 15
                },
                "lineHeight": 1.5,
                "fontFamily": 'Aleo'
              },
              "colors": {
                "color": "#2d3e50"
              },
              "background": {
                "color": "transparent"
              },
              "padding": {
                "desktop": {
                  "top": "0px",
                  "left": "0px",
                  "bottom": "0px",
                  "right": "0px"
                },
                "tablet": {
                  "top": "0px",
                  "left": "0px",
                  "bottom": "0px",
                  "right": "0px"
                },
                "mobile": {
                  "top": "0px",
                  "left": "0px",
                  "bottom": "0px",
                  "right": "0px"
                }
              },
              "border": {
                "width": "0px",
                "style": "solid",
                "color": "",
                "side": "all",
                "radius": "2px"
              }
            },
            "answer": {
              "typo": {
                "fontWeight": 400,
                "fontSize": {
                  "desktop": 17,
                  "tablet": 15,
                  "mobile": 13
                },
                "lineHeight": 1.5,
                "fontFamily": 'Aleo'
              },
              "colors": {
                "color": "#444"
              },
              "background": {
                "color": "#f9f9f9"
              },
              "padding": {
                "desktop": {
                  "top": "20px",
                  "left": "35px",
                  "bottom": "20px",
                  "right": "10px"
                },
                "tablet": {
                  "top": "16px",
                  "left": "26px",
                  "bottom": "16px",
                  "right": "26px"
                },
                "mobile": {
                  "top": "14px",
                  "left": "18px",
                  "bottom": "14px",
                  "right": "18px"
                }
              }
            },
            "icon": {
              "background": {
                "color": "transparent"
              },
              "size": {
                "desktop": "40px",
                "tablet": null,
                "mobile": null
              },
              "colors": {
                "color": "#070606ff"
              },
              "padding": {
                "desktop": {
                  "top": "5px",
                  "left": "5px",
                  "bottom": "5px",
                  "right": "5px"
                },
                "tablet": {
                  "top": "3px",
                  "left": "3px",
                  "bottom": "3px",
                  "right": "3px"
                },
                "mobile": {
                  "top": "2px",
                  "left": "2px",
                  "bottom": "2px",
                  "right": "2px"
                }
              },
              "border": {
                "width": "0px",
                "style": "solid",
                "color": "",
                "side": "all",
                "radius": "2px"
              }
            }
          }
        }
        break;


    }

  })
}
/**
 * An SVG string, cleaned before it is injected with dangerouslySetInnerHTML.
 *
 * The open/close icons are saved block attributes, so anyone who can edit a
 * post could otherwise put a script into the page. Every theme re-renders on
 * each change, so each cleaned icon is cached by its markup.
 */
const safeSVGCache = new Map();

export const safeSVG = (svg) => {
  if ('string' !== typeof svg || '' === svg) {
    return '';
  }

  if (!safeSVGCache.has(svg)) {
    // The block's default icons were saved with a JSX-style attribute
    // (strokeWidth={0}). Browsers' HTML parser let that through, but the SVG
    // sanitizer parses strictly as XML and would reject the whole icon, so
    // such values are quoted first.
    const xml = svg.replace(/(\s[a-zA-Z_:][-a-zA-Z0-9_:.]*)=\{([^{}"'<>]*)\}/g, '$1="$2"');

    safeSVGCache.set(svg, isolateIcon(dropRemoteAttributes(dropHiddenMarkup(sanitizeSVG(xml)))));
  }

  return safeSVGCache.get(svg);
};

// The icon for the settings panel, which cleans it with sanitizeSVG() only:
// unchanged unless it brings CSS of its own, hidden markup, or a character that
// a value loading a file needs ("(" or "\", also written as an entity). An icon
// with hidden markup never falls back to the saved text.
export const panelIcon = (svg) => {
  if ('string' !== typeof svg) {
    return svg;
  }

  if (hasHiddenMarkup(svg)) {
    return safeSVG(svg);
  }

  return (/style|[(\\&]/i.test(svg) && safeSVG(svg)) || svg;
};
