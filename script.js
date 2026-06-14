window.onload = function(){
    alert("Welcome to Roxanne's Portfolio!");
}

function validateForm(){

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if(name==="" || email==="" || message===""){
        alert("Please fill in all fields.");
        return false;
    }

    alert("Message Sent Successfully!");
    return false;
}

function toggleMode(){
    document.body.classList.toggle("dark-mode");
}

function updateTime(){

    let now = new Date();

    document.getElementById("dateTime").innerHTML =
    "Current Date & Time: " + now.toLocaleString();
}

setInterval(updateTime,1000);