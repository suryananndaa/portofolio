const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/projects", (req, res) => {
  res.json([
    { id: 1, title: "Game RPG", tech: "HTML, CSS, JS" },
    { id: 2, title: "Portfolio", tech: "React + Node" }
  ]);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});

