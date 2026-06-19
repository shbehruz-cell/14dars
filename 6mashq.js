function mostFrequentChar(str) {
  const charMap = new Map();
  let maxChar = "";
  let maxCount = 0;

  for (let char of str) {
    if (char === " ") continue;
    charMap.set(char, (charMap.get(char) || 0) + 1);
  }

  for (let [char, count] of charMap) {
    if (count > maxCount) {
      maxCount = count;
      maxChar = char;
    }
  }

  return { char: maxChar, count: maxCount };
}

console.log(mostFrequentChar("javascript"))