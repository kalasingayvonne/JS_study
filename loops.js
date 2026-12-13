for (let i=1; i<=10; i++){
    console.log(i)
}

for (let v=180; v>=110; v--){
    console.log(v)
}

for (let i = 25; i <= 50; i++) {
  if (i % 2 !== 0) {
    console.log(i);
  }
}

let fruits=['mango','apple','banana','peach']

for (let i=0;i<=3; i++){
    console.log(fruits[1])
}

let numbers = [102,33,21,20,2,4,77,30]

let even = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    even.push(numbers[i]);
  }
}

console.log(even); // [102, 20, 2, 4, 30]