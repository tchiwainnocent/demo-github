const tasks = [];
let currentFilter = 'all';

const form = document.getElementById('task-form');
const titleInput = document.getElementById('task-title');
const prioritySelect = document.getElementById('task-priority');
const list = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');

function updateCounters() {
  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  document.getElementById('total-count').textContent = total;
  document.getElementById('done-count').textContent = done;
  document.getElementById('todo-count').textContent = total - done;
}

function render() {
  list.innerHTML = '';
  const filtered = tasks.filter(t => {
    if (currentFilter === 'todo') return !t.done;
    if (currentFilter === 'done') return t.done;
    return true;
  });

  emptyState.style.display = filtered.length === 0 ? 'block' : 'none';

  filtered.forEach(task => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');
    li.innerHTML = `
      <div>
        <span class="title">${task.title}</span>
        <span class="priority">${task.priority}</span>
      </div>
      <div class="actions">
        <button data-action="toggle" data-id="${task.id}">${task.done ? '↩️' : '✅'}</button>
        <button data-action="delete" data-id="${task.id}">🗑️</button>
      </div>
    `;
    list.appendChild(li);
  });

  updateCounters();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;
  tasks.push({ id: Date.now(), title, priority: prioritySelect.value, done: false });
  titleInput.value = '';
  render();
});

list.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  if (btn.dataset.action === 'toggle') task.done = !task.done;
  if (btn.dataset.action === 'delete') tasks.splice(tasks.indexOf(task), 1);
  render();
});

document.querySelectorAll('.filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

render();
