// Simple LocalStorage CRUD helpers
function getAll(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
}
function saveAll(key, arr) {
  localStorage.setItem(key, JSON.stringify(arr));
}
function addItem(key, item) {
  const arr = getAll(key);
  item.id = Date.now().toString();
  arr.push(item);
  saveAll(key, arr);
  return item;
}
function updateItem(key, id, updated) {
  const arr = getAll(key).map(i => i.id === id ? {...i, ...updated} : i);
  saveAll(key, arr);
}
function deleteItem(key, id) {
  saveAll(key, getAll(key).filter(i => i.id !== id));
}
function getById(key, id) {
  return getAll(key).find(i => i.id === id);
}

// Seed demo data if empty
function seedDemoData() {
  if (getAll('students').length === 0) {
    const students = [
      { name: 'Aarav Sharma', age: '3', cls: 'Nursery A', parent: 'Raj Sharma', phone: '9876543210', status: 'Active' },
      { name: 'Priya Patel', age: '4', cls: 'Nursery B', parent: 'Suresh Patel', phone: '9876543211', status: 'Active' },
      { name: 'Arjun Kumar', age: '3', cls: 'Nursery A', parent: 'Vijay Kumar', phone: '9876543212', status: 'Active' },
      { name: 'Diya Singh', age: '5', cls: 'LKG', parent: 'Anil Singh', phone: '9876543213', status: 'Active' },
      { name: 'Rohan Mehta', age: '4', cls: 'Nursery B', parent: 'Deepak Mehta', phone: '9876543214', status: 'Inactive' },
    ];
    students.forEach(s => addItem('students', s));
  }
  if (getAll('staff').length === 0) {
    const staff = [
      { name: 'Mrs. Latha Rao', role: 'Teacher', cls: 'Nursery A', phone: '9988776655', status: 'Active' },
      { name: 'Mrs. Kavya Nair', role: 'Teacher', cls: 'Nursery B', phone: '9988776644', status: 'Active' },
      { name: 'Mr. Suresh Babu', role: 'Helper', cls: 'All', phone: '9988776633', status: 'Active' },
    ];
    staff.forEach(s => addItem('staff', s));
  }
  if (getAll('notices').length === 0) {
    const notices = [
      { title: 'School reopens on 1st June', date: '2024-05-20', message: 'Dear parents, school will reopen on 1st June 2024 after summer vacation.' },
      { title: 'Annual Day on 25th May', date: '2024-05-15', message: 'Annual Day celebrations will be held on 25th May. All students must attend.' },
    ];
    notices.forEach(n => addItem('notices', n));
  }
}
seedDemoData();
