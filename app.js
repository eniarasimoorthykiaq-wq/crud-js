const API_URL = "https://jsonplaceholder.typicode.com/users";
let employees = [];
let editIndex = -1;
function getEmployees() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            employees = data.map(emp => ({
                ...emp,
                mobile: emp.phone
            }));

            displayEmployees();
        })
        .catch(error => console.log(error));
}
function displayEmployees() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    employees.forEach((emp, i) => {
        list.innerHTML += `
        <tr class="text-center border">
            <td class="border p-3 break-words">${i + 1}</td>
            <td class="border p-3 break-words">${emp.name}</td>
            <td class="border p-3 break-words">${emp.email}</td>
            <td class="border p-3 break-words">${emp.mobile}</td>

            <td class="border p-3">
                <button onclick="editEmployee(${i})"
                    class="bg-green-500 text-white px-3 py-1 rounded">
                    Edit
                </button>

                <button onclick="deleteEmployee(${i})"
                    class="bg-red-500 text-white px-3 py-1 rounded">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });
}
function addEmployee() {
    let employee = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("mobile").value
    };

    if (!employee.name || !employee.email || !employee.phone) {
        alert("Please fill all fields");
        return;
    }

    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    })
    .then(res => res.json())
    .then(data => {
        employees.push({
            ...data,
            mobile: data.phone
        });

        displayEmployees();
        clearForm();
        alert("Employee Added Successfully");
    })
    .catch(error => console.log(error));
}
function editEmployee(index) {
    editIndex = index;

    let emp = employees[index];

    document.getElementById("name").value = emp.name;
    document.getElementById("email").value = emp.email;
    document.getElementById("mobile").value = emp.mobile;

    document.getElementById("addBtn").classList.add("hidden");
    document.getElementById("updateBtn").classList.remove("hidden");
}
function updateEmployee() {
    let emp = employees[editIndex];

    let updatedEmployee = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("mobile").value
    };

    if (!updatedEmployee.name || !updatedEmployee.email || !updatedEmployee.phone) {
        alert("Please fill all fields");
        return;
    }

    fetch(`${API_URL}/${emp.id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedEmployee)
    })
    .then(res => res.json())
    .then(data => {
        employees[editIndex] = {
            ...emp,
            ...data,
            mobile: data.phone
        };

        displayEmployees();
        clearForm();
        alert("Employee Updated Successfully");
    })
    .catch(error => console.log(error));
}
function deleteEmployee(index) {
    let emp = employees[index];

    fetch(`${API_URL}/${emp.id}`, {
        method: "DELETE"
    })
    .then(res => {
        if (!res.ok) {
            throw new Error("Delete failed");
        }

        employees.splice(index, 1);
        displayEmployees();

        alert("Employee Deleted Successfully");
    })
    .catch(error => console.log(error));
}
function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("mobile").value = "";

    editIndex = -1;

    document.getElementById("addBtn").classList.remove("hidden");
    document.getElementById("updateBtn").classList.add("hidden");
}
getEmployees();


