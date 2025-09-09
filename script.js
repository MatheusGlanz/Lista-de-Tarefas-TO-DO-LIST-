document.addEventListener('DOMContentLoaded', () => {
    // Seleciona os elementos HTML
    const taskInput = document.getElementById('task-input');
    const addButton = document.getElementById('add-button');
    const taskList = document.getElementById('task-list');

    // Carrega as tarefas salvas no armazenamento local
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    renderTasks();

    // Adiciona um evento para o botão de adicionar
    addButton.addEventListener('click', addTask);
    // Adiciona um evento para a tecla 'Enter' no campo de input
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Função para adicionar uma nova tarefa
    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText !== '') {
            // Adiciona a nova tarefa ao array
            tasks.push({ text: taskText, completed: false });
            // Salva e renderiza a lista
            saveAndRender();
            taskInput.value = ''; // Limpa o campo de input
        }
    }

    // Função para salvar as tarefas no armazenamento local
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Função para salvar e renderizar (atualizar) a lista
    function saveAndRender() {
        saveTasks();
        renderTasks();
    }

    // Função para renderizar (mostrar) a lista de tarefas na tela
    function renderTasks() {
        taskList.innerHTML = ''; // Limpa a lista antes de renderizar
        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = 'task-item';
            if (task.completed) {
                li.classList.add('completed');
            }

            // Cria o texto da tarefa
            const taskTextSpan = document.createElement('span');
            taskTextSpan.textContent = task.text;
            taskTextSpan.className = 'task-text';
            if (task.completed) {
                taskTextSpan.classList.add('completed');
            }
            taskTextSpan.addEventListener('click', () => toggleComplete(index));

            // Cria a área de botões (editar e remover)
            const buttonContainer = document.createElement('div');
            buttonContainer.className = 'task-buttons';

            // Cria o botão de editar
            const editButton = document.createElement('button');
            editButton.textContent = 'Editar';
            editButton.className = 'edit-button';
            editButton.addEventListener('click', () => editTask(index));

            // Cria o botão de remover
            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Remover';
            deleteButton.className = 'delete-button';
            deleteButton.addEventListener('click', () => deleteTask(index));

            // Adiciona os elementos ao item da lista
            buttonContainer.appendChild(editButton);
            buttonContainer.appendChild(deleteButton);
            li.appendChild(taskTextSpan);
            li.appendChild(buttonContainer);
            taskList.appendChild(li);
        });
    }

    // Função para marcar uma tarefa como concluída/não concluída
    function toggleComplete(index) {
        tasks[index].completed = !tasks[index].completed;
        saveAndRender();
    }

    // Função para editar uma tarefa
    function editTask(index) {
        const newText = prompt('Editar tarefa:', tasks[index].text);
        if (newText !== null && newText.trim() !== '') {
            tasks[index].text = newText.trim();
            saveAndRender();
        }
    }

    // Função para remover uma tarefa
    function deleteTask(index) {
        if (confirm('Tem certeza que deseja remover esta tarefa?')) {
            tasks.splice(index, 1);
            saveAndRender();
        }
    }
});