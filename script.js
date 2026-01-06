let employees = [];
let nextId = 1;

const form = document.getElementById('employeeForm');
const messageDiv = document.getElementById('message');
const employeesList = document.getElementById('employeesList');
const countSpan = document.getElementById('count');

function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    setTimeout(() => {
        messageDiv.textContent = '';
        messageDiv.className = '';
    }, 4000);
}

function renderEmployees() {
    employeesList.innerHTML = '';
    countSpan.textContent = employees.length;

    employees.forEach(emp => {
        const div = document.createElement('div');
        div.className = 'employee-item';
        div.innerHTML = `
            <div class="employee-info">
                <strong>${emp.name}</strong> 
                <span>${emp.profession}</span> 
                <span>(${emp.age} years)</span>
            </div>
            <button class="delete-btn" onclick="deleteEmployee(${emp.id})">Delete</button>
        `;
        employeesList.appendChild(div);
    });
}

function deleteEmployee(id) {
    employees = employees.filter(emp => emp.id !== id);
    renderEmployees();
    showMessage('Employee deleted successfully!', 'success');
}

// Form submission handler
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const profession = document.getElementById('profession').value.trim();
    const age = parseInt(document.getElementById('age').value);

    // Validation
    if (!name || !profession || !age) {
        showMessage('Please fill all required fields.', 'error');
        return;
    }

    if (age < 18 || age > 100) {
        showMessage('Age must be between 18 and 100.', 'error');
        return;
    }

    // Add employee
    const newEmployee = {
        id: nextId++,
        name,
        profession,
        age
    };

    employees.push(newEmployee);
    renderEmployees();

    // Reset form and show success
    form.reset();
    showMessage('Employee added successfully!', 'success');
});

// Initial render
renderEmployees();
