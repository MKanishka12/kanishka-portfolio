
const express = require("express");
const path = require("path");
const db = require("./cloud-db");
const app = express();
const PORT = process.env.PORT || 3000;
// Read JSON data
app.use(express.json());

// Serve portfolio frontend files
app.use(express.static(__dirname));

// Test API
app.get("/api/message", (req, res) => {
    res.json({
        message: "Hello! Backend connected successfully!"
    });
});

// Save contact messages to MySQL
app.post("/api/contact", (req, res) => {
    const { name, email, message } = req.body;

    const sql = "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)";

    db.query(sql, [name, email, message], (err, result) => {
        if (err) {
            console.error("Database error:", err.message);
            return res.status(500).json({
                message: "Failed to save message"
            });
        }

        res.json({
            message: "Your message has been saved successfully!"
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
