

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}



const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId.startsWith("#")) {

            const targetSection =
                document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth"
                });

            }
        }

    });

});








const projectContainer = document.getElementById("project-container");

const projects = [
    {
        number: "PROJECT 1",
        title: "Blog Website",
        description:
            "A responsive blog website built with HTML, CSS, and JavaScript. It allows users to explore articles, categories, and detailed blog posts with a clean and user-friendly interface.",
        link: "https://rudradwivedi2004.github.io/CodSoft_taskno5/",
        category: "Development"
    },

    {
        number: "PROJECT 2",
        title: "To-Do List Web Application",
        description:
            "A simple and responsive To-Do List Web Application built with HTML, CSS, and JavaScript. It allows users to add, complete, and delete tasks with an interactive and user-friendly interface.",
        link: "https://rudradwivedi2004.github.io/CodSoft_taskno2/",
        category: "Development"
    },

    

    {
        number: "PROJECT 3",
        title: "Portfolio Website",
        description:
            "A personal portfolio website showcasing my skills, projects, education, and experience with a modern and responsive design.",
        link: "#",
        category: "Development"
    }
];



projects.forEach(function (project) {

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <div id="cardTop">

            <div class="tag">
                ${project.number}
            </div>

            <h3>${project.title}</h3>

            <p>
                ${project.description}
            </p>

        </div>

        <div id="cardBottom">

            <a href="${project.link}" target="_blank">
                <button class="btn">
                    Open Project
                </button>
            </a>

            <div class="tags-container">

                <span class="tag">
                    ${project.category}
                </span>

            </div>

        </div>
    `;

    projectContainer.appendChild(card);

});

