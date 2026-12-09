
//The list of pages in the menu ----
const pages = [
    { name: "Home", file: "index.html" },
    { name: "Benefits of Lists", file: "benefits.html" },
    { name: "To-Do Lists", file: "todo.html" },
    { name: "Contact Us", file: "contact.html" }
];

//Find which page we are on
let currentPage = window.location.pathname.split("/").pop();

//If address ends in "/" there is no file name, so it is the home page
if (currentPage === "") {
    currentPage = "index.html";
}

//Build the menu links
let links = "";

for (const page of pages) {
    if (page.file === currentPage) {
        // Page we are on -> mark as active
        links += `<li><a class="nav-link active" aria-current="page" href="${page.file}">${page.name}</a></li>`;
    } else {
        links += `<li><a class="nav-link" href="${page.file}">${page.name}</a></li>`;
    }
}

//Build whole navbar
const navbarHTML = `
    <nav class="site-nav">
        <div class="container nav-inner flex-end row-direction">
            <a href="index.html" class="nav-brand">
                <img src="images/todo-logo-16x16.png" alt="Cartoon bunny head in pixel art style">
            </a>

            <button class="nav-toggle" type="button" aria-controls="nav-menu" aria-expanded="false"
                aria-label="Toggle navigation">
                <span class="nav-toggle-icon"></span>
            </button>

            <ul class="nav-menu background-color" id="nav-menu">
                ${links}
            </ul>
        </div>
    </nav>
`;

//Put navbar on page
document.getElementById("navbar").innerHTML = navbarHTML;

//Burger menu functionality
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector("#nav-menu");

toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen);
});


