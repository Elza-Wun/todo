const taskNameInp = document.querySelector(".form__task-name");
const taskDateInp = document.querySelector(".form__date");
const taskCreateBtn = document.querySelector(".form__create");
const tasksDiv = document.querySelector(".tasks");

const addDeleteFunctionToBtn = () => {
  const tasks = document.querySelectorAll(".task");
  tasks.forEach((task) => {
    const deleteBtn = task.querySelector("button.task__delete");
    deleteBtn.addEventListener("click", () => {
      tasksDiv.removeChild(deleteBtn.parentNode);
      localStorage.setItem("tasks", tasksDiv.innerHTML);
    });
  });
};

const allTasks = localStorage.getItem("tasks");
tasksDiv.innerHTML = allTasks;
addDeleteFunctionToBtn();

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
  taskNameInp.value = null;
  taskDateInp.value = null;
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
