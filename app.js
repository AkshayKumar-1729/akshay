const STORAGE_KEY = 'attendance_buffy';

const DEFAULT_SUBJECTS = [
  { id: 'maths', name: 'Maths', attended: 8, total: 10 },
  { id: 'physics', name: 'Physics', attended: 78, total: 100 },
  { id: 'chemistry', name: 'Chemistry', attended: 36, total: 45 }
];

function handleResetHook() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('reset') === '1') {
    localStorage.removeItem(STORAGE_KEY);
    history.replaceState(null, '', location.pathname);
  }
}

function loadSubjects() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SUBJECTS));
    return DEFAULT_SUBJECTS;
  }
  try {
    return JSON.parse(raw);
  } catch {
    return DEFAULT_SUBJECTS;
  }
}

function renderSubjects(subjects) {
  const list = document.getElementById('subject-list');
  list.innerHTML = '';

  subjects.forEach((subj) => {
    const li = document.createElement('li');
    li.className = 'subject-item';

    const nameSpan = document.createElement('span');
    nameSpan.className = 'subject-name';
    nameSpan.textContent = subj.name;

    const hoursSpan = document.createElement('span');
    hoursSpan.className = 'subject-hours';
    hoursSpan.textContent = `${subj.attended} / ${subj.total} hours`;

    li.appendChild(nameSpan);
    li.appendChild(hoursSpan);
    list.appendChild(li);
  });
}

handleResetHook();
const subjects = loadSubjects();
renderSubjects(subjects);
