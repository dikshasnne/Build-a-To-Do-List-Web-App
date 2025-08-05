const taskInput = document.getElementById("taskInput");
const listContainer = document.querySelector(".list-container");
const addBtn = document.querySelector("button");

// Add task
addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `${taskText} <button class="delete-btn">Delete</button>`;
  listContainer.appendChild(li);
  taskInput.value = "";
});

// Delete task 
listContainer.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete-btn")) {
    e.target.parentElement.remove();
  } else if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
  }
});

document.querySelectorAll(".list-container li").forEach((li) => {
  const delBtn = li.querySelector("button");
  delBtn.addEventListener("click", function (e) {
    e.stopPropagation(); 
    li.remove();
    console.log("Element deleted");
  });

  
  li.addEventListener("click", function () {
    li.classList.toggle("checked");
  });
});

