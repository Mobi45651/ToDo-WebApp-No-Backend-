checkMessage()
const btn = document.getElementById("btn")
const ul = document.getElementById("todoList")

ul.addEventListener("change", (e) => {
    if (e.target.type == "checkbox") {
        const task = e.target.nextElementSibling;

        if (e.target.checked) {
            task.classList.add("completed");
        } else {
            task.classList.remove("completed");
        }
    }

});
btn.addEventListener("click",e=>{
    const todo = document.getElementById("TODO")
    if (todo.value == ""){
        alert("Cannot Enter Empty Task")
        return
    }
    console.log(todo.value)
    let li = document.createElement("li")
    li.className = 'list'
    let checkbox = document.createElement("input")
    checkbox.type = 'checkbox'
    checkbox.className = 'check'
    let task = document.createElement("span")
    task.textContent = todo.value
    task.className = 'task'
    let del = document.createElement('img')
    del.src = 'del.svg'
    del.className = 'Del'
    const ul = document.getElementById("todoList")
    li.appendChild(checkbox)
    li.appendChild(task)
    li.appendChild(del)
    ul.appendChild(li)
    todo.value = ""
    checkMessage()
    
})

ul.addEventListener("click", (e) => {
    if (e.target.classList.contains("Del")) {
        e.target.parentElement.remove();
    }
    checkMessage()
});

function checkMessage() {
    const todoList = document.getElementById("todoList");
    const main = document.getElementById("main");
    let message = document.getElementById("empty");

    if (todoList.children.length === 0) {
        if (!message) {
            message = document.createElement("span");
            message.className = "list";
            message.id = "empty";
            message.textContent = "NO More ToDo!! :D";
            main.appendChild(message);
        }
    } else {
        if (message) {
            message.remove();
        }
    }
}



