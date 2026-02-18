const express = require("express");
const dotenv = require("dotenv");
const server = express();
dotenv.config();
const PORT = process.env.PORT || 5000
const port = 3000;

server.get("/", (req, res) => {
    res.send('Hello, World!');
});

server.get("/users", (req, res) => {
    res.send(database);
});

server.post("/auth/login", (req, res) => {
    const body = req.body;
    console.log(body);
    res.send("Logged in successfully");
});

server.post("/auth/create", (req, res) => {
    const body = req.body;
    database.push(body);
    console.log(req.body);
    res.send({
        status:201,
        message: "User account successfully created!",
    });
});

server.listen(PORT, () => {
    console.log(`server is running on port:${PORT}`);
});  