import { colors } from '../constants/colors';

/**
 * Creates focus handler for input fields
 * @param {string} focusColor - Color to use on focus (default: purple)
 * @returns {Function} - Event handler function
 */
export const createFocusHandler = (focusColor = colors.border.inputFocus) => {
  return (e) => {
    e.target.style.borderColor = focusColor;
  };
};

/**
 * Creates blur handler for input fields
 * @param {string} blurColor - Color to use on blur (default: gray)
 * @returns {Function} - Event handler function
 */
export const createBlurHandler = (blurColor = colors.border.input) => {
  return (e) => {
    e.target.style.borderColor = blurColor;
  };
};

