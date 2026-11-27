// Switch between sections

function showSection(section) {
    document.getElementById("teacher").classList.add("hidden");
    document.getElementById("student").classList.add("hidden");

    document.getElementById(section).classList.remove("hidden");
}


// Create feedback session

document.getElementById("sessionForm").addEventListener("submit", async function(e) {

    e.preventDefault();

    const teacher = document.getElementById("teacherName").value;
    const subject = document.getElementById("subject").value;

    try {
        const response = await fetch("/api/sessions", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({teacher, subject})
        });

        const result = await response.json();

        if (!response.ok) throw new Error(result.message);

        document.getElementById("sessionMessage").textContent =
            "Session created! ID: " + result.id;

        this.reset();
        loadSessions();

    } catch(error) {
        document.getElementById("sessionMessage").textContent = error.message;
    }
});


// Load all sessions

async function loadSessions() {

    const response = await fetch("/api/sessions");
    const sessions = await response.json();

    const list = document.getElementById("sessionsList");

    list.innerHTML = "";

    if (sessions.length === 0) {
        list.textContent = "No sessions created yet.";
        return;
    }

    sessions.forEach(session => {

        const div = document.createElement("div");
        div.className = "session";

        const details = document.createElement("p");
        details.textContent =
            session.subject + " | Teacher: " + session.teacher +
            " | ID: " + session.id;

        const button = document.createElement("button");
        button.textContent = "View Feedback";
        button.onclick = () => viewFeedback(session.id);

        div.append(details, button);
        list.appendChild(div);
    });
}


// Submit student feedback

document.getElementById("feedbackForm").addEventListener("submit", async function(e) {

    e.preventDefault();

    const sessionId = document.getElementById("sessionId").value.trim().toUpperCase();
    const student = document.getElementById("studentName").value.trim();
    const rating = Number(document.getElementById("rating").value);
    const comment = document.getElementById("comment").value.trim();

    try {
        const response = await fetch("/api/feedback", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({sessionId, student, rating, comment})
        });

        const result = await response.json();

        if (!response.ok) throw new Error(result.message);

        document.getElementById("feedbackMessage").textContent =
            result.message;

        this.reset();

    } catch(error) {
        document.getElementById("feedbackMessage").textContent = error.message;
    }
});


// View feedback and analytics

async function viewFeedback(id) {

    const response = await fetch("/api/sessions/" + encodeURIComponent(id) + "/feedback");
    const feedback = await response.json();

    const analytics = document.getElementById("analytics");

    const total = feedback.length;

    const average = total
        ? (feedback.reduce((sum, item) => sum + item.rating, 0) / total).toFixed(2)
        : "0";

    analytics.replaceChildren();

    const heading = document.createElement("h4");
    heading.textContent = "Session: " + id;

    const totalText = document.createElement("p");
    totalText.textContent = "Total Responses: " + total;

    const averageText = document.createElement("p");
    averageText.textContent = "Average Rating: " + average + " / 5";

    analytics.append(heading, totalText, averageText);

    feedback.forEach(item => {
        const entry = document.createElement("p");
        entry.textContent =
            item.student + " | Rating: " + item.rating +
            " | " + item.comment;

        analytics.appendChild(entry);
    });
}


// Initial loading

loadSessions();