const express = require("express");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const app = express();
const PORT = 3000;

const dataFile = path.join(__dirname, "data", "feedback.json");

app.use(express.json());
app.use(express.static("public"));

// Read data
function readData() {
    return JSON.parse(fs.readFileSync(dataFile, "utf8"));
}

// Save data
function saveData(data) {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

// Get all sessions
app.get("/api/sessions", (req, res) => {
    const data = readData();
    res.json(data.sessions);
});

// Create feedback session
app.post("/api/sessions", (req, res) => {
    const { teacher, subject } = req.body;

    if (!teacher || !subject) {
        return res.status(400).json({ message: "Enter all details" });
    }

    const data = readData();

    const session = {
        id: crypto.randomBytes(3).toString("hex").toUpperCase(),
        teacher,
        subject,
        date: new Date().toLocaleDateString()
    };

    data.sessions.push(session);
    saveData(data);

    res.status(201).json(session);
});

// Submit student feedback
app.post("/api/feedback", (req, res) => {
    const { sessionId, student, rating, comment } = req.body;

    const data = readData();

    const session = data.sessions.find(s => s.id === sessionId);

    if (!session) {
        return res.status(404).json({ message: "Invalid session ID" });
    }

    if (!student || !comment || !Number.isInteger(rating) ||
        rating < 1 || rating > 5) {
        return res.status(400).json({ message: "Invalid feedback details" });
    }

    const feedback = {
        id: Date.now(),
        sessionId,
        student,
        rating,
        comment,
        date: new Date().toLocaleDateString()
    };

    data.feedback.push(feedback);
    saveData(data);

    res.status(201).json({ message: "Feedback submitted successfully!" });
});

// View feedback for a session
app.get("/api/sessions/:id/feedback", (req, res) => {
    const data = readData();

    const feedback = data.feedback.filter(
        f => f.sessionId === req.params.id
    );

    res.json(feedback);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
app.use(express.static(path.join(__dirname, "public")));