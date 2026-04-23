const taskNameInp = document.querySelector(".form__task-name");
const taskDateInp = document.querySelector(".form__date");
const taskCreateBtn = document.querySelector(".form__create");
const tasksDiv = document.querySelector(".tasks");

tasksDiv.addEventListener("click", (event) => {
  const deleteBtn = event.target.closest(".task__delete")

  if (deleteBtn) {
    const task = deleteBtn.closest(".task")
    task.remove()
    localStorage.setItem("tasks", tasksDiv.innerHTML)
  }
})


const allTasks = localStorage.getItem("tasks");
if (allTasks) {
  tasksDiv.innerHTML = allTasks;
}


// helper
const datetimeFormatter = (datetime) => {
  const date = datetime.split("T")[0].split("-").reverse().join(".");
  const time = datetime.split("T")[1];
  const formattedDatetime = `${date} - ${time}`;
  return formattedDatetime;
};

const createTask = (title, date) => {
  const taskHTML = `
    <div class="task">
        <h4 class="task__title">${title}</h4>
        <span class="task__datetime">
            <img src="./assets/images/calendar.svg" alt="" />
            ${datetimeFormatter(date)}
        </span>
        <button class="task__delete">
            <img src="./assets/images/close.svg" alt="" />
        </button>
    </div>
`;
  return taskHTML;
};

taskCreateBtn.addEventListener("click", () => {
  if (!(taskNameInp.value && taskDateInp.value)) {
    alert("Заполните все поля!");
    return;
  }
  const newTask = createTask(taskNameInp.value, taskDateInp.value);
  const allTasks = tasksDiv.innerHTML + newTask;
  tasksDiv.innerHTML = allTasks;
  taskNameInp.value = "";
  taskDateInp.value = "";
  localStorage.setItem("tasks", allTasks);
  addDeleteFunctionToBtn();
});


// localStorage - локальное хранилище
localStorage.setItem("name", JSON.stringify({ name: "bla bla" }));
console.log(JSON.parse(localStorage.getItem("name")));





// localStorage.setItem("name", "Elsa");
// console.log(localStorage.getItem("name"));
// localStorage.removeItem('name')
// localStorage.clear()

// sessionStorage.setItem()
// sessionStorage.getItem()
// sessionStorage.clear()
// sessionStorage.removeItem()
// sessionStorage

// JSON - Javascript object notation
