function askForMenu() {
    const selectedOption = prompt(`===== TO-DO APP =====
1. Show Tasks
2. Add Task
3. Edit Task
4. Delete Task
5. Exit
====================
Choose an option:`)
    return selectedOption;
}

function addTask() {
    const title = prompt("Enter the title of th task!");
    tasks.push(title);
}
function editTask() {
    const tasklar = showTasks()
    const selectedTask = prompt(`${tasklar}\n\nHansi elementi deyismek isteyirsen?`)
    const element = tasks[selectedTask - 1]
    const newElement = prompt("Buyur deyise bilersen", element)
    tasks[selectedTask - 1] = newElement
}
function showTasks() {
    const newTasks = tasks.map((el, index) => (index + 1) + ". " + el)
    let soz = newTasks.join('\n')
    return soz;
}

function deleteTask() {
    const tasklar = showTasks()
    const selectedTask = prompt(`${tasklar}\n\nHansi elementi silmek isteyirsen?`)
    tasks.splice(selectedTask - 1, 1)
}
const tasks = ["Finish Algoritmika's tasks", "Watch the final part of the movie"];

let option = askForMenu()
while (option !== '5') {
    switch (option) {
        case "1":
            const tasklar = showTasks()
            alert(tasklar)
            break;
        case "2":
            addTask()
            break;
        case "3":
            editTask()
            break;
        case "4":
            deleteTask()
            break;
        default:
            alert("Bele bir funksionalliq yoxdur!🤨")
    }
    option = askForMenu()
}
alert("Azpetrol, yaxsi yol!😋😁")

