const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Main page");
});

app.get("/test", (req, res) => {
  res.send("Test page");
});

app.use((req, res) => {
  res.status(404).send("Not Found");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
