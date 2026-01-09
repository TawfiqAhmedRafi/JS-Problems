// P5 Remove Duplicates from Array
function removeDuplicates(a) {
  let uniqueArray = [];
  for (let i = 0; i < a.length; i++) {
    if (!uniqueArray.includes(a[i])) {
      uniqueArray.push(a[i]);
    }
  }
  return uniqueArray;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));