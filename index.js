const express = require("express");

const app = express();

const users = [
        {
            id:1,
            name: "John",
            age: 30,
            city: "New York"
        },
        {
            id:2,
            name: "Jane",
            age: 25,
            city: "Los Angeles"
        },
        {   
            id: 3,
            name: "Bob",
            age: 35,
            city: "Chicago"
        }
]

app.get("/", (req, res) => {
  res.send("Rachit Kakkad");
});
app.get("/route2", (req, res) => {
  res.send("Express server is running on route2");
});
app.get("/users", (req, res) => {
    res.send(users);
});

app.get("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});