

const express = require('express');

const app = express();
const port = 3200;

// Custom middleware
const userMiddleware = (req, res, next) => {
    req.user = "Guest";
    next();
};

// Welcome route
app.get("/welcome", userMiddleware, (req, res) => {
    res.send(`<h1>Welcome, ${req.user}!</h1>`);
});

// Start server
app.listen(port, () => {
    console.log("Server is running");
});
