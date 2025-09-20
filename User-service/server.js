const express = require("express");
const app = express();

app.get("/users", (req, res) => {
  res.json([{id: 1, name: "Ravi"}]);
});

app.listen(5000, () => console.log("User Service running on port 5000"));
