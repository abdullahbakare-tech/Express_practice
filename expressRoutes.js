const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Homepage");
});

app.get("/dogs", () => {
  console.log("You asked for /dogs");
  console.log(res);
  res.send("<h1>I am a dog woof woof</h1>");
});

app.post('/chickens', (req, res)=>{
    res.send("Your chicken was created")
})

const greetings = {
  en: "hello",
  fr: "bonjour",
  ic: "hallo",
  js: "konnichiwa",
};

app.get('/greet/:language/:color',(req,res)=>{
  console.log(req.params)
    res.send('Greetings')
})

//always put the app.listen at the end of the file
app.listen(3000, (req, res) => {
  console.log("Server on port 3000 has been activated");
});
