
document.addEventListener("DOMContentLoaded", function () {

    const approvalList = document.getElementById("approvalList");
    const schoolList = document.getElementById("schoolList");

    const totalSchools = document.getElementById("totalSchools");
    const pendingSchools = document.getElementById("pendingSchools");
    const totalStudents = document.getElementById("totalStudents");
    const totalTeachers = document.getElementById("totalTeachers");

    const storageKey = "elivoraSchoolRequests";

    let schools = JSON.parse(localStorage.getItem(storageKey));

    if (!schools) {
        schools = [
            { id: 1, name: "Sunrise Demo School", city: "Ranchi", status: "pending" },
            { id: 2, name: "Green Valley Demo Academy", city: "Delhi", status: "pending" },
            { id: 3, name: "Bright Future Demo School", city: "Mumbai", status: "pending" }
        ];
    }

    function saveSchools() {
        localStorage.setItem(storageKey, JSON.stringify(schools));
    }

    function createButton(text, color, action) {
        const button = document.createElement("button");
        button.textContent = text;
        button.style.background = color;
        button.style.color = "white";
        button.style.border = "none";
        button.style.padding = "9px 15px";
        button.style.borderRadius = "6px";
        button.style.cursor = "pointer";
        button.style.marginRight = "8px";
        button.addEventListener("click", action);
        return button;
    }

    function renderDashboard() {
        const pending = schools.filter(school => school.status === "pending");
        const approved = schools.filter(school => school.status === "approved");

        totalSchools.textContent = approved.length;
        pendingSchools.textContent = pending.length;
        totalStudents.textContent = "0";
        totalTeachers.textContent = "0";

        approvalList.replaceChildren();

        if (pending.length === 0) {
            const message = document.createElement("p");
            message.textContent = "No pending school registrations.";
            approvalList.appendChild(message);
        }

        pending.forEach(function (school) {
            const card = document.createElement("div");
            card.style.padding = "15px";
            card.style.border = "1px solid #e2e8f0";
            card.style.borderRadius = "9px";
            card.style.marginTop = "12px";

            const name = document.createElement("h3");
            name.textContent = school.name;

            const city = document.createElement("p");
            city.textContent = "Location: " + school.city;

            const approveButton = createButton("Approve", "#15803d", function () {
                school.status = "approved";
                saveSchools();
                renderDashboard();
                alert(school.name + " has been approved!");
            });

            const rejectButton = createButton("Reject", "#dc2626", function () {
                school.status = "rejected";
                saveSchools();
                renderDashboard();
                alert(school.name + " has been rejected.");
            });

            card.appendChild(name);
            card.appendChild(city);
            card.appendChild(approveButton);
            card.appendChild(rejectButton);
            approvalList.appendChild(card);
        });

        schoolList.replaceChildren();

        if (approved.length === 0) {
            const message = document.createElement("p");
            message.textContent = "No schools registered yet.";
            schoolList.appendChild(message);
        }

        approved.forEach(function (school) {
            const item = document.createElement("p");
            item.textContent = school.name + " - " + school.city;
            schoolList.appendChild(item);
        });
    }

    saveSchools();
    renderDashboard();
});
