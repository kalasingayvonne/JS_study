let x=Number(Prompt("Enter a random number"))
//program to checkif number is even
if ( x%2==0){
    console.log("even")
}else{
    console.log("odd")
}

//program that takes someone's age as input and checks whether they are eligible to drive

let age = prompt("Enter your age:");
age = Number(age); // convert the text input into a number

if (age >= 18) {
    console.log("You are eligible to drive");
} else {
    console.log("You are not eligible to drive");
}

//write a program that takes 3 numeric inputs and returns the largest of the three
let num1 = 15;
let num2 = 42;
let num3 = 8;

if (num1 >= num2 && num1 >= num3) {
    console.log("The largest number is " + num1);
} else if (num2 >= num1 && num2 >= num3) {
    console.log("The largest number is " + num2);
} else {
    console.log("The largest number is " + num3);
}

//slide task 69