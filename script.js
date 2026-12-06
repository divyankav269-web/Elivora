
document.addEventListener("DOMContentLoaded", function () {

    const approvalList = document.getElementById("approvalList");
    const schoolList = document.getElementById("schoolList");
    const registrationForm = document.getElementById("schoolRegistrationForm");

    const totalSchools = document.getElementById("totalSchools");
    const pendingSchools = document.getElementById("pendingSchools");
    const totalStudents = document.getElementById("totalStudents");
    const totalTeachers = document.getElementById("totalTeachers");

    const storageKey = "elivoraSchoolRequests";

    let schools = JSON.parse(localStorage.getItem(storageKey)) || [];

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
        const pending = schools.filter(s => s.status === "pending");
        const approved = schools.filter(s => s.status === "approved");

        totalSchools.textContent = approved.length;
        pendingSchools.textContent = pending.length;
        totalStudents.textContent = "0";
        totalTeachers.textContent = "0";

        approvalList.replaceChildren();

        if (pending.length === 0) {
            approvalList.textContent = "No pending school registrations.";
        }

        pending.forEach(function (school) {
            const card = document.createElement("div");
            card.style.padding = "15px";
            card.style.border = "1px solid #e2e8f0";
            card.style.borderRadius = "9px";
            card.style.marginTop = "12px";

            const name = document.createElement("h3");
            name.textContent = school.name;

            const details = document.createElement("p");
            details.textContent =
                "City: " + school.city +
                " | State: " + (school.state || "") +
                " | Email: " + (school.email || "") +
                " | Phone: " + (school.phone || "") +
                " | Principal: " + (school.principal || "") +
                " | Address: " + (school.address || "");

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
            card.appendChild(details);
            card.appendChild(approveButton);
            card.appendChild(rejectButton);
            approvalList.appendChild(card);
        });

        schoolList.replaceChildren();

        if (approved.length === 0) {
            schoolList.textContent = "No schools registered yet.";
        }

        approved.forEach(function (school) {
            const item = document.createElement("p");
            item.textContent = school.name + " - " + school.city;
            schoolList.appendChild(item);
        });
    }

    if (registrationForm) {
        registrationForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const newSchool = {
                id: Date.now(),
                name: document.getElementById("schoolName").value.trim(),
                email: document.getElementById("schoolEmail").value.trim(),
                phone: document.getElementById("schoolPhone").value.trim(),
                city: document.getElementById("schoolCity").value.trim(),
                state: document.getElementById("schoolState").value.trim(),
                principal: document.getElementById("principalName").value.trim(),
                address: document.getElementById("schoolAddress").value.trim(),
                status: "pending"
            };

            schools.push(newSchool);
            saveSchools();
            renderDashboard();

            registrationForm.reset();

            alert("School registration submitted successfully! It is now waiting for approval.");
        });
    }

    saveSchools();
    renderDashboard();

});
