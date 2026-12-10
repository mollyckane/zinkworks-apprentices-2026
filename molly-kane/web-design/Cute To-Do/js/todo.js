// Simple to-do list
// Based on the W3Schools "How To Create a To Do List" example:
// https://www.w3schools.com/howto/howto_js_todolist.asp
// Tasks are not saved, so they disappear when the page is refreshed.

// Get the parts of the page we need
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const emptyMessage = document.getElementById("empty-message");


// Show "nothing to do!" only when the list is empty
function updateEmptyMessage() {
    if (todoList.children.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}


// Make one task and add it to the list
function addTask(text) {
    // the list item
    const li = document.createElement("li");

    // the tick box
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.setAttribute("aria-label", "Done: " + text);

    // the task text
    const span = document.createElement("span");
    span.textContent = text;

    // the delete button
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "✕";
    deleteButton.setAttribute("aria-label", "Delete " + text);

    // put the pieces inside the list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

    // when the box is ticked, cross the task out
    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            li.classList.add("done");
        } else {
            li.classList.remove("done");
        }
    });

    // when ✕ is clicked, remove the task
    deleteButton.addEventListener("click", function () {
        li.remove();
        updateEmptyMessage();
    });

    // add the finished task to the page
    todoList.appendChild(li);
    updateEmptyMessage();
}


// When the Add button is pressed (or Enter is pressed in the box)
todoForm.addEventListener("submit", function (event) {
    // stop the page from reloading
    event.preventDefault();

    const text = todoInput.value.trim();

    if (text === "") {
        alert("You must write something!");
    } else {
        addTask(text);
        todoInput.value = "";
    }

    todoInput.focus();
});


//themes

const todoBox = document.getElementById("todo-box");
const themeButtons = document.querySelectorAll(".theme-button");

// Change the colours of the to-do box
function changeTheme(themeName) {
    // take off the old theme
    todoBox.classList.remove("theme-cream", "theme-pink", "theme-lilac", "theme-mint", "theme-sky");

    // put on the new theme, e.g. "theme-pink"
    todoBox.classList.add("theme-" + themeName);
}

// Give every theme button a click event
for (const button of themeButtons) {
    button.addEventListener("click", function () {
        // data-theme="pink" in the HTML gives us "pink" here
        changeTheme(button.dataset.theme);

        // outline the button that was clicked, and no others
        for (const otherButton of themeButtons) {
            if (otherButton === button) {
                otherButton.classList.add("selected");
            } else {
                otherButton.classList.remove("selected");
            }
        }
    });
}


// A few tasks to start with
addTask("water the plants");
addTask("feed the cat");
addTask("make a cute list");

// print to-do list
document.querySelector(".print-btn").addEventListener("click", () => {
    window.print();
});