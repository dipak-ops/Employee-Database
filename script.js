(async function () {
    let employees = [];
    
    // FETCH DATA FROM JSON
    try {
        const response = await fetch("./data.json");
        employees = await response.json();
    } catch (error) {
        console.error("Error loading JSON:", error);
    }

    let selectedEmployeeId = employees.length > 0 ? employees[0].id : null;
    let selectedEmployee = employees.length > 0 ? employees[0] : null;

    const employeeList = document.querySelector(".employees__names--list");
    const employeeInfo = document.querySelector(".employees__single--info");

    const calculateAge = (dob) => {
        const birthDate = new Date(dob);
        const difference = Date.now() - birthDate.getTime();
        return Math.abs(new Date(difference).getUTCFullYear() - 1970);
    };

    const renderEmployees = () => {
        employeeList.innerHTML = "";
        employees.forEach((emp) => {
            const item = document.createElement("div");
            item.classList.add("employees__names--item");
            if (selectedEmployeeId === emp.id) item.classList.add("selected");
            
            item.innerHTML = `
                <span>${emp.firstName} ${emp.lastName}</span>
                <i class="employeeDelete">❌</i>
            `;

            item.onclick = (e) => {
                if (e.target.classList.contains("employeeDelete")) {
                    employees = employees.filter(a => a.id !== emp.id);
                    if (selectedEmployeeId === emp.id) {
                        selectedEmployeeId = employees[0]?.id || null;
                        selectedEmployee = employees[0] || null;
                    }
                    renderEmployees();
                    renderSingleEmployee();
                    return;
                }
                selectedEmployeeId = emp.id;
                selectedEmployee = emp;
                renderEmployees();
                renderSingleEmployee();
            };
            employeeList.append(item);
        });
    };

    const renderSingleEmployee = () => {
        if (!selectedEmployee) {
            employeeInfo.innerHTML = "<h3>Select an Employee</h3>";
            return;
        }

        employeeInfo.innerHTML = `
            <img src="${selectedEmployee.imageUrl}" alt="Profile">
            <span class="employees__single--heading">${selectedEmployee.firstName} ${selectedEmployee.lastName}</span>
            <div class="employee__details-grid">
                <div class="detail-item"><span>Salary</span><p>₹${selectedEmployee.salary.toLocaleString()}</p></div>
                <div class="detail-item"><span>Location</span><p>${selectedEmployee.address}</p></div>
                <div class="detail-item full-width"><span>Email</span><p>${selectedEmployee.email}</p></div>
                <div class="detail-item"><span>Contact</span><p>${selectedEmployee.contactNumber}</p></div>
                <div class="detail-item"><span>DOB</span><p>${selectedEmployee.dob}</p></div>
                <div class="detail-item"><span>Age</span><p>${calculateAge(selectedEmployee.dob)} Years</p></div>
            </div>
        `;
    };

    renderEmployees();
    renderSingleEmployee();
})();

const addBtn = document.querySelector(".createEmployee");
const modal = document.querySelector(".addEmployee");

addBtn.onclick = () => {
    modal.style.display = "flex";
};