const projectList = document.querySelector("#project-list");

async function loadProjects() {
    const response = await fetch("/api/projects");
    const projects = await response.json();

    projectList.innerHTML = "";

    for (const project of projects) {
        const item = document.createElement("li");
        item.textContent = project.name;
        projectList.appendChild(item);
    }
}

loadProjects();