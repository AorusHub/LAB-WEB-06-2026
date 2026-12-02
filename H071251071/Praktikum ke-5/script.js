const memberList = document.getElementById('member-list');
const memberStatus = document.getElementById('member-status');
const memberError = document.getElementById('member-error');
const taskHeading = document.getElementById('task-heading');
const taskCount = document.getElementById('task-count');
const taskStatus = document.getElementById('task-status');
const taskError = document.getElementById('task-error');
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskFormError = document.getElementById('task-form-error');
const saveTaskButton = document.getElementById('save-task');
const taskNotification = document.getElementById('task-notification');
const searchInput = document.getElementById('search-input');
const taskList = document.getElementById('task-list');
const clearCompletedBtn = document.getElementById('clear-completed');
const filterButtons = document.querySelectorAll('.filter-btn');

const members = [
  {
    id: 1,
    name: 'Leanne Graham',
    username: 'Bret',
    email: 'Sincere@april.biz',
    address: {
      street: 'Kulas Light',
      suite: 'Apt. 556',
      city: 'Gwenborough',
      zipcode: '92998-3874',
      geo: { lat: '-37.3159', lng: '81.1496' }
    },
    phone: '1-770-736-8031 x56442',
    website: 'hildegard.org',
    company: {
      name: 'Romaguera-Crona',
      catchPhrase: 'Multi-layered client-server neural-net',
      bs: 'harness real-time e-markets'
    }
  },
  {
    id: 2,
    name: 'Ervin Howell',
    username: 'Antonette',
    email: 'Shanna@melissa.tv',
    address: {
      street: 'Victor Plains',
      suite: 'Suite 879',
      city: 'Wisokyburgh',
      zipcode: '90566-7771',
      geo: { lat: '-43.9509', lng: '-34.4618' }
    },
    phone: '010-692-6593 x09125',
    website: 'anastasia.net',
    company: {
      name: 'Deckow-Crist',
      catchPhrase: 'Proactive didactic contingency',
      bs: 'synergize scalable supply-chains'
    }
  },
  {
    id: 3,
    name: 'Clementine Bauch',
    username: 'Samantha',
    email: 'Nathan@yesenia.net',
    address: {
      street: 'Douglas Extension',
      suite: 'Suite 847',
      city: 'McKenziehaven',
      zipcode: '59590-4157',
      geo: { lat: '-68.6102', lng: '-47.0653' }
    },
    phone: '1-463-123-4447',
    website: 'ramiro.info',
    company: {
      name: 'Romaguera-Jacobson',
      catchPhrase: 'Face to face bifurcated interface',
      bs: 'e-enable strategic applications'
    }
  },
  {
    id: 4,
    name: 'Patricia Lebsack',
    username: 'Karianne',
    email: 'Julianne.OConner@kory.org',
    address: {
      street: 'Hoeger Mall',
      suite: 'Apt. 692',
      city: 'South Elvis',
      zipcode: '53919-4257',
      geo: { lat: '29.4572', lng: '-164.2990' }
    },
    phone: '493-170-9623 x156',
    website: 'kale.biz',
    company: {
      name: 'Robel-Corkery',
      catchPhrase: 'Multi-tiered zero tolerance productivity',
      bs: 'transition cutting-edge web services'
    }
  },
  {
    id: 5,
    name: 'Chelsey Dietrich',
    username: 'Kamren',
    email: 'Lucio_Hettinger@annie.ca',
    address: {
      street: 'Skiles Walks',
      suite: 'Suite 351',
      city: 'Roscoeview',
      zipcode: '33263',
      geo: { lat: '-31.8129', lng: '62.5342' }
    },
    phone: '(254)954-1289',
    website: 'demarco.info',
    company: {
      name: 'Keebler LLC',
      catchPhrase: 'User-centric fault-tolerant solution',
      bs: 'revolutionize end-to-end systems'
    }
  },
  {
    id: 6,
    name: 'Mrs. Dennis Schulist',
    username: 'Leopoldo_Corkery',
    email: 'Karley_Dach@jasper.info',
    address: {
      street: 'Norberto Crossing',
      suite: 'Apt. 950',
      city: 'South Christy',
      zipcode: '23505-1337',
      geo: { lat: '-71.4197', lng: '71.7478' }
    },
    phone: '1-477-935-8478 x6430',
    website: 'ola.org',
    company: {
      name: 'Considine-Lockman',
      catchPhrase: 'Synchronised bottom-line interface',
      bs: 'e-enable innovative applications'
    }
  },
  {
    id: 7,
    name: 'Kurtis Weissnat',
    username: 'Elwyn.Skiles',
    email: 'Telly.Hoeger@billy.biz',
    address: {
      street: 'Rex Trail',
      suite: 'Suite 280',
      city: 'Howemouth',
      zipcode: '58804-1099',
      geo: { lat: '24.8918', lng: '21.8984' }
    },
    phone: '210.067.6132',
    website: 'elvis.io',
    company: {
      name: 'Johns Group',
      catchPhrase: 'Configurable multimedia task-force',
      bs: 'generate enterprise e-tailers'
    }
  },
  {
    id: 8,
    name: 'Nicholas Runolfsdottir V',
    username: 'Maxime_Nienow',
    email: 'Sherwood@rosamond.me',
    address: {
      street: 'Ellsworth Summit',
      suite: 'Suite 729',
      city: 'Aliyaview',
      zipcode: '45169',
      geo: { lat: '-14.3990', lng: '-120.7677' }
    },
    phone: '586.493.6943 x140',
    website: 'jacynthe.com',
    company: {
      name: 'Abernathy Group',
      catchPhrase: 'Implemented secondary concept',
      bs: 'e-enable extensible e-tailers'
    }
  },
  {
    id: 9,
    name: 'Glenna Reichert',
    username: 'Delphine',
    email: 'Chaim_McDermott@dana.io',
    address: {
      street: 'Dayna Park',
      suite: 'Suite 449',
      city: 'Bartholomebury',
      zipcode: '76495-3109',
      geo: { lat: '24.6463', lng: '-168.8889' }
    },
    phone: '(775)976-6794 x41206',
    website: 'conrad.com',
    company: {
      name: 'Yost and Sons',
      catchPhrase: 'Switchable contextually-based project',
      bs: 'aggregate real-time technologies'
    }
  },
  {
    id: 10,
    name: 'Clementina DuBuque',
    username: 'Moriah.Stanton',
    email: 'Rey.Padberg@karina.biz',
    address: {
      street: 'Kattie Turnpike',
      suite: 'Suite 198',
      city: 'Lebsackbury',
      zipcode: '31428-2261',
      geo: { lat: '-38.2386', lng: '57.2232' }
    },
    phone: '024-648-3804',
    website: 'ambrose.net',
    company: {
      name: 'Hoeger LLC',
      catchPhrase: 'Centralized empowering task-force',
      bs: 'target end-to-end models'
    }
  }
];

