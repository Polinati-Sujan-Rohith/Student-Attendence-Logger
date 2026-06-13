// Student List
const students = [
    { roll: 1, name: "Rahul" },
    { roll: 2, name: "Priya" },
    { roll: 3, name: "Arjun" },
    { roll: 4, name: "Sneha" },
    { roll: 5, name: "Kiran" }
];

// Get Elements
const studentTable = document.getElementById("studentTable");
const saveBtn = document.getElementById("saveBtn");
const markAllBtn = document.getElementById("markAll");
const historyDiv = document.getElementById("history");

// Load Students into Table
function loadStudents() {
    studentTable.innerHTML = "";

    students.forEach(student => {
        const row = `
            <tr>
                <td>${student.roll}</td>
                <td>${student.name}</td>
                <td>
                    <input
                        type="checkbox"
                        class="attendance"
                        data-roll="${student.roll}"
                        data-name="${student.name}"
                    >
                </td>
            </tr>
        `;

        studentTable.innerHTML += row;
    });
}

// Mark All Present
markAllBtn.addEventListener("click", () => {
    document.querySelectorAll(".attendance").forEach(box => {
        box.checked = true;
    });
});

// Save Attendance to Backend
saveBtn.addEventListener("click", async () => {
    const date = document.getElementById("attendanceDate").value;

    if (!date) {
        alert("Please select a date!");
        return;
    }

    const attendance = [];

    document.querySelectorAll(".attendance").forEach(box => {
        attendance.push({
            rollNo: Number(box.dataset.roll),
            name: box.dataset.name,
            present: box.checked
        });
    });

    const attendanceData = {
        date: date,
        attendance: attendance
    };

    try {
        const response = await fetch(
            "http://localhost:5000/attendance",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(attendanceData)
            }
        );

        const result = await response.json();
        alert(result.message || "Attendance Saved Successfully!");

        // Reload history after saving
        loadHistory();

    } catch (error) {
        console.error(error);
        alert("Failed to connect to backend!");
    }
});

// Load Attendance History from Backend
async function loadHistory() {
    historyDiv.innerHTML = "";

    try {
        const response = await fetch(
            "http://localhost:5000/attendance"
        );

        const records = await response.json();

        records.forEach(record => {
            const presentCount = record.attendance.filter(
                student => student.present
            ).length;

            const card = document.createElement("div");
            card.className = "history-card";

            card.innerHTML = `
                <strong>Date:</strong> ${record.date}<br>
                <strong>Present:</strong> ${presentCount}/${record.attendance.length}
            `;

            historyDiv.appendChild(card);
        });

    } catch (error) {
        console.log("Could not load attendance history.");
    }
}

// Load page data
window.onload = () => {
    loadStudents();
    loadHistory();
};