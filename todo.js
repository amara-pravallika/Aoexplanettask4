const input=document.getElementById("taskInput");

const addBtn=document.getElementById("addBtn");

const taskList=document.getElementById("taskList");

const clearBtn=document.getElementById("clearBtn");

const count=document.getElementById("count");

let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

addBtn.onclick=function(){

    if(input.value.trim()==""){

        alert("Enter a task");

        return;
    }

    tasks.push({

        text:input.value,

        completed:false

    });

    input.value="";

    saveTasks();

}

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

    displayTasks();

}

function displayTasks(){

    taskList.innerHTML="";

    tasks.forEach((task,index)=>{

        let li=document.createElement("li");

        li.innerHTML=`

        <span class="${task.completed?'completed':''}">
        ${task.text}
        </span>

        <div class="icons">

        <i class="fa-solid fa-check"></i>

        <i class="fa-solid fa-trash"></i>

        </div>

        `;

        li.querySelector(".fa-check").onclick=function(){

            task.completed=!task.completed;

            saveTasks();

        }

        li.querySelector(".fa-trash").onclick=function(){

            tasks.splice(index,1);

            saveTasks();

        }

        taskList.appendChild(li);

    });

    count.innerHTML="Total Tasks : "+tasks.length;

}

clearBtn.onclick=function(){

    tasks=[];

    saveTasks();

}