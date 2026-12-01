
// WOMEN SAFETY EMERGENCY ALERT SYSTEM

// Get HTML elements
const sosButton = document.getElementById("sosButton");
const locationButton = document.getElementById("locationButton");
const locationResult = document.getElementById("locationResult");

// Store the user's location
let currentLocation = "";

// Function to get current location
function getLocation() {

    if (!navigator.geolocation) {
        locationResult.textContent =
            "Geolocation is not supported by your browser.";
        return;
    }

    locationResult.textContent = "Getting your location...";

    navigator.geolocation.getCurrentPosition(

        function(position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            currentLocation =
                "https://www.google.com/maps?q=" +
                latitude + "," + longitude;

            locationResult.innerHTML =
                "Location found!<br>" +
                '<a href="' + currentLocation +
                '" target="_blank" rel="noopener">View My Location on Google Maps</a>';
        },

        function(error) {

            locationResult.textContent =
                "Unable to get location. Please allow location permission and try again.";
        }

    );
}

// Location button action
locationButton.addEventListener("click", getLocation);


// SOS emergency button action
sosButton.addEventListener("click", function() {

    const message =
        "EMERGENCY! I need help. Please contact me immediately. " +
        (currentLocation
            ? "My current location: " + currentLocation
            : "My location is not available yet.");

    const whatsappURL =
        "https://wa.me/?text=" + encodeURIComponent(message);

    const confirmAlert = confirm(
        "Are you in an emergency? Do you want to share an emergency message through WhatsApp?"
    );

    if (confirmAlert) {
        window.open(whatsappURL, "_blank");
    }

});
