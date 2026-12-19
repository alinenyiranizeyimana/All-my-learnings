function capitalizeAfterSpecialChar(sentence) {
    const splitword = sentence.split(/(\W+|_)/);
    const modified = splitword.map((word, index) => {
      if (index === 0) {
        // Check if it's the first word
        return word.toLowerCase();
      } else if (/\w/.test(word)) {
        // Check if it contains letters
        return word.toLowerCase();
      } else if (/\W/.test(word) && /\w/.test(splitword[index + 1])) {
        // Check if it's a special character followed by a word
        return word + splitword[index + 1].charAt(0).toUpperCase() + splitword[index + 1].slice(1).toLowerCase();
      }
      return word;
    });
    return modified.join('');
  }
  

// Example usage
const sentence = "this_is a test! it follows special characters, like: @ and $.";
const modifiedSentence = capitalizeAfterSpecialChar(sentence);
console.log(modifiedSentence);
