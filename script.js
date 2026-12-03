let main = document.getElementById("main");
let buttons = document.querySelectorAll(".nav-buttons button");

function setActive(btnId) {
    buttons.forEach(btn => btn.classList.remove("active"));
    document.getElementById(btnId).classList.add("active");
}

function skill() {
    setActive("btn-skill");
    main.innerHTML = `
        <div class="skills">
            <div class="html">
                <h4><i class="fa-brands fa-html5"></i>HTML</h4>
                <progress max="100" value="80"></progress>
                <span>80%</span>
            </div>
            <div class="html">
                <h4><i class="fa-brands fa-square-js"></i>JavaScript</h4>
                <progress max="100" value="50"></progress>
                <span>50%</span>
            </div>
            <div class="html">
                <h4><i class="fa-brands fa-css3-alt"></i>CSS</h4>
                <progress max="100" value="70"></progress>
                <span>70%</span>
            </div>
            <div class="html">
                <h4><i class="fa-brands fa-react"></i>React</h4>
                <progress max="100" value="10"></progress>
                <span>10%</span>
            </div>
        </div>
    `;
}

function project() {
    setActive("btn-project");
    main.innerHTML = `
        <div class="project">
            <div>
                <img src="images/app.PNG" alt="Finance Tracker">
                <h1>Finance Tracker</h1>
            </div>
            <div>
                <img src="images/button-imgs.PNG" alt="Button Factory">
                <h1>Button Factory</h1>
            </div>
            <div>
                <img src="images/game1.PNG" alt="Tic Tac Toe">
                <h1>Tic Tac Toe</h1>
            </div>
            <div>
                <img src="images/note.PNG" alt="Note App">
                <h1>Note App</h1>
            </div>
        </div>
    `;
}

function about() {
    setActive("btn-about");
    main.innerHTML = `
        <div class="about">
            <h1>A passionate Web Developer & Creator 💻✨ I love turning ideas into interactive websites, apps, and unique digital experiences 🚀 I’m always learning, building, and experimenting with new ideas. 🧠🔥 Code it. Create it. Make it unique. 🎨</h1>
        </div>
    `;
}

function contact() {
    setActive("btn-contact");
    main.innerHTML = `
        <div class="contact">
            <a href="https://github.com/harsh-kashyap-01" target="_blank">
                <i class="fa-brands fa-square-github"></i>GitHub
            </a>
            <a href="https://www.linkedin.com/in/harsh-kashyap-98465241b/" target="_blank">
                <i class="fa-brands fa-linkedin"></i>LinkedIn
            </a>
            <a href="mailto:harsh1111kashyap@gmail.com">
                <i class="fa-solid fa-envelope"></i>Email
            </a>
            <a href="https://www.instagram.com/whoh4rsh?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank">
                <i class="fa-brands fa-instagram"></i>Instagram
            </a>
        </div>
    `;
}
