// ==============================
// MOBILE MENU
// ==============================

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

if(menu){
    menu.addEventListener("click",()=>{
        nav.classList.toggle("show");
    });
}

// ==============================
// SMOOTH SCROLL
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener("click",function(e){
        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior:"smooth"
        });

    });
});

// ==============================
// LOGIN VALIDATION
// ==============================

const loginForm=document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",function(e){

e.preventDefault();

let email=document.getElementById("email").value;
let password=document.getElementById("password").value;

if(email=="" || password==""){

alert("Please fill all fields");

return;

}

alert("Login Successful");

window.location.href="dashboard.html";

});

}

// ==============================
// REGISTER VALIDATION
// ==============================

const registerForm=document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let password=document.getElementById("password").value;

if(name=="" || email=="" || password==""){

alert("Please complete all fields");

return;

}

alert("Registration Successful");

window.location.href="login.html";

});

}

// ==============================
// PASSWORD SHOW / HIDE
// ==============================

function togglePassword(id){

let input=document.getElementById(id);

if(input.type==="password"){

input.type="text";

}else{

input.type="password";

}

}

// ==============================
// COURSE SEARCH
// ==============================

const search=document.getElementById("search");

if(search){

search.addEventListener("keyup",()=>{

let filter=search.value.toLowerCase();

let cards=document.querySelectorAll(".course");

cards.forEach(card=>{

let title=card.innerText.toLowerCase();

if(title.includes(filter)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

}
// =============================
// TASK MANAGER
// =============================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks(){

    let taskList = document.getElementById("taskList");

    if(!taskList) return;

    taskList.innerHTML="";

    tasks.forEach((task,index)=>{

        taskList.innerHTML += `
        <div class="task-card">
            <h3>${task.title}</h3>
            <p>${task.description}</p>

            <button class="edit-btn"
            onclick="editTask(${index})">
            Edit
            </button>

            <button class="delete-btn"
            onclick="deleteTask(${index})">
            Delete
            </button>

        </div>
        `;

    });

}

function addTask(){

    let title=document.getElementById("taskTitle").value;
    let description=document.getElementById("taskDescription").value;

    if(title=="" || description==""){

        alert("Enter Task Details");

        return;

    }

    tasks.push({
        title,
        description
    });

    saveTasks();

    displayTasks();

    document.getElementById("taskTitle").value="";
    document.getElementById("taskDescription").value="";

}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    displayTasks();

}

function editTask(index){

    let title=prompt("Edit Task",tasks[index].title);

    let description=prompt("Edit Description",tasks[index].description);

    if(title){

        tasks[index].title=title;
        tasks[index].description=description;

        saveTasks();

        displayTasks();

    }

}

displayTasks();


// =============================
// PLAYGROUND
// =============================

function runCode(){

    let code=document.getElementById("code");

    let output=document.getElementById("output");

    if(!code || !output) return;

    output.innerHTML="Running...";

    setTimeout(()=>{

        output.innerHTML=
        "<pre>"+code.value+"</pre>";

    },500);

}


// =============================
// CONTACT FORM
// =============================

const contactForm=document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",function(e){

e.preventDefault();

alert("Message Sent Successfully");

contactForm.reset();

});

}


// =============================
// DARK MODE
// =============================

const darkBtn=document.getElementById("darkMode");

if(darkBtn){

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});

}


// =============================
// AI CHAT DEMO
// =============================

function sendMessage(){

let input=document.getElementById("chatInput");

let body=document.getElementById("chatBody");

if(!input || !body) return;

if(input.value=="") return;

body.innerHTML +=

`<p><strong>You :</strong> ${input.value}</p>`;

setTimeout(()=>{

body.innerHTML +=

`<p><strong>AI :</strong>
I'm your AI Coding Assistant.
How can I help you today?
</p>`;

body.scrollTop=body.scrollHeight;

},600);

input.value="";

}


// =============================
// LOADER
// =============================

window.onload=function(){

let loader=document.getElementById("loader");

if(loader){

loader.style.display="none";

}

}


// =============================
// BACK TO TOP
// =============================

const topBtn=document.getElementById("topBtn");

window.onscroll=function(){

if(topBtn){

if(document.documentElement.scrollTop>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

}

};

function topFunction(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}