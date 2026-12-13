function sum_numbers(){
    let x=5
    let y=10
    console.log(x+y)
}
sum_numbers()

function sum_values(x,y){
    console.log(x+y);
    
}
sum_values(1,2)
sum_values(2,4)
sum_values(2,5)


//write a function that checks whether any number is even or odd

function checkEvenOdd(num) {
  if (num % 2 === 0) {
    return "even";
  } else {
    return "odd";
  }
}

console.log(checkEvenOdd(8));   // even
console.log(checkEvenOdd(15));  // odd
console.log(checkEvenOdd(0));  