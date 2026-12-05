
const profileForm = document.getElementById("profileForm");
const result = document.getElementById("result");

// Form Submit Event
profileForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    // Get User Input
    const name = document.getElementById("name").value.trim();
    const bio = document.getElementById("bio").value.trim();
    const imageUrl = document.getElementById("imageUrl").value.trim();

    // STEP 5.1: Input Validation
    if (!name || !bio || !imageUrl) {
        result.textContent = "Please fill all fields!";
        result.style.color = "red";
        return;
    }

    // STEP 5.2: Image URL Format Validation
    let validImageUrl;

    try {
        validImageUrl = new URL(imageUrl);

        if (!["http:", "https:"].includes(validImageUrl.protocol)) {
            throw new Error("Invalid URL");
        }

    } catch (error) {
        result.textContent = "Please enter a valid image URL!";
        result.style.color = "red";
        return;
    }

    // Prepare Profile Data
    const profileData = {
        name: name,
        bio: bio,
        imageUrl: imageUrl
    };

    // STEP 5.3: Loading & Error Messages
    const button = profileForm.querySelector("button");

    button.disabled = true;
    button.textContent = "Generating...";

    // Clear Previous Messages
    result.textContent = "";
    result.style.color = "black";

    try {

        // Send POST Request to Backend
        const response = await fetch(
            "http://localhost:5000/api/profile",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(profileData)
            }
        );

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
        result.style.color = "red";

        console.error("Error:", error);

    } finally {

        // Reset Button
        button.disabled = false;
        button.textContent = "Generate Profile";

    }

});


// Display Profile Card
function displayProfile(profile) {

    // Clear Previous Result
    result.replaceChildren();

    // Create Profile Card
    const card = document.createElement("div");
    card.className = "profile-card";

    // Create Profile Image
    const image = document.createElement("img");

    image.src = profile.imageUrl;
    image.alt = profile.name + "'s profile";
    image.className = "profile-image";

    // Image Loading Validation
    image.onerror = function () {

        image.onerror = null;

        image.src = "https://placehold.co/150x150?text=No+Image";

    };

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
