// P3 Check for  Palindrome
function isPal(s) {
  let reversedStr = "";
  for (let i = s.length - 1; i >= 0; i--) {
    reversedStr += s[i];
  }
  return s === reversedStr;
}
console.log(isPal("madam"));
console.log(isPal("hello"));
