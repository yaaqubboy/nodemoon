const express = require("express");
const app = express();

app.use(express.json());

let users = [
  { id: 1, name: "Ali", email: "ali@gmail.com" },
  { id: 2, name: "Alisfg", email: "ali45h@gmail.com" },
  { id: 3, name: "Alirgerg", email: "alitre@gmail.com" },
  { id: 4, name: "Alirgewrg", email: "alitrwwe@gmail.com" },
];

app.get("/users", (req, res) => {
  res.json({
    status: 200,
    message: "user data retrived successfully",
    data: users,
  });
});

app.get("/user/:id", (req, res) => {
  const id = +req.params.id;

  console.log(users[1].id === 2);

  res.json({
    status: 200,
    message: "foydalanuvchi ma'lumotlari muvaffaqiyatli olindi",
    data: users,
  });
});


app.post("/create-user", (req, res) => {
  const { id, name, email } = req.body;
  const acistUser = users.find((user) => user.id === id);
  if (acistUser) {      
    res.status(400).json({
      message: "foydalanuvchi allaqachon mavjud",
    });
  }
const newUser = {
  id: id,
  name: name,
  email: email,
};
users.push(newUser);
res.status(201).json({
  message: "foydalanuvchi muvaffaqiyatli yaratildi",
  data: newUser,
});
});


app.put("/update-user/:id",(req, res) => {
  const userId = +req.params.id;
});


app.listen(3000, () => {
  console.log("Server is running on port 3000");
}); 