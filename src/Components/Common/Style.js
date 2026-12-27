import { deskBreakpoint, mobileBreakpoint, tabBreakpoint } from '../../../../bpl-tools/utils/data';
import { getBackgroundCSS, getBorderCSS, getBoxCSS, getTypoCSS, isValidCSS, } from "../../../../bpl-tools/utils/getCSS";
import { cleanStyles } from '../../utils/safeStyles';

/**
 * The Google Fonts @import of one text style, or an empty string.
 *
 * The layout presets save a CSS font list ("Montserrat, sans-serif"), which is
 * not a font Google has: it answered 400 and the text stayed in the fallback
 * font. Nothing is requested for such a value, and the text looks as before.
 * The font picker saves a single name ("Montserrat"), and that one is loaded.
 *
 * @param {Object} typo A typography value.
 * @return {string} CSS.
 */
const googleFontLink = (typo) => /,|^\s*(sans-serif|serif|monospace|cursive|fantasy|system-ui)\s*$/i.test(typo?.fontFamily || '')
	? ''
	: getTypoCSS('', typo).googleFontLink;

const Style = ({ attributes, id }) => {

	const { align, theme = '' } = attributes || {};

	// Cleaned here, so the editor gets the same safe values as the front end.
	const column = cleanStyles(attributes?.column) || {};
	const Styles = cleanStyles(attributes?.Styles) || {};

	const { heading = {}, content = {}, container = {} } = Styles || {};

	const { title = {} } = heading || {};
	const { question = {}, answer = {}, icon = {} } = content || {};


	const mainSl = `#${id}`;
	const blockSl = `${mainSl} .afaq-main-wrapper`;
	const wrapperSl = `${blockSl} .afaq-container-style`;
	/*--heading---*/
	const cardSl = `${wrapperSl} .afaq-card`;
	const numberSl = `${wrapperSl} .afaq-number`;
	/*---content---*/
	const contentWrapperSl = ` ${wrapperSl} .afaq-content-container`;
	const questionDivSl = `${wrapperSl} .afaq-question`;
	const questionSl = `${wrapperSl} .afaq-question-title`;
	const answerDivSl = `${wrapperSl} .afaq-answer`;
	const answerSl = `${wrapperSl} .afaq-answer-para`;
	const iconSl = `${wrapperSl} .afaq-icon svg `;
	const cardThemeFour = `${wrapperSl} .afaq-panel-content`;
	const themeFourSectionSl = `${wrapperSl} .afaq-theme-four-section`

	// ThemeTwo
	const timelineIconSl = `${mainSl} .afaq-timeline-icon`;

	return <style dangerouslySetInnerHTML={{
		__html: `
		${googleFontLink(title?.typo)}
		${googleFontLink(question?.typo)}
		${googleFontLink(answer?.typo)}

	    ${getTypoCSS(questionSl, question?.typo).styles} 
	    ${getTypoCSS(timelineIconSl, question?.typo).styles} 
        ${getTypoCSS(answerSl, answer?.typo).styles}  
		${getTypoCSS(numberSl, title?.typo).styles}   

		${deskBreakpoint}{
		   ${contentWrapperSl}{
		      grid-template-columns: repeat(${align ? column?.desktop : 2}, 1fr);
			  column-gap : ${column?.gapY};
			  row-gap : ${column?.gapX};
		   }
		}
		${tabBreakpoint}{ 
		   ${contentWrapperSl}{ 
			   grid-template-columns: repeat(${align ? column?.tablet : 1}, 1fr);
			   column-gap : ${column?.gapY};
			   row-gap : ${column?.gapX};
			} 
		}
		${mobileBreakpoint}{ 
		   ${contentWrapperSl}{ 
			   grid-template-columns: repeat(${align ? column?.mobile : 1}, 1fr);
			   column-gap : ${column?.gapY};
			   row-gap : ${column?.gapX};
			} 
		}	
		${questionDivSl}{
		 ${getBackgroundCSS(question?.background)} 
		 padding: ${getBoxCSS(question?.padding?.desktop)};
		}
		${tabBreakpoint}{ 
		   ${questionDivSl}{ 
			   padding: ${getBoxCSS(question?.padding?.tablet)};
			} 
		}

		${mobileBreakpoint}{ 
		   ${questionDivSl}{ 
			   padding: ${getBoxCSS(question?.padding?.mobile)};
			} 
		}

		${questionSl}{
          color: ${question?.colors?.color};
		}
		

		${answerDivSl}{
		  ${getBackgroundCSS(answer?.background)}
		}
		${answerSl}{
		  padding: ${getBoxCSS(answer?.padding?.desktop)};
		}
		${tabBreakpoint}{ 
		   ${answerSl}{ 
			   padding: ${getBoxCSS(answer?.padding?.tablet)};
			} 
		}

		${mobileBreakpoint}{ 
		   ${answerSl}{ 
			   padding: ${getBoxCSS(answer?.padding?.mobile)};
			} 
		}

		${answerSl}{
		  color: ${answer?.colors?.color};
		}

		${iconSl}{	  
		  ${isValidCSS('width', icon?.size?.desktop)}
		  ${isValidCSS('height', icon?.size?.desktop)}
		  fill: ${icon?.colors?.color};
		  ${getBorderCSS(icon?.border)};
		  ${getBackgroundCSS(icon?.background)}
		  
		}
		${timelineIconSl}{
		   color : ${icon?.colors?.color};
		    ${getBorderCSS(icon?.border)};
		   ${getBackgroundCSS(icon?.background)}
		   ${isValidCSS('width', icon?.size?.desktop)}
		   ${isValidCSS('height', icon?.size?.desktop)}
		}
		${deskBreakpoint}{
		   ${iconSl}{ 
		      padding: ${getBoxCSS(icon?.padding?.desktop)};
	       }
		}
		${tabBreakpoint}{ 
		   ${iconSl}{ 
			   padding: ${getBoxCSS(icon?.padding?.tablet)};
			   width: ${icon?.size?.tablet};
			   height: ${icon?.size?.tablet};
			} 
			${timelineIconSl}{
		       width: ${icon?.size?.tablet};
			   height: ${icon?.size?.tablet};
	     	}
		}

		${mobileBreakpoint}{ 
		   ${iconSl}{ 
			   padding: ${getBoxCSS(icon?.padding?.mobile)};
			   width: ${icon?.size?.mobile};
			   height: ${icon?.size?.mobile};
			} 
			${timelineIconSl}{
		       width: ${icon?.size?.mobile};
			   height: ${icon?.size?.mobile};
		    }
		}
	
		${'themeTwo' === theme ? `
			${cardSl}{
				padding: ${getBoxCSS(container?.padding?.desktop)};
				${getBackgroundCSS(container?.background)}
				${getBorderCSS(container?.border)};
			}
			${numberSl}{
				color: ${title?.colors?.color};
			}
			${tabBreakpoint}{
				${cardSl}{
					padding: ${getBoxCSS(container?.padding?.tablet)};
				}
			}
			${mobileBreakpoint}{
				${cardSl}{
					padding: ${getBoxCSS(container?.padding?.mobile)};
				}
			}
		` : ''}

		${'themeFour' === theme ? `
			${cardThemeFour}{
				padding: ${getBoxCSS(answer?.padding?.desktop)};
			}
			${themeFourSectionSl}{
				border: 1px solid ${question?.colors?.color};
			}
			${tabBreakpoint}{
				${cardThemeFour}{
					padding: ${getBoxCSS(answer?.padding?.tablet)};
				}
			}
			${mobileBreakpoint}{
				${cardThemeFour}{
					padding: ${getBoxCSS(answer?.padding?.mobile)};
				}
			}
		` : ''}
	`}} />;
}
export default Style;


