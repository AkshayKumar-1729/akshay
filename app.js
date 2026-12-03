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
    return [...DEFAULT_SUBJECTS];
  }
  try {
    return JSON.parse(raw);
  } catch {
    return [...DEFAULT_SUBJECTS];
  }
}

function saveSubjects(subjects) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(subjects));
}

function calcPercent(attended, total) {
  if (total <= 0) return 0;
  return Math.round((attended / total) * 1000) / 10;
}

function renderSubjects(subjects) {
  const list = document.getElementById('subject-list');
  const select = document.getElementById('forecast-subject');
  const previousSelected = select.value;

  list.innerHTML = '';
  select.innerHTML = '';

  subjects.forEach((subj) => {
    const pct = calcPercent(subj.attended, subj.total);
    const li = document.createElement('li');
    li.className = 'subject-item';

    let statusText = 'Safe';
    if (pct < 75) {
      li.classList.add('status-danger');
      statusText = 'Danger: below 75%';
    } else if (pct < 80) {
      li.classList.add('status-warning');
      statusText = 'Warning: close to 80%';
    } else {
      li.classList.add('status-safe');
    }

    const info = document.createElement('div');
    info.className = 'subject-info';

    const nameSpan = document.createElement('span');
    nameSpan.className = 'subject-name';
    nameSpan.textContent = subj.name;

    const hoursSpan = document.createElement('span');
    hoursSpan.className = 'subject-hours';
    hoursSpan.textContent = `${subj.attended} / ${subj.total} hours`;

    const statusSpan = document.createElement('span');
    statusSpan.className = 'subject-status';
    statusSpan.textContent = statusText;

    info.appendChild(nameSpan);
    info.appendChild(hoursSpan);
    info.appendChild(statusSpan);

    const pctSpan = document.createElement('span');
    pctSpan.className = 'subject-pct';
    pctSpan.textContent = `${pct}%`;

    li.appendChild(info);
    li.appendChild(pctSpan);
    list.appendChild(li);

    const option = document.createElement('option');
    option.value = subj.id;
    option.textContent = subj.name;
    select.appendChild(option);
  });

  if (previousSelected && subjects.some((s) => s.id === previousSelected)) {
    select.value = previousSelected;
  }
}

handleResetHook();
let subjects = loadSubjects();
renderSubjects(subjects);

const form = document.getElementById('subject-form');
const nameInput = document.getElementById('subject-name');
const attendedInput = document.getElementById('attended-hours');
const totalInput = document.getElementById('total-hours');
const formMessage = document.getElementById('form-message');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  formMessage.textContent = '';

  const name = nameInput.value.trim();
  const attendedRaw = attendedInput.value.trim();
  const totalRaw = totalInput.value.trim();

  if (!name) {
    formMessage.textContent = 'Subject name cannot be empty.';
    return;
  }

  if (attendedRaw === '' || totalRaw === '') {
    formMessage.textContent = 'Attended and total hours cannot be empty.';
    return;
  }

  const attended = Number(attendedRaw);
  const total = Number(totalRaw);

  if (!Number.isFinite(attended) || !Number.isFinite(total) || attended < 0 || total < 0) {
    formMessage.textContent = 'Please enter valid numbers for hours.';
    return;
  }

  if (total === 0) {
    formMessage.textContent = 'Total hours cannot be 0. Suggested default: 45 hours per subject.';
    return;
  }

  const existing = subjects.find(
    (s) => s.name.toLowerCase() === name.toLowerCase()
  );

  if (!existing && subjects.length >= 10) {
    formMessage.textContent = 'Maximum 10 subjects per semester.';
    return;
  }

  if (existing) {
    existing.attended = attended;
    existing.total = total;
  } else {
    subjects.push({
      id: name.toLowerCase().replace(/\s+/g, '-'),
      name,
      attended,
      total
    });
  }

  saveSubjects(subjects);
  renderSubjects(subjects);
  form.reset();
});

const forecastForm = document.getElementById('forecast-form');
const forecastSubject = document.getElementById('forecast-subject');
const forecastHours = document.getElementById('forecast-hours');
const forecastResult = document.getElementById('forecast-result');

forecastForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const subj = subjects.find((s) => s.id === forecastSubject.value);
  if (!subj) return;

  const leaveHours = Number(forecastHours.value) || 0;
  const newTotal = subj.total + leaveHours;
  const newPct = calcPercent(subj.attended, newTotal);

  forecastResult.className = 'forecast-result show';

  if (newPct < 75) {
    forecastResult.classList.add('danger');
    forecastResult.textContent = `${subj.name} will drop to ${newPct}%. Warning: below 75%! You cannot attend the exam.`;
  } else if (newPct <= 80) {
    forecastResult.classList.add('warning');
    forecastResult.textContent = `${subj.name} will drop to ${newPct}%. Warning: close to 80%.`;
  } else {
    forecastResult.classList.add('safe');
    forecastResult.textContent = `${subj.name} will be ${newPct}%. Safe to take leave.`;
  }
});
