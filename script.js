// ==============================
// Cash Flow Dashboard - Part 1
// ==============================

// Get Elements
const downloadBtn = document.getElementById("downloadBtn");

const salaryForm = document.getElementById("salaryForm");
const salaryInput = document.getElementById("salaryInput");

const expenseForm = document.getElementById("expenseForm");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");

const salaryDisplay = document.getElementById("salaryDisplay");
const expenseDisplay = document.getElementById("expenseDisplay");
const balanceDisplay = document.getElementById("balanceDisplay");

const expenseTableBody = document.getElementById("expenseTableBody");
const errorMessage = document.getElementById("errorMessage");
const warningMessage = document.getElementById("warningMessage");

// Variables
let salary = Number(localStorage.getItem("salary")) || 0;
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// ----------------------------
// Update Dashboard
// ----------------------------

function updateDashboard() {

    let totalExpense = 0;

    expenses.forEach(function(item){
        totalExpense += item.amount;
    });

    let balance = salary - totalExpense;

    salaryDisplay.textContent = "₹" + salary;
    expenseDisplay.textContent = "₹" + totalExpense;
    balanceDisplay.textContent = "₹" + balance;

    if(salary > 0 && balance <= salary * 0.10){

        warningMessage.textContent = "⚠ Warning! Remaining balance is below 10%";
        balanceDisplay.style.color = "red";

    }else{

        warningMessage.textContent = "";
        balanceDisplay.style.color = "green";

    }

}

// ----------------------------
// Render Expense Table
// ----------------------------

function renderExpenses(){

    expenseTableBody.innerHTML = "";

    expenses.forEach(function(item,index){

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.name}</td>
            <td>₹${item.amount}</td>
            <td>
                <button onclick="deleteExpense(${index})">
                    Delete
                </button>
            </td>
        `;

        expenseTableBody.appendChild(row);

    });

}

// ----------------------------
// Save Salary
// ----------------------------

salaryForm.addEventListener("submit",function(e){

    e.preventDefault();

    const value = Number(salaryInput.value);

    if(value < 0){

        alert("Salary cannot be negative");
        return;

    }

    salary = value;

    localStorage.setItem("salary",salary);

    updateDashboard();

    salaryInput.value="";

});

// ----------------------------
// Add Expense
// ----------------------------

expenseForm.addEventListener("submit",function(e){

    e.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);

    if(name==="" || amount<=0){

        errorMessage.textContent="Please enter valid expense.";

        return;

    }

    errorMessage.textContent="";

    expenses.push({

        name:name,
        amount:amount

    });

    localStorage.setItem("expenses",JSON.stringify(expenses));

    renderExpenses();

    updateDashboard();

    expenseName.value="";
    expenseAmount.value="";

});

// ----------------------------
// Delete Expense
// ----------------------------

function deleteExpense(index){

    expenses.splice(index,1);

    localStorage.setItem("expenses",JSON.stringify(expenses));

    renderExpenses();

    updateDashboard();

}

// ----------------------------
// Initial Load
// ----------------------------

renderExpenses();

updateDashboard();



// paret 2
// ----------------------------
// Update Chart
// ----------------------------

function updateChart() {

    const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
    const balance = salary - totalExpense;

    const ctx = document.getElementById("expenseChart").getContext("2d");

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {

        type: "pie",

        data: {

            labels: ["Expenses", "Remaining Balance"],

            datasets: [{

                data: [totalExpense, balance],

                backgroundColor: [

                    "#ff6384",
                    "#36a2eb"

                ]

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    position: "bottom"

                }

            }

        }

    });

}


//  part 3 

// ----------------------------
// Download PDF Report
// ----------------------------

downloadBtn.addEventListener("click", function () {

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    let totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
    let balance = salary - totalExpense;

    doc.setFontSize(18);
    doc.text("Cash Flow Dashboard Report", 20, 20);

    doc.setFontSize(12);
    doc.text("Total Salary : Rs. " + salary, 20, 40);
    doc.text("Total Expenses : Rs. " + totalExpense, 20, 50);
    doc.text("Remaining Balance : Rs. " + balance, 20, 60);

    doc.text("Expense History", 20, 80);

    let y = 95;

    expenses.forEach(function(item){

        doc.text(item.name + " : Rs. " + item.amount, 20, y);

        y += 10;

    });

    doc.save("Cash_Flow_Report.pdf");

});