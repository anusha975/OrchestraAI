function generatePlan(){

const tasks = [
"Workflow Discovery Agent Started",
"Task Planning Agent Activated",
"Adaptive Routing Engine Running",
"Execution Agent Assigned",
"Monitoring Agent Tracking Progress",
"Optimization Engine Updating Workflow"
];

const list = document.getElementById("planList");

list.innerHTML = "";

tasks.forEach(task => {

const li = document.createElement("li");

li.textContent = task;

list.appendChild(li);

});

}

setInterval(() => {

let score = document.getElementById("score");

let value = Math.floor(Math.random() * 5) + 90;

score.innerHTML = value + "%";

},3000);