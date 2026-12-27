const express = require("express");
const ExpressError = require("./expressError");

const app = express();

// app.use(express.json());

// app.use((req, res, next)=>{
//     console.log("Server going. ")
//     next();
// })

function attemptToSaveToDB() {
  throw "Connection Error!";
}

const USERS = [
  { username: "StacysMom", city: "Reno" },
  { username: "Rosalia", city: "R" },
];

app.get("/users/:username", function (req, res, next) {
  try {
    const user = USERS.find((u) => u.username === req.params.username);
    if (!user) throw ExpressError("Invalid username", 404);

    return res.send({ user });
  } catch (e) {
    next(e);
  }
});

app.get("/secret", (req, res) => {
  try {
    if (req.query.password != "popcorn") {
      throw new ExpressError("invalid password", 403);
    }
    return res.send("congrats you know the password");
  } catch (e) {
    next(e);
  }
});

app.get("/savetodb", (req, res) => {
  try {
    attemptToSaveToDB();
    res.send("Saved to DB");
  } catch (e) {
    return next(new ExpressError("Invalid password", 403));
  }
});

//Put it at the end to allow route handlers to run BEFOR the error handler runs.
// app.use((error, res, req, next) => {
//     console.log(error.msg)
//   res.send("Oh No it is an error!");
// });
//regular handler
app.use(function (err, req, res, next) {
  const e = new ExpressError("Page Not Found", 404);
  next(e);
});
//error handler
app.use(function (err, req, res, next) {
  let status = err.status || 500;
  let message = err.message;

  //set the status and alert the user
  return res.status(status).json({
    error: { message, status },
  });
});
app.listen(3000, () => {
  console.log("Sever running on port 3000");
});
