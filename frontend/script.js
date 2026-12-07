
const profileForm = document.getElementById("profileForm");
const result = document.getElementById("result");

// LIVE BACKEND API URL
const API_URL =
    "https://user-profile-card-generator-bwva.onrender.com/api/profile";


// STEP 1: Form Submit Event
profileForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    // Get User Input
    const name = document.getElementById("name").value.trim();
    const bio = document.getElementById("bio").value.trim();
    const imageUrl = document.getElementById("imageUrl").value.trim();

    // STEP 2: Input Validation
    if (!name || !bio || !imageUrl) {
        showMessage("Please fill all fields!", "error");
        return;
    }

    // STEP 3: Image URL Validation
    try {

        const validImageUrl = new URL(imageUrl);

        if (!["http:", "https:"].includes(validImageUrl.protocol)) {
            throw new Error("Invalid Image URL");
        }

    } catch (error) {

        showMessage("Please enter a valid image URL!", "error");
        return;

    }

    // Prepare Profile Data
    const profileData = {
        name: name,
        bio: bio,
        imageUrl: imageUrl
    };

    // STEP 4: Loading State
    const button = profileForm.querySelector('button[type="submit"]');

    if (!button) {
        showMessage("Submit button not found!", "error");
        return;
    }

    button.disabled = true;
    button.textContent = "Generating...";

    result.replaceChildren();

    try {

        // STEP 5: Send POST Request to Live Backend
        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(profileData)

        });

        // Read Backend Response
        const data = await response.json();

        // Check Backend Response
        if (!response.ok) {

            throw new Error(
                data.message || "Something went wrong"
            );

        }

        // STEP 6: Display Profile
        if (data.success && data.profile) {

            displayProfile(data.profile);

            console.log("Backend Response:", data);

        } else {

            throw new Error("Invalid response from backend");

        }

    } catch (error) {

        // STEP 7: Error Handling
        console.error("Backend Error:", error);

        if (error instanceof TypeError) {

            showMessage(
                "Unable to connect to server. Please try again.",
                "error"
            );

        } else {

            showMessage(
                "Error: " + error.message,
                "error"
            );

        }

    } finally {

        // STEP 8: Reset Button
        button.disabled = false;
        button.textContent = "Generate Profile";

    }

});


// STEP 9: Display Messages
function showMessage(message, type) {

    result.replaceChildren();

    const messageElement = document.createElement("p");

    messageElement.textContent = message;

    messageElement.style.color =
        type === "error" ? "#ff6b6b" : "#d4af37";

    result.appendChild(messageElement);

}


// STEP 10: Display Profile Card
function displayProfile(profile) {

    // Clear Previous Result
    result.replaceChildren();

    // Create Profile Card
    const card = document.createElement("div");

    card.className = "profile-card";

    // Create Profile Image
    const image = document.createElement("img");

    image.alt = profile.name + "'s profile";

    image.className = "profile-image";

    // Image Loading Validation
    image.onerror = function () {

        image.onerror = null;

        image.src =
            "https://placehold.co/150x150?text=No+Image";

    };

    image.src = profile.imageUrl;

    // Create Name
    const heading = document.createElement("h2");

    heading.textContent = profile.name;

    // Create Bio
    const paragraph = document.createElement("p");

    paragraph.textContent = profile.bio;

    // Create Success Message
    const status = document.createElement("span");

    status.textContent = "Profile Created Successfully";

    status.className = "success-message";

    // Add Elements to Card
    card.append(
        image,
        heading,
        paragraph,
        status
    );

    // Display Card
    result.appendChild(card);

}
