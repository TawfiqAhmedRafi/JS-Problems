// P4 Find the Maximum Number
function findMax(n) {
    let max = n[0];
    for (let i = 1; i < n.length; i++) {
        if (n[i] > max) {
            max = n[i];
        }
    }
    return max;
}
console.log(findMax([5,1,9,3]));