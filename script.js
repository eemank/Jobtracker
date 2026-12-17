
"use strict";

/* =========================================
   JOBTRACK - COMPLETE JAVASCRIPT
========================================= */

const STORAGE_KEY = "jobtrack_applications";

const STATUSES = [
    "Applied",
    "Screening",
    "Interview",
    "Offer",
    "Rejected"
];

let applications = [];
let editingId = null;

const $ = id => document.getElementById(id);

const modal = $("applicationModal");
const form = $("applicationForm");

const companyInput = $("company");
const positionInput = $("position");
const dateInput = $("dateApplied");
const statusInput = $("status");
const notesInput = $("notes");

const table = $("applicationsTable");


// =========================================
// DATE UTILITIES
// =========================================

function today() {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function validDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) {
        return false;
    }

    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);

    return date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day;
}

function formatDate(value) {
    if (!validDate(value)) return "—";

    const [year, month, day] = value.split("-").map(Number);

    return new Date(year, month - 1, day)
        .toLocaleDateString(undefined, {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
}

function daysBetween(first, second) {
    if (!validDate(first) || !validDate(second)) return 0;

    const a = new Date(first + "T00:00:00");
    const b = new Date(second + "T00:00:00");

    return Math.floor((b - a) / 86400000);
}


// =========================================
// NOTIFICATIONS
// =========================================

function notify(message, error = false) {
    let toast = $("toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        toast.className = "toast";
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.style.position = "fixed";
    toast.style.bottom = "25px";
    toast.style.right = "25px";
    toast.style.zIndex = "9999";
    toast.style.padding = "14px 20px";
    toast.style.borderRadius = "9px";
    toast.style.background = error ? "#642b38" : "#203a34";
    toast.style.color = "white";

    clearTimeout(notify.timer);

    notify.timer = setTimeout(() => {
        toast.remove();
    }, 3000);
}


// =========================================
// STORAGE
// =========================================

function loadApplications() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) return [];

        const data = JSON.parse(saved);

        if (!Array.isArray(data)) {
            throw new Error("Invalid stored data.");
        }

        return data.filter(item =>
            item &&
            Number.isSafeInteger(item.id) &&
            typeof item.company === "string" &&
            typeof item.position === "string" &&
            validDate(item.dateApplied) &&
            STATUSES.includes(item.status)
        ).map(item => ({
            id: item.id,
            company: item.company,
            position: item.position,
            dateApplied: item.dateApplied,
            status: item.status,
            notes: typeof item.notes === "string" ? item.notes : ""
        }));

    } catch (error) {
        console.error("Storage loading error:", error);
        notify("Unable to read saved applications.", true);
        return [];
    }
}

function saveApplications() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(applications)
        );

        return true;

    } catch (error) {
        console.error("Storage saving error:", error);
        notify("Unable to save. Browser storage may be unavailable.", true);
        return false;
    }
}


// =========================================
// MODAL
// =========================================

function openModal(application = null) {
    form.reset();

    editingId = application ? application.id : null;

    $("modalTitle").textContent = application
        ? "Edit Application"
        : "Add New Application";

    const saveButton = form.querySelector('[type="submit"]');

    saveButton.textContent = application
        ? "Save Changes"
        : "Save Application";

    if (application) {
        companyInput.value = application.company;
        positionInput.value = application.position;
        dateInput.value = application.dateApplied;
        statusInput.value = application.status;
        notesInput.value = application.notes || "";
    }

    dateInput.max = today();

    modal.hidden = false;
    companyInput.focus();
}

function closeModal() {
    modal.hidden = true;
    editingId = null;
    form.reset();
}

$("addJobBtn").addEventListener("click", () => openModal());

$("closeModal").addEventListener("click", closeModal);
$("cancelModal").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) {
        closeModal();
    }
});


// =========================================
// VALIDATION
// =========================================

function validate(data) {
    if (!data.company) return "Company name is required.";
    if (!data.position) return "Job position is required.";

    if (data.company.length > 80) {
        return "Company name is too long.";
    }

    if (data.position.length > 100) {
        return "Job position is too long.";
    }

    if (!validDate(data.dateApplied)) {
        return "Please enter a valid application date.";
    }

    if (data.dateApplied > today()) {
        return "Application date cannot be in the future.";
    }

    if (!STATUSES.includes(data.status)) {
        return "Please select a valid status.";
    }

    if (data.notes.length > 500) {
        return "Notes cannot exceed 500 characters.";
    }

    return null;
}


// =========================================
// ADD AND EDIT
// =========================================

form.addEventListener("submit", event => {
    event.preventDefault();

    const data = {
        company: companyInput.value.trim(),
        position: positionInput.value.trim(),
        dateApplied: dateInput.value,
        status: statusInput.value,
        notes: notesInput.value.trim()
    };

    const error = validate(data);

    if (error) {
        notify(error, true);
        return;
    }

    const previous = [...applications];

    if (editingId !== null) {
        const index = applications.findIndex(
            item => item.id === editingId
        );

        if (index === -1) {
            notify("Application not found.", true);
            return;
        }

        applications[index] = {
            ...applications[index],
            ...data
        };

    } else {
        const highestId = applications.reduce(
            (max, item) => Math.max(max, item.id),
            0
        );

        applications.push({
            id: Math.max(Date.now(), highestId + 1),
            ...data
        });
    }

    if (!saveApplications()) {
        applications = previous;
        return;
    }

    closeModal();

    renderDashboard();

    notify(editingId === null
        ? "Application saved successfully!"
        : "Application updated successfully!"
    );
});


// =========================================
// EDIT APPLICATION
// =========================================

