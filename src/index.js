import "./css/styles.css"
import "./css/dom.css"
// import { dom } from "./dom.js"
import Add from "./add.js"
import Edit from "./edit.js"
import Remove from "./remove.js"
import Sort from "./sort.js"

class Main {
#projects;

  constructor() {
    this.#projects = [];
  }

  get projects() {
    return this.#projects;
  }

  set projects(project) {
    this.#projects = project;
  }
}

Object.assign(Main.prototype, Add);
Object.assign(Main.prototype, Edit);
Object.assign(Main.prototype, Remove);
Object.assign(Main.prototype, Sort)

// dom()
const mainOne = new Main;
mainOne.addProject('Default');

const addProjectButton = document.querySelector(".add-project")
const addTaskModal = document.querySelector(".add-task-modal")
const closeProjectModal = document.querySelector(".project-save-close > #cancel")
const closeTaskModal = document.querySelector(".task-save-close > #cancel")
const addProjectModal = document.querySelector(".add-project-modal")
const sidebar = document.querySelector(".sidebar");
// const main = document.querySelector(".main");
const header = document.querySelector(".main > .header");
const content = document.querySelector(".main > .content");


addProjectButton.addEventListener("click", function() {
  addProjectModal.classList.add("open");
});

closeTaskModal.addEventListener('click', function() {
addTaskModal.classList.remove("open")
  })

closeProjectModal.addEventListener("click", function() {
  addProjectModal.classList.remove("open");
});

const saveProject = document.querySelector("#form");


saveProject.addEventListener('submit', (event) => {
  event.preventDefault();

  const choice = ["Sort By Date", "Sort By Priority"]

  const title = document.getElementById('project_title').value;
  const newTitle = document.createElement("button");
  const editButton = document.createElement("button");
  const deleteButton = document.createElement("button");
  const newTaskButton = document.createElement("button");
  const sortButton = document.createElement("select"); 
  sortButton.id = "select";

  for (let i = 0; i < choice.length; i++) {
    let option = document.createElement("option")
    option.value = choice[i];
    option.text = choice[i];
    sortButton.appendChild(option);
  }

  newTitle.classList.add('title-buttons');
  newTitle.textContent = title;
  header.textContent = title;
  content.textContent = '';
  editButton.textContent = "Edit";
  deleteButton.textContent = "Delete"
  newTaskButton.textContent = "+ New Task";
  header.appendChild(editButton);
  header.appendChild(deleteButton);
  content.appendChild(newTaskButton);
  content.appendChild(sortButton);

  newTitle.addEventListener('click', function() {
    header.textContent = title;
    content.textContent = '';
    header.appendChild(editButton);
    header.appendChild(deleteButton);
    content.appendChild(newTaskButton)
    content.appendChild(sortButton)
  })

  newTaskButton.addEventListener('click', function() {
    addTaskModal.classList.add("open")
  })

  sidebar.appendChild(newTitle)
  addProjectModal.classList.remove("open");
  saveProject.reset();
})



// newTitle.addEventListener("click", (event) => {
//   event.preventDefault();
//   const title = document.createElement("h1");
//   title.textContent = current;
//   main.appendChild(title);
// })
