

let themeBtn = document.getElementById("theme"); // Get elements by id & assigning them to variables
let form = document.querySelector(".form");    //selecting class using queryselector
let nameInput = document.querySelector("#name"); //selecting id using queryselector
let msg = document.getElementById("msg");
let change = document.getElementById("change");

// Add event for dark-white mode when click event happens 
themeBtn.addEventListener("click", function() { 
  // Toggling dark mode class on body
    document.body.classList.toggle("dark");

});

// Add event listener for form submission
form.addEventListener("submit", function(event) {
    event.preventDefault();
    // Display welcome message with the entered name and dispalying an senentence.
    msg.textContent = "Welcome, " + nameInput.value + ". Your contact has been sent successfully. Ashwin will contact you shortly.";
});

// Add event listener for changing text content using mouseenter event
change.addEventListener("mouseenter",function(){
   // changing the text content
    change.textContent = "I started my journey with curiosity about how software works, and now I'm focused on developing real-world applications while growing as a developer every day.";
});

// Add event listener for changing text content using mouseleave event
change.addEventListener("mouseleave",function(){
    // changing the text content
    change.textContent = "I'm currently focused on developing my skills in software development...";
});