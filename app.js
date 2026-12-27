"use strict";
const express = require("express");
const app = express();
const port = process.env.port || 3000;
const things = require("./routes/things");

app.use(express.json());
app.use("/things", things);

app.get("/", (req, res) => {
  //handle root
  res.send("hello root");
});

const greetings = {
  en: "hello",
  fr: "bonjour",
  ic: "hallo",
  js: "konnichiwa",
};

app.get('/greet/language',(req,res)=>{
    res.send('Greetings')
})

app.listen(port, (err) => {
  if (err) {
    console.log("Error: ", err);
  }
  console.log(`Listening on port:  ${port}  `);
});
