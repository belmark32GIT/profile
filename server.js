const express = require("express");
const path = require("path");
const jsonPath = path.join(__dirname, "profile.json");
const port = 3000;
const app = express();
const fs = require("fs");

app.get("/", (req,res) => {
    res.send("Welcome to Camper Bot's homepage!");
});

app.get("/hobbies", (req,res) => {
    res.send("I cycle, go boating, and play guitar.");
});

app.get("/skills", (req,res) => {
    res.send("JavaScript, Node.js, and Express.js!");
});

app.get("/api/profile", (req,res) => {
    fs.readFile(jsonPath, "utf8", (err,data) => {
        if (err) return;
        
        res.setHeader("Content-Type","application/json; charset=UTF-8");
        res.json(JSON.parse(data));
    });
});

app.listen(port, () => {
    console.log("Server running on port " + port);
});
