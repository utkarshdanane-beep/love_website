// Wait for 6 seconds
setTimeout(function () {

    // Hide first screen
    document.getElementById("screen1").classList.remove("active");

    // Show second screen
    document.getElementById("screen2").classList.add("active");

},6000);


// Function for button click

function nextScreen(){

    document.getElementById("screen2").classList.remove("active");

    document.getElementById("screen3").classList.add("active");

}


// Final Screen

function showFinal(){

    document.getElementById("screen3").classList.remove("active");

    document.getElementById("screen4").classList.add("active");

}