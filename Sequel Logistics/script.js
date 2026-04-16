let page = window.location.pathname;

let key = "tasks_default";

if (page.includes("bom2")) key = "tasks_bom2";
else if (page.includes("midc")) key = "tasks_midc";
else if (page.includes("amd8")) key = "tasks_amd8";
else if (page.includes("del8")) key = "tasks_del8";

let tasks = JSON.parse(localStorage.getItem(key)) || [];

function saveData() {
    localStorage.setItem(key, JSON.stringify(tasks));
}

function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let completed = 0;

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.textContent = task.name;

        li.onclick = () => {
            tasks[index].done = !tasks[index].done;
            saveData();
            renderTasks();
        };

        if (task.done) {
            li.style.textDecoration = "line-through";
            completed++;
        }

        list.appendChild(li);
    });

    let percent = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

    document.getElementById("progressBar").style.width = percent + "%";
    document.getElementById("progressText").innerText = percent + "% Completed";
}

function addTask() {
    let input = document.getElementById("taskInput");

    if (input.value.trim() !== "") {
        tasks.push({ name: input.value, done: false });
        input.value = "";
        saveData();
        renderTasks();
    }
}

renderTasks();