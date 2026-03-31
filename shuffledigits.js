//rearranging the digits, to get the biggest number that is still smaller than the original number
//i.e 2017,,Some smaller numbers:

//2017 
//172
// 1702
//The answer is 2017 because it’s the closest smaller number.
//1.create a function
function nextSmaller(n){
    //2. Convert number into digits
     let digits = String(n).split('');// split used to split every character
     
     let i = digits.length - 1;
  while (i > 0 && digits[i - 1] <= digits[i]) {
    i--;
  }
  if (i === 0) return -1;

  // Step 2: find the largest digit smaller than digits[i-1]
  let j = digits.length - 1;
  while (digits[j] >= digits[i - 1]) {
    j--;
  }

  // Step 3: swap
  [digits[i - 1], digits[j]] = [digits[j], digits[i - 1]];

  // Step 4: sort the right side in descending order
  let right = digits.slice(i).sort((a, b) => b - a);
  digits = digits.slice(0, i).concat(right);

  // Step 5: avoid leading zero
  if (digits[0] === '0') return -1;

  return Number(digits.join(''));
}
console.log(nextSmaller(21));    
console.log(nextSmaller(531));   
console.log(nextSmaller(2071)); 
console.log(nextSmaller(123));   
