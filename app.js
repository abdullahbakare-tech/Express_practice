"use strict";
const express = require("express");
const app = express();
const port = process.env.port || 4444;

app.get("/", (req, res) => {
  //handle root
});

app
  .route("/things/cars")
  .get((req, res) => {})
  .post((req, res) => {});

app
  .route("/things/cars/:carid")
  .get((req, res) => {})
  .put((req, res) => {});

app.listen(port, (err) => {
  if (err) {
    console.log("Error: ", err);
  }
  console.log(`Listening on port: , ${port}  `);
});
