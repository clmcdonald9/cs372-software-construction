const path = require("path");
const express = require("express");
const app = express();

const publicDir = path.join(__dirname, "public/");

app.use(express.static(publicDir));

app.get("/", (req, res) => {
    res.sendFile(path.join(publicDir, "homePage.html"));
})


app.listen(3000, () => console.log("this is a server"));