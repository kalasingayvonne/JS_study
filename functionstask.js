// TASK 1: Area of a triangle
function triangle_area(base, height) {
    let area = 0.5 * base * height
    return area
}

let base = Number(prompt("Enter the base"))
let height = Number(prompt("Enter the height"))
let triangle = triangle_area(base, height)   //function call
console.log(triangle)


// TASK 2: Odd or even (extra: divisible by 4)
function check_number(num) {
    let result
    if (num % 2 === 0) {
        result = "even"
    } else {
        result = "odd"
    }
    if (num % 4 === 0) {
        result = result + " (divisible by 4)"
    }
    return result
}

let number = Number(prompt("Enter a number"))
let number_result = check_number(number)   //function call
console.log(number_result)


// EXTRA: Email validation
function verify_email(email) {
    let result
    if (email.includes("@") && email.includes(".")) {
        result = "valid email"
    } else {
        result = "Invalid email"
    }
    return result
}

let email = prompt("Enter email")
let check_mail = verify_email(email)   //function call
console.log(check_mail)


// EXTRA: Student grade
function get_grade(marks) {
    let grade
    if (marks < 0 || marks > 100 || isNaN(marks)) {
        grade = "Marks must be between 0 and 100"
    } else if (marks > 79) {
        grade = "A"
    } else if (marks >= 60) {
        grade = "B"
    } else if (marks >= 50) {
        grade = "C"
    } else if (marks >= 40) {
        grade = "D"
    } else {
        grade = "E"
    }
    return grade
}

let marks = Number("Enter the student marks (0 to 100)")
let student_grade = get_grade(marks)   //function call
console.log(student_grade)

//TASK 15: Using Python or PHP or Java or Ruby or JavaScript
//Write a program that takes input of someone's basic salary and benefits, adds them to find the gross salary then uses  the gross salary to find the NHIF. 
//To find the Kenya NHIF Rate using THIS LINK:  

let basic = Number(prompt("Enter basic salary"))
let benefits = Number(prompt("Enter benefits"))

function calculate_gross(basic, benefits) {
    return basic + benefits
}

let gross = calculate_gross(basic, benefits)   //function call
console.log(gross)


//TASK 16: Using Python or PHP or Java or Ruby or JavaScript
//Continue with the program above, then use  the gross salary to find the NSSF. 
//To find the Kenya NSSF Rate  using 6% of the Gross Salary. BUT ONLY A MINIMUM OF 18,000 Gross Salary CAN BE USED IN NSSF. 
//Write a normal program but use functions if you feel comfortable.


function calculate_nhif(gross) {
    let nhif
    if (gross < 6000) {
        nhif = 150
    } else if (gross < 8000) {
        nhif = 300
    } else if (gross < 12000) {
        nhif = 400
    } else if (gross < 15000) {
        nhif = 500
    } else if (gross < 20000) {
        nhif = 600
    } else if (gross < 25000) {
        nhif = 750
    } else if (gross < 30000) {
        nhif = 850
    } else if (gross < 35000) {
        nhif = 900
    } else if (gross < 40000) {
        nhif = 950
    } else if (gross < 45000) {
        nhif = 1000
    } else if (gross < 50000) {
        nhif = 1100
    } else if (gross < 60000) {
        nhif = 1200
    } else if (gross < 70000) {
        nhif = 1300
    } else if (gross < 80000) {
        nhif = 1400
    } else if (gross < 90000) {
        nhif = 1500
    } else if (gross < 100000) {
        nhif = 1600
    } else {
        nhif = 1700
    }
    return nhif
}

let nhif = calculate_nhif(gross)   //function call
console.log(nhif)






//Task 17: Using Python or PHP or Java or Ruby or JavaScript
//Continue with the same program and calculate an individual’s NHDF using:
 //i.e NHDF = gross_salary *  0.015
//Write a normal program but use functions if you feel comfortable.
















//Task 18: Using Python or PHP or Java or Ruby or JavaScript
//Calculate the taxable income.
//i.e taxable_income = gross salary - (NSSF + NHDF + NHIF) 
//Write a normal program but use functions if you feel comfortable.

//TASK 19: Using Python or PHP or Java or Ruby or JavaScript
//Continue with the same program and find the person's PAYEE using the taxable income above.
//Find the Kenya PAYEE Tax Rate using THIS LINK
//Write a normal program but use functions if you feel comfortable.

//Task 20: Using Python or PHP or Java or Ruby or JavaScript
//Continue with the same program and calculate an individual’s Net Salary using:
// net_salary = gross_salary - (nhif + nhdf +  nssf + payee)



