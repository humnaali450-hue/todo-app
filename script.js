const input = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
    if (input.value === "") return;

    let li = document.createElement("li");
    li.innerHTML = `${input.value} <button class="deleteBtn">X</button>`;

    li.querySelector(".deleteBtn").addEventListener("click", function () {
        li.remove();
        saveTasks();
    });

    taskList.appendChild(li);
    input.value = "";

    saveTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", taskList.innerHTML);
}

function loadTasks() {
    const saved = localStorage.getItem("tasks");
    if (saved) {
        taskList.innerHTML = saved;

        document.querySelectorAll(".deleteBtn").forEach((btn) => {
            btn.addEventListener("click", function () {
                btn.parentElement.remove();
                saveTasks();
            });
        });
    }
}

loadTasks();
