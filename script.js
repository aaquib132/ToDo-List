let task = [];

const taskInput = document.querySelector('.input-text');
const addBtn = document.getElementById('task-add');


addBtn.addEventListener('click', (e) => {
    e.preventDefault();

    addTask();
});

function addTask() {
    const text = taskInput.value.trim();

    if(text){
        task.push({text:text, completed:false});
        taskInput.value = '';
        updateTaskList();
        updateStats();
    }
}

const toggleTaskCompletion = (index) => {
    task[index].completed = !task[index].completed;
    updateTaskList();
    updateStats();
}

const deleteTask = (index) => {
    task.splice(index, 1);
    updateTaskList();
    updateStats();
}

const editTask = (index) => {
    const newText = taskInput;
    newText.value = task[index].text;
    task.splice(index, 1);
    updateTaskList();
    updateStats();
}

const updateStats = () => {
    const totalTasks = task.length;
    const completedTasks = task.filter(t => t.completed).length;
    const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    const progressBar = document.querySelector('.progress-bar');
    progressBar.value = progress;
    
    progressBar.style.setProperty("--progress", `${progress}%`);

    document.querySelector(".task-count h2").innerText = `${completedTasks}/${totalTasks}`;

    
    


    if (progress === 100 && totalTasks > 0) {
        blastConfetti();
        document.querySelector(".head-title").textContent = "Well Done, Champion!🎉🥳";
        document.querySelector(".subHead").textContent = "Amazing work! Keep this momentum going 💯";
    }


}
const updateTaskList = () => {
    const taskList = document.querySelector('.task-list');
    taskList.innerHTML = '';



    task.forEach((task, index) => {
        const listItem = document.createElement('div');

        listItem.innerHTML = `
            <div class="listItem">
            <div class="task-item"> 
                <input type="checkbox" ${task.completed ? 'checked' : ''}>
                <label class="task-text">${task.text}</label>
            </div>
            <div class="icons">
                <i class='bx bx-edit' onClick="editTask(${index})" ></i>
                <i class='bx bx-trash' onClick="deleteTask(${index})"></i>
            </div>
            </div>
        `;
        
        listItem.addEventListener('change', () => {   toggleTaskCompletion(index); });
        taskList.appendChild(listItem);
    });

        
   
}

const blastConfetti = async () => {
   const end = Date.now() + 15 * 1000;

// go Buckeyes!
const colors = ["#bb0000", "#ffffff"];

(function frame() {
  confetti({
    particleCount: 2,
    angle: 60,
    spread: 55,
    origin: { x: 0 },
    colors: colors,
  });

  confetti({
    particleCount: 2,
    angle: 120,
    spread: 55,
    origin: { x: 1 },
    colors: colors,
  });

  if (Date.now() < end) {
    requestAnimationFrame(frame);
  }
})();
}