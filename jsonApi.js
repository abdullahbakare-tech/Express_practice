const express = require("express");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const CANDIES = [
  { name: "snicker", qty: 43, price: 1.5 },
  { name: "skittles", qty: 26, price: 0.99 },
];

app.get("/candies", (req, res) => {
  //   res.send(CANDIES);
  return res.json(CANDIES);
});

app.post("/candies", (req, res) => {
  if (req.body.name === "circus peanuts") {
   return res.status(400).json({ msg: "Horrible choice. Use another" });
  }
  CANDIES.push(req.body);
  res.status(201).json(CANDIES);
});

//always put the app.listen at the end of the file
app.listen(3000, (req, res) => {
  console.log("Server on port 3000 has been activated");
});
