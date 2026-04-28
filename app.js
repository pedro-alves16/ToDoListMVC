const express = require("express");
const path = require("path");
const todoRoutes = require("./routes/todoRoutes");

const app = express();

app.use(express.json());
app.use(express.static("view")); 

app.use("/api", todoRoutes);


app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "view", "index.html"));
});

app.listen(3000, () => {
  console.log("http://localhost:3000");
});