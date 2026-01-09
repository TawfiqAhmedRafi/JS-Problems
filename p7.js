// P7 Find Even Numbers in an Array
function findEven(a){
    let even = [];
    for (let i=0 ; i<a.length ; i++){
        if(a[i]%2 === 0){
            even.push(a[i]);
        }
    }
    return even;
}

console.log(findEven([1,2,3,4,5,6]));