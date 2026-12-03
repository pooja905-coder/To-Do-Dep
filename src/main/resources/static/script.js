// Address of the Spring Boot REST API.
// A relative URL works because index.html is served by the same Spring Boot server.
const API_URL = "/api/todos";

const form = document.getElementById("todo-form");
const idInput = document.getElementById("todo-id");
const titleInput = document.getElementById("title");
const descInput = document.getElementById("description");
const saveBtn = document.getElementById("save-btn");
const cancelBtn = document.getElementById("cancel-btn");
const list = document.getElementById("todo-list");
const summary = document.getElementById("summary");
const message = document.getElementById("message");

// Keep the latest list from the server here
let todos = [];

// ---------- Helpers ----------
function showError(text) {
    message.textContent = text;
    message.hidden = false;
}

function clearError() {
    message.hidden = true;
}

// ---------- READ: load all todos ----------
async function loadTodos() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Server error");
        todos = await response.json();
        clearError();
        renderTodos();
    } catch (error) {
        showError("Could not reach the server. Is the Spring Boot app running?");
    }
}

// ---------- Show todos on the page ----------
function renderTodos() {
    list.innerHTML = "";

    const doneCount = todos.filter(t => t.completed).length;
    summary.textContent = todos.length === 0
        ? ""
        : doneCount + " of " + todos.length + " completed";

    if (todos.length === 0) {
        const empty = document.createElement("li");
        empty.className = "empty";
        empty.textContent = "No tasks yet. Add your first one above.";
        list.appendChild(empty);
        return;
    }

    todos.forEach(todo => {
        const li = document.createElement("li");
        li.className = "todo-item" + (todo.completed ? " done" : "");

        // Checkbox: completed / pending
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.setAttribute("aria-label", "Mark \"" + todo.title + "\" as completed");
        checkbox.addEventListener("change", () => toggleTodo(todo));

        // Title + description (textContent keeps user text safe from HTML injection)
        const text = document.createElement("div");
        text.className = "todo-text";

        const title = document.createElement("div");
        title.className = "todo-title";
        title.textContent = todo.title;
        text.appendChild(title);

        if (todo.description) {
            const desc = document.createElement("div");
            desc.className = "todo-desc";
            desc.textContent = todo.description;
            text.appendChild(desc);
        }

        // Edit and Delete buttons
        const actions = document.createElement("div");
        actions.className = "todo-actions";

        const editBtn = document.createElement("button");
        editBtn.className = "btn";
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => startEdit(todo));

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn danger";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(checkbox);
        li.appendChild(text);
        li.appendChild(actions);
        list.appendChild(li);
    });
}

// ---------- CREATE and UPDATE (form submit) ----------
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const todo = {
        title: titleInput.value.trim(),
        description: descInput.value.trim(),
        completed: false
    };

    if (todo.title === "") {
        showError("Please enter a task title.");
        return;
    }

    const id = idInput.value;
    let url = API_URL;
    let method = "POST";

    if (id) {
        // Editing: keep the current completed status
        const existing = todos.find(t => t.id == id);
        todo.completed = existing ? existing.completed : false;
        url = API_URL + "/" + id;
        method = "PUT";
    }

    try {
        const response = await fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(todo)
        });
        if (!response.ok) throw new Error("Save failed");
        resetForm();
        loadTodos();
    } catch (error) {
        showError("Could not save the task. Please try again.");
    }
});

// ---------- Fill the form to edit a task ----------
function startEdit(todo) {
    idInput.value = todo.id;
    titleInput.value = todo.title;
    descInput.value = todo.description || "";
    saveBtn.textContent = "Save changes";
    cancelBtn.hidden = false;
    titleInput.focus();
}

function resetForm() {
    form.reset();
    idInput.value = "";
    saveBtn.textContent = "Add task";
    cancelBtn.hidden = true;
    clearError();
}

cancelBtn.addEventListener("click", resetForm);

// ---------- UPDATE: completed / pending ----------
async function toggleTodo(todo) {
    const updated = {
        title: todo.title,
        description: todo.description,
        completed: !todo.completed
    };

    try {
        const response = await fetch(API_URL + "/" + todo.id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updated)
        });
        if (!response.ok) throw new Error("Update failed");
        loadTodos();
    } catch (error) {
        showError("Could not update the task.");
        loadTodos();
    }
}

// ---------- DELETE ----------
async function deleteTodo(id) {
    if (!confirm("Delete this task?")) return;

    try {
        const response = await fetch(API_URL + "/" + id, { method: "DELETE" });
        if (!response.ok) throw new Error("Delete failed");
        if (idInput.value == id) resetForm();
        loadTodos();
    } catch (error) {
        showError("Could not delete the task.");
    }
}

// Load tasks when the page opens
loadTodos();
