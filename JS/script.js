// =========================
// Fade-in Animation
// =========================
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

// =========================
// Smooth Scroll for Buttons
// =========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// =========================
// Button Ripple Effect
// =========================
const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("click", function(e){

        const circle = document.createElement("span");

        const diameter = Math.max(this.clientWidth, this.clientHeight);

        circle.style.width = circle.style.height = diameter + "px";

        circle.style.left = e.clientX - this.getBoundingClientRect().left - diameter / 2 + "px";

        circle.style.top = e.clientY - this.getBoundingClientRect().top - diameter / 2 + "px";

        circle.classList.add("ripple");

        const ripple = this.getElementsByClassName("ripple")[0];

        if(ripple){
            ripple.remove();
        }

        this.appendChild(circle);

    });

});

// =========================
// Floating Clothes Animation
// =========================
const clothes = document.querySelectorAll(".background span");

clothes.forEach(item => {

    item.style.animationDelay = Math.random() * 8 + "s";

});

// =========================
// Navbar Shadow on Scroll
// =========================
window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if(window.scrollY > 30){
        nav.classList.add("nav-scroll");
    }
    else{
        nav.classList.remove("nav-scroll");
    }

});

function toggleMenu(){

    document.getElementById("sideMenu").classList.toggle("active");

}

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function(e){

        e.preventDefault();

        const user = {
            name: document.getElementById("fullName").value,
            email: document.getElementById("email").value,
            gender: document.getElementById("gender").value,
            mobile: document.getElementById("mobile").value,
            address: document.getElementById("address").value
        };

        localStorage.setItem("user", JSON.stringify(user));

        alert("Signup Successful!");

        window.location.href = "home.html";

    });

}

// =========================
// Load User Profile
// =========================

const user = JSON.parse(localStorage.getItem("user"));

if (user) {

    if (document.getElementById("name"))
        document.getElementById("name").value = user.name;

    if (document.getElementById("email"))
        document.getElementById("email").value = user.email;

    if (document.getElementById("gender"))
        document.getElementById("gender").value = user.gender;

    if (document.getElementById("mobile"))
        document.getElementById("mobile").value = user.mobile;

    if (document.getElementById("address"))
        document.getElementById("address").value = user.address;
}