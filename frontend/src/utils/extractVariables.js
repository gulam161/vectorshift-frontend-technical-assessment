/**
 * Extracts JavaScript variable names from text that are surrounded by double curly brackets
 * @param {string} text - The text to search for variables
 * @returns {string[]} - Array of unique variable names found
 */
export const extractVariables = (text) => {
  if (!text || typeof text !== 'string') {
    return [];
  }

  const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
  const variables = [];
  let match;
  
  while ((match = regex.exec(text)) !== null) {
    const varName = match[1].trim();
    if (varName && !variables.includes(varName)) {
      variables.push(varName);
    }
  }

  console.log("variables: ", variables);
  console.log("text: ", text);
  
  return variables;
};

