function addTask() {
  const input = document.getElementById('taskInput');
  const taskText = input.value.trim()
  if (taskText === '') {
    alert("Please enter a task");
    return;
  }
  const li = document.createElement('li');
  li.textContent = taskText;
  li.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  li.addEventListener('dblclick', () => {
    li.remove();
  });
  document.getElementById('taskList').appendChild(li);
  input.value = '';
}