function editApplication(id) {
    const application = applications.find(
        item => item.id === id
    );

    if (!application) {
        notify("Application not found.", true);
        return;
    }

    openModal(application);
}


// =========================================
// DELETE APPLICATION
// =========================================

function deleteApplication(id) {
    const application = applications.find(
        item => item.id === id
    );

    if (!application) {
        notify("Application not found.", true);
        return;
    }

    if (!confirm(
        `Are you sure you want to delete ${application.company}?`
    )) {
        return;
    }

    const previous = [...applications];

    applications = applications.filter(
        item => item.id !== id
    );

    if (!saveApplications()) {
        applications = previous;
        return;
    }

    renderDashboard();
    notify("Application deleted successfully.");
}


// =========================================
// APPLICATION TABLE
// =========================================

function renderApplications() {
    const query = $("searchInput").value.trim().toLowerCase();
    const filter = $("filterStatus").value;
    const sort = $("sortOrder").value;

    let results = applications.filter(item => {
        const matchesSearch =
            item.company.toLowerCase().includes(query) ||
            item.position.toLowerCase().includes(query);

        const matchesFilter =
            filter === "All" || item.status === filter;

        return matchesSearch && matchesFilter;
    });

    if (sort === "newest") {
        results.sort((a, b) =>
            b.dateApplied.localeCompare(a.dateApplied)
        );
    } else if (sort === "oldest") {
        results.sort((a, b) =>
            a.dateApplied.localeCompare(b.dateApplied)
        );
    } else if (sort === "company") {
        results.sort((a, b) =>
            a.company.localeCompare(b.company)
        );
    }

    const fragment = document.createDocumentFragment();

    if (results.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.className = "empty-state";

        cell.textContent = applications.length === 0
            ? "No applications yet. Add your first opportunity!"
            : "No matching applications found.";

        row.appendChild(cell);
        fragment.appendChild(row);

    } else {
        results.forEach(item => {
            const row = document.createElement("tr");

            const company = document.createElement("td");
            company.textContent = item.company;

            const position = document.createElement("td");
            position.textContent = item.position;

            const date = document.createElement("td");
            date.textContent = formatDate(item.dateApplied);

            const status = document.createElement("td");

            const badge = document.createElement("span");
            badge.className =
                "status-badge status-" + item.status.toLowerCase();

            badge.textContent = item.status;
            status.appendChild(badge);

            const actionsCell = document.createElement("td");
            const actions = document.createElement("div");

            actions.className = "action-buttons";

            const edit = document.createElement("button");
            edit.type = "button";
            edit.className = "edit-button";
            edit.textContent = "Edit";
            edit.addEventListener("click", () => editApplication(item.id));

            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "delete-button";
            remove.textContent = "Delete";
            remove.addEventListener("click", () => deleteApplication(item.id));

            actions.append(edit, remove);
            actionsCell.appendChild(actions);

            row.append(company, position, date, status, actionsCell);
            fragment.appendChild(row);
        });
    }

    table.replaceChildren(fragment);

    $("applicationCount").textContent =
        `${applications.length} applications tracked`;
}


// =========================================
// DASHBOARD STATISTICS
// =========================================

function renderStatistics() {
    const total = applications.length;

    const interviews = applications.filter(
        item => item.status === "Interview"
    ).length;

    const offers = applications.filter(
        item => item.status === "Offer"
    ).length;

    const responses = applications.filter(
        item => ["Screening", "Interview", "Offer", "Rejected"]
            .includes(item.status)
    ).length;

    const responseRate = total
        ? Math.round(responses / total * 100)
        : 0;

    $("totalApplications").textContent = total;
    $("totalInterviews").textContent = interviews;
    $("totalOffers").textContent = offers;
    $("responseRate").textContent = responseRate + "%";

    const followUps = applications.filter(item =>
        item.status === "Applied" &&
        daysBetween(item.dateApplied, today()) >= 7
    ).length;

    const active = applications.filter(item =>
        !["Rejected", "Offer"].includes(item.status)
    ).length;

    $("followUpCount").textContent = followUps;
    $("activeCount").textContent = active;

    const health = active === 0
        ? 100
        : Math.max(0, Math.round((active - followUps) / active * 100));

    $("healthScore").textContent = health;
}


// =========================================
// SEARCH AND FILTER
// =========================================

$("searchInput").addEventListener("input", renderApplications);
$("filterStatus").addEventListener("change", renderApplications);
$("sortOrder").addEventListener("change", renderApplications);


// =========================================
// CSV EXPORT
// =========================================

function csvValue(value) {
    let text = String(value ?? "");

    if (/^[\s]*[=+\-@]/.test(text)) {
        text = "'" + text;
    }

    return '"' + text.replace(/"/g, '""') + '"';
}

function exportCSV() {
    if (applications.length === 0) {
        notify("No applications available to export.", true);
        return;
    }

    const headers = [
        "Company",
        "Position",
        "Date Applied",
        "Status",
        "Notes"
    ];

    const rows = applications.map(item => [
        item.company,
        item.position,
        item.dateApplied,
        item.status,
        item.notes
    ]);

    const csv = [headers, ...rows]
        .map(row => row.map(csvValue).join(","))
        .join("\r\n");

    const blob = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "jobtrack-applications.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    notify("CSV downloaded successfully!");
}

$("exportBtn").addEventListener("click", exportCSV);


// =========================================
// NAVIGATION
// =========================================

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});


// =========================================
// INITIALIZATION
// =========================================

function renderDashboard() {
    renderApplications();
    renderStatistics();
}

function initializeJobTrack() {
    applications = loadApplications();

    dateInput.max = today();

    renderDashboard();

    console.log("JobTrack initialized.");
    console.log("Applications loaded:", applications.length);
}

initializeJobTrack();
