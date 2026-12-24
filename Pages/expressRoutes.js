const express = require("express");

const app = express();

app.get("/dogs", () => {
  "You asked for dogs";
});

//always put the app.listen at the end of the file
app.listen(3000, (req, res) => {
  console.log("Server on port 3000 has been activated");
  console.log(req);
  res.send("woof", "woofa\");
});
