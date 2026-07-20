const express = require("express");

const app = express();

app.use(express.json());

// GET request
app.get("/", (req, res) => {
    res.send("GET request successful!");
});

// POST request
app.post("/users", (req, res) => {
    res.send("POST request successful!");
});

// PUT request
app.put("/users/:id", (req, res) => {
    res.send(`PUT request successful for user ${req.params.id}`);
});

// DELETE request
app.delete("/users/:id", (req, res) => {
    res.send(`DELETE request successful for user ${req.params.id}`);
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});