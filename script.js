let budget = 10000;
let expenses = [];

const ctx = document.getElementById("expenseChart");

let chart = new Chart(ctx,{

type:"pie",

data:{

labels:[],

datasets:[{

data:[]

}]

}

});

function addExpense(){

const title=document.getElementById("title").value;

const amount=Number(document.getElementById("amount").value);

const category=document.getElementById("category").value;

if(title==""||amount<=0){

alert("Enter valid details");

return;

}

expenses.push({

title,

amount,

category

});

displayExpenses();

}

function displayExpenses(){

const table=document.getElementById("expenseTable");

table.innerHTML="";

let total=0;

let categoryData={};

expenses.forEach((e,index)=>{

table.innerHTML+=`

<tr>

<td>${e.title}</td>

<td>₹${e.amount}</td>

<td>${e.category}</td>

<td>

<button onclick="deleteExpense(${index})">

❌

</button>

</td>

</tr>

`;

total+=e.amount;

categoryData[e.category]=(categoryData[e.category]||0)+e.amount;

});

document.getElementById("expenseDisplay").innerHTML="₹"+total;

document.getElementById("balanceDisplay").innerHTML="₹"+(budget-total);

let percent=(total/budget)*100;

document.getElementById("progressBar").style.width=percent+"%";

document.getElementById("summaryText").innerHTML=percent.toFixed(1)+"% Budget Used";

chart.data.labels=Object.keys(categoryData);

chart.data.datasets[0].data=Object.values(categoryData);

chart.update();

}

function deleteExpense(index){

expenses.splice(index,1);

displayExpenses();

}