let selectedUser = null;
let tasks = [];
const taskCache = new Map();
let activeFilter = 'all';
let searchText = '';
let notificationTimeout;

function loadMembers() {
  memberStatus.textContent = 'Memuat anggota...';
  memberError.textContent = '';

  memberList.textContent = '';
  members.forEach((user) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className =
      'member-button w-full text-left border border-slate-200 rounded-xl p-3 hover:bg-indigo-50 transition';

    const id = document.createElement('span');
    id.className = 'block text-sm text-slate-500';
    id.textContent = `${user.id}`;
      
    const name = document.createElement('span');
    name.className = 'block font-medium text-slate-800';
    name.textContent = user.name;


    button.appendChild(name);
    button.appendChild(id);
    button.addEventListener('click', () => selectMember(user, button));
    memberList.appendChild(button);
  });

  memberStatus.textContent = members.length === 0 ? 'Belum ada anggota.' : '';
}

async function selectMember(user, selectedButton) {
  memberList.querySelectorAll('.member-button').forEach((button) => {
    button.classList.remove('active', 'ring-2', 'ring-indigo-500', 'bg-indigo-50');
  });
  selectedButton.classList.add('active', 'ring-2', 'ring-indigo-500', 'bg-indigo-50');

  selectedUser = user;
  tasks = [];
  taskHeading.textContent = `Tugas ${user.name}`;
  taskList.textContent = '';
  taskCount.textContent = '0 dari 0 tugas selesai';
  taskError.textContent = '';
  taskStatus.textContent = 'Memuat tugas...';
  taskFormError.textContent = '';
  taskNotification.textContent = '';

  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/todos?userId=${encodeURIComponent(user.id)}`
    );
    if (!response.ok) {
      throw new Error(`Server mengembalikan status ${response.status}.`);
    }

    const memberTasks = await response.json();
    if (
      !Array.isArray(memberTasks) ||
      !memberTasks.every(
        (task) => task && typeof task.title === 'string' && typeof task.completed === 'boolean'
      )
    ) {
      throw new Error('Format data tugas tidak valid.');
    }

    if (selectedUser !== user) {
      return;
    }

    const userId = String(user.id);
    if (taskCache.has(userId)) {
      tasks = taskCache.get(userId);
    } else {
      tasks = memberTasks;
      taskCache.set(userId, tasks);
    }
    taskList.textContent = '';
    tasks.forEach((task) => taskList.appendChild(createTaskElement(task)));
    taskStatus.textContent = tasks.length === 0 ? 'Belum ada tugas.' : '';
    updateTaskCount();
    applyTaskVisibility();
  } catch (error) {
    if (selectedUser !== user) {
      return;
    }
    taskStatus.textContent = '';
    taskError.textContent = `Gagal memuat tugas: ${error.message}`;
  }
}

function createTaskElement(task) {
  const item = document.createElement('li');
  item.className =
    'flex items-center justify-between gap-3 border border-slate-200 rounded-xl p-3 bg-slate-50';
  item.dataset.completed = String(task.completed);

  const title = document.createElement('span');
  title.className = 'task-title flex-1 min-w-0 break-words text-slate-700';
  title.textContent = task.title;

  if (task.completed) {
    title.classList.add('line-through', 'text-gray-400');
  }
  item.appendChild(title);

  const actions = document.createElement('div');
  actions.className = 'flex items-center gap-3 shrink-0';

  if (!task.completed) {
    const completeButton = document.createElement('button');
    completeButton.type = 'button';
    completeButton.className = 'complete-btn text-indigo-600 hover:text-indigo-800 font-medium';
    completeButton.textContent = 'Tandai selesai';
    completeButton.addEventListener('click', () => {
      task.completed = true;
      item.dataset.completed = 'true';
      title.classList.add('line-through', 'text-gray-400');
      completeButton.remove();
      updateTaskCount();
      applyTaskVisibility();
    });
    actions.appendChild(completeButton);
  }

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'delete-btn text-red-500 hover:text-red-700 font-medium';
  deleteButton.textContent = 'Hapus';
  deleteButton.addEventListener('click', () => {
    tasks = tasks.filter((currentTask) => currentTask !== task);
    taskCache.set(String(selectedUser.id), tasks);
    item.remove();
    updateTaskCount();
    applyTaskVisibility();
  });
  actions.appendChild(deleteButton);
  item.appendChild(actions);

  return item;
}

function updateTaskCount() {
  const completedCount = tasks.filter((task) => task.completed).length;
  taskCount.textContent = `${completedCount} dari ${tasks.length} tugas selesai`;
}

function applyTaskVisibility() {
  const taskElements = taskList.querySelectorAll('li');
  let visibleCount = 0;

  taskElements.forEach((item, index) => {
    const task = tasks[index];
    const title = item.querySelector('.task-title').textContent.toLowerCase();
    const matchesSearch = title.includes(searchText.toLowerCase());
    const matchesFilter =
      activeFilter === 'all' ||
      (activeFilter === 'active' && !task.completed) ||
      (activeFilter === 'completed' && task.completed);

    item.classList.toggle('hidden', !(matchesSearch && matchesFilter));
    if (matchesSearch && matchesFilter) {
      visibleCount += 1;
    }
  });

  if (tasks.length > 0 && visibleCount === 0) {
    taskStatus.textContent = 'Tidak ada tugas yang cocok.';
  } else if (tasks.length > 0) {
    taskStatus.textContent = '';
  } else if (taskStatus.textContent !== 'Memuat tugas...') {
    taskStatus.textContent = 'Belum ada tugas.';
  }
}

function setFilter(filterName) {
  activeFilter = filterName;

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filterName;
    button.classList.toggle('active', isActive);
    button.classList.toggle('bg-indigo-600', isActive);
    button.classList.toggle('text-white', isActive);
    button.classList.toggle('bg-slate-200', !isActive);
    button.classList.toggle('text-slate-700', !isActive);
  });

  applyTaskVisibility();
}

function simpanTugas(judul) {
  const memberTasks = tasks;

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const alreadyExists = memberTasks.some(
        (task) => task.title.trim().toLowerCase() === judul.toLowerCase()
      );

      if (alreadyExists) {
        reject(new Error('Tugas dengan judul tersebut sudah ada.'));
        return;
      }

      resolve({ title: judul, completed: false });
    }, 1000);
  });
}

taskForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const title = taskInput.value.trim();
  taskFormError.textContent = '';
  taskNotification.textContent = '';

  if (title.length < 5) {
    taskFormError.textContent = 'Judul tugas minimal 5 karakter.';
    taskInput.focus();
    return;
  }

  if (!selectedUser) {
    taskFormError.textContent = 'Pilih anggota terlebih dahulu.';
    return;
  }

  const memberAtSubmit = selectedUser;
  const tasksAtSubmit = tasks;
  saveTaskButton.disabled = true;
  saveTaskButton.textContent = 'Menyimpan...';

  try {
    const newTask = await simpanTugas(title);
    tasksAtSubmit.push(newTask);
    taskCache.set(String(memberAtSubmit.id), tasksAtSubmit);
    taskInput.value = '';
    if (selectedUser === memberAtSubmit) {
      tasks = tasksAtSubmit;
      taskList.appendChild(createTaskElement(newTask));
      updateTaskCount();
      applyTaskVisibility();
    }
    taskNotification.textContent = 'Tugas berhasil ditambahkan.';
    window.clearTimeout(notificationTimeout);
    notificationTimeout = window.setTimeout(() => {
      taskNotification.textContent = '';
    }, 3000);
  } catch (error) {
    taskFormError.textContent = error.message;
  } finally {
    saveTaskButton.disabled = false;
    saveTaskButton.textContent = 'Simpan';
  }
});

searchInput.addEventListener('input', (event) => {
  searchText = event.target.value;

  if (searchText === '') {
    setFilter('all');
    return;
  }

  applyTaskVisibility();
});

clearCompletedBtn.addEventListener('click', () => {
  taskList.querySelectorAll('li[data-completed="true"]').forEach((item) => item.remove());
  tasks = tasks.filter((task) => !task.completed);
  if (selectedUser) {
    taskCache.set(String(selectedUser.id), tasks);
  }
  updateTaskCount();
  applyTaskVisibility();
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => setFilter(button.dataset.filter));
});

loadMembers();
