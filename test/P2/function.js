const nameInput = document.getElementById('nameInput');
const ageInput = document.getElementById('ageInput');
const classInput = document.getElementById('classInput');
const saveButton = document.getElementById('saveButton');
const resetButton = document.getElementById('resetButton');
const searchInput = document.getElementById('searchInput');
const sortButton = document.getElementById('sortButton');
const studentTableBody = document.querySelector('#studentTable tbody');

let students = [
  { id: 1, name: 'SV 1', age: '20', studentId: '001' },
  { id: 2, name: 'SV 2', age: '21', studentId: '002' },
  { id: 3, name: 'SV 3', age: '19', studentId: '003' },
  { id: 4, name: 'SV 4', age: '22', studentId: '004' }
];
let editingIndex = -1;

function renderTable() {
  const filter = searchInput.value.trim().toLowerCase();
  studentTableBody.innerHTML = '';

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(filter)
  );

  filteredStudents.forEach((student, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>${student.studentId}</td>
      <td>
        <button type="button" data-action="edit" data-index="${student.id}">Sửa</button>
        <button type="button" data-action="delete" data-index="${student.id}">Xóa</button>
      </td>
    `;
    studentTableBody.appendChild(row);
  });
}

function clearForm() {
  nameInput.value = '';
  ageInput.value = '';
  classInput.value = '';
  editingIndex = -1;
  saveButton.textContent = 'Thêm';
}

function saveStudent() {
  const name = nameInput.value.trim();
  const age = ageInput.value.trim();
  const studentId = classInput.value.trim();

  if (!name) {
    alert('Nhập tên sinh viên.');
    nameInput.focus();
    return;
  }

  if (!age || Number(age) <= 0) {
    alert('Nhập tuổi hợp lệ.');
    ageInput.focus();
    return;
  }

  if (!studentId) {
    alert('Nhập mã số sinh viên.');
    classInput.focus();
    return;
  }

  if (editingIndex >= 0) {
    const student = students.find(item => item.id === editingIndex);
    if (student) {
      student.name = name;
      student.age = age;
      student.studentId = studentId;
    }
  } else {
    students.push({
      id: Date.now(),
      name,
      age,
      studentId
    });
  }

  clearForm();
  renderTable();
}

function handleTableClick(event) {
  const target = event.target;
  const action = target.dataset.action;
  const id = Number(target.dataset.index);
  if (!action) return;

  const index = students.findIndex(student => student.id === id);
  if (index === -1) return;

  if (action === 'edit') {
    const student = students[index];
    nameInput.value = student.name;
    ageInput.value = student.age;
    classInput.value = student.studentId;
    editingIndex = student.id;
    saveButton.textContent = 'Cập nhật';
  }

  if (action === 'delete') {
    if (confirm('Có chắc muốn xóa sinh viên này không?')) {
      students.splice(index, 1);
      renderTable();
    }
  }
}

function sortStudents() {
  students.sort((a, b) => a.name.localeCompare(b.name, 'vi', { sensitivity: 'base' }));
  renderTable();
}

saveButton.addEventListener('click', saveStudent);
resetButton.addEventListener('click', clearForm);
searchInput.addEventListener('input', renderTable);
sortButton.addEventListener('click', sortStudents);
studentTableBody.addEventListener('click', handleTableClick);

renderTable();
