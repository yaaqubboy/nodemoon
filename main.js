const express = require("express");
const app = express();

app.get("/users", (req, res) => {
  res.json({
    status: 200,
    message: "users malumotlari",

    data: {
        name: "John Doe",
        age: 30,
    },
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
