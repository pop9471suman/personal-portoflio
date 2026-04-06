// ===== PAGE LOAD =====
console.log("Portfolio Loaded Successfully 🚀");


// ============================
// 1. ACTIVE NAVBAR LINK
// ============================
let currentPage = location.pathname.split("/").pop();
let navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    if(link.getAttribute("href") === currentPage){
        link.classList.add("active");
    }
});


// ============================
// 2. ABOUT SECTION TABS
// ============================
function opentab(evt, tabname){

    let tablinks = document.getElementsByClassName("tab-links");
    let tabcontents = document.getElementsByClassName("tab-contents");

    for(let tablink of tablinks){
        tablink.classList.remove("active-link");
    }

    for(let tabcontent of tabcontents){
        tabcontent.classList.remove("active-tab");
    }

    evt.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
}


// ============================
// 3. CONTACT FORM VALIDATION
// ============================
let form = document.getElementById("contactForm");

if(form){
    form.addEventListener("submit", function(e){

        let name = document.querySelector("input[name='Name']").value;
        let email = document.querySelector("input[type='email']").value;

        if(name === "" || email === ""){
            alert("Please fill all fields ❗");
            e.preventDefault();
        } else {
            alert("Form Submitted Successfully ✅");
        }
    });
}


// ============================
// 4. SERVICES CLICK EFFECT
// ============================
let services = document.querySelectorAll(".service-box");

services.forEach(box => {
    box.addEventListener("click", () => {
        let title = box.querySelector("h2").innerText;
        alert("You clicked on " + title);
    });
});


// ============================
// 5. PORTFOLIO CLICK EFFECT
// ============================
let works = document.querySelectorAll(".work");

works.forEach(work => {
    work.addEventListener("click", () => {
        let title = work.querySelector("h3").innerText;
        alert("Opening: " + title);
    });
});


// ============================
// 6. SCROLL TO TOP BUTTON
// ============================
let scrollBtn = document.createElement("button");

scrollBtn.innerText = "↑";
scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "20px";
scrollBtn.style.right = "20px";
scrollBtn.style.padding = "10px 15px";
scrollBtn.style.border = "none";
scrollBtn.style.background = "#ff004f";
scrollBtn.style.color = "#fff";
scrollBtn.style.borderRadius = "50%";
scrollBtn.style.display = "none";

document.body.appendChild(scrollBtn);

// show button on scroll
window.addEventListener("scroll", () => {
    if(window.scrollY > 200){
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
});

// scroll to top
scrollBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ============================
// 7. SIMPLE SCROLL ANIMATION
// ============================
let elements = document.querySelectorAll(".card, .service-box, .work");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        let position = el.getBoundingClientRect().top;
        let screenHeight = window.innerHeight;

        if(position < screenHeight - 100){
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            el.style.transition = "0.5s";
        } else {
            el.style.opacity = "0";
            el.style.transform = "translateY(50px)";
        }
    });
});