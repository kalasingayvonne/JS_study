let my_arr = [23, "Jane", 560, ["Lesson", "Maths", { "currency": "KES" }], 987, 76, "John"];

// 1. Display KES
// my_arr[3] is the inner array, [2] is the object inside it, then .currency
console.log(my_arr[3][2].currency); // KES

// 2. Display 560
console.log(my_arr[2]); // 560

// 3. Display Maths
console.log(my_arr[3][1]); // Maths

// 4. Add the key "amount" with value 90 to the currency object
my_arr[3][2].amount = 90;
console.log(my_arr[3][2]); // { currency: 'KES', amount: 90 }

// 5. Reverse 987 to 789 without a built-in method and without typing 789
// Take the last digit each time and build the new number from it
let num = my_arr[4];   // 987
let reversed = 0;

while (num > 0) {
  let digit = num % 10;                // last digit: 7, then 8, then 9
  reversed = reversed * 10 + digit;    // 7, then 78, then 789
  num = (num - digit) / 10;            // remove the last digit: 98, then 9, then 0
}

my_arr[4] = reversed;
console.log(my_arr[4]); // 789

// Alternative using the hint (this uses built-in methods):
// let flipped = Number(String(987).split("").reverse().join(""));
// console.log(flipped); // 789

// 6. Change "John" to "Jane"
my_arr[6] = "Jane";
console.log(my_arr[6]); // Jane

// Show the final array
console.log(my_arr);