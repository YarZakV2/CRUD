const API = 'http://localhost:3000/students';

const tbody = document.querySelector('tbody');
const btn = document.getElementById('get-students-btn');
const form = document.getElementById('add-student-form');

// GET
async function getStudents() {
  const res = await fetch(API);
  const students = await res.json();
  renderStudents(students);
}

// RENDER
function renderStudents(students) {
  tbody.innerHTML = '';

  students.forEach(s => {
    tbody.innerHTML += `
      <tr>
        <td>${s.id}</td>
        <td>${s.name}</td>
        <td>${s.age}</td>
        <td>${s.course}</td>
        <td>${s.skills.join(', ')}</td>
        <td>${s.email}</td>
        <td>${s.isEnrolled ? 'Так' : 'Ні'}</td>
        <td>
          <button onclick="updateStudent(${s.id})">Оновити</button>
          <button onclick="deleteStudent(${s.id})">Видалити</button>
        </td>
      </tr>
    `;
  });
}

// POST
async function addStudent(e) {
  e.preventDefault();

  const student = {
    name: name.value,
    age: Number(age.value),
    course: course.value,
    skills: skills.value.split(','),
    email: email.value,
    isEnrolled: isEnrolled.checked
  };

  await fetch(API, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(student)
  });

  form.reset();
  getStudents();
}

// PATCH
async function updateStudent(id) {
  const course = prompt('Новий курс:');
  if (!course) return;

  await fetch(`${API}/${id}`, {
    method: 'PATCH',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ course })
  });

  getStudents();
}

// DELETE
async function deleteStudent(id) {
  if (!confirm('Видалити?')) return;

  await fetch(`${API}/${id}`, { method: 'DELETE' });
  getStudents();
}

// EVENTS
btn.addEventListener('click', getStudents);
form.addEventListener('submit', addStudent);
