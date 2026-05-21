// LOAD NAVIGATION

fetch("nav.html")
.then(response => response.text())
.then(data => {
    document.getElementById("nav-container").innerHTML = data;
});

// LOAD BODY

fetch("body.html")
.then(response => response.text())
.then(data => {
    document.getElementById("body-container").innerHTML = data;
});

// LOAD FOOTER

fetch("footer.html")
.then(response => response.text())
.then(data => {
    document.getElementById("footer-container").innerHTML = data;
});

// SIMPLE BUTTON EFFECT

document.addEventListener("click", function(e){

    if(e.target.classList.contains("btn-dark")){
        alert("Button Clicked!");
    }

});