
const toggle = document.querySelector(".navbar-toggler");
const nav = document.querySelector(".navbar ul");
toggle.addEventListener("click", ()=>{
    nav.classList.toggle("show");
});

function validateForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    if(name === "") {
        alert("Please enter your name");
        return false;
    }
    if(email === "") {
        alert("Please enter your email");
        return false;
    }
    if(!email.includes("@")) {
        alert("Please enter a valid email");
        return false;
    }
    alert("Form submitted successfully!");
    return true;
}
