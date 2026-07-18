/* 
  Student: Chukwuebuka Amadi
  Matric Number: 2025/B/SENG/0558
  Function: Academic Task Manager (DOM Manipulation)
*/

function addTask() {
    // 1. Get the input field and the list container
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");
    const taskValue = taskInput.value.trim();

    // 2. Validation: Don't add empty tasks
    if (taskValue === "") {
        alert("Please enter an academic task!");
        return;
    }

    // 3. Create the <li> element
    const li = document.createElement("li");

    // 4. Set the internal HTML
    /* 
       Note: We put the text inside a <span> so that when we click it, 
       the 'line-through' styling only affects the text, 
       leaving the DELETE button clean.
    */
    li.innerHTML = `
        <span class="task-text" onclick="toggleTask(this)">${taskValue}</span>
        <button class="delete-btn" onclick="deleteTask(this)">DELETE</button>
    `;

    // 5. Add the item to the list
    taskList.appendChild(li);

    // 6. Clear the input field for the next task
    taskInput.value = "";
}

// Function to toggle the 'completed' state (crossing out the text)
function toggleTask(element) {
    element.classList.toggle("completed");
}

// Function to remove the task from the list
function deleteTask(element) {
    // element is the button, element.parentElement is the <li>
    const taskItem = element.parentElement;

    // Add a small fade-out effect before removing (Optional but professional)
    taskItem.style.opacity = "0";
    taskItem.style.transform = "translateX(20px)";
    taskItem.style.transition = "0.3s";

    setTimeout(() => {
        taskItem.remove();
    }, 300);
}

// Extension: Allow pressing "Enter" key to add task
document.getElementById("taskInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});