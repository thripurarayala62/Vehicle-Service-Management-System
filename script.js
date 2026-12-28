
let services = JSON.parse(localStorage.getItem("services")) || [];

const form = document.getElementById("serviceForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const customer = document.getElementById("customer").value.trim();
    const vehicle = document.getElementById("vehicle").value.trim();
    const number = document.getElementById("number").value.trim();
    const service = document.getElementById("service").value;

    const record = {
        id: Date.now(),
        customer,
        vehicle,
        number,
        service,
        status: "Pending"
    };

    services.push(record);

    saveServices();
    form.reset();
    displayServices();

    alert("Service booked successfully!");
});

function saveServices() {
    localStorage.setItem("services", JSON.stringify(services));
}

function displayServices() {
    const list = document.getElementById("serviceList");
    const search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    const filtered = services.filter(item =>
        item.vehicle.toLowerCase().includes(search) ||
        item.number.toLowerCase().includes(search) ||
        item.customer.toLowerCase().includes(search)
    );

    if (filtered.length === 0) {
        list.innerHTML = "<p>No service records found.</p>";
        return;
    }

    filtered.forEach(item => {
        list.innerHTML += `
            <div class="record">
                <h3>${item.vehicle}</h3>
                <p><strong>Customer:</strong> ${item.customer}</p>
                <p><strong>Vehicle Number:</strong> ${item.number}</p>
                <p><strong>Service:</strong> ${item.service}</p>
                <p><strong>Status:</strong> ${item.status}</p>

                <select onchange="updateStatus(${item.id}, this.value)">
                    <option value="Pending" ${item.status === "Pending" ? "selected" : ""}>Pending</option>
                    <option value="In Progress" ${item.status === "In Progress" ? "selected" : ""}>In Progress</option>
                    <option value="Completed" ${item.status === "Completed" ? "selected" : ""}>Completed</option>
                </select>

                <br>
                <button class="delete-btn" onclick="deleteService(${item.id})">
                    Delete Record
                </button>
            </div>
        `;
    });
}

function updateStatus(id, status) {
    services = services.map(item =>
        item.id === id ? { ...item, status } : item
    );

    saveServices();
    displayServices();
}

function deleteService(id) {
    services = services.filter(item => item.id !== id);
    saveServices();
    displayServices();
}

displayServices();
