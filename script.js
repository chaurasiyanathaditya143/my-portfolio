
console.log("Jai Hind");
console.log("My Name is Aditya");
console.log("I am learning JavaScript");
console.log("My Goal is Backend Developer");

// Welcome Message
// alert("Jai Hind! Welcome to My Portfolio");

// Change Home Text
function changeText() {
    document.getElementById("demo").innerHTML = "Jai Hind! 🇮🇳";
}

document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.querySelector('input[type="text"]').value.trim();
    let email = document.querySelector('input[type="email"]').value.trim();
    let message = document.querySelector("textarea").value.trim();

    if (name === "") {
        alert("Please enter your name!");
    }
    else if (email === "") {
        alert("Please enter your email!");
    }
    else if (message.length < 10) {
        alert("Message must be at least 10 characters!");
    }
    else {
        alert("Thank You " + name + "! Your message is ready.");
    }
});