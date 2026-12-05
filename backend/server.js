
const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health Check Route
app.get("/", (req, res) => {
    res.status(200).send("User Profile Card API is Running!");
});

// POST API
app.post("/api/profile", (req, res) => {

    try {
        const { name, bio, imageUrl } = req.body;

        // Validate Input
        if (!name || !bio || !imageUrl) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Create Profile
        const profile = {
            name: name.trim(),
            bio: bio.trim(),
            imageUrl: imageUrl.trim()
        };

        // Send Response
        res.status(201).json({
            success: true,
            message: "Profile created successfully!",
            profile: profile
        });

    } catch (error) {
        console.error("API Error:", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
