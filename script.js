console.log("Hellou word");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  const taskPending = document.getElementById('taskPending');
  const taskcompleted = document.getElementById('taskcompleted');

  taskPending.innerHTML = "";
  taskcompleted.innerHTML = "";

  tasks.forEach(task => {
    const createDiv = document.createElement('div');

    const stateDone = document.createElement("input");
    stateDone.type = "checkbox";
    stateDone.checked = task.state;
    stateDone.classList.add("taskCheckbox");
    stateDone.onchange = () => {
        tasks = tasks.map(t =>
            t.id === task.id ? { ...t, state: stateDone.checked } : t
        );      
        save();
        renderTasks();  
  };

    const stateDelete = document.createElement("button");
    stateDelete.innerHTML = `
    <svg class="trash-icon" width="20" height="20" viewBox="0 0 24 24" 
        fill="none" stroke="currentColor" stroke-width="2" 
        stroke-linecap="round" stroke-linejoin="round">
        <polyline points="3 6 5 6 21 6"></polyline>
        <path d="M19 6l-1 14H6L5 6"></path>
        <path d="M10 11v6"></path>
        <path d="M14 11v6"></path>
        <path d="M9 6V4c0-0.55 0.45-1 1-1h4c0.55 0 1 0.45 1 1v2"></path>
    </svg>
    `;
    stateDelete.onclick = () => deleteTask(task.id);
    stateDelete.classList.add("deleteButton")

    const textSpan = document.createElement('span');
    textSpan.textContent = task.text;
    textSpan.classList.add("taskText"); 

    createDiv.appendChild(stateDone);
    createDiv.appendChild(textSpan);
    createDiv.appendChild(stateDelete);

    if (task.state) {
      createDiv.classList.add('taskComplete');
      taskcompleted.appendChild(createDiv);
    } else {
      createDiv.classList.add('taskPending');
      taskPending.appendChild(createDiv);
    }
  });
}

const buttonSand = document.getElementById('buttonSand')
buttonSand.addEventListener('click', function() {
    const input = document.getElementById('inputTask');
    const texto = input.value;

  if(texto.trim() === "")return;

    const newTask = {
      id: Date.now(),
      text: texto,
      state: false
    };

    tasks.push(newTask);
    save();
    renderTasks();
    input.value = "";
});

function completeDone(id){
  tasks = tasks.map(task =>
  task.id === id ? {...task, state:true}: task
  )
  save()
  renderTasks()
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  save();
  renderTasks()
}

const deleteAllButton = document.getElementById('deleteAll');
deleteAllButton.addEventListener('click', function() {
  tasks = [];
  save();
  renderTasks();
});

const tabPending = document.getElementById("tabPending");
const tabCompleted = document.getElementById("tabCompleted");
const spanCompleted = document.getElementById("spanCompleted");
const spanPending = document.getElementById("spanPending");
const divSpanCompleted = document.getElementById("divSpanCompleted");
const divSpanPeding = document.getElementById("divSpanPeding");
const lineBottonPending = document.getElementById("lineBottonPending");
const lineBottonCompleted = document.getElementById("lineBottonCompleted");

function menuCompleted(){
  tabCompleted.style.display = "flex"
  tabPending.style.display = "none"
  spanCompleted.style.fontWeight = "bold"
  spanPending.style.fontWeight = "normal"
  lineBottonCompleted.style.display = "block"
  lineBottonPending.style.display = "none"
};

function menuPending(){
  tabCompleted.style.display = "none"
  tabPending.style.display = "flex"
  spanPending.style.fontWeight = "bold"
  spanCompleted.style.fontWeight = "normal"
  lineBottonCompleted.style.display = "none"
  lineBottonPending.style.display = "block"
};

spanCompleted.addEventListener('click', function(){
  menuCompleted()
})
divSpanPeding.addEventListener('click', function(){
  menuPending()
})

window.onload = function () {
  menuPending();
};
renderTasks();
