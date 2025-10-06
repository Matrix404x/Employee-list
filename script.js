const employeeForm = document.getElementById('employeeForm');
const employeeList = document.getElementById('employeeList');

// Handle form submission
employeeForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();

    if (name === "" || phone === "") {
        alert("Please fill in both fields!");
        return;
    }

    addEmployee(name, phone);
    employeeForm.reset();
});

// Function to add employee to the list
function addEmployee(name, phone) {
    const li = document.createElement('li');
    li.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center');

    li.innerHTML = `
        <span>${name} - ${phone}</span>
        <div>
            <button class="btn btn-sm btn-warning me-2" onclick="editEmployee(this)">Edit</button>
            <button class="btn btn-sm btn-danger" onclick="deleteEmployee(this)">Delete</button>
        </div>
    `;
    employeeList.appendChild(li);
}

// Function to edit employee details
function editEmployee(button) {
    const li = button.closest('li');
    const [name, phone] = li.querySelector('span').textContent.split(' - ');
    const newName = prompt("Edit Name:", name);
    const newPhone = prompt("Edit Phone Number:", phone);

    if (newName && newPhone) {
        li.querySelector('span').textContent = `${newName.trim()} - ${newPhone.trim()}`;
    }
}

// Function to delete employee
function deleteEmployee(button) {
    const li = button.closest('li');
    if (confirm("Are you sure you want to delete this employee?")) {
        employeeList.removeChild(li);
    }
}
