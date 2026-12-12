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
const closeProjectModal = document.querySelector("#cancel")
const addProjectModal = document.querySelector(".add-project-modal")
const sidebar = document.querySelector(".sidebar");
const main = document.querySelector(".main");
const header = document.querySelector(".project-header");
const titleButtons = document.querySelector(".title-buttons");

addProjectButton.addEventListener("click", function() {
  addProjectModal.classList.add("open");
});

closeProjectModal.addEventListener("click", function() {
  addProjectModal.classList.remove("open");
})

const saveProject = document.querySelector("#form");


saveProject.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = document.getElementById('project_title').value;
  const newTitle = document.createElement("button");
  newTitle.classList.add('title-buttons');
  newTitle.textContent = title;
  header.textContent = title;
  newTitle.addEventListener('click', function() {
    header.textContent = title;
    main.appendChild(header);
  })
  sidebar.appendChild(newTitle)
  main.appendChild(header);
  addProjectModal.classList.remove("open");
  saveProject.reset();
})



// newTitle.addEventListener("click", (event) => {
//   event.preventDefault();
//   const title = document.createElement("h1");
//   title.textContent = current;
//   main.appendChild(title);
// })
