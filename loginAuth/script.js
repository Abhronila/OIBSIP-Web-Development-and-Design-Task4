// register user

document.getElementById("registerForm")?.addEventListener("submit", function(e){
    e.preventDefault();
    let email = document.getElementById("regEmail").value.trim();
    let password = document.getElementById("regPassword").value;

    if(localStorage.getItem(email)){
        alert("email already exists!");
    }else{
        localStorage.setItem(email, password);
        sessionStorage.setItem("loggedInUser", email); // Auto-login
        alert("Registration successful!");
        window.location.href = "welcome.html"; // Direct to secured page
    }
});

// login user

document.getElementById("loginForm")?.addEventListener("submit", function(e){
    e.preventDefault();
    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value;

    if(localStorage.getItem(email)===password){
        sessionStorage.setItem("loggedInUser", email);
        window.location.href = "welcome.html";
    }else{
        alert("invalid email or password!");
    }
});

// welcome page username display

if(window.location.pathname.includes("welcome.html")){
    let userEmail = sessionStorage.getItem("loggedInUser");
    if(!userEmail){
        window.location.href = "index.html";
    }else{
        document.getElementById("userEmail").textContent = userEmail;
    }
    document.getElementById("logoutBtn")?.addEventListener("click",function(){
        sessionStorage.removeItem("loggedInUser");
        window.location.href = "index.html";
    });
}