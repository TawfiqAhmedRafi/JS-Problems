// P2 Count Vowels in a string
function vowelCount (s){
    let count = 0;
    const vowels = 'aeiouAEIOU';
    for(let i=0 ; i<s.length; i++){
        if(vowels.includes(s[i])){
            count ++;
        }
    }
    return count;
}
console.log(vowelCount("programming"));