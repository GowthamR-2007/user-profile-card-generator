
const profileForm = document.getElementById("profileForm");
const result = document.getElementById("result");

// LIVE BACKEND API URL
const API_URL = "https://user-profile-card-generator-bwya.onrender.com/api/profile";


// Form Submit Event
profileForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    // Get User Input
    const name = document.getElementById("name").value.trim();
    const bio = document.getElementById("bio").value.trim();
    const imageUrl = document.getElementById("imageUrl").value.trim();

    // STEP 1: Input Validation
    if (!name || !bio || !imageUrl) {
        result.textContent = "Please fill all fields!";
        result.style.color = "#ff6b6b";
        return;
    }

    // STEP 2: Image URL Format Validation
    try {

        const validImageUrl = new URL(imageUrl);

        if (!["http:", "https:"].includes(validImageUrl.protocol)) {
            throw new Error("Invalid URL");
        }

    } catch (error) {

        result.textContent = "Please enter a valid image URL!";
        result.style.color = "#ff6b6b";
        return;

    }

    // Prepare Profile Data
    const profileData = {
        name: name,
        bio: bio,
        imageUrl: imageUrl
    };

    // STEP 3: Loading State
    const button = profileForm.querySelector("button");

    button.disabled = true;
    button.textContent = "Generating...";

    result.replaceChildren();

    try {

        // Send POST Request to LIVE Backend
        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(profileData)

        });

        const data = await response.json();

        // Check Backend Response
        if (!response.ok) {
            throw new Error(
                data.message || "Something went wrong"
            );
        }

        // Display Profile Card
        displayProfile(data.profile);

        console.log("Backend Response:", data);

    } catch (error) {

        // Display Error Message
        result.textContent = "Error: " + error.message;
        result.style.color = "#ff6b6b";

        console.error("Backend Error:", error);

    } finally {

        // Reset Button
        button.disabled = false;
        button.textContent = "Generate Profile";

    }

});


// STEP 4: Display Profile Card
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

        image.src = "https://placehold.co/150x150?text=No+Image";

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
    card.append(image, heading, paragraph, status);

    // Display Card
    result.appendChild(card);

}
