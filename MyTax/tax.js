//Write a program that takes input of someone's basic salary and benefits, adds them to find the gross salary then uses  the gross salary to find the NHIF. 
//To find the Kenya NHIF Rate using THIS LINK:  
//Write a normal program but use functions if you feel comfortable.

// Salary calculator: all the calculations are functions.
// The calculate() function at the bottom runs when the button is clicked.

function calculate_gross(basic, benefits) {
    return basic + benefits
}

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

//TASK 16: NSSF is 6% of the gross salary, but only up to 18,000 can be used
function calculate_nssf(gross) {
    let nssf_base = gross
    if (gross > 18000) {
        nssf_base = 18000
    }
    let nssf = nssf_base * 0.06
    return nssf
}

//Task 17: NHDF = gross_salary * 0.015
function calculate_nhdf(gross) {
    let nhdf = gross * 0.015
    return nhdf
}

//Task 18: taxable_income = gross salary - (NSSF + NHDF + NHIF)
function calculate_taxable_income(gross, nssf, nhdf, nhif) {
    let taxable_income = gross - (nssf + nhdf + nhif)
    return taxable_income
}

//TASK 19: PAYE
function calculate_paye(taxable_income) {
    let tax = 0
    let personal_relief = 2400

    if (taxable_income <= 24000) {
        tax = taxable_income * 0.10
    } else if (taxable_income <= 32333) {
        tax = 24000 * 0.10 + (taxable_income - 24000) * 0.25
    } else if (taxable_income <= 500000) {
        tax = 24000 * 0.10 + 8333 * 0.25 + (taxable_income - 32333) * 0.30
    } else if (taxable_income <= 800000) {
        tax = 24000 * 0.10 + 8333 * 0.25 + 467667 * 0.30 + (taxable_income - 500000) * 0.325
    } else {
        tax = 24000 * 0.10 + 8333 * 0.25 + 467667 * 0.30 + 300000 * 0.325 + (taxable_income - 800000) * 0.35
    }

    let paye = tax - personal_relief
    if (paye < 0) {
        paye = 0
    }
    return paye
}

//Task 20: net_salary = gross_salary - (nhif + nhdf + nssf + paye)
function calculate_net_salary(gross, nhif, nhdf, nssf, paye) {
    let net_salary = gross - (nhif + nhdf + nssf + paye)
    return net_salary
}

function format(amount) {
    return amount.toLocaleString("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function calculate() {
    let basic = Number(document.getElementById("basic").value)
    let benefits = Number(document.getElementById("benefits").value)
    let output = document.getElementById("output")

    if (isNaN(basic) || isNaN(benefits) || basic <= 0 || benefits < 0) {
        output.innerHTML = "<p>Please enter a basic salary above 0 and benefits of 0 or more.</p>"
        return
    }

    let gross = calculate_gross(basic, benefits)
    let nhif = calculate_nhif(gross)
    let nssf = calculate_nssf(gross)
    let nhdf = calculate_nhdf(gross)
    let taxable_income = calculate_taxable_income(gross, nssf, nhdf, nhif)
    let paye = calculate_paye(taxable_income)
    let net_salary = calculate_net_salary(gross, nhif, nhdf, nssf, paye)

    output.innerHTML =
        "<table>" +
        "<tr><td>Gross salary</td><td>" + format(gross) + "</td></tr>" +
        "<tr><td>NHIF</td><td>" + format(nhif) + "</td></tr>" +
        "<tr><td>NSSF</td><td>" + format(nssf) + "</td></tr>" +
        "<tr><td>NHDF</td><td>" + format(nhdf) + "</td></tr>" +
        "<tr><td>Taxable income</td><td>" + format(taxable_income) + "</td></tr>" +
        "<tr><td>PAYE</td><td>" + format(paye) + "</td></tr>" +
        "<tr><td><b>Net salary</b></td><td><b>" + format(net_salary) + "</b></td></tr>" +
        "</table>"
}