
const STORAGE_KEY = "pharmaform_projects";

let projects = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
);

// Navigation
function openPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    document.querySelectorAll("nav a").forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.page === pageId
        );
    });

    const titles = {
        dashboard: "Research Dashboard",
        drug: "Drug Research",
        literature: "Literature Review",
        formulation: "Formulation Development",
        optimization: "Formulation Optimization",
        evaluation: "Evaluation Studies",
        projects: "My Projects"
    };

    document.getElementById("pageTitle").textContent =
        titles[pageId];

    if (pageId === "projects") displayProjects();
}

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        openPage(link.dataset.page);
    });
});

// Save projects
function persistProjects() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(projects)
    );

    updateDashboard();
    updateProjectDropdowns();
}

// Create new research project
document.getElementById("drugForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const project = {
        id: Date.now(),
        title: document.getElementById("projectTitle").value,
        drug: document.getElementById("drugName").value,
        category: document.getElementById("drugCategory").value,
        dosage: document.getElementById("dosageForm").value,
        objective: document.getElementById("researchObjective").value,
        formulations: [],
        optimizations: [],
        evaluations: []
    };

    projects.push(project);

    persistProjects();

    alert("Research project created successfully!");

    this.reset();
});

// Literature search
function searchLiterature() {

    const drug = document.getElementById(
        "literatureDrug"
    ).value.trim();

    if (!drug) {
        alert("Please enter a drug name.");
        return;
    }

    const query = encodeURIComponent(drug);

    const url =
        "https://pubmed.ncbi.nlm.nih.gov/?term=" + query;

    document.getElementById(
        "literatureResults"
    ).innerHTML = `
        <h3>Literature search prepared</h3>
        <p>Search topic: ${escapeHTML(drug)}</p>
        <p>Database: PubMed</p>
        <a href="${url}" target="_blank" rel="noopener noreferrer">
            Open PubMed Results
        </a>
        <p>Note: This is an external search link, not an integrated AI literature review.</p>
    `;
}

// Populate project dropdowns
function updateProjectDropdowns() {

    const dropdowns = [
        "formulationProject",
        "optimizationProject",
        "evaluationProject"
    ];

    dropdowns.forEach(id => {

        const select = document.getElementById(id);
        const previous = select.value;

        select.innerHTML =
            '<option value="">Select Project</option>';

        projects.forEach(project => {

            const option = document.createElement("option");

            option.value = project.id;
            option.textContent = project.title;

            select.appendChild(option);
        });

        select.value = previous;
    });
}

// Formulation record
function saveFormulation() {

    const project = projects.find(p =>
        p.id === Number(
            document.getElementById("formulationProject").value
        )
    );

    if (!project) {
        alert("Please select a research project.");
        return;
    }

    project.formulations.push({
        type: document.getElementById("formulationType").value,
        excipients: document.getElementById("excipients").value,
        method: document.getElementById("preparationMethod").value
    });

    persistProjects();

    document.getElementById("formulationResults").textContent =
        "Formulation record saved successfully.";

}

// Optimization record
function saveOptimization() {

    const project = projects.find(p =>
        p.id === Number(
            document.getElementById("optimizationProject").value
        )
    );

    if (!project) {
        alert("Please select a research project.");
        return;
    }

    project.optimizations.push({
        design: document.getElementById("designType").value,
        factors: document.getElementById("independentVariables").value,
        responses: document.getElementById("dependentVariables").value
    });

    persistProjects();

    document.getElementById("optimizationResults").textContent =
        "Optimization plan saved. Statistical analysis is not yet implemented.";

}

// Evaluation record
function saveEvaluation() {

    const project = projects.find(p =>
        p.id === Number(
            document.getElementById("evaluationProject").value
        )
    );

    if (!project) {
        alert("Please select a research project.");
        return;
    }

    const value = document.getElementById(
        "experimentalResult"
    ).value;

    if (value === "") {
        alert("Please enter an experimental result.");
        return;
    }

    project.evaluations.push({
        parameter: document.getElementById("parameter").value,
        result: value,
        unit: document.getElementById("resultUnit").value
    });

    persistProjects();

    document.getElementById("evaluationResults").textContent =
        "Experimental observation saved successfully.";

}

// Display projects
function displayProjects() {

    const table = document.getElementById("projectTable");

    table.innerHTML = "";

    projects.forEach(project => {

        const row = document.createElement("tr");

        [
            project.title,
            project.drug,
            project.dosage
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = () => {
            if (confirm("Delete this research project?")) {
                projects = projects.filter(
                    p => p.id !== project.id
                );

                persistProjects();
                displayProjects();
            }
        };

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });
}

// Dashboard
function updateDashboard() {
    document.getElementById("projectCount").textContent =
        projects.length;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Initialize
updateDashboard();
updateProjectDropdowns();

