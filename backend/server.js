
const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("User Profile Card API is Running!");
});

// POST API
app.post("/api/profile", (req, res) => {

    const { name, bio, imageUrl } = req.body;

    // Validate input
    if (!name || !bio || !imageUrl) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    // Create Profile
    const profile = {
        name: name,
        bio: bio,
        imageUrl: imageUrl
    };

    // Send response
    res.status(201).json({
        success: true,
        message: "Profile created successfully!",
        profile: profile
    });

});

// Start Server

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
