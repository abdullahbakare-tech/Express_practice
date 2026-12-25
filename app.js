"use strict";
const express = require("express");
const app = express();
const port = process.env.port || 4444;
const things = require("./routes/things");

app.use(express.json());
app.use("/things", things);

app.get("/", (req, res) => {
  //handle root
  res.send('hello root')
});

app.listen(port, (err) => {
  if (err) {
    console.log("Error: ", err);
  }
  console.log(`Listening on port:  ${port}  `);
});
