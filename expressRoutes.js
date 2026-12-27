const express = require("express");

const app = express();
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.get("/", (req, res) => {
  res.send("Homepage");
});

app.get("/dogs", (req, res) => {
  console.log("You asked for /dogs");
  console.log(res);
  res.send("<h1>I am a dog woof woof</h1>");
});

app.post("/chickens", (req, res) => {
  res.send("Your chicken was created");
});

const greetings = {
  en: "hello",
  fr: "bonjour",
  ic: "hallo",
  js: "konnichiwa",
};

// app.get('/greet/:language/:color',(req,res)=>{
//   console.log(req.params)
//     res.send('Greetings')
// })

app.get("/greet/:language", (req, res) => {
  const lang = req.params.language;
  const greeting = greetings[lang];
  if (!greeting) {
    return res.send("Invalid Language");
  }
  res.send(greeting.toUpperCase());
});

//expecting a query
app.get("/search", (req, res) => {
  // console.log(req.query)
  const { term, sort } = req.query;
  return res.send(`Search Page! Term is: ${term} and Sort is ${sort}`);
});

app.get("/show-me-headers", (req, res) => {
  console.log(req.rawHeaders);
  console.log(req.headers);
  res.send(req.headers);
});

app.get("/show-language", (req, res) => {
  const lang = req.headers["accept-language"];
  res.send(`Your language is: ${lang}`);
});

app.post('/register', (req, res)=>{
  res.send(req.body);

})

//always put the app.listen at the end of the file
app.listen(3000, (req, res) => {
  console.log("Server on port 3000 has been activated");
});
